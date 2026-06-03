import { supabase } from '@/clients/supabase';
import { DEFAULT_COLOR, DEFAULT_ICON } from '../constants';
import { Location } from '../types/locationType';

async function getCommunityId(userId: string): Promise<string | null> {
  const { data, error } = await supabase
    .from('community_memberships')
    .select('community_id')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error) throw new Error(`Kunne ikke hente community: ${error.message}`);
  return data?.community_id ?? null;
}

export async function getLocations(): Promise<Location[]> {
  const {
    data: { session },
  } = await supabase.auth.getSession();
  if (!session?.user) return [];

  const communityId = await getCommunityId(session.user.id);
  if (!communityId) return [];

  const { data, error } = await supabase
    .from('locations')
    .select('id, title, content, coordinates, icon, color, community_id, created_at')
    .eq('community_id', communityId)
    .order('created_at', { ascending: false });

  if (error) throw new Error(`Kunne ikke hente placeringer: ${error.message}`);

  return (data ?? []).map((row) => ({
    id: row.id,
    title: row.title,
    content: row.content,
    coordinates: row.coordinates,
    icon: row.icon ?? DEFAULT_ICON,
    color: row.color ?? DEFAULT_COLOR,
    communityId: row.community_id,
    createdAt: row.created_at,
  }));
}

export async function createLocation(data: {
  title: string;
  content?: string;
  coordinates?: string;
  icon?: string;
  color?: string;
}): Promise<Location> {
  const {
    data: { session },
  } = await supabase.auth.getSession();
  if (!session?.user) throw new Error('Du skal være logget ind');

  const communityId = await getCommunityId(session.user.id);
  if (!communityId) throw new Error('Kunne ikke finde din lokation');

  const { data: row, error } = await supabase
    .from('locations')
    .insert({
      title: data.title,
      content: data.content ?? null,
      coordinates: data.coordinates ?? null,
      icon: data.icon ?? DEFAULT_ICON,
      color: data.color ?? DEFAULT_COLOR,
      community_id: communityId,
    })
    .select('id, title, content, coordinates, icon, color, community_id, created_at')
    .single();

  if (error || !row) throw new Error(error?.message ?? 'Kunne ikke oprette placering');

  return {
    id: row.id,
    title: row.title,
    content: row.content,
    coordinates: row.coordinates,
    icon: row.icon ?? DEFAULT_ICON,
    color: row.color ?? DEFAULT_COLOR,
    communityId: row.community_id,
    createdAt: row.created_at,
  };
}

export async function updateLocation(
  locationId: string,
  data: {
    title: string;
    content?: string;
    coordinates?: string;
    icon?: string;
    color?: string;
  },
): Promise<Location> {
  const {
    data: { session },
  } = await supabase.auth.getSession();
  if (!session?.user) throw new Error('Du skal være logget ind');

  const { data: row, error } = await supabase
    .from('locations')
    .update({
      title: data.title,
      content: data.content ?? null,
      coordinates: data.coordinates ?? null,
      icon: data.icon ?? DEFAULT_ICON,
      color: data.color ?? DEFAULT_COLOR,
    })
    .eq('id', locationId)
    .select('id, title, content, coordinates, icon, color, community_id, created_at')
    .maybeSingle();

  if (error) throw new Error(`Kunne ikke opdatere placering: ${error.message}`);
  if (!row) throw new Error('Placeringen blev ikke fundet');

  return {
    id: row.id,
    title: row.title,
    content: row.content,
    coordinates: row.coordinates,
    icon: row.icon ?? DEFAULT_ICON,
    color: row.color ?? DEFAULT_COLOR,
    communityId: row.community_id,
    createdAt: row.created_at,
  };
}

export async function deleteLocation(locationId: string): Promise<void> {
  const {
    data: { session },
  } = await supabase.auth.getSession();
  if (!session?.user) throw new Error('Du skal være logget ind');

  const { error } = await supabase
    .from('locations')
    .delete()
    .eq('id', locationId);

  if (error) throw new Error(`Kunne ikke slette placering: ${error.message}`);
}
