import { type ComponentProps } from 'react';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

export type LocationIconName = ComponentProps<typeof MaterialIcons>['name'];

export type LocationColor = {
  key: string;
  foreground: string;
  background: string;
};

export const locationColors: LocationColor[] = [
  { key: 'emerald', foreground: '#0CBC7D', background: '#0C4F3B' },
  { key: 'teal', foreground: '#00BBA7', background: '#0B4F4A' },
  { key: 'sky', foreground: '#0CA6F4', background: '#024A70' },
  { key: 'orange', foreground: '#FF8900', background: '#7E2A0C' },
  { key: 'purple', foreground: '#AD46FF', background: '#59168B' },
];

export type LocationColorKey = (typeof locationColors)[number]['key'];

export type LocationIcon = {
  name: LocationIconName;
  label: string;
};

export const locationIcons: LocationIcon[] = [
  { name: 'location-on', label: 'Generel' },
  { name: 'local-fire-department', label: 'Brandslukker' },
  { name: 'emergency-share', label: 'Nødudgang' },
  { name: 'favorite', label: 'Hjertestarter' },
  { name: 'local-hospital', label: 'Førstehjælp' },
  { name: 'people', label: 'Samlingspunkt' },
  { name: 'warning', label: 'Advarsel' },
  { name: 'security', label: 'Sikkerhed' },
  { name: 'stairs', label: 'Trapper' },
  { name: 'elevator', label: 'Elevator' },
  { name: 'local-parking', label: 'Parkering' },
  { name: 'wc', label: 'Toilet' },
];

export const DEFAULT_ICON: LocationIconName = 'location-on';
export const DEFAULT_COLOR = 'emerald';
