import React from 'react';
import { View, Text } from 'react-native';

interface BadgeProps {
  label: string;
  variant?: 'solid' | 'outline' | 'accent' | 'gold';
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
    case 'gold':
      badgeStyle += 'bg-brand-gold/10 border-brand-gold/25 ';
      textStyle += 'text-brand-gold ';
      break;
  }

  return (
    <View className={`${badgeStyle} ${className}`}>
      <Text className={`${textStyle} ${textClassName}`}>{label}</Text>
    </View>
  );
}
