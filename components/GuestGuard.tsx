import { Colors } from '@/constants/colors';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useAppSelector } from '@/store';
import { CommonFunction } from '@/utils/CommonFunction';
import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';

export function GuestGuard({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isGuest, isLoading } = useAppSelector((state) => state.auth);
  const [isInitialized, setIsInitialized] = useState(false);
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  useEffect(() => {
    // Give some time for the app to initialize and check auth state
    const timer = setTimeout(() => {
      setIsInitialized(true);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isInitialized || isLoading) return;

    if (isAuthenticated) {
      // User is authenticated, redirect to dashboard
      CommonFunction.printLogs('User is authenticated, redirecting to dashboard');
      try {
        router.replace('/dashboard');
      } catch (error) {
        CommonFunction.printError('Error redirecting to dashboard', error);
      }
    }
  }, [isAuthenticated, isInitialized, isLoading]);

  // Show loading screen while checking authentication
  if (!isInitialized || isLoading) {
    return (
      <View style={{ 
        flex: 1, 
        justifyContent: 'center', 
        alignItems: 'center', 
        backgroundColor: colors.background 
      }}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={{ 
          marginTop: 16, 
          color: colors.textSecondary,
          fontSize: 16 
        }}>
          Loading...
        </Text>
      </View>
    );
  }

  // Only render children if user is NOT authenticated (guest mode)
  if (!isAuthenticated) {
    return <>{children}</>;
  }

  // Return null while redirecting
  return null;
}
