import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  Check,
  ChevronRight,
  ArrowUpRight,
  ArrowDownLeft,
  Zap,
  MapPin,
  Camera,
  TrendingUp,
  Star,
  Gamepad2,
  Settings,
  Layers,
  Activity
} from 'lucide-react-native';
import { useAppContext } from '../../context/app-context';

export function ProfileScreen() {
  const {
    profileName,
    selectedHostel,
    selectedYear,
    profileCourse,
    profileRoom,
    navigate,
    setScreen,
    segment,
    setSegment,
  } = useAppContext();

  const insets = useSafeAreaInsets();

  const ledgers = [
    { title: 'Lab Manual Print Service', price: 150, date: 'OCT 24, 02:30 PM', type: 'in' },
    { title: 'Cycle Rental - 2 Days', price: -200, date: 'OCT 22, 11:15 AM', type: 'out' },
    { title: 'Calculus Notes Swap', price: 450, date: 'OCT 20, 09:00 PM', type: 'in' },
  ];

  return (
    <View className="flex-1 bg-brand-violet">
      {/* Custom Violet Header Panel */}
      <View
        className="flex-row justify-between items-center px-5 pb-10 bg-brand-violet"
        style={{ paddingTop: insets.top + 10 }}
      >
        <View className="flex-row items-center">
          <View className="w-8 h-8 rounded-lg bg-white items-center justify-center mr-2.5 shadow-sm">
            <Zap size={16} fill="#000" color="#000" strokeWidth={2.5} />
          </View>
          <Text className="text-brand-charcoal font-black text-lg tracking-tight uppercase">
            Profile
          </Text>
        </View>

        <View className="flex-row items-center bg-[#1E1E1E] border border-brand-border px-3 py-1.5 rounded-full">
          <MapPin size={11} color="#7C3AED" strokeWidth={2} />
          <Text className="text-white text-[10px] font-black ml-1.5 uppercase">
            {selectedHostel}
          </Text>
        </View>
      </View>

      {/* Main Scrollable Content */}
      <ScrollView
        className="flex-1 bg-brand-charcoal -mt-5 rounded-t-[32px] overflow-hidden"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingTop: 28, paddingHorizontal: 20, paddingBottom: 40 }}
      >
        {/* Avatar Area */}
        <View className="items-center mb-8">
          <View className="relative w-24 h-24 rounded-full border-2 border-brand-violet border-dashed items-center justify-center p-1">
            <Image
              source={{ uri: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150' }}
              className="w-[84px] h-[84px] rounded-full object-cover"
            />
            <TouchableOpacity
              onPress={() => navigate('edit-profile')}
              className="absolute bottom-0 right-0 bg-brand-violet rounded-full w-7 h-7 items-center justify-center border-2 border-brand-charcoal"
            >
              <Camera size={14} color="#000" strokeWidth={2.5} />
            </TouchableOpacity>
          </View>
          <Text className="text-white text-xl font-extrabold mt-3">
            {profileName || 'Arjun Mehta'}
          </Text>
          <Text className="text-zinc-400 text-xs mt-1">
            {selectedYear} • {profileCourse || 'Computer Science'} • {profileRoom ? (profileRoom.startsWith('Room') ? profileRoom : 'Room ' + profileRoom) : 'Room 402'}
          </Text>

          {/* Verified Badge */}
          <View className="border border-brand-violet rounded-full px-3 py-1.5 mt-3 flex-row items-center bg-brand-violet/5">
            <Text className="text-brand-violet text-[9px] font-black uppercase tracking-wider">
              Pro Verified
            </Text>
            <Check size={10} color="#7C3AED" strokeWidth={3} className="ml-1.5" />
          </View>

          {/* NEED / PROVIDE segment toggle */}
          <View className="bg-[#1E1E1E] border border-brand-border p-1 rounded-full flex-row w-60 mt-5">
            <TouchableOpacity
              onPress={() => setSegment('need')}
              className={`flex-1 py-2 rounded-full items-center justify-center ${
                segment === 'need' ? 'bg-brand-gray border border-brand-border' : ''
              }`}
            >
              <Text className={`text-[10px] font-extrabold tracking-wider ${segment === 'need' ? 'text-brand-violet' : 'text-zinc-500'}`}>
                NEED
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setSegment('provide')}
              className={`flex-1 py-2 rounded-full items-center justify-center ${
                segment === 'provide' ? 'bg-brand-gray border border-brand-border' : ''
              }`}
            >
              <Text className={`text-[10px] font-extrabold tracking-wider ${segment === 'provide' ? 'text-brand-violet' : 'text-zinc-500'}`}>
                PROVIDE
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Stats Section */}
        <View className="flex-row mb-8">
          {/* Earnings Card */}
          <View className="bg-[#1E1E1E] border border-brand-border p-4 rounded-2xl flex-1 justify-between min-h-[90px] mr-1.5">
            <View className="flex-row justify-between items-center">
              <TrendingUp size={16} color="#7C3AED" strokeWidth={2} />
              <View className="bg-brand-violet/10 px-1.5 py-0.5 rounded border border-brand-violet/20">
                <Text className="text-brand-violet text-[8px] font-black">+12.5%</Text>
              </View>
            </View>
            <View className="mt-3">
              <Text className="text-zinc-500 text-[9px] font-black uppercase tracking-wider text-left">
                Earnings
              </Text>
              <Text className="text-white text-base font-black mt-0.5 text-left">
                ₹12,450
              </Text>
            </View>
          </View>

          {/* Karma Card */}
          <View className="bg-[#1E1E1E] border border-brand-border p-4 rounded-2xl flex-1 justify-between min-h-[90px] ml-1.5">
            <View className="flex-row justify-between items-center">
              <Star size={16} color="#7C3AED" fill="#7C3AED" strokeWidth={2} />
            </View>
            <View className="mt-3">
              <Text className="text-zinc-500 text-[9px] font-black uppercase tracking-wider text-left">
                Karma
              </Text>
              <Text className="text-brand-violet text-base font-black mt-0.5 text-left">
                942
              </Text>
            </View>
          </View>
        </View>

        {/* Active Deal Tracker */}
        <View className="bg-[#1E1E1E] border border-brand-border rounded-3xl p-4 mb-8">
          <View className="flex-row justify-between items-center mb-3.5">
            <View className="flex-row items-center">
              <Activity size={14} color="#7C3AED" strokeWidth={2.5} className="mr-2" />
              <Text className="text-white text-xs font-black uppercase tracking-wider">
                Active Deal Tracker
              </Text>
            </View>
            <View className="bg-brand-violet/15 border border-brand-violet/30 px-2.5 py-0.5 rounded-full">
              <Text className="text-brand-violet text-[8px] font-black uppercase tracking-wider">
                1 In Progress
              </Text>
            </View>
          </View>

          <TouchableOpacity
            onPress={() => setScreen('chat-view')}
            className="bg-brand-charcoal border border-brand-border p-3.5 rounded-2xl flex-row items-center justify-between"
          >
            <View className="flex-row items-center">
              <View className="w-11 h-11 rounded-xl bg-[#1E1E1E] border border-brand-border items-center justify-center mr-3">
                <Gamepad2 size={20} color="#7C3AED" strokeWidth={1.8} />
              </View>
              <View className="items-start">
                <Text className="text-white text-xs font-extrabold">
                  DualSense Wireless
                </Text>
                <Text className="text-zinc-500 text-[9px] mt-0.5">
                  Buyer: Gaurav V.
                </Text>
              </View>
            </View>
            <View className="flex-row items-center">
              <Text className="text-brand-violet font-black text-xs mr-2">
                ₹3,200
              </Text>
              <View className="bg-brand-violet/10 border border-brand-violet/20 px-2 py-0.5 rounded-full mr-2">
                <Text className="text-brand-violet text-[8px] font-black uppercase tracking-wider">
                  Awaiting Handover
                </Text>
              </View>
              <ChevronRight size={14} color="#71717A" />
            </View>
          </TouchableOpacity>
        </View>

        {/* Transaction Ledger */}
        <View className="flex-row justify-between items-center mb-4">
          <Text className="text-white font-black text-xs uppercase tracking-wider">
            Transaction Ledger
          </Text>
          <TouchableOpacity>
            <Text className="text-brand-violet text-xs font-black uppercase tracking-wider">
              View All
            </Text>
          </TouchableOpacity>
        </View>

        <View className="mb-8">
          {ledgers.map((ledger, idx) => (
            <View
              key={idx}
              className="flex-row items-center justify-between p-4 bg-[#1E1E1E] border border-brand-border rounded-2xl mb-3.5"
            >
              <View className="flex-row items-center">
                <View className="w-8 h-8 rounded-full bg-brand-charcoal items-center justify-center border border-brand-border mr-3">
                  {ledger.type === 'in' ? (
                    <ArrowDownLeft size={14} color="#7C3AED" strokeWidth={2.5} />
                  ) : (
                    <ArrowUpRight size={14} color="#E05A47" strokeWidth={2.5} />
                  )}
                </View>
                <View className="items-start">
                  <Text className="text-white text-xs font-extrabold">
                    {ledger.title}
                  </Text>
                  <Text className="text-zinc-500 text-[9px] mt-0.5">
                    {ledger.date}
                  </Text>
                </View>
              </View>
              <Text
                className={`text-xs font-black ${
                  ledger.type === 'in' ? 'text-brand-violet' : 'text-zinc-500'
                }`}
              >
                {ledger.type === 'in' ? '+' : '-'}₹{Math.abs(ledger.price)}
              </Text>
            </View>
          ))}
        </View>

        {/* Navigation Buttons */}
        <View className="mt-2 mb-8">
          {/* Account Settings */}
          <TouchableOpacity
            onPress={() => navigate('account-settings')}
            className="bg-[#1E1E1E] border border-brand-border p-4 rounded-2xl flex-row justify-between items-center mb-4"
          >
            <View className="flex-row items-center">
              <View className="w-9 h-9 rounded-full bg-brand-violet/10 border border-brand-violet/20 items-center justify-center mr-3">
                <Settings size={16} color="#7C3AED" strokeWidth={2} />
              </View>
              <Text className="text-white text-xs font-bold">
                Account Settings
              </Text>
            </View>
            <ChevronRight size={14} color="#71717A" />
          </TouchableOpacity>

          {/* My Listings */}
          <TouchableOpacity
            onPress={() => navigate('rental-manager')}
            className="bg-[#1E1E1E] border border-brand-border p-4 rounded-2xl flex-row justify-between items-center mb-4"
          >
            <View className="flex-row items-center">
              <View className="w-9 h-9 rounded-full bg-brand-violet/10 border border-brand-violet/20 items-center justify-center mr-3">
                <Layers size={16} color="#7C3AED" strokeWidth={2} />
              </View>
              <Text className="text-white text-xs font-bold">
                My Listings
              </Text>
            </View>
            <ChevronRight size={14} color="#71717A" />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

export default ProfileScreen;
