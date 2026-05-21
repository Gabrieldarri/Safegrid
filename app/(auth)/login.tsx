import { Link } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { colors } from '@/themes/colors';
import { text } from '@/themes/text';

export default function LoginScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Log in</Text>
      <Text style={styles.subtitle}>Login form coming soon.</Text>
      <Link href="/signup" style={styles.link}>
        Don&apos;t have an account? Sign up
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
