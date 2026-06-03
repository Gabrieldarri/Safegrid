import { useEffect } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { colors } from '@/themes/colors';
import { useUpdateLocation } from '@/features/map/hooks/useUpdateLocation';
import { useLocations } from '@/features/map/hooks/useLocations';
import LocationForm from '@/features/map/components/LocationForm';

export default function EditLocationScreen() {
  const { locationId } = useLocalSearchParams<{ locationId: string }>();
  const { locations, isLoading } = useLocations();
  const location = locations.find((l) => l.id === locationId);

  const mutation = useUpdateLocation({
    onSuccess: () => router.back(),
  });

  useEffect(() => {
    if (!locationId) router.back();
  }, [locationId]);

  if (!locationId) return null;

  if (!location) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="small" color={colors.textMuted} />
      </View>
    );
  }

  return (
    <LocationForm
      initialValues={{
        title: location.title,
        content: location.content ?? '',
        coordinates: location.coordinates ?? '',
        icon: location.icon,
        color: location.color,
      }}
      submitLabel="Gem ændringer"
      isSubmitting={mutation.isPending}
      submitError={
        mutation.isError
          ? (mutation.error?.message ?? 'Der skete en fejl')
          : !isLoading && !location
            ? 'Placeringen blev ikke fundet'
            : null
      }
      onSubmit={(values) => mutation.mutate({ locationId, ...values })}
    />
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
