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
          header: () => <HeaderGeneral Title="Lokalt Beredskab" />,
        }}
      />
      <Stack.Screen
        name="contact-add"
        options={{
          presentation: 'formSheet',
          headerShown: false,
          sheetAllowedDetents: [0.9],
          sheetInitialDetentIndex: 0,
          sheetGrabberVisible: true,
          contentStyle: { backgroundColor: colors.background },
        }}
      />
      <Stack.Screen
        name="contact-edit"
        options={{
          presentation: 'formSheet',
          headerShown: false,
          sheetAllowedDetents: [0.9],
          sheetInitialDetentIndex: 0,
          sheetGrabberVisible: true,
          contentStyle: { backgroundColor: colors.background },
        }}
      />
      <Stack.Screen
        name="agreement-add"
        options={{
          presentation: 'formSheet',
          headerShown: false,
          sheetAllowedDetents: [0.75],
          sheetInitialDetentIndex: 0,
          sheetGrabberVisible: true,
          contentStyle: { backgroundColor: colors.background },
        }}
      />
      <Stack.Screen
        name="agreement-edit"
        options={{
          presentation: 'formSheet',
          headerShown: false,
          sheetAllowedDetents: [0.75],
          sheetInitialDetentIndex: 0,
          sheetGrabberVisible: true,
          contentStyle: { backgroundColor: colors.background },
        }}
      />
      <Stack.Screen
        name="agreement-view"
        options={{
          presentation: 'formSheet',
          headerShown: false,
          sheetAllowedDetents: [0.75],
          sheetInitialDetentIndex: 0,
          sheetGrabberVisible: true,
          contentStyle: { backgroundColor: colors.background },
        }}
      />
    </Stack>
  );
}
