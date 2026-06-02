import { Stack } from 'expo-router';
import HeaderGeneral from '@/components/HeaderGeneral';
import { colors } from '@/themes/colors';

export default function ProfileLayout() {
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
          header: () => <HeaderGeneral Title="Profil" />,
        }}
      />
    </Stack>
  );
}
