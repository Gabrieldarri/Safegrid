import { useQuery } from '@tanstack/react-query';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { getAgreements } from '../services/communityService';

export function useAgreements() {
  const { session } = useAuth();
  const userId = session?.user?.id;

  const query = useQuery({
    queryKey: ['agreements', userId],
    queryFn: getAgreements,
    enabled: !!userId,
  });

  return {
    agreements: query.data ?? [],
    isLoading: query.isLoading,
  };
}
