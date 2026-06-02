import { useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';
import AppText from '@/components/AppText';
import { colors } from '@/themes/colors';
import { space } from '@/themes/space';

export default function AgreementViewScreen() {
  const { title, description, body } = useLocalSearchParams<{
    title: string;
    description: string;
    body: string;
  }>();

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.content}
    >
      <AppText variant="heading">{title}</AppText>
      <AppText variant="secondary">{description}</AppText>
      <View style={styles.divider} />
      <AppText variant="body">{body}</AppText>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: space.xl,
    paddingTop: space.lg,
    paddingBottom: space.xxl,
    gap: space.md,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
  },
});
