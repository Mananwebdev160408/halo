import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Layers, Check } from 'lucide-react-native';
import { useAppContext } from '../../context/app-context';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Card } from '../../components/ui/card';

export function PostItemScreen() {
  const {
    newItemTitle,
    setNewItemTitle,
    newItemDesc,
    setNewItemDesc,
    newItemPrice,
    setNewItemPrice,
    newItemCondition,
    setNewItemCondition,
    newItemCategory,
    setNewItemCategory,
    goBack,
    handlePublishListing,
  } = useAppContext();

  const conditions = ['Like New', 'Fair', 'Used'];
  const categories = ['Electronics', 'Books', 'Dorm Gear'];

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
            <Text className="text-white font-bold text-base">Post Item</Text>
            <View className="w-10" />
          </View>

          {/* Media upload mock */}
          <Text className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2 text-left">
            Upload Media
          </Text>
          <Card className="p-6 items-center mb-6">
            <View className="w-12 h-12 rounded-full bg-brand-violet/10 items-center justify-center mb-3">
              <Layers size={24} color="#7C3AED" />
            </View>
            <Text className="text-white text-xs font-bold">Add up to 4 high-quality photos</Text>
            <Text className="text-zinc-500 text-[10px] mt-1 mb-4">Take bright, clear photos from multiple angles.</Text>
            <View className="flex-row space-x-3">
              <TouchableOpacity className="bg-brand-charcoal border border-brand-border px-4 py-2 rounded-xl">
                <Text className="text-zinc-400 text-xs font-bold">Camera</Text>
              </TouchableOpacity>
              <TouchableOpacity className="bg-brand-violet px-4 py-2 rounded-xl">
                <Text className="text-black text-xs font-extrabold">Gallery</Text>
              </TouchableOpacity>
            </View>
          </Card>

          {/* Inputs */}
          <Text className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2 text-left">Item Title</Text>
          <Input
            placeholder="e.g. Sony WH-1000XM4 Headphones"
            value={newItemTitle}
            onChangeText={setNewItemTitle}
            containerClassName="mb-5"
          />

          <Text className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2 text-left">Description</Text>
          <Input
            placeholder="Tell buyers about usage history, any defects, or included accessories..."
            value={newItemDesc}
            onChangeText={setNewItemDesc}
            multiline
            containerClassName="mb-5 h-24 items-start"
          />

          <Text className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2 text-left">Asking Price (₹)</Text>
          <Input
            placeholder="₹ 0.00"
            value={newItemPrice}
            onChangeText={setNewItemPrice}
            keyboardType="numeric"
            containerClassName="mb-5"
          />

          {/* Condition selector */}
          <Text className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-3 text-left">Item Condition</Text>
          <View className="flex-row space-x-2 mb-6 w-full">
            {conditions.map((cond) => {
              const active = newItemCondition === cond;
              return (
                <TouchableOpacity
                  key={cond}
                  onPress={() => setNewItemCondition(cond)}
                  className={`flex-1 py-2.5 rounded-xl border items-center justify-center ${
                    active ? 'border-brand-violet bg-brand-violet/10' : 'border-brand-border bg-brand-card'
                  }`}
                >
                  <Text className={`text-xs font-bold ${active ? 'text-brand-violet' : 'text-zinc-400'}`}>
                    {cond}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Category selector */}
          <Text className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-3 text-left">Category</Text>
          <View className="flex-row space-x-2 mb-6 w-full">
            {categories.map((cat) => {
              const active = newItemCategory === cat;
              return (
                <TouchableOpacity
                  key={cat}
                  onPress={() => setNewItemCategory(cat)}
                  className={`flex-1 py-2.5 rounded-xl border items-center justify-center ${
                    active ? 'border-brand-violet bg-brand-violet/10' : 'border-brand-border bg-brand-card'
                  }`}
                >
                  <Text className={`text-xs font-bold ${active ? 'text-brand-violet' : 'text-zinc-400'}`}>
                    {cat}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </SafeAreaView>
      </ScrollView>

      {/* Publish action footer */}
      <SafeAreaView edges={['bottom']} className="absolute bottom-0 left-0 right-0 bg-brand-charcoal/90 border-t border-brand-border py-3.5 px-5 w-full">
        <Button
          label="Publish Listing"
          onPress={handlePublishListing}
          icon={<Check size={16} color="#000" />}
          className="w-full"
        />
      </SafeAreaView>
    </View>
  );
}
export default PostItemScreen;
