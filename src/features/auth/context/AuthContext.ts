import { createContext } from 'react';
import type { Session } from '@supabase/supabase-js';
import type { ConnectionMode } from '@/features/auth/state/auth$';

export type AuthContextValue = {
  session: Session | null;
  isLoading: boolean;
  connectionMode: ConnectionMode;
};

export const AuthContext = createContext<AuthContextValue | null>(null);
