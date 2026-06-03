import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { deleteLocation, getLocations } from '@/features/map/services/locationsService';
import { type Location } from '@/features/map/types/locationType';

const QUERY_KEY = ['locations'] as const;

export function useLocations() {
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: QUERY_KEY,
    queryFn: getLocations,
  });

  const deleteMutation = useMutation({
    mutationFn: deleteLocation,
    onMutate: async (locationId) => {
      await queryClient.cancelQueries({ queryKey: QUERY_KEY });
      const previous = queryClient.getQueryData<Location[]>(QUERY_KEY);
      queryClient.setQueryData<Location[]>(QUERY_KEY, (current) =>
        current?.filter((l) => l.id !== locationId) ?? [],
      );
      return { previous };
    },
    onError: (err, _id, context) => {
      console.error('[locations] Kunne ikke slette placering:', err);
      if (context?.previous) {
        queryClient.setQueryData(QUERY_KEY, context.previous);
      }
    },
  });

  return {
    locations: query.data ?? [],
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error,
    refetch: query.refetch,
    handleDeleteLocation: (id: string) => deleteMutation.mutate(id),
    deletingLocationId: deleteMutation.variables ?? null,
    isDeletingLocation: deleteMutation.isPending,
  };
}
