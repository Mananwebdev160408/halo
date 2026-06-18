import React, { useState } from 'react';
import { View, TextInput, TextInputProps } from 'react-native';

interface InputProps extends TextInputProps {
  icon?: React.ReactNode;
  containerClassName?: string;
}

export function Input({ icon, containerClassName = '', onFocus, onBlur, ...props }: InputProps) {
  const [focused, setFocused] = useState(false);

  return (
    <View
      className={`bg-brand-gray border rounded-xl px-4 py-3.5 flex-row items-center transition-all ${
        focused ? 'border-brand-violet' : 'border-brand-border'
      } ${containerClassName}`}
    >
      {icon && <View className="mr-3">{icon}</View>}
      <TextInput
        placeholderTextColor="#71717A"
        className="flex-1 text-white text-sm font-medium h-full text-left"
        onFocus={(e) => {
          setFocused(true);
          onFocus?.(e);
        }}
        onBlur={(e) => {
          setFocused(false);
          onBlur?.(e);
        }}
        {...props}
      />
    </View>
  );
}
