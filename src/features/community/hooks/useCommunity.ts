import { useQuery } from '@tanstack/react-query';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { getCommunity } from '../services/communityService';

export function useCommunity() {
  const { session } = useAuth();
  const userId = session?.user?.id;

  const query = useQuery({
    queryKey: ['community', userId],
    queryFn: getCommunity,
    enabled: !!userId,
  });

  return {
    community: query.data ?? null,
    isLoading: query.isLoading,
  };
}
