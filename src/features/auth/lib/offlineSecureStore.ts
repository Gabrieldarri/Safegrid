import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

const OFFLINE_SECRETS_KEY = 'sg-auth-offline-secrets';

export type OfflineSecrets = {
  passwordVerifier: string;
  deviceSalt: string;
};

export async function isOfflineSecureStoreAvailable(): Promise<boolean> {
  if (Platform.OS === 'web') {
    return false;
  }

  try {
    return await SecureStore.isAvailableAsync();
  } catch {
    return false;
  }
}

export async function getOfflineSecrets(): Promise<OfflineSecrets | null> {
  if (!(await isOfflineSecureStoreAvailable())) {
    return null;
  }

  try {
    const raw = await SecureStore.getItemAsync(OFFLINE_SECRETS_KEY);

    if (!raw) {
      return null;
    }

    const parsed = JSON.parse(raw) as Partial<OfflineSecrets>;

    if (
      typeof parsed.passwordVerifier === 'string' &&
      typeof parsed.deviceSalt === 'string'
    ) {
      return {
        passwordVerifier: parsed.passwordVerifier,
        deviceSalt: parsed.deviceSalt,
      };
    }
  } catch (error) {
    console.error('[auth] Failed to read offline secrets:', error);
  }

  return null;
}

export async function setOfflineSecrets(
  secrets: OfflineSecrets,
): Promise<void> {
  if (!(await isOfflineSecureStoreAvailable())) {
    throw new Error('Secure storage is not available on this device.');
  }

  await SecureStore.setItemAsync(OFFLINE_SECRETS_KEY, JSON.stringify(secrets));
}

export async function clearOfflineSecrets(): Promise<void> {
  if (!(await isOfflineSecureStoreAvailable())) {
    return;
  }

  try {
    await SecureStore.deleteItemAsync(OFFLINE_SECRETS_KEY);
  } catch (error) {
    console.error('[auth] Failed to clear offline secrets:', error);
  }
}
