import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';
import AppText from '@/components/AppText';
import { OfflineSignOutDialog } from '@/features/auth/components/OfflineSignOutDialog';
import { useSignOut } from '@/features/auth/hooks/useSignOut';
import { useProfile } from '@/features/profile/hooks/useProfile';
import { hapticLightPress } from '@/lib/haptics';
import { colors } from '@/themes/colors';
import { radius } from '@/themes/radius';
import { space } from '@/themes/space';
import { text } from '@/themes/text';

export default function ProfileScreen() {
  const {
    displayName,
    email,
    isAnonymous,
    isSavingAnonymous,
    isProfileLoading,
    toggleAnonymous,
  } = useProfile();
  const {
    handleSignOutPress,
    confirmSignOut,
    cancelSignOut,
    dialogVisible,
    signingOut,
  } = useSignOut();

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <View style={styles.content}>
        <View style={styles.avatar}>
          <MaterialIcons name="person" size={74} color={colors.text} />
        </View>
        <AppText variant="title" style={styles.name}>
          {displayName}
        </AppText>
        {email ? <AppText variant="secondary">{email}</AppText> : null}

        <View style={styles.anonymousRow}>
          <AppText variant="body" style={styles.anonymousLabel}>
            Vær anonym
          </AppText>
          <Pressable
            onPress={() => {
              hapticLightPress();
              toggleAnonymous();
            }}
            style={({ pressed }) => [
              styles.checkbox,
              isAnonymous && styles.checkboxChecked,
              isSavingAnonymous && styles.checkboxDisabled,
              pressed && styles.checkboxPressed,
            ]}
            accessibilityRole="checkbox"
            accessibilityState={{ checked: isAnonymous }}
            accessibilityLabel="Vær anonym"
            disabled={isSavingAnonymous || isProfileLoading}
          >
            {isAnonymous ? (
              <MaterialIcons name="check" size={18} color={colors.background} />
            ) : null}
          </Pressable>
        </View>

        <View style={styles.signOut}>
          <Pressable
            onPress={handleSignOutPress}
            disabled={signingOut}
            style={({ pressed }) => [
              styles.signOutButton,
              pressed && !signingOut && styles.signOutButtonPressed,
              signingOut && styles.signOutButtonDisabled,
            ]}
          >
            {signingOut ? (
              <ActivityIndicator color={colors.text} size="small" />
            ) : (
              <AppText variant="body" style={styles.signOutButtonLabel}>
                Log ud
              </AppText>
            )}
          </Pressable>
        </View>
      </View>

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
  },
  content: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: space.lg,
    paddingTop: 92,
  },
  avatar: {
    width: 140,
    height: 140,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.foreground,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: space.lg,
  },
  name: {
    marginBottom: space.sm,
  },
  anonymousRow: {
    width: '100%',
    marginTop: space.xxl,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  anonymousLabel: {
    fontSize: text.size.lg,
    lineHeight: text.lineHeight.lg,
  },
  checkbox: {
    width: 30,
    height: 30,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.foreground,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: {
    backgroundColor: colors.teal.foreground,
    borderColor: colors.teal.foreground,
  },
  checkboxPressed: {
    opacity: 0.85,
  },
  checkboxDisabled: {
    opacity: 0.6,
  },
  signOut: {
    width: '100%',
    marginTop: 'auto',
    paddingBottom: space.xl,
  },
  signOutButton: {
    width: '100%',
    minHeight: 48,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: space.xl,
    paddingVertical: space.md,
    borderWidth: 1,
    borderColor: colors.orange.foreground,
    backgroundColor: colors.orange.background,
  },
  signOutButtonPressed: {
    opacity: 0.88,
  },
  signOutButtonDisabled: {
    opacity: 0.6,
  },
  signOutButtonLabel: {
    fontFamily: text.family.medium,
    color: colors.text,
  },
});
