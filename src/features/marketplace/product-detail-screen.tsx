import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Heart, Share2, MessageSquare, Phone, ChevronDown } from 'lucide-react-native';
import { useAppContext } from '../../context/app-context';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';

export function ProductDetailScreen() {
  const { selectedProduct, goBack, setScreen } = useAppContext();

  if (!selectedProduct) return null;

  // Strikethrough calculation for mock price
  const originalPrice = Math.round(selectedProduct.price * 1.3);

  return (
    <View className="flex-1 bg-brand-charcoal w-full">
      <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 100 }} showsVerticalScrollIndicator={false}>
        {/* Large Product Image Container */}
        <View className="relative h-96 bg-zinc-955 w-full">
          <Image source={{ uri: selectedProduct.image }} className="w-full h-full object-cover" />
          
          {/* Top Left Close (Back) Action */}
          <SafeAreaView edges={['top']} className="absolute top-4 left-4 z-10">
            <TouchableOpacity
              onPress={goBack}
              className="w-10 h-10 bg-black/60 rounded-full border border-brand-border items-center justify-center"
            >
              <ArrowLeft size={18} color="#FFF" />
            </TouchableOpacity>
          </SafeAreaView>

          {/* Floating Vertical Actions on the Right */}
          <SafeAreaView edges={['top']} className="absolute top-4 right-4 z-10 flex-col space-y-3 items-center">
            <TouchableOpacity className="w-11 h-11 bg-black/60 rounded-full border border-brand-border items-center justify-center shadow-lg">
              <Share2 size={18} color="#FFF" />
            </TouchableOpacity>
            <TouchableOpacity className="w-11 h-11 bg-black/60 rounded-full border border-brand-border items-center justify-center shadow-lg">
              <Heart size={18} color="#E05A47" />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => setScreen('chat-view')}
              className="w-12 h-12 bg-brand-gold rounded-full items-center justify-center shadow-lg"
            >
              <MessageSquare size={20} color="#000" />
            </TouchableOpacity>
          </SafeAreaView>

          {/* Slider Pagination Indicator Dots */}
          <View className="absolute bottom-4 left-0 right-0 flex-row justify-center space-x-2">
            {[1, 2, 3, 4].map((dot, i) => (
              <View
                key={i}
                className={`w-2 h-2 rounded-full ${
                  i === 0 ? 'bg-brand-gold w-4' : 'bg-white/40'
                }`}
              />
            ))}
          </View>
        </View>

        {/* Content Body */}
        <View className="px-5 pt-6 w-full">
          {/* Title & Condition Badge */}
          <View className="flex-row items-center space-x-2.5 mb-2.5">
            <Text className="text-2xl font-black text-white text-left flex-1" numberOfLines={2}>
              {selectedProduct.title}
            </Text>
            <Badge label={selectedProduct.condition} variant="solid" className="px-2.5 py-1 bg-black" />
          </View>

          {/* Subtitle */}
          <Text className="text-zinc-500 text-sm font-semibold mb-4 text-left">
            {selectedProduct.category} • {selectedProduct.hostel}
          </Text>

          {/* Price Layout: Original with Strikethrough & Active Bold Price */}
          <View className="flex-row items-baseline mb-5">
            <Text className="text-zinc-500 text-sm line-through mr-2 font-medium">
              ₹{originalPrice.toLocaleString()}
            </Text>
            <Text className="text-3xl font-black text-brand-red">
              ₹{selectedProduct.price.toLocaleString()}
            </Text>
          </View>

          {/* Specification Tags */}
          <View className="flex-row flex-wrap gap-2.5 mb-6">
            <Badge label="Verified Campus Item" variant="outline" className="py-2" />
            <Badge label="Immediate Pickup" variant="outline" className="py-2" />
            <Badge label="Safe Exchange Only" variant="gold" className="py-2" />
          </View>

          {/* Description */}
          <Text className="text-white text-base font-extrabold mb-2 text-left">Description</Text>
          <Text className="text-zinc-400 text-sm leading-relaxed mb-6 text-left">
            {selectedProduct.description}
          </Text>

          {/* Seller Profile Card */}
          <Card className="flex-row items-center mb-6 p-4 bg-brand-card">
            <Image
              source={{ uri: selectedProduct.sellerAvatar }}
              className="w-12 h-12 rounded-full object-cover"
            />
            <View className="ml-3 flex-1 items-start">
              <Text className="text-white text-sm font-bold">{selectedProduct.sellerName}</Text>
              <Text className="text-zinc-500 text-xs mt-0.5">
                ★ {selectedProduct.sellerRating} • {selectedProduct.sellerDeals} deals completed
              </Text>
            </View>
            <TouchableOpacity className="bg-brand-charcoal border border-brand-border px-3 py-1.5 rounded-lg">
              <Text className="text-zinc-400 text-xs font-bold">Profile</Text>
            </TouchableOpacity>
          </Card>

          {/* Swipe Down Indicator */}
          <View className="items-center py-2 mb-4">
            <ChevronDown size={20} color="#71717A" />
          </View>
        </View>
      </ScrollView>

      {/* Footer sticky actions */}
      <SafeAreaView edges={['bottom']} className="absolute bottom-0 left-0 right-0 bg-brand-charcoal/90 border-t border-brand-border py-3.5 px-5 flex-row space-x-3 items-center w-full">
        <TouchableOpacity
          onPress={() => Alert.alert('Call Seller', `Connecting to ${selectedProduct.sellerName}...`)}
          className="flex-1 border border-brand-border bg-brand-card py-3.5 rounded-xl flex-row justify-center items-center"
        >
          <Phone size={16} color="#FFF" />
          <Text className="text-white font-bold text-sm ml-2">Tap to Call</Text>
        </TouchableOpacity>

        <Button
          label="Ghost Chat"
          onPress={() => setScreen('chat-view')}
          icon={<MessageSquare size={16} color="#000" />}
          className="flex-1"
        />
      </SafeAreaView>
    </View>
  );
}
export default ProductDetailScreen;
