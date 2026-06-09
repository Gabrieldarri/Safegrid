import { ReactNode } from 'react';
import {
  StyleProp,
  StyleSheet,
  View,
  ViewProps,
  ViewStyle,
} from 'react-native';

import { colors } from '@/themes/colors';
import { space } from '@/themes/space';

type CardProps = ViewProps & {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
};

export default function Card({ children, style, ...rest }: CardProps) {
  return (
    <View style={[styles.card, style]} {...rest}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.foreground,
    borderRadius: space.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: space.lg,
    overflow: 'hidden',
  },
});
