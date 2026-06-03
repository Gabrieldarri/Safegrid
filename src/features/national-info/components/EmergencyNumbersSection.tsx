import { StyleSheet, View } from 'react-native';
import AppText from '@/components/AppText';
import { space } from '@/themes/space';
import type { EmergencyNumber } from '../types/emergencyNumber';
import EmergencyNumberRow from './EmergencyNumberRow';

type EmergencyNumbersSectionProps = {
  numbers: EmergencyNumber[];
};

export default function EmergencyNumbersSection({
  numbers,
}: EmergencyNumbersSectionProps) {
  return (
    <View style={styles.section}>
      <AppText variant="heading">Nødnumre</AppText>
      <View style={styles.list}>
        {numbers.map((item) => (
          <EmergencyNumberRow key={item.number} item={item} />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    gap: space.lg,
  },
  list: {
    gap: space.md,
  },
});
