import React from 'react';
import { View, Text, TextInput, ScrollView, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowLeft, Clock, Shield, Send, MessageSquare, Plus, MoreVertical } from 'lucide-react-native';
import { useAppContext } from '../../context/app-context';

export function ChatScreen() {
  const {
    activeChat,
    chatMessage,
    setChatMessage,
    goBack,
    handleSendMessage,
  } = useAppContext();

  const insets = useSafeAreaInsets();

  return (
    <View className="flex-1 bg-white w-full">
      {/* Header */}
      <View 
        className="bg-white border-b border-brand-border/40 px-4 pb-3.5 flex-row items-center justify-between w-full"
        style={{ paddingTop: insets.top + 10 }}
      >
        <View className="flex-row items-center flex-1">
          <TouchableOpacity 
            onPress={goBack} 
            className="w-9 h-9 rounded-full bg-[#1c1c1e] border border-brand-border/30 items-center justify-center mr-3"
          >
            <ArrowLeft size={16} strokeWidth={1.6} color="#FFF" />
          </TouchableOpacity>
          <Image source={{ uri: activeChat.partnerAvatar }} className="w-9 h-9 rounded-full object-cover border border-brand-violet/20" />
          <View className="ml-3 items-start flex-1">
            <Text className="text-white text-xs font-black tracking-tight" numberOfLines={1}>
              {activeChat.partnerName}
            </Text>
            <View className="flex-row items-center mt-0.5">
              <View className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1.5" />
              <Text className="text-zinc-500 text-[8px] font-bold uppercase tracking-wider">
                ACTIVE NOW 
              </Text>
            </View>
          </View>
        </View>

        <View className="flex-row items-center">
          <View className="bg-brand-red/10 border border-brand-red/20 px-3 py-1.5 rounded-full flex-row items-center">
            <Clock size={10} strokeWidth={1.6} color="#E05A47" />
            <Text className="text-brand-red text-[10px] font-mono font-black ml-1.5">{activeChat.timeLeft}</Text>
          </View>
          <TouchableOpacity className="w-9 h-9 rounded-full bg-[#1c1c1e] border border-brand-border/30 items-center justify-center ml-2.5">
            <MoreVertical size={16} strokeWidth={1.6} color="#71717A" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Floating Context Items List */}
      <View className="w-full">
        {/* Item context card */}
        <View className="bg-[#1c1c1e] border border-brand-border/30 mx-4 mt-3.5 p-3 rounded-2xl flex-row items-center justify-between">
          <View className="flex-row items-center flex-1 mr-3">
            <View className="w-9 h-9 rounded-xl bg-brand-violet/10 items-center justify-center border border-brand-violet/30">
              <MessageSquare size={16} strokeWidth={1.6} color="#7C3AED" />
            </View>
            <View className="ml-3 flex-1 items-start">
              <Text className="text-white text-xs font-extrabold text-left" numberOfLines={1}>
                {activeChat.itemName}
              </Text>
              <Text className="text-zinc-400 text-[9px] mt-0.5" numberOfLines={1}>
                ₹{activeChat.itemPrice.toLocaleString()} • {activeChat.itemType}
              </Text>
            </View>
          </View>
          <TouchableOpacity className="bg-brand-charcoal border border-brand-border/60 px-3 py-1.5 rounded-lg">
            <Text className="text-brand-violet text-[9px] font-extrabold uppercase">View Item</Text>
          </TouchableOpacity>
        </View>

        {/* Safety banner as floating alert */}
        <View className="bg-[#7C3AED]/5 border border-[#7C3AED]/15 mx-4 mt-2 px-3 py-2.5 rounded-2xl flex-row items-center">
          <Shield size={12} strokeWidth={1.6} color="#7C3AED" className="flex-shrink-0" />
          <Text className="text-[#7C3AED]/90 text-[9px] font-bold ml-2.5 flex-1 text-left leading-normal">
            Safe Exchange: Meet in public spots like the Library or Mess Hall.
          </Text>
        </View>
      </View>

      {/* Messages */}
      <ScrollView 
        className="flex-1 px-4 mt-3 w-full" 
        contentContainerStyle={{ paddingBottom: 30, paddingTop: 10 }} 
        showsVerticalScrollIndicator={false}
      >
        {activeChat.messages.map((msg, i) => {
          const isMe = msg.sender === 'me';
          return (
            <View key={i} className={`mb-4 max-w-[80%] ${isMe ? 'self-end items-end' : 'self-start items-start'}`}>
              <View
                className={`px-4 py-3 rounded-[20px] ${
                  isMe 
                    ? 'bg-brand-violet rounded-tr-[4px] shadow-sm' 
                    : 'bg-[#1c1c1e] border border-brand-border/40 rounded-tl-[4px]'
                }`}
              >
                <Text className={`text-xs font-semibold leading-relaxed ${isMe ? 'text-black' : 'text-zinc-200'}`}>
                  {msg.text}
                </Text>
              </View>
              <Text className={`text-[8px] text-zinc-500 mt-1 font-medium ${isMe ? 'text-right mr-1' : 'text-left ml-1'}`}>
                {msg.time}
              </Text>
            </View>
          );
        })}
      </ScrollView>

      {/* Input controls */}
      <SafeAreaView edges={['bottom']} className="bg-white border-t border-brand-border/40 px-4 py-3 flex-row items-center w-full">
        <View className="flex-1 bg-[#1c1c1e] border border-brand-border/30 rounded-2xl px-3.5 py-1 flex-row items-center mr-3">
          <TouchableOpacity className="mr-2.5 w-6 h-6 rounded-full bg-brand-charcoal items-center justify-center">
            <Plus size={14} strokeWidth={1.6} color="#71717A" />
          </TouchableOpacity>
          <TextInput
            placeholder="Type a ghost message..."
            placeholderTextColor="#52525B"
            value={chatMessage}
            onChangeText={setChatMessage}
            className="flex-1 text-white text-xs py-2 h-full text-left"
          />
        </View>
        <TouchableOpacity
          onPress={handleSendMessage}
          className="w-9 h-9 bg-brand-violet rounded-xl items-center justify-center shadow-lg border border-brand-violet/15"
        >
          <Send size={14} strokeWidth={1.6} color="#000" />
        </TouchableOpacity>
      </SafeAreaView>
    </View>
  );
}
export default ChatScreen;
