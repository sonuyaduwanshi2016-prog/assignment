import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import Toast from 'react-native-toast-message';
import { Provider, useDispatch } from 'react-redux';

import { useColorScheme } from '@/hooks/use-color-scheme';
import { AuthInitializationService } from '@/services/authInitialization';
import { AppDispatch, store } from '@/store';
import { useEffect } from 'react';

export const unstable_settings = {
  initialRouteName: 'index',
};

function AppContent() {
  const colorScheme = useColorScheme();
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    // Initialize authentication state on app startup
    AuthInitializationService.initializeAuth(dispatch);
  }, [dispatch]);

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack>
        {/* Guest Router - Accessible without authentication */}
        <Stack.Screen name="authentication" options={{ headerShown: false }} />
        
        {/* Auth Router - Accessible only after authentication */}
        <Stack.Screen name="dashboard" options={{ headerShown: false }} />
        <Stack.Screen name="main" options={{ headerShown: false }} />
        <Stack.Screen name="product/[id]" options={{ headerShown: false }} />
        <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
      </Stack>
      <StatusBar style="auto" />
      <Toast />
    </ThemeProvider>
  );
}

export default function RootLayout() {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
}
