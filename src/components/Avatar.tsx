'use client';

import React from 'react';

interface AvatarProps {
  src?: string;
  alt?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  status?: 'online' | 'offline' | 'away';
  className?: string;
}

const Avatar: React.FC<AvatarProps> = ({
  src,
  alt = 'Avatar',
  size = 'md',
  status,
  className = ''
}) => {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-16 h-16',
    xl: 'w-32 h-32'
  };

  const roundedClasses = size === 'xl' ? 'rounded-[2.5rem]' : 'rounded-full';

  const avatarClasses = `${sizeClasses[size]} ${roundedClasses} ${src ? 'bg-cover bg-center' : 'bg-gray-200'} ${className}`;

  const statusClasses = {
    online: 'bg-green-400',
    offline: 'bg-gray-400',
    away: 'bg-yellow-400'
  };

  return (
    <div className="relative inline-block">
      {src ? (
        <div 
          className={`${avatarClasses} border-2 border-white dark:border-surface-dark`}
          style={{ backgroundImage: `url(${src})` }}
        />
      ) : (
        <div className={`${avatarClasses} flex items-center justify-center border-2 border-white dark:border-surface-dark`}>
          <span className="text-gray-500">?</span>
        </div>
      )}
      {status && (
        <div className={`absolute bottom-0 right-0 w-1/4 h-1/4 rounded-full border-2 border-white dark:border-surface-dark ${statusClasses[status]}`} />
      )}
    </div>
  );
};

export default Avatar;