import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useState } from 'react';
import AppText from '@/components/AppText';
import { TextField } from '@/components/TextField';
import { Button } from '@/components/Button';
import BottomSheet from './BottomSheet';
import { colors } from '@/themes/colors';
import { radius } from '@/themes/radius';
import { space } from '@/themes/space';
import type { NewContact, RoleColor } from '../types';

const ROLE_COLORS: { value: RoleColor; foreground: string; background: string }[] = [
  { value: 'emerald', foreground: colors.emerald.foreground, background: colors.emerald.background },
  { value: 'teal', foreground: colors.teal.foreground, background: colors.teal.background },
  { value: 'sky', foreground: colors.sky.foreground, background: colors.sky.background },
  { value: 'orange', foreground: colors.orange.foreground, background: colors.orange.background },
  { value: 'purple', foreground: colors.purple.foreground, background: colors.purple.background },
];

type Props = {
  visible: boolean;
  onClose: () => void;
  onAdd: (contact: NewContact) => void;
};

export default function AddContactModal({ visible, onClose, onAdd }: Props) {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [role, setRole] = useState('');
  const [roleColor, setRoleColor] = useState<RoleColor>('emerald');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');

  const isValid = firstName.trim() && lastName.trim() && role.trim() && phone.trim();

  function handleAdd() {
    if (!isValid) return;
    onAdd({ firstName, lastName, role, roleColor, phone, address });
    resetForm();
    onClose();
  }

  function handleClose() {
    resetForm();
    onClose();
  }

  function resetForm() {
    setFirstName('');
    setLastName('');
    setRole('');
    setRoleColor('emerald');
    setPhone('');
    setAddress('');
  }

  return (
    <BottomSheet visible={visible} onClose={handleClose} title="Tilføj kontaktperson">
      <ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
        <TextField
          label="Fornavn"
          value={firstName}
          onChangeText={setFirstName}
          autoCapitalize="words"
        />
        <TextField
          label="Efternavn"
          value={lastName}
          onChangeText={setLastName}
          autoCapitalize="words"
        />
        <TextField
          label="Rolle (fx Elektriker, VVS)"
          value={role}
          onChangeText={setRole}
          autoCapitalize="words"
        />

        <View style={styles.colorSection}>
          <AppText variant="heading2">Rolle farve</AppText>
          <View style={styles.colorRow}>
            {ROLE_COLORS.map((c) => (
              <Pressable
                key={c.value}
                style={[
                  styles.colorCircle,
                  { backgroundColor: c.background, borderColor: c.foreground },
                  roleColor === c.value && styles.colorCircleSelected,
                ]}
                onPress={() => setRoleColor(c.value)}
                accessibilityLabel={c.value}
              />
            ))}
          </View>
        </View>

        <TextField
          label="Telefonnummer"
          value={phone}
          onChangeText={setPhone}
          keyboardType="phone-pad"
        />
        <TextField
          label="Adresse"
          value={address}
          onChangeText={setAddress}
          autoCapitalize="words"
        />
      </ScrollView>

      <Button title="Tilføj person" onPress={handleAdd} disabled={!isValid} />
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  colorSection: {
    marginBottom: space.lg,
    gap: space.sm,
  },
  colorRow: {
    flexDirection: 'row',
    gap: space.md,
  },
  colorCircle: {
    width: 36,
    height: 36,
    borderRadius: radius.full,
    borderWidth: 2,
  },
  colorCircleSelected: {
    borderWidth: 3,
    transform: [{ scale: 1.15 }],
  },
});
