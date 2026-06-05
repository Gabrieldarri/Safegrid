import AppText from '@/components/AppText';
import Card from '@/components/Card';
import IconBox from '@/components/IconBox';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Pressable, View, StyleSheet } from 'react-native';
import { type LocationIconName } from '../constants';

export default function MapListItem({
  id,
  title,
  subtitle,
  iconName,
  iconForeground,
  iconBackground,
  isSelected,
  onPress,
}: {
  id: string;
  title: string;
  subtitle: string;
  iconName: LocationIconName;
  iconForeground: string;
  iconBackground: string;
  isSelected: boolean;
  onPress: (id: string) => void;
}) {
  return (
    <Pressable onPress={() => onPress(id)}>
      <Card
        style={[
          styles.container,
          isSelected && { borderColor: iconForeground, borderWidth: 1.5 },
        ]}
      >
        <IconBox
          backgroundColor={iconBackground}
          iconColor={iconForeground}
          icon={
            <MaterialIcons name={iconName} size={24} color={iconForeground} />
          }
        />
        <View style={styles.content}>
          <AppText variant="headline">{title}</AppText>
          <AppText variant="caption1">{subtitle}</AppText>
        </View>
      </Card>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  content: {
    flex: 1,
    marginLeft: 12,
  },
});
