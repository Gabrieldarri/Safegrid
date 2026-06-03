import { ActivityIndicator, ScrollView, StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import EmergencyNumbersSection from '@/features/national-info/components/EmergencyNumbersSection';
import LatestNewsSection from '@/features/national-info/components/LatestNewsSection';
import NationalInfoStateCard from '@/features/national-info/components/NationalInfoStateCard';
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
    error,
    reload,
  } = useNationalInfo();

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      {isLoading ? (
        <View style={styles.centered}>
          <ActivityIndicator size="large" color={colors.textMuted} />
        </View>
      ) : error ? (
        <View style={styles.centered}>
          <NationalInfoStateCard
            style={styles.stateCard}
            title="Kunne ikke hente data"
            message={error.message}
            onRetry={reload}
          />
        </View>
      ) : !latestNews ? (
        <View style={styles.centered}>
          <NationalInfoStateCard
            style={styles.stateCard}
            title="Ingen data"
            message="Der er ingen landsinfo at vise lige nu."
            onRetry={reload}
          />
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
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stateCard: {
    width: '100%',
    maxWidth: 320,
    marginHorizontal: space.lg,
  },
});
