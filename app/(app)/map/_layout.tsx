import { Stack } from 'expo-router';
import { colors } from '@/themes/colors';
import HeaderGeneral from '@/components/HeaderGeneral';

export default function AppLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: true,
        headerStyle: {
          backgroundColor: colors.background,
        },
        headerShadowVisible: false,
        headerTintColor: colors.text,
        headerTitleAlign: 'left',
        contentStyle: {
          backgroundColor: colors.background,
        },
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          header: () => <HeaderGeneral Title="Kort" transparent />,
        }}
      />
      <Stack.Screen
        name="map-create"
        options={{
          presentation: 'formSheet',
          headerShown: false,
          sheetAllowedDetents: [0.75],
          sheetInitialDetentIndex: 0,
          sheetGrabberVisible: true,
        }}
      />
      <Stack.Screen
        name="map-edit"
        options={{
          presentation: 'formSheet',
          headerShown: false,
          sheetAllowedDetents: [0.75],
          sheetInitialDetentIndex: 0,
          sheetGrabberVisible: true,
        }}
      />
    </Stack>
  );
}
