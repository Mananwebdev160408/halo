import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, TextInput, ScrollView } from 'react-native';
import { X, Check } from 'lucide-react-native';
import { useAppContext } from '../../context/app-context';

export function LocationModal() {
  const {
    filterHostel,
    setFilterHostel,
    sortBy,
    setSortBy,
    minPrice,
    setMinPrice,
    maxPrice,
    setMaxPrice,
    showLocationModal,
    setShowLocationModal,
  } = useAppContext();

  // Local state for editing in modal
  const [localHostel, setLocalHostel] = useState(filterHostel);
  const [localSortBy, setLocalSortBy] = useState(sortBy);
  const [localMinPrice, setLocalMinPrice] = useState(minPrice);
  const [localMaxPrice, setLocalMaxPrice] = useState(maxPrice);

  // Sync state when modal becomes visible
  useEffect(() => {
    if (showLocationModal) {
      setLocalHostel(filterHostel);
      setLocalSortBy(sortBy);
      setLocalMinPrice(minPrice);
      setLocalMaxPrice(maxPrice);
    }
  }, [showLocationModal]);

  if (!showLocationModal) return null;

  const hostels = ['All', 'SR Hostel', 'Krishna', 'Gandhi', 'Visva', 'New Hostel'];
  const sortOptions = [
    { label: 'Newest First', value: 'newest' },
    { label: 'Price: Low to High', value: 'price-low' },
    { label: 'Price: High to Low', value: 'price-high' },
    { label: 'Seller Rating', value: 'rating' },
  ];

  const handleApply = () => {
    setFilterHostel(localHostel);
    setSortBy(localSortBy);
    setMinPrice(localMinPrice);
    setMaxPrice(localMaxPrice);
    setShowLocationModal(false);
  };

  const handleReset = () => {
    setLocalHostel('All');
    setLocalSortBy('newest');
    setLocalMinPrice('');
    setLocalMaxPrice('');
  };

  return (
    <View className="absolute inset-0 bg-black/80 justify-center items-center px-6 z-50 w-full h-full">
      <View className="w-full bg-brand-card border border-brand-border p-6 rounded-3xl shadow-2xl max-h-[90%]">
        {/* Header */}
        <View className="flex-row justify-between items-center mb-4">
          <Text className="text-white text-lg font-black text-left">Filter & Sort Options</Text>
          <TouchableOpacity onPress={() => setShowLocationModal(false)} className="p-1">
            <X size={22} color="#71717A" />
          </TouchableOpacity>
        </View>

        <ScrollView showsVerticalScrollIndicator={false} className="space-y-5" style={{ maxHeight: 380 }}>
          {/* Section 1: Sort Options */}
          <View className="items-start w-full">
            <Text className="text-zinc-400 text-xs font-bold uppercase tracking-wider mb-2.5">
              Sort By
            </Text>
            <View className="flex-row flex-wrap gap-2 w-full">
              {sortOptions.map((opt) => {
                const active = localSortBy === opt.value;
                return (
                  <TouchableOpacity
                    key={opt.value}
                    onPress={() => setLocalSortBy(opt.value)}
                    className={`px-3 py-2 rounded-xl border ${
                      active ? 'border-brand-violet bg-brand-violet/10' : 'border-brand-border bg-brand-charcoal'
                    }`}
                  >
                    <Text className={`text-xs font-bold ${active ? 'text-brand-violet' : 'text-zinc-300'}`}>
                      {opt.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          {/* Divider */}
          <View className="h-[1px] bg-zinc-800/40 my-1 w-full" />

          {/* Section 2: Price Filter */}
          <View className="items-start w-full">
            <Text className="text-zinc-400 text-xs font-bold uppercase tracking-wider mb-2.5">
              Price Range (₹)
            </Text>
            <View className="flex-row items-center w-full space-x-3">
              <View className="flex-1 bg-brand-charcoal border border-brand-border rounded-xl px-3 py-2">
                <TextInput
                  placeholder="Min Price"
                  placeholderTextColor="#71717A"
                  value={localMinPrice}
                  onChangeText={setLocalMinPrice}
                  keyboardType="numeric"
                  className="text-white text-xs text-left"
                />
              </View>
              <Text className="text-zinc-500 text-xs">-</Text>
              <View className="flex-1 bg-brand-charcoal border border-brand-border rounded-xl px-3 py-2">
                <TextInput
                  placeholder="Max Price"
                  placeholderTextColor="#71717A"
                  value={localMaxPrice}
                  onChangeText={setLocalMaxPrice}
                  keyboardType="numeric"
                  className="text-white text-xs text-left"
                />
              </View>
            </View>
          </View>

          {/* Divider */}
          <View className="h-[1px] bg-zinc-800/40 my-1 w-full" />

          {/* Section 3: Hostel Location */}
          <View className="items-start w-full mb-2">
            <Text className="text-zinc-400 text-xs font-bold uppercase tracking-wider mb-2.5">
              Hostel Location
            </Text>
            <View className="space-y-2 w-full">
              {hostels.map((h) => {
                const isSelected = localHostel === h;
                return (
                  <TouchableOpacity
                    key={h}
                    onPress={() => setLocalHostel(h)}
                    className={`w-full py-2.5 px-4 rounded-xl border flex-row justify-between items-center ${
                      isSelected ? 'border-brand-violet bg-brand-violet/5' : 'border-brand-border bg-brand-charcoal'
                    }`}
                  >
                    <Text className={`text-xs font-bold ${isSelected ? 'text-brand-violet' : 'text-zinc-300'}`}>
                      {h}
                    </Text>
                    {isSelected && <Check size={14} color="#7C3AED" />}
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        </ScrollView>

        {/* Footer Actions */}
        <View className="flex-row space-x-3 mt-5 pt-4 border-t border-brand-border/60">
          <TouchableOpacity
            onPress={handleReset}
            className="flex-1 border border-brand-border py-3 rounded-xl items-center justify-center bg-brand-charcoal"
          >
            <Text className="text-zinc-400 font-bold text-xs">Reset All</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={handleApply}
            className="flex-1 bg-[#7C3AED] py-3 rounded-xl items-center justify-center"
          >
            <Text className="text-black font-black text-xs">Apply Filters</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
export default LocationModal;
