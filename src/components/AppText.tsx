import { ReactNode } from 'react';
import { StyleProp, Text, TextProps, TextStyle } from 'react-native';

import { colors } from '@/themes/colors';
import { text } from '@/themes/text';

type TextVariant = 'title' | 'heading' | 'heading2' | 'body' | 'secondary';

type AppTextProps = TextProps & {
  children: ReactNode;
  variant?: TextVariant;
  style?: StyleProp<TextStyle>;
  color?: string;
};

const variantStyles: Record<TextVariant, TextStyle> = {
  title: {
    fontFamily: text.family.semiBold,
    fontSize: 16,
    lineHeight: 24,
    letterSpacing: -0.712,
    color: colors.text,
  },
  heading: {
    fontFamily: text.family.semiBold,
    fontSize: 13,
    lineHeight: 19.5,
    letterSpacing: 0.574,
    textTransform: 'uppercase',
    color: colors.text,
  },
  heading2: {
    fontFamily: text.family.semiBold,
    fontSize: 13,
    lineHeight: 19.5,
    letterSpacing: 0.574,
    color: colors.text,
  },
  body: {
    fontFamily: text.family.regular,
    fontSize: 13,
    lineHeight: 21.125,
    letterSpacing: -0.076,
    color: colors.text,
  },
  secondary: {
    fontFamily: text.family.regular,
    fontSize: 11,
    lineHeight: 16.5,
    letterSpacing: 0.064,
    color: colors.textMuted,
  },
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
