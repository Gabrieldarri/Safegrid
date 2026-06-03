import { Pressable, StyleSheet, View } from 'react-native';
import AppText from '@/components/AppText';
import { colors } from '@/themes/colors';
import { space } from '@/themes/space';
import type { RadioFrequency } from '../types/radioFrequency';
import RadioFrequencyIcon from './RadioFrequencyIcon';
import RadioPrimaryBadge from './RadioPrimaryBadge';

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
            <AppText variant="title" style={styles.frequency}>
              {item.frequency}
            </AppText>
            <AppText variant="secondary">{item.station}</AppText>
          </View>
          {isPrimary ? <RadioPrimaryBadge /> : null}
        </View>
        <AppText variant="secondary">{item.description}</AppText>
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
  frequency: {
    fontSize: 15,
  },
});
