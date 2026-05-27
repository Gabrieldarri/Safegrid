import { mockPosts, postTags, type Post } from '@/features/posts/mockData';

export type PostsFilter = {
  tag?: string | null;
};

export type PostsResponse = {
  posts: Post[];
  tags: string[];
};

export async function getPosts(filter?: PostsFilter): Promise<PostsResponse> {
  const normalizedTag = filter?.tag?.trim();

  const posts = normalizedTag
    ? mockPosts.filter((post) => post.tag === normalizedTag)
    : mockPosts;

  return {
    posts,
    tags: ['Alle', ...postTags],
  };
}
