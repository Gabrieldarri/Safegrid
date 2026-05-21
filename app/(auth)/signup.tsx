import { Link } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { colors } from '@/themes/colors';
import { text } from '@/themes/text';

export default function SignupScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sign up</Text>
      <Text style={styles.subtitle}>Signup form coming soon.</Text>
      <Link href="/login" style={styles.link}>
        Already have an account? Log in
      </Link>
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
  link: {
    fontFamily: text.family.medium,
    fontSize: text.size.sm,
    color: colors.emerald.foreground,
  },
});
