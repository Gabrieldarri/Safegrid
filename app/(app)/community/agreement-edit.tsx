import { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, ScrollView, StyleSheet } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import FormButtonRow from '@/components/FormButtonRow';
import { TextField } from '@/components/TextField';
import { useUpdateAgreement } from '@/features/community/hooks/useUpdateAgreement';
import { space } from '@/themes/space';

export default function AgreementEditScreen() {
  const params = useLocalSearchParams<{
    id: string;
    title: string;
    content: string;
  }>();

  const updateAgreement = useUpdateAgreement({
    onSuccess: () => router.back(),
    onError: (error) => Alert.alert('Fejl', error.message),
  });

  const [title, setTitle] = useState(params.title ?? '');
  const [content, setContent] = useState(params.content ?? '');

  const isValid = Boolean(title.trim() && content.trim());

  function handleSave() {
    if (!isValid) return;
    updateAgreement.mutate({
      id: params.id,
      title: title.trim(),
      content: content.trim(),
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
        <TextField label="Titel" value={title} onChangeText={setTitle} autoCapitalize="sentences" />
        <TextField label="Indhold" value={content} onChangeText={setContent} autoCapitalize="sentences" multiline />
        <FormButtonRow
          onCancel={() => router.back()}
          onConfirm={handleSave}
          confirmLabel="Gem ændringer"
          disabled={!isValid}
          loading={updateAgreement.isPending}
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
