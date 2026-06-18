import React from 'react';
import { View, Text, TextInput, ScrollView, TouchableOpacity, Image } from 'react-native';
import { Search, SlidersHorizontal, MapPin, Heart, ArrowLeft } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAppContext } from '../../context/app-context';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';


export function MarketplaceFeedScreen() {
  const {
    profileName,
    setShowLocationModal,
    marketplaceItems,
    marketFilter,
    setMarketFilter,
    marketSearch,
    setMarketSearch,
    segment,
    setSelectedProduct,
    setScreen,
    filterHostel,
    sortBy,
    minPrice,
    maxPrice,
  } = useAppContext();

  const insets = useSafeAreaInsets();

  // Filter products for marketplace
  const filteredProducts = marketplaceItems
    .filter((item) => marketFilter === 'ALL' || item.category.toUpperCase() === marketFilter)
    .filter((item) => item.title.toLowerCase().includes(marketSearch.toLowerCase()))
    .filter((item) => {
      if (filterHostel === 'All' || !filterHostel) return true;
      return item.hostel.toLowerCase().includes(filterHostel.toLowerCase()) || filterHostel.toLowerCase().includes(item.hostel.toLowerCase());
    })
    .filter((item) => {
      const min = minPrice ? parseInt(minPrice) : 0;
      const max = maxPrice ? parseInt(maxPrice) : Infinity;
      return item.price >= min && item.price <= max;
    });

  // Sort products
  if (sortBy === 'price-low') {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-high') {
    filteredProducts.sort((a, b) => b.price - a.price);
  } else if (sortBy === 'rating') {
    filteredProducts.sort((a, b) => parseFloat(b.sellerRating) - parseFloat(a.sellerRating));
  } else if (sortBy === 'newest') {
    filteredProducts.sort((a, b) => {
      const aTime = a.id.startsWith('m_') ? parseInt(a.id.split('_')[1]) : 0;
      const bTime = b.id.startsWith('m_') ? parseInt(b.id.split('_')[1]) : 0;
      return bTime - aTime;
    });
  }

  const categories = ['ALL', 'ELECTRONICS', 'BOOKS', 'DORM GEAR'];

  const formatCategoryName = (name: string) => {
    const lower = name.toLowerCase();
    if (lower === 'all') return 'All';
    if (lower === 'dorm gear') return 'Dorm gear';
    return lower.charAt(0).toUpperCase() + lower.slice(1);
  };

  // Common Header Panel
  const renderAmberHeader = (headline: string) => (
    <View className="bg-brand-amber px-5 pb-8" style={{ paddingTop: insets.top + 10 }}>
      {/* Top greeting + Location / Filter */}
      <View className="flex-row justify-between items-center">
        <Text className="text-neutral-800 text-base font-medium">
          Hello, {profileName || 'Mark'}!
        </Text>
        <TouchableOpacity
          onPress={() => setShowLocationModal(true)}
          className="p-1"
        >
          <SlidersHorizontal size={20} color="#1C1C1E" />
        </TouchableOpacity>
      </View>

      {/* Headline */}
      <Text className="text-neutral-900 text-3xl font-extrabold tracking-tight mt-1 mb-5 text-left">
        {headline}
      </Text>

      {/* Scrollable Sub-Tabs */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-row">
        {categories.map((cat) => {
          const active = marketFilter === cat;
          return (
            <TouchableOpacity
              key={cat}
              onPress={() => setMarketFilter(cat)}
              className="mr-5 pb-2 relative"
            >
              <Text className={`text-sm tracking-wide ${active ? 'text-neutral-900 font-bold' : 'text-neutral-800/60 font-medium'}`}>
                {formatCategoryName(cat)}
              </Text>
              {active && (
                <View className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-neutral-900" />
              )}
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );

  if (segment === 'need') {
    return (
      <View className="flex-1 w-full bg-brand-amber">
        {renderAmberHeader('Discover marketplace')}

        {/* Dark container scrolling below */}
        <ScrollView
          className="flex-1 bg-brand-charcoal -mt-4 rounded-t-[32px] overflow-hidden"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingTop: 20, paddingBottom: 80 }}
        >
          {/* Search bar inside dark container */}
          <View className="flex-row px-5 mb-5">
            <View className="flex-1 bg-brand-card border border-brand-border rounded-2xl px-3.5 py-2.5 flex-row items-center">
              <Search size={16} color="#71717A" />
              <TextInput
                placeholder="Search items..."
                placeholderTextColor="#71717A"
                value={marketSearch}
                onChangeText={setMarketSearch}
                className="text-white text-xs ml-2 flex-1 text-left"
              />
            </View>
          </View>

          {/* Grid List matching the screenshot style */}
          <View className="px-5">
            <View className="flex-row flex-wrap justify-between gap-y-4">
              {filteredProducts.map((item, idx) => {
                const isFullWidth = idx % 3 === 2; // Every third item is full width (like Moyar Grey)

                if (isFullWidth) {
                  return (
                    <TouchableOpacity
                      key={item.id}
                      onPress={() => {
                        setSelectedProduct(item);
                        setScreen('product-detail');
                      }}
                      className="w-full bg-[#1c1c1e] border border-brand-border/30 rounded-[32px] p-5 mb-2 overflow-hidden"
                    >
                      <View className="flex-row justify-between items-start mb-3">
                        <View className="items-start">
                          <Text className="text-white font-black text-sm text-left">{item.title}</Text>
                          <Text className="text-zinc-400 text-xs mt-0.5">By {item.sellerName}</Text>
                          <Text className="text-brand-amber font-extrabold text-xs mt-1.5">₹{item.price.toLocaleString()}</Text>
                        </View>
                        <View className="bg-black px-4 py-1.5 rounded-full border border-brand-amber/30">
                          <Text className="text-brand-amber text-[9px] font-black uppercase tracking-wider">Bestseller</Text>
                        </View>
                      </View>
                      <View className="h-44 w-full bg-zinc-900/40 rounded-2xl relative overflow-hidden flex items-center justify-center">
                        <Image source={{ uri: item.image }} className="w-full h-full object-cover" />
                        <TouchableOpacity className="absolute top-3 right-3 w-8 h-8 bg-black/60 rounded-xl items-center justify-center border border-zinc-800">
                          <Heart size={14} color="#E05A47" />
                        </TouchableOpacity>
                      </View>
                    </TouchableOpacity>
                  );
                }

                return (
                  <TouchableOpacity
                    key={item.id}
                    onPress={() => {
                      setSelectedProduct(item);
                      setScreen('product-detail');
                    }}
                    className="w-[48%] bg-[#1c1c1e] border border-brand-border/30 rounded-[32px] p-4 mb-2 overflow-hidden justify-between min-h-[220px]"
                  >
                    <View className="items-start mb-3">
                      <Text className="text-white font-black text-xs text-left" numberOfLines={1}>
                        {item.title}
                      </Text>
                      <Text className="text-zinc-400 text-[9px] mt-0.5" numberOfLines={1}>By {item.sellerName}</Text>
                      <Text className="text-brand-amber font-extrabold text-[11px] mt-1.5">
                        ₹{item.price.toLocaleString()}
                      </Text>
                    </View>
                    <View className="h-28 bg-zinc-900/40 rounded-2xl relative overflow-hidden flex items-center justify-center">
                      <Image source={{ uri: item.image }} className="w-full h-full object-cover" />
                      <TouchableOpacity className="absolute top-2 right-2 w-7 h-7 bg-black/60 rounded-lg items-center justify-center border border-zinc-800">
                        <Heart size={10} color="#E05A47" />
                      </TouchableOpacity>
                    </View>
                  </TouchableOpacity>
                );
              })}
            </View>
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
    <View className="flex-1 bg-brand-amber">
      {renderAmberHeader('Seller Dashboard')}
      
      {/* Dark container scrolling below */}
      <ScrollView
        className="flex-1 bg-brand-charcoal -mt-4 rounded-t-[32px] overflow-hidden"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingTop: 24, paddingBottom: 40 }}
      >
        <View className="px-5">
          {/* Active Listings Header */}
          <View className="flex-row justify-between mb-5">
            <View className="flex-1 bg-brand-card border border-brand-border p-4 rounded-3xl mr-3">
              <Text className="text-zinc-400 text-[9px] font-bold uppercase text-left">Potential Sales</Text>
              <Text className="text-brand-amber text-xl font-black mt-1 text-left">₹14.2k</Text>
            </View>
            <View className="flex-1 bg-brand-card border border-brand-border p-4 rounded-3xl">
              <Text className="text-zinc-400 text-[9px] font-bold uppercase text-left">Items Sold</Text>
              <Text className="text-white text-xl font-black mt-1 text-left">08</Text>
            </View>
          </View>


      <View className="flex-row justify-between items-center mb-4">
        <Text className="text-white font-extrabold text-xs uppercase tracking-wider">Active Listings</Text>
        <Text className="text-zinc-400 text-xs">3 Items</Text>
      </View>

      {/* Seller Inventory Lists */}
      {sellerListings.map((item, idx) => (
        <Card key={idx} className="mb-4">
          <View className="flex-row justify-between items-center mb-2.5">
            <View className="items-start">
              <Text className="text-white font-extrabold text-sm text-left">{item.title}</Text>
              <Text className="text-zinc-400 text-[10px] text-left">{item.cat} • {item.cond}</Text>
            </View>
            <Text className="text-brand-red text-sm font-black">₹{item.price}</Text>
          </View>

          <View className="flex-row justify-between items-center mt-3 pt-3 border-t border-brand-border/40 w-full">
            <Text className={`text-[10px] font-extrabold ${item.status === 'ACTIVE' ? 'text-brand-amber' : 'text-zinc-500'}`}>
              {item.status}
            </Text>
            <View className="flex-row space-x-2.5">
              <TouchableOpacity className="bg-brand-charcoal border border-brand-border px-3 py-1.5 rounded-lg">
                <Text className="text-zinc-400 text-[10px] font-bold">Edit</Text>
              </TouchableOpacity>
              <TouchableOpacity className="bg-brand-amber px-3 py-1.5 rounded-lg">
                <Text className="text-black text-[10px] font-black">Sold</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Card>
      ))}
        </View>
      </ScrollView>
    </View>
  );
}
export default MarketplaceFeedScreen;

