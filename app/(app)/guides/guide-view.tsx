import { ScrollView, StyleSheet, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import AppText from '@/components/AppText';
import { colors } from '@/themes/colors';
import { radius } from '@/themes/radius';
import { space } from '@/themes/space';
import { guides } from '@/features/guides/services/guidesData';
import { CATEGORY_CONFIG } from '@/features/guides/constants';

export default function GuideViewScreen() {
  const params = useLocalSearchParams<{ id: string }>();
  const id = Array.isArray(params.id) ? params.id[0] : params.id;
  const guide = guides.find((g) => g.id === id);

  if (!guide) return null;

  const config = CATEGORY_CONFIG[guide.category];

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.content}
    >
      <View style={styles.header}>
        <View style={[styles.icon, { backgroundColor: config.background }]}>
          <MaterialIcons
            name={config.iconName}
            size={28}
            color={config.color}
          />
        </View>
        <View style={styles.headerText}>
          <AppText variant="title2">{guide.title}</AppText>
          <AppText variant="caption1">{guide.description}</AppText>
        </View>
      </View>

      <View style={styles.divider} />

      <AppText variant="body">{guide.body}</AppText>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: space.xl,
    paddingTop: space.xl,
    paddingBottom: space.xxl,
    gap: space.lg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
  },
  icon: {
    width: 52,
    height: 52,
    borderRadius: radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerText: {
    flex: 1,
    gap: space.xxs,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
  },
});
