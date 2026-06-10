import { useSelector } from '@legendapp/state/react';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { getCommunity$ } from '../state/communityObservables';

export function useCommunity() {
  const { session } = useAuth();
  const userId = session?.user?.id;

  const community = useSelector(() =>
    userId ? getCommunity$(userId).data.get() : null,
  );
  const isLoadedLocal = useSelector(() =>
    userId ? getCommunity$(userId).state.isLoadedLocal.get() : false,
  );

  return {
    community: community ?? null,
    isLoading: !!userId && !isLoadedLocal,
  };
}
