import { StyleProp, StyleSheet, ViewStyle } from 'react-native';
import { Button } from '@/components/Button';
import Card from '@/components/Card';
import AppText from '@/components/AppText';
import { space } from '@/themes/space';

type NationalInfoStateCardProps = {
  title: string;
  message: string;
  onRetry?: () => void;
  retryLabel?: string;
  style?: StyleProp<ViewStyle>;
};

export default function NationalInfoStateCard({
  title,
  message,
  onRetry,
  retryLabel = 'Prøv igen',
  style,
}: NationalInfoStateCardProps) {
  return (
    <Card style={[styles.card, style]}>
      <AppText variant="heading2">{title}</AppText>
      <AppText variant="secondary" style={styles.message}>
        {message}
      </AppText>
      {onRetry ? <Button title={retryLabel} onPress={onRetry} /> : null}
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    minHeight: 100,
    gap: space.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  message: {
    textAlign: 'center',
  },
});
