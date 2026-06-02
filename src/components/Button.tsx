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
  size?: 'default' | 'big';
};

export function Button({
  title,
  onPress,
  loading,
  disabled,
  hapticOnPress = true,
  size = 'default',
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
        size === 'big' && styles.buttonBig,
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
    width: 'auto',
    backgroundColor: colors.emerald.background,
    borderWidth: 1,
    borderColor: colors.emerald.foreground,
    borderRadius: radius.full,
    paddingHorizontal: space.xl,
    paddingVertical: space.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonBig: {
    paddingVertical: space.md,
    minHeight: 48,
    width: '100%',
  },
  buttonPressed: {
    opacity: 0.85,
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  title: {
    fontFamily: text.family.medium,
    fontSize: text.size.sm,
    lineHeight: text.lineHeight.sm,
    color: colors.text,
    letterSpacing: 0.57,
  },
});
