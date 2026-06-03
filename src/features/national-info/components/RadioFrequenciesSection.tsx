import { StyleSheet, View } from 'react-native';
import AppText from '@/components/AppText';
import Card from '@/components/Card';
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
  return (
    <View style={styles.section}>
      <AppText variant="heading">Radiofrekvenser</AppText>
      <Card style={styles.card}>
        {frequencies.map((item, index) => (
          <RadioFrequencyRow
            key={`${item.frequency}-${item.station}`}
            item={item}
            showDivider={index > 0}
            onPress={() => onSelectPrimary(item)}
          />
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
