import { useCallback, useState } from 'react';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { signOut } from '@/services/auth';

export function useSignOut() {
  const { connectionMode } = useAuth();
  const [dialogVisible, setDialogVisible] = useState(false);
  const [signingOut, setSigningOut] = useState(false);

  const performSignOut = useCallback(async () => {
    setSigningOut(true);

    try {
      const { error } = await signOut();

      if (error) {
        console.error('[auth] signOut failed:', error.message);
        return;
      }

      setDialogVisible(false);
    } finally {
      setSigningOut(false);
    }
  }, []);

  const handleSignOutPress = useCallback(() => {
    if (connectionMode === 'offline') {
      setDialogVisible(true);
      return;
    }

    void performSignOut();
  }, [connectionMode, performSignOut]);

  const confirmSignOut = useCallback(() => {
    void performSignOut();
  }, [performSignOut]);

  const cancelSignOut = useCallback(() => {
    if (!signingOut) {
      setDialogVisible(false);
    }
  }, [signingOut]);

  return {
    handleSignOutPress,
    confirmSignOut,
    cancelSignOut,
    dialogVisible,
    signingOut,
  };
}
