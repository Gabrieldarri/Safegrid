import '@/features/auth/state/initPersist';
import { observable } from '@legendapp/state';
import { persistObservable } from '@legendapp/state/persist';
import { ObservablePersistAsyncStorage } from '@legendapp/state/persist-plugins/async-storage';
import type { Session } from '@supabase/supabase-js';

export type ConnectionMode = 'online' | 'offline' | 'unknown';

/** Non-sensitive offline profile metadata only (secrets live in SecureStore). */
export type AuthStore = {
  hasOfflineProfile: boolean;
  offlineEmail: string | null;
};

export const auth$ = persistObservable<AuthStore>(
  {
    hasOfflineProfile: false,
    offlineEmail: null,
  },
  {
    local: 'auth-offline',
    pluginLocal: ObservablePersistAsyncStorage,
  },
);

export const authSession$ = observable<{
  session: Session | null;
  isLoading: boolean;
  connectionMode: ConnectionMode;
}>({
  session: null,
  isLoading: true,
  connectionMode: 'unknown',
});
