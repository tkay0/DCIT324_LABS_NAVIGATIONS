import { Stack } from 'expo-router';
import React from 'react';

export default function HomeStackLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: '#0f172a',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          title: 'Campus Feed',
        }}
      />
      <Stack.Screen
        name="eventDetails"
        options={{
          title: 'Event Details',
        }}
      />
    </Stack>
  );
}
