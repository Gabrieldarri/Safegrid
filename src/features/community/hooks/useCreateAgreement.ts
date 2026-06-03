import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createAgreement } from '../services/communityService';

type UseCreateAgreementOptions = {
  onSuccess?: () => void;
  onError?: (error: Error) => void;
};

export function useCreateAgreement(options?: UseCreateAgreementOptions) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createAgreement,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['agreements'] });
      options?.onSuccess?.();
    },
    onError: options?.onError,
  });
}
