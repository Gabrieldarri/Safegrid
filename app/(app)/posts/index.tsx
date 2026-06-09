import { useState } from 'react';
import {
  FlatList,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import PostItem from '@/features/posts/components/PostItem';
import SwipeablePostRow from '@/features/posts/components/SwipeablePostRow';
import Badge from '@/components/Badge';
import AppText from '@/components/AppText';
import { colors } from '@/themes/colors';
import { space } from '@/themes/space';
import { usePosts } from '@/features/posts/hooks/usePosts';
import { router } from 'expo-router';
import { Button } from '@/components/Button';
import { LinearGradient } from 'expo-linear-gradient';
import PostsLoadingStateCard from '@/features/posts/components/PostsLoadingStateCard';
import PostsEmptyStateCard from '@/features/posts/components/PostsEmptyStateCard';

export default function PostsScreen() {
  const [openRowId, setOpenRowId] = useState<string | null>(null);
  const {
    posts,
    tags,
    selectedTag,
    handleTagPress,
    isLoading,
    isRefreshing,
    refreshPosts,
    handleDeletePost,
    deletingPostId,
    isDeletingPost,
  } = usePosts();

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={refreshPosts}
            tintColor={colors.textMuted}
          />
        }
      >
        <View style={styles.sectionHeader}>
          <AppText variant="subhead">Filter</AppText>
          {selectedTag ? (
            <Pressable onPress={() => handleTagPress(selectedTag)}>
              <AppText variant="caption1">Nulstil</AppText>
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
                  style={[styles.tag, isActive ? styles.tagActive : undefined]}
                />
              </Pressable>
            );
          }}
        />

        <View style={styles.postsHeader}>
          <AppText variant="title2">Opslag</AppText>
          <AppText variant="caption1">{posts.length} i alt</AppText>
        </View>

        {isLoading ? (
          <PostsLoadingStateCard style={styles.stateCard} />
        ) : posts.length === 0 ? (
          <PostsEmptyStateCard style={styles.stateCard} />
        ) : (
          <View style={styles.postsList}>
            {posts.map((post) => {
              if (!post.isOwnPost) {
                return (
                  <PostItem
                    key={post.id}
                    badge={post.badge}
                    timestamp={post.timestamp}
                    content={post.content}
                    userFullName={post.userFullName}
                    onPress={() => {
                      setOpenRowId(null);
                      router.push({
                        pathname: '/post-single',
                        params: { id: post.id },
                      });
                    }}
                  />
                );
              }

              return (
                <SwipeablePostRow
                  key={post.id}
                  post={post}
                  onOpenPost={(postId) =>
                    router.push({
                      pathname: '/post-single',
                      params: { id: postId },
                    })
                  }
                  onEditPost={(postId) =>
                    router.push({
                      pathname: '/posts/post-create',
                      params: { mode: 'edit', postId },
                    })
                  }
                  onDeletePost={handleDeletePost}
                  isDeleting={isDeletingPost && deletingPostId === post.id}
                  isOpen={openRowId === post.id}
                  onRequestOpen={(postId) => setOpenRowId(postId)}
                  onRequestClose={() => setOpenRowId(null)}
                />
              );
            })}
          </View>
        )}
      </ScrollView>
      <View style={styles.footer}>
        <Button
          onPress={() => router.push('/posts/post-create')}
          title="Tilføj Opslag"
          size="default"
        />
      </View>
      <LinearGradient
        colors={['transparent', 'rgba(0,0,0,0.8)']}
        style={styles.footerGradient}
      />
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
    marginBottom: space.lg,
  },
  tag: {
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: space.lg,
    paddingVertical: space.sm,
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
  footer: {
    position: 'absolute',
    bottom: space.xl * 2,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    zIndex: 1,
  },
  footerGradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 120,
  },
});
