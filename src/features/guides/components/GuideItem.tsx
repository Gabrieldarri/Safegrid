import { Pressable, StyleSheet, View } from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import AppText from '@/components/AppText';
import { colors } from '@/themes/colors';
import { radius } from '@/themes/radius';
import { space } from '@/themes/space';
import { CATEGORY_CONFIG } from '../constants';
import type { Guide } from '../types';

type Props = {
  guide: Guide;
  isBookmarked: boolean;
  onPress: () => void;
  onToggleBookmark: () => void;
};

export default function GuideItem({ guide, isBookmarked, onPress, onToggleBookmark }: Props) {
  const config = CATEGORY_CONFIG[guide.category];

  return (
    <View style={styles.container}>
      <Pressable onPress={onPress} style={styles.row}>
        <View style={[styles.icon, { backgroundColor: config.background }]}>
          <MaterialIcons name={config.iconName} size={20} color={config.color} />
        </View>
        <View style={styles.text}>
          <AppText variant="title">{guide.title}</AppText>
          <AppText variant="secondary" numberOfLines={1}>{guide.description}</AppText>
        </View>
      </Pressable>
      <Pressable
        onPress={onToggleBookmark}
        hitSlop={8}
        style={styles.bookmarkButton}
        accessibilityRole="button"
        accessibilityLabel={isBookmarked ? 'Fjern bogmærke' : 'Tilføj bogmærke'}
        accessibilityState={{ selected: isBookmarked }}
      >
        <MaterialIcons
          name={isBookmarked ? 'bookmark' : 'bookmark-border'}
          size={20}
          color={isBookmarked ? colors.orange.foreground : colors.textMuted}
        />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.foreground,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingVertical: space.lg,
    paddingLeft: space.lg,
    paddingRight: space.md,
  },
  row: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
  },
  icon: {
    width: 40,
    height: 40,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    flex: 1,
    gap: space.xxs,
  },
  bookmarkButton: {
    paddingLeft: space.md,
  },
});
