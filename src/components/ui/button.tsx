import React from 'react';
import { Text, TouchableOpacity, TouchableOpacityProps, ActivityIndicator } from 'react-native';

interface ButtonProps extends TouchableOpacityProps {
  variant?: 'primary' | 'secondary' | 'outline' | 'danger';
  label: string;
  loading?: boolean;
  textClassName?: string;
  icon?: React.ReactNode;
}

export function Button({
  variant = 'primary',
  label,
  loading = false,
  textClassName = '',
  icon,
  className = '',
  disabled,
  ...props
}: ButtonProps) {
  let btnStyle = 'flex-row items-center justify-center py-3.5 px-6 rounded-2xl transition-all ';
  let textStyle = 'text-sm font-extrabold tracking-wide ';

  switch (variant) {
    case 'primary':
      btnStyle += 'bg-brand-violet border border-brand-violet ';
      textStyle += 'text-black ';
      break;
    case 'secondary':
      btnStyle += 'bg-brand-gray border border-brand-border ';
      textStyle += 'text-white ';
      break;
    case 'outline':
      btnStyle += 'bg-transparent border border-brand-border ';
      textStyle += 'text-white ';
      break;
    case 'danger':
      btnStyle += 'bg-brand-red ';
      textStyle += 'text-white ';
      break;
  }

  if (disabled || loading) {
    btnStyle += 'opacity-50 ';
  }

  return (
    <TouchableOpacity
      disabled={disabled || loading}
      className={`${btnStyle} ${className}`}
      {...props}
    >
      {loading ? (
        <ActivityIndicator size="small" color={variant === 'primary' ? '#000' : '#FFF'} />
      ) : (
        <>
          {icon && <React.Fragment>{icon}</React.Fragment>}
          <Text className={`${textStyle} ${textClassName} ${icon ? 'ml-2' : ''}`}>{label}</Text>
        </>
      )}
    </TouchableOpacity>
  );
}
