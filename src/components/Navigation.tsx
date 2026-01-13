'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface NavItem {
  name: string;
  icon: string;
  path: string;
}

interface NavigationProps {
  items: NavItem[];
  className?: string;
}

const Navigation: React.FC<NavigationProps> = ({ 
  items, 
  className = '' 
}) => {
  const pathname = usePathname();

  return (
    <nav className={`w-full bg-surface-light/95 dark:bg-surface-dark/95 backdrop-blur-lg border-t border-slate-100 dark:border-slate-800 pb-safe pt-2 px-6 shadow-nav ${className}`}>
      <div className="flex items-center justify-between h-16">
        {items.map((item, index) => {
          const isActive = pathname === item.path;
          return (
            <Link 
              key={index} 
              href={item.path}
              className="flex flex-col items-center justify-center w-12 gap-1 group"
            >
              <span className={`material-symbols-outlined text-[26px] ${
                isActive 
                  ? 'text-primary group-hover:scale-110 transition-transform' 
                  : 'text-slate-400 dark:text-slate-500 group-hover:text-primary transition-colors'
              }`}>
                {item.icon}
              </span>
              <span className={`text-[10px] ${
                isActive 
                  ? 'font-bold text-primary' 
                  : 'font-medium text-slate-400 dark:text-slate-500 group-hover:text-primary transition-colors'
              }`}>
                {item.name}
              </span>
            </Link>
          );
        })}
      </div>
      {/* iOS Home Indicator Spacing */}
      <div className="h-5 w-full"></div>
    </nav>
  );
};

export default Navigation;