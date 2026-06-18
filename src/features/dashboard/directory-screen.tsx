import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { ChevronRight, MapPin, TrendingUp, HelpCircle, MessageSquare, BookOpen, Calendar, Briefcase, Award, SlidersHorizontal } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAppContext } from '../../context/app-context';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';

export function DirectoryScreen() {
  const {
    profileName,
    selectedHostel,
    setShowLocationModal,
    marketplaceItems,
    rentalItems,
    gigGigs,
    skillExperts,
    setActiveTab,
    setHomeSubScreen,
    setScreen,
    setShowPostNeedModal,
  } = useAppContext();

  const insets = useSafeAreaInsets();

  const directories = [
    {
      title: 'Marketplace',
      desc: 'Find used textbooks, tech...',
      count: `${marketplaceItems.length}+ Items`,
      icon: BookOpen,
      action: () => {
        setActiveTab('home');
        setHomeSubScreen('marketplace');
      },
    },
    {
      title: 'Micro-Rentals',
      desc: 'Borrow cameras, cycles, formal...',
      count: `${rentalItems.length} Available`,
      icon: Calendar,
      action: () => setActiveTab('rentals'),
    },
    {
      title: 'Campus Gigs',
      desc: 'Need a printout or lunch...',
      count: `${gigGigs.length} Active`,
      icon: Briefcase,
      action: () => setActiveTab('gigs'),
    },
    {
      title: 'Skill Swap',
      desc: 'Get help with Calculus...',
      count: `${skillExperts.length} Online`,
      icon: Award,
      action: () => setActiveTab('swap'),
    },
  ];

  return (
    <View className="flex-1 bg-brand-charcoal">
      {/* Top Yellow Panel */}
      <View className="bg-[#eeb13d] px-5 pb-6" style={{ paddingTop: insets.top + 10 }}>
        {/* Top greeting + Location / Filter */}
        <View className="flex-row justify-between items-center mb-4">
          <View className="items-start">
            <Text className="text-[#121212]/75 text-xs font-semibold uppercase tracking-wider">Campus Directory</Text>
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
          Discover our campus
        </Text>

        {/* Scrollable Sub-Tabs */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-row">
          {['All Hubs', 'Marketplace', 'Rentals', 'Gigs', 'Swap'].map((tab) => {
            const active = tab === 'All Hubs';
            return (
              <TouchableOpacity
                key={tab}
                onPress={() => {
                  if (tab === 'Marketplace') { setHomeSubScreen('marketplace'); }
                  else if (tab === 'Rentals') { setActiveTab('rentals'); }
                  else if (tab === 'Gigs') { setActiveTab('gigs'); }
                  else if (tab === 'Swap') { setActiveTab('swap'); }
                }}
                className="mr-5 pb-1 relative"
              >
                <Text className={`text-xs font-black uppercase tracking-wider ${active ? 'text-[#121212]' : 'text-[#121212]/60'}`}>
                  {tab}
                </Text>
                {active && (
                  <View className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#121212]" />
                )}
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Dark container scrolling below */}
      <ScrollView
        className="flex-1 bg-brand-charcoal -mt-4 rounded-t-[32px] overflow-hidden"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingTop: 24, paddingBottom: 40 }}
      >
        <View className="px-5">
          {/* Banner Card */}
          <Card className="p-5 mb-6 relative overflow-hidden bg-brand-card">
            <View className="max-w-[70%] items-start">
              <Badge label="LIVE • TRENDING NOW" variant="accent" className="mb-2" />
              <Text className="text-white text-lg font-black leading-tight mb-2 text-left">
                Need something urgent?
              </Text>
              <Text className="text-zinc-400 text-xs mb-4 text-left">
                Post a gig and get your delivery in under 15 minutes.
              </Text>
              <TouchableOpacity
                onPress={() => setShowPostNeedModal(true)}
                className="bg-brand-gold py-2 px-4 rounded-xl self-start"
              >
                <Text className="text-black font-extrabold text-xs">Request Help</Text>
              </TouchableOpacity>
            </View>
            <View className="absolute right-4 bottom-4 w-16 h-16 bg-brand-gold/10 border border-brand-gold/20 rounded-2xl items-center justify-center">
              <TrendingUp size={32} color="#DF9B31" />
            </View>
          </Card>

          {/* Headline */}
          <View className="flex-row justify-between items-center mb-4">
            <Text className="text-white font-extrabold text-xs uppercase tracking-wider">
              DIRECTORY
            </Text>
            <TouchableOpacity className="flex-row items-center">
              <Text className="text-zinc-500 text-xs font-semibold mr-1">View All</Text>
              <ChevronRight size={14} color="#71717A" />
            </TouchableOpacity>
          </View>

          {/* Category Grid */}
          <View className="flex-row flex-wrap justify-between gap-y-4 mb-6">
            {directories.map((card, idx) => (
              <TouchableOpacity
                key={idx}
                onPress={card.action}
                className="w-[48%] bg-brand-card border border-brand-border p-4 rounded-3xl justify-between min-h-[160px]"
              >
                <View className="flex-row justify-between items-start">
                  <View className="w-10 h-10 rounded-xl bg-brand-charcoal border border-brand-border items-center justify-center">
                    <card.icon size={20} color="#DF9B31" />
                  </View>
                  <Badge label={card.count} variant="gold" className="px-1.5 py-0.5" />
                </View>

                <View className="mt-4 items-start">
                  <Text className="text-white text-base font-extrabold text-left">{card.title}</Text>
                  <Text className="text-zinc-550 text-[10px] leading-relaxed mt-1 text-left">
                    {card.desc}
                  </Text>
                </View>

                <View className="flex-row items-center mt-3 pt-3 border-t border-brand-border/40">
                  <Text className="text-brand-gold text-[10px] font-black uppercase mr-1">
                    Explore
                  </Text>
                  <ChevronRight size={10} color="#DF9B31" />
                </View>
              </TouchableOpacity>
            ))}
          </View>

          {/* Active helpers */}
          <View className="bg-brand-card border border-brand-border p-4 rounded-3xl mb-8 flex-row items-center">
            <MapPin size={16} color="#DF9B31" />
            <Text className="text-white text-xs font-bold ml-2.5 flex-1 text-left">
              Live in {selectedHostel}
            </Text>
            <View className="flex-row items-center">
              {[
                'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50',
                'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=50',
                'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=50',
              ].map((av, index) => (
                <Image
                  key={index}
                  source={{ uri: av }}
                  style={{ marginLeft: index > 0 ? -10 : 0 }}
                  className="w-6 h-6 rounded-full border border-brand-border object-cover"
                />
              ))}
              <View className="w-6 h-6 rounded-full bg-brand-gold border border-brand-border items-center justify-center ml-[-10px]">
                <Text className="text-black text-[8px] font-black">+37</Text>
              </View>
            </View>
          </View>

          {/* Quick Actions */}
          <View className="flex-row justify-center space-x-4 mb-10">
            <TouchableOpacity
              onPress={() => setScreen('lost-found')}
              className="bg-brand-card border border-brand-border px-4 py-3 rounded-2xl flex-row items-center"
            >
              <HelpCircle size={16} color="#DF9B31" />
              <Text className="text-zinc-350 text-xs font-bold ml-2">Lost & Found Hub</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => setScreen('chat-view')}
              className="bg-brand-card border border-brand-border px-4 py-3 rounded-2xl flex-row items-center"
            >
              <MessageSquare size={16} color="#E05A47" />
              <Text className="text-zinc-350 text-xs font-bold ml-2">Ghost Chats</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
export default DirectoryScreen;



