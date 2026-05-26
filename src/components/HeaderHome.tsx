import { View, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import HeaderRight from './HeaderRight';
import HomeLogo from './HomeLogo';
import { space } from '@/themes/space';

export default function HeaderHome() {
  return (
    <SafeAreaView edges={['top']} style={styles.safe}>
      <View style={styles.container}>
        <HomeLogo />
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
    backgroundColor: 'transparent',
  },
});
