import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { ArrowLeft, Shield, Check } from 'lucide-react-native';
import { useAppContext } from '../../context/app-context';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';

export function OtpVerifyScreen() {
  const { email, goBack, handleVerifyOtp } = useAppContext();

  return (
    <View className="flex-1 bg-brand-charcoal justify-center items-center px-6 w-full">
      <TouchableOpacity
        onPress={goBack}
        className="absolute top-16 left-6 w-10 h-10 bg-brand-card border border-brand-border rounded-xl items-center justify-center"
      >
        <ArrowLeft size={18} color="#FFF" />
      </TouchableOpacity>

      <View className="items-center mb-8">
        <View className="w-14 h-14 bg-brand-card border border-brand-border rounded-2xl items-center justify-center mb-4">
          <Shield size={28} color="#7C3AED" />
        </View>
        <Text className="text-2xl font-bold text-white text-center">Verify Account</Text>
        <Text className="text-zinc-400 text-xs mt-2 text-center max-w-xs leading-normal">
          We've sent a 4-digit code to your email:{'\n'}
          <Text className="text-brand-violet font-medium">{email || 'student@university.edu'}</Text>
        </Text>
      </View>

      <Card className="w-full p-6 items-center">
        <View className="flex-row justify-center space-x-4 mb-6">
          {['5', '2', '3', '4'].map((num, i) => (
            <View
              key={i}
              className="w-12 h-12 border border-brand-violet bg-brand-charcoal rounded-xl items-center justify-center"
            >
              <Text className="text-white text-lg font-bold">{num}</Text>
            </View>
          ))}
        </View>

        <Text className="text-zinc-500 text-xs mb-6">
          Resend in 00:37
        </Text>

        <Button
          label="Verify & Continue"
          onPress={handleVerifyOtp}
          className="w-full"
        />
      </Card>

      <View className="mt-6 flex-row items-center space-x-1.5">
        <Check size={14} color="#7C3AED" />
        <Text className="text-[10px] text-zinc-500 uppercase tracking-wider font-semibold">
          Secure Encrypted Verification
        </Text>
      </View>
    </View>
  );
}
export default OtpVerifyScreen;
