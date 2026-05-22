import { Pressable, StyleSheet, View } from 'react-native';
import { router } from 'expo-router';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

import AppText from './AppText';
import Card from './Card';
import IconBox from './IconBox';
import { space } from '@/themes/space';

export type NavCardItem = {
  title: string;
  subtitle: string;
  route: '/beredskab' | '/opslag' | '/kort' | '/national-info' | '/guides';
  icon: keyof typeof MaterialIcons.glyphMap;
  backgroundColor: string;
  foregroundColor: string;
};

type NavCardProps = {
  item: NavCardItem;
};

export default function NavCard({ item }: NavCardProps) {
  return (
    <Card style={styles.card}>
      <Pressable onPress={() => router.push(item.route)} style={styles.navBox}>
        <IconBox
          backgroundColor={item.backgroundColor}
          iconColor={item.foregroundColor}
          icon={
            <MaterialIcons
              name={item.icon}
              size={24}
              color={item.foregroundColor}
            />
          }
        />
        <View style={styles.navText}>
          <AppText variant="heading2">{item.title}</AppText>
          <AppText variant="secondary">{item.subtitle}</AppText>
        </View>
      </Pressable>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
  },
  navBox: {
    minHeight: 90,
    gap: space.md,
  },
  navText: {
    flex: 1,
  },
});
