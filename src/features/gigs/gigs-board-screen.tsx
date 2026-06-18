import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { MapPin, Clock, Award, SlidersHorizontal } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAppContext } from '../../context/app-context';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';

export function GigsBoardScreen() {
  const {
    profileName,
    setShowLocationModal,
    segment,
    gigGigs,
    setScreen,
  } = useAppContext();

  const insets = useSafeAreaInsets();
  const categories = ['All Gigs', 'Food', 'Laundry', 'Stationery'];

  // Common Header Panel
  const renderYellowHeader = (headline: string) => (
    <View className="bg-[#eeb13d] px-5 pb-6" style={{ paddingTop: insets.top + 10 }}>
      {/* Top greeting + Location / Filter */}
      <View className="flex-row justify-between items-center mb-4">
        <View className="items-start">
          <Text className="text-[#121212]/75 text-xs font-semibold uppercase tracking-wider">Campus Gigs</Text>
          <Text className="text-[#121212] text-lg font-black mt-0.5">Hello, {profileName || 'Mark'}!</Text>
        </View>
        <TouchableOpacity
          onPress={() => setShowLocationModal(true)}
          className="w-10 h-10 rounded-xl bg-black/10 items-center justify-center"
        >
          <SlidersHorizontal size={18} color="#121212" />
        </TouchableOpacity>
      </View>

      {/* Headline */}
      <Text className="text-[#121212] text-2xl font-black mb-5 text-left">
        {headline}
      </Text>

      {/* Scrollable Sub-Tabs */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-row">
        {categories.map((cat, i) => {
          const active = i === 0; // First tab active by default
          return (
            <TouchableOpacity
              key={cat}
              className="mr-5 pb-1 relative"
            >
              <Text className={`text-xs font-black uppercase tracking-wider ${active ? 'text-[#121212]' : 'text-[#121212]/60'}`}>
                {cat}
              </Text>
              {active && (
                <View className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#121212]" />
              )}
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );

  if (segment === 'need') {
    return (
      <View className="flex-1 bg-brand-charcoal">
        {renderYellowHeader('Discover campus gigs')}

        {/* Dark container scrolling below */}
        <ScrollView
          className="flex-1 bg-brand-charcoal -mt-4 rounded-t-[32px] overflow-hidden"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingTop: 20, paddingBottom: 80 }}
        >
          <View className="px-5">
            {/* Errands Hub Link */}
            <TouchableOpacity
              onPress={() => setScreen('errands')}
              className="mb-5 bg-brand-card border border-brand-border p-4 rounded-3xl flex-row items-center justify-between"
            >
              <View className="items-start">
                <Text className="text-white text-xs font-bold">Need something done?</Text>
                <Text className="text-zinc-500 text-[10px] mt-0.5">Post an errand request for hostellers</Text>
              </View>
              <Text className="text-brand-gold text-xs font-extrabold">Open Hub →</Text>
            </TouchableOpacity>

            {/* Headline stats */}
            <View className="flex-row justify-between mb-5">
              <View className="flex-1 bg-[#1c1c1e] border border-brand-border/30 p-4 rounded-3xl mr-3">
                <Text className="text-zinc-500 text-[9px] font-bold uppercase text-left">Open Errands</Text>
                <Text className="text-white text-xl font-black mt-1 text-left">12</Text>
              </View>
              <View className="flex-1 bg-[#1c1c1e] border border-brand-border/30 p-4 rounded-3xl">
                <Text className="text-zinc-500 text-[9px] font-bold uppercase text-left">Avg. Reward</Text>
                <Text className="text-brand-gold text-xl font-black mt-1 text-left">₹45</Text>
              </View>
            </View>

            <Text className="text-white font-extrabold text-xs uppercase tracking-wider mb-4 text-left">
              Nearby Requests
            </Text>

            {gigGigs.map((item) => (
              <Card key={item.id} className="mb-4 bg-[#1c1c1e] border-brand-border/30 rounded-3xl p-5">
                <View className="flex-row justify-between items-center mb-3">
                  <View className="flex-row items-center">
                    <Image source={{ uri: item.userAvatar }} className="w-8 h-8 rounded-full object-cover" />
                    <View className="ml-2.5 items-start">
                      <Text className="text-white text-xs font-bold">{item.userName}</Text>
                      <Text className="text-zinc-550 text-[9px]">{item.time}</Text>
                    </View>
                  </View>
                  <View className="bg-brand-charcoal border border-brand-border px-2.5 py-1 rounded-lg">
                    <Text className="text-brand-gold text-xs font-black">₹{item.fee}</Text>
                  </View>
                </View>

                <Text className="text-white text-sm font-extrabold mb-3 text-left">{item.title}</Text>

                <View className="border-l border-brand-gold/30 pl-3.5 space-y-2 mb-4 items-start">
                  <View className="items-start">
                    <Text className="text-zinc-500 text-[8px] uppercase font-bold">From</Text>
                    <Text className="text-zinc-350 text-xs mt-0.5">{item.from}</Text>
                  </View>
                  <View className="items-start mt-2">
                    <Text className="text-zinc-500 text-[8px] uppercase font-bold">To</Text>
                    <Text className="text-zinc-350 text-xs mt-0.5">{item.to}</Text>
                  </View>
                </View>

                <View className="flex-row space-x-3">
                  <TouchableOpacity
                    onPress={() => setScreen('chat-view')}
                    className="flex-1 bg-brand-gold py-2.5 rounded-xl items-center justify-center"
                  >
                    <Text className="text-black font-extrabold text-xs">Accept Gig</Text>
                  </TouchableOpacity>
                  <TouchableOpacity className="bg-brand-charcoal border border-brand-border px-4 py-2.5 rounded-xl justify-center items-center">
                    <Text className="text-zinc-400 text-xs font-bold">Reject</Text>
                  </TouchableOpacity>
                </View>
              </Card>
            ))}
          </View>
        </ScrollView>
      </View>
    );
  }

  // Provider View (I Can Help Mode)
  return (
    <View className="flex-1 bg-brand-charcoal">
      {renderYellowHeader('My Gigs Activity')}

      {/* Dark container scrolling below */}
      <ScrollView
        className="flex-1 bg-brand-charcoal -mt-4 rounded-t-[32px] overflow-hidden"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingTop: 24, paddingBottom: 40 }}
      >
        <View className="px-5">
          <Card className="mb-6 bg-[#1c1c1e] border-brand-border/30 rounded-3xl p-5">
            <View className="flex-row justify-between items-center mb-3">
              <Text className="text-zinc-550 text-[10px] font-bold uppercase text-left">Active Route</Text>
              <Badge label="Tracking Live" variant="gold" className="px-2 py-0.5" />
            </View>

            <View className="bg-brand-charcoal border border-brand-border p-4 rounded-2xl mb-4">
              <Text className="text-white text-xs font-bold text-left">MH Hostel → SR Hostel</Text>
              <View className="flex-row items-center justify-between mt-4 mb-2">
                <View className="w-3 h-3 rounded-full bg-brand-gold" />
                <View className="flex-1 h-0.5 bg-dashed border-t border-brand-gold/40 border-dashed mx-2" />
                <View className="w-3 h-3 rounded-full bg-brand-red" />
              </View>
              <View className="flex-row justify-between">
                <Text className="text-zinc-500 text-[9px]">MH Hostel</Text>
                <Text className="text-zinc-550 text-[9px]">Est. 8 min</Text>
                <Text className="text-zinc-500 text-[9px]">SR Hostel</Text>
              </View>
            </View>

            <TouchableOpacity
              onPress={() => setScreen('gig-tracker')}
              className="w-full bg-white py-3 rounded-xl items-center justify-center"
            >
              <Text className="text-black font-extrabold text-xs">Track Active Delivery →</Text>
            </TouchableOpacity>
          </Card>

          <Card className="flex-row justify-between items-center mb-6 bg-[#1c1c1e] border-brand-border/30 rounded-3xl p-5">
            <View className="items-start">
              <Text className="text-zinc-550 text-[9px] font-bold uppercase">Weekly Earnings</Text>
              <Text className="text-white text-lg font-black mt-1">₹150</Text>
            </View>
            <View className="border-l border-brand-border pl-6 pr-4 items-start">
              <Text className="text-zinc-550 text-[9px] font-bold uppercase">Karma points</Text>
              <Text className="text-brand-gold text-lg font-black mt-1">+12.0</Text>
            </View>
            <View className="w-10 h-10 rounded-full bg-brand-gold/10 items-center justify-center">
              <Award size={18} color="#DF9B31" />
            </View>
          </Card>

          <Text className="text-white font-extrabold text-xs uppercase tracking-wider mb-4 text-left">
            Acceptance Queue
          </Text>

          {[
            { name: 'Arjun Mehta', fee: 45, title: 'Blue folder from Library xerox shop', room: 'SR Hostel (Room 402)' },
            { name: 'Sneha Kapur', fee: 60, title: 'Iced Americano + Veg Puff', room: 'SR Hostel (Reception)' },
          ].map((item, idx) => (
            <Card key={idx} className="mb-4 bg-[#1c1c1e] border-brand-border/30 rounded-3xl p-5">
              <View className="flex-row justify-between items-center mb-2">
                <Text className="text-white text-xs font-bold">{item.name}</Text>
                <Text className="text-brand-gold text-xs font-black">₹{item.fee}</Text>
              </View>
              <Text className="text-zinc-300 text-sm font-semibold italic mb-3 text-left">
                "{item.title}"
              </Text>
              <Text className="text-zinc-500 text-xs mb-4 text-left">Deliver to: {item.room}</Text>

              <View className="flex-row space-x-2.5">
                <TouchableOpacity
                  onPress={() => setScreen('chat-view')}
                  className="flex-1 bg-brand-gold py-2.5 rounded-xl items-center justify-center"
                >
                  <Text className="text-black font-extrabold text-xs">Accept</Text>
                </TouchableOpacity>
                <TouchableOpacity className="bg-brand-charcoal border border-brand-border px-4 py-2.5 rounded-xl justify-center items-center">
                  <Text className="text-zinc-400 text-xs font-bold">Reject</Text>
                </TouchableOpacity>
              </View>
            </Card>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}
export default GigsBoardScreen;

