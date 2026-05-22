import { View, StyleSheet, Pressable } from 'react-native';
import AppText from './AppText';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { colors } from '@/themes/colors';
import { space } from '@/themes/space';
import Card from './Card';
import Badge from './Badge';

type PostItemProps = {
  badge: string;
  timestamp: string;
  content: string;
  userFullName: string;
  compact?: boolean;
};

export default function PostItem({
  badge,
  timestamp,
  content,
  userFullName,
  compact = false,
}: PostItemProps) {
  return (
    <Card style={compact ? styles.compactCard : undefined}>
      <View style={styles.header}>
        <Badge
          label={badge}
          backgroundColor={colors.orange.background}
          textColor={colors.orange.foreground}
        />
        <AppText variant="secondary">{timestamp}</AppText>
      </View>
      <AppText variant="heading" numberOfLines={1}>
        {userFullName}
      </AppText>
      <View style={styles.content}>
        <AppText variant="body" numberOfLines={compact ? 3 : 999}>
          {content}
        </AppText>
      </View>
      <View style={styles.footer}>
        <Pressable
          style={{ flexDirection: 'row', alignItems: 'center', gap: space.xs }}
        >
          <MaterialIcons
            name="chevron-right"
            style={{ transform: [{ rotate: '90deg' }] }}
            size={16}
            color={colors.textMuted}
          />
          <AppText variant="secondary">Læs mere</AppText>
        </Pressable>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  compactCard: {
    padding: space.md,
    borderRadius: space.xl,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: space.sm,
  },
  content: {
    marginVertical: space.sm,
  },
  footer: {
    flexDirection: 'row',
  },
});
