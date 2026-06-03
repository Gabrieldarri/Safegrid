import {
  ActivityIndicator,
  Alert,
  View,
  StyleSheet,
  FlatList,
  Dimensions,
  Pressable,
} from 'react-native';
import MapView from 'react-native-maps';
import { useEffect, useRef, useState } from 'react';
import { router } from 'expo-router';
import SwipeableLocationRow from '@/features/map/components/SwipeableLocationRow';
import { colors } from '@/themes/colors';
import { space } from '@/themes/space';
import { radius } from '@/themes/radius';
import AppText from '@/components/AppText';
import MapMarker from '@/features/map/components/MapMarker';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useLocations } from '@/features/map/hooks/useLocations';
import {
  locationColors,
  type LocationIconName,
} from '@/features/map/constants';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');
const OVERLAY_HEIGHT = SCREEN_HEIGHT * 0.4;

const DENMARK_REGION = {
  latitude: 56.0,
  longitude: 10.5,
  latitudeDelta: 5.5,
  longitudeDelta: 5.0,
};

function parseCoordinates(raw: string | null) {
  if (!raw) return null;
  const [lat, lng] = raw.split(',').map(Number);
  if (isNaN(lat) || isNaN(lng)) return null;
  return { latitude: lat, longitude: lng };
}

function centerRegionFromCoordinates(
  coords: { latitude: number; longitude: number }[],
) {
  const lats = coords.map((c) => c.latitude);
  const lngs = coords.map((c) => c.longitude);
  const minLat = Math.min(...lats);
  const maxLat = Math.max(...lats);
  const minLng = Math.min(...lngs);
  const maxLng = Math.max(...lngs);
  return {
    latitude: (minLat + maxLat) / 2,
    longitude: (minLng + maxLng) / 2,
    latitudeDelta: Math.max(maxLat - minLat, 0.05) * 2,
    longitudeDelta: Math.max(maxLng - minLng, 0.05) * 2,
  };
}

export default function MapScreen() {
  const {
    locations,
    isLoading,
    isError,
    error,
    handleDeleteLocation,
    isDeletingLocation,
    deletingLocationId,
  } = useLocations();
  const mapRef = useRef<MapView>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [openRowId, setOpenRowId] = useState<string | null>(null);

  useEffect(() => {
    const coords = locations
      .map((l) => parseCoordinates(l.coordinates))
      .filter((c): c is { latitude: number; longitude: number } => c !== null);

    if (coords.length === 0) return;

    mapRef.current?.animateToRegion(centerRegionFromCoordinates(coords), 800);
  }, [locations]);

  function handleSelect(id: string) {
    setSelectedId((current) => (current === id ? null : id));

    const location = locations.find((l) => l.id === id);
    const coordinate = parseCoordinates(location?.coordinates ?? null);
    if (coordinate) {
      const latitudeDelta = 0.005;
      mapRef.current?.animateToRegion(
        {
          latitude: coordinate.latitude - latitudeDelta * 0.2,
          longitude: coordinate.longitude,
          latitudeDelta,
          longitudeDelta: 0.005,
        },
        500,
      );
    }
  }

  return (
    <View style={styles.container}>
      <MapView
        ref={mapRef}
        style={StyleSheet.absoluteFillObject}
        initialRegion={DENMARK_REGION}
        showsPointsOfInterest={false}
        showsIndoors={false}
        showsBuildings={false}
        showsUserLocation={true}
        showsMyLocationButton={true}
      >
        {locations.map((location) => {
          const coordinate = parseCoordinates(location.coordinates);
          if (!coordinate) return null;
          const colorDef =
            locationColors.find((c) => c.key === location.color) ??
            locationColors[0];
          return (
            <MapMarker
              key={location.id}
              id={location.id}
              coordinate={coordinate}
              iconName={location.icon as LocationIconName}
              iconForeground={colorDef.foreground}
              iconBackground={colorDef.background}
              isSelected={selectedId === location.id}
              onPress={handleSelect}
            />
          );
        })}
      </MapView>

      <View style={styles.overlay}>
        <FlatList
          data={locations}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          ListHeaderComponent={
            <View style={styles.listHeader}>
              <AppText variant="title" style={styles.overlayTitle}>
                Nærliggende punkter
              </AppText>
              <Pressable
                style={styles.addItemButton}
                onPress={() => router.push('/(app)/map/map-create')}
              >
                <AppText variant="secondary">Tilføj placering</AppText>
                <MaterialIcons name="add" size={16} color={colors.textMuted} />
              </Pressable>
            </View>
          }
          ListEmptyComponent={
            isLoading ? (
              <ActivityIndicator
                size="small"
                color={colors.textMuted}
                style={styles.stateIndicator}
              />
            ) : isError ? (
              <AppText variant="secondary" style={styles.stateText}>
                {error?.message ?? 'Kunne ikke hente placeringer'}
              </AppText>
            ) : (
              <AppText variant="secondary" style={styles.stateText}>
                Ingen placeringer endnu
              </AppText>
            )
          }
          renderItem={({ item }) => {
            const colorDef =
              locationColors.find((c) => c.key === item.color) ??
              locationColors[0];
            return (
              <SwipeableLocationRow
                location={item}
                iconForeground={colorDef.foreground}
                iconBackground={colorDef.background}
                isSelected={selectedId === item.id}
                isDeleting={
                  isDeletingLocation && deletingLocationId === item.id
                }
                isOpen={openRowId === item.id}
                onSelect={handleSelect}
                onEdit={(id) =>
                  router.push({
                    pathname: '/(app)/map/map-edit',
                    params: { locationId: id },
                  })
                }
                onDelete={(id) =>
                  Alert.alert(
                    'Slet placering',
                    'Er du sikker på, at du vil slette denne placering? Dette kan ikke fortrydes.',
                    [
                      { text: 'Annuller', style: 'cancel' },
                      {
                        text: 'Slet',
                        style: 'destructive',
                        onPress: () => handleDeleteLocation(id),
                      },
                    ],
                  )
                }
                onRequestOpen={(id) => setOpenRowId(id)}
                onRequestClose={() => setOpenRowId(null)}
              />
            );
          }}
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
    left: '2.5%',
    right: '2.5%',
    height: OVERLAY_HEIGHT,
    backgroundColor: colors.background,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    borderColor: colors.border,
    paddingHorizontal: space.lg,
    paddingTop: space.lg,
    paddingBottom: space.xxl,
  },
  listHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  overlayTitle: {
    marginBottom: space.md,
  },
  listContent: {
    gap: space.sm,
  },
  addItemButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  stateIndicator: {
    marginTop: space.lg,
  },
  stateText: {
    marginTop: space.lg,
    textAlign: 'center',
  },
});
