import { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import FormButtonRow from '@/components/FormButtonRow';
import { TextField } from '@/components/TextField';
import RoleColorPicker from '@/features/community/components/RoleColorPicker';
import { useContacts } from '@/features/community/hooks/useContacts';
import { space } from '@/themes/space';
import type { RoleColor } from '@/features/community/types';

export default function ContactAddScreen() {
  const { addContact } = useContacts();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [role, setRole] = useState('');
  const [roleColor, setRoleColor] = useState<RoleColor>('emerald');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');

  const isValid = firstName.trim() && lastName.trim() && role.trim() && phone.trim();

  async function handleSave() {
    if (!isValid) return;
    await addContact({ firstName, lastName, role, roleColor, phone, address });
    router.back();
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.flex}
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <TextField label="Fornavn" value={firstName} onChangeText={setFirstName} autoCapitalize="words" />
        <TextField label="Efternavn" value={lastName} onChangeText={setLastName} autoCapitalize="words" />
        <TextField label="Rolle (fx Elektriker, VVS)" value={role} onChangeText={setRole} autoCapitalize="words" />
        <RoleColorPicker value={roleColor} onChange={setRoleColor} />
        <TextField label="Telefonnummer" value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
        <TextField label="Adresse" value={address} onChangeText={setAddress} autoCapitalize="words" />
        <FormButtonRow onCancel={() => router.back()} onConfirm={handleSave} confirmLabel="Tilføj person" disabled={!isValid} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  scrollContent: {
    padding: space.xl,
    gap: space.md,
  },
});
