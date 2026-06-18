import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  ArrowLeft,
  User,
  ShieldCheck,
  Lock,
  Mail,
  Phone,
  CreditCard,
  TrendingUp,
  HelpCircle,
  FileText,
  ShieldAlert,
  LogOut,
  ChevronRight,
  Wallet,
  Check
} from 'lucide-react-native';
import { useAppContext } from '../../context/app-context';

export function AccountSettingsScreen() {
  const { navigate, setScreen, goBack } = useAppContext();
  const insets = useSafeAreaInsets();

  const handleAlert = (setting: string) => {
    Alert.alert(setting, `${setting} feature is under development.`);
  };

  const accountSections = [
    {
      title: 'ACCOUNT',
      items: [
        {
          label: 'Personal Information',
          desc: 'Update your personal details',
          icon: User,
          action: () => navigate('edit-profile'),
        },
        {
          label: 'Verification Status',
          desc: 'Pro Verified',
          icon: ShieldCheck,
          isVerification: true,
          action: () => {},
        },
        {
          label: 'Change Password',
          desc: 'Update your password',
          icon: Lock,
          action: () => handleAlert('Change Password'),
        },
        {
          label: 'Email Preferences',
          desc: 'Manage email notifications',
          icon: Mail,
          action: () => handleAlert('Email Preferences'),
        },
        {
          label: 'Phone Preferences',
          desc: 'Manage SMS preferences',
          icon: Phone,
          action: () => handleAlert('Phone Preferences'),
        },
      ],
    },
    {
      title: 'PAYMENTS & EARNINGS',
      items: [
        {
          label: 'Payment Methods',
          desc: 'Manage your payment options',
          icon: CreditCard,
          action: () => handleAlert('Payment Methods'),
        },
        {
          label: 'Earnings History',
          desc: 'View your earnings and payouts',
          icon: TrendingUp,
          action: () => handleAlert('Earnings History'),
        },
        {
          label: 'Payout Settings',
          desc: 'Update bank or UPI details',
          icon: Wallet,
          action: () => handleAlert('Payout Settings'),
        },
      ],
    },
    {
      title: 'SUPPORT',
      items: [
        {
          label: 'Help & Support',
          desc: 'Get help or contact support',
          icon: HelpCircle,
          action: () => handleAlert('Help & Support'),
        },
        {
          label: 'Terms of Service',
          desc: 'Read our terms and conditions',
          icon: FileText,
          action: () => handleAlert('Terms of Service'),
        },
        {
          label: 'Privacy Policy',
          desc: 'Read our privacy policy',
          icon: ShieldAlert,
          action: () => handleAlert('Privacy Policy'),
        },
      ],
    },
  ];

  const handleLogout = () => {
    Alert.alert('Log Out', 'Are you sure you want to log out of Halo?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Log Out',
        style: 'destructive',
        onPress: () => {
          setScreen('auth-email');
        },
      },
    ]);
  };

  return (
    <View className="flex-1 bg-brand-violet">
      {/* Header */}
      <View
        className="flex-row items-center px-5 pb-10 bg-brand-violet"
        style={{ paddingTop: insets.top + 10 }}
      >
        <TouchableOpacity
          onPress={goBack}
          className="w-10 h-10 rounded-full bg-brand-charcoal/90 items-center justify-center mr-4 border border-brand-border/20"
        >
          <ArrowLeft size={18} color="#7C3AED" strokeWidth={2.5} />
        </TouchableOpacity>
        <Text className="text-brand-charcoal font-black text-xl tracking-tight">
          Account Settings
        </Text>
      </View>

      {/* Body Container */}
      <ScrollView
        className="flex-1 bg-brand-charcoal -mt-5 rounded-t-[32px] overflow-hidden"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingTop: 24, paddingHorizontal: 20, paddingBottom: 40 }}
      >
        {accountSections.map((section, secIdx) => (
          <View key={secIdx} className="mb-4">
            <Text className="text-zinc-500 text-[10px] font-black tracking-widest uppercase mb-3 text-left">
              {section.title}
            </Text>
            {section.items.map((item, itemIdx) => {
              const IconComp = item.icon;
              return (
                <TouchableOpacity
                  key={itemIdx}
                  onPress={item.action}
                  disabled={item.isVerification}
                  className="bg-[#1E1E1E] border border-brand-border rounded-2xl p-4 flex-row items-center justify-between mb-3"
                >
                  <View className="flex-row items-center flex-1">
                    <View className="w-9 h-9 rounded-full bg-brand-violet/10 border border-brand-violet/20 items-center justify-center mr-3">
                      <IconComp size={16} color="#7C3AED" strokeWidth={2} />
                    </View>
                    <View className="items-start flex-1">
                      <Text className="text-white text-xs font-bold">
                        {item.label}
                      </Text>
                      {item.isVerification ? (
                        <View className="flex-row items-center mt-1">
                          <Text className="text-brand-violet text-[9px] font-black uppercase tracking-wider mr-1.5">
                            {item.desc}
                          </Text>
                        </View>
                      ) : (
                        <Text className="text-zinc-500 text-[10px] mt-0.5">
                          {item.desc}
                        </Text>
                      )}
                    </View>
                  </View>

                  {item.isVerification ? (
                    <View className="w-5 h-5 rounded-full bg-brand-violet/10 border border-brand-violet/20 items-center justify-center">
                      <Check size={12} color="#7C3AED" strokeWidth={3} />
                    </View>
                  ) : (
                    <ChevronRight size={14} color="#71717A" />
                  )}
                </TouchableOpacity>
              );
            })}
          </View>
        ))}

        {/* Log Out Button */}
        <TouchableOpacity
          onPress={handleLogout}
          className="bg-[#1E1E1E] border border-brand-border rounded-2xl p-4 flex-row items-center mb-6 mt-4"
        >
          <View className="w-9 h-9 rounded-full bg-brand-red/10 border border-brand-red/20 items-center justify-center mr-3">
            <LogOut size={16} color="#E05A47" />
          </View>
          <Text className="text-brand-red text-xs font-black uppercase tracking-wider">
            Log Out
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

export default AccountSettingsScreen;
