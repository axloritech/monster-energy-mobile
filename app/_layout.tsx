import React, { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { BarlowCondensed_700Bold } from '@expo-google-fonts/barlow-condensed';
import {
  SpaceGrotesk_400Regular,
  SpaceGrotesk_500Medium,
  SpaceGrotesk_700Bold,
} from '@expo-google-fonts/space-grotesk';
import { CartProvider } from '../src/state/CartProvider';
import { AppErrorBoundary } from '../src/components/ErrorBoundary';
import { Loading } from '../src/components/ui';
import { c } from '../src/theme';
void SplashScreen.preventAutoHideAsync().catch(() => {});
export default function RootLayout() {
  const [loaded, error] = useFonts({
    BarlowCondensed_700Bold,
    SpaceGrotesk_400Regular,
    SpaceGrotesk_500Medium,
    SpaceGrotesk_700Bold,
  });
  useEffect(() => {
    if (loaded || error) void SplashScreen.hideAsync();
  }, [loaded, error]);
  if (!loaded && !error) return <Loading label="Loading Monster Energy…" />;
  return (
    <SafeAreaProvider>
      <AppErrorBoundary>
        <CartProvider>
          <StatusBar style="light" />
          <Stack
            screenOptions={{
              headerShown: false,
              contentStyle: { backgroundColor: c.bg },
              animation: 'slide_from_right',
            }}
          >
            <Stack.Screen name="(tabs)" />
            <Stack.Screen name="product/[id]" />
            <Stack.Screen
              name="checkout"
              options={{ presentation: 'modal', gestureEnabled: true }}
            />
            <Stack.Screen
              name="confirmation"
              options={{ gestureEnabled: false, animation: 'fade' }}
            />
          </Stack>
        </CartProvider>
      </AppErrorBoundary>
    </SafeAreaProvider>
  );
}
