import '@/features/auth/state/initPersist';
import { QueryClientProvider } from '@tanstack/react-query';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { queryClient } from '@/clients/queryClient';
import { AuthGate } from '@/features/auth/AuthGate';
import { AuthProvider } from '@/features/auth/AuthProvider';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { plusJakartaSansFonts } from '@/themes/fonts';

SplashScreen.preventAutoHideAsync();

function RootNavigator() {
  return (
    <AuthGate>
      <Stack screenOptions={{ headerShown: false }} />
    </AuthGate>
  );
}

function SplashGate({ fontsReady }: { fontsReady: boolean }) {
  const { isLoading } = useAuth();

  useEffect(() => {
    if (fontsReady && !isLoading) {
      SplashScreen.hideAsync();
    }
  }, [fontsReady, isLoading]);

  return <RootNavigator />;
}

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts(plusJakartaSansFonts);
  const fontsReady = fontsLoaded || !!fontError;

  useEffect(() => {
    if (fontError) {
      console.warn('[fonts] Failed to load Plus Jakarta Sans:', fontError);
    }
  }, [fontError]);

  if (!fontsReady) {
    return null;
  }

  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <SplashGate fontsReady={fontsReady} />
      </AuthProvider>
    </QueryClientProvider>
  );
}
