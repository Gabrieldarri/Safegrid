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
  onPress: () => void;
};

export default function BookmarkedCard({ guide, onPress }: Props) {
  const config = CATEGORY_CONFIG[guide.category];

  return (
    <Pressable onPress={onPress} style={styles.card}>
      <View style={[styles.icon, { backgroundColor: config.background }]}>
        <MaterialIcons name={config.iconName} size={22} color={config.color} />
      </View>
      <AppText variant="secondary" style={styles.title} numberOfLines={2}>
        {guide.title}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 80,
    backgroundColor: colors.foreground,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: space.sm,
    alignItems: 'center',
    gap: space.sm,
  },
  icon: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    textAlign: 'center',
    color: colors.text,
  },
});
