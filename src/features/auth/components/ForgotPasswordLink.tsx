import { Pressable, StyleSheet, Text } from 'react-native';
import { hapticLightPress } from '@/lib/haptics';
import { colors } from '@/themes/colors';
import { space } from '@/themes/space';
import { text } from '@/themes/text';

export function ForgotPasswordLink() {
  return (
    <Pressable
      style={styles.wrapper}
      onPress={() => {
        hapticLightPress();
      }}
    >
      <Text style={styles.label}>Glemt adgangskode?</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    alignSelf: 'flex-end',
    marginBottom: space.lg,
  },
  label: {
    fontFamily: text.family.medium,
    fontSize: text.size.sm,
    color: colors.emerald.foreground,
  },
});
