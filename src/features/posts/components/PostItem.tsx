import {
  View,
  StyleProp,
  StyleSheet,
  Pressable,
  ViewStyle,
} from 'react-native';
import AppText from '@/components/AppText';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { colors } from '@/themes/colors';
import { space } from '@/themes/space';
import Card from '@/components/Card';
import Badge from '@/components/Badge';
import { LinearGradient } from 'expo-linear-gradient';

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
          <AppText variant="caption1">{timestamp}</AppText>
        </View>
        <AppText variant="headline" numberOfLines={1}>
          {userFullName}
        </AppText>
        <View style={styles.content}>
          <AppText variant="subhead">
            {content.length > 100
              ? content.slice(0, 100).replace(/\s\S*$/, '') + '...'
              : content}
          </AppText>
        </View>
        <View style={styles.footer}>
          <LinearGradient
            colors={['#18181B00', colors.foreground]}
            style={styles.gradient}
            locations={[0, 1]}
            start={{ x: 0, y: 0 }}
            end={{ x: 0, y: 0.5 }}
          />
          <MaterialIcons
            name="chevron-right"
            style={styles.footerIcon}
            size={16}
            color={colors.textMuted}
          />
          <AppText variant="caption1">Læs mere</AppText>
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
    minHeight: 40,
  },
  footer: {
    marginTop: 'auto',
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.xs,
  },
  footerIcon: {
    transform: [{ rotate: '90deg' }],
  },
  gradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 50,
  },
});
