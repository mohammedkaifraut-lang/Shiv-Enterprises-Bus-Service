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
  const subtitleColor = theme === 'light' ? 'text-white/85' : 'text-[#D63B3B]';

  const parts = DATA.COMPANY_NAME.split(/\s+/);
  const primaryLine = parts.slice(0, 2).join(' ');
  const secondaryLine = parts.slice(2).join(' ');

  const sizeClasses = {
    header: {
      title: 'text-[15px] min-[360px]:text-base sm:text-xl lg:text-2xl font-extrabold tracking-tight leading-tight',
      subtitle: 'text-[10px] sm:text-xs font-semibold tracking-[0.18em] uppercase mt-0.5 leading-tight',
    },
    sm: {
      title: 'text-base sm:text-lg lg:text-2xl font-extrabold tracking-tight leading-tight',
      subtitle: 'text-[10px] sm:text-xs font-semibold tracking-[0.18em] uppercase mt-0.5 leading-tight',
    },
    md: {
      title: 'text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight leading-tight',
      subtitle: 'text-xs sm:text-sm font-semibold tracking-[0.22em] uppercase mt-1 leading-tight',
    },
    lg: {
      title: 'text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight',
      subtitle: 'text-xs sm:text-sm font-semibold tracking-[0.24em] uppercase mt-1.5 leading-tight',
    },
  }[size];

  return (
    <div
      className={`inline-flex flex-col min-w-0 max-w-full select-none ${className}`}
      aria-label={DATA.COMPANY_NAME}
    >
      <span className={`font-heading uppercase whitespace-normal break-words ${titleColor} ${sizeClasses.title}`}>
        {primaryLine}
      </span>
      {secondaryLine && (
        <span className={`uppercase whitespace-normal break-words ${subtitleColor} ${sizeClasses.subtitle}`}>
          {secondaryLine}
        </span>
      )}
    </div>
  );
};
