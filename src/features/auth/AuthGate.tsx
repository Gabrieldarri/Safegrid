import { Redirect, useSegments } from 'expo-router';
import type { ReactNode } from 'react';
import { useAuth } from '@/features/auth/hooks/useAuth';

export function AuthGate({ children }: { children: ReactNode }) {
  const { session, isLoading } = useAuth();
  const segments = useSegments();

  if (isLoading) {
    return null;
  }

  const inAuthGroup = segments[0] === '(auth)';

  if (!session && !inAuthGroup) {
    return <Redirect href="/(auth)/signup" />;
  }

  if (session && inAuthGroup) {
    return <Redirect href="/(app)" />;
  }

  return children;
}
