import type { Session, User } from '@supabase/supabase-js';
import type { ConnectionMode } from '@/state/auth/auth$';

export type AuthContextValue = {
  session: Session | null;
  user: User | null;
  isLoading: boolean;
  connectionMode: ConnectionMode;
  hasOfflineProfile: boolean;
};
