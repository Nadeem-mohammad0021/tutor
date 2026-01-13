'use client';

import React from 'react';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'icon';
  size?: 'sm' | 'md' | 'lg';
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
}

const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  onClick,
  className = '',
  disabled = false
}) => {
  const baseClasses = 'flex items-center justify-center rounded-full font-bold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2';
  
  const variantClasses = {
    primary: disabled 
      ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
      : 'bg-primary hover:bg-primary-dark text-[#111618] shadow-lg shadow-primary/25 hover:shadow-primary/40',
    secondary: disabled
      ? 'bg-gray-100 dark:bg-gray-700 text-gray-400 cursor-not-allowed'
      : 'bg-surface-light dark:bg-surface-dark hover:bg-gray-100 dark:hover:bg-gray-700 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700',
    icon: disabled
      ? 'bg-gray-100 dark:bg-gray-800 text-gray-400 cursor-not-allowed'
      : 'bg-white/60 dark:bg-black/20 hover:bg-gray-100 dark:hover:bg-white/10'
  };

  const sizeClasses = {
    sm: 'h-10 px-4 text-sm',
    md: 'h-12 px-6 text-base',
    lg: 'h-14 px-6 text-lg'
  };

  const classes = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  return (
    <button 
      className={classes}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

export default Button;