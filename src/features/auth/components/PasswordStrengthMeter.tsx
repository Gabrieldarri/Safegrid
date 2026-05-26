import { StyleSheet, Text, View } from 'react-native';
import {
  getPasswordStrength,
  getPasswordStrengthLabel,
} from '@/features/auth/passwordStrength';
import { colors } from '@/themes/colors';
import { radius } from '@/themes/radius';
import { space } from '@/themes/space';
import { text } from '@/themes/text';

const SEGMENT_COLORS = [
  colors.border,
  colors.orange.foreground,
  colors.orange.foreground,
  colors.teal.foreground,
  colors.emerald.foreground,
] as const;

type PasswordStrengthMeterProps = {
  password: string;
};

export function PasswordStrengthMeter({ password }: PasswordStrengthMeterProps) {
  const strength = getPasswordStrength(password);
  const label = getPasswordStrengthLabel(strength);

  if (!password) return null;

  return (
    <View style={styles.wrapper}>
      <View style={styles.segments}>
        {[1, 2, 3, 4].map((level) => (
          <View
            key={level}
            style={[
              styles.segment,
              {
                backgroundColor:
                  strength >= level
                    ? SEGMENT_COLORS[strength]
                    : colors.foreground,
              },
            ]}
          />
        ))}
      </View>
      {label ? (
        <Text style={[styles.label, { color: SEGMENT_COLORS[strength] }]}>
          {label}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginTop: -space.sm,
    marginBottom: space.lg,
  },
  segments: {
    flexDirection: 'row',
    gap: space.xs,
  },
  segment: {
    flex: 1,
    height: 4,
    borderRadius: radius.full,
  },
  label: {
    fontFamily: text.family.medium,
    fontSize: text.size.xs,
    lineHeight: text.lineHeight.xs,
    marginTop: space.xs,
  },
});
