import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  type GestureResponderEvent,
  type PressableProps,
} from 'react-native';
import { hapticLightPress } from '@/lib/haptics';
import { colors } from '@/themes/colors';
import { radius } from '@/themes/radius';
import { space } from '@/themes/space';
import { text } from '@/themes/text';

type ButtonProps = {
  title: string;
  onPress: PressableProps['onPress'];
  loading?: boolean;
  disabled?: boolean;
  hapticOnPress?: boolean;
};

export function Button({
  title,
  onPress,
  loading,
  disabled,
  hapticOnPress = true,
}: ButtonProps) {
  const isDisabled = disabled || loading;

  function handlePress(event: GestureResponderEvent) {
    if (hapticOnPress && !isDisabled) {
      hapticLightPress();
    }

    onPress?.(event);
  }

  return (
    <Pressable
      style={({ pressed }) => [
        styles.button,
        isDisabled && styles.buttonDisabled,
        pressed && !isDisabled && styles.buttonPressed,
      ]}
      onPress={handlePress}
      disabled={isDisabled}
    >
      {loading ? (
        <ActivityIndicator color={colors.text} />
      ) : (
        <Text style={styles.title}>{title}</Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: '100%',
    backgroundColor: colors.emerald.background,
    borderWidth: 1,
    borderColor: colors.emerald.foreground,
    borderRadius: radius.full,
    paddingHorizontal: space.xl,
    paddingVertical: space.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonPressed: {
    opacity: 0.85,
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  title: {
    fontFamily: text.family.medium,
    fontSize: 10,
    lineHeight: 14,
    color: colors.text,
    letterSpacing: 0.57,
  },
});
