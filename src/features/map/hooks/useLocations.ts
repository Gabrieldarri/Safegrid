import { useQuery } from '@tanstack/react-query';
import { getLocations } from '@/features/map/services/locationsService';

export function useLocations() {
  const query = useQuery({
    queryKey: ['locations'],
    queryFn: getLocations,
  });

  return {
    locations: query.data ?? [],
    isLoading: query.isLoading,
    error: query.error,
    refetch: query.refetch,
  };
}
