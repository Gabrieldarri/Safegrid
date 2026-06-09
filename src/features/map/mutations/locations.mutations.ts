import * as Crypto from 'expo-crypto';
import { queryClient } from '@/clients/queryClient';
import { authSession$ } from '@/features/auth/state/auth$';
import { DEFAULT_COLOR, DEFAULT_ICON } from '../constants';
import {
  createLocation,
  deleteLocation,
  updateLocation,
} from '../services/locationsService';
import { getLocations$ } from '../state/mapObservables';
import type { Location } from '../types/locationType';
import { mapMutationKeys } from './keys';

export type CreateLocationInput = {
  title: string;
  content?: string;
  coordinates?: string;
  icon?: string;
  color?: string;
};

export type UpdateLocationInput = CreateLocationInput & { locationId: string };

type LocationsContext = { userId?: string; previous?: Location[] };

function currentUserId(): string | undefined {
  return authSession$.session.peek()?.user?.id;
}

function invalidateLocations() {
  void queryClient.invalidateQueries({ queryKey: ['locations'] });
}

/**
 * Resumable mutation defaults for locations. Registered at startup (outside
 * React) so paused offline writes can resume after an app restart. Optimistic
 * updates are applied directly to the Legend-State observable, while the server
 * write runs through React Query and reconciles via invalidate-on-settled.
 */
queryClient.setMutationDefaults(mapMutationKeys.createLocation, {
  mutationFn: (data: CreateLocationInput) => createLocation(data),
  onMutate: async (data: CreateLocationInput): Promise<LocationsContext> => {
    const userId = currentUserId();
    if (!userId) return {};
    const locations$ = getLocations$(userId);
    const previous = locations$.data.peek() ?? [];
    const optimistic: Location = {
      id: Crypto.randomUUID(),
      title: data.title,
      content: data.content ?? null,
      coordinates: data.coordinates ?? null,
      icon: data.icon ?? DEFAULT_ICON,
      color: data.color ?? DEFAULT_COLOR,
      communityId: '',
      createdAt: new Date().toISOString(),
    };
    // List is ordered newest-first, so prepend.
    locations$.data.set([optimistic, ...previous]);
    return { userId, previous };
  },
  onError: (_err, _data, context: LocationsContext | undefined) => {
    if (context?.userId && context.previous) {
      getLocations$(context.userId).data.set(context.previous);
    }
  },
  onSettled: invalidateLocations,
});

queryClient.setMutationDefaults(mapMutationKeys.updateLocation, {
  mutationFn: ({ locationId, ...data }: UpdateLocationInput) =>
    updateLocation(locationId, data),
  onMutate: async (data: UpdateLocationInput): Promise<LocationsContext> => {
    const userId = currentUserId();
    if (!userId) return {};
    const locations$ = getLocations$(userId);
    const previous = locations$.data.peek() ?? [];
    locations$.data.set(
      previous.map((location) =>
        location.id === data.locationId
          ? {
              ...location,
              title: data.title,
              content: data.content ?? null,
              coordinates: data.coordinates ?? null,
              icon: data.icon ?? DEFAULT_ICON,
              color: data.color ?? DEFAULT_COLOR,
            }
          : location,
      ),
    );
    return { userId, previous };
  },
  onError: (_err, _data, context: LocationsContext | undefined) => {
    if (context?.userId && context.previous) {
      getLocations$(context.userId).data.set(context.previous);
    }
  },
  onSettled: invalidateLocations,
});

queryClient.setMutationDefaults(mapMutationKeys.deleteLocation, {
  mutationFn: (id: string) => deleteLocation(id),
  onMutate: async (id: string): Promise<LocationsContext> => {
    const userId = currentUserId();
    if (!userId) return {};
    const locations$ = getLocations$(userId);
    const previous = locations$.data.peek() ?? [];
    locations$.data.set(previous.filter((location) => location.id !== id));
    return { userId, previous };
  },
  onError: (_err, _id, context: LocationsContext | undefined) => {
    if (context?.userId && context.previous) {
      getLocations$(context.userId).data.set(context.previous);
    }
  },
  onSettled: invalidateLocations,
});
