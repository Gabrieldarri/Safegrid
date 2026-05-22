import AsyncStorage from '@react-native-async-storage/async-storage';
import NetInfo from '@react-native-community/netinfo';
import { when } from '@legendapp/state';
import { getSupabaseAuthStorageKeys, supabase } from '@/clients/supabase';
import {
  clearOfflineSecrets,
  getOfflineSecrets,
  setOfflineSecrets,
} from '@/features/auth/lib/offlineSecureStore';
import {
  createDeviceSalt,
  createPasswordVerifier,
  normalizeEmail,
} from '@/features/auth/lib/offlineVerifier';
import {
  auth$,
  authSession$,
  type ConnectionMode,
} from '@/features/auth/state/auth$';

const OFFLINE_NO_PROFILE_ERROR =
  'You cannot log in offline on this device. Log in online at least once.';
const OFFLINE_INVALID_CREDENTIALS_ERROR = 'Invalid login credentials.';
const OFFLINE_NO_SESSION_ERROR =
  'Log in online at least once to activate offline login.';

type AuthUnsubscribe = () => void;
type Session = NonNullable<
  Awaited<ReturnType<typeof supabase.auth.getSession>>['data']['session']
>;

function setRuntimeSession(session: Session | null) {
  authSession$.session.set(session);
}

function getConnectionMode(
  isConnected: boolean | null,
  isInternetReachable?: boolean | null,
): ConnectionMode {
  if (isConnected === null) {
    return 'unknown';
  }

  return isConnected && isInternetReachable !== false ? 'online' : 'offline';
}

async function waitForPersistedAuth() {
  if (auth$.state.isLoadedLocal.get()) {
    return;
  }

  await when(() => auth$.state.isLoadedLocal.get());
}

function subscribeToConnectionMode() {
  const applyMode = (state: {
    isConnected: boolean | null;
    isInternetReachable: boolean | null;
  }) => {
    authSession$.connectionMode.set(
      getConnectionMode(state.isConnected, state.isInternetReachable),
    );
  };

  void NetInfo.fetch().then(applyMode);
  return NetInfo.addEventListener(applyMode);
}

export async function initAuth(): Promise<AuthUnsubscribe> {
  authSession$.isLoading.set(true);

  let authSubscription: { unsubscribe: () => void } | undefined;
  let unsubscribeNetInfo: (() => void) | undefined;

  try {
    authSession$.connectionMode.set('unknown');
    await waitForPersistedAuth();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setRuntimeSession(session);
    });
    authSubscription = subscription;

    const {
      data: { session },
    } = await supabase.auth.getSession();
    setRuntimeSession(session);

    unsubscribeNetInfo = subscribeToConnectionMode();
  } catch (error) {
    console.error('[auth] initAuth failed:', error);
    setRuntimeSession(null);
  } finally {
    authSession$.isLoading.set(false);
  }

  return () => {
    authSubscription?.unsubscribe();
    unsubscribeNetInfo?.();
  };
}

async function clearOfflineProfile() {
  await clearOfflineSecrets();

  auth$.assign({
    hasOfflineProfile: false,
    offlineEmail: null,
  });
}

async function clearSupabasePersistedSession() {
  await AsyncStorage.multiRemove([...getSupabaseAuthStorageKeys()]);
}

async function clearLocalAuthState() {
  await clearOfflineProfile();
  setRuntimeSession(null);
}

async function signOutOffline() {
  const { error } = await supabase.auth.signOut({ scope: 'local' });

  if (error) {
    console.warn(
      '[auth] Remote signOut unavailable while offline; clearing local session:',
      error.message,
    );
  }

  await clearSupabasePersistedSession();
  await clearLocalAuthState();

  return { error: null };
}

async function saveOfflineProfile(email: string, password: string) {
  try {
    const existingSecrets = await getOfflineSecrets();
    const deviceSalt = existingSecrets?.deviceSalt ?? createDeviceSalt();
    const passwordVerifier = await createPasswordVerifier(
      email,
      password,
      deviceSalt,
    );

    await setOfflineSecrets({ passwordVerifier, deviceSalt });

    auth$.assign({
      hasOfflineProfile: true,
      offlineEmail: normalizeEmail(email),
    });
  } catch (error) {
    console.warn(
      '[auth] Could not save offline profile to secure storage:',
      error,
    );
  }
}

export async function signUp(email: string, password: string) {
  const response = await supabase.auth.signUp({ email, password });

  if (!response.error && response.data.session) {
    await saveOfflineProfile(email, password);
  }

  return response;
}

export async function signIn(email: string, password: string) {
  const response = await supabase.auth.signInWithPassword({ email, password });

  if (!response.error && response.data.session) {
    await saveOfflineProfile(email, password);
  }

  return response;
}

export async function signInOffline(email: string, password: string) {
  const offlineEmail = auth$.offlineEmail.peek();
  const secrets = await getOfflineSecrets();

  if (!auth$.hasOfflineProfile.peek() || !offlineEmail || !secrets) {
    throw new Error(OFFLINE_NO_PROFILE_ERROR);
  }

  const { passwordVerifier, deviceSalt } = secrets;

  const normalizedEmail = normalizeEmail(email);

  if (normalizedEmail !== offlineEmail) {
    throw new Error(OFFLINE_INVALID_CREDENTIALS_ERROR);
  }

  const incomingVerifier = await createPasswordVerifier(
    normalizedEmail,
    password,
    deviceSalt,
  );

  if (incomingVerifier !== passwordVerifier) {
    throw new Error(OFFLINE_INVALID_CREDENTIALS_ERROR);
  }

  const {
    data: { session },
  } = await supabase.auth.getSession();

  if (!session) {
    throw new Error(OFFLINE_NO_SESSION_ERROR);
  }

  setRuntimeSession(session);

  return { data: { session, user: session.user }, error: null };
}

type SignOutOptions = {
  /** When true, clear local session/profile even if remote revoke fails. */
  offline?: boolean;
};

export async function signOut(options?: SignOutOptions) {
  const isOffline =
    options?.offline ?? authSession$.connectionMode.peek() === 'offline';

  if (isOffline) {
    return signOutOffline();
  }

  const response = await supabase.auth.signOut({ scope: 'local' });

  if (!response.error) {
    await clearLocalAuthState();
  }

  return response;
}
