import { Colors } from '@/constants/colors';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useAppSelector } from '@/store';
import { Redirect } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';

export default function HomeScreen() {
  const { isAuthenticated, isLoading } = useAppSelector((state) => state.auth);
  const [isInitialized, setIsInitialized] = useState(false);
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  useEffect(() => {
    // Give some time for auth initialization
    const timer = setTimeout(() => {
      setIsInitialized(true);
    }, 1500); // Slightly longer to allow auth initialization

    return () => clearTimeout(timer);
  }, []);

  // Show loading screen while initializing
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

  // Route based on authentication state
  if (isAuthenticated) {
    return <Redirect href="/main" />;
  } else {
    return <Redirect href="/authentication/welcome" />;
  }
}
