import { useMutation } from '@tanstack/react-query';
import { mapMutationKeys } from '@/features/map/mutations';
import type { UpdateLocationInput } from '@/features/map/mutations/locations.mutations';
import type { Location } from '@/features/map/types/locationType';

type UseUpdateLocationOptions = {
  onSuccess?: () => void;
};

export function useUpdateLocation(options?: UseUpdateLocationOptions) {
  const mutation = useMutation<Location, Error, UpdateLocationInput>({
    mutationKey: mapMutationKeys.updateLocation,
  });

  return {
    ...mutation,
    mutate: (data: UpdateLocationInput) => {
      mutation.mutate(data, {
        onError: (err) =>
          console.error('[locations] Kunne ikke opdatere placering:', err),
      });
      queueMicrotask(() => options?.onSuccess?.());
    },
  };
}
