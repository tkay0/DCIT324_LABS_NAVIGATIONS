import React from 'react';
import { ScrollView, Text, View } from 'react-native';

const DUMMY_CLASSES = [
  { day: 'Monday', time: '08:30 AM - 10:20 AM', course: 'DCIT 301 (Operating Systems)', venue: 'NNB2' },
  { day: 'Tuesday', time: '11:30 AM - 01:20 PM', course: 'DCIT 303 (Computer Networks)', venue: 'JQB09' },
  { day: 'Wednesday', time: '01:30 PM - 03:20 PM', course: 'DCIT 305 (Database Systems II)', venue: 'NNB1' },
  { day: 'Thursday', time: '09:30 AM - 11:20 AM', course: 'DCIT 307 (Software Engineering)', venue: 'NB3' },
  { day: 'Friday', time: '03:30 PM - 05:20 PM', course: 'DCIT 313 (Artificial Intelligence)', venue: 'KAB' }
];

export default function Timetable() {
  return (
    <ScrollView className="flex-1 bg-slate-900 p-4">
      <Text className="text-2xl font-bold text-white mb-2">Class Timetable</Text>
      <Text className="text-gray-400 text-sm mb-6">Weekly lecture schedule</Text>
      {DUMMY_CLASSES.map((entry, idx) => (
        <View key={idx} className="bg-slate-800 rounded-xl p-4 mb-4">
          <View className="flex-row justify-between items-center mb-2">
            <Text className="text-indigo-400 font-bold text-sm uppercase tracking-wider">{entry.day}</Text>
            <View className="bg-slate-700 px-2 py-0.5 rounded">
              <Text className="text-gray-300 text-xs font-semibold">{entry.venue}</Text>
            </View>
          </View>
          <Text className="text-white font-semibold text-base mb-1">{entry.course}</Text>
          <Text className="text-gray-400 text-xs">{entry.time}</Text>
        </View>
      ))}
    </ScrollView>
  );
}


