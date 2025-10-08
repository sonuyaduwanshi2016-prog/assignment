import { Stack } from 'expo-router';
import React from 'react';

import { AuthGuard } from '@/components/AuthGuard';

export default function DashboardLayout() {
  return (
    <AuthGuard>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="profile" />
        <Stack.Screen name="settings" />
      </Stack>
    </AuthGuard>
  );
}

