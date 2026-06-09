import { useSelector } from '@legendapp/state/react';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { getContacts$ } from '../state/communityObservables';

export function useContacts() {
  const { session } = useAuth();
  const userId = session?.user?.id;

  const contacts = useSelector(() =>
    userId ? getContacts$(userId).data.get() : [],
  );
  const isLoadedLocal = useSelector(() =>
    userId ? getContacts$(userId).state.isLoadedLocal.get() : false,
  );
  return {
    contacts: contacts ?? [],
    isLoading: !!userId && !isLoadedLocal,
  };
}
