import type { Contact } from './types';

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
