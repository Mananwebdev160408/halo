import React from 'react';
import { View, Text, TextInput, ScrollView, TouchableOpacity, Image } from 'react-native';
import { BookOpen, Layers, Search, Check, SlidersHorizontal } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAppContext } from '../../context/app-context';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';

export function SkillSwapScreen() {
  const {
    profileName,
    setShowLocationModal,
    segment,
    skillExperts,
    skillMatches,
    setScreen,
  } = useAppContext();

  const insets = useSafeAreaInsets();
  const categories = ['ALL SWAPS', 'TEACHING', 'LEARNING', 'ONLINE'];

  const formatCategoryName = (name: string) => {
    const lower = name.toLowerCase();
    if (lower === 'all swaps') return 'All swaps';
    return lower.charAt(0).toUpperCase() + lower.slice(1);
  };

  // Common Header Panel
  const renderAmberHeader = (headline: string) => (
    <View className="bg-brand-amber px-5 pb-8" style={{ paddingTop: insets.top + 10 }}>
      {/* Top greeting + Location / Filter */}
      <View className="flex-row justify-between items-center">
        <Text className="text-neutral-800 text-base font-medium">
          Hello, {profileName || 'Mark'}!
        </Text>
        <TouchableOpacity
          onPress={() => setShowLocationModal(true)}
          className="p-1"
        >
          <SlidersHorizontal size={20} color="#1C1C1E" />
        </TouchableOpacity>
      </View>

      {/* Headline */}
      <Text className="text-neutral-900 text-3xl font-extrabold tracking-tight mt-1 mb-5 text-left">
        {headline}
      </Text>

      {/* Scrollable Sub-Tabs */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-row">
        {categories.map((cat, i) => {
          const active = i === 0;
          return (
            <TouchableOpacity
              key={cat}
              className="mr-5 pb-2 relative"
            >
              <Text className={`text-sm tracking-wide ${active ? 'text-neutral-900 font-bold' : 'text-neutral-800/60 font-medium'}`}>
                {formatCategoryName(cat)}
              </Text>
              {active && (
                <View className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-neutral-900" />
              )}
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );

  if (segment === 'need') {
    return (
      <View className="flex-1 bg-brand-amber">
        {renderAmberHeader('Discover skill swaps')}

        {/* Dark container scrolling below */}
        <ScrollView
          className="flex-1 bg-brand-charcoal -mt-4 rounded-t-[32px] overflow-hidden"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingTop: 20, paddingBottom: 80 }}
        >
          <View className="px-5">
            {/* Stuck inputs card */}
            <Card className="p-5 mb-6 bg-[#1c1c1e] border-brand-border/30 rounded-3xl">
              <Text className="text-white text-base font-extrabold mb-1 text-left">Stuck on something?</Text>
              <Text className="text-zinc-400 text-[10px] mb-4 text-left font-semibold">
                Trade your skills for academic or creative help.
              </Text>

              <Text className="text-zinc-400 text-[10px] uppercase font-bold tracking-wider mb-2 text-left">
                I'm Stuck On...
              </Text>
              <View className="bg-brand-charcoal border border-brand-border rounded-xl px-3.5 py-2.5 flex-row items-center mb-4">
                <BookOpen size={16} color="#71717A" />
                <TextInput
                  placeholder="e.g. Discrete Math, Organic Chemistry"
                  placeholderTextColor="#52525B"
                  className="text-white text-xs ml-2.5 flex-1 text-left"
                />
              </View>

              <Text className="text-zinc-400 text-[10px] uppercase font-bold tracking-wider mb-2 text-left">
                I Can Trade...
              </Text>
              <View className="bg-brand-charcoal border border-brand-border rounded-xl px-3.5 py-2.5 flex-row items-center mb-5">
                <Layers size={16} color="#71717A" />
                <TextInput
                  placeholder="e.g. Figma Design, French lessons, Coffee"
                  placeholderTextColor="#52525B"
                  className="text-white text-xs ml-2.5 flex-1 text-left"
                />
              </View>

              <Button
                label="Find Best Swap Match"
                onPress={() => alert('Searching for swap matches...')}
                icon={<Search size={14} color="#000" />}
                className="w-full"
              />
            </Card>

            {/* Available experts */}
            <View className="flex-row justify-between items-center mb-4">
              <Text className="text-white font-extrabold text-xs uppercase tracking-wider">
                Available Experts
              </Text>
              <Badge label="12 ONLINE" variant="amber" />
            </View>

            {skillExperts.map((exp) => (
              <Card key={exp.id} className="mb-4 bg-[#1c1c1e] border-brand-border/30 rounded-3xl p-5">
                <View className="flex-row justify-between items-center mb-3">
                  <View className="flex-row items-center">
                    <Image source={{ uri: exp.avatar }} className="w-8 h-8 rounded-full object-cover" />
                    <View className="ml-2.5 items-start">
                      <Text className="text-white text-xs font-bold">{exp.name}</Text>
                      <Text className="text-zinc-400 text-[9px]">{exp.year}</Text>
                    </View>
                  </View>
                  <Badge label="Expert" variant="amber" className="px-2 py-0.5" />
                </View>

                <View className="space-y-1.5 mb-4 items-start">
                  <Text className="text-zinc-400 text-xs text-left">
                    <Text className="text-zinc-500 font-bold uppercase text-[9px]">Teaching: </Text>
                    {exp.teaching}
                  </Text>
                  <Text className="text-zinc-400 text-xs text-left">
                    <Text className="text-zinc-500 font-bold uppercase text-[9px]">Wants: </Text>
                    {exp.wants}
                  </Text>
                </View>

                <View className="flex-row space-x-2.5">
                  <TouchableOpacity
                    onPress={() => setScreen('chat-view')}
                    className="flex-1 bg-brand-charcoal border border-brand-border py-2.5 rounded-xl items-center justify-center"
                  >
                    <Text className="text-zinc-400 text-xs font-bold">Chat First</Text>
                  </TouchableOpacity>
                  <Button
                    label="Request Swap"
                    onPress={() => alert('Proposal Swap request sent.')}
                    className="flex-1 py-2.5"
                  />
                </View>
              </Card>
            ))}
          </View>
        </ScrollView>
      </View>
    );
  }

  // Provider View (Expert Dash Mode)
  return (
    <View className="flex-1 bg-brand-amber">
      {renderAmberHeader('My Swap Matches')}

      {/* Dark container scrolling below */}
      <ScrollView
        className="flex-1 bg-brand-charcoal -mt-4 rounded-t-[32px] overflow-hidden"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingTop: 24, paddingBottom: 40 }}
      >
        <View className="px-5">
          <Card className="mb-6 p-5 bg-[#1c1c1e] border-brand-border/30 rounded-3xl">
            <Text className="text-white text-base font-extrabold mb-1 text-left">Share Your Expertise</Text>
            <Text className="text-zinc-400 text-[10px] mb-4 text-left leading-normal">
              List a new skill and help others while earning campus reputation points.
            </Text>
            <TouchableOpacity
              onPress={() => setScreen('expert-dashboard')}
              className="bg-brand-amber px-4 py-2.5 rounded-xl self-start flex-row items-center"
            >
              <Text className="text-black font-extrabold text-xs">List My Skill</Text>
            </TouchableOpacity>
          </Card>

          <Text className="text-white font-extrabold text-xs uppercase tracking-wider mb-4 text-left">
            My Active Skills
          </Text>
          <View className="flex-row space-x-3 mb-6">
            {['Python', 'UI Design'].map((skill, index) => (
              <View
                key={index}
                className="bg-[#1c1c1e] border border-brand-border/30 px-4 py-3 rounded-2xl flex-row items-center"
              >
                <Check size={14} color="#F2AA42" />
                <Text className="text-white text-xs font-bold ml-2">{skill}</Text>
              </View>
            ))}
          </View>

          <View className="flex-row justify-between items-center mb-4">
            <Text className="text-white font-extrabold text-xs uppercase tracking-wider">
              Matches For You
            </Text>
            <Badge label="3 NEW" variant="accent" />
          </View>

          {skillMatches.map((item) => (
            <Card key={item.id} className="mb-4 bg-[#1c1c1e] border-brand-border/30 rounded-3xl p-5">
              <View className="flex-row justify-between items-center mb-3">
                <View className="flex-row items-center">
                  <Image source={{ uri: item.avatar }} className="w-8 h-8 rounded-full object-cover" />
                  <View className="ml-2.5 items-start">
                    <Text className="text-white text-xs font-bold">{item.name}</Text>
                    <Text className="text-zinc-400 text-[9px]">{item.hostel}</Text>
                  </View>
                </View>
                <Text className="text-zinc-400 text-[10px]">{item.time}</Text>
              </View>

              <Text className="text-white text-sm font-extrabold mb-1 text-left">
                Help needed:{' '}
                <Text className="text-brand-amber font-bold">{item.need}</Text>
              </Text>

              <View className="bg-brand-charcoal border border-brand-border px-3.5 py-2.5 rounded-xl mb-4 mt-2.5 items-start">
                <Text className="text-zinc-400 text-[8px] uppercase font-extrabold tracking-wider text-left">
                  Willing to Trade:
                </Text>
                <Text className="text-brand-amber text-xs font-bold mt-1 uppercase text-left">
                  {item.trade}
                </Text>
              </View>

              <View className="flex-row space-x-2.5">
                <TouchableOpacity
                  onPress={() => setScreen('chat-view')}
                  className="flex-1 bg-brand-charcoal border border-brand-border py-2.5 rounded-xl items-center justify-center"
                >
                  <Text className="text-zinc-400 text-xs font-bold">Chat</Text>
                </TouchableOpacity>
                <Button
                  label="Accept Swap"
                  onPress={() => alert('Proposal Swap accepted!')}
                  className="flex-1 py-2.5"
                />
              </View>
            </Card>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}
export default SkillSwapScreen;

