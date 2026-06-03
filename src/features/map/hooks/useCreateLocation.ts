import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createLocation } from '@/features/map/services/locationsService';

type UseCreateLocationOptions = {
  onSuccess?: () => void;
};

export function useCreateLocation(options?: UseCreateLocationOptions) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createLocation,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['locations'] });
      options?.onSuccess?.();
    },
    onError: (err) => {
      console.error('[locations] Kunne ikke oprette placering:', err);
    },
  });
}
