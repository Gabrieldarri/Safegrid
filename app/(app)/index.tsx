import { StatusBar } from 'expo-status-bar';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { colors } from '@/themes/colors';
import { text } from '@/themes/text';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>SafeGrid</Text>
      <Text style={styles.subtitle}>You are signed in.</Text>
      <Pressable
        onPress={() => router.push('/beredskab')}
        style={styles.navBox}
      >
        <Text style={styles.navText}>Lokalt Beredskab</Text>
      </Pressable>
      <Pressable onPress={() => router.push('/opslag')} style={styles.navBox}>
        <Text style={styles.navText}>Lokale Opslag</Text>
      </Pressable>
      <Pressable onPress={() => router.push('/kort')} style={styles.navBox}>
        <Text style={styles.navText}>Kort</Text>
      </Pressable>
      <Pressable
        onPress={() => router.push('/national-info')}
        style={styles.navBox}
      >
        <Text style={styles.navText}>Nationale Info</Text>
      </Pressable>
      <Pressable onPress={() => router.push('/guides')} style={styles.navBox}>
        <Text style={styles.navText}>Guides & Procedurer</Text>
      </Pressable>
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
  navBox: {
    backgroundColor: colors.foreground,
    color: colors.text,
    padding: 16,
    borderRadius: 8,
    marginTop: 24,
  },
  navText: {
    color: colors.text,
    fontSize: text.size.md,
    lineHeight: text.lineHeight.md,
  },
});
