import {
  ActivityIndicator,
  StyleProp,
  StyleSheet,
  ViewStyle,
} from 'react-native';
import Card from '@/components/Card';
import AppText from '@/components/AppText';
import { colors } from '@/themes/colors';
import { space } from '@/themes/space';

type PostsLoadingStateCardProps = {
  message?: string;
  style?: StyleProp<ViewStyle>;
};

export default function PostsLoadingStateCard({
  message = 'Henter opslag...',
  style,
}: PostsLoadingStateCardProps) {
  return (
    <Card style={[styles.card, style]}>
      <ActivityIndicator color={colors.text} />
      <AppText variant="secondary">{message}</AppText>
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
});
