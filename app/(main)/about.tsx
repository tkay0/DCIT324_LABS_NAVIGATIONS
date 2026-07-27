import React from 'react';
import { Text, View } from 'react-native';

export default function About() {
  return (
    <View className="flex-1 bg-slate-900 justify-center items-center p-6">
      <View className="bg-slate-800 rounded-2xl p-6 shadow-md w-full max-w-sm items-center">
        <Text className="text-3xl font-extrabold text-indigo-400 mb-2">Campus Connect</Text>
        <Text className="text-gray-400 text-sm text-center mb-6">
          A simple student portal application to manage courses, timetable, profiles and announcements.
        </Text>
        <View className="w-full border-t border-slate-700 pt-4 items-center">
          <Text className="text-slate-300 font-semibold text-base mb-1">Developer Details</Text>
          <Text className="text-gray-400 text-sm">Developer Name: Eastwood Osei</Text>
          <Text className="text-gray-400 text-sm">Student ID: 22040957</Text>
        </View>
      </View>
    </View>
  );
}


