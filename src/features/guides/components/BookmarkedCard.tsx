import { Pressable, StyleSheet, View } from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import AppText from '@/components/AppText';
import { colors } from '@/themes/colors';
import { radius } from '@/themes/radius';
import { space } from '@/themes/space';
import { CATEGORY_CONFIG } from '../constants';
import type { Guide } from '../types';
import Card from '@/components/Card';

type Props = {
  guide: Guide;
  onPress: () => void;
};

export default function BookmarkedCard({ guide, onPress }: Props) {
  const config = CATEGORY_CONFIG[guide.category];

  return (
    <Card style={styles.container}>
      <Pressable onPress={onPress} style={styles.card}>
        <View style={[styles.icon, { backgroundColor: config.background }]}>
          <MaterialIcons
            name={config.iconName}
            size={22}
            color={config.color}
          />
        </View>
        <AppText variant="caption1" style={styles.title} numberOfLines={2}>
          {guide.title}
        </AppText>
      </Pressable>
    </Card>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 80,
    borderColor: colors.border,
    paddingVertical: space.md,
    paddingHorizontal: space.xs,
    alignItems: 'center',
    gap: space.sm,
  },
  card: {
    alignItems: 'center',
  },
  icon: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    marginTop: space.sm,
    textAlign: 'center',
  },
});
