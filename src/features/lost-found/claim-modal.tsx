import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { X } from 'lucide-react-native';
import { useAppContext } from '../../context/app-context';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';

export function ClaimModal() {
  const {
    claimAnswer,
    setClaimAnswer,
    showClaimModal,
    setShowClaimModal,
    selectedLostItem,
    handleClaimSubmit,
  } = useAppContext();

  if (!showClaimModal || !selectedLostItem) return null;

  return (
    <View className="absolute inset-0 bg-black/80 justify-center items-center px-6 z-50 w-full h-full">
      <View className="w-full bg-brand-card border border-brand-border p-6 rounded-3xl shadow-2xl">
        <View className="flex-row justify-between items-center mb-4">
          <Text className="text-white text-lg font-bold text-left">Claim {selectedLostItem.title}</Text>
          <TouchableOpacity onPress={() => setShowClaimModal(false)}>
            <X size={20} color="#71717A" />
          </TouchableOpacity>
        </View>

        <View className="bg-brand-charcoal p-3 rounded-xl border border-brand-border mb-5 items-start">
          <Text className="text-zinc-400 text-[10px] font-bold uppercase text-left">Security Question</Text>
          <Text className="text-brand-violet text-xs mt-1 font-semibold text-left">
            {selectedLostItem.securityQuestion}
          </Text>
        </View>

        <Text className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2 text-left">Describe the Answer / Proof</Text>
        <Input
          placeholder="e.g. My case is green with a small scratch on the hinge..."
          value={claimAnswer}
          onChangeText={setClaimAnswer}
          multiline
          containerClassName="mb-6 h-24 items-start"
        />

        <Button
          label="Submit Claim Request"
          onPress={handleClaimSubmit}
          className="w-full"
        />
      </View>
    </View>
  );
}
export default ClaimModal;
