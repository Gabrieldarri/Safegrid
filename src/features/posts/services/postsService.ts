import { supabase } from '@/clients/supabase';
import { postTags } from '@/features/posts/constants';
import { Post } from '../types/postType';

export type PostsFilter = {
  tag?: string | null;
};

export type PostsResponse = {
  posts: Post[];
  tags: string[];
};

type ProfileLookup = {
  profile_id: string | null;
  community_id: string | null;
};

type PostAuthor = {
  name: string | null;
  is_anonymous: boolean | null;
};

export function formatTimestamp(iso: string | null): string {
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

async function getCurrentProfile(
  userId: string,
): Promise<ProfileLookup | null> {
  const [profileResult, membershipResult] = await Promise.all([
    supabase
      .from('profiles')
      .select('id')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle(),
    supabase
      .from('community_memberships')
      .select('community_id')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle(),
  ]);

  if (profileResult.error) {
    throw new Error(`Kunne ikke hente profil: ${profileResult.error.message}`);
  }

  if (membershipResult.error) {
    throw new Error(
      `Kunne ikke hente community-medlemskab: ${membershipResult.error.message}`,
    );
  }

  return {
    profile_id: profileResult.data?.id ?? null,
    community_id: membershipResult.data?.community_id ?? null,
  };
}

function getAuthor(profileField: PostAuthor | PostAuthor[] | null | undefined) {
  if (!profileField) return null;
  return Array.isArray(profileField) ? (profileField[0] ?? null) : profileField;
}

function getPostTagLabel(contentType: string | null): string {
  if (!contentType) return '';
  const normalized = contentType.trim();
  return postTags.includes(normalized as (typeof postTags)[number])
    ? normalized
    : '';
}

const ALL_TAGS = ['Alle', ...postTags] as const;

const POST_ROW_SELECT = `
  id,
  profile_id,
  content,
  content_type,
  created_at,
  profile:profiles!posts_profile_id_fkey (
    name,
    is_anonymous
  )
`;

type PostRow = {
  id: string;
  profile_id: string | null;
  content: string;
  content_type: string | null;
  created_at: string | null;
  profile: PostAuthor | PostAuthor[] | null;
};

function mapPostRow(
  post: PostRow,
  currentProfileId: string | null,
  ownProfileIds?: string[],
): Post {
  const author = getAuthor(post.profile);
  const tagLabel = getPostTagLabel(post.content_type);
  const isOwnPost = ownProfileIds
    ? ownProfileIds.includes(post.profile_id ?? '')
    : currentProfileId === post.profile_id;
  return {
    id: String(post.id),
    profileId: post.profile_id ? String(post.profile_id) : null,
    isOwnPost,
    content: post.content,
    tag: tagLabel,
    timestamp: formatTimestamp(post.created_at),
    userFullName: author?.is_anonymous
      ? 'Anonym'
      : (author?.name ?? 'Ukendt bruger'),
    badge: tagLabel,
  };
}

async function getOwnProfileIds(userId: string): Promise<string[]> {
  const { data, error } = await supabase
    .from('profiles')
    .select('id')
    .eq('user_id', userId);

  if (error) {
    throw new Error(`Kunne ikke hente profil: ${error.message}`);
  }

  return (data ?? []).map((p) => p.id).filter(Boolean);
}

export async function getPosts(
  filter?: PostsFilter,
  amount?: number,
): Promise<PostsResponse> {
  const {
    data: { session },
  } = await supabase.auth.getSession();
  if (!session?.user) {
    return { posts: [], tags: [...ALL_TAGS] };
  }

  const profile = await getCurrentProfile(session.user.id);

  if (!profile?.community_id) {
    return { posts: [], tags: [...ALL_TAGS] };
  }

  let query = supabase
    .from('posts')
    .select(POST_ROW_SELECT)
    .eq('community_id', profile.community_id)
    .order('created_at', { ascending: false });

  if (filter?.tag?.trim()) {
    query = query.eq('content_type', filter.tag.trim());
  }

  if (amount !== undefined) {
    query = query.limit(amount);
  }

  const { data: postsData, error } = await query;

  if (error) {
    throw new Error(`Kunne ikke hente opslag: ${error.message}`);
  }

  if (!postsData) {
    return { posts: [], tags: [...ALL_TAGS] };
  }

  const posts: Post[] = postsData.map((post) =>
    mapPostRow(post as PostRow, profile.profile_id),
  );

  return {
    posts,
    tags: [...ALL_TAGS],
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

  if (!profile.profile_id) {
    throw new Error('Kunne ikke finde din profil');
  }

  const { data: post, error } = await supabase
    .from('posts')
    .insert({
      content: data.content,
      content_type: data.content_type,
      profile_id: profile.profile_id,
      community_id: profile.community_id,
    })
    .select(POST_ROW_SELECT)
    .single();

  if (error || !post) {
    throw new Error(error?.message ?? 'Kunne ikke oprette opslaget');
  }

  return mapPostRow(post as PostRow, profile.profile_id);
}

export async function getPostById(postId: string): Promise<Post> {
  const {
    data: { session },
  } = await supabase.auth.getSession();

  if (!session?.user) {
    throw new Error('Du skal være logget ind for at hente opslag');
  }

  const profile = await getCurrentProfile(session.user.id);

  if (!profile?.community_id) {
    throw new Error('Kunne ikke finde dit lokalområde');
  }

  const { data: post, error } = await supabase
    .from('posts')
    .select(POST_ROW_SELECT)
    .eq('id', postId)
    .eq('community_id', profile.community_id)
    .maybeSingle();

  if (error) {
    throw new Error(`Kunne ikke hente opslag: ${error.message}`);
  }

  if (!post) {
    throw new Error('Opslaget blev ikke fundet');
  }

  const mapped = mapPostRow(post as PostRow, profile.profile_id);

  if (!mapped.isOwnPost) {
    throw new Error('Du kan kun redigere dine egne opslag');
  }

  return mapped;
}

export async function updatePost(
  postId: string,
  data: { content: string; content_type: string },
): Promise<Post> {
  const {
    data: { session },
  } = await supabase.auth.getSession();

  if (!session?.user) {
    throw new Error('Du skal være logget ind for at opdatere opslag');
  }

  const ownProfileIds = await getOwnProfileIds(session.user.id);

  if (ownProfileIds.length === 0) {
    throw new Error('Kunne ikke finde din profil');
  }

  const { data: post, error } = await supabase
    .from('posts')
    .update({
      content: data.content,
      content_type: data.content_type,
    })
    .eq('id', postId)
    .in('profile_id', ownProfileIds)
    .select(POST_ROW_SELECT)
    .maybeSingle();

  if (error) {
    throw new Error(`Kunne ikke opdatere opslag: ${error.message}`);
  }

  if (!post) {
    throw new Error('Du kan kun redigere dine egne opslag');
  }

  return mapPostRow(post as PostRow, null, ownProfileIds);
}

export async function deletePost(postId: string) {
  const {
    data: { session },
  } = await supabase.auth.getSession();

  if (!session?.user) {
    return { error: new Error('Du skal være logget ind for at slette opslag') };
  }

  let ownProfileIds: string[];

  try {
    ownProfileIds = await getOwnProfileIds(session.user.id);
  } catch (err) {
    return {
      error:
        err instanceof Error ? err : new Error('Kunne ikke slette opslaget'),
    };
  }

  if (ownProfileIds.length === 0) {
    return { error: new Error('Kunne ikke slette opslaget') };
  }

  const { error } = await supabase
    .from('posts')
    .delete()
    .eq('id', postId)
    .in('profile_id', ownProfileIds);

  if (error) {
    return { error: new Error(`Kunne ikke slette opslag: ${error.message}`) };
  }

  return { error: null };
}
