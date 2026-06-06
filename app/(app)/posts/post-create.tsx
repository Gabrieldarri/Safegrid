import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import AppText from '@/components/AppText';
import Badge from '@/components/Badge';
import { Button } from '@/components/Button';
import { TextField } from '@/components/TextField';
import { colors } from '@/themes/colors';
import { space } from '@/themes/space';
import { useCreatePost } from '@/features/posts/hooks/useCreatePost';
import { usePostById } from '@/features/posts/hooks/usePostById';
import { useUpdatePost } from '@/features/posts/hooks/useUpdatePost';
import { postTags } from '@/features/posts/constants';

export default function CreatePostScreen() {
  const { mode, postId } = useLocalSearchParams<{
    mode?: string;
    postId?: string;
  }>();
  const isEdit = mode === 'edit' && !!postId;

  const [content, setContent] = useState('');
  const [selectedTag, setSelectedTag] = useState('');
  const [formInitialized, setFormInitialized] = useState(false);

  const postQuery = usePostById(postId, isEdit);

  useEffect(() => {
    if (!isEdit || !postQuery.data || formInitialized) {
      return;
    }

    setContent(postQuery.data.content);
    setSelectedTag(postQuery.data.tag);
    setFormInitialized(true);
  }, [isEdit, postQuery.data, formInitialized]);

  const createMutation = useCreatePost({
    onSuccess: () => {
      router.back();
    },
  });

  const updateMutation = useUpdatePost({
    onSuccess: () => {
      router.back();
    },
  });

  const mutation = isEdit ? updateMutation : createMutation;
  const isValid = content.trim().length > 0 && selectedTag.length > 0;

  const handleSubmit = () => {
    if (isEdit && postId) {
      updateMutation.mutate({
        postId,
        content,
        content_type: selectedTag,
      });
      return;
    }

    createMutation.mutate({
      content,
      content_type: selectedTag,
    });
  };

  if (isEdit && postQuery.isLoading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator color={colors.text} />
        <AppText variant="callout">Henter opslag...</AppText>
      </View>
    );
  }

  if (isEdit && postQuery.isError) {
    return (
      <View style={styles.centered}>
        <AppText variant="headline">Kunne ikke hente opslag</AppText>
        <AppText variant="callout">
          {postQuery.error?.message ?? 'Der skete en fejl'}
        </AppText>
        <Button title="Tilbage" onPress={() => router.back()} size="default" />
      </View>
    );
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
        {isEdit ? (
          <AppText variant="title2" style={styles.screenTitle}>
            Rediger opslag
          </AppText>
        ) : null}

        <AppText variant="title2" style={styles.sectionLabel}>
          Nyt opslag
        </AppText>
        <AppText variant="subhead" style={styles.sectionLabel}>
          Kategori
        </AppText>
        <View style={styles.tagGrid}>
          {postTags.map((tag) => {
            const isActive = tag === selectedTag;
            return (
              <Pressable key={tag} onPress={() => setSelectedTag(tag)}>
                <Badge
                  label={tag}
                  backgroundColor={
                    isActive ? colors.sky.background : colors.foreground
                  }
                  textColor={
                    isActive ? colors.sky.foreground : colors.textMuted
                  }
                  style={isActive ? styles.tagActive : styles.tag}
                />
              </Pressable>
            );
          })}
        </View>

        <TextField
          label="Beskrivelse"
          value={content}
          onChangeText={setContent}
          autoCapitalize="sentences"
        />

        {mutation.isError ? (
          <AppText variant="callout" color={colors.orange.foreground}>
            {mutation.error?.message ?? 'Der skete en fejl'}
          </AppText>
        ) : null}

        <View style={styles.buttonRow}>
          <Button
            title="Annuller"
            onPress={() => router.back()}
            size="default"
          />
          <View style={styles.spacer} />
          <Button
            title={
              mutation.isPending
                ? isEdit
                  ? 'Gemmer...'
                  : 'Opretter...'
                : isEdit
                  ? 'Gem ændringer'
                  : 'Opret opslag'
            }
            onPress={handleSubmit}
            disabled={!isValid}
            loading={mutation.isPending}
            size="default"
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: space.xl,
    gap: space.md,
  },
  scrollContent: {
    padding: space.xl,
    gap: space.md,
  },
  screenTitle: {
    marginBottom: space.sm,
  },
  sectionLabel: {
    marginBottom: space.xs,
  },
  tagGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: space.sm,
    marginBottom: space.lg,
  },
  tag: {
    borderWidth: 1,
    borderColor: colors.border,
  },
  tagActive: {
    borderWidth: 1,
    borderColor: colors.sky.foreground,
  },
  buttonRow: {
    flexDirection: 'row',
    marginTop: space.lg,
  },
  spacer: {
    width: space.md,
  },
});
