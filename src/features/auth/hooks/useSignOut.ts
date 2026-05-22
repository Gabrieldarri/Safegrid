import { useCallback, useState } from 'react';
import { useAuth } from '@/features/auth/hooks/useAuth';
import {
  hapticError,
  hapticLightPress,
  hapticSuccess,
  hapticWarning,
} from '@/lib/haptics';
import { signOut } from '@/services/auth';

export function useSignOut() {
  const { connectionMode } = useAuth();
  const [dialogVisible, setDialogVisible] = useState(false);
  const [signingOut, setSigningOut] = useState(false);

  const performSignOut = useCallback(async () => {
    setSigningOut(true);

    try {
      const { error } = await signOut({
        offline: connectionMode === 'offline',
      });

      if (error) {
        console.error('[auth] signOut failed:', error.message);
        hapticError();
        return;
      }

      hapticSuccess();
      setDialogVisible(false);
    } catch (error) {
      console.error('[auth] signOut threw:', error);
      hapticError();
    } finally {
      setSigningOut(false);
    }
  }, [connectionMode]);

  const handleSignOutPress = useCallback(() => {
    hapticLightPress();

    if (connectionMode === 'offline') {
      hapticWarning();
      setDialogVisible(true);
      return;
    }

    void performSignOut();
  }, [connectionMode, performSignOut]);

  const confirmSignOut = useCallback(() => {
    hapticLightPress();
    void performSignOut();
  }, [performSignOut]);

  const cancelSignOut = useCallback(() => {
    hapticLightPress();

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
