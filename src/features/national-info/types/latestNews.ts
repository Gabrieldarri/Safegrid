import type { SeverityLevel } from './severityLevel';

export type LatestNews = {
  headline: string;
  timestamp: string;
  summary: string;
  severity: SeverityLevel;
};
