import * as Crypto from 'expo-crypto';

export function normalizeEmail(email: string) {
  return email.trim().toLowerCase();
}

export function createDeviceSalt() {
  return Crypto.randomUUID();
}

export async function createPasswordVerifier(
  email: string,
  password: string,
  deviceSalt: string,
) {
  return Crypto.digestStringAsync(
    Crypto.CryptoDigestAlgorithm.SHA256,
    `${normalizeEmail(email)}:${password}:${deviceSalt}`,
  );
}
