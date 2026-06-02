import { Link } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text } from 'react-native';
import { Button } from '@/components/Button';
import { TextField } from '@/components/TextField';
import { AuthFormLayout } from '@/features/auth/components/AuthFormLayout';
import { ForgotPasswordLink } from '@/features/auth/components/ForgotPasswordLink';
import { formatZodErrors, loginSchema } from '@/features/auth/schemas';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { hapticError, hapticSuccess } from '@/lib/haptics';
import { signIn, signInOffline } from '@/services/auth';
import { colors } from '@/themes/colors';
import { text } from '@/themes/text';

export default function LoginScreen() {
  const { connectionMode } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [generalError, setGeneralError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit() {
    setGeneralError('');
    setFieldErrors({});

    const result = loginSchema.safeParse({ email, password });

    if (!result.success) {
      setFieldErrors(formatZodErrors(result.error));
      hapticError();
      return;
    }

    setLoading(true);

    try {
      if (connectionMode === 'offline') {
        await signInOffline(result.data.email, result.data.password);
        hapticSuccess();
      } else {
        const { error } = await signIn(result.data.email, result.data.password);

        if (error) {
          setGeneralError(error.message);
          hapticError();
        } else {
          hapticSuccess();
        }
      }
    } catch (error) {
      setGeneralError(
        error instanceof Error ? error.message : 'Login mislykkedes.',
      );
      hapticError();
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthFormLayout
      title="Log ind"
      subtitle="Velkommen tilbage til SafeGrid"
      action={
        <Button
          title="Log ind"
          onPress={handleSubmit}
          loading={loading}
          size="big"
        />
      }
      footer={
        <Link href="/signup" style={styles.link}>
          Har du ikke en konto? Opret en her
        </Link>
      }
    >
      <TextField
        label="Email"
        value={email}
        onChangeText={setEmail}
        error={fieldErrors.email}
        keyboardType="email-address"
        editable={!loading}
      />

      <TextField
        label="Password"
        value={password}
        onChangeText={setPassword}
        error={fieldErrors.password}
        secureTextEntry
        editable={!loading}
      />

      <ForgotPasswordLink />

      {generalError ? (
        <Text style={styles.generalError}>{generalError}</Text>
      ) : null}
    </AuthFormLayout>
  );
}

const styles = StyleSheet.create({
  link: {
    fontFamily: text.family.medium,
    fontSize: text.size.sm,
    color: colors.emerald.foreground,
  },
  generalError: {
    fontFamily: text.family.regular,
    fontSize: text.size.sm,
    lineHeight: text.lineHeight.sm,
    color: colors.orange.foreground,
    marginBottom: 16,
    textAlign: 'center',
  },
});
