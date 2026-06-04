import { ReactNode } from 'react';
import { StyleProp, Text, TextProps, TextStyle } from 'react-native';

import { colors } from '@/themes/colors';
import { text } from '@/themes/text';

type TextVariant =
  | 'largeTitle'
  | 'title1'
  | 'title2'
  | 'title3'
  | 'headline'
  | 'body'
  | 'callout'
  | 'subhead'
  | 'footnote'
  | 'caption1'
  | 'caption2';
// legacy aliases
//   | 'title'
//   | 'heading'
//   | 'heading2'
//   | 'secondary';

type AppTextProps = TextProps & {
  children: ReactNode;
  variant?: TextVariant;
  style?: StyleProp<TextStyle>;
  color?: string;
};

const variantStyles: Record<TextVariant, TextStyle> = {
  // Apple HIG Dynamic Type scale
  largeTitle: {
    fontFamily: text.family.regular,
    fontSize: 34,
    lineHeight: 41,
    color: colors.text,
  },
  title1: {
    fontFamily: text.family.bold,
    fontSize: 28,
    lineHeight: 34,
    color: colors.text,
  },
  title2: {
    fontFamily: text.family.bold,
    fontSize: 22,
    lineHeight: 28,
    color: colors.text,
  },
  title3: {
    fontFamily: text.family.semiBold,
    fontSize: 20,
    lineHeight: 25,
    color: colors.text,
  },
  headline: {
    fontFamily: text.family.semiBold,
    fontSize: 17,
    lineHeight: 22,
    color: colors.text,
  },
  body: {
    fontFamily: text.family.regular,
    fontSize: 17,
    lineHeight: 22,
    color: colors.text,
  },
  callout: {
    fontFamily: text.family.regular,
    fontSize: 16,
    lineHeight: 21,
    color: colors.textMuted,
  },
  subhead: {
    fontFamily: text.family.regular,
    fontSize: 15,
    lineHeight: 20,
    color: colors.text,
  },
  footnote: {
    fontFamily: text.family.regular,
    fontSize: 13,
    lineHeight: 18,
    color: colors.textMuted,
  },
  caption1: {
    fontFamily: text.family.regular,
    fontSize: 12,
    lineHeight: 16,
    color: colors.textMuted,
  },
  caption2: {
    fontFamily: text.family.regular,
    fontSize: 11,
    lineHeight: 13,
    color: colors.textMuted,
  },
  // Legacy aliases mapped to nearest HIG equivalents
  //   title: {
  //     fontFamily: text.family.semiBold,
  //     fontSize: 20,
  //     lineHeight: 25,
  //     color: colors.text,
  //   },
  //   heading: {
  //     fontFamily: text.family.semiBold,
  //     fontSize: 17,
  //     lineHeight: 22,
  //     letterSpacing: 0.574,
  //     textTransform: 'uppercase',
  //     color: colors.text,
  //   },
  //   heading2: {
  //     fontFamily: text.family.semiBold,
  //     fontSize: 17,
  //     lineHeight: 22,
  //     color: colors.text,
  //   },
  //   secondary: {
  //     fontFamily: text.family.regular,
  //     fontSize: 13,
  //     lineHeight: 18,
  //     color: colors.textMuted,
  //   },
};

export default function AppText({
  children,
  variant = 'body',
  style,
  color,
  ...rest
}: AppTextProps) {
  return (
    <Text
      style={[variantStyles[variant], color ? { color } : null, style]}
      {...rest}
    >
      {children}
    </Text>
  );
}
