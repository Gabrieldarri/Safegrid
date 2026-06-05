import { Pressable, StyleSheet, View } from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import AppText from '@/components/AppText';
import { colors } from '@/themes/colors';
import { radius } from '@/themes/radius';
import { space } from '@/themes/space';
import type { Agreement } from '../types';

type Props = {
  agreement: Agreement;
  onPress: () => void;
};

export default function AgreementItem({ agreement, onPress }: Props) {
  return (
    <Pressable onPress={onPress} style={styles.container}>
      <View style={styles.icon}>
        <MaterialIcons
          name="description"
          size={20}
          color={colors.orange.foreground}
        />
      </View>
      <View style={styles.text}>
        <AppText variant="headline">{agreement.title}</AppText>
        <AppText variant="caption1" numberOfLines={1}>
          {agreement.content}
        </AppText>
      </View>
      <MaterialIcons
        name="chevron-right"
        size={20}
        color={colors.textMuted}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.foreground,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingVertical: space.lg,
    paddingHorizontal: space.lg,
    gap: space.md,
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
