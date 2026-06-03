import { StyleSheet, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { colors } from '@/themes/colors';
import { space } from '@/themes/space';

export default function EmergencyPhoneIcon() {
  return (
    <View style={styles.box}>
      <Ionicons name="call-outline" size={20} color={colors.text} />
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    width: 48,
    height: 48,
    borderRadius: space.md,
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
