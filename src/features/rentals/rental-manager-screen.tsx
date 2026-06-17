import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Plus } from 'lucide-react-native';
import { useAppContext } from '../../context/app-context';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';

export function RentalManagerScreen() {
  const { goBack } = useAppContext();

  const inventory = [
    { title: 'Dorm Fridge', price: 150, status: 'Available', image: 'https://images.unsplash.com/photo-1571175432230-0190d154871e?w=500' },
    { title: 'Noise Canceling HP', price: 80, status: 'Rented', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500' },
  ];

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
            <Text className="text-white font-bold text-base">Rental Manager</Text>
            <View className="w-10" />
          </View>
        </SafeAreaView>

        <Text className="text-white font-extrabold text-xs uppercase tracking-wider mb-4 text-left">
          Your Inventory
        </Text>

        {inventory.map((item, idx) => (
          <Card key={idx} className="flex-row items-center mb-4 p-4">
            <Image source={{ uri: item.image }} className="w-16 h-16 rounded-xl object-cover" />
            <View className="ml-3 flex-1 items-start">
              <Text className="text-white font-extrabold text-sm text-left">{item.title}</Text>
              <Text className="text-brand-red text-xs font-bold mt-1">₹{item.price}/day</Text>
            </View>
            <Badge
              label={item.status}
              variant={item.status === 'Available' ? 'gold' : 'outline'}
            />
          </Card>
        ))}

        <Button
          label="List a New Asset"
          onPress={() => alert('List asset form opened')}
          icon={<Plus size={16} color="#000" />}
          className="mt-6 w-full"
        />
      </ScrollView>
    </View>
  );
}
export default RentalManagerScreen;
