import { StyleSheet, Text, View } from 'react-native';
import type { ConnectionMode } from '@/features/auth/state/auth$';
import { colors } from '@/themes/colors';
import { text } from '@/themes/text';

const badgeConfig: Record<
  ConnectionMode,
  { label: string; backgroundColor: string; textColor: string }
> = {
  online: {
    label: 'Online',
    backgroundColor: colors.emerald.background,
    textColor: colors.emerald.foreground,
  },
  offline: {
    label: 'Offline',
    backgroundColor: colors.orange.background,
    textColor: colors.orange.foreground,
  },
  unknown: {
    label: 'Checking connection',
    backgroundColor: colors.foreground,
    textColor: colors.textMuted,
  },
};

interface ConnectionModeBadgeProps {
  mode: ConnectionMode;
}

export function ConnectionModeBadge({ mode }: ConnectionModeBadgeProps) {
  const config = badgeConfig[mode];

  return (
    <View style={[styles.badge, { backgroundColor: config.backgroundColor }]}>
      <Text style={[styles.label, { color: config.textColor }]}>{config.label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    marginBottom: 16,
  },
  label: {
    fontFamily: text.family.medium,
    fontSize: text.size.xs,
    lineHeight: text.lineHeight.xs,
  },
});
