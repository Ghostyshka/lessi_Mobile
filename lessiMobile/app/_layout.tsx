import React, { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { AppThemeProvider } from '@/src/theme/ThemeProvider';
import { palette } from '@/src/theme/palette';
import * as SystemUI from 'expo-system-ui';
import { useFonts } from 'expo-font';
import { Text as RNText } from 'react-native';
import InterRegular from '../assets/fonts/Inter_18pt-Regular.ttf';
import InterMedium from '../assets/fonts/Inter_18pt-Medium.ttf';
import InterBold from '../assets/fonts/Inter_18pt-Bold.ttf';
import InterLight from '../assets/fonts/Inter_18pt-Light.ttf';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

// Configure initial route for deep linking
export const unstable_settings = {
  // Ensure that reloading on `/modal` keeps a back button present
  initialRouteName: 'screens/LoginScreen',
};

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    'Inter-Regular': InterRegular,
    'Inter-Medium': InterMedium,
    'Inter-Bold': InterBold,
    'Inter-Light': InterLight,
  });
  useEffect(() => {
    SystemUI.setBackgroundColorAsync(palette.primaryBackground).catch(() => {});
  }, []);
  useEffect(() => {
    if (fontsLoaded) {
      const T: any = RNText;
      T.defaultProps = T.defaultProps || {};
      const existing = T.defaultProps.style;
      T.defaultProps.style = [{ fontFamily: 'Inter-Regular' }, existing];
    }
  }, [fontsLoaded]);
  if (!fontsLoaded) return null;
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <AppThemeProvider>
        <StatusBar style="light" backgroundColor={palette.primaryBackground} />
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: palette.primaryBackground },
          }}
        />
      </AppThemeProvider>
    </GestureHandlerRootView>
  );
}
