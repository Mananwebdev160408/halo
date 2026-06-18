import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, MapPin, Clock, Info } from 'lucide-react-native';
import { useAppContext } from '../../context/app-context';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';

export function LostFoundScreen() {
  const { lostFoundItems, goBack, setSelectedLostItem, setShowClaimModal } = useAppContext();

  return (
    <View className="flex-1 bg-brand-charcoal w-full">
      <SafeAreaView edges={['top']} className="px-5 pt-4 flex-1 w-full">
        <View className="flex-row justify-between items-center mb-6">
          <TouchableOpacity
            onPress={goBack}
            className="w-10 h-10 bg-brand-card border border-brand-border rounded-xl items-center justify-center"
          >
            <ArrowLeft size={18} color="#FFF" />
          </TouchableOpacity>
          <Text className="text-white font-bold text-base">Lost & Found Hub</Text>
          <View className="w-10" />
        </View>

        <ScrollView className="flex-1 w-full" showsVerticalScrollIndicator={false}>
          {/* Info notification */}
          <Card className="flex-row items-start mb-6 p-4">
            <Info size={18} color="#7C3AED" style={{ marginTop: 2 }} />
            <View className="ml-3 flex-1 items-start">
              <Text className="text-brand-violet text-xs font-bold text-left">Proof of Ownership</Text>
              <Text className="text-zinc-500 text-[10px] mt-0.5 leading-normal text-left">
                To prevent unauthorized claims, you must describe a secret visual detail. The founder will review and approve.
              </Text>
            </View>
          </Card>

          {lostFoundItems.map((item) => (
            <Card key={item.id} className="mb-4">
              <View className="flex-row justify-between items-center mb-2">
                <Text className="text-white text-base font-bold text-left">{item.title}</Text>
                <Badge label="Found" variant="violet" className="px-2 py-0.5" />
              </View>

              <View className="flex-row items-center space-x-1.5 mb-4">
                <MapPin size={12} color="#71717A" />
                <Text className="text-zinc-500 text-xs">{item.location}</Text>
                <Text className="text-zinc-500">•</Text>
                <Clock size={12} color="#71717A" />
                <Text className="text-zinc-500 text-xs">{item.time}</Text>
              </View>

              <TouchableOpacity
                onPress={() => {
                  setSelectedLostItem(item);
                  setShowClaimModal(true);
                }}
                className="w-full bg-brand-charcoal border border-brand-border py-2.5 rounded-xl items-center justify-center"
              >
                <Text className="text-brand-violet text-xs font-bold">That's Mine! (Claim)</Text>
              </TouchableOpacity>
            </Card>
          ))}
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}
export default LostFoundScreen;
