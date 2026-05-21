import { View, StyleSheet, Pressable, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import HeaderRight from './headerRight';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { colors } from '@/themes/colors';
import { space } from '@/themes/space';

export default function HeaderGeneral({ Title }: { Title: string }) {
  return (
    <SafeAreaView edges={['top']} style={styles.safe}>
      <View style={styles.container}>
        <View style={styles.backTitle}>
          <Pressable onPress={() => router.back()} accessibilityLabel="Back">
            <MaterialIcons name="arrow-back" size={18} color={colors.text} />
          </Pressable>
          <Text style={styles.title}>{Title}</Text>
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
    paddingVertical: 12,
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
  title: {
    fontSize: 16,
    color: colors.text,
    marginLeft: 8,
  },
});
