import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  type GestureResponderEvent,
  type PressableProps,
} from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { hapticLightPress } from '@/lib/haptics';
import { colors } from '@/themes/colors';
import { radius } from '@/themes/radius';
import { space } from '@/themes/space';
import { text } from '@/themes/text';
import AppText from './AppText';

type ButtonVariant = 'default' | 'text';
type ButtonIcon = 'arrow-forward' | 'add';

type ButtonProps = {
  title: string;
  onPress?: PressableProps['onPress'];
  variant?: ButtonVariant;
  icon?: ButtonIcon;
  loading?: boolean;
  disabled?: boolean;
  hapticOnPress?: boolean;
  size?: 'default' | 'big' | 'text';
};

export function Button({
  title,
  onPress,
  variant = 'default',
  icon,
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

  if (variant === 'text') {
    return (
      <Pressable
        style={styles.textButton}
        onPress={handlePress}
        disabled={!onPress || isDisabled}
      >
        <AppText variant="body" style={styles.textTitle}>
          {title}
        </AppText>
        {icon && (
          <MaterialIcons name={icon} size={18} color={colors.textMuted} />
        )}
      </Pressable>
    );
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
        <AppText variant="body" style={styles.title}>
          {title}
        </AppText>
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
    color: colors.text,
  },
  textButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.sm,
  },
  textTitle: {
    color: colors.textMuted,
  },
});
