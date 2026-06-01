import { supabase } from '@/clients/supabase';
import type { Post } from '@/features/posts/mockData';

export const POST_TAGS = [
  'Brand',
  'Oversvommelse',
  'Evakuering',
  'Strom',
  'Vand',
  'Vejr',
] as const;

export type PostsFilter = {
  tag?: string | null;
};

export type PostsResponse = {
  posts: Post[];
  tags: string[];
};

type ProfileLookup = {
  id: string;
  community_id: string;
};

type PostAuthor = {
  name: string | null;
  role: string | null;
};

function formatTimestamp(iso: string | null): string {
  if (!iso) return '';
  const date = new Date(iso);
  return date.toLocaleDateString('da-DK', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

async function getCurrentProfile(userId: string): Promise<ProfileLookup | null> {
  const { data, error } = await supabase
    .from('profiles')
    .select('id, community_id')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error) {
    throw new Error(`Kunne ikke hente profil: ${error.message}`);
  }

  return data;
}

function getAuthor(profileField: PostAuthor | PostAuthor[] | null | undefined) {
  if (!profileField) return null;
  return Array.isArray(profileField) ? profileField[0] ?? null : profileField;
}

export async function getPosts(
  filter?: PostsFilter,
  amount?: number,
): Promise<PostsResponse> {
  const {
    data: { session },
  } = await supabase.auth.getSession();
  if (!session?.user) {
    return { posts: [], tags: ['Alle'] };
  }

  const profile = await getCurrentProfile(session.user.id);

  if (!profile?.community_id) {
    return { posts: [], tags: ['Alle'] };
  }

  let query = supabase
    .from('posts')
    .select(
      `
      id,
      content,
      content_type,
      created_at,
      profile:profiles!posts_profile_id_fkey (
        name,
        role
      )
    `,
    )
    .eq('community_id', profile.community_id)
    .order('created_at', { ascending: false });

  if (filter?.tag?.trim()) {
    query = query.eq('content_type', filter.tag.trim());
  }

  if (amount !== undefined) {
    query = query.limit(amount);
  }

  const { data: postsData, error } = await query;

  if (error || !postsData) {
    return { posts: [], tags: ['Alle'] };
  }

  const posts: Post[] = postsData.map((post) => {
    const profile = getAuthor(post.profile);
    return {
      id: post.id,
      content: post.content,
      tag: post.content_type ?? '',
      timestamp: formatTimestamp(post.created_at),
      userFullName: profile?.name ?? 'Ukendt bruger',
      badge: profile?.role ?? 'Ukendt',
    };
  });

  const tags = [
    ...new Set(postsData.map((p) => p.content_type).filter(Boolean)),
  ] as string[];

  return {
    posts,
    tags: ['Alle', ...tags],
  };
}

export async function createPost(data: {
  content: string;
  content_type: string;
}): Promise<Post> {
  const {
    data: { session },
  } = await supabase.auth.getSession();

  if (!session?.user) {
    throw new Error('Du skal være logget ind for at oprette et opslag');
  }

  const profile = await getCurrentProfile(session.user.id);

  if (!profile?.community_id) {
    throw new Error('Kunne ikke finde din lokation');
  }

  const { data: post, error } = await supabase
    .from('posts')
    .insert({
      content: data.content,
      content_type: data.content_type,
      profile_id: profile.id,
      community_id: profile.community_id,
    })
    .select(
      `
      id,
      content,
      content_type,
      created_at,
      profile:profiles!posts_profile_id_fkey (
        name,
        role
      )
    `,
    )
    .single();

  if (error || !post) {
    throw new Error(error?.message ?? 'Kunne ikke oprette opslaget');
  }

  const p = getAuthor(post.profile);

  return {
    id: post.id,
    content: post.content,
    tag: post.content_type ?? '',
    timestamp: formatTimestamp(post.created_at),
    userFullName: p?.name ?? 'Ukendt bruger',
    badge: p?.role ?? 'Ukendt',
  };
}
