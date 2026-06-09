import { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, ScrollView, StyleSheet } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import FormButtonRow from '@/components/FormButtonRow';
import { TextField } from '@/components/TextField';
import { useUpdateContact } from '@/features/community/hooks/useUpdateContact';
import { space } from '@/themes/space';

export default function ContactEditScreen() {
  const params = useLocalSearchParams<{
    id: string;
    name: string;
    role: string;
    phone: string;
    address: string;
  }>();

  const updateContact = useUpdateContact({
    onSuccess: () => router.back(),
    onError: (error) => Alert.alert('Fejl', error.message),
  });

  const [name, setName] = useState(params.name ?? '');
  const [role, setRole] = useState(params.role ?? '');
  const [phone, setPhone] = useState(params.phone ?? '');
  const [address, setAddress] = useState(params.address ?? '');

  const isValid = Boolean(name.trim() && role.trim() && phone.trim());

  function handleSave() {
    if (!isValid) return;
    updateContact.mutate({
      id: params.id,
      name: name.trim(),
      role: role.trim(),
      phone: phone.trim(),
      address: address.trim(),
    });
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
          confirmLabel="Gem ændringer"
          disabled={!isValid}
          loading={updateContact.isPending}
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
