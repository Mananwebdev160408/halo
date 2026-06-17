import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, ArrowRight, Check, Phone, User } from 'lucide-react-native';
import { useAppContext } from '../../context/app-context';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Card } from '../../components/ui/card';

export function ProfileSetupScreen() {
  const {
    profileName,
    setProfileName,
    profilePhone,
    setProfilePhone,
    selectedHostel,
    setSelectedHostel,
    selectedYear,
    setSelectedYear,
    email,
    goBack,
    handleCreateProfile,
  } = useAppContext();

  const hostels = ['SR Hostel', 'Krishna', 'Gandhi', 'Visva', 'New Hostel'];
  const years = ['1st Year', '2nd Year', '3rd Year', '4th Year', 'Post-Grad'];

  return (
    <ScrollView className="flex-1 bg-brand-charcoal w-full" contentContainerStyle={{ paddingBottom: 40 }}>
      <SafeAreaView className="px-6 pt-6">
        <TouchableOpacity
          onPress={goBack}
          className="w-10 h-10 bg-brand-card border border-brand-border rounded-xl items-center justify-center mb-6"
        >
          <ArrowLeft size={18} color="#FFF" />
        </TouchableOpacity>

        <Text className="text-3xl font-black text-white tracking-tight text-left">Create Your Profile</Text>
        <Text className="text-zinc-400 text-sm mt-1 mb-6 text-left">
          Help us personalize your campus experience. This info will be visible to other students.
        </Text>

        {/* Full Name */}
        <Text className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2 text-left">
          Full Name
        </Text>
        <Input
          placeholder="e.g. Aryan Sharma"
          value={profileName}
          onChangeText={setProfileName}
          icon={<User size={18} color="#71717A" />}
          containerClassName="mb-5"
        />

        {/* Phone */}
        <Text className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2 text-left">
          Phone Number
        </Text>
        <Input
          placeholder="+91 98765 43210"
          value={profilePhone}
          onChangeText={setProfilePhone}
          keyboardType="phone-pad"
          icon={<Phone size={18} color="#71717A" />}
          containerClassName="mb-6"
        />

        {/* Hostel Selection */}
        <Text className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-3 text-left">
          Primary Hostel
        </Text>
        <View className="flex-row flex-wrap gap-2 mb-6">
          {hostels.map((h) => {
            const active = selectedHostel === h;
            return (
              <TouchableOpacity
                key={h}
                onPress={() => setSelectedHostel(h)}
                className={`px-4 py-2.5 rounded-full border ${
                  active ? 'border-brand-gold bg-brand-gold/10' : 'border-brand-border bg-brand-card'
                }`}
              >
                <Text className={`text-xs font-bold ${active ? 'text-brand-gold' : 'text-zinc-400'}`}>
                  {h}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Year Selection */}
        <Text className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-3 text-left">
          Current Year
        </Text>
        <View className="flex-row flex-wrap gap-2 mb-8">
          {years.map((y) => {
            const active = selectedYear === y;
            return (
              <TouchableOpacity
                key={y}
                onPress={() => setSelectedYear(y)}
                className={`px-4 py-2.5 rounded-full border ${
                  active ? 'border-brand-gold bg-brand-gold/10' : 'border-brand-border bg-brand-card'
                }`}
              >
                <Text className={`text-xs font-bold ${active ? 'text-brand-gold' : 'text-zinc-400'}`}>
                  {y}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Info card */}
        <Card className="flex-row items-center mb-6 p-4">
          <View className="w-10 h-10 rounded-full bg-brand-gold/20 border border-brand-gold/30 items-center justify-center">
            <Check size={18} color="#DF9B31" />
          </View>
          <View className="ml-3 flex-1 items-start">
            <Text className="text-white text-xs font-bold">Verified Campus Email</Text>
            <Text className="text-zinc-500 text-[11px]">{email || 'student@university.edu'}</Text>
          </View>
        </Card>

        <Button
          label="Create Account"
          onPress={handleCreateProfile}
          icon={<ArrowRight size={16} color="#000" />}
          className="w-full"
        />
      </SafeAreaView>
    </ScrollView>
  );
}
export default ProfileSetupScreen;
