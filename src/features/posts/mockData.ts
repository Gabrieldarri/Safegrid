export type Post = {
  id: string;
  badge: string;
  timestamp: string;
  content: string;
  userFullName: string;
  tag: string;
};

export const postTags = [
  'Brand',
  'Oversvommelse',
  'Evakuering',
  'Strom',
  'Vand',
  'Vejr',
] as const;

export const mockPosts: Post[] = [
  {
    id: '1',
    content:
      'Kraftig regn har skabt oversvommelse i lavtliggende veje. Undga omradet og brug alternative ruter.',
    timestamp: '6 maj, 2026 - 08:10',
    userFullName: 'Mette Jensen',
    badge: 'Formand',
    tag: 'Oversvommelse',
  },
  {
    id: '2',
    content:
      'Der er brand i en lade pa Vestergade. Hold vinduer lukket pa grund af rogudvikling.',
    timestamp: '6 maj, 2026 - 08:45',
    userFullName: 'Lars Pedersen',
    badge: 'Teamleder',
    tag: 'Brand',
  },
  {
    id: '3',
    content:
      'Stromnedbrud i den nordlige del af byen. Teknikere arbejder pa sagen. Forventet retning inden 2 timer.',
    timestamp: '6 maj, 2026 - 09:20',
    userFullName: 'Sofie Andersen',
    badge: 'Drift',
    tag: 'Strom',
  },
  {
    id: '4',
    content:
      'Opsamlingsstedet ved skolen er aabent. Medbring identifikation og nodvendige fornodenheder.',
    timestamp: '6 maj, 2026 - 10:05',
    userFullName: 'Kasper Holm',
    badge: 'Koordinator',
    tag: 'Evakuering',
  },
  {
    id: '5',
    content:
      'Vandtrykket er lavt i det sydlige omrade. Reducer forbrug indtil opdatering.',
    timestamp: '6 maj, 2026 - 11:15',
    userFullName: 'Nadia Kristensen',
    badge: 'Vand',
    tag: 'Vand',
  },
  {
    id: '6',
    content:
      'Varsel om kraftige vindstod i aften. Sikr lost udstyr og undga skovomrader.',
    timestamp: '6 maj, 2026 - 12:30',
    userFullName: 'Jonas Madsen',
    badge: 'Beredskab',
    tag: 'Vejr',
  },
  {
    id: '7',
    content:
      'Hovedvejen er sparet af pga. oversvommelse. Omkorsel via Ringvej anbefales.',
    timestamp: '6 maj, 2026 - 13:05',
    userFullName: 'Pia Lund',
    badge: 'Trafik',
    tag: 'Oversvommelse',
  },
  {
    id: '8',
    content:
      'Branden er under kontrol. Fortsat udluftning anbefales i naerheden.',
    timestamp: '6 maj, 2026 - 14:00',
    userFullName: 'Emil Rasmussen',
    badge: 'Indsatsleder',
    tag: 'Brand',
  },
];
