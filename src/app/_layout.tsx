// app/_layout.tsx
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function RootLayout() {
  return (
    <>
      {/* Stack is the basic navigation container for Expo Router */}
      <Stack
        screenOptions={{
          headerShown: false, // We'll design our own header later
        }}
      />
      <StatusBar style="light" />
    </>
  );
}
