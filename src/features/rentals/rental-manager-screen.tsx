import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Plus, X, Tag } from 'lucide-react-native';
import { useAppContext } from '../../context/app-context';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';

export function RentalManagerScreen() {
  const { goBack, rentalItems, handlePublishRental, selectedHostel } = useAppContext();

  // Form visibility and inputs
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [deposit, setDeposit] = useState('');
  const [category, setCategory] = useState('Academic');

  const categories = ['Academic', 'Utility', 'Electronics'];

  // Filter inventory
  const userInventory = rentalItems.filter(
    (item) => item.hostel === selectedHostel || item.id.startsWith('r_')
  );

  const handlePublish = () => {
    if (!title.trim() || !price.trim() || !deposit.trim()) {
      alert('Please fill out all fields.');
      return;
    }
    handlePublishRental(
      title,
      parseInt(price) || 0,
      parseInt(deposit) || 0,
      category
    );
    // Reset form
    setTitle('');
    setPrice('');
    setDeposit('');
    setCategory('Academic');
    setShowForm(false);
  };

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

        {/* List a New Asset form card */}
        {showForm ? (
          <Card className="mb-6 p-5 relative border border-brand-violet/30">
            <TouchableOpacity
              onPress={() => setShowForm(false)}
              className="absolute top-4 right-4 w-7 h-7 bg-brand-charcoal border border-brand-border rounded-full items-center justify-center"
            >
              <X size={14} color="#A1A1AA" />
            </TouchableOpacity>

            <Text className="text-white font-extrabold text-sm mb-4 text-left">
              List New Asset
            </Text>

            <Text className="text-zinc-400 text-[10px] uppercase font-bold tracking-wider mb-2 text-left">
              Asset Title
            </Text>
            <Input
              placeholder="e.g. Scientific Calculator"
              value={title}
              onChangeText={setTitle}
              containerClassName="mb-4"
            />

            <View className="flex-row justify-between mb-4">
              <View className="w-[48%] items-start">
                <Text className="text-zinc-400 text-[10px] uppercase font-bold tracking-wider mb-2">
                  Price / Day (₹)
                </Text>
                <Input
                  placeholder="₹ 20"
                  value={price}
                  onChangeText={setPrice}
                  keyboardType="numeric"
                />
              </View>
              <View className="w-[48%] items-start">
                <Text className="text-zinc-400 text-[10px] uppercase font-bold tracking-wider mb-2">
                  Security Deposit (₹)
                </Text>
                <Input
                  placeholder="₹ 200"
                  value={deposit}
                  onChangeText={setDeposit}
                  keyboardType="numeric"
                />
              </View>
            </View>

            <Text className="text-zinc-400 text-[10px] uppercase font-bold tracking-wider mb-3 text-left">
              Category
            </Text>
            <View className="flex-row space-x-2 mb-5">
              {categories.map((cat) => {
                const active = category === cat;
                return (
                  <TouchableOpacity
                    key={cat}
                    onPress={() => setCategory(cat)}
                    className={`flex-1 py-2 rounded-xl border items-center justify-center ${
                      active ? 'border-brand-violet bg-brand-violet/10' : 'border-brand-border bg-brand-charcoal'
                    }`}
                  >
                    <Text className={`text-[10px] font-bold ${active ? 'text-brand-violet' : 'text-zinc-400'}`}>
                      {cat}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            <Button
              label="Publish Asset"
              onPress={handlePublish}
              variant="primary"
              className="w-full py-3"
            />
          </Card>
        ) : (
          <Button
            label="List a New Asset"
            onPress={() => setShowForm(true)}
            icon={<Plus size={16} color="#000" />}
            className="mb-6 w-full"
          />
        )}

        <Text className="text-white font-extrabold text-xs uppercase tracking-wider mb-4 text-left">
          Your Inventory ({userInventory.length})
        </Text>

        {userInventory.length === 0 ? (
          <Card className="p-8 items-center justify-center">
            <Tag size={24} color="#71717A" />
            <Text className="text-zinc-500 text-xs font-semibold mt-2">No items listed in your inventory yet.</Text>
          </Card>
        ) : (
          userInventory.map((item, idx) => (
            <Card key={idx} className="flex-row items-center mb-4 p-4 bg-brand-card">
              <Image source={{ uri: item.image }} className="w-16 h-16 rounded-2xl object-cover" />
              <View className="ml-3.5 flex-1 items-start">
                <Text className="text-white font-extrabold text-sm text-left">{item.title}</Text>
                <View className="flex-row items-center space-x-2 mt-1">
                  <Text className="text-brand-red text-xs font-extrabold">₹{item.pricePerDay}/day</Text>
                  <Text className="text-zinc-700">•</Text>
                  <Text className="text-zinc-500 text-[10px]">Deposit: ₹{item.securityDeposit}</Text>
                </View>
              </View>
              <Badge
                label={item.status}
                variant={item.status.includes('Available') ? 'emerald' : 'outline'}
              />
            </Card>
          ))
        )}
      </ScrollView>
    </View>
  );
}
export default RentalManagerScreen;
