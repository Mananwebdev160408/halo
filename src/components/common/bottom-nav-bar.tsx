import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Layers, Calendar, Briefcase, Award, User } from 'lucide-react-native';
import { useAppContext, TabState } from '../../context/app-context';

export function BottomNavBar() {
  const { activeTab, setActiveTab, setScreen, setHomeSubScreen } = useAppContext();

  const tabs = [
    { label: 'Home', tab: 'home' as TabState, icon: Layers },
    { label: 'Rentals', tab: 'rentals' as TabState, icon: Calendar },
    { label: 'Gigs', tab: 'gigs' as TabState, icon: Briefcase },
    { label: 'Swap', tab: 'swap' as TabState, icon: Award },
    { label: 'Profile', tab: 'profile' as TabState, icon: User },
  ];

  return (
    <SafeAreaView edges={['bottom']} className="bg-brand-charcoal border-t border-brand-border py-1.5 flex-row justify-around items-center w-full">
      {tabs.map((btn) => {
        const active = activeTab === btn.tab;
        return (
          <TouchableOpacity
            key={btn.tab}
            onPress={() => {
              setActiveTab(btn.tab);
              setScreen('dashboard');
              if (btn.tab === 'home') setHomeSubScreen('directory');
            }}
            className="items-center py-1 w-14"
          >
            <btn.icon size={20} color={active ? '#DF9B31' : '#71717A'} />
            <Text className={`text-[9px] font-bold mt-1 ${active ? 'text-brand-gold' : 'text-zinc-500'}`}>
              {btn.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </SafeAreaView>
  );
}
export default BottomNavBar;
