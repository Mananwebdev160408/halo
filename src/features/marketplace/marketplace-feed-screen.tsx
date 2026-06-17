import React from 'react';
import { View, Text, TextInput, ScrollView, TouchableOpacity, Image } from 'react-native';
import { Search, SlidersHorizontal, MapPin, Heart, ArrowLeft } from 'lucide-react-native';
import { useAppContext } from '../../context/app-context';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';

export function MarketplaceFeedScreen() {
  const {
    marketplaceItems,
    marketFilter,
    setMarketFilter,
    marketSearch,
    setMarketSearch,
    segment,
    setSelectedProduct,
    setScreen,
    setHomeSubScreen,
  } = useAppContext();

  // Filter products for marketplace
  const filteredProducts = marketplaceItems
    .filter((item) => marketFilter === 'All' || item.category === marketFilter)
    .filter((item) => item.title.toLowerCase().includes(marketSearch.toLowerCase()));

  const categories = ['All', 'Electronics', 'Books', 'Dorm Gear'];

  if (segment === 'need') {
    return (
      <View className="flex-1 w-full bg-brand-charcoal">
        {/* Search */}
        <View className="flex-row space-x-2.5 px-5 pt-4 mb-4">
          <TouchableOpacity
            onPress={() => setHomeSubScreen('directory')}
            className="w-11 h-11 bg-brand-card border border-brand-border rounded-xl items-center justify-center"
          >
            <ArrowLeft size={18} color="#FFF" />
          </TouchableOpacity>
          <View className="flex-1 bg-brand-card border border-brand-border rounded-xl px-3.5 py-2 flex-row items-center">
            <Search size={16} color="#71717A" />
            <TextInput
              placeholder="Search items..."
              placeholderTextColor="#71717A"
              value={marketSearch}
              onChangeText={setMarketSearch}
              className="text-white text-xs ml-2 flex-1 text-left"
            />
          </View>
          <TouchableOpacity className="w-11 h-11 bg-brand-card border border-brand-border rounded-xl items-center justify-center">
            <SlidersHorizontal size={16} color="#FFF" />
          </TouchableOpacity>
        </View>

        {/* Category Filters */}
        <View className="px-5 mb-4">
          <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-row">
            {categories.map((cat) => {
              const active = marketFilter === cat;
              return (
                <TouchableOpacity
                  key={cat}
                  onPress={() => setMarketFilter(cat)}
                  className={`px-4 py-2.5 rounded-full border mr-2 ${
                    active ? 'border-brand-gold bg-brand-gold/10' : 'border-brand-border bg-brand-card'
                  }`}
                >
                  <Text className={`text-[10px] font-bold ${active ? 'text-brand-gold' : 'text-zinc-400'}`}>
                    {cat}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        {/* Grid List */}
        <ScrollView className="flex-1 px-5" showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 80 }}>
          <View className="flex-row flex-wrap justify-between gap-y-4">
            {filteredProducts.map((item) => (
              <TouchableOpacity
                key={item.id}
                onPress={() => {
                  setSelectedProduct(item);
                  setScreen('product-detail');
                }}
                className="w-[48%] bg-brand-card border border-brand-border rounded-3xl overflow-hidden mb-2"
              >
                <View className="h-32 bg-zinc-900 relative">
                  <Image source={{ uri: item.image }} className="w-full h-full object-cover" />
                  <TouchableOpacity className="absolute top-2 right-2 w-7 h-7 bg-black/60 rounded-lg items-center justify-center border border-zinc-800">
                    <Heart size={12} color="#E05A47" />
                  </TouchableOpacity>
                </View>
                <View className="p-3 items-start">
                  <Text className="text-white font-extrabold text-xs text-left" numberOfLines={1}>
                    {item.title}
                  </Text>
                  <Text className="text-brand-red font-black text-xs mt-1">
                    ₹{item.price.toLocaleString()}
                  </Text>
                  <View className="flex-row items-center mt-1.5 space-x-1 w-full">
                    <MapPin size={9} color="#71717A" />
                    <Text className="text-zinc-550 text-[9px] text-left" numberOfLines={1}>
                      {item.hostel}
                    </Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      </View>
    );
  }

  // Seller Dashboard
  const sellerListings = [
    { title: 'Ergonomic Mesh', cat: 'Furniture', price: 2400, status: 'ACTIVE', cond: 'Like New' },
    { title: 'CASIO', cat: 'Electronics', price: 850, status: 'PENDING', cond: 'Refurbished' },
    { title: 'Sony WH-1000XM4', cat: 'Audio', price: 12500, status: 'SOLD', cond: 'Mint' },
  ];

  return (
    <ScrollView className="flex-1 px-5 pt-4 bg-brand-charcoal" showsVerticalScrollIndicator={false}>
      {/* Active Listings Header */}
      <View className="flex-row justify-between mb-5">
        <View className="flex-1 bg-brand-card border border-brand-border p-4 rounded-3xl mr-3">
          <Text className="text-zinc-500 text-[9px] font-bold uppercase text-left">Potential Sales</Text>
          <Text className="text-brand-gold text-xl font-black mt-1 text-left">₹14.2k</Text>
        </View>
        <View className="flex-1 bg-brand-card border border-brand-border p-4 rounded-3xl">
          <Text className="text-zinc-555 text-[9px] font-bold uppercase text-left">Items Sold</Text>
          <Text className="text-white text-xl font-black mt-1 text-left">08</Text>
        </View>
      </View>

      <View className="flex-row justify-between items-center mb-4">
        <Text className="text-white font-extrabold text-xs uppercase tracking-wider">Active Listings</Text>
        <Text className="text-zinc-555 text-xs">3 Items</Text>
      </View>

      {/* Seller Inventory Lists */}
      {sellerListings.map((item, idx) => (
        <Card key={idx} className="mb-4">
          <View className="flex-row justify-between items-center mb-2.5">
            <View className="items-start">
              <Text className="text-white font-extrabold text-sm text-left">{item.title}</Text>
              <Text className="text-zinc-555 text-[10px] text-left">{item.cat} • {item.cond}</Text>
            </View>
            <Text className="text-brand-red text-sm font-black">₹{item.price}</Text>
          </View>

          <View className="flex-row justify-between items-center mt-3 pt-3 border-t border-brand-border/40 w-full">
            <Text className={`text-[10px] font-extrabold ${item.status === 'ACTIVE' ? 'text-brand-gold' : 'text-zinc-500'}`}>
              {item.status}
            </Text>
            <View className="flex-row space-x-2.5">
              <TouchableOpacity className="bg-brand-charcoal border border-brand-border px-3 py-1.5 rounded-lg">
                <Text className="text-zinc-400 text-[10px] font-bold">Edit</Text>
              </TouchableOpacity>
              <TouchableOpacity className="bg-brand-gold px-3 py-1.5 rounded-lg">
                <Text className="text-black text-[10px] font-black">Sold</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Card>
      ))}
    </ScrollView>
  );
}
export default MarketplaceFeedScreen;
