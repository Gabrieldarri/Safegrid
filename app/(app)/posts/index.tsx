import { useEffect, useRef, useState } from 'react';
import {
  Animated,
  FlatList,
  PanResponder,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { MaterialIcons } from '@expo/vector-icons';
import PostItem from '@/features/posts/components/PostItem';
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
import type { Post } from '@/features/posts/types/postType';

type SwipeablePostRowProps = {
  post: Post;
  onOpenPost: (postId: string) => void;
  onEditPost: (postId: string) => void;
  onDeletePost: (postId: string) => void;
  isDeleting: boolean;
  isOpen: boolean;
  onRequestOpen: (postId: string) => void;
  onRequestClose: () => void;
};

const ACTION_BUTTON_WIDTH = 76;
const SWIPE_ACTION_WIDTH = ACTION_BUTTON_WIDTH * 2;
const SWIPE_OPEN_EXTRA = 16;
const SWIPE_OPEN_POSITION = SWIPE_ACTION_WIDTH + SWIPE_OPEN_EXTRA;
const SWIPE_OVERSHOOT = 36;
const SWIPE_OVERSHOOT_RESISTANCE = 0.6;
const OPEN_POSITION = -SWIPE_OPEN_POSITION;
const SNAP_THRESHOLD = 8;

function SwipeablePostRow({
  post,
  onOpenPost,
  onEditPost,
  onDeletePost,
  isDeleting,
  isOpen,
  onRequestOpen,
  onRequestClose,
}: SwipeablePostRowProps) {
  const translateX = useRef(new Animated.Value(0)).current;
  const translateXValueRef = useRef(0);
  const dragStartRef = useRef(0);
  const didDragRef = useRef(false);

  useEffect(() => {
    const id = translateX.addListener(({ value }) => {
      translateXValueRef.current = value;
    });

    return () => {
      translateX.removeListener(id);
    };
  }, [translateX]);

  const isNearOpen = (value = translateXValueRef.current) =>
    value <= OPEN_POSITION + SNAP_THRESHOLD;

  const isNearClosed = (value = translateXValueRef.current) =>
    value >= -SNAP_THRESHOLD;

  const snapClosed = () => {
    translateX.stopAnimation();
    if (isNearClosed()) {
      translateX.setValue(0);
      return;
    }

    Animated.spring(translateX, {
      toValue: 0,
      useNativeDriver: true,
      tension: 150,
      friction: 18,
    }).start();
  };

  const snapOpen = () => {
    translateX.stopAnimation();
    if (isNearOpen()) {
      translateX.setValue(OPEN_POSITION);
      return;
    }

    Animated.spring(translateX, {
      toValue: OPEN_POSITION,
      useNativeDriver: true,
      tension: 170,
      friction: 16,
    }).start();
  };

  const closeActions = () => {
    snapClosed();
  };

  const openActions = () => {
    if (!isOpen) {
      onRequestOpen(post.id);
    }
    snapOpen();
  };

  useEffect(() => {
    if (isOpen) {
      if (!isNearOpen()) {
        snapOpen();
      }
      return;
    }

    if (!isNearClosed()) {
      snapClosed();
    }
  }, [isOpen]);

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => false,
      onMoveShouldSetPanResponder: (_, gestureState) =>
        Math.abs(gestureState.dx) > 8 && Math.abs(gestureState.dy) < 12,
      onPanResponderGrant: () => {
        didDragRef.current = false;
        translateX.stopAnimation((value) => {
          dragStartRef.current = value;
        });
      },
      onPanResponderMove: (_, gestureState) => {
        if (Math.abs(gestureState.dx) > 6) {
          didDragRef.current = true;
        }

        const next = dragStartRef.current + gestureState.dx;
        if (next >= 0) {
          translateX.setValue(0);
          return;
        }

        if (next < OPEN_POSITION) {
          const overshootDistance = Math.min(
            SWIPE_OVERSHOOT,
            Math.abs(next - OPEN_POSITION),
          );
          const resisted =
            OPEN_POSITION - overshootDistance * SWIPE_OVERSHOOT_RESISTANCE;
          translateX.setValue(resisted);
          return;
        }

        translateX.setValue(next);
      },
      onPanResponderRelease: (_, gestureState) => {
        if (!didDragRef.current) {
          if (isOpen || isNearOpen()) {
            snapOpen();
          }
          return;
        }

        const shouldOpen =
          translateXValueRef.current < OPEN_POSITION / 2 ||
          (gestureState.vx < -0.35 && gestureState.dx < -16);

        if (shouldOpen) {
          openActions();
          return;
        }

        closeActions();
        onRequestClose();
      },
      onPanResponderTerminationRequest: () => false,
      onPanResponderTerminate: () => {
        closeActions();
        onRequestClose();
      },
    }),
  ).current;

  return (
    <View style={styles.swipeRow}>
      <View style={styles.swipeActions}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Rediger opslag"
          style={({ pressed }) => [
            styles.swipeButton,
            styles.swipeEditButton,
            pressed && styles.swipeButtonPressed,
          ]}
          onPress={() => {
            closeActions();
            onRequestClose();
            onEditPost(post.id);
          }}
        >
          <MaterialIcons
            name="edit"
            size={22}
            color={colors.text}
            importantForAccessibility="no-hide-descendants"
            accessibilityElementsHidden
          />
        </Pressable>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel={isDeleting ? 'Sletter opslag' : 'Slet opslag'}
          accessibilityState={{ disabled: isDeleting }}
          style={({ pressed }) => [
            styles.swipeButton,
            styles.swipeDeleteButton,
            pressed && styles.swipeButtonPressed,
            isDeleting && styles.swipeButtonDisabled,
          ]}
          onPress={() => {
            closeActions();
            onRequestClose();
            onDeletePost(post.id);
          }}
          disabled={isDeleting}
        >
          <MaterialIcons
            name="delete-outline"
            size={22}
            color={colors.text}
            importantForAccessibility="no-hide-descendants"
            accessibilityElementsHidden
          />
        </Pressable>
      </View>

      <Animated.View
        style={[styles.swipeCard, { transform: [{ translateX }] }]}
        {...panResponder.panHandlers}
      >
        <PostItem
          badge={post.badge}
          timestamp={post.timestamp}
          content={post.content}
          userFullName={post.userFullName}
          style={styles.swipePostCard}
          onPress={() => {
            closeActions();
            onRequestClose();
            onOpenPost(post.id);
          }}
        />
      </Animated.View>
    </View>
  );
}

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
        // Background Linear Gradient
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
  swipeActions: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    flexDirection: 'row',
    alignItems: 'stretch',
    width: SWIPE_ACTION_WIDTH,
    borderRadius: space.md,
    overflow: 'hidden',
  },
  swipeRow: {
    position: 'relative',
    borderRadius: space.lg,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.foreground,
    overflow: 'hidden',
  },
  swipeCard: {
    backgroundColor: colors.foreground,
  },
  swipePostCard: {
    borderWidth: 0,
    borderRadius: 0,
  },
  swipeButton: {
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
    width: ACTION_BUTTON_WIDTH,
    minHeight: 64,
  },
  swipeEditButton: {
    backgroundColor: colors.edit,
  },
  swipeDeleteButton: {
    backgroundColor: colors.delete,
  },
  swipeButtonPressed: {
    opacity: 0.85,
  },
  swipeButtonDisabled: {
    opacity: 0.6,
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
