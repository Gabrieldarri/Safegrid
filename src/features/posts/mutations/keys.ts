export const postsMutationKeys = {
  createPost: ['posts', 'create'] as const,
  updatePost: ['posts', 'update'] as const,
  deletePost: ['posts', 'delete'] as const,
};
