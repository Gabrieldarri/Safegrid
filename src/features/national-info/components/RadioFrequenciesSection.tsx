import { StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';
import AppText from '@/components/AppText';
import Card from '@/components/Card';
import { useRadioRowLayoutTransition } from '@/features/national-info/hooks/useRadioRowLayoutTransition';
import { space } from '@/themes/space';
import type { RadioFrequency } from '../types/radioFrequency';
import RadioFrequencyRow from './RadioFrequencyRow';

type RadioFrequenciesSectionProps = {
  frequencies: RadioFrequency[];
  onSelectPrimary: (item: RadioFrequency) => void;
};

export default function RadioFrequenciesSection({
  frequencies,
  onSelectPrimary,
}: RadioFrequenciesSectionProps) {
  const layoutTransition = useRadioRowLayoutTransition();

  return (
    <View style={styles.section}>
      <AppText variant="heading">Radiofrekvenser</AppText>
      <Card style={styles.card}>
        {frequencies.map((item, index) => (
          <Animated.View
            key={`${item.frequency}-${item.station}`}
            layout={layoutTransition}
          >
            <RadioFrequencyRow
              item={item}
              showDivider={index > 0}
              onPress={() => onSelectPrimary(item)}
            />
          </Animated.View>
        ))}
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    gap: space.lg,
  },
  card: {
    padding: 0,
    overflow: 'hidden',
  },
});
