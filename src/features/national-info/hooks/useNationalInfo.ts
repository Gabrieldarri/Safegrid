import { useCallback, useEffect, useMemo, useState } from 'react';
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
} from '../utils/radioFrequency';

export function useNationalInfo() {
  const [data, setData] = useState<NationalInfo | null>(null);
  const [primaryRadioId, setPrimaryRadioId] = useState(
    DEFAULT_PRIMARY_RADIO_FREQUENCY_ID,
  );
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const [nationalInfo, storedPrimaryId] = await Promise.all([
          getNationalInfo(),
          getStoredPrimaryRadioFrequencyId(),
        ]);

        if (cancelled) {
          return;
        }

        setData(nationalInfo);
        if (storedPrimaryId) {
          setPrimaryRadioId(storedPrimaryId);
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    void load();

    return () => {
      cancelled = true;
    };
  }, []);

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

      setPrimaryRadioId(id);
      await setStoredPrimaryRadioFrequencyId(id);
    },
    [primaryRadioId],
  );

  return {
    latestNews: data?.latestNews ?? null,
    emergencyNumbers: data?.emergencyNumbers ?? [],
    radioFrequencies,
    selectPrimaryRadioFrequency,
    isLoading,
  };
}
