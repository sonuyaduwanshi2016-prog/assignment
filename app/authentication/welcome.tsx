import { Colors } from '@/constants/colors';
import { StringConstants } from '@/constants/StringConstants';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useAppDispatch, useAppSelector } from '@/store';
import { enterGuestMode } from '@/store/slices/authSlice';
import { CommonFunction } from '@/utils/CommonFunction';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
    Dimensions,
    SafeAreaView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

const { width, height } = Dimensions.get('window');

export default function WelcomeScreen() {
  const [isNavigationReady, setIsNavigationReady] = useState(false);
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  const dispatch = useAppDispatch();
  const { isAuthenticated, isGuest } = useAppSelector((state) => state.auth);

  useEffect(() => {
    // Set navigation as ready after a short delay
    const readyTimer = setTimeout(() => {
      setIsNavigationReady(true);
    }, 500);

    return () => clearTimeout(readyTimer);
  }, []);

  useEffect(() => {
    if (!isNavigationReady) return;

    const timer = setTimeout(() => {
      if (isAuthenticated) {
        try {
          router.replace('/dashboard');
        } catch (error) {
          CommonFunction.printError('Navigation error in welcome screen', error);
        }
      } else if (isGuest && !isAuthenticated) {
        try {
          router.replace('/main');
        } catch (error) {
          CommonFunction.printError('Navigation error to guest mode', error);
        }
      }
    }, 100);

    return () => clearTimeout(timer);
  }, [isAuthenticated, isGuest, isNavigationReady]);

  const handleLogin = () => {
    router.push('/authentication/login');
  };

  const handleRegister = () => {
    router.push('/authentication/register');
  };

  const handleGuestMode = () => {
    CommonFunction.printLogs('User chose to continue as guest');
    dispatch(enterGuestMode());
    router.replace('/main');
  };

  // Show loading screen while navigation is not ready
  if (!isNavigationReady) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={styles.loadingContainer}>
          <Text style={[styles.loadingText, { color: colors.textSecondary }]}>
            {StringConstants.LOADING}
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <LinearGradient
        colors={[colors.primary, colors.secondary]}
        style={styles.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.content}>
          <View style={styles.header}>
            <Text style={styles.title}>{StringConstants.WELCOME}</Text>
            <Text style={styles.subtitle}>
              Discover amazing products and shop with confidence
            </Text>
          </View>

          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={[styles.button, styles.primaryButton]}
              onPress={handleLogin}
              activeOpacity={0.8}
            >
              <Text style={styles.primaryButtonText}>{StringConstants.SIGN_IN}</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.button, styles.secondaryButton]}
              onPress={handleRegister}
              activeOpacity={0.8}
            >
              <Text style={[styles.secondaryButtonText, { color: colors.primary }]}>
                {StringConstants.SIGN_UP}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.button, styles.guestButton]}
              onPress={handleGuestMode}
              activeOpacity={0.8}
            >
              <Text style={[styles.guestButtonText, { color: colors.textSecondary }]}>
                {StringConstants.CONTINUE_AS_GUEST}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  header: {
    alignItems: 'center',
    marginBottom: 80,
  },
  title: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 16,
  },
  subtitle: {
    fontSize: 18,
    color: '#FFFFFF',
    textAlign: 'center',
    opacity: 0.9,
    lineHeight: 24,
  },
  buttonContainer: {
    width: '100%',
    gap: 16,
  },
  button: {
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 56,
  },
  primaryButton: {
    backgroundColor: '#FFFFFF',
  },
  secondaryButton: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  guestButton: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  primaryButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#007AFF',
  },
  secondaryButtonText: {
    fontSize: 18,
    fontWeight: '600',
  },
  guestButtonText: {
    fontSize: 16,
    fontWeight: '500',
    opacity: 0.8,
  },
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingText: {
    fontSize: 16,
  },
});
