import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { MapPin, DollarSign, Send, X } from 'lucide-react-native';
import { useAppContext } from '../../context/app-context';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';

export function PostNeedModal() {
  const {
    newNeedText,
    setNewNeedText,
    newNeedRoom,
    setNewNeedRoom,
    newNeedFee,
    setNewNeedFee,
    showPostNeedModal,
    setShowPostNeedModal,
    handlePostNeed,
  } = useAppContext();

  if (!showPostNeedModal) return null;

  return (
    <View className="absolute inset-0 bg-black/80 justify-center items-center px-6 z-50 w-full h-full">
      <View className="w-full bg-brand-card border border-brand-border p-6 rounded-3xl shadow-2xl">
        <View className="flex-row justify-between items-center mb-4">
          <Text className="text-white text-lg font-bold text-left">Post a Need</Text>
          <TouchableOpacity onPress={() => setShowPostNeedModal(false)}>
            <X size={20} color="#71717A" />
          </TouchableOpacity>
        </View>
        <Text className="text-zinc-500 text-xs mb-4 text-left">
          Request a quick errand or delivery from a student heading back.
        </Text>

        <Text className="text-zinc-400 text-[10px] uppercase font-bold tracking-wider mb-2 text-left">What Do You Need?</Text>
        <Input
          placeholder="e.g. I need 2 packets of chips and a cold drink from the canteen"
          value={newNeedText}
          onChangeText={setNewNeedText}
          multiline
          containerClassName="mb-4 h-20 items-start"
        />

        <Text className="text-zinc-400 text-[10px] uppercase font-bold tracking-wider mb-2 text-left">Deliver To Room/Hostel</Text>
        <Input
          placeholder="e.g. SR Block A, Room 302"
          value={newNeedRoom}
          onChangeText={setNewNeedRoom}
          icon={<MapPin size={14} color="#71717A" />}
          containerClassName="mb-4"
        />

        <Text className="text-zinc-400 text-[10px] uppercase font-bold tracking-wider mb-2 text-left">Offer Fee Reward (₹)</Text>
        <Input
          placeholder="e.g. 50"
          value={newNeedFee}
          onChangeText={setNewNeedFee}
          keyboardType="numeric"
          icon={<DollarSign size={14} color="#F2AA42" />}
          containerClassName="mb-6"
        />

        <Button
          label="Post Need"
          onPress={handlePostNeed}
          icon={<Send size={14} color="#000" />}
          className="w-full"
        />
      </View>
    </View>
  );
}
export default PostNeedModal;
