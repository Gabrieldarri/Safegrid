import { View, StyleSheet } from 'react-native';
import { Marker } from 'react-native-maps';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { type LocationIconName } from '../constants';

type Props = {
  id: string;
  coordinate: { latitude: number; longitude: number };
  iconName: LocationIconName;
  iconForeground: string;
  iconBackground: string;
  isSelected: boolean;
  onPress: (id: string) => void;
};

export default function MapMarker({
  id,
  coordinate,
  iconName,
  iconForeground,
  iconBackground,
  isSelected,
  onPress,
}: Props) {
  return (
    <Marker
      coordinate={coordinate}
      tracksViewChanges={false}
      onPress={() => onPress(id)}
    >
      <View style={styles.wrapper}>
        <View
          style={[
            styles.bubble,
            {
              backgroundColor: iconBackground,
              borderColor: iconForeground,
              borderWidth: isSelected ? 2.5 : 1.5,
              transform: [{ scale: isSelected ? 1.2 : 1 }],
            },
          ]}
        >
          <MaterialIcons name={iconName} size={20} color={iconForeground} />
        </View>
        <View style={[styles.pin, { backgroundColor: iconForeground }]} />
      </View>
    </Marker>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
  },
  bubble: {
    width: 38,
    height: 38,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pin: {
    width: 3,
    height: 8,
    borderRadius: 2,
  },
});
