import { useSelector } from '@legendapp/state/react';
import { lastFetchedAt$ } from '@/state/lastFetchedAt';
import { formatLastUpdated } from '@/lib/formatLastUpdated';

/** Formatted "Senest opdateret" timestamp — same value on every screen. */
export function useLastFetchedAt() {
  const timestamp = useSelector(() => lastFetchedAt$.get());
  return formatLastUpdated(timestamp);
}
