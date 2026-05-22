import { StatusBar } from 'expo-status-bar';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { ConnectionModeBadge } from '@/features/auth/components/ConnectionModeBadge';
import { useAuth } from '@/features/auth/useAuth';
import { signOut } from '@/services/auth';
import { colors } from '@/themes/colors';
import { text } from '@/themes/text';

export default function HomeScreen() {
  const { connectionMode } = useAuth();

  return (
    <View style={styles.container}>
      <ConnectionModeBadge mode={connectionMode} />
      <Text style={styles.title}>SafeGrid</Text>
      <Text style={styles.subtitle}>You are signed in.</Text>
      <Pressable style={styles.button} onPress={() => signOut()}>
        <Text style={styles.buttonText}>Sign out</Text>
      </Pressable>
      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    fontFamily: text.family.semiBold,
    fontSize: text.size.xl,
    lineHeight: text.lineHeight.xl,
    color: colors.text,
    marginBottom: 8,
  },
  subtitle: {
    fontFamily: text.family.regular,
    fontSize: text.size.md,
    lineHeight: text.lineHeight.md,
    color: colors.textMuted,
    marginBottom: 24,
  },
  button: {
    backgroundColor: colors.foreground,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
  },
  buttonText: {
    fontFamily: text.family.medium,
    fontSize: text.size.sm,
    color: colors.text,
  },
});
