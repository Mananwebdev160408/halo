import React, { useState, useRef } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { X, Heart, Share2, ShoppingBag, ArrowDown, ArrowUp } from 'lucide-react-native';
import { useAppContext } from '../../context/app-context';
import { Card } from '../../components/ui/card';

export function ProductDetailScreen() {
  const { selectedProduct, goBack, setScreen } = useAppContext();
  const scrollRef = useRef<ScrollView>(null);
  const [isAtBottom, setIsAtBottom] = useState(false);

  if (!selectedProduct) return null;

  // Strikethrough calculation for mock price
  const originalPrice = Math.round(selectedProduct.price * 1.3);

  // Generate specs based on product category/title
  const getSpecs = () => {
    const title = selectedProduct.title.toLowerCase();
    const cat = selectedProduct.category.toLowerCase();

    if (title.includes('sony') || cat.includes('electronic')) {
      if (title.includes('keyboard')) {
        return ['Wireless', 'Tactile Brown', 'RGB LED'];
      }
      return ['Active ANC', '30h battery', 'Travel case'];
    }
    if (cat.includes('desk') || cat.includes('gear') || cat.includes('furniture')) {
      if (title.includes('kettle')) {
        return ['1.5 Liters', 'Fast boil', 'Auto cut-off'];
      }
      return ['Sturdy wood', 'Desk drawers', 'Compact'];
    }
    if (cat.includes('book') || title.includes('hoodie') || title.includes('coat')) {
      return ['Size L', 'Oversized fit', 'Soft fabric'];
    }
    return ['Verified', 'Immediate Pickup', 'Safe Exchange'];
  };

  const handleScroll = (event: any) => {
    const offsetY = event.nativeEvent.contentOffset.y;
    if (offsetY > 120) {
      setIsAtBottom(true);
    } else {
      setIsAtBottom(false);
    }
  };

  const handleScrollIndicatorPress = () => {
    if (isAtBottom) {
      scrollRef.current?.scrollTo({ y: 0, animated: true });
    } else {
      scrollRef.current?.scrollToEnd({ animated: true });
    }
  };

  const specs = getSpecs();

  return (
    <View className="flex-1 bg-brand-charcoal w-full relative">
      <ScrollView
        ref={scrollRef}
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 0 }}
        showsVerticalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
      >
        {/* Large Product Image Container */}
        <View className="relative h-[400px] bg-brand-charcoal w-full">
          <Image
            source={{ uri: selectedProduct.image }}
            className="w-full h-full object-cover"
          />
          
          {/* Top Left Close (X) Action */}
          <SafeAreaView edges={['top']} className="absolute top-4 left-4 z-10">
            <TouchableOpacity onPress={goBack} className="p-2">
              <X size={26} color="#F2AA42" />
            </TouchableOpacity>
          </SafeAreaView>

          {/* Floating Vertical Actions on the Right */}
          <SafeAreaView edges={['top']} className="absolute top-4 right-4 z-10 flex-col space-y-4 items-center">
            <TouchableOpacity className="w-11 h-11 bg-black/60 rounded-full border border-zinc-800 items-center justify-center shadow-lg">
              <Share2 size={18} color="#F2AA42" />
            </TouchableOpacity>
            <TouchableOpacity className="w-11 h-11 bg-black/60 rounded-full border border-zinc-800 items-center justify-center shadow-lg">
              <Heart size={18} color="#F2AA42" />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => setScreen('chat-view')}
              className="w-12 h-12 bg-brand-amber rounded-full items-center justify-center shadow-lg"
            >
              <ShoppingBag size={20} color="#000" />
            </TouchableOpacity>
          </SafeAreaView>

          {/* Slider Pagination Indicator Dots */}
          <View className="absolute bottom-12 left-0 right-0 flex-row justify-center space-x-2.5">
            {[1, 2, 3, 4].map((dot, i) => (
              <View
                key={i}
                className={`w-2.5 h-2.5 rounded-full ${
                  i === 0 ? 'bg-brand-amber' : 'bg-black/60'
                }`}
              />
            ))}
          </View>
        </View>

        {/* Content Body / Detail Card */}
        <View className="px-6 pt-8 pb-32 bg-[#1c1c1e] rounded-t-[32px] -mt-8 w-full min-h-[500px] border-t border-zinc-800/40">
          {/* Title & Bestseller Badge */}
          <View className="flex-row justify-between items-start mb-2">
            <Text className="text-2xl font-black text-white text-left flex-1 mr-4" numberOfLines={2}>
              {selectedProduct.title}
            </Text>
            <View className="bg-black border border-brand-amber/30 px-3.5 py-1.5 rounded-full">
              <Text className="text-[10px] font-black text-brand-amber uppercase tracking-wider">
                Bestseller
              </Text>
            </View>
          </View>

          {/* Subtitle */}
          <Text className="text-zinc-400 text-sm font-semibold mb-4 text-left">
            {selectedProduct.category} • {selectedProduct.hostel}
          </Text>

          {/* Price Layout: Original with Strikethrough & Active Bold Price */}
          <View className="flex-row items-baseline mb-4">
            <Text className="text-brand-amber text-sm line-through mr-3 font-semibold">
              ₹{originalPrice.toLocaleString()}
            </Text>
            <Text className="text-2xl font-black text-[#E05A47]">
              ₹{selectedProduct.price.toLocaleString()}
            </Text>
          </View>

          {/* Divider */}
          <View className="h-[1px] bg-zinc-800/60 my-4 w-full" />

          {/* Specification Tags */}
          <View className="flex-row flex-wrap gap-2.5 my-2">
            {specs.map((spec, i) => (
              <View key={i} className="px-4 py-2 bg-black/40 border border-zinc-800/50 rounded-full">
                <Text className="text-white text-xs font-semibold">{spec}</Text>
              </View>
            ))}
          </View>

          {/* Divider */}
          <View className="h-[1px] bg-zinc-800/60 my-4 w-full" />

          {/* Description */}
          <Text className="text-white text-base font-extrabold mb-3 text-left">Description</Text>
          <Text className="text-zinc-400 text-sm leading-relaxed text-left mb-6 font-medium">
            {selectedProduct.description}
          </Text>

          {/* Seller Profile Card */}
          <Card className="flex-row items-center mb-6 p-4 bg-zinc-900 border border-zinc-800/40 rounded-2xl">
            <Image
              source={{ uri: selectedProduct.sellerAvatar }}
              className="w-12 h-12 rounded-full object-cover"
            />
            <View className="ml-3 flex-1 items-start">
              <Text className="text-white text-sm font-bold">{selectedProduct.sellerName}</Text>
              <Text className="text-zinc-400 text-xs mt-0.5">
                ★ {selectedProduct.sellerRating} • {selectedProduct.sellerDeals} deals completed
              </Text>
            </View>
            <TouchableOpacity className="bg-[#1c1c1e] border border-zinc-800 px-3.5 py-2 rounded-lg">
              <Text className="text-zinc-400 text-xs font-bold">Profile</Text>
            </TouchableOpacity>
          </Card>
        </View>
      </ScrollView>

      {/* Floating Scroll Indicator Down/Up Arrow */}
      <View className="absolute bottom-6 left-0 right-0 items-center justify-center z-20 pointer-events-none">
        <TouchableOpacity
          onPress={handleScrollIndicatorPress}
          className="w-12 h-12 bg-black rounded-full items-center justify-center border border-brand-amber/20 shadow-xl pointer-events-auto"
        >
          {isAtBottom ? (
            <ArrowUp size={20} color="#F2AA42" />
          ) : (
            <ArrowDown size={20} color="#F2AA42" />
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
}
export default ProductDetailScreen;
