import { useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet } from 'react-native';
import AppText from '@/components/AppText';
import { space } from '@/themes/space';

export default function AgreementViewScreen() {
  const params = useLocalSearchParams();
  const title = typeof params.title === 'string' ? params.title : '';
  const content = typeof params.content === 'string' ? params.content : '';

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.content}
    >
      <AppText variant="heading">{title}</AppText>
      <AppText variant="body">{content}</AppText>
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
});
