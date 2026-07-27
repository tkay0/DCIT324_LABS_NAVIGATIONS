import { useProfile } from '@/app/context/ProfileContext';
import { useRouter } from 'expo-router';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

export default function Profile() {
  const router = useRouter();
  const { profile } = useProfile();

  const handleEditProfile = () => {
    router.push({
      pathname: '/editProfile',
      params: {
        name: profile.name,
        programme: profile.programme,
        bio: profile.bio
      }
    });
  };

  return (
    <View className="flex-1 bg-slate-900 p-6 items-center justify-center">
      <View className="bg-slate-800 rounded-2xl p-6 shadow-md w-full max-w-sm">
        <View className="items-center mb-6">
          <View className="w-20 h-20 bg-indigo-500 rounded-full items-center justify-center mb-3">
            <Text className="text-white text-3xl font-extrabold">{profile.name ? profile.name.charAt(0) : 'U'}</Text>
          </View>
          <Text className="text-white text-xl font-bold">{profile.name}</Text>
          <Text className="text-indigo-400 text-sm">{profile.programme}</Text>
        </View>

        <View className="mb-6">
          <View className="flex-row justify-between pb-2 mb-3">
            <Text className="text-gray-400 text-sm">Index Number</Text>
            <Text className="text-gray-200 text-sm font-semibold">{profile.indexNumber}</Text>
          </View>
          <View className="flex-row justify-between pb-2 mb-3">
            <Text className="text-gray-400 text-sm">Level</Text>
            <Text className="text-gray-200 text-sm font-semibold">{profile.level}</Text>
          </View>
          <View className="pt-2">
            <Text className="text-gray-400 text-sm mb-1 font-semibold">Bio</Text>
            <Text className="text-gray-300 text-sm leading-relaxed">{profile.bio}</Text>
          </View>
        </View>

        <TouchableOpacity
          className="bg-indigo-650 active:bg-indigo-700 border border-indigo-500 py-3 rounded-xl items-center"
          onPress={handleEditProfile}
        >
          <Text className="text-white font-bold text-sm">Edit Profile</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}


