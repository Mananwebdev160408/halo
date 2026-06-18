import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Clock } from 'lucide-react-native';
import { useAppContext } from '../../context/app-context';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';

export function GigTrackerScreen() {
  const { goBack } = useAppContext();

  return (
    <View className="flex-1 bg-brand-charcoal w-full">
      <ScrollView className="flex-1 px-5 pt-4" contentContainerStyle={{ paddingBottom: 100 }} showsVerticalScrollIndicator={false}>
        <SafeAreaView edges={['top']} className="mb-6">
          <View className="flex-row justify-between items-center">
            <TouchableOpacity
              onPress={goBack}
              className="w-10 h-10 bg-brand-card border border-brand-border rounded-xl items-center justify-center"
            >
              <ArrowLeft size={18} color="#FFF" />
            </TouchableOpacity>
            <Text className="text-white font-bold text-base">Gig Tracker</Text>
            <View className="w-10" />
          </View>
        </SafeAreaView>

        <Card className="mb-6 p-5">
          <View className="flex-row justify-between items-center mb-3">
            <Text className="text-white text-base font-extrabold">Active Delivery</Text>
            <Badge label="In Progress" variant="violet" />
          </View>

          <Text className="text-zinc-300 text-sm italic mb-4 text-left">"Blue folder from Library xerox shop"</Text>

          <View className="border-l border-brand-violet/30 pl-3.5 space-y-2.5 mb-6 items-start">
            <View className="items-start">
              <Text className="text-zinc-500 text-[8px] uppercase font-bold">From</Text>
              <Text className="text-white text-xs mt-0.5">Central Library</Text>
            </View>
            <View className="items-start">
              <Text className="text-zinc-500 text-[8px] uppercase font-bold">To</Text>
              <Text className="text-white text-xs mt-0.5">SR Hostel, Room 402</Text>
            </View>
          </View>

          <View className="flex-row items-center justify-between mt-2 pt-4 border-t border-brand-border/40">
            <View className="flex-row items-center">
              <Clock size={16} color="#E05A47" />
              <Text className="text-brand-red text-xs font-black ml-2">Est: 5 mins remaining</Text>
            </View>
            <Button
              label="Mark Completed"
              onPress={() => {
                alert('Delivery completed successfully!');
                goBack();
              }}
              variant="primary"
              className="py-2.5 px-4"
            />
          </View>
        </Card>
      </ScrollView>
    </View>
  );
}
export default GigTrackerScreen;
