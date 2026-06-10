import { useMutation } from '@tanstack/react-query';
import { mapMutationKeys } from '@/features/map/mutations';
import type { CreateLocationInput } from '@/features/map/mutations/locations.mutations';
import type { Location } from '@/features/map/types/locationType';

type UseCreateLocationOptions = {
  onSuccess?: () => void;
};

export function useCreateLocation(options?: UseCreateLocationOptions) {
  const mutation = useMutation<Location, Error, CreateLocationInput>({
    mutationKey: mapMutationKeys.createLocation,
  });

  return {
    ...mutation,
    mutate: (data: CreateLocationInput) => {
      mutation.mutate(data, {
        onError: (err) =>
          console.error('[locations] Kunne ikke oprette placering:', err),
      });
      // onSuccess from RQ only fires after server sync — not while offline.
      // Navigate after the synchronous optimistic onMutate instead.
      queueMicrotask(() => options?.onSuccess?.());
    },
  };
}
