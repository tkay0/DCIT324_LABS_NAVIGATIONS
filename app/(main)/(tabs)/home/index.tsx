import { useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';

const DUMMY_EVENTS = [
  { id: '1', title: 'Tekyerema Pa Hackathon 2026', date: '2026-08-01', description: 'Join us for the 2026 Tekyerema Park Hackathon! Form teams of up to 4 and build innovative solutions for local language AI models' },
  { id: '2', title: 'Proffessor Wiafe Inaugral Lecture', date: '2026-08-03', description: 'Join Professor Wiafe for his inaugural lecture on the importance of AI in Ghana.' },
  { id: '3', title: 'Guest Lecture: AI Trends', date: '2026-08-05', description: 'Professor Kofi Sarpong from Ashesi University will speak on the latest breakthroughs in Generative AI and Large Language Models, and their impact on local languages.' },
  { id: '4', title: 'Freshers Welcome Party', date: '2026-08-08', description: 'The official welcome bash for all incoming students! Food, drinks, live DJ sets, and student performances. Admission is free with a valid student ID card.' },
  { id: '5', title: 'Pent Hall Week', date: '2026-08-12', description: 'Unwind after a busy week with live performances and poetry at the Pentagon Hostel. Free pizza and beverages for early birds.' }
];

export default function Feed() {
  const router = useRouter();

  const handleEventPress = (event: typeof DUMMY_EVENTS[0]) => {
    router.push({
      pathname: '/(main)/(tabs)/home/eventDetails',
      params: {
        title: event.title,
        date: event.date,
        description: event.description
      }
    });
  };

  return (
    <ScrollView className="flex-1 bg-slate-900 p-4">
      <Text className="text-2xl font-bold text-white mb-2">Campus Feed</Text>
      <Text className="text-gray-400 text-sm mb-6">Latest news and upcoming campus events</Text>
      {DUMMY_EVENTS.map((event) => (
        <TouchableOpacity
          key={event.id}
          className="bg-slate-800 rounded-xl p-4 mb-4 shadow-sm active:bg-slate-700"
          onPress={() => handleEventPress(event)}
        >
          <View className="flex-row justify-between items-center mb-1">
            <Text className="text-indigo-400 font-bold text-base flex-1 mr-2">{event.title}</Text>
            <Text className="text-gray-400 text-xs">{event.date}</Text>
          </View>
          <Text className="text-gray-300 text-sm" numberOfLines={2}>
            {event.description}
          </Text>
          <Text className="text-indigo-400 text-xs font-semibold mt-2 text-right">Read Details →</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}


