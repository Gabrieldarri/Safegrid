import { StyleSheet, View } from 'react-native';
import { Button } from '@/components/Button';
import { space } from '@/themes/space';

type Props = {
  onCancel: () => void;
  onConfirm: () => void;
  confirmLabel: string;
  disabled?: boolean;
  loading?: boolean;
};

export default function FormButtonRow({ onCancel, onConfirm, confirmLabel, disabled, loading }: Props) {
  return (
    <View style={styles.row}>
      <View style={styles.flex}>
        <Button title="Annuller" onPress={onCancel} size="default" />
      </View>
      <View style={styles.spacer} />
      <View style={styles.flex}>
        <Button
          title={loading ? `${confirmLabel}...` : confirmLabel}
          onPress={onConfirm}
          disabled={disabled}
          loading={loading}
          size="default"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    marginTop: space.lg,
  },
  flex: {
    flex: 1,
  },
  spacer: {
    width: space.md,
  },
});
