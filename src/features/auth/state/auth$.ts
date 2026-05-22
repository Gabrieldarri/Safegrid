import '@/features/auth/state/initPersist';
import { observable } from '@legendapp/state';
import { persistObservable } from '@legendapp/state/persist';
import { ObservablePersistAsyncStorage } from '@legendapp/state/persist-plugins/async-storage';
import type { Session } from '@supabase/supabase-js';

export type ConnectionMode = 'online' | 'offline' | 'unknown';

export type AuthStore = {
  hasOfflineProfile: boolean;
  offlineEmail: string | null;
  passwordVerifier: string | null;
  deviceSalt: string | null;
  connectionMode: ConnectionMode;
};

export const auth$ = persistObservable<AuthStore>(
  {
    hasOfflineProfile: false,
    offlineEmail: null,
    passwordVerifier: null,
    deviceSalt: null,
    connectionMode: 'unknown',
  },
  {
    local: 'auth-offline',
    pluginLocal: ObservablePersistAsyncStorage,
  },
);

export const authSession$ = observable<{
  session: Session | null;
  isLoading: boolean;
}>({
  session: null,
  isLoading: true,
});
