export const communityMutationKeys = {
  createContact: ['contacts', 'create'] as const,
  updateContact: ['contacts', 'update'] as const,
  deleteContact: ['contacts', 'delete'] as const,
  createAgreement: ['agreements', 'create'] as const,
  updateAgreement: ['agreements', 'update'] as const,
  deleteAgreement: ['agreements', 'delete'] as const,
};
