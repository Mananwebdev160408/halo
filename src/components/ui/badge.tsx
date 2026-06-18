import React from 'react';
import { View, Text } from 'react-native';

interface BadgeProps {
  label: string;
  variant?: 'solid' | 'outline' | 'accent' | 'violet' | 'emerald';
  className?: string;
  textClassName?: string;
}

export function Badge({ label, variant = 'outline', className = '', textClassName = '' }: BadgeProps) {
  let badgeStyle = 'px-3 py-1.5 rounded-xl border ';
  let textStyle = 'text-[10px] font-extrabold uppercase tracking-wider ';

  switch (variant) {
    case 'solid':
      badgeStyle += 'bg-black border-transparent ';
      textStyle += 'text-white ';
      break;
    case 'outline':
      badgeStyle += 'bg-transparent border-brand-border ';
      textStyle += 'text-white ';
      break;
    case 'accent':
      badgeStyle += 'bg-brand-red/10 border-brand-red/25 ';
      textStyle += 'text-brand-red ';
      break;
    case 'violet':
      badgeStyle += 'bg-brand-violet/10 border-brand-violet/25 ';
      textStyle += 'text-brand-violet ';
      break;
    case 'emerald':
      badgeStyle += 'bg-emerald-500/10 border-emerald-500/25 ';
      textStyle += 'text-emerald-500 ';
      break;
  }

  return (
    <View className={`${badgeStyle} ${className}`}>
      <Text className={`${textStyle} ${textClassName}`}>{label}</Text>
    </View>
  );
}
