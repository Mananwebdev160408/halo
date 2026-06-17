import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { X, Check } from 'lucide-react-native';
import { useAppContext } from '../../context/app-context';

export function LocationModal() {
  const { selectedHostel, setSelectedHostel, showLocationModal, setShowLocationModal } = useAppContext();

  if (!showLocationModal) return null;

  const hostels = ['SR Hostel', 'Krishna', 'Gandhi', 'Visva', 'New Hostel'];

  return (
    <View className="absolute inset-0 bg-black/80 justify-center items-center px-6 z-50 w-full h-full">
      <View className="w-full bg-brand-card border border-brand-border p-6 rounded-3xl shadow-2xl">
        <View className="flex-row justify-between items-center mb-4">
          <Text className="text-white text-lg font-bold text-left">Select Hostel Location</Text>
          <TouchableOpacity onPress={() => setShowLocationModal(false)}>
            <X size={20} color="#71717A" />
          </TouchableOpacity>
        </View>
        <Text className="text-zinc-500 text-xs mb-4 text-left">
          Switching locations changes the filtering for nearby marketplace and gig listings.
        </Text>
        <View className="space-y-2.5">
          {hostels.map((h) => {
            const isSelected = selectedHostel === h;
            return (
              <TouchableOpacity
                key={h}
                onPress={() => {
                  setSelectedHostel(h);
                  setShowLocationModal(false);
                }}
                className={`w-full py-3 px-4 rounded-xl border flex-row justify-between items-center ${
                  isSelected ? 'border-brand-gold bg-brand-gold/5' : 'border-brand-border bg-brand-charcoal'
                }`}
              >
                <Text className={`text-sm font-bold ${isSelected ? 'text-brand-gold' : 'text-zinc-350'}`}>
                  {h}
                </Text>
                {isSelected && <Check size={16} color="#DF9B31" />}
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    </View>
  );
}
export default LocationModal;
