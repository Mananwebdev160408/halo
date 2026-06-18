import React from 'react';
import { View, Text, TextInput, ScrollView, TouchableOpacity, Image } from 'react-native';
import { Search, SlidersHorizontal, MapPin, Clock, Info, TrendingUp, Layers, Briefcase, User } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAppContext } from '../../context/app-context';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';

export function RentalsFeedScreen() {
  const {
    profileName,
    setShowLocationModal,
    segment,
    rentalItems,
    rentalFilter,
    setRentalFilter,
    setSelectedRental,
    setScreen,
    filterHostel,
  } = useAppContext();

  const insets = useSafeAreaInsets();
  const categories = ['ALL', 'ACADEMIC', 'UTILITY', 'ELECTRONICS'];

  const formatCategoryName = (name: string) => {
    const lower = name.toLowerCase();
    if (lower === 'all') return 'All';
    return lower.charAt(0).toUpperCase() + lower.slice(1);
  };

  // Filter rentals
  const filteredRentals = rentalItems
    .filter((item) => rentalFilter === 'ALL' || item.category.toUpperCase() === rentalFilter)
    .filter((item) => {
      if (filterHostel === 'All' || !filterHostel) return true;
      return item.hostel.toLowerCase().includes(filterHostel.toLowerCase()) || filterHostel.toLowerCase().includes(item.hostel.toLowerCase());
    });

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
        {categories.map((cat) => {
          const active = rentalFilter === cat;
          return (
            <TouchableOpacity
              key={cat}
              onPress={() => setRentalFilter(cat)}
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
        {renderAmberHeader('Discover our gear')}

        {/* Dark container scrolling below */}
        <ScrollView
          className="flex-1 bg-brand-charcoal -mt-4 rounded-t-[32px] overflow-hidden"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingTop: 20, paddingBottom: 80 }}
        >
          {/* Search Bar */}
          <View className="flex-row px-5 mb-5">
            <View className="flex-1 bg-brand-card border border-brand-border rounded-2xl px-3.5 py-2.5 flex-row items-center">
              <Search size={16} color="#71717A" />
              <TextInput
                placeholder="Search rentals..."
                placeholderTextColor="#71717A"
                className="text-white text-xs ml-2 flex-1 text-left"
              />
            </View>
          </View>

          <View className="px-5">
            {/* Security Warning */}
            <Card className="flex-row items-center mb-6 p-4">
              <Info size={16} color="#F2AA42" />
              <Text className="text-zinc-400 text-[10px] ml-3 flex-1 text-left leading-normal">
                A small security deposit is held for high-value items like calculators and induction plates.
              </Text>
            </Card>

            <Text className="text-white font-extrabold text-xs uppercase tracking-wider mb-4 text-left">
              Recommended For You
            </Text>

            {/* Grid List matching the screenshot style */}
            <View className="flex-row flex-wrap justify-between gap-y-4">
              {filteredRentals.map((item, idx) => {
                const isFullWidth = idx % 3 === 2; // Every third item is full width (like Moyar Grey)

                if (isFullWidth) {
                  return (
                    <TouchableOpacity
                      key={item.id}
                      onPress={() => {
                        setSelectedRental(item);
                        setScreen('rental-calendar');
                      }}
                      className="w-full bg-[#1c1c1e] border border-brand-border/30 rounded-[32px] p-5 mb-2 overflow-hidden"
                    >
                      <View className="flex-row justify-between items-start mb-3">
                        <View className="items-start">
                          <Text className="text-white font-black text-sm text-left">{item.title}</Text>
                          <Text className="text-brand-amber font-extrabold text-xs mt-1">₹{item.pricePerDay}/Day</Text>
                          <View className="flex-row items-center space-x-1 mt-1">
                            <MapPin size={9} color="#71717A" />
                            <Text className="text-zinc-400 text-[9px]">{item.hostel}</Text>
                          </View>
                        </View>
                        <View className="bg-black px-4 py-1.5 rounded-full border border-brand-amber/30">
                          <Text className="text-brand-amber text-[9px] font-black uppercase tracking-wider">{item.status}</Text>
                        </View>
                      </View>
                      <View className="h-44 w-full bg-zinc-900/40 rounded-2xl relative overflow-hidden flex items-center justify-center">
                        <Image source={{ uri: item.image }} className="w-full h-full object-cover" />
                      </View>
                    </TouchableOpacity>
                  );
                }

                return (
                  <TouchableOpacity
                    key={item.id}
                    onPress={() => {
                      setSelectedRental(item);
                      setScreen('rental-calendar');
                    }}
                    className="w-[48%] bg-[#1c1c1e] border border-brand-border/30 rounded-[32px] p-4 mb-2 overflow-hidden justify-between min-h-[220px]"
                  >
                    <View className="items-start mb-3">
                      <Text className="text-white font-black text-xs text-left" numberOfLines={1}>
                        {item.title}
                      </Text>
                      <Text className="text-brand-amber font-extrabold text-[11px] mt-1">
                        ₹{item.pricePerDay}/Day
                      </Text>
                      <View className="flex-row items-center mt-1 w-full">
                        <MapPin size={8} color="#71717A" />
                        <Text className="text-zinc-400 text-[8px] ml-1" numberOfLines={1}>{item.hostel}</Text>
                      </View>
                    </View>
                    <View className="h-28 bg-zinc-900/40 rounded-2xl relative overflow-hidden flex items-center justify-center">
                      <Image source={{ uri: item.image }} className="w-full h-full object-cover" />
                    </View>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        </ScrollView>
      </View>
    );
  }

  // Provider View (Renting out listings)
  return (
    <View className="flex-1 bg-brand-amber">
      {renderAmberHeader('My Rental Listings')}

      {/* Dark container scrolling below */}
      <ScrollView
        className="flex-1 bg-brand-charcoal -mt-4 rounded-t-[32px] overflow-hidden"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingTop: 24, paddingBottom: 40 }}
      >
        <View className="px-5">
          {/* Stats grid */}
          <View className="flex-row flex-wrap justify-between gap-y-4 mb-6">
            <View className="w-[48%] bg-[#1c1c1e] border border-brand-border/30 p-4 rounded-3xl">
              <TrendingUp size={16} color="#F2AA42" />
              <Text className="text-zinc-500 text-[10px] font-bold uppercase mt-2 text-left">Active Revenue</Text>
              <Text className="text-white text-xl font-black mt-1 text-left">₹1,240</Text>
            </View>
            <View className="w-[48%] bg-[#1c1c1e] border border-brand-border/30 p-4 rounded-3xl">
              <Layers size={16} color="#F2AA42" />
              <Text className="text-zinc-500 text-[10px] font-bold uppercase mt-2 text-left">Total Assets</Text>
              <Text className="text-white text-xl font-black mt-1 text-left">12</Text>
            </View>
            <View className="w-[48%] bg-[#1c1c1e] border border-brand-border/30 p-4 rounded-3xl">
              <Briefcase size={16} color="#F2AA42" />
              <Text className="text-zinc-500 text-[10px] font-bold uppercase mt-2 text-left">Fastest Mover</Text>
              <Text className="text-white text-base font-black mt-1 text-left">Cycles</Text>
            </View>
            <View className="w-[48%] bg-[#1c1c1e] border border-brand-border/30 p-4 rounded-3xl">
              <Info size={16} color="#E05A47" />
              <Text className="text-zinc-500 text-[10px] font-bold uppercase mt-2 text-left">Overdue Alerts</Text>
              <Text className="text-brand-red text-base font-black mt-1 text-left">0</Text>
            </View>
          </View>

          <Text className="text-white font-extrabold text-xs uppercase tracking-wider mb-4 text-left">
            Active Rentals
          </Text>

          {[
            { title: 'Scientific Calculator', name: 'Anjali Gupta', time: '5h 12m' },
            { title: 'Mountain Bike', name: 'Vikram Singh', time: '1h 20m' },
          ].map((item, idx) => (
            <Card
              key={idx}
              className="flex-row items-center justify-between mb-3.5"
            >
              <View className="flex-row items-center">
                <View className="w-10 h-10 rounded-full bg-brand-charcoal border border-brand-border items-center justify-center">
                  <User size={16} color="#F2AA42" />
                </View>
                <View className="ml-3 items-start">
                  <Text className="text-white font-bold text-sm">{item.title}</Text>
                  <Text className="text-zinc-500 text-[10px]">Borrowed by {item.name}</Text>
                </View>
              </View>
              <View className="bg-brand-red/10 border border-brand-red/20 px-3 py-1.5 rounded-xl flex-row items-center">
                <Clock size={10} color="#E05A47" />
                <Text className="text-brand-red text-[10px] font-black ml-1.5">{item.time}</Text>
              </View>
            </Card>
          ))}

          <TouchableOpacity
            onPress={() => setScreen('rental-manager')}
            className="w-full bg-brand-card border border-brand-border py-3.5 rounded-2xl items-center justify-center mt-4"
          >
            <Text className="text-white font-bold text-xs">List a New Asset</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}
export default RentalsFeedScreen;

