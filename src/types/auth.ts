import type { Session } from '@supabase/supabase-js';
import type { ConnectionMode } from '@/state/auth/auth$';

export type AuthContextValue = {
  session: Session | null;
  isLoading: boolean;
  connectionMode: ConnectionMode;
};
