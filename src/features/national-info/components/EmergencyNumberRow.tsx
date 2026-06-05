import { Alert, Linking, Pressable, StyleSheet, View } from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import AppText from '@/components/AppText';
import { colors } from '@/themes/colors';
import { space } from '@/themes/space';
import type {
  EmergencyNumber,
  EmergencyNumberVariant,
} from '../types/emergencyNumber';
import EmergencyPhoneIcon from './EmergencyPhoneIcon';

type EmergencyNumberRowProps = {
  item: EmergencyNumber;
};

const VARIANT_THEME: Record<
  EmergencyNumberVariant,
  { accent: string; background: string; border: string }
> = {
  emergency: colors.emergency112,
  police: colors.police114,
  medical: colors.medical1813,
};

export default function EmergencyNumberRow({ item }: EmergencyNumberRowProps) {
  const theme = VARIANT_THEME[item.variant];

  const handlePress = async () => {
    const url = `tel:${item.number}`;

    try {
      const canOpen = await Linking.canOpenURL(url);
      if (!canOpen) {
        Alert.alert(
          'Kan ikke ringe',
          `Denne enhed kan ikke starte et opkald til ${item.number}.`,
        );
        return;
      }

      await Linking.openURL(url);
    } catch (err) {
      console.error('[national-info] Failed to open phone URL:', err);
      Alert.alert(
        'Kan ikke ringe',
        `Kunne ikke starte opkald til ${item.number}. Prøv igen.`,
      );
    }
  };

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: theme.background,
          borderColor: theme.border,
        },
      ]}
    >
      <Pressable
        onPress={() => {
          void handlePress();
        }}
        style={styles.row}
        accessibilityRole="button"
        accessibilityLabel={`Ring ${item.number}, ${item.title}`}
      >
        <EmergencyPhoneIcon />
        <View style={styles.content}>
          <AppText
            variant="headline"
            style={[styles.number, { color: theme.accent }]}
          >
            {item.number}
          </AppText>
          <AppText variant="body">{item.title}</AppText>
          <AppText variant="caption1">{item.subtitle}</AppText>
        </View>
        <MaterialIcons
          name="chevron-right"
          size={16}
          color={colors.textMuted}
        />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: space.lg,
    borderWidth: 1,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
    padding: space.lg,
  },
  content: {
    flex: 1,
    gap: 2,
  },
  number: {
    fontSize: 22,
    lineHeight: 26,
    letterSpacing: -0.3,
  },
});
