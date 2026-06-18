import { ArrowRight, Mail, Zap } from "lucide-react-native";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { useAppContext } from "../../context/app-context";

export function EmailVerifyScreen() {
  const { email, setEmail, handleSendEmail, setScreen } = useAppContext();

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      className="flex-1 bg-brand-amber"
    >
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        bounces={false}
        showsVerticalScrollIndicator={false}
      >
        {/* Top Half: Amber Accent Banner */}
        <View className="bg-brand-amber items-center justify-center pt-20 pb-16 px-6">
          <View className="w-16 h-16 bg-white rounded-3xl items-center justify-center shadow-lg mb-5">
            <Zap size={32} color="#000" strokeWidth={2.5} />
          </View>
          <Text className="text-3xl font-black text-black text-center leading-tight">
            Welcome to{"\n"}Campus Market
          </Text>
          <Text className="text-black/75 text-xs font-semibold text-center mt-3 max-w-[280px] leading-relaxed">
            The exclusive marketplace, gig-work, and skill-swap hub for your
            hostel life.
          </Text>
        </View>

        {/* Bottom Half: Dark Login Card */}
        <View className="flex-1 bg-brand-charcoal -mt-6 rounded-t-[36px] px-6 pt-8 pb-12">
          <Text className="text-xl font-extrabold text-white text-left mb-1.5">
            Login to your account
          </Text>
          <Text className="text-zinc-400 text-xs mb-6 text-left">
            Enter your .edu email to continue
          </Text>

          {/* Email Input */}
          <Input
            placeholder="name@university.edu"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            icon={<Mail size={20} color="#71717A" />}
            containerClassName="mb-5 bg-[#1E1E1E] border-brand-border"
          />

          {/* Continue Button */}
          <Button
            label="Continue"
            onPress={handleSendEmail}
            icon={<ArrowRight size={16} color="#000" />}
            className="w-full bg-brand-amber border-brand-amber"
            textClassName="text-black font-extrabold"
          />

          {/* Divider */}
          <View className="flex-row items-center my-8">
            <View className="flex-1 h-[1px] bg-brand-border/40" />
            <Text className="text-zinc-600 text-[10px] font-black tracking-widest mx-4">
              OR
            </Text>
            <View className="flex-1 h-[1px] bg-brand-border/40" />
          </View>

          {/* Google Button */}
          <TouchableOpacity
            onPress={() =>
              alert("Google authentication is not configured in this demo.")
            }
            className="w-full bg-[#1E1E1E] border border-brand-border py-4 rounded-2xl flex-row items-center justify-center mb-8"
          >
            {/* Custom Google colorful 'G' */}
            <View className="flex-row mr-2">
              <Text className="text-[#4285F4] font-black text-sm">G</Text>
              <Text className="text-[#EA4335] font-black text-sm">o</Text>
              <Text className="text-[#FBBC05] font-black text-sm">o</Text>
              <Text className="text-[#4285F4] font-black text-sm">g</Text>
              <Text className="text-[#34A853] font-black text-sm">l</Text>
              <Text className="text-[#EA4335] font-black text-sm">e</Text>
            </View>
            <Text className="text-white text-xs font-bold">
              Continue with Google
            </Text>
          </TouchableOpacity>

          {/* Footer Text */}
          <View className="flex-row justify-center items-center mt-auto">
            <Text className="text-zinc-500 text-xs font-semibold">
              Don't have an account?
            </Text>
            <TouchableOpacity onPress={() => setScreen("auth-profile")}>
              <Text className="text-brand-amber text-xs font-black ml-1.5">
                Sign up
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

export default EmailVerifyScreen;
