import { useQuery } from '@tanstack/react-query';
import { getPostById } from '@/features/posts/services/postsService';

export function usePostById(postId: string | undefined, enabled: boolean) {
  return useQuery({
    queryKey: ['post', postId],
    //!! betyder at valuen konverteres til en boolean.
    //  Første ! konvertere variablen til en boolean og flipper det.
    // Anden ! flipper det igen og giver den rigtige boolean value.
    //Det der står her er basically kun kør den her query når postId er truthy - altså ikke undefined, null eller "".
    enabled: enabled && !!postId,
    queryFn: () => getPostById(postId!),
  });
}
