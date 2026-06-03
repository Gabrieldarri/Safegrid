import { StyleSheet, View } from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { colors } from '@/themes/colors';

type RadioFrequencyIconProps = {
  isPrimary: boolean;
};

/**
 * Broadcast icon: central dot with arcs left/right (Figma 8:726 / 8:744).
 */
export default function RadioFrequencyIcon({ isPrimary }: RadioFrequencyIconProps) {
  return (
    <View
      style={[
        styles.box,
        isPrimary ? styles.boxPrimary : styles.boxSecondary,
      ]}
    >
      <MaterialIcons
        name="sensors"
        size={16}
        color={isPrimary ? colors.teal.foreground : colors.textMuted}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    width: 32,
    height: 32,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  boxPrimary: {
    backgroundColor: colors.teal.background,
  },
  boxSecondary: {
    backgroundColor: colors.foreground,
    borderWidth: 1,
    borderColor: colors.border,
  },
});
