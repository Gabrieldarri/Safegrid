import type { Agreement, Contact } from './types';

export const mockContacts: Contact[] = [
  {
    id: '1',
    firstName: 'Thomas',
    lastName: 'Nielsen',
    role: 'Formand',
    roleColor: 'emerald',
    phone: '+45 20 34 56 78',
    address: 'Vejnavn 25',
  },
  {
    id: '2',
    firstName: 'Jens',
    lastName: 'Christensen',
    role: 'VVS',
    roleColor: 'teal',
    phone: '+45 31 23 45 67',
    address: 'Vejnavn 12',
  },
  {
    id: '3',
    firstName: 'Anders',
    lastName: 'Madsen',
    role: 'Elektriker',
    roleColor: 'sky',
    phone: '+45 40 12 34 56',
    address: 'Vejnavn 8',
  },
  {
    id: '4',
    firstName: 'Lars',
    lastName: 'Jensen',
    role: 'Tømrer',
    roleColor: 'orange',
    phone: '+45 50 98 76 54',
    address: 'Vejnavn 33',
  },
  {
    id: '5',
    firstName: 'Martin',
    lastName: 'Andersen',
    role: 'IT Ansvarlig',
    roleColor: 'purple',
    phone: '+45 61 11 22 33',
    address: 'Vejnavn 17',
  },
];

export const mockAgreements: Agreement[] = [
  {
    id: '1',
    title: 'Vandforsyning ved strømsvigt',
    description: 'Aftale med lokalt vandværk',
    body: 'Ved længerevarende strømsvigt kontaktes Thomas Nielsen (Formand), som har direkte linje til Vejnavn Vandværk. Vandværket har indgået aftale om at prioritere området og sikre vandforsyning inden for 4 timer. Backup-vandtank befinder sig ved fællesarealet ved blok A.',
  },
  {
    id: '2',
    title: 'Nødgenerator – fællesrum',
    description: 'Driftsaftale med Jens Christensen',
    body: 'Jens Christensen (VVS) er ansvarlig for nødgeneratoren placeret i kælderen under blok B. Generatoren kan forsyne fællesrummet og opgangslys i op til 48 timer. Brændstof opbevares i aflåst skur – nøgle hænger hos Formanden og IT-ansvarlig.',
  },
  {
    id: '3',
    title: 'Mødested ved evakuering',
    description: 'Primært og sekundært samlingspunkt',
    body: 'Primært mødested: Parkeringspladsen ved hovedindgangen (markeret med grønt skilt). Sekundært mødested: Fodboldbanen på Vejnavn Skole, 500m sydøst for bebyggelsen. Ved evakuering kontaktes alle via SafeGrid-notifikationer. Formanden har ansvar for at tælle beboere op.',
  },
];
