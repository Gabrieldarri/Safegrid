import { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, ScrollView, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import FormButtonRow from '@/components/FormButtonRow';
import { TextField } from '@/components/TextField';
import { useCreateAgreement } from '@/features/community/hooks/useCreateAgreement';
import { space } from '@/themes/space';

export default function AgreementAddScreen() {
  const createAgreement = useCreateAgreement({
    onSuccess: () => router.back(),
    onError: (error) => Alert.alert('Fejl', error.message),
  });
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const isValid = Boolean(title.trim() && content.trim());

  function handleSave() {
    if (!isValid) return;
    createAgreement.mutate({ title: title.trim(), content: content.trim() });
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
        <TextField label="Indhold" value={content} onChangeText={setContent} autoCapitalize="sentences" multiline />
        <FormButtonRow
          onCancel={() => router.back()}
          onConfirm={handleSave}
          confirmLabel="Tilføj aftale"
          disabled={!isValid}
          loading={createAgreement.isPending}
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
