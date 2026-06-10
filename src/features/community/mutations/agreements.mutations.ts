import * as Crypto from 'expo-crypto';
import { queryClient } from '@/clients/queryClient';
import { authSession$ } from '@/features/auth/state/auth$';
import {
  createAgreement,
  deleteAgreement,
  updateAgreement,
  type UpdateAgreement,
} from '../services/communityService';
import { getAgreements$ } from '../state/communityObservables';
import type { Agreement, NewAgreement } from '../types';
import { communityMutationKeys } from './keys';

type AgreementsContext = { userId?: string; previous?: Agreement[] };

function currentUserId(): string | undefined {
  return authSession$.session.peek()?.user?.id;
}

function invalidateAgreements() {
  void queryClient.invalidateQueries({ queryKey: ['agreements'] });
}

/**
 * Resumable mutation defaults for agreements. Registered at startup (outside
 * React) so paused offline writes can resume after an app restart. Optimistic
 * updates are applied directly to the Legend-State observable, while the server
 * write runs through React Query and reconciles via invalidate-on-settled.
 */
queryClient.setMutationDefaults(communityMutationKeys.createAgreement, {
  mutationFn: (data: NewAgreement) => createAgreement(data),
  onMutate: async (data: NewAgreement): Promise<AgreementsContext> => {
    const userId = currentUserId();
    if (!userId) return {};
    const agreements$ = getAgreements$(userId);
    const previous = agreements$.data.peek() ?? [];
    const optimistic: Agreement = {
      id: Crypto.randomUUID(),
      title: data.title,
      content: data.content,
    };
    agreements$.data.set([...previous, optimistic]);
    return { userId, previous };
  },
  onError: (_err, _data, context: AgreementsContext | undefined) => {
    if (context?.userId && context.previous) {
      getAgreements$(context.userId).data.set(context.previous);
    }
  },
  onSettled: invalidateAgreements,
});

queryClient.setMutationDefaults(communityMutationKeys.updateAgreement, {
  mutationFn: (data: UpdateAgreement) => updateAgreement(data),
  onMutate: async (data: UpdateAgreement): Promise<AgreementsContext> => {
    const userId = currentUserId();
    if (!userId) return {};
    const agreements$ = getAgreements$(userId);
    const previous = agreements$.data.peek() ?? [];
    agreements$.data.set(
      previous.map((agreement) =>
        agreement.id === data.id
          ? { id: data.id, title: data.title, content: data.content }
          : agreement,
      ),
    );
    return { userId, previous };
  },
  onError: (_err, _data, context: AgreementsContext | undefined) => {
    if (context?.userId && context.previous) {
      getAgreements$(context.userId).data.set(context.previous);
    }
  },
  onSettled: invalidateAgreements,
});

queryClient.setMutationDefaults(communityMutationKeys.deleteAgreement, {
  mutationFn: (id: string) => deleteAgreement(id),
  onMutate: async (id: string): Promise<AgreementsContext> => {
    const userId = currentUserId();
    if (!userId) return {};
    const agreements$ = getAgreements$(userId);
    const previous = agreements$.data.peek() ?? [];
    agreements$.data.set(previous.filter((agreement) => agreement.id !== id));
    return { userId, previous };
  },
  onError: (_err, _id, context: AgreementsContext | undefined) => {
    if (context?.userId && context.previous) {
      getAgreements$(context.userId).data.set(context.previous);
    }
  },
  onSettled: invalidateAgreements,
});
