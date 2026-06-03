import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import AppText from '@/components/AppText';
import Card from '@/components/Card';
import { colors } from '@/themes/colors';
import { space } from '@/themes/space';
import type { LatestNews } from '../types/latestNews';
import SeverityIndicator from './SeverityIndicator';

type LatestNewsCardProps = {
  news: LatestNews;
};

export default function LatestNewsCard({ news }: LatestNewsCardProps) {
  const [expanded, setExpanded] = useState(false);
  const accentColor = colors.severity[news.severity];
  const hasDetails = !!news.details?.trim();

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
            variant="body"
            style={[styles.headline, { color: accentColor }]}
          >
            {news.headline.toUpperCase()}
          </AppText>
        </View>
        <AppText variant="secondary">{news.timestamp}</AppText>
      </View>

      <AppText variant="body" numberOfLines={expanded || !hasDetails ? undefined : 2}>
        {news.summary}
      </AppText>

      {expanded && hasDetails ? (
        <AppText variant="body">{news.details}</AppText>
      ) : null}

      {hasDetails ? (
        <Pressable
          onPress={() => setExpanded((value) => !value)}
          style={styles.expandButton}
          accessibilityRole="button"
          accessibilityLabel={expanded ? 'Vis mindre' : 'Vis mere'}
        >
          <MaterialIcons
            name={expanded ? 'keyboard-arrow-up' : 'keyboard-arrow-down'}
            size={16}
            color={colors.textMuted}
          />
          <AppText variant="secondary">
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
    fontWeight: '600',
    letterSpacing: 0.57,
    textTransform: 'uppercase',
  },
  expandButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.xs,
    alignSelf: 'flex-start',
  },
});
