import { View, StyleSheet, Pressable } from 'react-native';
import AppText from './AppText';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { colors } from '@/themes/colors';
import { space } from '@/themes/space';
import Card from './Card';

export default function PostItem() {
  return (
    <Card>
      <View style={styles.header}>
        <AppText variant="body">Badge</AppText>
        <AppText variant="secondary">2 timer siden</AppText>
      </View>
      <AppText variant="heading">Fornavn Efternavn</AppText>
      <View style={styles.content}>
        <AppText variant="body">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel
          sapien eget nunc efficitur varius. Sed at felis ac nisl efficitur
          commodo.
        </AppText>
      </View>
      <View style={styles.footer}>
        <Pressable>
          <MaterialIcons
            name="chevron-right"
            style={{ transform: [{ rotate: '90deg' }] }}
            size={16}
            color="#666"
          />
          <AppText variant="secondary">Læs mere</AppText>
        </Pressable>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: space.sm,
  },
  content: {
    marginVertical: space.sm,
  },
  footer: {
    flexDirection: 'row',
  },
});
