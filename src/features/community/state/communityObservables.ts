import { persistObservable } from '@legendapp/state/persist';
import { persistPluginQuery } from '@legendapp/state/persist-plugins/query';
import { queryClient } from '@/clients/queryClient';
import { evictPersistedObservable } from '@/lib/clearPersistedObservable';
import {
  getAgreements,
  getCommunity,
  getContacts,
} from '../services/communityService';
import type { Agreement, Community, Contact } from '../types';

/**
 * Per-user persisted observables that bridge the existing Supabase read
 * functions through React Query (so invalidateQueries still drives refetch)
 * while Legend-State persists the result locally for offline reads.
 *
 * Payloads are wrapped in `{ data }` so every observable is an object (which
 * exposes the persistence `state`, and avoids array/null type constraints).
 * The local plugin (AsyncStorage) is configured globally in
 * `src/features/auth/state/initPersist.ts`.
 */
function createPersistedQuery<T>(
  localName: string,
  queryKey: readonly unknown[],
  queryFn: () => Promise<T>,
  initial: T,
) {
  return persistObservable<{ data: T }>(
    { data: initial },
    {
      local: localName,
      // The query bridge is read-only: it fetches/refreshes the observable, but
      // optimistic local writes must NOT be pushed back through it (writes go
      // through React Query paused mutations instead). Without this, a local
      // .set() throws "persistenceRemote.set is not a function".
      remote: { readonly: true },
      pluginRemote: persistPluginQuery({
        queryClient,
        query: {
          queryKey: queryKey as unknown[],
          queryFn: async () => ({ data: await queryFn() }),
        },
      }),
    },
  );
}

const createContacts = (userId: string) =>
  createPersistedQuery<Contact[]>(
    `contacts-${userId}`,
    ['contacts', userId],
    getContacts,
    [],
  );

const createAgreements = (userId: string) =>
  createPersistedQuery<Agreement[]>(
    `agreements-${userId}`,
    ['agreements', userId],
    getAgreements,
    [],
  );

const createCommunity = (userId: string) =>
  createPersistedQuery<Community | null>(
    `community-${userId}`,
    ['community', userId],
    getCommunity,
    null,
  );

type ContactsObservable = ReturnType<typeof createContacts>;
type AgreementsObservable = ReturnType<typeof createAgreements>;
type CommunityObservable = ReturnType<typeof createCommunity>;

const contactsCache = new Map<string, ContactsObservable>();
const agreementsCache = new Map<string, AgreementsObservable>();
const communityCache = new Map<string, CommunityObservable>();

export function getContacts$(userId: string): ContactsObservable {
  let observer = contactsCache.get(userId);
  if (!observer) {
    observer = createContacts(userId);
    contactsCache.set(userId, observer);
  }
  return observer;
}

export function getAgreements$(userId: string): AgreementsObservable {
  let observer = agreementsCache.get(userId);
  if (!observer) {
    observer = createAgreements(userId);
    agreementsCache.set(userId, observer);
  }
  return observer;
}

export function getCommunity$(userId: string): CommunityObservable {
  let observer = communityCache.get(userId);
  if (!observer) {
    observer = createCommunity(userId);
    communityCache.set(userId, observer);
  }
  return observer;
}

export async function clearCommunityObservables(userId: string) {
  await Promise.all([
    evictPersistedObservable(contactsCache, userId, `contacts-${userId}`),
    evictPersistedObservable(agreementsCache, userId, `agreements-${userId}`),
    evictPersistedObservable(communityCache, userId, `community-${userId}`),
  ]);
}
