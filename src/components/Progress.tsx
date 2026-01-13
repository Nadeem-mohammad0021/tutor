'use client';

import React from 'react';

interface ProgressProps {
  value: number; // Current value (0-100)
  max?: number; // Max value (default: 100)
  label?: string;
  showPercentage?: boolean;
  className?: string;
}

const Progress: React.FC<ProgressProps> = ({
  value,
  max = 100,
  label,
  showPercentage = false,
  className = ''
}) => {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100));

  return (
    <div className={`w-full ${className}`}>
      {label && (
        <div className="flex justify-between items-baseline mb-2">
          <span className="text-text-main dark:text-white font-medium">{label}</span>
          {showPercentage && (
            <span className="text-primary font-bold text-sm bg-primary/10 px-2 py-1 rounded-lg">
              {Math.round(percentage)}%
            </span>
          )}
        </div>
      )}
      <div className="relative w-full h-4 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
        <div 
          className="absolute top-0 left-0 h-full bg-primary rounded-full transition-all duration-1000 ease-out"
          style={{ width: `${percentage}%` }}
        >
          <div className="absolute top-0 right-0 bottom-0 w-full bg-gradient-to-r from-transparent to-white/20"></div>
        </div>
      </div>
    </div>
  );
};

export default Progress;