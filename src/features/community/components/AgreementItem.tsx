import { Alert, Pressable, StyleSheet, View } from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import AppText from '@/components/AppText';
import { colors } from '@/themes/colors';
import { radius } from '@/themes/radius';
import { space } from '@/themes/space';
import type { Agreement } from '../types';

type Props = {
  agreement: Agreement;
  onPress: () => void;
  onDelete: () => void;
};

export default function AgreementItem({ agreement, onPress, onDelete }: Props) {
  function handleDelete() {
    Alert.alert('Slet aftale', `Er du sikker på at du vil slette "${agreement.title}"?`, [
      { text: 'Annuller', style: 'cancel' },
      { text: 'Slet', style: 'destructive', onPress: onDelete },
    ]);
  }

  return (
    <Pressable onPress={onPress} style={styles.container}>
      <View style={styles.icon}>
        <MaterialIcons name="description" size={20} color={colors.orange.foreground} />
      </View>
      <View style={styles.text}>
        <AppText variant="title">{agreement.title}</AppText>
        <AppText variant="secondary" numberOfLines={1}>{agreement.content}</AppText>
      </View>
      <Pressable onPress={handleDelete} hitSlop={8}>
        <MaterialIcons name="delete-outline" size={18} color={colors.textMuted} />
      </Pressable>
      <MaterialIcons name="chevron-right" size={20} color={colors.textMuted} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
    backgroundColor: colors.foreground,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: space.lg,
  },
  icon: {
    width: 40,
    height: 40,
    borderRadius: radius.full,
    backgroundColor: colors.orange.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    flex: 1,
    gap: space.xxs,
  },
});
