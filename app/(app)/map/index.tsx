import { View, StyleSheet, FlatList, Dimensions } from 'react-native';
import MapView from 'react-native-maps';
import { colors } from '@/themes/colors';
import { space } from '@/themes/space';
import { radius } from '@/themes/radius';
import AppText from '@/components/AppText';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');
const OVERLAY_HEIGHT = SCREEN_HEIGHT * 0.4;

const initialRegion = {
  latitude: 56.1629,
  longitude: 10.2039,
  latitudeDelta: 0.0922,
  longitudeDelta: 0.0421,
};

type Location = {
  id: string;
  title: string;
  subtitle: string;
  distance: string;
};

const mockLocations: Location[] = [
  {
    id: '1',
    title: 'Nødudgang',
    subtitle: 'Bygning A, stueetagen',
    distance: '50 m',
  },
  {
    id: '2',
    title: 'Brandslukker',
    subtitle: 'Ved hovedtrappen',
    distance: '120 m',
  },
  {
    id: '3',
    title: 'Førstehjælp',
    subtitle: 'Kantinen, 1. sal',
    distance: '200 m',
  },
  {
    id: '4',
    title: 'Samlingspunkt',
    subtitle: 'Parkeringspladsen',
    distance: '300 m',
  },
  {
    id: '5',
    title: 'Hjertestarter',
    subtitle: 'Ved receptionen',
    distance: '80 m',
  },
];

export default function MapScreen() {
  return (
    <View style={styles.container}>
      <MapView
        style={StyleSheet.absoluteFillObject}
        initialRegion={initialRegion}
        showsPointsOfInterest={false}
        showsIndoors={false}
        showsBuildings={false}
        showsUserLocation={true}
        showsMyLocationButton={true}
      />

      <View style={styles.overlay}>
        <AppText variant="title" style={styles.overlayTitle}>
          Nærliggende punkter
        </AppText>

        <FlatList
          data={mockLocations}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.listItem}>
              <View style={styles.listItemBody}>
                <AppText variant="body">{item.title}</AppText>
                <AppText variant="secondary">{item.subtitle}</AppText>
              </View>
              <AppText variant="secondary">{item.distance}</AppText>
            </View>
          )}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  overlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: OVERLAY_HEIGHT,
    backgroundColor: colors.background,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,

    borderColor: colors.border,
    paddingHorizontal: space.lg,
    paddingTop: space.lg,
    paddingBottom: space.xxl,
  },

  overlayTitle: {
    marginBottom: space.md,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: space.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  listItemBody: {
    gap: space.xxs,
  },
});
