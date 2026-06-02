import { Stack } from 'expo-router';
import HeaderHome from '@/components/HeaderHome';
import { colors } from '@/themes/colors';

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
          header: () => <HeaderHome />,
        }}
      />
      <Stack.Screen
        name="community"
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="map"
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="national-info"
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="posts"
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="post-single"
        options={{
          presentation: 'formSheet',
          headerShown: false,
          sheetAllowedDetents: [0.75],
          sheetInitialDetentIndex: 0,
          sheetGrabberVisible: true,
        }}
      />
      <Stack.Screen
        name="guides"
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="profile"
        options={{
          headerShown: false,
        }}
      />
    </Stack>
  );
}
