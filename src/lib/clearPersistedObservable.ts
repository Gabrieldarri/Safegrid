import AsyncStorage from '@react-native-async-storage/async-storage';

/**
Legend-State stores two AsyncStorage entries per persisted observable, not one.

* Data key — e.g. contacts-${userId} — the payload ({ data: [...] }). This is the observable we intitialize
* Metadata key — same name + __m — e.g. contacts-${userId}__m — Legend-State’s sync metadata (dateModified, pending changes, etc.). Legend-State will automatically create this key and update when the data changes.
 */
const METADATA_SUFFIX = '__m';

type PersistedObservable = {
  state: { clearLocal?: () => Promise<unknown> };
};

/**
 * Drop a per-user Legend-State observable from memory and wipe its AsyncStorage
 * payload. Uses `.state.clearLocal()` when the instance is loaded; otherwise
 * removes the table + metadata keys directly (user never opened that screen).
 */
export async function evictPersistedObservable(
  cache: Map<string, PersistedObservable>,
  userId: string,
  localKey: string,
) {
  const observer = cache.get(userId);
  if (observer?.state.clearLocal) {
    await observer.state.clearLocal();
  } else {
    await AsyncStorage.multiRemove([localKey, `${localKey}${METADATA_SUFFIX}`]);
  }
  cache.delete(userId);
}
