import { ActivityIndicator, ScrollView, StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import EmergencyNumbersSection from '@/features/national-info/components/EmergencyNumbersSection';
import LatestNewsSection from '@/features/national-info/components/LatestNewsSection';
import RadioFrequenciesSection from '@/features/national-info/components/RadioFrequenciesSection';
import { useNationalInfo } from '@/features/national-info/hooks/useNationalInfo';
import { colors } from '@/themes/colors';
import { space } from '@/themes/space';

export default function NationalInfoScreen() {
  const {
    latestNews,
    emergencyNumbers,
    radioFrequencies,
    selectPrimaryRadioFrequency,
    isLoading,
  } = useNationalInfo();

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      {isLoading || !latestNews ? (
        <View style={styles.loading}>
          <ActivityIndicator size="large" color={colors.textMuted} />
        </View>
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <LatestNewsSection news={latestNews} />
          <EmergencyNumbersSection numbers={emergencyNumbers} />
          <RadioFrequenciesSection
            frequencies={radioFrequencies}
            onSelectPrimary={selectPrimaryRadioFrequency}
          />
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: space.lg,
    gap: space.xl,
    paddingBottom: space.xxl,
  },
  loading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
