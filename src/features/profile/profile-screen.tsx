import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { Check, ChevronRight, MessageSquare, ArrowUpRight } from 'lucide-react-native';
import { useAppContext } from '../../context/app-context';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';

export function ProfileScreen() {
  const { profileName, profilePhone, selectedYear, setScreen, segment, setSegment } = useAppContext();

  const ledgers = [
    { title: 'Lab Manual Print Service', price: 150, date: 'OCT 24, 02:30 PM', type: 'in' },
    { title: 'Cycle Rental - 2 Days', price: -200, date: 'OCT 22, 11:15 AM', type: 'out' },
    { title: 'Calculus Notes Swap', price: 450, date: 'OCT 20, 09:00 PM', type: 'in' },
  ];

  return (
    <ScrollView className="flex-1 bg-brand-charcoal px-5 pt-5" showsVerticalScrollIndicator={false}>
      {/* Avatar details */}
      <View className="items-center mb-6">
        <View className="relative">
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150' }}
            className="w-20 h-20 rounded-full border-2 border-brand-violet object-cover"
          />
          <View className="absolute bottom-0 right-0 bg-brand-violet rounded-full w-5 h-5 items-center justify-center border-2 border-brand-charcoal">
            <Check size={10} color="#000" />
          </View>
        </View>

        <Text className="text-xl font-bold text-white mt-3">{profileName || 'Arjun Mehta'}</Text>
        <Text className="text-zinc-400 text-xs mt-1">
          {selectedYear} • {profilePhone || '+91 98765 43210'}
        </Text>
        <Badge label="PRO VERIFIED" variant="violet" className="mt-2.5 px-3 py-1" />

        {/* NEED / PROVIDE segment toggle */}
        <View className="bg-brand-card border border-brand-border p-1 rounded-full flex-row w-60 mt-4">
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

      {/* Stats row */}
      <View className="flex-row space-x-3 mb-6">
        <Card className="flex-1 p-4 bg-brand-card">
          <Text className="text-zinc-500 text-[9px] font-bold uppercase text-left">Total Earnings</Text>
          <Text className="text-brand-red text-lg font-black mt-1 text-left">₹12,450</Text>
        </Card>
        <Card className="flex-1 p-4 bg-brand-card">
          <Text className="text-zinc-400 text-[9px] font-bold uppercase text-left">Reputation Karma</Text>
          <Text className="text-brand-violet text-lg font-black mt-1 text-left">942</Text>
        </Card>
      </View>

      {/* Deal tracker */}
      <Card className="mb-6 p-4">
        <View className="flex-row justify-between items-center mb-3">
          <Text className="text-white text-xs font-bold uppercase">Active Deal Tracker</Text>
          <Badge label="1 IN PROGRESS" variant="accent" className="px-2 py-0.5" />
        </View>

        <TouchableOpacity
          onPress={() => setScreen('chat-view')}
          className="bg-brand-charcoal border border-brand-border p-3 rounded-2xl flex-row items-center justify-between"
        >
          <View className="flex-row items-center">
            <View className="w-10 h-10 rounded-full bg-brand-card border border-brand-border items-center justify-center">
              <MessageSquare size={18} color="#7C3AED" />
            </View>
            <View className="ml-3 items-start">
              <Text className="text-white text-xs font-bold">DualSense Wireless Controller</Text>
              <Text className="text-zinc-500 text-[9px]">Buyer: @rahul_v</Text>
            </View>
          </View>
          <View className="flex-row items-center">
            <Text className="text-brand-red text-xs font-bold mr-2">₹3,200</Text>
            <ChevronRight size={14} color="#71717A" />
          </View>
        </TouchableOpacity>
      </Card>

      {/* Transaction Ledger */}
      <View className="flex-row justify-between items-center mb-4">
        <Text className="text-white font-extrabold text-xs uppercase tracking-wider">
          Transaction Ledger
        </Text>
        <TouchableOpacity>
          <Text className="text-zinc-500 text-xs font-semibold">View All</Text>
        </TouchableOpacity>
      </View>

      {ledgers.map((ledger, idx) => (
        <Card
          key={idx}
          className="flex-row items-center justify-between mb-3 p-4 bg-brand-card"
        >
          <View className="flex-row items-center">
            <View className="w-8 h-8 rounded-full bg-brand-charcoal items-center justify-center border border-brand-border">
              <ArrowUpRight
                size={14}
                color={ledger.type === 'in' ? '#7C3AED' : '#E05A47'}
                style={{ transform: [{ rotate: ledger.type === 'in' ? '0deg' : '90deg' }] }}
              />
            </View>
            <View className="ml-3 items-start">
              <Text className="text-white text-xs font-bold">{ledger.title}</Text>
              <Text className="text-zinc-400 text-[9px] mt-0.5">{ledger.date}</Text>
            </View>
          </View>
          <Text
            className={`text-xs font-extrabold ${
              ledger.type === 'in' ? 'text-brand-violet' : 'text-zinc-500'
            }`}
          >
            {ledger.type === 'in' ? '+' : '-'}₹{Math.abs(ledger.price)}
          </Text>
        </Card>
      ))}

      {/* Footer controls */}
      <View className="space-y-3 mt-6 mb-10">
        <TouchableOpacity className="w-full bg-brand-card border border-brand-border p-4 rounded-2xl flex-row justify-between items-center">
          <Text className="text-white text-xs font-bold">Account Settings</Text>
          <ChevronRight size={14} color="#71717A" />
        </TouchableOpacity>
        <TouchableOpacity className="w-full bg-brand-card border border-brand-border p-4 rounded-2xl flex-row justify-between items-center">
          <Text className="text-white text-xs font-bold">My Listings</Text>
          <ChevronRight size={14} color="#71717A" />
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
export default ProfileScreen;
