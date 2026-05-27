import { View, StyleProp, StyleSheet, Pressable, ViewStyle } from 'react-native';
import AppText from '@/components/AppText';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { colors } from '@/themes/colors';
import { space } from '@/themes/space';
import Card from '@/components/Card';
import Badge from '@/components/Badge';

type PostItemProps = {
  badge: string;
  timestamp: string;
  content: string;
  userFullName: string;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
};

export default function PostItem({
  badge,
  timestamp,
  content,
  userFullName,
  onPress,
  style,
}: PostItemProps) {
  return (
    <Pressable onPress={onPress} style={styles.container}>
      <Card style={style}>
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
          <AppText variant="body">{content}</AppText>
        </View>
        <View style={styles.footer}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: space.xs,
            }}
          >
            <MaterialIcons
              name="chevron-right"
              style={{ transform: [{ rotate: '90deg' }] }}
              size={16}
              color={colors.textMuted}
            />
            <AppText variant="secondary">Læs mere</AppText>
          </View>
        </View>
      </Card>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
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
