import { GuestGuard } from '@/components/GuestGuard';
import { Stack } from 'expo-router';

export default function AuthLayout() {
  return (
    <GuestGuard>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="welcome" />
        <Stack.Screen name="login" />
        <Stack.Screen name="register" />
      </Stack>
    </GuestGuard>
  );
}
