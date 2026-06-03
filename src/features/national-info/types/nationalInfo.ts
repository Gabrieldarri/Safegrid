import type { EmergencyNumber } from './emergencyNumber';
import type { LatestNews } from './latestNews';
import type { RadioFrequency } from './radioFrequency';

export type NationalInfo = {
  latestNews: LatestNews;
  emergencyNumbers: EmergencyNumber[];
  radioFrequencies: RadioFrequency[];
};
