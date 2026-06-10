import * as Crypto from 'expo-crypto';
import { queryClient } from '@/clients/queryClient';
import { authSession$ } from '@/features/auth/state/auth$';
import {
  createContact,
  deleteContact,
  updateContact,
  type UpdateContact,
} from '../services/communityService';
import { getContacts$ } from '../state/communityObservables';
import type { Contact, NewContact } from '../types';
import { communityMutationKeys } from './keys';

type ContactsContext = { userId?: string; previous?: Contact[] };

function currentUserId(): string | undefined {
  return authSession$.session.peek()?.user?.id;
}

function invalidateContacts() {
  void queryClient.invalidateQueries({ queryKey: ['contacts'] });
}

/**
 * Resumable mutation defaults for contacts. Registered at startup (outside
 * React) so paused offline writes can resume after an app restart. Optimistic
 * updates are applied directly to the Legend-State observable, while the server
 * write runs through React Query and reconciles via invalidate-on-settled.
 */
queryClient.setMutationDefaults(communityMutationKeys.createContact, {
  mutationFn: (data: NewContact) => createContact(data),
  onMutate: async (data: NewContact): Promise<ContactsContext> => {
    const userId = currentUserId();
    if (!userId) return {};
    const contacts$ = getContacts$(userId);
    const previous = contacts$.data.peek() ?? [];
    const optimistic: Contact = {
      id: Crypto.randomUUID(),
      name: data.name,
      role: data.role,
      phone: data.phone,
      address: data.address,
    };
    contacts$.data.set([...previous, optimistic]);
    return { userId, previous };
  },
  onError: (_err, _data, context: ContactsContext | undefined) => {
    if (context?.userId && context.previous) {
      getContacts$(context.userId).data.set(context.previous);
    }
  },
  onSettled: invalidateContacts,
});

queryClient.setMutationDefaults(communityMutationKeys.updateContact, {
  mutationFn: (data: UpdateContact) => updateContact(data),
  onMutate: async (data: UpdateContact): Promise<ContactsContext> => {
    const userId = currentUserId();
    if (!userId) return {};
    const contacts$ = getContacts$(userId);
    const previous = contacts$.data.peek() ?? [];
    contacts$.data.set(
      previous.map((contact) =>
        contact.id === data.id
          ? {
              id: data.id,
              name: data.name,
              role: data.role,
              phone: data.phone,
              address: data.address,
            }
          : contact,
      ),
    );
    return { userId, previous };
  },
  onError: (_err, _data, context: ContactsContext | undefined) => {
    if (context?.userId && context.previous) {
      getContacts$(context.userId).data.set(context.previous);
    }
  },
  onSettled: invalidateContacts,
});

queryClient.setMutationDefaults(communityMutationKeys.deleteContact, {
  mutationFn: (id: string) => deleteContact(id),
  onMutate: async (id: string): Promise<ContactsContext> => {
    const userId = currentUserId();
    if (!userId) return {};
    const contacts$ = getContacts$(userId);
    const previous = contacts$.data.peek() ?? [];
    contacts$.data.set(previous.filter((contact) => contact.id !== id));
    return { userId, previous };
  },
  onError: (_err, _id, context: ContactsContext | undefined) => {
    if (context?.userId && context.previous) {
      getContacts$(context.userId).data.set(context.previous);
    }
  },
  onSettled: invalidateContacts,
});
