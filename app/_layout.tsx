import '@/features/auth/state/initPersist';
import '@/clients/connectivityConfig';
import '@/features/community/mutations';
import '@/features/map/mutations';
import '@/features/posts/mutations';
import '@/features/profile/mutations';
import { onlineManager } from '@tanstack/react-query';
import { PersistQueryClientProvider } from '@tanstack/react-query-persist-client';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { StyleSheet } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { queryClient } from '@/clients/queryClient';
import { persistOptions } from '@/clients/queryPersister';
import { colors } from '@/themes/colors';
import { interFonts } from '@/themes/fonts';
import { AuthGate } from '@/features/auth/AuthGate';
import { AuthProvider } from '@/features/auth/AuthProvider';
import { useAuth } from '@/features/auth/hooks/useAuth';

SplashScreen.preventAutoHideAsync();

function RootNavigator() {
  return (
    <AuthGate>
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: {
            backgroundColor: colors.background,
          },
        }}
      />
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
  const [fontsLoaded, fontError] = useFonts(interFonts);
  const fontsReady = fontsLoaded || !!fontError;

  useEffect(() => {
    if (fontError) {
      console.warn('[fonts] Failed to load font:', fontError);
    }
  }, [fontError]);

  if (!fontsReady) {
    return null;
  }

  return (
    <GestureHandlerRootView style={styles.root}>
      <PersistQueryClientProvider
        client={queryClient}
        persistOptions={persistOptions}
        onSuccess={() => {
          if (onlineManager.isOnline()) {
            void queryClient.resumePausedMutations();
          }
        }}
      >
        <AuthProvider>
          <SplashGate fontsReady={fontsReady} />
        </AuthProvider>
      </PersistQueryClientProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
});
