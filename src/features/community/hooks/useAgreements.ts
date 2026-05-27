import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { randomUUID } from 'expo-crypto';
import { mockAgreements } from '../data';
import type { Agreement, NewAgreement } from '../types';

const STORAGE_KEY = 'community_agreements';

type StoredData = {
  agreements: Agreement[];
};

export function useAgreements() {
  const [agreements, setAgreements] = useState<Agreement[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) {
          const stored = JSON.parse(raw) as StoredData;
          setAgreements(stored.agreements);
        } else {
          setAgreements(mockAgreements);
          await AsyncStorage.setItem(
            STORAGE_KEY,
            JSON.stringify({ agreements: mockAgreements })
          );
        }
      } finally {
        setIsLoading(false);
      }
    }
    load();
  }, []);

  async function addAgreement(newAgreement: NewAgreement) {
    const agreement: Agreement = { ...newAgreement, id: randomUUID() };
    const updated = [...agreements, agreement];
    setAgreements(updated);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify({ agreements: updated }));
  }

  return { agreements, addAgreement, isLoading };
}
