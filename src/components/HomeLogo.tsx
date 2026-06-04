import { View, Image, StyleSheet } from 'react-native';

import AppText from '@/components/AppText';
import { space } from '@/themes/space';

export default function HomeLogo() {
  return (
    <View style={styles.container}>
      <Image
        source={require('../../assets/safegrid-icon.png')}
        style={styles.logo}
      />
      <View style={styles.textContainer}>
        <AppText variant="headline">SafeGrid</AppText>
        <AppText variant="callout">Lokalområdets Navn</AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.sm,
  },
  logo: {
    width: 42,
    height: 42,
  },
  textContainer: {
    flexDirection: 'column',
    width: 'auto',
  },
});
