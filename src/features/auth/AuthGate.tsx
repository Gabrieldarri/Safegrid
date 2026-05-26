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

    const inAuthGroup = segments[0] === '(auth)';

    if (!session && !inAuthGroup) {
      router.replace('/(auth)/signup');
      return;
    }

    if (session && inAuthGroup) {
      router.replace('/(app)');
    }
  }, [isLoading, router, segments, session]);

  if (isLoading) {
    return null;
  }

  return children;
}
