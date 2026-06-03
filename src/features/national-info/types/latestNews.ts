import type { SeverityLevel } from './severityLevel';

export type LatestNews = {
  headline: string;
  timestamp: string;
  /** Kort tekst, altid synlig (evt. afkortet når kortet er lukket). */
  summary: string;
  /** Ekstra tekst — vises kun når brugeren trykker "Vis mere". */
  details?: string;
  severity: SeverityLevel;
};
