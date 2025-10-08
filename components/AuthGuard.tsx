import { Colors } from '@/constants/colors';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useAppSelector } from '@/store';
import { CommonFunction } from '@/utils/CommonFunction';
import { router, usePathname } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading } = useAppSelector((state) => state.auth);
  const [isInitialized, setIsInitialized] = useState(false);
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  const pathname = usePathname();

  useEffect(() => {
    // Give some time for the app to initialize and check auth state
    const timer = setTimeout(() => {
      setIsInitialized(true);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isInitialized || isLoading) return;

    if (!isAuthenticated) {
      // User is not authenticated, redirect to login (preserve where they came from)
      CommonFunction.printLogs('User not authenticated, redirecting to login');
      try {
        router.replace({ pathname: '/authentication/login', params: { redirect: pathname ?? '' } });
      } catch (error) {
        CommonFunction.printError('Error redirecting to login', error);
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

  // Only render children if user is authenticated
  if (isAuthenticated) {
    return <>{children}</>;
  }

  // Return null while redirecting
  return null;
}
