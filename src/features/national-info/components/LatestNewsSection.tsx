import { Pressable, StyleSheet, View } from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import AppText from '@/components/AppText';
import { colors } from '@/themes/colors';
import { space } from '@/themes/space';
import type { LatestNews } from '../types/latestNews';
import LatestNewsCard from './LatestNewsCard';

type LatestNewsSectionProps = {
  news: LatestNews;
};

export default function LatestNewsSection({ news }: LatestNewsSectionProps) {
  return (
    <View style={styles.section}>
      <View style={styles.header}>
        <AppText variant="heading">Seneste nyt</AppText>
        <Pressable
          style={styles.seeAll}
          accessibilityRole="button"
          accessibilityLabel="Se alle nyheder"
        >
          <AppText variant="secondary">Se tidligere</AppText>
          <MaterialIcons
            name="chevron-right"
            size={16}
            color={colors.textMuted}
          />
        </Pressable>
      </View>
      <LatestNewsCard news={news} />
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    gap: space.lg,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  seeAll: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
