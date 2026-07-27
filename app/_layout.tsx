import { Stack } from 'expo-router';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { ProfileProvider } from './context/ProfileContext';
import '../global.css';

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ProfileProvider>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="index" options={{ title: 'Welcome' }} />
          <Stack.Screen name="(main)" options={{ headerShown: false }} />
          <Stack.Screen 
            name="editProfile" 
            options={{ 
              headerShown: true, 
              title: 'Edit Profile',
              presentation: 'modal' 
            }} 
          />
        </Stack>
      </ProfileProvider>
    </GestureHandlerRootView>
  );
}