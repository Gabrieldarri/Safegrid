import { useContext } from 'react';
import { AuthContext } from '@/features/auth/context/AuthContext';

// Dev-only manual test: set true and reload (r) to simulate offline on badge + login.
const TEST_OFFLINE = false;

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }

  if (!__DEV__ || !TEST_OFFLINE) {
    return context;
  }

  return {
    ...context,
    connectionMode: 'offline' as const,
  };
}
