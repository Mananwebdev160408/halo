import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MapPin, ChevronDown, Layers } from 'lucide-react-native';
import { useAppContext } from '../../context/app-context';

export function HeaderBar() {
  const { filterHostel, setShowLocationModal, segment, setSegment } = useAppContext();

  return (
    <SafeAreaView edges={['top']} className="bg-brand-charcoal border-b border-brand-border pb-3">
      <View className="flex-row justify-between items-center px-5 py-2.5">
        <View className="flex-row items-center">
          <View className="w-8 h-8 rounded-lg bg-brand-violet/10 border border-brand-violet/30 items-center justify-center mr-2.5">
            <Layers size={16} strokeWidth={1.6} color="#7C3AED" />
          </View>
          <Text className="text-lg font-black text-white tracking-tight uppercase">
            Halo
          </Text>
        </View>

        <TouchableOpacity
          onPress={() => setShowLocationModal(true)}
          className="flex-row items-center bg-brand-card border border-brand-border px-3 py-1.5 rounded-full"
        >
          <MapPin size={12} strokeWidth={1.6} color="#7C3AED" />
          <Text className="text-white text-xs font-extrabold ml-1.5 mr-1">{filterHostel}</Text>
          <ChevronDown size={12} strokeWidth={1.6} color="#71717A" />
        </TouchableOpacity>
      </View>

      <View className="px-5 mt-2">
        <View className="bg-brand-card border border-brand-border p-1 rounded-full flex-row">
          <TouchableOpacity
            onPress={() => setSegment('need')}
            className={`flex-1 py-2 rounded-full items-center justify-center ${
              segment === 'need' ? 'bg-brand-gray border border-brand-border' : ''
            }`}
          >
            <Text className={`text-xs font-extrabold tracking-wider ${segment === 'need' ? 'text-brand-violet' : 'text-zinc-500'}`}>
              NEED
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setSegment('provide')}
            className={`flex-1 py-2 rounded-full items-center justify-center ${
              segment === 'provide' ? 'bg-brand-gray border border-brand-border' : ''
            }`}
          >
            <Text className={`text-xs font-extrabold tracking-wider ${segment === 'provide' ? 'text-brand-violet' : 'text-zinc-500'}`}>
              PROVIDE
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}
export default HeaderBar;
