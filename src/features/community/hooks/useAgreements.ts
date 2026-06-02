import { useQuery } from '@tanstack/react-query';
import { getAgreements } from '../services/communityService';

export function useAgreements() {
  const query = useQuery({
    queryKey: ['agreements'],
    queryFn: getAgreements,
  });

  return {
    agreements: query.data ?? [],
    isLoading: query.isLoading,
  };
}
