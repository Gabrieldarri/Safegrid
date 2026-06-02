import { useMemo } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import AppText from '@/components/AppText';
import Badge from '@/components/Badge';
import { colors } from '@/themes/colors';
import { space } from '@/themes/space';
import { usePosts } from '@/features/posts/hooks/usePosts';

export default function PostModalScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { posts, isLoading } = usePosts();

  const post = useMemo(
    () => posts.find((item) => String(item.id) === String(id)),
    [posts, id],
  );
  if (isLoading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator color={colors.text} />
        <AppText variant="secondary">Henter opslag...</AppText>
      </View>
    );
  }

  if (!post) {
    return (
      <View style={styles.container}>
        <AppText variant="heading2">Opslag ikke fundet</AppText>
        <AppText variant="secondary">
          Det opslag du leder efter findes ikke længere.
        </AppText>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Badge
            label={post.badge}
            backgroundColor={colors.orange.background}
            textColor={colors.orange.foreground}
          />
          <AppText variant="secondary">{post.timestamp}</AppText>
        </View>
        <AppText variant="title" style={styles.title}>
          {post.userFullName}
        </AppText>
        <AppText variant="body" style={styles.content}>
          {post.content}
        </AppText>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingVertical: space.xxl,
    paddingHorizontal: space.xl,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: space.md,
  },
  title: {
    marginBottom: space.sm,
  },
  content: {
    color: colors.text,
    marginBottom: space.md,
  },
  stateCard: {
    gap: space.xs,
    alignItems: 'center',
  },
});
