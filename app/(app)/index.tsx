import { StatusBar } from 'expo-status-bar';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { OfflineSignOutDialog } from '@/features/auth/components/OfflineSignOutDialog';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { useSignOut } from '@/features/auth/hooks/useSignOut';
import type { ConnectionMode } from '@/features/auth/state/auth$';
import { colors } from '@/themes/colors';
import { text } from '@/themes/text';

function connectionModeLabel(mode: ConnectionMode) {
  if (mode === 'online') {
    return 'Online';
  }

  if (mode === 'offline') {
    return 'Offline';
  }

  return 'Checking connection...';
}

export default function HomeScreen() {
  const { connectionMode } = useAuth();
  const {
    handleSignOutPress,
    confirmSignOut,
    cancelSignOut,
    dialogVisible,
    signingOut,
  } = useSignOut();

  return (
    <View style={styles.container}>
      <Text style={styles.connectionTag}>{connectionModeLabel(connectionMode)}</Text>
      <Text style={styles.title}>SafeGrid</Text>
      <Text style={styles.subtitle}>You are signed in.</Text>
      <Pressable
        style={styles.button}
        onPress={handleSignOutPress}
        disabled={signingOut}
      >
        <Text style={styles.buttonText}>Sign out</Text>
      </Pressable>
      <StatusBar style="light" />

      <OfflineSignOutDialog
        visible={dialogVisible}
        loading={signingOut}
        onCancel={cancelSignOut}
        onConfirm={confirmSignOut}
      />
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
  connectionTag: {
    fontFamily: text.family.medium,
    fontSize: text.size.sm,
    lineHeight: text.lineHeight.sm,
    color: colors.textMuted,
    marginBottom: 16,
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
