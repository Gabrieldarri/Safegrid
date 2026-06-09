import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import AppText from '@/components/AppText';
import { colors } from '@/themes/colors';
import { radius } from '@/themes/radius';
import { space } from '@/themes/space';
import {
  locationColors,
  locationIcons,
  type LocationIconName,
} from '../constants';

type Props = {
  selectedIcon: LocationIconName;
  selectedColor: string;
  onIconChange: (icon: LocationIconName) => void;
  onColorChange: (colorKey: string) => void;
};

export default function LocationIconPicker({
  selectedIcon,
  selectedColor,
  onIconChange,
  onColorChange,
}: Props) {
  const activeColor =
    locationColors.find((c) => c.key === selectedColor) ?? locationColors[0];

  return (
    <View style={styles.container}>
      <AppText variant="subhead" style={styles.label}>
        Farve
      </AppText>
      <View style={styles.colorRow}>
        {locationColors.map((color) => {
          const isActive = color.key === selectedColor;
          return (
            <Pressable
              key={color.key}
              onPress={() => onColorChange(color.key)}
              style={[
                styles.colorSwatch,
                {
                  backgroundColor: color.background,
                  borderColor: color.foreground,
                },
                isActive && styles.colorSwatchActive,
              ]}
            >
              {isActive && (
                <MaterialIcons
                  name="check"
                  size={20}
                  color={color.foreground}
                />
              )}
            </Pressable>
          );
        })}
      </View>

      <AppText variant="subhead" style={styles.label}>
        Ikon
      </AppText>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View style={styles.iconGrid}>
          {locationIcons.map((icon) => {
            const isActive = icon.name === selectedIcon;
            return (
              <Pressable
                key={icon.name}
                onPress={() => onIconChange(icon.name)}
                style={[
                  styles.iconItem,
                  {
                    backgroundColor: isActive
                      ? activeColor.background
                      : colors.foreground,
                    borderColor: isActive
                      ? activeColor.foreground
                      : colors.border,
                  },
                ]}
              >
                <MaterialIcons
                  name={icon.name}
                  size={22}
                  color={isActive ? activeColor.foreground : colors.textMuted}
                />
                <AppText
                  variant="caption1"
                  style={[
                    styles.iconLabel,
                    isActive && { color: activeColor.foreground },
                  ]}
                >
                  {icon.label}
                </AppText>
              </Pressable>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: space.sm,
  },
  label: {
    marginBottom: space.xs,
  },
  colorRow: {
    flexDirection: 'row',
    gap: space.sm,
    marginBottom: space.md,
  },
  colorSwatch: {
    width: 44,
    height: 44,
    borderRadius: radius.full,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  colorSwatchActive: {
    borderWidth: 2,
  },
  iconGrid: {
    flexDirection: 'row',
    gap: space.sm,
    paddingBottom: space.sm,
  },
  iconItem: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: space.xxs,
    paddingVertical: space.sm,
    paddingHorizontal: space.md,
    borderRadius: radius.md,
    borderWidth: 1,
    minWidth: 68,
  },
  iconLabel: {
    fontSize: 10,
  },
});
