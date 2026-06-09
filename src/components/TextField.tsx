import {
  StyleSheet,
  TextInput,
  View,
  type KeyboardTypeOptions,
  type TextInputProps,
} from 'react-native';
import { colors } from '@/themes/colors';
import { radius } from '@/themes/radius';
import { space } from '@/themes/space';
import { text } from '@/themes/text';
import AppText from './AppText';

type TextFieldProps = {
  label: string;
  value: string;
  onChangeText: (value: string) => void;
  error?: string;
  secureTextEntry?: boolean;
  keyboardType?: KeyboardTypeOptions;
  autoCapitalize?: TextInputProps['autoCapitalize'];
  editable?: boolean;
  multiline?: boolean;
};

export function TextField({
  label,
  value,
  onChangeText,
  error,
  secureTextEntry,
  keyboardType,
  autoCapitalize = 'none',
  editable = true,
  multiline = false,
}: TextFieldProps) {
  return (
    <View style={styles.wrapper}>
      <AppText variant="subhead" style={styles.label}>
        {label}
      </AppText>
      <TextInput
        style={[
          styles.input,
          multiline && styles.inputMultiline,
          error && styles.inputError,
        ]}
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        autoCapitalize={autoCapitalize}
        autoCorrect={false}
        editable={editable}
        multiline={multiline}
        textAlignVertical={multiline ? 'top' : 'center'}
        placeholderTextColor={colors.textMuted}
      />
      {error ? (
        <AppText variant="caption1" style={styles.error}>
          {error}
        </AppText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
    marginBottom: space.lg,
  },
  label: {
    marginBottom: space.sm,
  },
  input: {
    fontFamily: text.family.regular,
    fontSize: text.size.md,
    color: colors.text,
    backgroundColor: colors.foreground,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: space.lg,
    paddingVertical: space.md,
  },
  inputMultiline: {
    minHeight: 120,
    paddingTop: space.md,
  },
  inputError: {
    borderColor: colors.orange.foreground,
  },
  error: {
    fontFamily: text.family.regular,
    fontSize: text.size.xs,
    lineHeight: text.lineHeight.xs,
    color: colors.orange.foreground,
    marginTop: space.xs,
  },
});
