import { useRouter } from 'expo-router';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

export default function Welcome() {
  const router = useRouter();

  return (
    <View className="flex-1 items-center justify-center bg-slate-900 p-6">
      <View className="items-center mb-8">
        <Text className="text-4xl font-extrabold text-white mb-2">UG Campus Connect</Text>
        <Text className="text-gray-300 text-center text-lg max-w-xs">
          Your portal for academic feed, timetable, and campus updates.
        </Text>
      </View>
      <TouchableOpacity
        className="bg-indigo-600 active:bg-indigo-700 px-8 py-3 rounded-lg shadow-lg"
        onPress={() => router.replace('/(main)/(tabs)/home')}
      >
        <Text className="text-white font-bold text-lg">Get Started</Text>
      </TouchableOpacity>
    </View>
  );
}


