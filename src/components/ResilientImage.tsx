import React, { useState } from 'react';
import { Bus } from 'lucide-react';

interface ResilientImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackLabel?: string;
  containerClassName?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  fallbackLabel,
  containerClassName = '',
  ...rest
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#14213D] via-[#1E315C] to-[#0D1528] text-white p-6 text-center ${containerClassName || className}`}
        role="img"
        aria-label={alt || fallbackLabel || 'Shiv Enterprises Bus Services'}
      >
        <Bus className="w-10 h-10 text-[#FFB703] mb-2 opacity-90" />
        <span className="font-heading text-sm font-semibold tracking-wide uppercase text-white/90">
          {fallbackLabel || alt || 'Shiv Enterprises Bus Services'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt || 'Shiv Enterprises Bus Services'}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
      {...rest}
    />
  );
};
