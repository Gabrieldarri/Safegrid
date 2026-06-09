import NetInfo from '@react-native-community/netinfo';
import { onlineManager } from '@tanstack/react-query';
import { AppState } from 'react-native';
import { supabaseUrl } from '@/clients/supabase';
import { authSession$ } from '@/features/auth/state/auth$';

const HEALTH_URL = `${supabaseUrl}/auth/v1/health`;
const PING_TIMEOUT_MS = 8 * 1000;
const POLL_INTERVAL_MS = 6 * 1000;

let checking = false;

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
  if (checking) return;
  checking = true;
  try {
    applyOnline(await backendReachable());
  } finally {
    checking = false;
  }
}

NetInfo.addEventListener((state) => {
  if (state.isConnected === false) {
    // Apply offline immediately — don't wait for a ping or the checking guard.
    applyOnline(false);
  } else {
    void refreshConnectivity();
  }
});

void NetInfo.fetch().then((state) => {
  if (state.isConnected === false) {
    applyOnline(false);
  } else {
    void refreshConnectivity();
  }
});

// Poll in both states: NetInfo's `isConnected` doesn't change when the network
// drops on the simulator, so we must keep probing to notice going offline AND
// coming back online.
setInterval(() => void refreshConnectivity(), POLL_INTERVAL_MS);

AppState.addEventListener('change', (next) => {
  if (next === 'active') {
    void refreshConnectivity();
  }
});
