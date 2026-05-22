import NetInfo from '@react-native-community/netinfo';
import { when } from '@legendapp/state';
import { supabase } from '@/clients/supabase';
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
  'You can not log in offline on this device. Log in online at least once.';
const OFFLINE_INVALID_CREDENTIALS_ERROR = 'Invalid login credentials.';
const OFFLINE_NO_SESSION_ERROR =
  'Log in online at least once to activate offline login.';

const PERSIST_LOAD_TIMEOUT_MS = 2000;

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

  await Promise.race([
    when(() => auth$.state.isLoadedLocal.get()),
    new Promise<void>((resolve) => {
      setTimeout(resolve, PERSIST_LOAD_TIMEOUT_MS);
    }),
  ]);
}

function subscribeToConnectionMode() {
  const applyMode = (state: {
    isConnected: boolean | null;
    isInternetReachable: boolean | null;
  }) => {
    auth$.connectionMode.set(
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
