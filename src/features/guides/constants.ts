import { type ComponentProps } from 'react';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { colors } from '@/themes/colors';
import type { GuideCategory } from './types';

type IconName = ComponentProps<typeof MaterialIcons>['name'];

export const CATEGORY_CONFIG: Record<
  GuideCategory,
  { label: string; iconName: IconName; color: string; background: string }
> = {
  brand: {
    label: 'Brand',
    iconName: 'local-fire-department',
    color: colors.orange.foreground,
    background: colors.orange.background,
  },
  strom: {
    label: 'Strøm',
    iconName: 'bolt',
    color: colors.emerald.foreground,
    background: colors.emerald.background,
  },
  vand: {
    label: 'Vand',
    iconName: 'opacity',
    color: colors.sky.foreground,
    background: colors.sky.background,
  },
  vejr: {
    label: 'Vejr',
    iconName: 'air',
    color: colors.teal.foreground,
    background: colors.teal.background,
  },
  evakuering: {
    label: 'Evakuering',
    iconName: 'directions-run',
    color: colors.purple.foreground,
    background: colors.purple.background,
  },
};
