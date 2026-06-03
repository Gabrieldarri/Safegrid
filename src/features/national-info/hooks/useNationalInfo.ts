import { useCallback, useEffect, useMemo, useState } from 'react';
import { useReducedMotion } from 'react-native-reanimated';
import { hapticLightPress } from '@/lib/haptics';
import { DEFAULT_PRIMARY_RADIO_FREQUENCY_ID } from '../constants';
import { getNationalInfo } from '../services/nationalInfoService';
import {
  getStoredPrimaryRadioFrequencyId,
  setStoredPrimaryRadioFrequencyId,
} from '../services/radioFrequencyPreference';
import type { NationalInfo } from '../types/nationalInfo';
import type { RadioFrequency } from '../types/radioFrequency';
import {
  getRadioFrequencyId,
  orderRadioFrequenciesWithPrimary,
  resolvePrimaryRadioId,
} from '../utils/radioFrequency';

export function useNationalInfo() {
  const reduceMotion = useReducedMotion();
  const [data, setData] = useState<NationalInfo | null>(null);
  const [primaryRadioId, setPrimaryRadioId] = useState(
    DEFAULT_PRIMARY_RADIO_FREQUENCY_ID,
  );
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const load = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const [nationalInfo, storedPrimaryId] = await Promise.all([
        getNationalInfo(),
        getStoredPrimaryRadioFrequencyId(),
      ]);

      setData(nationalInfo);
      if (storedPrimaryId) {
        setPrimaryRadioId(storedPrimaryId);
      }
    } catch (err) {
      setData(null);
      setError(
        err instanceof Error ? err : new Error('Kunne ikke hente landsinfo'),
      );
      console.error('[national-info] Failed to load:', err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  useEffect(() => {
    if (!data?.radioFrequencies.length) {
      return;
    }

    const resolvedId = resolvePrimaryRadioId(
      data.radioFrequencies,
      primaryRadioId,
    );

    if (resolvedId === primaryRadioId) {
      return;
    }

    setPrimaryRadioId(resolvedId);
    void setStoredPrimaryRadioFrequencyId(resolvedId);
  }, [data?.radioFrequencies, primaryRadioId]);

  const radioFrequencies = useMemo(() => {
    if (!data?.radioFrequencies.length) {
      return [];
    }

    return orderRadioFrequenciesWithPrimary(
      data.radioFrequencies,
      primaryRadioId,
    );
  }, [data?.radioFrequencies, primaryRadioId]);

  const selectPrimaryRadioFrequency = useCallback(
    async (item: RadioFrequency) => {
      const id = getRadioFrequencyId(item);
      if (id === primaryRadioId) {
        return;
      }

      if (!reduceMotion) {
        hapticLightPress();
      }

      setPrimaryRadioId(id);
      await setStoredPrimaryRadioFrequencyId(id);
    },
    [primaryRadioId, reduceMotion],
  );

  return {
    latestNews: data?.latestNews ?? null,
    emergencyNumbers: data?.emergencyNumbers ?? [],
    radioFrequencies,
    selectPrimaryRadioFrequency,
    isLoading,
    error,
    reload: load,
  };
}
