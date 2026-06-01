import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { router } from 'expo-router';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import AppText from '@/components/AppText';
import Badge from '@/components/Badge';
import { Button } from '@/components/Button';
import { TextField } from '@/components/TextField';
import { colors } from '@/themes/colors';
import { space } from '@/themes/space';
import { createPost } from '@/features/posts/services/postsService';
import { postTags } from '@/features/posts/types/postTagType';

export default function CreatePostScreen() {
  const [content, setContent] = useState('');
  const [selectedTag, setSelectedTag] = useState('');
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: () =>
      createPost({
        content,
        content_type: selectedTag,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['posts'] });
      router.back();
    },
  });

  const isValid = content.trim().length > 0 && selectedTag.length > 0;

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
        <AppText variant="heading" style={styles.sectionLabel}>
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

        <AppText variant="heading" style={styles.sectionLabel}>
          Beskrivelse
        </AppText>
        <TextField
          label=""
          value={content}
          onChangeText={setContent}
          autoCapitalize="sentences"
        />

        {mutation.isError ? (
          <AppText variant="secondary" color={colors.orange.foreground}>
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
            title={mutation.isPending ? 'Opretter...' : 'Opret opslag'}
            onPress={() => mutation.mutate()}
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
  scrollContent: {
    padding: space.xl,
    gap: space.md,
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
