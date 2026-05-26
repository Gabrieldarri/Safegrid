import { ReactElement, cloneElement } from 'react';
import { StyleProp, StyleSheet, Text, View, ViewStyle } from 'react-native';

import { space } from '@/themes/space';

type BadgeProps = {
  label: string;
  icon?: ReactElement<{ color?: string; size?: number }>;
  backgroundColor: string;
  textColor: string;
  iconColor?: string;
  style?: StyleProp<ViewStyle>;
};

export default function Badge({
  label,
  icon,
  backgroundColor,
  textColor,
  iconColor = textColor,
  style,
}: BadgeProps) {
  return (
    <View style={[styles.badge, { backgroundColor }, style]}>
      {icon ? cloneElement(icon, { color: iconColor, size: 14 }) : null}
      <Text style={[styles.label, { color: textColor }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: space.xs,
    minHeight: 24,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  label: {
    fontSize: 11,
    lineHeight: 16,
    fontWeight: '600',
    letterSpacing: 0.4,
    textTransform: 'uppercase',
  },
});
