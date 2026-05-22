import { observable } from '@legendapp/state';
import { persistObservable } from '@legendapp/state/persist';
import type { Session, User } from '@supabase/supabase-js';

export type ConnectionMode = 'online' | 'offline' | 'unknown';

export type AuthStore = {
  hasOfflineProfile: boolean;
  offlineEmail: string | null;
  passwordVerifier: string | null;
  deviceSalt: string | null;
  connectionMode: ConnectionMode;
  isPersistLoaded: boolean;
};

export const auth$ = persistObservable<AuthStore>(
  {
    hasOfflineProfile: false,
    offlineEmail: null,
    passwordVerifier: null,
    deviceSalt: null,
    connectionMode: 'unknown',
    isPersistLoaded: false,
  },
  {
    local: 'auth-offline',
  },
);

export const authSession$ = observable<{
  session: Session | null;
  user: User | null;
  isLoading: boolean;
}>({
  session: null,
  user: null,
  isLoading: true,
});
