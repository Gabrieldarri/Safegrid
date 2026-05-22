import { useSelector } from '@legendapp/state/react';
import { createContext, useEffect, useMemo, type ReactNode } from 'react';
import { initAuth } from '@/services/auth';
import { auth$, authSession$ } from '@/state/auth/auth$';
import type { AuthContextValue } from '@/types/auth';

export const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const session = useSelector(() => authSession$.session.get());
  const isLoading = useSelector(() => authSession$.isLoading.get());
  const connectionMode = useSelector(() => auth$.connectionMode.get());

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
