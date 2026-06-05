import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import AppText from '@/components/AppText';
import Card from '@/components/Card';
import { colors } from '@/themes/colors';
import { space } from '@/themes/space';
import { radioRowLayoutTransition, smoothTimingConfig } from '../constants';
import type { LatestNews } from '../types/latestNews';
import ExpandableNewsDetails from './ExpandableNewsDetails';
import SeverityIndicator from './SeverityIndicator';

type LatestNewsCardProps = {
  news: LatestNews;
};

export default function LatestNewsCard({ news }: LatestNewsCardProps) {
  const [expanded, setExpanded] = useState(false);
  const reduceMotion = useReducedMotion();
  const chevronRotation = useSharedValue(0);
  const accentColor = colors.severity[news.severity];
  const hasDetails = !!news.details?.trim();
  const layoutTransition = reduceMotion ? undefined : radioRowLayoutTransition;

  useEffect(() => {
    chevronRotation.value = reduceMotion
      ? expanded
        ? 180
        : 0
      : withTiming(expanded ? 180 : 0, smoothTimingConfig);
  }, [chevronRotation, expanded, reduceMotion]);

  const chevronStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${chevronRotation.value}deg` }],
  }));

  return (
    <Card
      style={[
        styles.card,
        {
          borderColor: accentColor,
          borderWidth: 1,
        },
      ]}
    >
      <View style={styles.header}>
        <View style={styles.headlineRow}>
          <View style={[styles.dot, { backgroundColor: accentColor }]} />
          <AppText
            variant="headline"
            style={[styles.headline, { color: accentColor }]}
          >
            {news.headline.toUpperCase()}
          </AppText>
        </View>
        <AppText variant="caption1">{news.timestamp}</AppText>
      </View>

      <Animated.View layout={layoutTransition}>
        <AppText
          variant="body"
          numberOfLines={expanded || !hasDetails ? undefined : 2}
        >
          {news.summary}
        </AppText>
      </Animated.View>

      {hasDetails ? (
        <ExpandableNewsDetails expanded={expanded}>
          <AppText variant="body">{news.details}</AppText>
        </ExpandableNewsDetails>
      ) : null}

      {hasDetails ? (
        <Pressable
          onPress={() => setExpanded((value) => !value)}
          style={styles.expandButton}
          accessibilityRole="button"
          accessibilityLabel={expanded ? 'Vis mindre' : 'Vis mere'}
        >
          <Animated.View style={chevronStyle}>
            <MaterialIcons
              name="keyboard-arrow-down"
              size={16}
              color={colors.textMuted}
            />
          </Animated.View>
          <AppText variant="caption1">
            {expanded ? 'Vis mindre' : 'Vis mere'}
          </AppText>
        </Pressable>
      ) : null}

      <SeverityIndicator activeLevel={news.severity} />
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: space.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: space.sm,
  },
  headlineRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.sm,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 999,
  },
  headline: {
    flex: 1,
    fontSize: 11,
    lineHeight: 17,
    letterSpacing: 0.57,
    textTransform: 'uppercase',
  },
  expandButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.xs,
    alignSelf: 'flex-start',
    paddingVertical: space.sm,
  },
});
