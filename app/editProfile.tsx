import { Text, View, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import React, { useState } from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useProfile } from './context/ProfileContext';

export default function EditProfile() {
  const router = useRouter();
  const { updateProfile } = useProfile();
  
  // Read current values passed in via params
  const params = useLocalSearchParams<{ name: string; programme: string; bio: string }>();

  const [name, setName] = useState(params.name || '');
  const [programme, setProgramme] = useState(params.programme || '');
  const [bio, setBio] = useState(params.bio || '');

  const handleSave = () => {
    // Update the profile in our context
    updateProfile({
      name,
      programme,
      bio,
    });
    // Go back to the profile screen
    router.back();
  };

  return (
    <ScrollView className="flex-1 bg-slate-900 p-6">
      <View className="bg-slate-800 border border-slate-700 rounded-2xl p-6 shadow-md w-full max-w-md mx-auto">
        <Text className="text-white text-lg font-bold mb-4 text-center">Update Profile Info</Text>

        {/* Name Field */}
        <View className="mb-4">
          <Text className="text-gray-400 text-sm font-semibold mb-2">Name</Text>
          <TextInput
            className="bg-slate-900 border border-slate-700 rounded-xl p-3 text-white text-sm focus:border-indigo-500"
            value={name}
            onChangeText={setName}
            placeholder="Enter name"
            placeholderTextColor="#94a3b8"
          />
        </View>

        {/* Programme Field */}
        <View className="mb-4">
          <Text className="text-gray-400 text-sm font-semibold mb-2">Programme</Text>
          <TextInput
            className="bg-slate-900 border border-slate-700 rounded-xl p-3 text-white text-sm focus:border-indigo-500"
            value={programme}
            onChangeText={setProgramme}
            placeholder="Enter programme"
            placeholderTextColor="#94a3b8"
          />
        </View>

        {/* Bio Field */}
        <View className="mb-6">
          <Text className="text-gray-400 text-sm font-semibold mb-2">Bio</Text>
          <TextInput
            className="bg-slate-900 border border-slate-700 rounded-xl p-3 text-white text-sm focus:border-indigo-500 min-h-[80px]"
            value={bio}
            onChangeText={setBio}
            placeholder="Enter bio"
            placeholderTextColor="#94a3b8"
            multiline
            numberOfLines={3}
            textAlignVertical="top"
          />
        </View>

        {/* Action Buttons */}
        <View className="flex-row justify-between">
          <TouchableOpacity
            className="w-[48%] bg-slate-700 py-3 rounded-xl items-center"
            onPress={() => router.back()}
          >
            <Text className="text-white font-bold text-sm">Cancel</Text>
          </TouchableOpacity>
          <TouchableOpacity
            className="w-[48%] bg-indigo-650 active:bg-indigo-700 border border-indigo-500 py-3 rounded-xl items-center"
            onPress={handleSave}
          >
            <Text className="text-white font-bold text-sm">Save</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}
