import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Plus } from 'lucide-react-native';
import { useAppContext } from '../../context/app-context';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';

export function ErrandsScreen() {
  const { goBack, setShowPostNeedModal } = useAppContext();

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
            <Text className="text-white font-bold text-base">Errands & Gigs</Text>
            <View className="w-10" />
          </View>
        </SafeAreaView>

        <Card className="p-6 items-center mb-6">
          <Text className="text-white text-base font-extrabold mb-1">Post a Need</Text>
          <Text className="text-zinc-500 text-xs mb-4 text-center leading-normal">
            Need a coffee, some photocopies, or a parcel collected? Ask your fellow hostellers.
          </Text>
          <Button
            label="Post Errand Request"
            onPress={() => setShowPostNeedModal(true)}
            icon={<Plus size={16} color="#000" />}
            className="w-full"
          />
        </Card>
      </ScrollView>
    </View>
  );
}
export default ErrandsScreen;
