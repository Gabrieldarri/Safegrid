import { useEffect, useRef } from 'react';
import { Alert, Pressable, StyleSheet, View } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import ReanimatedSwipeable, {
  type SwipeableMethods,
} from 'react-native-gesture-handler/ReanimatedSwipeable';
import AgreementItem from '@/features/community/components/AgreementItem';
import { colors } from '@/themes/colors';
import { space } from '@/themes/space';
import type { Agreement } from '../types';

type Props = {
  agreement: Agreement;
  onPress: () => void;
  onEdit: () => void;
  onDelete: () => void;
  isOpen: boolean;
  onRequestOpen: (agreementId: string) => void;
  onRequestClose: () => void;
};

export default function SwipeableAgreementItem({
  agreement,
  onPress,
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
      'Slet aftale',
      `Er du sikker på at du vil slette "${agreement.title}"?`,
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
        accessibilityLabel="Rediger aftale"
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
        accessibilityLabel="Slet aftale"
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
      onSwipeableOpen={() => onRequestOpen(agreement.id)}
      onSwipeableClose={onRequestClose}
    >
      <AgreementItem agreement={agreement} onPress={onPress} />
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
