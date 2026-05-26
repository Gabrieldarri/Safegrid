import { useRouter, useSegments } from 'expo-router';
import { useEffect, type ReactNode } from 'react';
import { useAuth } from '@/features/auth/hooks/useAuth';

export function AuthGate({ children }: { children: ReactNode }) {
  const { session, isLoading } = useAuth();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (isLoading) {
      return;
    }

    const group = segments[0];
    const inAuthGroup = group === '(auth)';
    const inAppGroup = group === '(app)';

    if (!session) {
      if (!inAuthGroup) {
        router.replace('/(auth)/login');
      }
      return;
    }

    if (!inAppGroup) {
      router.replace('/(app)');
    }
  }, [isLoading, router, segments, session]);

  if (isLoading) {
    return null;
  }

  return children;
}
