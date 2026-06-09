import { useEffect, useRef } from 'react';
import { Alert, Pressable, StyleSheet, View } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import ReanimatedSwipeable, {
  type SwipeableMethods,
} from 'react-native-gesture-handler/ReanimatedSwipeable';
import ContactCard from '@/features/community/components/ContactCard';
import { colors } from '@/themes/colors';
import { space } from '@/themes/space';
import type { Contact } from '../types';

type Props = {
  contact: Contact;
  onEdit: () => void;
  onDelete: () => void;
  isOpen: boolean;
  onRequestOpen: (contactId: string) => void;
  onRequestClose: () => void;
};

export default function SwipeableContactCard({
  contact,
  onEdit,
  onDelete,
  isOpen,
  onRequestOpen,
  onRequestClose,
}: Props) {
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

  function handleDelete() {
    closeActions();
    Alert.alert(
      'Slet kontakt',
      `Er du sikker på at du vil slette ${contact.name}?`,
      [
        { text: 'Annuller', style: 'cancel' },
        { text: 'Slet', style: 'destructive', onPress: onDelete },
      ],
    );
  }

  const renderRightActions = () => (
    <View style={styles.swipeActions}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Rediger kontakt"
        style={({ pressed }) => [
          styles.swipeButton,
          styles.swipeEditButton,
          pressed && styles.swipeButtonPressed,
        ]}
        onPress={() => {
          closeActions();
          onEdit();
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
        accessibilityLabel="Slet kontakt"
        style={({ pressed }) => [
          styles.swipeButton,
          styles.swipeDeleteButton,
          pressed && styles.swipeButtonPressed,
        ]}
        onPress={handleDelete}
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
      onSwipeableOpen={() => onRequestOpen(contact.id)}
      onSwipeableClose={onRequestClose}
    >
      <ContactCard contact={contact} />
    </ReanimatedSwipeable>
  );
}

const styles = StyleSheet.create({
  swipeActions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: space.md,
    paddingLeft: space.md,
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
});
