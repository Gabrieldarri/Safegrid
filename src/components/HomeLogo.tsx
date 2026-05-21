import { View, Image, StyleSheet } from 'react-native';

import AppText from '@/components/AppText';
import { text } from '@/themes/text';

export default function HomeLogo() {
  return (
    <View style={styles.container}>
      <Image
        source={require('../../assets/safegrid-icon.png')}
        style={styles.logo}
      />
      <View style={styles.textContainer}>
        <AppText variant="title">SafeGrid</AppText>
        <AppText variant="secondary" style={{ textTransform: 'uppercase' }}>
          Beredskab
        </AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  logo: {
    width: 34,
    height: 34,
  },
  textContainer: {
    flexDirection: 'column',
    width: '50%',
  },
});
