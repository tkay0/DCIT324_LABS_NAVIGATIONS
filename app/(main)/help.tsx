import React from 'react';
import { ScrollView, Text, View } from 'react-native';

const DUMMY_FAQS = [
  { id: '1', question: 'How do I register for courses?', answer: 'Navigate to the Courses tab to view your enrolled courses. Course registration is done through the academic portal website at the start of each semester.' },
  { id: '2', question: 'Where can I find my examination hall?', answer: 'Check the details section of the individual courses in the portal, or refer to the exam timetable pinned on the announcements board.' },
  { id: '3', question: 'How can I update my profile details?', answer: 'Navigate to the Profile tab, and tap the "Edit Profile" button. Update your name, bio, and programme, then tap "Save" to apply changes immediately.' }
];

export default function Help() {
  return (
    <ScrollView className="flex-1 bg-slate-900 p-4">
      <Text className="text-2xl font-bold text-white mb-2">Help & Support</Text>
      <Text className="text-gray-400 text-sm mb-6">Frequently Asked Questions (FAQ)</Text>
      {DUMMY_FAQS.map((faq) => (
        <View key={faq.id} className="bg-slate-800 rounded-xl p-4 mb-4">
          <Text className="text-indigo-400 font-semibold text-base mb-2">Q: {faq.question}</Text>
          <Text className="text-gray-300 text-sm leading-relaxed">A: {faq.answer}</Text>
        </View>
      ))}
    </ScrollView>
  );
}


