import { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import FormButtonRow from '@/components/FormButtonRow';
import { TextField } from '@/components/TextField';
import { useAgreements } from '@/features/community/hooks/useAgreements';
import { space } from '@/themes/space';

export default function AgreementAddScreen() {
  const { addAgreement } = useAgreements();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [body, setBody] = useState('');

  const isValid = title.trim() && description.trim() && body.trim();

  async function handleSave() {
    if (!isValid) return;
    await addAgreement({ title, description, body });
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
        <TextField label="Titel" value={title} onChangeText={setTitle} autoCapitalize="sentences" />
        <TextField label="Kort beskrivelse" value={description} onChangeText={setDescription} autoCapitalize="sentences" />
        <TextField label="Indhold" value={body} onChangeText={setBody} autoCapitalize="sentences" />
        <FormButtonRow onCancel={() => router.back()} onConfirm={handleSave} confirmLabel="Tilføj aftale" disabled={!isValid} />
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
