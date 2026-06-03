import { StyleSheet, Text, View } from 'react-native';
import { colors } from '@/themes/colors';
import { text } from '@/themes/text';

/**
 * "Primær" pill on radio rows (Figma 8:739 / 8:740).
 */
export default function RadioPrimaryBadge() {
  return (
    <View style={styles.badge}>
      <Text style={styles.label}>Primær</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: colors.emerald.background,
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  label: {
    color: colors.teal.foreground,
    fontFamily: text.family.semiBold,
    fontSize: 11,
    lineHeight: 14,
    letterSpacing: 0.2,
  },
});
