import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import AppText from '@/components/AppText';
import { useLastFetchedAt } from '@/hooks/useLastFetchedAt';

type LastUpdatedFooterProps = {
  style?: StyleProp<ViewStyle>;
};

export default function LastUpdatedFooter({ style }: LastUpdatedFooterProps) {
  const lastFetchedAt = useLastFetchedAt();

  if (!lastFetchedAt) {
    return null;
  }

  return (
    <View style={[styles.footer, style]}>
      <AppText variant="caption1">Senest opdateret:</AppText>
      <AppText variant="caption1">{lastFetchedAt}</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    alignItems: 'center',
  },
});
