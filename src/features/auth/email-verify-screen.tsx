import React from 'react';
import { View, Text } from 'react-native';
import { ArrowRight, Layers, Shield, MessageSquare } from 'lucide-react-native';
import { useAppContext } from '../../context/app-context';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Card } from '../../components/ui/card';

export function EmailVerifyScreen() {
  const { email, setEmail, handleSendEmail } = useAppContext();

  return (
    <View className="flex-1 bg-brand-charcoal justify-center items-center px-6 w-full">
      <View className="items-center mb-8">
        <View className="w-16 h-16 bg-brand-card border border-brand-border rounded-2xl items-center justify-center mb-4 shadow-xl">
          <Layers size={36} color="#DF9B31" />
        </View>
        <Text className="text-3xl font-black text-white tracking-tight text-center uppercase">
          Campus Market
        </Text>
        <Text className="text-zinc-400 text-sm mt-2 text-center max-w-xs leading-relaxed">
          The exclusive marketplace, gig-work, and skill-swap hub for your hostel life.
        </Text>
      </View>

      <Card className="w-full p-6">
        <Text className="text-lg font-bold text-white mb-1 text-left">Verify Your Status</Text>
        <Text className="text-zinc-400 text-xs mb-5 text-left">
          Enter your <Text className="text-brand-gold font-semibold">.edu</Text> email address to get access to the campus ecosystem.
        </Text>

        <Input
          placeholder="name@university.edu"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          icon={<MessageSquare size={20} color="#71717A" />}
          containerClassName="mb-4"
        />

        <Button
          label="Send Verification Code"
          onPress={handleSendEmail}
          icon={<ArrowRight size={16} color="#000" />}
          className="w-full"
        />
      </Card>

      <View className="w-full mt-6 bg-brand-card/60 border border-brand-border px-4 py-3 rounded-2xl flex-row items-center">
        <Shield size={20} color="#DF9B31" />
        <Text className="text-[11px] text-zinc-400 ml-3 flex-1 leading-normal text-left">
          We only allow students from verified educational institutions to ensure a safe and trusted community.
        </Text>
      </View>

      <View className="absolute bottom-10 flex-row justify-center space-x-2">
        <Text className="text-[10px] text-zinc-500">By continuing, you agree to our</Text>
        <Text className="text-[10px] text-brand-gold font-semibold underline">Terms & Privacy</Text>
      </View>
    </View>
  );
}
export default EmailVerifyScreen;
