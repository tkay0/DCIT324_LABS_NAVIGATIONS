import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';

export default function EventDetails() {
  const router = useRouter();
  const params = useLocalSearchParams<{ title: string; date: string; description: string }>();

  return (
    <ScrollView className="flex-1 bg-slate-900 p-6">
      <TouchableOpacity
        className="mb-6 self-start bg-slate-800 px-4 py-2 rounded-lg"
        onPress={() => router.back()}
      >
        <Text className="text-indigo-400 font-bold text-sm">← Back to Feed</Text>
      </TouchableOpacity>

      <View className="bg-slate-800 rounded-2xl p-6 shadow-md">
        <Text className="text-indigo-450 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-2">{params.date}</Text>
        <Text className="text-white text-2xl font-extrabold mb-4">{params.title}</Text>
        <Text className="text-gray-300 text-base leading-relaxed">{params.description}</Text>
      </View>
    </ScrollView>
  );
}
