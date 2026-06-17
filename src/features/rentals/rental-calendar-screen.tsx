import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, ArrowRight, Shield } from 'lucide-react-native';
import { useAppContext } from '../../context/app-context';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';

export function RentalCalendarScreen() {
  const { selectedRental, goBack, setScreen } = useAppContext();
  const [selectedDates, setSelectedDates] = useState<number[]>([]);

  if (!selectedRental) return null;

  const bookedDates = [12, 13]; // Simulated booked dates
  const totalDays = selectedDates.length;
  const rate = selectedRental.pricePerDay;
  const serviceFee = 15;
  const totalPayable = rate * totalDays + (totalDays > 0 ? serviceFee : 0);

  const toggleDate = (day: number) => {
    if (selectedDates.includes(day)) {
      setSelectedDates(selectedDates.filter((d) => d !== day));
    } else {
      setSelectedDates([...selectedDates, day].sort((a, b) => a - b));
    }
  };

  return (
    <View className="flex-1 bg-brand-charcoal w-full">
      <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 100 }} showsVerticalScrollIndicator={false}>
        <SafeAreaView edges={['top']} className="px-5 pt-4">
          <View className="flex-row justify-between items-center mb-6">
            <TouchableOpacity
              onPress={goBack}
              className="w-10 h-10 bg-brand-card border border-brand-border rounded-xl items-center justify-center"
            >
              <ArrowLeft size={18} color="#FFF" />
            </TouchableOpacity>
            <Text className="text-white font-bold text-base">Rental Calendar</Text>
            <View className="w-10" />
          </View>

          {/* Asset Info Card */}
          <Card className="flex-row items-center mb-6 w-full">
            <Image source={{ uri: selectedRental.image }} className="w-16 h-16 rounded-xl object-cover" />
            <View className="ml-3 flex-1 items-start">
              <Text className="text-white text-base font-bold text-left">{selectedRental.title}</Text>
              <Text className="text-zinc-400 text-xs mt-0.5 text-left">
                ₹{selectedRental.pricePerDay}/Day • Security: ₹{selectedRental.securityDeposit}
              </Text>
            </View>
          </Card>

          {/* Calendar Widget */}
          <Card className="p-5 mb-6">
            <View className="flex-row justify-between items-center mb-4">
              <Text className="text-white font-bold text-base">October 2026</Text>
              <Text className="text-zinc-550 text-xs">Pick your rental window</Text>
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
                        ? 'bg-brand-gray/30 border border-transparent'
                        : isSelected
                        ? 'bg-brand-gold'
                        : 'bg-brand-charcoal border border-brand-border'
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

            <View className="flex-row justify-start space-x-4 mt-5 pt-4 border-t border-brand-border/40">
              <View className="flex-row items-center space-x-1.5">
                <View className="w-2.5 h-2.5 bg-brand-gold rounded-full" />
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
                <View className="ml-auto bg-brand-gold/15 px-2 py-0.5 rounded">
                  <Text className="text-brand-gold text-[10px] font-bold">{totalDays} Days Selected</Text>
                </View>
              )}
            </View>
          </Card>

          {/* Security Deposit Info */}
          <View className="bg-brand-card/40 border border-brand-border p-4 rounded-2xl flex-row items-start mb-6">
            <Shield size={18} color="#DF9B31" style={{ marginTop: 2 }} />
            <View className="ml-3 flex-1 items-start">
              <View className="flex-row justify-between items-center w-full">
                <Text className="text-brand-gold text-xs font-bold">Security Deposit</Text>
                <Text className="text-brand-gold text-xs font-black">₹{selectedRental.securityDeposit}</Text>
              </View>
              <Text className="text-zinc-500 text-[10px] mt-1 leading-normal text-left">
                This amount is held as a guarantee against damages or delays. It will be{' '}
                <Text className="text-brand-red font-semibold">100% refunded</Text> automatically to your wallet within 24 hours of returning the item.
              </Text>
            </View>
          </View>

          {/* Pricing breakdowns */}
          <Card className="mb-6 p-4">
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
            <View className="border-t border-brand-border/40 pt-3 flex-row justify-between items-center">
              <Text className="text-white font-bold text-sm">Total Payable</Text>
              <Text className="text-brand-red text-base font-black">₹{totalPayable}</Text>
            </View>
          </Card>
        </SafeAreaView>
      </ScrollView>

      {/* Action footer */}
      <SafeAreaView edges={['bottom']} className="absolute bottom-0 left-0 right-0 bg-brand-charcoal/90 border-t border-brand-border py-3.5 px-5 w-full">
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
