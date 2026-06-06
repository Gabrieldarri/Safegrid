import { StyleProp, StyleSheet, ViewStyle } from 'react-native';
import Card from '@/components/Card';
import AppText from '@/components/AppText';
import { space } from '@/themes/space';

type PostsEmptyStateCardProps = {
  title?: string;
  message?: string;
  style?: StyleProp<ViewStyle>;
};

export default function PostsEmptyStateCard({
  title = 'Ingen opslag endnu',
  message = 'Der er ikke nogen opslag i denne kategori lige nu.',
  style,
}: PostsEmptyStateCardProps) {
  return (
    <Card style={[styles.card, style]}>
      <AppText variant="headline">{title}</AppText>
      <AppText style={styles.message} variant="callout">
        {message}
      </AppText>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    minHeight: 100,
    gap: space.xs,
    alignItems: 'center',
    justifyContent: 'center',
  },
  message: {
    maxWidth: '80%',
    textAlign: 'center',
  },
});
