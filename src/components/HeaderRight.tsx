import { Pressable, Text, View, StyleSheet } from 'react-native';
import { router, usePathname } from 'expo-router';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { colors } from '@/themes/colors';
import { radius } from '@/themes/radius';
import { space } from '@/themes/space';
import { text } from '@/themes/text';

function getStatusBadge(mode: ReturnType<typeof useAuth>['connectionMode']) {
  if (mode === 'online') {
    return {
      label: 'Online',
      iconName: 'wifi' as const,
      containerStyle: styles.statusOnline,
      textStyle: styles.statusTextOnline,
      iconColor: colors.emerald.foreground,
    };
  }

  if (mode === 'offline') {
    return {
      label: 'Offline',
      iconName: 'wifi-off' as const,
      containerStyle: styles.statusOffline,
      textStyle: styles.statusTextOffline,
      iconColor: colors.orange.foreground,
    };
  }

  return {
    label: 'Checking...',
    iconName: 'wifi-tethering-error' as const,
    containerStyle: styles.statusChecking,
    textStyle: styles.statusTextChecking,
    iconColor: colors.textMuted,
  };
}

const ConnectionStatus = () => {
  const { connectionMode } = useAuth();
  const badge = getStatusBadge(connectionMode);

  return (
    <View style={[styles.statusContainer, badge.containerStyle]}>
      <MaterialIcons name={badge.iconName} size={20} color={badge.iconColor} />
      <Text style={[styles.statusText, badge.textStyle]}>
        {badge.label}
      </Text>
    </View>
  );
};

export default function HeaderRight() {
  const pathname = usePathname();
  const isOnProfile = pathname === '/profile';

  return (
    <View style={styles.container}>
      <ConnectionStatus />
      <Pressable
        style={styles.profileButton}
        accessibilityRole="button"
        accessibilityLabel="Open profile"
        accessibilityHint="Navigates to your profile page"
        onPress={() => router.push('/profile')}
        disabled={isOnProfile}
      >
        <MaterialIcons name="person" size={18} color={colors.text} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.sm,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.xs,
    paddingHorizontal: space.sm,
    paddingVertical: space.xs,
    borderRadius: radius.full,
  },
  statusOnline: {
    backgroundColor: colors.emerald.background,
  },
  statusOffline: {
    backgroundColor: colors.orange.background,
  },
  statusChecking: {
    backgroundColor: colors.foreground,
  },
  statusText: {
    fontFamily: text.family.medium,
    fontSize: text.size.sm,
    lineHeight: text.lineHeight.sm,
  },
  statusTextOnline: {
    color: colors.emerald.foreground,
  },
  statusTextOffline: {
    color: colors.orange.foreground,
  },
  statusTextChecking: {
    color: colors.textMuted,
  },
  profileButton: {
    height: 34,
    width: 34,
    borderRadius: radius.full,
    backgroundColor: colors.foreground,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
