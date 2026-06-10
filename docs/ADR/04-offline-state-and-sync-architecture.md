# ADR 4: Offline State and Synchronization Architecture

## Context

SafeGrid is designed for emergency and offline usage, so the application must remain usable without a network connection: previously loaded data should be viewable offline, and changes made offline (creating, editing, and deleting contacts, agreements, map locations, and posts) should be queued and synchronized when connectivity returns.

The application already uses TanStack Query for all server data fetching and cache invalidation against Supabase, and Legend-State is already used for authentication and offline auth metadata. ADR 3 anticipated Legend-State as the primary synchronization engine. When implementing full offline support, we re-evaluated how the two libraries should fit together.

Three options were considered:

1. **Pure TanStack Query offline.** Use TanStack Query's own persistence (`persistQueryClient`) for offline reads and paused mutations for offline writes. Minimal new concepts, but does not leverage Legend-State and gives a less ergonomic reactive model.

2. **Legend-State v3 `syncedSupabase` as the data layer.** A full local-first sync engine that fetches, caches, persists, and queues writes against Supabase. This is powerful but replaces TanStack Query for every table it manages, requires a v3 upgrade, and requires database changes (`created_at`/`updated_at` with triggers, soft-delete columns) plus client-side ID generation.

3. **Layer Legend-State v2 over TanStack Query.** Keep TanStack Query as the fetcher and cache-invalidation engine, and use Legend-State's official TanStack Query bridge (`persistPluginQuery`) to expose query results as observables and persist them locally for offline reads. Offline writes are handled by TanStack Query paused mutations.

A key constraint surfaced during evaluation: `syncedSupabase` and TanStack Query both want to own fetching and caching for a given table, so they cannot both manage the same data. Keeping TanStack Query as the fetcher is therefore incompatible with using `syncedSupabase` on the same tables.

## Decision

We have decided to implement offline support by layering Legend-State v2 over TanStack Query (option 3).

- **TanStack Query** remains responsible for fetching (via the existing Supabase service functions as `queryFn`), cache keys, and `invalidateQueries`. It also owns the offline write queue through paused mutations persisted with `PersistQueryClientProvider` (scoped to mutations only).
- **Legend-State v2** is layered on through `persistPluginQuery` (as the remote plugin) together with `ObservablePersistAsyncStorage` (as the local plugin). This exposes each query result as an observable for fine-grained reactivity and persists it to AsyncStorage for offline reads.
- Offline writes use TanStack Query paused mutations registered via `setMutationDefaults` so they survive app restarts, with optimistic updates applied directly to the observable and reconciled by invalidation on reconnect.

This refines ADR 3: Legend-State is used as the local persistence and reactivity layer rather than as the sole Supabase synchronization engine, and TanStack Query is retained as the data-fetching layer.

## Status

Accepted

(Refines ADR 3: Backend / Database Choice.)

## Consequences

- Offline reads: previously loaded data is persisted locally and viewable without a connection.
- Offline writes: create/edit/delete actions are applied optimistically, queued while offline, and synchronized automatically on reconnect.
- TanStack Query remains the single source of truth for fetching and cache invalidation; no v3 upgrade and no Supabase schema changes are required.
- No double caching: Legend-State owns read persistence and the TanStack Query persister is scoped to paused mutations only.
- Conflict handling is last-write-wins (re-fetch on reconnect); there is no field-level merge or server-side conflict resolution.
- Offline-created records use a temporary client-generated ID until the queued insert runs and the list refetches.
- Read hooks across all data features must be converted to the bridge pattern, which is the bulk of the work.
- Dependency on the Legend-State v2 TanStack Query bridge for the read/persistence path; its v2 mutation/retry path is intentionally not used.
- Real-time synchronization is out of scope for this decision.
