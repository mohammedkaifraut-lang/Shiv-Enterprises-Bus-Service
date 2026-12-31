import React from 'react';
import { MapPin, Phone } from 'lucide-react';
import { NAV_LINKS, type SectionId } from '../config/siteData';
import { Wordmark } from './Wordmark';

interface FooterProps {
  cleanAddress: string;
  cleanPhone: string;
  telHref: string;
  currentYear: number;
  onSectionNav: (event: React.MouseEvent<HTMLAnchorElement>, id: SectionId) => void;
}

export const Footer: React.FC<FooterProps> = ({
  cleanAddress,
  cleanPhone,
  telHref,
  currentYear,
  onSectionNav,
}) => {
  return (
    <footer className="w-full max-w-full overflow-x-hidden bg-[#14213D] text-white pt-12 pb-28 sm:pb-24 border-t border-white/10">
      <div className="w-full mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-10 pb-10 border-b border-white/15 w-full">
          <div className="md:col-span-5 space-y-4 min-w-0">
            <Wordmark theme="light" size="md" />
            <p className="text-base text-white/80 max-w-sm leading-relaxed">
              Safe, punctual, and comfortable college, staff, and group bus transportation in Talegaon Dabhade, Maval, and Pune.
            </p>
          </div>

          <div className="md:col-span-3 space-y-2 min-w-0">
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-[#FFB703]">
              Quick Links
            </h3>
            <ul className="space-y-0.5 text-base text-white/85">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    onClick={(e) => onSectionNav(e, link.id)}
                    className="min-h-[44px] inline-flex items-center hover:text-white transition-colors"
                  >
                    {link.footerLabel}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3 min-w-0">
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-[#FFB703]">
              Contact Details
            </h3>
            <div className="space-y-2 text-base text-white/85">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-5 h-5 text-[#D63B3B] shrink-0 mt-1" />
                <span className="break-words">{cleanAddress}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="w-5 h-5 text-[#D63B3B] shrink-0" />
                <a
                  href={telHref}
                  className="min-h-[44px] inline-flex items-center hover:text-[#FFB703] transition-colors"
                >
                  {cleanPhone}
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-white/75 text-center sm:text-left">
          <p>© {currentYear} Shiv Enterprises Bus Services. All rights reserved.</p>
          <p className="text-white/65">Website designed by MK Website Developers.</p>
        </div>
      </div>
    </footer>
  );
};
