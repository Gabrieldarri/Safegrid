import AsyncStorage from '@react-native-async-storage/async-storage';
import { createAsyncStoragePersister } from '@tanstack/query-async-storage-persister';
import type { PersistQueryClientOptions } from '@tanstack/react-query-persist-client';

export const queryPersister = createAsyncStoragePersister({
  storage: AsyncStorage,
  key: 'safegrid-mutation-cache',
});

/**
 * Legend-State owns read persistence (per-feature observables), so the React
 * Query persister is scoped to paused mutations only. This keeps the offline
 * write queue durable across restarts without double-caching read data.
 */
export const persistOptions: Omit<
  PersistQueryClientOptions,
  'queryClient'
> = {
  persister: queryPersister,
  maxAge: 1000 * 60 * 60 * 24,
  dehydrateOptions: {
    shouldDehydrateQuery: () => false,
    shouldDehydrateMutation: (mutation) => mutation.state.isPaused,
  },
};
