import { StyleSheet, View } from 'react-native';
import AppText from '@/components/AppText';
import { Button } from '@/components/Button';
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
        <Button variant="text" title="Se tidligere" icon="chevron-right" />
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
});
