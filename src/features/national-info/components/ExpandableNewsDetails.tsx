import { ReactNode, useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { smoothTimingConfig } from '../constants';

type ExpandableNewsDetailsProps = {
  expanded: boolean;
  children: ReactNode;
};

export default function ExpandableNewsDetails({
  expanded,
  children,
}: ExpandableNewsDetailsProps) {
  const reduceMotion = useReducedMotion();
  const progress = useSharedValue(expanded ? 1 : 0);
  const contentHeight = useSharedValue(0);

  useEffect(() => {
    progress.value = reduceMotion
      ? expanded
        ? 1
        : 0
      : withTiming(expanded ? 1 : 0, smoothTimingConfig);
  }, [expanded, progress, reduceMotion]);

  const containerStyle = useAnimatedStyle(() => ({
    height: contentHeight.value * progress.value,
    opacity: progress.value,
  }));

  return (
    <View>
      <View
        style={styles.measure}
        pointerEvents="none"
        accessible={false}
        importantForAccessibility="no-hide-descendants"
      >
        <View
          onLayout={(event) => {
            const height = event.nativeEvent.layout.height;
            if (height > 0) {
              contentHeight.value = height;
            }
          }}
        >
          {children}
        </View>
      </View>
      <Animated.View style={[styles.clip, containerStyle]}>
        {children}
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  measure: {
    position: 'absolute',
    opacity: 0,
    left: 0,
    right: 0,
    zIndex: -1,
  },
  clip: {
    overflow: 'hidden',
  },
});
