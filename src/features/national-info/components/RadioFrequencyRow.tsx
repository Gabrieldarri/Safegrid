import { StyleSheet, View } from 'react-native';
import AppText from '@/components/AppText';
import { colors } from '@/themes/colors';
import { space } from '@/themes/space';
import type { RadioFrequency } from '../types/radioFrequency';
import RadioFrequencyIcon from './RadioFrequencyIcon';
import RadioPrimaryBadge from './RadioPrimaryBadge';

type RadioFrequencyRowProps = {
  item: RadioFrequency;
  showDivider?: boolean;
};

export default function RadioFrequencyRow({
  item,
  showDivider = false,
}: RadioFrequencyRowProps) {
  const isPrimary = !!item.isPrimary;

  return (
    <View style={[styles.row, showDivider && styles.rowDivider]}>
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
    </View>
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
