import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Mail, MapPin, Menu, Phone, X } from 'lucide-react';
import { NAV_LINKS, type SectionId } from '../config/siteData';
import { Wordmark } from './Wordmark';

interface HeaderProps {
  cleanPhone: string;
  cleanAddress: string;
  cleanEmail: string;
  showOwnerEmail: boolean;
  telHref: string;
  activeSection: SectionId;
  mobileMenuOpen: boolean;
  onToggleMobileMenu: () => void;
  onCloseMobileMenu: () => void;
  onSectionNav: (event: React.MouseEvent<HTMLAnchorElement>, id: SectionId) => void;
}

export const Header: React.FC<HeaderProps> = ({
  cleanPhone,
  cleanAddress,
  cleanEmail,
  showOwnerEmail,
  telHref,
  activeSection,
  mobileMenuOpen,
  onToggleMobileMenu,
  onCloseMobileMenu,
  onSectionNav,
}) => {
  return (
    <>
      <div className="w-full max-w-full overflow-x-hidden bg-[#14213D] text-white/90 text-xs sm:text-sm border-b border-white/10">
        <div className="w-full mx-auto max-w-7xl px-3 sm:px-6 lg:px-8 py-1.5 flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
          <div className="flex items-center gap-3 flex-wrap min-w-0">
            <a
              href={telHref}
              className="min-h-[44px] inline-flex items-center gap-1.5 font-medium text-white hover:text-[#FFB703] transition-colors shrink-0"
            >
              <Phone className="w-3.5 h-3.5 text-[#D63B3B] shrink-0" />
              <span>{cleanPhone}</span>
            </a>

            {showOwnerEmail && cleanEmail && (
              <a
                href={`mailto:${cleanEmail}`}
                className="min-h-[44px] inline-flex items-center gap-1.5 font-medium text-white/90 hover:text-[#FFB703] transition-colors min-w-0 break-all"
              >
                <Mail className="w-3.5 h-3.5 text-[#FFB703] shrink-0" />
                <span>{cleanEmail}</span>
              </a>
            )}
          </div>

          <div className="inline-flex items-start sm:items-center gap-1.5 text-white/80 min-w-0 max-w-full pb-1 sm:pb-0">
            <MapPin className="w-3.5 h-3.5 text-[#FFB703] shrink-0 mt-0.5 sm:mt-0" />
            <span className="truncate">{cleanAddress}</span>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-40 w-full max-w-full bg-white/95 backdrop-blur-md border-b border-slate-200/80">
        <div className="w-full mx-auto max-w-7xl px-3 sm:px-6 lg:px-8 min-h-[64px] py-2 lg:h-20 lg:py-0 flex items-center justify-between gap-2 sm:gap-3">
          <a
            href="#home"
            onClick={(e) => onSectionNav(e, 'home')}
            className="min-w-0 flex-1 lg:flex-initial min-h-[44px] inline-flex items-center focus-visible:outline-2 focus-visible:outline-[#D63B3B] rounded-lg"
          >
            <Wordmark theme="dark" size="header" />
          </a>

          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-8 text-base font-semibold text-[#14213D]"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={(e) => onSectionNav(e, link.id)}
                  className={`relative min-h-[44px] inline-flex items-center py-1 transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-[#D63B3B]'
                      : 'text-[#14213D] hover:text-[#D63B3B]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 right-0 bottom-1 h-0.5 rounded-full bg-[#D63B3B]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={telHref}
              className="hidden lg:inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-[#D63B3B] hover:bg-[#B82E2E] text-white text-base font-semibold shadow-xs transition-colors whitespace-nowrap shrink-0"
            >
              <Phone className="w-4 h-4 shrink-0" />
              <span>Call Now</span>
            </a>

            <a
              href={telHref}
              aria-label="Call Shiv Enterprises Bus Services"
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#D63B3B] hover:bg-[#B82E2E] text-white shadow-xs transition-colors shrink-0"
            >
              <Phone className="w-5 h-5" />
            </a>

            <button
              type="button"
              onClick={onToggleMobileMenu}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-menu"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-slate-200 text-[#14213D] hover:bg-[#F4F6FA] transition-colors shrink-0 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.nav
              id="mobile-nav-menu"
              aria-label="Mobile Navigation"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden absolute top-full left-0 right-0 w-full overflow-hidden bg-white border-t border-slate-200 shadow-lg z-40"
            >
              <div className="w-full mx-auto max-w-7xl px-3 sm:px-6 py-4 flex flex-col gap-1.5 text-base font-semibold text-[#14213D]">
                {NAV_LINKS.map((link) => {
                  const isActive = activeSection === link.id;
                  return (
                    <a
                      key={link.href}
                      href={link.href}
                      aria-current={isActive ? 'location' : undefined}
                      onClick={(e) => onSectionNav(e, link.id)}
                      className={`w-full min-h-[44px] flex items-center px-3 py-2.5 rounded-xl transition-colors ${
                        isActive
                          ? 'bg-[#D63B3B]/10 text-[#D63B3B]'
                          : 'hover:bg-[#F4F6FA] hover:text-[#D63B3B]'
                      }`}
                    >
                      {link.label}
                    </a>
                  );
                })}

                <div className="pt-2 mt-1 border-t border-slate-100">
                  <a
                    href={telHref}
                    onClick={onCloseMobileMenu}
                    className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#D63B3B] hover:bg-[#B82E2E] text-white font-heading font-semibold text-base shadow-xs transition-colors"
                  >
                    <Phone className="w-4 h-4 shrink-0" />
                    <span>Call Now ({cleanPhone})</span>
                  </a>
                </div>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};
