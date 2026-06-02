import { Link } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text } from 'react-native';
import { Button } from '@/components/Button';
import { TextField } from '@/components/TextField';
import { AuthFormLayout } from '@/features/auth/components/AuthFormLayout';
import { PasswordStrengthMeter } from '@/features/auth/components/PasswordStrengthMeter';
import { formatZodErrors, signupSchema } from '@/features/auth/schemas';
import { hapticError, hapticSuccess } from '@/lib/haptics';
import { signUp } from '@/services/auth';
import { colors } from '@/themes/colors';
import { text } from '@/themes/text';

export default function SignupScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [generalError, setGeneralError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit() {
    setGeneralError('');
    setFieldErrors({});

    const result = signupSchema.safeParse({ email, password, confirmPassword });

    if (!result.success) {
      setFieldErrors(formatZodErrors(result.error));
      hapticError();
      return;
    }

    setLoading(true);

    const { error } = await signUp(result.data.email, result.data.password);

    if (error) {
      setGeneralError(error.message);
      hapticError();
      setLoading(false);
      return;
    }

    hapticSuccess();
    setLoading(false);
  }

  return (
    <AuthFormLayout
      title="Opret konto"
      subtitle="Opret en konto for at komme i gang med SafeGrid"
      action={
        <Button
          title="Opret konto"
          onPress={handleSubmit}
          loading={loading}
          size="big"
        />
      }
      footer={
        <Link href="/login" style={styles.link}>
          Already have an account? Log in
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

      <PasswordStrengthMeter password={password} />

      <TextField
        label="Confirm password"
        value={confirmPassword}
        onChangeText={setConfirmPassword}
        error={fieldErrors.confirmPassword}
        secureTextEntry
        editable={!loading}
      />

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
