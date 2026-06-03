export type SeverityLevel = 'normal' | 'forhojet' | 'alvorlig' | 'kritisk';

export const SEVERITY_LEVELS: SeverityLevel[] = [
  'normal',
  'forhojet',
  'alvorlig',
  'kritisk',
];

export const SEVERITY_LABELS: Record<SeverityLevel, string> = {
  normal: 'NORMAL',
  forhojet: 'FORHØJET',
  alvorlig: 'ALVORLIG',
  kritisk: 'KRITISK',
};
