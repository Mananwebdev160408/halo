import React, { useState, useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, TextInput, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { ArrowLeft, ArrowRight, Zap, Lock, RotateCcw } from 'lucide-react-native';
import { useAppContext } from '../../context/app-context';
import { Button } from '../../components/ui/button';

export function OtpVerifyScreen() {
  const { email, goBack, handleVerifyOtp } = useAppContext();
  const [code, setCode] = useState('527');
  const [timer, setTimer] = useState(37);
  const textInputRef = useRef<TextInput>(null);

  // Focus input automatically on mount
  useEffect(() => {
    setTimeout(() => {
      textInputRef.current?.focus();
    }, 100);
  }, []);

  // Countdown timer logic
  useEffect(() => {
    if (timer === 0) return;
    const interval = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [timer]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleResend = () => {
    setTimer(60);
    setCode('');
    alert('A new 4-digit code has been sent.');
  };

  const codeArray = code.split('');
  const cells = Array(4).fill('');

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className="flex-1 bg-brand-charcoal"
    >
      <ScrollView 
        contentContainerStyle={{ flexGrow: 1 }} 
        bounces={false}
        showsVerticalScrollIndicator={false}
      >
        {/* Top Half: Violet Accent Banner with Back Arrow */}
        <View className="bg-[#7C3AED] items-center justify-center pt-24 pb-16 px-6 rounded-b-[40px] relative">
          <TouchableOpacity
            onPress={goBack}
            className="absolute top-16 left-6 w-10 h-10 bg-black/15 rounded-full items-center justify-center z-10"
          >
            <ArrowLeft size={18} color="#FFF" />
          </TouchableOpacity>

          <View className="w-16 h-16 bg-white rounded-3xl items-center justify-center shadow-lg mb-5">
            <Zap size={32} color="#000" strokeWidth={2.5} />
          </View>
          <Text className="text-3xl font-black text-white text-center leading-tight">
            Verify Your Email
          </Text>
          <Text className="text-white/75 text-xs font-semibold text-center mt-3 max-w-[280px] leading-relaxed">
            We've sent a 4-digit code to{"\n"}
            <Text className="text-white font-extrabold">{email || 'student@university.edu'}</Text>
          </Text>
        </View>

        {/* Bottom Half: OTP Code Card */}
        <View className="flex-1 bg-brand-charcoal -mt-6 rounded-t-[36px] px-6 pt-8 pb-12">
          <Text className="text-zinc-400 text-xs mb-6 text-left">
            Enter the 4-digit code
          </Text>

          {/* Hidden input to capture keyboard entries */}
          <TextInput
            ref={textInputRef}
            value={code}
            onChangeText={(text) => {
              const cleaned = text.replace(/[^0-9]/g, '');
              if (cleaned.length <= 4) {
                setCode(cleaned);
              }
            }}
            keyboardType="number-pad"
            style={{ position: 'absolute', opacity: 0, width: 0, height: 0 }}
          />

          {/* Visible Digit Cells */}
          <TouchableOpacity 
            activeOpacity={1}
            onPress={() => textInputRef.current?.focus()}
            className="flex-row justify-center space-x-4 mb-8"
          >
            {cells.map((_, index) => {
              const isFocused = codeArray.length === index;
              const hasVal = codeArray[index] !== undefined;
              const char = hasVal ? codeArray[index] : '';

              return (
                <View
                  key={index}
                  className={`w-14 h-14 border rounded-xl items-center justify-center bg-[#1E1E1E] transition-all ${
                    isFocused ? 'border-[#7C3AED] border-2 shadow-sm' : 'border-brand-border'
                  }`}
                >
                  {isFocused ? (
                    <Text className="text-[#7C3AED] text-xl font-black">|</Text>
                  ) : (
                    <Text className="text-white text-lg font-bold">{char}</Text>
                  )}
                </View>
              );
            })}
          </TouchableOpacity>

          {/* Timer and Resend Action */}
          <View className="items-center mb-8">
            {timer > 0 ? (
              <View className="flex-row items-center justify-center space-x-1.5">
                <RotateCcw size={12} color="#71717A" />
                <Text className="text-zinc-500 text-xs font-semibold">
                  Resend code in {formatTime(timer)}
                </Text>
              </View>
            ) : (
              <TouchableOpacity onPress={handleResend} className="flex-row items-center space-x-1.5">
                <RotateCcw size={12} color="#7C3AED" />
                <Text className="text-[#7C3AED] text-xs font-black">
                  Resend Code Now
                </Text>
              </TouchableOpacity>
            )}
          </View>

          {/* Continue button */}
          <Button
            label="Verify & Continue"
            onPress={handleVerifyOtp}
            icon={<ArrowRight size={16} color="#000" />}
            className="w-full bg-[#7C3AED] border-[#7C3AED] mb-8"
            textClassName="text-black font-extrabold"
            disabled={code.length !== 4}
          />

          {/* Encrypted Notice footer */}
          <View className="flex-row items-center justify-center space-x-2 mt-auto">
            <Lock size={12} color="#71717A" />
            <Text className="text-zinc-500 text-[10px] uppercase font-bold tracking-wider">
              Secure encrypted verification
            </Text>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

export default OtpVerifyScreen;
