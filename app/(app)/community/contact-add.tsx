import { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, ScrollView, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import FormButtonRow from '@/components/FormButtonRow';
import { TextField } from '@/components/TextField';
import { useCreateContact } from '@/features/community/hooks/useCreateContact';
import { space } from '@/themes/space';

export default function ContactAddScreen() {
  const createContact = useCreateContact({
    onSuccess: () => router.back(),
    onError: (error) => Alert.alert('Fejl', error.message),
  });
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');

  const isValid = Boolean(name.trim() && role.trim() && phone.trim());

  function handleSave() {
    if (!isValid) return;
    createContact.mutate({ name: name.trim(), role: role.trim(), phone: phone.trim(), address: address.trim() });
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
        <TextField label="Navn" value={name} onChangeText={setName} autoCapitalize="words" />
        <TextField label="Rolle (fx Elektriker, VVS)" value={role} onChangeText={setRole} autoCapitalize="words" />
        <TextField label="Telefonnummer" value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
        <TextField label="Adresse" value={address} onChangeText={setAddress} autoCapitalize="words" />
        <FormButtonRow
          onCancel={() => router.back()}
          onConfirm={handleSave}
          confirmLabel="Tilføj person"
          disabled={!isValid}
          loading={createContact.isPending}
        />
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
