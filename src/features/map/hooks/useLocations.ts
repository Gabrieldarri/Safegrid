import { useMutation } from '@tanstack/react-query';
import { useSelector } from '@legendapp/state/react';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { mapMutationKeys } from '@/features/map/mutations';
import { getLocations$ } from '@/features/map/state/mapObservables';

export function useLocations() {
  const { session } = useAuth();
  const userId = session?.user?.id;

  const locations = useSelector(() =>
    userId ? getLocations$(userId).data.get() : [],
  );
  const isLoadedLocal = useSelector(() =>
    userId ? getLocations$(userId).state.isLoadedLocal.get() : false,
  );

  const deleteMutation = useMutation<void, Error, string>({
    mutationKey: mapMutationKeys.deleteLocation,
  });

  return {
    locations: locations ?? [],
    isLoading: !!userId && !isLoadedLocal,
    isError: false,
    error: null as Error | null,
    handleDeleteLocation: (id: string) => deleteMutation.mutate(id),
    deletingLocationId: deleteMutation.variables ?? null,
    isDeletingLocation: deleteMutation.isPending,
  };
}
