import NetInfo from '@react-native-community/netinfo';
import { onlineManager } from '@tanstack/react-query';
import { AppState, type AppStateStatus } from 'react-native';
import { supabaseUrl } from '@/clients/supabase';
import { authSession$ } from '@/features/auth/state/auth$';

const HEALTH_URL = `${supabaseUrl}/auth/v1/health`;
const PING_TIMEOUT_MS = 8 * 1000;
const POLL_INTERVAL_MS = 6 * 1000;

let checking = false;
let pollIntervalId: ReturnType<typeof setInterval> | null = null;
let netInfoUnsubscribe: (() => void) | null = null;
let appStateSubscription: { remove: () => void } | null = null;

function isAppActive() {
  return AppState.currentState === 'active';
}

async function backendReachable(): Promise<boolean> {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), PING_TIMEOUT_MS);
    try {
      // Any resolved response (even 401) means we reached the backend.
      await fetch(HEALTH_URL, { method: 'GET', signal: controller.signal });
      return true;
    } finally {
      clearTimeout(timer);
    }
  } catch {
    // A rejected fetch (network failure / timeout) is the real "offline" signal.
    return false;
  }
}

function applyOnline(online: boolean) {
  authSession$.connectionMode.set(online ? 'online' : 'offline');
  if (onlineManager.isOnline() !== online) {
    onlineManager.setOnline(online);
  }
}

async function refreshConnectivity() {
  if (!isAppActive()) return;
  if (checking) return;
  checking = true;
  try {
    const online = await backendReachable();
    if (isAppActive()) {
      applyOnline(online);
    }
  } finally {
    checking = false;
  }
}

function startPolling() {
  stopPolling();
  pollIntervalId = setInterval(() => void refreshConnectivity(), POLL_INTERVAL_MS);
}

function stopPolling() {
  if (pollIntervalId !== null) {
    clearInterval(pollIntervalId);
    pollIntervalId = null;
  }
}

function handleAppStateChange(next: AppStateStatus) {
  if (next === 'active') {
    void refreshConnectivity();
    startPolling();
  } else {
    stopPolling();
  }
}

function teardownConnectivity() {
  stopPolling();
  netInfoUnsubscribe?.();
  netInfoUnsubscribe = null;
  appStateSubscription?.remove();
  appStateSubscription = null;
}

function setupConnectivity() {
  // Fast Refresh re-runs this module; clear previous listeners/intervals first.
  teardownConnectivity();

  netInfoUnsubscribe = NetInfo.addEventListener((state) => {
    if (state.isConnected === false) {
      // Apply offline immediately — don't wait for a ping or the checking guard.
      applyOnline(false);
    } else if (isAppActive()) {
      void refreshConnectivity();
    }
  });

  void NetInfo.fetch().then((state) => {
    if (state.isConnected === false) {
      applyOnline(false);
    } else if (isAppActive()) {
      void refreshConnectivity();
    }
  });

  appStateSubscription = AppState.addEventListener(
    'change',
    handleAppStateChange,
  );

  if (isAppActive()) {
    startPolling();
  }
}

setupConnectivity();
