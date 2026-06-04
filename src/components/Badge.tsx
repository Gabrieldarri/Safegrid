import { ReactElement, cloneElement } from 'react';
import { StyleProp, StyleSheet, Text, View, ViewStyle } from 'react-native';

import { space } from '@/themes/space';
import AppText from './AppText';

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
      <AppText variant="caption1" style={[{ color: textColor }]}>
        {label}
      </AppText>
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
});
