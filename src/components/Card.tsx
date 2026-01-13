'use client';

import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'surface' | 'glass';
}

const Card: React.FC<CardProps> = ({ 
  children, 
  className = '',
  variant = 'default'
}) => {
  const baseClasses = 'rounded-2xl border transition-all duration-200';
  
  const variantClasses = {
    default: 'bg-surface-light dark:bg-surface-dark border-slate-100 dark:border-slate-800 shadow-sm',
    surface: 'bg-surface-light dark:bg-surface-dark border-slate-100 dark:border-slate-800',
    glass: 'glass-panel border-transparent shadow-sm'
  };

  const classes = `${baseClasses} ${variantClasses[variant]} ${className}`;

  return (
    <div className={classes}>
      {children}
    </div>
  );
};

export default Card;