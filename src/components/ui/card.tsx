import React from 'react';
import { View, ViewProps } from 'react-native';

export function Card({ children, className = '', ...props }: ViewProps) {
  return (
    <View
      className={`bg-brand-card border border-brand-border p-4 rounded-3xl ${className}`}
      {...props}
    >
      {children}
    </View>
  );
}
