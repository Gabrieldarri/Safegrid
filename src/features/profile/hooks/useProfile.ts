import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect, useMemo, useState } from 'react';
import { useAuth } from '@/features/auth/hooks/useAuth';
import {
  getProfileByUserId,
  type ProfileRow,
  upsertProfileAnonymous,
} from '@/features/profile/services/profile';

function fallbackDisplayName(email: string, fullName?: string) {
  if (fullName && fullName.trim().length > 0) {
    return fullName;
  }

  const prefix = email.split('@')[0];
  return prefix || 'Bruger';
}

export function useProfile() {
  const queryClient = useQueryClient();
  const { session } = useAuth();
  const userId = session?.user.id ?? null;
  const email = session?.user.email ?? '';
  const metadataName = session?.user.user_metadata?.full_name as
    | string
    | undefined;

  const profileQuery = useQuery({
    queryKey: ['profile', userId],
    enabled: !!userId,
    queryFn: async () => {
      const { data, error } = await getProfileByUserId(userId!);

      if (error) {
        throw error;
      }

      return data;
    },
  });

  const [isAnonymous, setIsAnonymous] = useState(false);

  useEffect(() => {
    if (profileQuery.data?.is_anonymous === null || profileQuery.data?.is_anonymous === undefined) {
      return;
    }

    setIsAnonymous(profileQuery.data.is_anonymous);
  }, [profileQuery.data?.is_anonymous]);

  const toggleMutation = useMutation({
    mutationFn: async (nextValue: boolean) => {
      if (!userId) {
        throw new Error('No authenticated user found.');
      }

      const { data, error } = await upsertProfileAnonymous({
        userId,
        isAnonymous: nextValue,
        fallbackName: fallbackDisplayName(email, metadataName),
      });

      if (error) {
        throw error;
      }

      return data;
    },
    onMutate: async (nextValue) => {
      await queryClient.cancelQueries({ queryKey: ['profile', userId] });

      const previousProfile = queryClient.getQueryData<ProfileRow | null>([
        'profile',
        userId,
      ]);
      const previousValue = isAnonymous;
      setIsAnonymous(nextValue);

      queryClient.setQueryData<ProfileRow | null>(['profile', userId], (current) => {
        if (!current || !userId) {
          return current;
        }

        return {
          ...current,
          is_anonymous: nextValue,
        };
      });

      return { previousValue, previousProfile };
    },
    onError: (error, _nextValue, context) => {
      console.error('[profile] Failed to update is_anonymous:', error);
      setIsAnonymous(context?.previousValue ?? false);

      if (context?.previousProfile !== undefined) {
        queryClient.setQueryData<ProfileRow | null>(
          ['profile', userId],
          context.previousProfile,
        );
      }
    },
    onSuccess: (data) => {
      if (data?.is_anonymous === null || data?.is_anonymous === undefined) {
        return;
      }

      setIsAnonymous(data.is_anonymous);
      queryClient.setQueryData<ProfileRow | null>(['profile', userId], data);
    },
  });

  const displayName = useMemo(
    () =>
      profileQuery.data?.name?.trim() ||
      fallbackDisplayName(email, metadataName),
    [email, metadataName, profileQuery.data?.name],
  );

  const toggleAnonymous = () => {
    if (toggleMutation.isPending || !userId) {
      return;
    }

    toggleMutation.mutate(!isAnonymous);
  };

  return {
    displayName,
    email,
    isAnonymous,
    isSavingAnonymous: toggleMutation.isPending,
    isProfileLoading: profileQuery.isLoading,
    toggleAnonymous,
  };
}
