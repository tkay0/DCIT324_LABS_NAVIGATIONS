import React from 'react';
import { ScrollView, Text, View } from 'react-native';

const DUMMY_ANNOUNCEMENTS = [
  { id: '1', title: 'End of Semester Examinations', date: '2026-08-10', text: 'The end of semester examinations schedule has been published. Please check your dashboard for individual exam details.' },
  { id: '2', title: 'Graduation Ceremony 2026', date: '2026-08-05', text: 'Graduation registration is now open. All graduating students must confirm their details before the deadline.' },
  { id: '3', title: 'Inter-College Sports Festival', date: '2026-07-30', text: 'Join us this weekend for the annual sports festival featuring basketball, soccer, and athletics at the main stadium.' },
  { id: '4', title: 'Library Renovation Closure', date: '2026-07-28', text: 'The main library will be closed for structural renovations from 10 PM to 6 AM daily starting next Monday.' },
  { id: '5', title: 'SRC Election Results', date: '2026-07-25', text: 'The electoral commission has officially announced the winners of the Student Representative Council elections.' }
];

export default function Announcements() {
  return (
    <ScrollView className="flex-1 bg-slate-900 p-4">
      <Text className="text-2xl font-bold text-white mb-4">Announcements</Text>
      {DUMMY_ANNOUNCEMENTS.map((item) => (
        <View key={item.id} className="bg-slate-800 rounded-xl p-4 mb-4 shadow-sm">
          <View className="flex-row justify-between items-center mb-2">
            <Text className="text-indigo-400 font-bold text-lg flex-1 mr-2">{item.title}</Text>
            <Text className="text-gray-400 text-xs">{item.date}</Text>
          </View>
          <Text className="text-gray-300 leading-relaxed text-sm">{item.text}</Text>
        </View>
      ))}
    </ScrollView>
  );
}


