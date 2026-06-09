import { useMutation, useQuery } from '@tanstack/react-query';
import { useSelector } from '@legendapp/state/react';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { mapMutationKeys } from '@/features/map/mutations';
import {
  getLocations$,
  locationsQueryOptions,
} from '@/features/map/state/mapObservables';

export function useLocations() {
  const { session } = useAuth();
  const userId = session?.user?.id;

  const locations = useSelector(() =>
    userId ? getLocations$(userId).data.get() : [],
  );
  const isLoadedLocal = useSelector(() =>
    userId ? getLocations$(userId).state.isLoadedLocal.get() : false,
  );

  const locationsQuery = useQuery({
    queryKey: ['locations', userId] as const,
    queryFn: () => locationsQueryOptions(userId!).queryFn(),
    enabled: !!userId,
  });

  const deleteMutation = useMutation<void, Error, string>({
    mutationKey: mapMutationKeys.deleteLocation,
  });

  return {
    locations: locations ?? [],
    isLoading: !!userId && !isLoadedLocal,
    isError: locationsQuery.isError,
    error: locationsQuery.error,
    handleDeleteLocation: (id: string) => deleteMutation.mutate(id),
    deletingLocationId: deleteMutation.variables ?? null,
    isDeletingLocation: deleteMutation.isPending,
  };
}
