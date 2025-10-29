'use client';

import React from 'react';
import { ButtonProps } from '@/types/top';

const Button: React.FC<ButtonProps> = ({ 
  children, 
  onClick, 
  variant = 'primary',
  className = '',
  disabled = false
}) => {
  const baseClasses = "text-white  text-[18px] leading-[26px] font-light px-16 py-4 rounded-sm transition-opacity";
  
  const variantClasses = {
    primary: "bg-gradient-to-b from-[#FFCC21] to-[#FF963C] hover:opacity-90",
    secondary: "bg-[#414141] hover:opacity-80"
  };

  return (
    <button
      onClick={disabled ? undefined : onClick}
      disabled={disabled}
      className={`${baseClasses} ${variantClasses[variant]} ${className} ${disabled ? 'opacity-50 cursor-not-allowed hover:opacity-50 ' : 'cursor-pointer'}`}
    >
      {children}
    </button>
  );
};

export default Button;

