import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import AppText from '@/components/AppText';
import { colors } from '@/themes/colors';
import { radius } from '@/themes/radius';
import { space } from '@/themes/space';
import { CATEGORY_CONFIG } from '../constants';
import type { GuideCategory } from '../types';

type Props = {
  selected: GuideCategory | null;
  onSelect: (category: GuideCategory | null) => void;
};

const CATEGORIES = Object.entries(CATEGORY_CONFIG) as [GuideCategory, (typeof CATEGORY_CONFIG)[GuideCategory]][];

export default function CategoryFilter({ selected, onSelect }: Props) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.row}
    >
      <Pressable
        onPress={() => onSelect(null)}
        style={[styles.chip, selected === null && styles.chipActive]}
      >
        <AppText
          variant="secondary"
          style={[styles.chipText, selected === null && styles.chipTextActive]}
        >
          Alle
        </AppText>
      </Pressable>

      {CATEGORIES.map(([key, config]) => {
        const isActive = selected === key;
        return (
          <Pressable
            key={key}
            onPress={() => onSelect(isActive ? null : key)}
            style={[
              styles.chip,
              isActive && { backgroundColor: config.background, borderColor: config.color },
            ]}
          >
            <View style={[styles.dot, { backgroundColor: config.color }]} />
            <AppText
              variant="secondary"
              style={[styles.chipText, isActive && { color: config.color }]}
            >
              {config.label}
            </AppText>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: space.sm,
    paddingHorizontal: space.lg,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.xs,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.full,
    paddingHorizontal: space.md,
    paddingVertical: space.xs,
    backgroundColor: colors.foreground,
  },
  chipActive: {
    backgroundColor: colors.emerald.background,
    borderColor: colors.emerald.foreground,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: radius.full,
  },
  chipText: {
    color: colors.textMuted,
  },
  chipTextActive: {
    color: colors.emerald.foreground,
  },
});
