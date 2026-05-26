import { View, StyleSheet, Pressable, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import HeaderRight from './HeaderRight';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { colors } from '@/themes/colors';
import { space } from '@/themes/space';
import AppText from './AppText';

export default function HeaderGeneral({ Title }: { Title: string }) {
  return (
    <SafeAreaView edges={['top']} style={styles.safe}>
      <View style={styles.container}>
        <View style={styles.backTitle}>
          <Pressable onPress={() => router.back()} accessibilityLabel="Back">
            <MaterialIcons name="arrow-back" size={18} color={colors.text} />
          </Pressable>
          <AppText variant="title">{Title}</AppText>
        </View>
        <HeaderRight />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: space.sm,
    width: '100%',
    paddingHorizontal: space.lg,
  },
  safe: {
    backgroundColor: colors.background,
  },
  backTitle: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
});
