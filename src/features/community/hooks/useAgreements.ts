import { useSelector } from '@legendapp/state/react';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { getAgreements$ } from '../state/communityObservables';

export function useAgreements() {
  const { session } = useAuth();
  const userId = session?.user?.id;

  const agreements = useSelector(() =>
    userId ? getAgreements$(userId).data.get() : [],
  );
  const isLoadedLocal = useSelector(() =>
    userId ? getAgreements$(userId).state.isLoadedLocal.get() : false,
  );

  return {
    agreements: agreements ?? [],
    isLoading: !!userId && !isLoadedLocal,
  };
}
