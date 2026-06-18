import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, ArrowRight, Check, Phone, User, Zap } from 'lucide-react-native';
import { useAppContext } from '../../context/app-context';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';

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
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className="flex-1 bg-brand-charcoal"
    >
      <ScrollView 
        className="flex-1 w-full" 
        bounces={false}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ flexGrow: 1 }}
      >
        {/* Top Half: Violet Accent Banner with Back Arrow */}
        <View className="bg-[#7C3AED] items-center justify-center pt-24 pb-16 px-6 rounded-b-[40px] relative">
          <TouchableOpacity
            onPress={goBack}
            className="absolute top-16 left-6 w-10 h-10 bg-black/15 rounded-full items-center justify-center z-10"
          >
            <ArrowLeft size={18} color="#FFF" />
          </TouchableOpacity>

          <View className="w-16 h-16 bg-white rounded-3xl items-center justify-center shadow-lg mb-5">
            <Zap size={32} color="#000" strokeWidth={2.5} />
          </View>
          <Text className="text-3xl font-black text-white text-center leading-tight">
            Create Your Account
          </Text>
          <Text className="text-white/75 text-xs font-semibold text-center mt-3 max-w-[280px] leading-relaxed">
            Join the campus marketplace
          </Text>
        </View>

        {/* Bottom Half: Dark Profile Card */}
        <View className="flex-1 bg-brand-charcoal -mt-6 rounded-t-[36px] px-6 pt-8 pb-12">
          {/* Full Name */}
          <Text className="text-zinc-400 text-[10px] uppercase font-bold tracking-wider mb-2 text-left">
            Full Name
          </Text>
          <Input
            placeholder="Full Name"
            value={profileName}
            onChangeText={setProfileName}
            icon={<User size={18} color="#71717A" />}
            containerClassName="mb-5 bg-[#1E1E1E] border-brand-border"
          />

          {/* Phone */}
          <Text className="text-zinc-400 text-[10px] uppercase font-bold tracking-wider mb-2 text-left">
            Phone Number
          </Text>
          <Input
            placeholder="+91 98765 43210"
            value={profilePhone}
            onChangeText={setProfilePhone}
            keyboardType="phone-pad"
            icon={<Phone size={18} color="#71717A" />}
            containerClassName="mb-6 bg-[#1E1E1E] border-brand-border"
          />

          {/* Hostel Selection */}
          <Text className="text-zinc-400 text-[10px] uppercase font-bold tracking-wider mb-3 text-left">
            Primary Hostel
          </Text>
          <View className="flex-row flex-wrap gap-2 mb-6">
            {hostels.map((h) => {
              const active = selectedHostel === h;
              return (
                <TouchableOpacity
                  key={h}
                  onPress={() => setSelectedHostel(h)}
                  className={`px-4 py-2 rounded-full border ${
                    active ? 'border-[#7C3AED] bg-[#7C3AED]/10 border-2' : 'border-brand-border bg-[#1E1E1E]'
                  }`}
                >
                  <Text className={`text-xs font-bold ${active ? 'text-[#7C3AED] font-black' : 'text-zinc-400'}`}>
                    {h}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Year Selection */}
          <Text className="text-zinc-400 text-[10px] uppercase font-bold tracking-wider mb-3 text-left">
            Current Year
          </Text>
          <View className="flex-row flex-wrap gap-2 mb-8">
            {years.map((y) => {
              const active = selectedYear === y;
              return (
                <TouchableOpacity
                  key={y}
                  onPress={() => setSelectedYear(y)}
                  className={`px-4 py-2 rounded-full border ${
                    active ? 'border-[#7C3AED] bg-[#7C3AED]/10 border-2' : 'border-brand-border bg-[#1E1E1E]'
                  }`}
                >
                  <Text className={`text-xs font-bold ${active ? 'text-[#7C3AED] font-black' : 'text-zinc-400'}`}>
                    {y}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Verified Email Card */}
          <View className="flex-row items-center mb-8 p-4 bg-[#1E1E1E] border border-brand-border rounded-2xl">
            <View className="w-9 h-9 rounded-full bg-[#7C3AED]/10 border border-[#7C3AED]/30 items-center justify-center">
              <Check size={18} color="#7C3AED" />
            </View>
            <View className="ml-3 flex-1 items-start">
              <Text className="text-white text-xs font-bold">Verified Campus Email</Text>
              <Text className="text-zinc-500 text-[11px]">{email || 'student@university.edu'}</Text>
            </View>
          </View>

          {/* Create Account Action */}
          <Button
            label="Create Account"
            onPress={handleCreateProfile}
            icon={<ArrowRight size={16} color="#000" />}
            className="w-full bg-[#7C3AED] border-[#7C3AED] mb-8"
            textClassName="text-black font-extrabold"
          />

          {/* Policy Footer */}
          <View className="mt-auto items-center">
            <Text className="text-[10px] text-zinc-500 text-center leading-normal">
              By creating an account, you agree to our{"\n"}
              <Text className="text-[#7C3AED] font-bold">Terms of Service</Text> and{" "}
              <Text className="text-[#7C3AED] font-bold">Privacy Policy</Text>
            </Text>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

export default ProfileSetupScreen;
