import { Stack } from 'expo-router';
import { colors } from '@/themes/colors';
import HeaderHome from '@/components/HeaderHome';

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
        name="beredskab"
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="kort"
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
        name="opslag"
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="guides"
        options={{
          headerShown: false,
        }}
      />
    </Stack>
  );
}
