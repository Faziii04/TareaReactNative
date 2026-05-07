import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="register-mascota"
          options={{ title: 'Registro de Mascota', headerShown: true }}
        />
        <Stack.Screen
          name="register-doctor"
          options={{ title: 'Registro de Doctor', headerShown: true }}
        />
        <Stack.Screen
          name="doctor-login"
          options={{ title: 'Iniciar Sesión', headerShown: true }}
        />
        <Stack.Screen
          name="manage-doctors"
          options={{ title: 'Gestión de Doctores', headerShown: true }}
        />
        <Stack.Screen
          name="mascota-detail"
          options={{ title: 'Historial Clínico', headerShown: true }}
        />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
