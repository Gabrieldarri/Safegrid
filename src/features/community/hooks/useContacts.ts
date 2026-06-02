import { useQuery } from '@tanstack/react-query';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { getContacts } from '../services/communityService';

export function useContacts() {
  const { session } = useAuth();
  const userId = session?.user?.id;

  const query = useQuery({
    queryKey: ['contacts', userId],
    queryFn: getContacts,
    enabled: !!userId,
  });

  const lastUpdated = query.dataUpdatedAt
    ? new Date(query.dataUpdatedAt).toLocaleString('da-DK', {
        day: 'numeric',
        month: 'long',
        hour: '2-digit',
        minute: '2-digit',
      })
    : null;

  return {
    contacts: query.data ?? [],
    isLoading: query.isLoading,
    lastUpdated,
  };
}
