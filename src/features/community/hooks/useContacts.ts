import { useQuery } from '@tanstack/react-query';
import { getContacts } from '../services/communityService';

export function useContacts() {
  const query = useQuery({
    queryKey: ['contacts'],
    queryFn: getContacts,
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
