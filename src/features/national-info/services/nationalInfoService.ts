import type { NationalInfo } from '../types/nationalInfo';

// TODO: Replace with API fetch when national alert endpoint is available.
const MOCK_NATIONAL_INFO: NationalInfo = {
  latestNews: {
    headline: 'Dette er en kort overskrift',
    timestamp: '2 t. siden',
    summary:
      'Alvorlig krisesituation. Strømudfald og begrænsede vandforsyninger.',
    details:
      'Myndighederne opfordrer borgere til at holde sig orienteret via DR P1 og lokale kanaler. Vandforsyningen forventes påvirket i de næste 24–48 timer. Saml vand, batterier og nødvendige mediciner. Undgå unødvendig bilkørsel og følg kommunens vejledning på beredskabsinfo.dk.',
    severity: 'alvorlig',
  },
  emergencyNumbers: [
    {
      number: '112',
      title: 'Alarmcentralen',
      subtitle: 'Politi · Ambulance · Brand',
      variant: 'emergency',
    },
    {
      number: '114',
      title: 'Politi (ikke-akut)',
      subtitle: 'Ikke-akutte henvendelser',
      variant: 'police',
    },
    {
      number: '1813',
      title: 'Akut lægehjælp',
      subtitle: 'Akut men ikke-livstruende',
      variant: 'medical',
    },
  ],
  radioFrequencies: [
    {
      frequency: 'FM 93.0',
      station: 'DR P1',
      description: 'Nationale nyheder & info',
    },
    {
      frequency: 'FM 98.5',
      station: 'DR P4 Østjylland',
      description: 'Regionale opdateringer',
    },
    {
      frequency: 'FM 88.8',
      station: 'DR P2',
      description: 'Klassisk musik',
    },
    {
      frequency: 'FM 90.5',
      station: 'DR P3',
      description: 'Underholdning',
    },
  ],
};

export async function getNationalInfo(): Promise<NationalInfo> {
  return MOCK_NATIONAL_INFO;
}
