import React, { useEffect, useState } from 'react';
import { IMAGES, DATA } from '../config/siteData';
import { ResilientImage } from './ResilientImage';
import { Expand, X } from 'lucide-react';

export const TopBusShowcase: React.FC = () => {
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);

  useEffect(() => {
    if (selectedPhotoIndex === null) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedPhotoIndex(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedPhotoIndex]);

  if (!IMAGES.topBusPhotos || IMAGES.topBusPhotos.length === 0) {
    return null;
  }

  const activePhoto =
    selectedPhotoIndex !== null ? IMAGES.topBusPhotos[selectedPhotoIndex] : null;

  return (
    <section
      id="fleet"
      aria-label="Shiv Enterprises Bus Services Fleet Photos"
      className="w-full max-w-full overflow-x-hidden scroll-mt-[68px] lg:scroll-mt-[81px] bg-[#F4F6FA] border-b border-slate-200/80 py-8 sm:py-12"
    >
      <div className="w-full mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
          <div className="min-w-0">
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-[#D63B3B]">
              {DATA.COMPANY_NAME}
            </p>
            <h2 className="font-heading text-xl min-[360px]:text-2xl font-bold text-[#14213D] break-words">
              Our Active College & Institutional Bus Fleet
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600">
            Tap any bus photo to view full screen
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 w-full">
          {IMAGES.topBusPhotos.map((photo, idx) => (
            <button
              key={photo.src}
              type="button"
              onClick={() => setSelectedPhotoIndex(idx)}
              className="group relative w-full min-w-0 overflow-hidden rounded-2xl bg-[#14213D] shadow-sm hover:shadow-md transition-all duration-200 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D63B3B]"
              aria-label={`View full size photo: ${photo.caption}`}
            >
              <div className="w-full h-56 sm:h-60 overflow-hidden bg-[#14213D]">
                <ResilientImage
                  src={photo.src}
                  alt={photo.alt}
                  fallbackLabel={photo.caption}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#14213D]/90 via-[#14213D]/20 to-transparent flex items-end justify-between p-4">
                <span className="text-sm font-medium text-white leading-snug pr-2 min-w-0 break-words">
                  {photo.caption}
                </span>
                <span className="w-11 h-11 rounded-lg bg-white/15 backdrop-blur-sm text-white flex items-center justify-center shrink-0 group-hover:bg-[#D63B3B] transition-colors">
                  <Expand className="w-4 h-4" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.caption}
          className="fixed inset-0 z-50 bg-[#14213D]/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedPhotoIndex(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 px-4 py-3 bg-[#14213D] text-white">
              <span className="font-heading text-sm sm:text-base font-semibold min-w-0 truncate">
                {activePhoto.caption}
              </span>
              <button
                type="button"
                onClick={() => setSelectedPhotoIndex(null)}
                className="min-w-[44px] min-h-[44px] rounded-lg bg-white/10 hover:bg-[#D63B3B] text-white flex items-center justify-center shrink-0 transition-colors"
                aria-label="Close photo preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="bg-black max-h-[78vh] flex items-center justify-center">
              <ResilientImage
                src={activePhoto.src}
                alt={activePhoto.alt}
                className="max-h-[75vh] w-full h-auto object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
