import { useMutation, useQueryClient } from '@tanstack/react-query';
import { updateLocation } from '@/features/map/services/locationsService';

type UpdateLocationInput = {
  locationId: string;
  title: string;
  content?: string;
  coordinates?: string;
  icon?: string;
  color?: string;
};

type UseUpdateLocationOptions = {
  onSuccess?: () => void;
};

export function useUpdateLocation(options?: UseUpdateLocationOptions) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ locationId, ...data }: UpdateLocationInput) =>
      updateLocation(locationId, data),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['locations'] });
      options?.onSuccess?.();
    },
    onError: (err) => {
      console.error('[locations] Kunne ikke opdatere placering:', err);
    },
  });
}
