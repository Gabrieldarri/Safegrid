import { useEffect, useRef } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import ReanimatedSwipeable, {
  type SwipeableMethods,
} from 'react-native-gesture-handler/ReanimatedSwipeable';
import PostItem from '@/features/posts/components/PostItem';
import { colors } from '@/themes/colors';
import { space } from '@/themes/space';
import type { Post } from '@/features/posts/types/postType';

const ACTION_BUTTON_WIDTH = 76;
const SWIPE_ACTION_WIDTH = ACTION_BUTTON_WIDTH * 2;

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

export default function SwipeablePostRow({
  post,
  onOpenPost,
  onEditPost,
  onDeletePost,
  isDeleting,
  isOpen,
  onRequestOpen,
  onRequestClose,
}: SwipeablePostRowProps) {
  const swipeableRef = useRef<SwipeableMethods>(null);

  useEffect(() => {
    if (isOpen) {
      swipeableRef.current?.openRight();
      return;
    }

    swipeableRef.current?.close();
  }, [isOpen]);

  const closeActions = () => {
    swipeableRef.current?.close();
    onRequestClose();
  };

  const renderRightActions = () => (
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
  );

  return (
    <ReanimatedSwipeable
      ref={swipeableRef}
      friction={1}
      overshootRight
      overshootFriction={8}
      rightThreshold={SWIPE_ACTION_WIDTH / 2}
      containerStyle={styles.swipeRow}
      childrenContainerStyle={styles.swipeCard}
      renderRightActions={renderRightActions}
      onSwipeableOpen={() => onRequestOpen(post.id)}
      onSwipeableClose={onRequestClose}
    >
      <PostItem
        badge={post.badge}
        timestamp={post.timestamp}
        content={post.content}
        userFullName={post.userFullName}
        style={styles.swipePostCard}
        onPress={() => {
          closeActions();
          onOpenPost(post.id);
        }}
      />
    </ReanimatedSwipeable>
  );
}

const styles = StyleSheet.create({
  swipeActions: {
    flexDirection: 'row',
    alignItems: 'stretch',
    width: SWIPE_ACTION_WIDTH,
  },
  swipeRow: {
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
});
