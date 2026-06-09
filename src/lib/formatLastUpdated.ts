/** Danish locale string for "Senest opdateret" footers (e.g. "5. maj kl. 16.30"). */
export function formatLastUpdated(
  timestamp: number | string | Date | null | undefined,
): string | null {
  if (timestamp == null) return null;

  const date = timestamp instanceof Date ? timestamp : new Date(timestamp);
  if (Number.isNaN(date.getTime())) return null;

  return date.toLocaleString('da-DK', {
    day: 'numeric',
    month: 'long',
    hour: '2-digit',
    minute: '2-digit',
  });
}
