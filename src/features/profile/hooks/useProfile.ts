import { useMutation } from '@tanstack/react-query';
import { useSelector } from '@legendapp/state/react';
import { useAuth } from '@/features/auth/hooks/useAuth';
import {
  coalescePendingProfileToggleMutations,
  profileMutationKeys,
  type ToggleAnonymousInput,
} from '@/features/profile/mutations';
import {
  fallbackDisplayName,
  type ProfileRow,
} from '@/features/profile/services/profile';
import { getProfile$ } from '@/features/profile/state/profileObservables';

export function useProfile() {
  const { session } = useAuth();
  const userId = session?.user.id ?? null;
  const email = session?.user.email ?? '';
  const metadataName = session?.user.user_metadata?.full_name as
    | string
    | undefined;

  const profile = useSelector(() =>
    userId ? getProfile$(userId).data.get() : null,
  );
  const isLoadedLocal = useSelector(() =>
    userId ? getProfile$(userId).state.isLoadedLocal.get() : false,
  );

  const toggleMutation = useMutation<
    ProfileRow | null,
    Error,
    ToggleAnonymousInput
  >({
    mutationKey: profileMutationKeys.toggleAnonymous,
    scope: { id: 'profile-toggle' },
  });

  const isAnonymous = profile?.is_anonymous ?? false;
  const displayName =
    profile?.name?.trim() || fallbackDisplayName(email, metadataName);

  const toggleAnonymous = () => {
    if (!userId) return;
    // Block only while a request is actively in flight (online). When paused
    // offline, coalesce replaces the queued write instead of stacking another.
    if (toggleMutation.isPending && !toggleMutation.isPaused) return;

    coalescePendingProfileToggleMutations();
    toggleMutation.mutate({ isAnonymous: !isAnonymous });
  };

  return {
    displayName,
    email,
    isAnonymous,
    isSavingAnonymous: toggleMutation.isPending,
    isProfileLoading: !!userId && !isLoadedLocal,
    toggleAnonymous,
  };
}
