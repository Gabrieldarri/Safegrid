import NetInfo from '@react-native-community/netinfo';
import { when } from '@legendapp/state';
import { supabase } from '@/clients/supabase';
import { auth$, authSession$, type ConnectionMode } from '@/state/auth/auth$';
import {
  createDeviceSalt,
  createPasswordVerifier,
  normalizeEmail,
} from '@/state/auth/offlineVerifier';

const OFFLINE_NO_PROFILE_ERROR =
  'You can not log in offline on this device. Log in online at least once.';
const OFFLINE_INVALID_CREDENTIALS_ERROR = 'Invalid login credentials.';
const OFFLINE_NO_SESSION_ERROR =
  'Log in online at least once to activate offline login.';

type AuthUnsubscribe = () => void;

function setRuntimeSession(
  session: NonNullable<
    Awaited<ReturnType<typeof supabase.auth.getSession>>['data']['session']
  > | null,
) {
  authSession$.assign({
    session,
    user: session?.user ?? null,
    isLoading: false,
  });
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
  const persistState = auth$.state as unknown as {
    isLoadedLocal: { get: () => boolean };
  };

  if (!persistState.isLoadedLocal.get()) {
    await when(() => persistState.isLoadedLocal.get());
  }

  auth$.isPersistLoaded.set(true);
}

function clearOfflineProfile() {
  auth$.assign({
    hasOfflineProfile: false,
    offlineEmail: null,
    passwordVerifier: null,
    deviceSalt: null,
  });
}

async function saveOfflineProfile(email: string, password: string) {
  const deviceSalt = auth$.deviceSalt.peek() ?? createDeviceSalt();
  const passwordVerifier = await createPasswordVerifier(
    email,
    password,
    deviceSalt,
  );

  auth$.assign({
    hasOfflineProfile: true,
    offlineEmail: normalizeEmail(email),
    passwordVerifier,
    deviceSalt,
  });
}

export async function initAuth(): Promise<AuthUnsubscribe> {
  authSession$.isLoading.set(true);

  await waitForPersistedAuth();

  const {
    data: { session },
  } = await supabase.auth.getSession();

  setRuntimeSession(session);

  const {
    data: { subscription },
  } = supabase.auth.onAuthStateChange((_event, session) => {
    setRuntimeSession(session);
  });

  const initialNetworkState = await NetInfo.fetch();
  auth$.connectionMode.set(
    getConnectionMode(
      initialNetworkState.isConnected,
      initialNetworkState.isInternetReachable,
    ),
  );

  const unsubscribeNetInfo = NetInfo.addEventListener((state) => {
    auth$.connectionMode.set(
      getConnectionMode(state.isConnected, state.isInternetReachable),
    );
  });

  return () => {
    subscription.unsubscribe();
    unsubscribeNetInfo();
  };
}

export async function getSession() {
  return supabase.auth.getSession();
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
  const passwordVerifier = auth$.passwordVerifier.peek();
  const deviceSalt = auth$.deviceSalt.peek();

  if (
    !auth$.hasOfflineProfile.peek() ||
    !offlineEmail ||
    !passwordVerifier ||
    !deviceSalt
  ) {
    throw new Error(OFFLINE_NO_PROFILE_ERROR);
  }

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

export async function signOut() {
  const response = await supabase.auth.signOut();

  if (!response.error) {
    clearOfflineProfile();
    setRuntimeSession(null);
  }

  return response;
}
