import {
  ActivityIndicator,
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import PostItem from '@/features/posts/components/PostItem';
import Badge from '@/components/Badge';
import AppText from '@/components/AppText';
import { colors } from '@/themes/colors';
import { space } from '@/themes/space';
import { usePosts } from '@/features/posts/hooks/usePosts';
import Card from '@/components/Card';
import { router } from 'expo-router';

export default function PostsScreen() {
  const { posts, tags, selectedTag, handleTagPress, isLoading } = usePosts();

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.sectionHeader}>
          <AppText variant="heading">Filter</AppText>
          {selectedTag ? (
            <Pressable onPress={() => handleTagPress(selectedTag)}>
              <AppText variant="secondary">Nulstil</AppText>
            </Pressable>
          ) : null}
        </View>
        <FlatList
          data={tags}
          keyExtractor={(item) => item}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tagList}
          renderItem={({ item }) => {
            const isActive = item === selectedTag;

            return (
              <Pressable onPress={() => handleTagPress(item)}>
                <Badge
                  label={item}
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
          }}
        />

        <View style={styles.postsHeader}>
          <AppText variant="heading">Opslag</AppText>
          <AppText variant="secondary">{posts.length} i alt</AppText>
        </View>

        {isLoading ? (
          <Card style={styles.stateCard}>
            <ActivityIndicator color={colors.text} />
            <AppText variant="secondary">Henter opslag...</AppText>
          </Card>
        ) : posts.length === 0 ? (
          <Card style={styles.stateCard}>
            <AppText variant="heading2">Ingen opslag endnu</AppText>
            <AppText variant="secondary">
              Der er ikke nogen opslag i denne kategori lige nu.
            </AppText>
          </Card>
        ) : (
          <View style={styles.postsList}>
            {posts.map((post) => (
              <PostItem
                key={post.id}
                badge={post.badge}
                timestamp={post.timestamp}
                content={post.content}
                userFullName={post.userFullName}
                onPress={() =>
                  router.push({
                    pathname: '/post-single',
                    params: { id: post.id },
                  })
                }
              />
            ))}
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: space.lg,
    gap: space.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  tagList: {
    gap: space.sm,
    paddingVertical: space.xs,
  },
  tag: {
    borderWidth: 1,
    borderColor: colors.border,
  },
  tagActive: {
    borderWidth: 1,
    borderColor: colors.sky.foreground,
  },
  postsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  postsList: {
    gap: space.md,
  },
  stateCard: {
    gap: space.xs,
    alignItems: 'center',
  },
});
