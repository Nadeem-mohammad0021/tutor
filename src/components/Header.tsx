'use client';

import React from 'react';
import Avatar from '@/components/Avatar';

interface HeaderProps {
  title?: string;
  subtitle?: string;
  user?: {
    name: string;
    avatar: string;
    status?: 'online' | 'offline' | 'away';
  };
  showStreak?: boolean;
  streakCount?: number;
  onMenuClick?: () => void;
  onBackClick?: () => void;
  className?: string;
}

const Header: React.FC<HeaderProps> = ({
  title,
  subtitle,
  user,
  showStreak = false,
  streakCount = 0,
  onMenuClick,
  onBackClick,
  className = ''
}) => {
  return (
    <header className={`flex items-center p-6 justify-between pt-8 sticky top-0 z-10 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md ${className}`}>
      <div className="flex items-center gap-3">
        {onBackClick ? (
          <button 
            className="flex items-center justify-center w-10 h-10 rounded-full bg-white/60 dark:bg-black/20 hover:bg-gray-100 dark:hover:bg-white/10 transition-colors"
            onClick={onBackClick}
          >
            <span className="material-symbols-outlined text-gray-600 dark:text-gray-300">arrow_back</span>
          </button>
        ) : (
          <div className="flex items-center gap-3">
            {user && (
              <>
                <Avatar 
                  src={user.avatar} 
                  size="md" 
                  status={user.status}
                />
                <div className="flex flex-col">
                  <span className="text-text-sub dark:text-slate-400 text-xs font-semibold uppercase tracking-wider">
                    {subtitle || 'Welcome back'}
                  </span>
                  <h2 className="text-text-main dark:text-white text-xl font-bold leading-tight tracking-tight">
                    {title || `Hello, ${user.name}`}
                  </h2>
                </div>
              </>
            )}
          </div>
        )}
      </div>
      
      {showStreak && (
        <div className="flex items-center justify-center bg-orange-50 dark:bg-orange-900/20 px-3 py-1.5 rounded-full border border-orange-100 dark:border-orange-800/30 gap-1.5 shadow-sm">
          <span className="material-symbols-outlined text-orange-500 text-[20px] fill-1">local_fire_department</span>
          <p className="text-orange-600 dark:text-orange-400 text-sm font-bold leading-none">{streakCount} Day Streak</p>
        </div>
      )}
    </header>
  );
};

export default Header;