export type EmergencyNumberVariant = 'emergency' | 'police' | 'medical';

export type EmergencyNumber = {
  number: string;
  title: string;
  subtitle: string;
  variant: EmergencyNumberVariant;
};
