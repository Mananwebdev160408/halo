import React from 'react';
import { View, Text, TextInput, ScrollView, TouchableOpacity, Image } from 'react-native';
import { Search, SlidersHorizontal, MapPin, Clock, Info, TrendingUp, Layers, Briefcase, User } from 'lucide-react-native';
import { useAppContext } from '../../context/app-context';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';

export function RentalsFeedScreen() {
  const {
    segment,
    rentalItems,
    rentalFilter,
    setRentalFilter,
    setSelectedRental,
    setScreen,
  } = useAppContext();

  const categories = ['All', 'Academic', 'Utility', 'Electronics'];

  // Filter rentals
  const filteredRentals = rentalItems.filter(
    (item) => rentalFilter === 'All' || item.category === rentalFilter
  );

  if (segment === 'need') {
    return (
      <ScrollView className="flex-1 bg-brand-charcoal px-5 pt-4" showsVerticalScrollIndicator={false}>
        {/* Search */}
        <View className="flex-row space-x-2.5 mb-5">
          <View className="flex-1 bg-brand-card border border-brand-border rounded-xl px-3.5 py-2 flex-row items-center">
            <Search size={16} color="#71717A" />
            <TextInput
              placeholder="Search rentals..."
              placeholderTextColor="#71717A"
              className="text-white text-xs ml-2 flex-1 text-left"
            />
          </View>
          <TouchableOpacity className="w-11 h-11 bg-brand-card border border-brand-border rounded-xl items-center justify-center">
            <SlidersHorizontal size={16} color="#FFF" />
          </TouchableOpacity>
        </View>

        {/* Category Filters */}
        <View className="flex-row space-x-2 mb-5">
          {categories.map((cat) => {
            const active = rentalFilter === cat;
            return (
              <TouchableOpacity
                key={cat}
                onPress={() => setRentalFilter(cat)}
                className={`px-4 py-2 rounded-full border ${
                  active ? 'border-brand-gold bg-brand-gold/10' : 'border-brand-border bg-brand-card'
                }`}
              >
                <Text className={`text-[10px] font-bold ${active ? 'text-brand-gold' : 'text-zinc-400'}`}>
                  {cat}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Security Warning */}
        <Card className="flex-row items-center mb-6 p-4">
          <Info size={16} color="#DF9B31" />
          <Text className="text-zinc-400 text-[10px] ml-3 flex-1 text-left leading-normal">
            A small security deposit is held for high-value items like calculators and induction plates.
          </Text>
        </Card>

        <Text className="text-white font-extrabold text-xs uppercase tracking-wider mb-4 text-left">
          Recommended For You
        </Text>

        {filteredRentals.map((item) => (
          <TouchableOpacity
            key={item.id}
            onPress={() => {
              setSelectedRental(item);
              setScreen('rental-calendar');
            }}
            className="bg-brand-card border border-brand-border p-4 rounded-3xl flex-row items-center mb-4"
          >
            <Image source={{ uri: item.image }} className="w-16 h-16 rounded-2xl object-cover" />
            <View className="ml-3 flex-1 items-start">
              <Text className="text-white font-extrabold text-sm text-left">{item.title}</Text>
              <View className="flex-row items-center space-x-1 mt-1">
                <MapPin size={10} color="#71717A" />
                <Text className="text-zinc-500 text-[10px]">{item.hostel}</Text>
                <Text className="text-zinc-700">•</Text>
                <Clock size={10} color="#71717A" />
                <Text className="text-brand-gold text-[10px] font-semibold">{item.status}</Text>
              </View>
            </View>
            <View className="items-end">
              <View className="bg-brand-charcoal border border-brand-border px-3 py-1.5 rounded-xl">
                <Text className="text-brand-red text-xs font-black">₹{item.pricePerDay}/Day</Text>
              </View>
              <Text className="text-zinc-550 text-[8px] mt-1 uppercase font-bold tracking-wider">
                {item.category}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    );
  }

  // Provider View (Renting out listings)
  return (
    <ScrollView className="flex-1 bg-brand-charcoal px-5 pt-4" showsVerticalScrollIndicator={false}>
      {/* Stats grid */}
      <View className="flex-row flex-wrap justify-between gap-y-4 mb-6">
        <View className="w-[48%] bg-brand-card border border-brand-border p-4 rounded-3xl">
          <TrendingUp size={16} color="#DF9B31" />
          <Text className="text-zinc-500 text-[10px] font-bold uppercase mt-2 text-left">Active Revenue</Text>
          <Text className="text-white text-xl font-black mt-1 text-left">₹1,240</Text>
        </View>
        <View className="w-[48%] bg-brand-card border border-brand-border p-4 rounded-3xl">
          <Layers size={16} color="#DF9B31" />
          <Text className="text-zinc-500 text-[10px] font-bold uppercase mt-2 text-left">Total Assets</Text>
          <Text className="text-white text-xl font-black mt-1 text-left">12</Text>
        </View>
        <View className="w-[48%] bg-brand-card border border-brand-border p-4 rounded-3xl">
          <Briefcase size={16} color="#DF9B31" />
          <Text className="text-zinc-500 text-[10px] font-bold uppercase mt-2 text-left">Fastest Mover</Text>
          <Text className="text-white text-base font-black mt-1 text-left">Cycles</Text>
        </View>
        <View className="w-[48%] bg-brand-card border border-brand-border p-4 rounded-3xl">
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
              <User size={16} color="#DF9B31" />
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
    </ScrollView>
  );
}
export default RentalsFeedScreen;
