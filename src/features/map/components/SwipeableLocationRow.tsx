import { useEffect, useRef } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import ReanimatedSwipeable, {
  type SwipeableMethods,
} from 'react-native-gesture-handler/ReanimatedSwipeable';
import MapListItem from '@/features/map/components/MapListItem';
import { colors } from '@/themes/colors';
import { space } from '@/themes/space';
import { type Location } from '@/features/map/types/locationType';
import { type LocationIconName } from '@/features/map/constants';

type Props = {
  location: Location;
  iconForeground: string;
  iconBackground: string;
  isSelected: boolean;
  isDeleting: boolean;
  isOpen: boolean;
  onSelect: (id: string) => void;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  onRequestOpen: (id: string) => void;
  onRequestClose: () => void;
};

export default function SwipeableLocationRow({
  location,
  iconForeground,
  iconBackground,
  isSelected,
  isDeleting,
  isOpen,
  onSelect,
  onEdit,
  onDelete,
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

  function closeActions() {
    swipeableRef.current?.close();
    onRequestClose();
  }

  const renderRightActions = () => (
    <View style={styles.swipeActions}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Rediger placering"
        style={({ pressed }) => [
          styles.swipeButton,
          styles.swipeEditButton,
          pressed && styles.swipeButtonPressed,
        ]}
        onPress={() => {
          closeActions();
          onEdit(location.id);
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
        accessibilityLabel={isDeleting ? 'Sletter placering' : 'Slet placering'}
        accessibilityState={{ disabled: isDeleting }}
        style={({ pressed }) => [
          styles.swipeButton,
          styles.swipeDeleteButton,
          pressed && styles.swipeButtonPressed,
          isDeleting && styles.swipeButtonDisabled,
        ]}
        onPress={() => {
          closeActions();
          onDelete(location.id);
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
      onSwipeableOpen={() => onRequestOpen(location.id)}
      onSwipeableClose={onRequestClose}
    >
      <MapListItem
        id={location.id}
        title={location.title}
        subtitle={location.content ?? ''}
        iconName={location.icon as LocationIconName}
        iconForeground={iconForeground}
        iconBackground={iconBackground}
        isSelected={isSelected}
        onPress={(id) => {
          closeActions();
          onSelect(id);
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
