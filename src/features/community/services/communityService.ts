import { supabase } from '@/clients/supabase';
import type { Contact, NewContact, Agreement, NewAgreement, Community } from '../types';

export type UpdateContact = NewContact & { id: string };
export type UpdateAgreement = NewAgreement & { id: string };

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

export async function getCommunity(): Promise<Community | null> {
  const {
    data: { session },
  } = await supabase.auth.getSession();
  if (!session?.user) return null;

  const { data, error } = await supabase
    .from('community_memberships')
    .select('communities(id, name)')
    .eq('user_id', session.user.id)
    .order('created_at', { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error) throw new Error(`Kunne ikke hente community: ${error.message}`);

  const community = data?.communities;
  if (!community) return null;

  const row = Array.isArray(community) ? community[0] : community;
  if (!row) return null;

  return {
    id: String(row.id),
    name: row.name,
  };
}

export async function getContacts(): Promise<Contact[]> {
  const {
    data: { session },
  } = await supabase.auth.getSession();
  if (!session?.user) return [];

  const communityId = await getCommunityId(session.user.id);
  if (!communityId) return [];

  const { data, error } = await supabase
    .from('contacts')
    .select('id, name, role, phone, address')
    .eq('community_id', communityId)
    .order('created_at', { ascending: true });

  if (error) throw new Error(`Kunne ikke hente kontakter: ${error.message}`);
  return (data ?? []).map((row) => ({
    id: String(row.id),
    name: row.name,
    role: row.role ?? null,
    phone: row.phone ?? null,
    address: row.address ?? null,
  }));
}

export async function createContact(data: NewContact): Promise<Contact> {
  const {
    data: { session },
  } = await supabase.auth.getSession();
  if (!session?.user) throw new Error('Du skal være logget ind');

  const communityId = await getCommunityId(session.user.id);
  if (!communityId) throw new Error('Kunne ikke finde dit community');

  const { data: contact, error } = await supabase
    .from('contacts')
    .insert({
      name: data.name,
      role: data.role,
      phone: data.phone,
      address: data.address,
      community_id: communityId,
    })
    .select('id, name, role, phone, address')
    .single();

  if (error || !contact) throw new Error(error?.message ?? 'Kunne ikke oprette kontakt');
  return {
    id: String(contact.id),
    name: contact.name,
    role: contact.role ?? null,
    phone: contact.phone ?? null,
    address: contact.address ?? null,
  };
}

export async function getAgreements(): Promise<Agreement[]> {
  const {
    data: { session },
  } = await supabase.auth.getSession();
  if (!session?.user) return [];

  const communityId = await getCommunityId(session.user.id);
  if (!communityId) return [];

  const { data, error } = await supabase
    .from('protocols')
    .select('id, title, content')
    .eq('community_id', communityId)
    .order('created_at', { ascending: true });

  if (error) throw new Error(`Kunne ikke hente aftaler: ${error.message}`);
  return (data ?? []).map((row) => ({
    id: String(row.id),
    title: row.title,
    content: row.content,
  }));
}

export async function createAgreement(data: NewAgreement): Promise<Agreement> {
  const {
    data: { session },
  } = await supabase.auth.getSession();
  if (!session?.user) throw new Error('Du skal være logget ind');

  const communityId = await getCommunityId(session.user.id);
  if (!communityId) throw new Error('Kunne ikke finde dit community');

  const { data: agreement, error } = await supabase
    .from('protocols')
    .insert({
      title: data.title,
      content: data.content,
      community_id: communityId,
    })
    .select('id, title, content')
    .single();

  if (error || !agreement) throw new Error(error?.message ?? 'Kunne ikke oprette aftale');
  return {
    id: String(agreement.id),
    title: agreement.title,
    content: agreement.content,
  };
}

export async function updateContact(data: UpdateContact): Promise<Contact> {
  const {
    data: { session },
  } = await supabase.auth.getSession();
  if (!session?.user) throw new Error('Du skal være logget ind');

  const communityId = await getCommunityId(session.user.id);
  if (!communityId) throw new Error('Kunne ikke finde dit community');

  const { data: contact, error } = await supabase
    .from('contacts')
    .update({
      name: data.name,
      role: data.role,
      phone: data.phone,
      address: data.address,
    })
    .eq('id', data.id)
    .eq('community_id', communityId)
    .select('id, name, role, phone, address')
    .single();

  if (error || !contact) throw new Error(error?.message ?? 'Kunne ikke opdatere kontakt');
  return {
    id: String(contact.id),
    name: contact.name,
    role: contact.role ?? null,
    phone: contact.phone ?? null,
    address: contact.address ?? null,
  };
}

export async function updateAgreement(data: UpdateAgreement): Promise<Agreement> {
  const {
    data: { session },
  } = await supabase.auth.getSession();
  if (!session?.user) throw new Error('Du skal være logget ind');

  const communityId = await getCommunityId(session.user.id);
  if (!communityId) throw new Error('Kunne ikke finde dit community');

  const { data: agreement, error } = await supabase
    .from('protocols')
    .update({
      title: data.title,
      content: data.content,
    })
    .eq('id', data.id)
    .eq('community_id', communityId)
    .select('id, title, content')
    .single();

  if (error || !agreement) throw new Error(error?.message ?? 'Kunne ikke opdatere aftale');
  return {
    id: String(agreement.id),
    title: agreement.title,
    content: agreement.content,
  };
}

export async function deleteContact(id: string): Promise<void> {
  const {
    data: { session },
  } = await supabase.auth.getSession();
  if (!session?.user) throw new Error('Du skal være logget ind');

  const communityId = await getCommunityId(session.user.id);
  if (!communityId) throw new Error('Kunne ikke finde dit community');

  const { error } = await supabase
    .from('contacts')
    .delete()
    .eq('id', id)
    .eq('community_id', communityId);
  if (error) throw new Error(`Kunne ikke slette kontakt: ${error.message}`);
}

export async function deleteAgreement(id: string): Promise<void> {
  const {
    data: { session },
  } = await supabase.auth.getSession();
  if (!session?.user) throw new Error('Du skal være logget ind');

  const communityId = await getCommunityId(session.user.id);
  if (!communityId) throw new Error('Kunne ikke finde dit community');

  const { error } = await supabase
    .from('protocols')
    .delete()
    .eq('id', id)
    .eq('community_id', communityId);
  if (error) throw new Error(`Kunne ikke slette aftale: ${error.message}`);
}
