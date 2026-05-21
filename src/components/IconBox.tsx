import { ReactElement } from 'react';
import { cloneElement } from 'react';
import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native';

type IconBoxProps = {
  icon: ReactElement<{ color?: string; size?: number }>;
  backgroundColor: string;
  iconColor: string;
  style?: StyleProp<ViewStyle>;
};

export default function IconBox({
  icon,
  backgroundColor,
  iconColor,
  style,
}: IconBoxProps) {
  return (
    <View style={[styles.box, { backgroundColor }, style]}>
      {cloneElement(icon, { color: iconColor, size: 18 })}
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    width: 32,
    height: 32,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
});
