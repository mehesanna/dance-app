import { Stack } from 'expo-router';

import { AuthProvider } from '../context/AuthContext';
import { BookingProvider } from '../context/BookingContext';
import { DanceClassProvider } from '../context/DanceClassContext';

export default function RootLayout() {
  return (
    <AuthProvider>
      <DanceClassProvider>
        <BookingProvider>
          <Stack screenOptions={{ headerShown: false }} />
        </BookingProvider>
      </DanceClassProvider>
    </AuthProvider>
  );
}