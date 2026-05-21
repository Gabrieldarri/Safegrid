import { View, Image, Text, StyleSheet } from 'react-native';
import { colors } from '@/themes/colors';
import { text } from '@/themes/text';

export default function HomeLogo() {
  return (
    <View style={styles.container}>
      <Image
        source={require('../../assets/safegrid-icon.png')}
        style={styles.logo}
      />
      <View style={styles.textContainer}>
        <Text style={styles.title}>SafeGrid</Text>
        <Text style={styles.subtitle}>Beredskab</Text>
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
  },
  title: {
    fontFamily: text.family.semiBold,
    fontSize: text.size.md,
    lineHeight: text.lineHeight.md,
    color: colors.text,
  },
  subtitle: {
    fontFamily: text.family.medium,
    fontSize: text.size.xs,
    lineHeight: text.lineHeight.xs,
    color: colors.textMuted,
  },
});
