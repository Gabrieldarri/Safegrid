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
      rightThreshold={38}
      renderRightActions={renderRightActions}
      onSwipeableOpen={() => onRequestOpen(post.id)}
      onSwipeableClose={onRequestClose}
    >
      <PostItem
        badge={post.badge}
        timestamp={post.timestamp}
        content={post.content}
        userFullName={post.userFullName}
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
    width: '45%',
    alignItems: 'center',
    justifyContent: 'center',
    gap: space.md,
  },
  swipeButton: {
    justifyContent: 'center',
    alignItems: 'center',
    height: 50,
    width: 50,
    borderRadius: 999,
    borderWidth: 1,
  },
  swipeEditButton: {
    backgroundColor: colors.edit.background,
    borderColor: colors.edit.foreground,
  },
  swipeDeleteButton: {
    borderColor: colors.delete.foreground,
    backgroundColor: colors.delete.background,
  },
  swipeButtonPressed: {
    opacity: 0.85,
  },
  swipeButtonDisabled: {
    opacity: 0.6,
  },
});
