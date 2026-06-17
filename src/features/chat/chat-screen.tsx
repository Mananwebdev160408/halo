import React from 'react';
import { View, Text, TextInput, ScrollView, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Clock, Shield, Send, MessageSquare } from 'lucide-react-native';
import { useAppContext } from '../../context/app-context';

export function ChatScreen() {
  const {
    activeChat,
    chatMessage,
    setChatMessage,
    goBack,
    handleSendMessage,
  } = useAppContext();

  return (
    <View className="flex-1 bg-brand-charcoal w-full">
      {/* Header */}
      <SafeAreaView edges={['top']} className="bg-brand-card border-b border-brand-border py-3.5 px-4 flex-row items-center justify-between w-full">
        <View className="flex-row items-center">
          <TouchableOpacity onPress={goBack} className="mr-3">
            <ArrowLeft size={20} color="#FFF" />
          </TouchableOpacity>
          <Image source={{ uri: activeChat.partnerAvatar }} className="w-10 h-10 rounded-full object-cover" />
          <View className="ml-3 items-start">
            <Text className="text-white text-sm font-bold">{activeChat.partnerName}</Text>
            <Text className="text-brand-gold text-[10px] font-bold uppercase tracking-wider">
              Active Now
            </Text>
          </View>
        </View>

        <View className="bg-brand-charcoal border border-brand-border px-3 py-1.5 rounded-xl flex-row items-center">
          <Clock size={12} color="#E05A47" />
          <Text className="text-brand-red text-xs font-mono font-black ml-1.5">{activeChat.timeLeft}</Text>
        </View>
      </SafeAreaView>

      {/* Safety Banner */}
      <View className="bg-brand-gold/10 border-b border-brand-gold/20 py-2.5 px-4 flex-row items-center justify-center">
        <Shield size={12} color="#DF9B31" />
        <Text className="text-brand-gold text-[10px] font-bold ml-1.5">
          Safe Exchange: Meet in public spots like the Library or Mess.
        </Text>
      </View>

      {/* Item summary */}
      <View className="bg-brand-card/45 border-b border-brand-border p-3.5 flex-row items-center">
        <View className="w-10 h-10 rounded-lg bg-brand-charcoal items-center justify-center border border-brand-border">
          <MessageSquare size={20} color="#DF9B31" />
        </View>
        <View className="ml-3 flex-1 items-start">
          <Text className="text-white text-xs font-bold">{activeChat.itemName}</Text>
          <Text className="text-zinc-550 text-[10px]">
            ₹{activeChat.itemPrice.toLocaleString()} • {activeChat.itemType}
          </Text>
        </View>
      </View>

      {/* Messages */}
      <ScrollView className="flex-1 px-4 py-4 w-full" contentContainerStyle={{ paddingBottom: 25 }} showsVerticalScrollIndicator={false}>
        {activeChat.messages.map((msg, i) => {
          const isMe = msg.sender === 'me';
          return (
            <View key={i} className={`mb-4 max-w-[80%] ${isMe ? 'self-end items-end' : 'self-start items-start'}`}>
              <View
                className={`px-4 py-3 rounded-2xl ${
                  isMe ? 'bg-brand-gold rounded-tr-none' : 'bg-brand-card border border-brand-border rounded-tl-none'
                }`}
              >
                <Text className={`text-sm font-semibold ${isMe ? 'text-black' : 'text-zinc-200'}`}>{msg.text}</Text>
              </View>
              <Text className="text-[9px] text-zinc-650 mt-1">{msg.time}</Text>
            </View>
          );
        })}
      </ScrollView>

      {/* Input controls */}
      <SafeAreaView edges={['bottom']} className="bg-brand-card border-t border-brand-border px-4 py-3.5 flex-row items-center space-x-3 w-full">
        <View className="flex-1 bg-brand-charcoal border border-brand-border rounded-xl px-4 py-1 flex-row items-center">
          <TextInput
            placeholder="Type a ghost message..."
            placeholderTextColor="#71717A"
            value={chatMessage}
            onChangeText={setChatMessage}
            className="flex-1 text-white text-sm py-1.5 h-full text-left"
          />
        </View>
        <TouchableOpacity
          onPress={handleSendMessage}
          className="w-10 h-10 bg-brand-gold rounded-xl items-center justify-center shadow-md"
        >
          <Send size={16} color="#000" />
        </TouchableOpacity>
      </SafeAreaView>
    </View>
  );
}
export default ChatScreen;
