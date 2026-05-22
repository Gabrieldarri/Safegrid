import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { ConnectionModeBadge } from '@/features/auth/components/ConnectionModeBadge';
import { OfflineSignOutDialog } from '@/features/auth/components/OfflineSignOutDialog';
import { useAuth } from '@/features/auth/useAuth';
import { signOut } from '@/services/auth';
import { colors } from '@/themes/colors';
import { text } from '@/themes/text';

export default function HomeScreen() {
  const { connectionMode } = useAuth();
  const [dialogVisible, setDialogVisible] = useState(false);
  const [signingOut, setSigningOut] = useState(false);

  async function performSignOut() {
    setSigningOut(true);

    try {
      const { error } = await signOut();

      if (error) {
        console.error('[auth] signOut failed:', error.message);
        return;
      }

      setDialogVisible(false);
    } finally {
      setSigningOut(false);
    }
  }

  function handleSignOutPress() {
    if (connectionMode === 'offline') {
      setDialogVisible(true);
      return;
    }

    void performSignOut();
  }

  function handleConfirmSignOut() {
    void performSignOut();
  }

  function handleCancelSignOut() {
    if (!signingOut) {
      setDialogVisible(false);
    }
  }

  return (
    <View style={styles.container}>
      <ConnectionModeBadge mode={connectionMode} />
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
        onCancel={handleCancelSignOut}
        onConfirm={handleConfirmSignOut}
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
