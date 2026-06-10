import { supabase } from '@/clients/supabase';

export type ProfileRow = {
  user_id: string;
  name: string | null;
  is_anonymous: boolean | null;
};

/** Display name shown when no profile name is set: full name, then email prefix. */
export function fallbackDisplayName(email: string, fullName?: string): string {
  if (fullName && fullName.trim().length > 0) {
    return fullName;
  }

  const prefix = email.split('@')[0];
  return prefix || 'Bruger';
}

type ProfileResult<T> = {
  data: T;
  error: Error | null;
};

export async function getProfileByUserId(
  userId: string,
): Promise<ProfileResult<ProfileRow | null>> {
  const { data, error } = await supabase
    .from('profiles')
    .select('user_id, name, is_anonymous')
    .eq('user_id', userId)
    .maybeSingle();

  if (error) {
    return {
      data: null,
      error: new Error(error.message),
    };
  }

  return {
    data: data as ProfileRow | null,
    error: null,
  };
}

export async function upsertProfileAnonymous(params: {
  userId: string;
  isAnonymous: boolean;
  fallbackName?: string;
}): Promise<ProfileResult<ProfileRow | null>> {
  const payload = {
    user_id: params.userId,
    is_anonymous: params.isAnonymous,
    ...(params.fallbackName ? { name: params.fallbackName } : {}),
  };

  const { data, error } = await supabase
    .from('profiles')
    .upsert(payload, { onConflict: 'user_id' })
    .select('user_id, name, is_anonymous')
    .single();

  if (error) {
    return {
      data: null,
      error: new Error(error.message),
    };
  }

  return {
    data: data as ProfileRow,
    error: null,
  };
}
