import React from 'react';
import { DATA } from '../config/siteData';

interface WordmarkProps {
  theme?: 'light' | 'dark';
  size?: 'header' | 'sm' | 'md' | 'lg';
  className?: string;
}

export const Wordmark: React.FC<WordmarkProps> = ({
  theme = 'dark',
  size = 'md',
  className = '',
}) => {
  const titleColor = theme === 'light' ? 'text-white' : 'text-[#14213D]';
  const subtitleColor = theme === 'light' ? 'text-white/80' : 'text-[#D63B3B]';

  const sizeClasses = {
    header: {
      title: 'text-lg lg:text-3xl font-extrabold tracking-tight leading-none',
      subtitle: 'text-[10px] sm:text-xs font-light tracking-[0.22em] uppercase mt-1',
    },
    sm: {
      title: 'text-lg lg:text-2xl font-extrabold tracking-tight leading-none',
      subtitle: 'text-[10px] sm:text-xs font-light tracking-[0.22em] uppercase mt-1',
    },
    md: {
      title: 'text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight leading-none',
      subtitle: 'text-xs font-light tracking-[0.25em] uppercase mt-1',
    },
    lg: {
      title: 'text-2xl sm:text-4xl font-extrabold tracking-tight leading-none',
      subtitle: 'text-xs sm:text-sm font-light tracking-[0.28em] uppercase mt-1.5',
    },
  }[size];

  return (
    <div className={`inline-flex flex-col min-w-0 max-w-full select-none ${className}`}>
      <span className={`font-heading uppercase truncate ${titleColor} ${sizeClasses.title}`}>
        {DATA.COMPANY_NAME}
      </span>
      <span className={`truncate ${subtitleColor} ${sizeClasses.subtitle}`}>
        {DATA.COMPANY_SUBTITLE}
      </span>
    </div>
  );
};
