import React from 'react';
import { ScrollView, Text, View } from 'react-native';

const DUMMY_COURSES = [
  { code: 'DCIT 301', title: 'Operating Systems', credits: '3 Credits' },
  { code: 'DCIT 303', title: 'Computer Networks', credits: '3 Credits' },
  { code: 'DCIT 305', title: 'Database Systems II', credits: '4 Credits' },
  { code: 'DCIT 307', title: 'Mini Project', credits: '3 Credits' },
  { code: 'DCIT 313', title: 'Introduction to Artificial Intelligence', credits: '3 Credits' },
];

export default function Courses() {
  return (
    <ScrollView className="flex-1 bg-slate-900 p-4">
      <Text className="text-2xl font-bold text-white mb-2">My Courses</Text>
      <Text className="text-gray-400 text-sm mb-6">Enrolled courses for the current semester</Text>
      {DUMMY_COURSES.map((course, idx) => (
        <View key={idx} className="bg-slate-800 rounded-xl p-4 mb-4 flex-row justify-between items-center">
          <View className="flex-1 mr-3">
            <Text className="text-indigo-400 font-bold text-base mb-1">{course.code}</Text>
            <Text className="text-white font-medium text-sm">{course.title}</Text>
          </View>
          <View className="bg-slate-700 px-3 py-1 rounded-full">
            <Text className="text-indigo-300 font-bold text-xs">{course.credits}</Text>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}


