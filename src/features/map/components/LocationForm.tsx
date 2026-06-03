import { useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { router } from 'expo-router';
import * as Location from 'expo-location';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import AppText from '@/components/AppText';
import { Button } from '@/components/Button';
import { TextField } from '@/components/TextField';
import { colors } from '@/themes/colors';
import { radius } from '@/themes/radius';
import { space } from '@/themes/space';
import LocationIconPicker from '@/features/map/components/LocationIconPicker';
import {
  DEFAULT_COLOR,
  DEFAULT_ICON,
  type LocationColorKey,
  type LocationIconName,
} from '@/features/map/constants';
import { isValidCoordinateString } from '@/features/map/utils/coordinates';

export type LocationFormValues = {
  title: string;
  content?: string;
  coordinates?: string;
  icon: LocationIconName;
  color: LocationColorKey;
};

type Props = {
  initialValues?: Partial<LocationFormValues>;
  submitLabel: string;
  isSubmitting: boolean;
  submitError?: string | null;
  onSubmit: (values: LocationFormValues) => void;
};

export default function LocationForm({
  initialValues,
  submitLabel,
  isSubmitting,
  submitError,
  onSubmit,
}: Props) {
  const [title, setTitle] = useState(initialValues?.title ?? '');
  const [content, setContent] = useState(initialValues?.content ?? '');
  const [coordinates, setCoordinates] = useState(
    initialValues?.coordinates ?? '',
  );
  const [icon, setIcon] = useState<LocationIconName>(
    initialValues?.icon ?? DEFAULT_ICON,
  );
  const [color, setColor] = useState<LocationColorKey>(
    initialValues?.color ?? DEFAULT_COLOR,
  );
  const [locating, setLocating] = useState(false);
  const [locationError, setLocationError] = useState<string | null>(null);

  const trimmedCoordinates = coordinates.trim();
  const coordinatesValid =
    trimmedCoordinates.length === 0 || isValidCoordinateString(trimmedCoordinates);
  const isValid = title.trim().length > 0 && coordinatesValid;

  async function handleUseLocation() {
    setLocating(true);
    setLocationError(null);
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setLocationError('Adgang til lokation blev afvist');
        return;
      }
      const position =
        (await Location.getLastKnownPositionAsync()) ??
        (await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.Balanced,
        }));
      const { latitude, longitude } = position.coords;
      setCoordinates(`${latitude.toFixed(6)},${longitude.toFixed(6)}`);
    } catch {
      setLocationError('Kunne ikke hente lokation');
    } finally {
      setLocating(false);
    }
  }

  function handleSubmit() {
    onSubmit({
      title: title.trim(),
      content: content.trim() || undefined,
      coordinates: trimmedCoordinates || undefined,
      icon,
      color,
    });
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.flex}
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <TextField
          label="Navn"
          value={title}
          onChangeText={setTitle}
          autoCapitalize="sentences"
        />

        <TextField
          label="Beskrivelse (valgfrit)"
          value={content}
          onChangeText={setContent}
          autoCapitalize="sentences"
        />

        <View style={styles.coordinateRow}>
          <View style={styles.coordinateInput}>
            <TextField
              label="Koordinater (valgfrit)"
              value={coordinates}
              onChangeText={(v) => {
                setCoordinates(v);
                setLocationError(null);
              }}
              keyboardType="decimal-pad"
              autoCapitalize="none"
            />
          </View>
          <Pressable
            style={({ pressed }) => [
              styles.useLocationButton,
              pressed && styles.useLocationButtonPressed,
            ]}
            onPress={handleUseLocation}
            disabled={locating}
          >
            {locating ? (
              <ActivityIndicator
                size="small"
                color={colors.emerald.foreground}
              />
            ) : (
              <MaterialIcons
                name="my-location"
                size={18}
                color={colors.emerald.foreground}
              />
            )}
          </Pressable>
        </View>
        {!coordinatesValid ? (
          <AppText variant="secondary" style={styles.errorText}>
            Ugyldige koordinater. Brug formatet: 55.676098,12.568337
          </AppText>
        ) : null}
        {locationError ? (
          <AppText variant="secondary" style={styles.errorText}>
            {locationError}
          </AppText>
        ) : null}

        <LocationIconPicker
          selectedIcon={icon}
          selectedColor={color}
          onIconChange={setIcon}
          onColorChange={setColor}
        />

        {submitError ? (
          <AppText variant="secondary" style={styles.errorText}>
            {submitError}
          </AppText>
        ) : null}

        <View style={styles.buttonRow}>
          <Button title="Annuller" onPress={() => router.back()} />
          <View style={styles.spacer} />
          <Button
            title={submitLabel}
            onPress={handleSubmit}
            disabled={!isValid}
            loading={isSubmitting}
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  scrollContent: {
    padding: space.xl,
    gap: space.md,
  },
  coordinateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.sm,
  },
  coordinateInput: {
    flex: 1,
  },
  useLocationButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.xs,
    paddingHorizontal: space.md,
    paddingVertical: space.md,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.emerald.foreground,
    backgroundColor: colors.emerald.background,
    marginTop: 8,
  },
  useLocationButtonPressed: {
    opacity: 0.75,
  },
  errorText: {
    color: colors.orange.foreground,
  },
  buttonRow: {
    flexDirection: 'row',
    marginTop: space.lg,
  },
  spacer: {
    width: space.md,
  },
});
