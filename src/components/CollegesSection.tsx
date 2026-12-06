import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, MapPin, Navigation, MessageCircle, PhoneCall } from 'lucide-react';
import { DATA, type CollegeItem } from '../config/siteData';
import {
  splitBilingualName,
  buildGoogleMapsEmbedUrl,
  buildDirectionsUrl,
  buildWhatsAppUrl,
  buildCollegeWhatsAppMessage,
  formatPhoneForTel,
  sanitizeFactValue,
} from '../utils/siteHelpers';

interface CollegesSectionProps {
  colleges: CollegeItem[];
}

export const CollegesSection: React.FC<CollegesSectionProps> = ({ colleges }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [geoStatus, setGeoStatus] = useState<{
    index: number;
    state: 'loading' | 'ready' | 'fallback';
    url: string;
    note: string;
  } | null>(null);

  if (!colleges || colleges.length === 0) {
    return null;
  }

  const toggleCollege = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  const handleLiveDirections = (college: CollegeItem, idx: number) => {
    const fallbackUrl = buildDirectionsUrl(college.name);

    if (typeof navigator === 'undefined' || !('geolocation' in navigator)) {
      setGeoStatus({
        index: idx,
        state: 'fallback',
        url: fallbackUrl,
        note: 'Opening Google Maps directions to destination.',
      });
      const anchor = document.createElement('a');
      anchor.href = fallbackUrl;
      anchor.target = '_blank';
      anchor.rel = 'noopener noreferrer';
      anchor.click();
      return;
    }

    setGeoStatus({
      index: idx,
      state: 'loading',
      url: fallbackUrl,
      note: 'Fetching your live GPS location...',
    });

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const liveUrl = buildDirectionsUrl(college.name, {
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude,
        });
        setGeoStatus({
          index: idx,
          state: 'ready',
          url: liveUrl,
          note: 'Live location found! Tap the link below if Google Maps did not open automatically.',
        });
        const anchor = document.createElement('a');
        anchor.href = liveUrl;
        anchor.target = '_blank';
        anchor.rel = 'noopener noreferrer';
        anchor.click();
      },
      () => {
        setGeoStatus({
          index: idx,
          state: 'fallback',
          url: fallbackUrl,
          note: 'Location permission unavailable—using Google Maps destination directions.',
        });
        const anchor = document.createElement('a');
        anchor.href = fallbackUrl;
        anchor.target = '_blank';
        anchor.rel = 'noopener noreferrer';
        anchor.click();
      },
      { enableHighAccuracy: true, timeout: 6000 }
    );
  };

  const telHref = `tel:${formatPhoneForTel(DATA.OWNER_PHONE)}`;

  return (
    <section
      id="colleges"
      className="w-full max-w-full overflow-x-hidden py-16 sm:py-24 bg-[#F4F6FA]"
    >
      <div className="w-full mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D63B3B] mb-2">
            Daily Routes & Institutional Coverage
          </p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-[#14213D] tracking-tight">
            Colleges We Serve
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            Select an institution below to view the campus map, get live directions, or confirm bus timings on WhatsApp.
          </p>
        </div>

        {/* 1 column on mobile, 2 columns on tablet & desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 w-full items-start">
          {colleges.map((college, idx) => {
            const isOpen = openIndex === idx;
            const { primaryName, secondaryName } = splitBilingualName(college.name);
            const cleanMapLink =
              sanitizeFactValue(college.mapLink) || buildDirectionsUrl(college.name);
            const embedUrl = buildGoogleMapsEmbedUrl(college.name, college.mapLink);
            const whatsappUrl = buildWhatsAppUrl(
              DATA.OWNER_PHONE,
              buildCollegeWhatsAppMessage(college, DATA.COMPANY_NAME)
            );
            const panelId = `college-panel-${idx}`;

            return (
              <div
                key={primaryName}
                className={`w-full min-w-0 rounded-2xl bg-white border transition-all duration-200 overflow-hidden ${
                  isOpen
                    ? 'border-[#D63B3B] shadow-md md:col-span-2'
                    : 'border-slate-200/90 shadow-xs hover:border-[#14213D]/40'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleCollege(idx)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="w-full min-h-[56px] flex items-center justify-between gap-3 px-4 py-4 sm:px-6 sm:py-5 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#D63B3B] transition-colors cursor-pointer"
                >
                  <div className="space-y-1 min-w-0 flex-1 pr-2">
                    <span className="block font-heading text-base sm:text-lg font-bold text-[#14213D] leading-snug break-words">
                      {primaryName}
                    </span>
                    {secondaryName && (
                      <span className="block text-sm font-medium text-slate-600 leading-snug break-words">
                        {secondaryName}
                      </span>
                    )}
                  </div>
                  <span
                    className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                      isOpen
                        ? 'bg-[#D63B3B] text-white'
                        : 'bg-[#F4F6FA] text-[#14213D]'
                    }`}
                  >
                    <ChevronDown
                      className={`w-5 h-5 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: 'easeOut' }}
                      className="overflow-hidden border-t border-slate-100 w-full"
                    >
                      <div className="p-4 sm:p-6 space-y-5 bg-white w-full">
                        {/* Embedded Google Map: w-full with h-72 on mobile and aspect-video on larger screens */}
                        <div className="w-full h-72 md:h-auto md:aspect-video rounded-xl overflow-hidden border border-slate-200 bg-[#F4F6FA]">
                          <iframe
                            title={`Google Map for ${primaryName}`}
                            src={embedUrl}
                            className="w-full h-full border-0 block"
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                          />
                        </div>

                        {/* Confirmation Copy */}
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl bg-[#F4F6FA] border border-slate-200/80 w-full">
                          <p className="text-sm sm:text-base font-medium text-[#14213D] min-w-0 break-words">
                            Shiv Enterprise buses run to{' '}
                            <span className="font-bold">{primaryName}</span>. Call us to confirm your route and timings.
                          </p>
                          <a
                            href={telHref}
                            className="inline-flex items-center gap-2 min-h-[44px] text-sm font-semibold text-[#D63B3B] hover:underline shrink-0"
                          >
                            <PhoneCall className="w-4 h-4 shrink-0" />
                            <span>{sanitizeFactValue(DATA.OWNER_PHONE)}</span>
                          </a>
                        </div>

                        {/* Three Action Buttons */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full">
                          <a
                            href={cleanMapLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#14213D] hover:bg-[#1E315C] text-white text-sm font-semibold text-center transition-colors"
                          >
                            <MapPin className="w-4 h-4 text-[#FFB703] shrink-0" />
                            <span>Open in Google Maps</span>
                          </a>

                          <button
                            type="button"
                            onClick={() => handleLiveDirections(college, idx)}
                            className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white hover:bg-[#F4F6FA] text-[#14213D] border border-slate-300 text-sm font-semibold text-center transition-colors cursor-pointer"
                          >
                            <Navigation className="w-4 h-4 text-[#D63B3B] shrink-0" />
                            <span>Directions from My Live Location</span>
                          </button>

                          <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#D63B3B] hover:bg-[#B82E2E] text-white text-sm font-semibold text-center transition-colors"
                          >
                            <MessageCircle className="w-4 h-4 shrink-0" />
                            <span>Ask on WhatsApp</span>
                          </a>
                        </div>

                        {geoStatus && geoStatus.index === idx && (
                          <div className="w-full text-xs sm:text-sm text-slate-600 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-2">
                            <span className="min-w-0 break-words">{geoStatus.note}</span>
                            <a
                              href={geoStatus.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-semibold text-[#D63B3B] underline shrink-0"
                            >
                              Launch Google Maps Directions
                            </a>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
