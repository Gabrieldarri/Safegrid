import { View, StyleSheet, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { BlurView } from 'expo-blur';
import HeaderRight from './HeaderRight';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { colors } from '@/themes/colors';
import { space } from '@/themes/space';
import AppText from './AppText';

export default function HeaderGeneral({
  Title,
  transparent,
}: {
  Title: string;
  transparent?: boolean;
}) {
  const inner = (
    <View style={styles.container}>
      <View style={styles.backTitle}>
        <Pressable onPress={() => router.back()} accessibilityLabel="Back">
          <MaterialIcons name="arrow-back" size={18} color={colors.text} />
        </Pressable>
        <AppText variant="title">{Title}</AppText>
      </View>
      <HeaderRight />
    </View>
  );

  if (transparent) {
    return (
      <SafeAreaView edges={['top']} style={styles.safeTransparent}>
        <BlurView intensity={30} tint="dark" style={StyleSheet.absoluteFill} />
        {inner}
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView edges={['top']} style={styles.safe}>
      {inner}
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
  safeTransparent: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
    overflow: 'hidden',
  },
  backTitle: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
});
