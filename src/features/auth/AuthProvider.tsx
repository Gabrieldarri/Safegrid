import { useSelector } from '@legendapp/state/react';
import { useEffect, useMemo, type ReactNode } from 'react';
import { AuthContext } from '@/features/auth/context/AuthContext';
import { authSession$ } from '@/features/auth/state/auth$';
import { initAuth } from '@/services/auth';

export function AuthProvider({ children }: { children: ReactNode }) {
  const session = useSelector(() => authSession$.session.get());
  const isLoading = useSelector(() => authSession$.isLoading.get());
  const connectionMode = useSelector(() => authSession$.connectionMode.get());

  useEffect(() => {
    let cleanup: (() => void) | undefined;
    let isMounted = true;

    void initAuth().then((unsubscribe) => {
      if (isMounted) {
        cleanup = unsubscribe;
        return;
      }

      unsubscribe();
    });

    return () => {
      isMounted = false;
      cleanup?.();
    };
  }, []);

  const value = useMemo(
    () => ({
      session,
      isLoading,
      connectionMode,
    }),
    [connectionMode, isLoading, session],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
