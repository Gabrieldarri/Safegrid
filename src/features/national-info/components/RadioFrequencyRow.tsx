import { Pressable, StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';
import AppText from '@/components/AppText';
import { useRadioRowLayoutTransition } from '@/features/national-info/hooks/useRadioRowLayoutTransition';
import { colors } from '@/themes/colors';
import { space } from '@/themes/space';
import type { RadioFrequency } from '../types/radioFrequency';
import RadioFrequencyIcon from './RadioFrequencyIcon';
import RadioPrimaryBadge from './RadioPrimaryBadge';
import Badge from '@/components/Badge';

type RadioFrequencyRowProps = {
  item: RadioFrequency;
  showDivider?: boolean;
  onPress: () => void;
};

export default function RadioFrequencyRow({
  item,
  showDivider = false,
  onPress,
}: RadioFrequencyRowProps) {
  const isPrimary = !!item.isPrimary;
  const layoutTransition = useRadioRowLayoutTransition();

  return (
    <Pressable
      onPress={onPress}
      disabled={isPrimary}
      style={({ pressed }) => [
        styles.row,
        showDivider && styles.rowDivider,
        pressed && !isPrimary && styles.rowPressed,
      ]}
      accessibilityRole="button"
      accessibilityLabel={
        isPrimary
          ? `${item.frequency} ${item.station}, primær frekvens`
          : `Vælg ${item.frequency} ${item.station} som primær frekvens`
      }
      accessibilityState={{ disabled: isPrimary }}
    >
      <RadioFrequencyIcon isPrimary={isPrimary} />
      <View style={styles.content}>
        <View style={styles.titleRow}>
          <View style={styles.titleLeft}>
            <AppText variant="headline">{item.station}</AppText>
            <AppText variant="subhead">{item.frequency}</AppText>
          </View>
          {isPrimary ? (
            <Animated.View layout={layoutTransition}>
              <Badge
                label="Primær"
                backgroundColor={colors.emerald.background}
                textColor={colors.emerald.foreground}
              />
            </Animated.View>
          ) : null}
        </View>
        <AppText variant="caption1">{item.description}</AppText>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
    paddingVertical: space.lg,
    paddingHorizontal: space.lg,
  },
  rowPressed: {
    backgroundColor: colors.foregroundActive,
  },
  rowDivider: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  content: {
    flex: 1,
    gap: space.xs,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: space.sm,
  },
  titleLeft: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: space.sm,
    flex: 1,
  },
});
