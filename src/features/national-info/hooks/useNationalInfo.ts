import { useEffect, useState } from 'react';
import { getNationalInfo } from '../services/nationalInfoService';
import type { NationalInfo } from '../types/nationalInfo';

export function useNationalInfo() {
  const [data, setData] = useState<NationalInfo | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    getNationalInfo()
      .then((result) => {
        if (!cancelled) {
          setData(result);
        }
      })
      .finally(() => {
        if (!cancelled) {
          setIsLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return {
    latestNews: data?.latestNews ?? null,
    emergencyNumbers: data?.emergencyNumbers ?? [],
    radioFrequencies: data?.radioFrequencies ?? [],
    isLoading,
  };
}
