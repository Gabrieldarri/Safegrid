import { StyleSheet, View } from 'react-native';
import AppText from '@/components/AppText';
import { colors } from '@/themes/colors';
import { space } from '@/themes/space';
import {
  SEVERITY_LABELS,
  SEVERITY_LEVELS,
  type SeverityLevel,
} from '../types/severityLevel';

type SeverityIndicatorProps = {
  activeLevel: SeverityLevel;
};

const SEVERITY_BAR_COLORS: Record<SeverityLevel, string> = {
  normal: colors.severity.normal,
  forhojet: colors.severity.forhojet,
  alvorlig: colors.severity.alvorlig,
  kritisk: colors.severity.kritisk,
};

const INACTIVE_BAR_HEIGHT = 3;
const ACTIVE_BAR_HEIGHT = 5;

export default function SeverityIndicator({
  activeLevel,
}: SeverityIndicatorProps) {
  return (
    <View style={styles.container}>
      {SEVERITY_LEVELS.map((level) => {
        const isActive = level === activeLevel;
        const barColor = SEVERITY_BAR_COLORS[level];

        return (
          <View key={level} style={styles.segment}>
            <View
              style={[
                styles.bar,
                {
                  height: isActive ? ACTIVE_BAR_HEIGHT : INACTIVE_BAR_HEIGHT,
                  backgroundColor: barColor,
                },
              ]}
            />
            <AppText
              variant="secondary"
              style={[
                styles.label,
                isActive
                  ? { color: barColor, fontWeight: '600' }
                  : styles.labelInactive,
              ]}
            >
              {SEVERITY_LABELS[level]}
            </AppText>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: space.sm,
  },
  segment: {
    flex: 1,
    gap: space.xs,
  },
  bar: {
    width: '100%',
    borderRadius: 999,
  },
  label: {
    fontSize: 10,
    lineHeight: 12,
    letterSpacing: 0.4,
    textAlign: 'center',
    textTransform: 'uppercase',
  },
  labelInactive: {
    color: colors.textMuted,
  },
});
