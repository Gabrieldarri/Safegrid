import { router } from 'expo-router';
import { useCreateLocation } from '@/features/map/hooks/useCreateLocation';
import LocationForm from '@/features/map/components/LocationForm';

export default function CreateLocationScreen() {
  const mutation = useCreateLocation({
    onSuccess: () => router.back(),
  });

  return (
    <LocationForm
      submitLabel="Opret placering"
      isSubmitting={mutation.isPending}
      submitError={
        mutation.isError ? (mutation.error?.message ?? 'Der skete en fejl') : null
      }
      onSubmit={(values) => mutation.mutate(values)}
    />
  );
}
