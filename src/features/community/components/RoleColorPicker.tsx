import { Pressable, StyleSheet, View } from 'react-native';
import AppText from '@/components/AppText';
import { colors } from '@/themes/colors';
import { radius } from '@/themes/radius';
import { space } from '@/themes/space';
import type { RoleColor } from '../types';

const ROLE_COLORS: { value: RoleColor; foreground: string; background: string }[] = [
  { value: 'emerald', foreground: colors.emerald.foreground, background: colors.emerald.background },
  { value: 'teal', foreground: colors.teal.foreground, background: colors.teal.background },
  { value: 'sky', foreground: colors.sky.foreground, background: colors.sky.background },
  { value: 'orange', foreground: colors.orange.foreground, background: colors.orange.background },
  { value: 'purple', foreground: colors.purple.foreground, background: colors.purple.background },
];

type Props = {
  value: RoleColor;
  onChange: (color: RoleColor) => void;
};

export default function RoleColorPicker({ value, onChange }: Props) {
  return (
    <View style={styles.container}>
      <AppText variant="heading" style={styles.label}>
        Rolle farve
      </AppText>
      <View style={styles.row}>
        {ROLE_COLORS.map((c) => (
          <Pressable
            key={c.value}
            style={[
              styles.circle,
              { backgroundColor: c.background, borderColor: c.foreground },
              value === c.value && styles.circleSelected,
            ]}
            onPress={() => onChange(c.value)}
            accessibilityLabel={c.value}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: space.xs,
  },
  label: {
    marginBottom: space.xs,
  },
  row: {
    flexDirection: 'row',
    gap: space.md,
  },
  circle: {
    width: 36,
    height: 36,
    borderRadius: radius.full,
    borderWidth: 2,
  },
  circleSelected: {
    borderWidth: 3,
    transform: [{ scale: 1.15 }],
  },
});
