import React, { useState, useRef } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { X, Heart, Share2, ArrowRight, Shield, ArrowDown, ArrowUp } from 'lucide-react-native';
import { useAppContext } from '../../context/app-context';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';

export function RentalCalendarScreen() {
  const { selectedRental, goBack, setScreen } = useAppContext();
  const [selectedDates, setSelectedDates] = useState<number[]>([]);
  const scrollRef = useRef<ScrollView>(null);
  const [isAtBottom, setIsAtBottom] = useState(false);

  if (!selectedRental) return null;

  const bookedDates = [12, 13]; // Simulated booked dates
  const totalDays = selectedDates.length;
  const rate = selectedRental.pricePerDay;
  const serviceFee = 15;
  const totalPayable = rate * totalDays + (totalDays > 0 ? serviceFee : 0);
  const originalPricePerDay = Math.round(rate * 1.3);

  const toggleDate = (day: number) => {
    if (selectedDates.includes(day)) {
      setSelectedDates(selectedDates.filter((d) => d !== day));
    } else {
      setSelectedDates([...selectedDates, day].sort((a, b) => a - b));
    }
  };

  const getSpecs = () => {
    const title = selectedRental.title.toLowerCase();
    const cat = selectedRental.category.toLowerCase();

    if (cat.includes('academic') || title.includes('calculator')) {
      return ['Casio Approved', 'Battery Incl.', 'Immediate Pick'];
    }
    if (cat.includes('utility') || title.includes('induction')) {
      return ['Cleaned', 'High Quality', 'Safe Exchange'];
    }
    if (cat.includes('electronic') || title.includes('printer')) {
      return ['Wireless', 'Quick Print', 'All Inks'];
    }
    return ['Verified Asset', 'Dorm Pickup', 'Fully Functional'];
  };

  const handleScroll = (event: any) => {
    const offsetY = event.nativeEvent.contentOffset.y;
    if (offsetY > 120) {
      setIsAtBottom(true);
    } else {
      setIsAtBottom(false);
    }
  };

  const handleScrollIndicatorPress = () => {
    if (isAtBottom) {
      scrollRef.current?.scrollTo({ y: 0, animated: true });
    } else {
      scrollRef.current?.scrollToEnd({ animated: true });
    }
  };

  const specs = getSpecs();

  return (
    <View className="flex-1 bg-brand-charcoal w-full relative">
      <ScrollView
        ref={scrollRef}
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 0 }}
        showsVerticalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
      >
        {/* Large Asset Image Container */}
        <View className="relative h-[360px] bg-brand-charcoal w-full">
          <Image
            source={{ uri: selectedRental.image }}
            className="w-full h-full object-cover"
          />
          
          {/* Top Left Close (X) Action */}
          <SafeAreaView edges={['top']} className="absolute top-4 left-4 z-10">
            <TouchableOpacity onPress={goBack} className="p-2">
              <X size={26} color="#F2AA42" />
            </TouchableOpacity>
          </SafeAreaView>

          {/* Floating Vertical Actions on the Right */}
          <SafeAreaView edges={['top']} className="absolute top-4 right-4 z-10 flex-col space-y-4 items-center">
            <TouchableOpacity className="w-11 h-11 bg-black/60 rounded-full border border-zinc-800 items-center justify-center shadow-lg">
              <Share2 size={18} color="#F2AA42" />
            </TouchableOpacity>
            <TouchableOpacity className="w-11 h-11 bg-black/60 rounded-full border border-zinc-800 items-center justify-center shadow-lg">
              <Heart size={18} color="#F2AA42" />
            </TouchableOpacity>
          </SafeAreaView>

          {/* Slider Pagination Indicator Dots */}
          <View className="absolute bottom-12 left-0 right-0 flex-row justify-center space-x-2.5">
            {[1, 2, 3, 4].map((dot, i) => (
              <View
                key={i}
                className={`w-2.5 h-2.5 rounded-full ${
                  i === 0 ? 'bg-brand-amber' : 'bg-black/60'
                }`}
              />
            ))}
          </View>
        </View>

        {/* Content Body / Detail Card */}
        <View className="px-6 pt-8 pb-40 bg-[#1c1c1e] rounded-t-[32px] -mt-8 w-full min-h-[600px] border-t border-zinc-800/40">
          {/* Title & Bestseller Badge */}
          <View className="flex-row justify-between items-start mb-2">
            <Text className="text-2xl font-black text-white text-left flex-1 mr-4" numberOfLines={2}>
              {selectedRental.title}
            </Text>
            <View className="bg-black border border-brand-amber/30 px-3.5 py-1.5 rounded-full">
              <Text className="text-[10px] font-black text-brand-amber uppercase tracking-wider">
                Bestseller
              </Text>
            </View>
          </View>

          {/* Subtitle */}
          <Text className="text-zinc-400 text-sm font-semibold mb-4 text-left">
            {selectedRental.category} • {selectedRental.hostel}
          </Text>

          {/* Price Layout */}
          <View className="flex-row items-baseline mb-4">
            <Text className="text-brand-amber text-sm line-through mr-3 font-semibold">
              ₹{originalPricePerDay}/Day
            </Text>
            <Text className="text-2xl font-black text-[#E05A47]">
              ₹{rate}/Day
            </Text>
          </View>

          {/* Divider */}
          <View className="h-[1px] bg-zinc-800/60 my-4 w-full" />

          {/* Specification Tags */}
          <View className="flex-row flex-wrap gap-2.5 my-2">
            {specs.map((spec, i) => (
              <View key={i} className="px-4 py-2 bg-black/40 border border-zinc-800/50 rounded-full">
                <Text className="text-white text-xs font-semibold">{spec}</Text>
              </View>
            ))}
          </View>

          {/* Divider */}
          <View className="h-[1px] bg-zinc-800/60 my-4 w-full" />

          {/* Calendar Widget */}
          <Card className="p-5 mb-6 bg-zinc-900 border border-zinc-800/40 rounded-2xl">
            <View className="flex-row justify-between items-center mb-4">
              <Text className="text-white font-bold text-base">October 2026</Text>
              <Text className="text-zinc-400 text-xs">Pick your rental window</Text>
            </View>

            <View className="flex-row justify-between mb-2">
              {['MO', 'TU', 'WE', 'TH', 'FR', 'SA', 'SU'].map((day) => (
                <Text key={day} className="text-zinc-500 text-center w-8 text-xs font-semibold">
                  {day}
                </Text>
              ))}
            </View>

            <View className="flex-row flex-wrap justify-between gap-y-2">
              {Array.from({ length: 31 }, (_, i) => {
                const day = i + 1;
                const isBooked = bookedDates.includes(day);
                const isSelected = selectedDates.includes(day);

                return (
                  <TouchableOpacity
                    key={day}
                    disabled={isBooked}
                    onPress={() => toggleDate(day)}
                    className={`w-8 h-8 rounded-full items-center justify-center ${
                  isBooked
                        ? 'bg-zinc-855/40 border border-transparent'
                        : isSelected
                        ? 'bg-brand-amber'
                        : 'bg-zinc-950 border border-zinc-800'
                    }`}
                  >
                    <Text
                      className={`text-xs font-bold ${
                        isBooked ? 'text-zinc-700 line-through' : isSelected ? 'text-black' : 'text-zinc-400'
                      }`}
                    >
                      {day}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            <View className="flex-row justify-start space-x-4 mt-5 pt-4 border-t border-zinc-800/40">
              <View className="flex-row items-center space-x-1.5">
                <View className="w-2.5 h-2.5 bg-brand-amber rounded-full" />
                <Text className="text-zinc-500 text-[10px] uppercase font-bold tracking-wider">
                  Selection
                </Text>
              </View>
              <View className="flex-row items-center space-x-1.5">
                <View className="w-2.5 h-2.5 bg-zinc-800 rounded-full" />
                <Text className="text-zinc-500 text-[10px] uppercase font-bold tracking-wider">
                  Booked
                </Text>
              </View>
              {totalDays > 0 && (
                <View className="ml-auto bg-brand-amber/15 px-2.5 py-0.5 rounded">
                  <Text className="text-brand-amber text-[10px] font-bold">{totalDays} Days Selected</Text>
                </View>
              )}
            </View>
          </Card>

          {/* Security Deposit Info */}
          <View className="bg-zinc-900 border border-zinc-800/40 p-4 rounded-2xl flex-row items-start mb-6">
            <Shield size={18} color="#F2AA42" style={{ marginTop: 2 }} />
            <View className="ml-3 flex-1 items-start">
              <View className="flex-row justify-between items-center w-full">
                <Text className="text-brand-amber text-xs font-bold">Security Deposit</Text>
                <Text className="text-brand-amber text-xs font-black">₹{selectedRental.securityDeposit}</Text>
              </View>
              <Text className="text-zinc-400 text-[10px] mt-1 leading-normal text-left">
                This amount is held as a guarantee against damages or delays. It will be{' '}
                <Text className="text-[#E05A47] font-semibold">100% refunded</Text> automatically to your wallet within 24 hours of returning the item.
              </Text>
            </View>
          </View>

          {/* Pricing breakdowns */}
          <Card className="mb-6 p-4 bg-zinc-900 border border-zinc-800/40 rounded-2xl">
            <View className="flex-row justify-between mb-2">
              <Text className="text-zinc-400 text-xs">Rental Rate</Text>
              <Text className="text-white text-xs font-bold">
                ₹{rate} x {totalDays} Days
              </Text>
            </View>
            <View className="flex-row justify-between mb-3.5">
              <Text className="text-zinc-400 text-xs">Service Fee</Text>
              <Text className="text-white text-xs font-bold">
                ₹{totalDays > 0 ? serviceFee : 0}
              </Text>
            </View>
            <View className="border-t border-zinc-850 pt-3 flex-row justify-between items-center">
              <Text className="text-white font-bold text-sm">Total Payable</Text>
              <Text className="text-[#E05A47] text-base font-black">₹{totalPayable}</Text>
            </View>
          </Card>
        </View>
      </ScrollView>

      {/* Floating Scroll Indicator Down/Up Arrow */}
      <View className="absolute bottom-20 left-0 right-0 items-center justify-center z-20 pointer-events-none">
        <TouchableOpacity
          onPress={handleScrollIndicatorPress}
          className="w-12 h-12 bg-black rounded-full items-center justify-center border border-brand-amber/20 shadow-xl pointer-events-auto"
        >
          {isAtBottom ? (
            <ArrowUp size={20} color="#F2AA42" />
          ) : (
            <ArrowDown size={20} color="#F2AA42" />
          )}
        </TouchableOpacity>
      </View>

      {/* Action footer */}
      <SafeAreaView edges={['bottom']} className="absolute bottom-0 left-0 right-0 bg-zinc-950/90 border-t border-zinc-850 py-3.5 px-5 w-full">
        <Button
          label="Confirm Rental Window"
          disabled={totalDays === 0}
          onPress={() => {
            Alert.alert('Rental Confirmed', 'Rental window successfully booked!');
            setScreen('dashboard');
          }}
          icon={<ArrowRight size={16} color="#000" />}
          className="w-full"
        />
      </SafeAreaView>
    </View>
  );
}
export default RentalCalendarScreen;
