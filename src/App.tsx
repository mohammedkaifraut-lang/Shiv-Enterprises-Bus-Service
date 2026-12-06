/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Phone,
  MessageCircle,
  MapPin,
  Menu,
  X,
  Clock,
  Users,
  ShieldCheck,
  CalendarCheck,
  Compass,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Bus,
  Mail,
} from 'lucide-react';
import { DATA, IMAGES } from './config/siteData';
import {
  sanitizeFactValue,
  formatPhoneForTel,
  buildWhatsAppUrl,
  parseCounterSpec,
  getVisibleSections,
} from './utils/siteHelpers';
import { Wordmark } from './components/Wordmark';
import { ResilientImage } from './components/ResilientImage';
import { TopBusShowcase } from './components/TopBusShowcase';
import { CollegesSection } from './components/CollegesSection';
import { ContactAndEnquirySection } from './components/ContactAndEnquirySection';

// Re-export DATA and IMAGES at the top of App.tsx so all configuration is immediately accessible
export { DATA, IMAGES };

interface AnimatedCounterProps {
  rawSpec: string;
  label: string;
}

const AnimatedCounter: React.FC<AnimatedCounterProps> = ({ rawSpec, label }) => {
  const parsed = parseCounterSpec(rawSpec);
  const [count, setCount] = useState(parsed.targetNumber);

  useEffect(() => {
    if (!parsed.hasValue || parsed.targetNumber <= 0) return;
    let current = Math.max(1, Math.floor(parsed.targetNumber * 0.5));
    setCount(current);
    const durationMs = 280;
    const steps = Math.min(parsed.targetNumber - current, 12);
    if (steps <= 0) {
      setCount(parsed.targetNumber);
      return;
    }
    const increment = (parsed.targetNumber - current) / steps;
    const intervalTime = Math.max(16, Math.floor(durationMs / steps));

    const timer = window.setInterval(() => {
      current += increment;
      if (current >= parsed.targetNumber) {
        setCount(parsed.targetNumber);
        window.clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, intervalTime);

    return () => window.clearInterval(timer);
  }, [parsed.hasValue, parsed.targetNumber]);

  if (!parsed.hasValue) return null;

  const formattedSuffix = parsed.suffix
    ? parsed.suffix.startsWith('+')
      ? parsed.suffix
      : ` ${parsed.suffix}`
    : '+';

  return (
    <div className="w-full min-w-0 rounded-2xl bg-[#F4F6FA] border border-slate-200/90 p-4 sm:p-5">
      <div className="font-heading text-2xl sm:text-3xl font-extrabold text-[#D63B3B] tabular-nums tracking-tight break-words">
        {parsed.targetNumber > 0 ? `${count}${formattedSuffix}` : parsed.rawDisplay}
      </div>
      <div className="mt-1 text-xs font-semibold text-[#14213D] uppercase tracking-wider">
        {label}
      </div>
    </div>
  );
};

const SERVICES_LIST = [
  {
    title: 'College Transport',
    description:
      'Daily punctual pickup and drop bus service for university and engineering college students across Maval and Pune.',
    image: IMAGES.services.collegeTransport,
  },
  {
    title: 'Staff and Corporate Transport',
    description:
      'Dedicated daily shift and office commute buses for industrial plants, corporate teams, and manufacturing units.',
    image: IMAGES.services.staffTransport,
  },
  {
    title: 'Tours and Trips',
    description:
      'Comfortable outstation buses for family excursions, pilgrimage tours, educational visits, and weekend getaways.',
    image: IMAGES.services.toursAndTrips,
  },
  {
    title: 'Group Bookings',
    description:
      'Flexible private bus charter solutions tailored to the schedule and group size of your organization or family.',
    image: IMAGES.services.groupBookings,
  },
];

const GENERIC_BENEFITS = [
  {
    title: 'On-Time Service',
    description:
      'Disciplined route schedules designed around college lectures, exam timings, and corporate shift hours.',
    icon: Clock,
  },
  {
    title: 'Comfortable Seating',
    description:
      'Clean, well-maintained interiors with spacious seating for a relaxed daily commute or long-distance trip.',
    icon: Users,
  },
  {
    title: 'Direct Owner Coordination',
    description:
      'Speak directly with us for route queries, monthly seat registration, or custom group travel planning.',
    icon: CalendarCheck,
  },
  {
    title: 'Dedicated Route Coverage',
    description:
      'Connecting Talegaon Dabhade, Maval, and surrounding corridors directly to major campuses and industrial hubs.',
    icon: Compass,
  },
];

const FAQ_ITEMS = [
  {
    question: 'How do I book a monthly college bus seat?',
    answer:
      'Call or WhatsApp us directly with your college name and pickup area. We will confirm seat availability on your route and guide you through the registration process.',
  },
  {
    question: 'How can I confirm exact pickup points and bus timings?',
    answer:
      'Bus timings follow the respective college and company shift schedules. Please call or message us on WhatsApp with your stop location to get the exact arrival and departure schedule.',
  },
  {
    question: 'Do you take private bookings for tours and outstation charters?',
    answer:
      'Yes, we provide buses for outstation tours, picnics, pilgrimages, and institutional excursions. Contact us on phone or WhatsApp with your travel dates and destination.',
  },
  {
    question: 'How do I arrange a group bus booking?',
    answer:
      'For institutional, corporate, or private group bookings, please call or WhatsApp us in advance with your travel date, pickup location, and passenger count so we can reserve the right buses for you.',
  },
  {
    question: 'What is the fastest way to contact Shiv Enterprise?',
    answer:
      'You can tap the Call Now or WhatsApp Us buttons anywhere on this page to connect directly with Mr. Sagar Kakade, or visit our office at Shaniwar Peth, Talegaon Dabhade.',
  },
];

export default function App() {
  const [showPreloader, setShowPreloader] = useState(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('autostart') === '1') return false;
    }
    return true;
  });

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [aboutTab, setAboutTab] = useState<'mission' | 'vision'>('mission');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
      } else {
        setScrollProgress(Math.min(1, Math.max(0, scrollTop / docHeight)));
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!showPreloader) return;
    const timer = window.setTimeout(() => {
      setShowPreloader(false);
    }, 550);
    return () => window.clearTimeout(timer);
  }, [showPreloader]);

  const visibility = getVisibleSections(DATA);
  const cleanPhone = sanitizeFactValue(DATA.OWNER_PHONE);
  const cleanOwnerName = sanitizeFactValue(DATA.OWNER_NAME);
  const cleanAddress = sanitizeFactValue(DATA.OFFICE_ADDRESS);
  const cleanEmail = sanitizeFactValue(DATA.OWNER_EMAIL);
  const telHref = `tel:${formatPhoneForTel(DATA.OWNER_PHONE)}`;
  const defaultWhatsAppHref = buildWhatsAppUrl(
    DATA.OWNER_PHONE,
    'Hello Shiv Enterprise, I want to enquire about your bus service.'
  );

  // Build "Why Choose Us" cards from SAFETY_FEATURES (if any) + generic honest benefits
  const whyChooseCards = [
    ...visibility.safetyFeatures.map((feat) => ({
      title: feat,
      description: `Included in our daily operations for safe and dependable passenger transport.`,
      icon: ShieldCheck,
    })),
    ...GENERIC_BENEFITS,
  ].slice(0, 4);

  const currentYear = new Date().getFullYear();

  return (
    <div className="w-full max-w-full overflow-x-hidden min-h-screen flex flex-col bg-white text-[#14213D]">
      {/* Animated Scroll Progress Bar */}
      <div
        style={{ transform: `scaleX(${scrollProgress})` }}
        className="fixed top-0 left-0 right-0 h-1 bg-[#D63B3B] origin-left z-50 pointer-events-none transition-transform duration-100 ease-out"
      />

      {/* Short Wordmark Preloader */}
      <AnimatePresence>
        {showPreloader && (
          <motion.div
            key="preloader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-[#14213D] flex flex-col items-center justify-center px-4 text-center"
            aria-label="Loading Shiv Enterprise Tours and Travels"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.25 }}
              className="flex flex-col items-center max-w-full"
            >
              <Wordmark theme="light" size="lg" className="items-center" />
              <div className="mt-5 w-24 h-1 rounded-full bg-white/15 overflow-hidden">
                <motion.div
                  initial={{ x: '-100%' }}
                  animate={{ x: '100%' }}
                  transition={{ duration: 0.55, ease: 'easeInOut' }}
                  className="w-full h-full bg-[#D63B3B]"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 1. TOP BAR */}
      <div className="w-full max-w-full overflow-x-hidden bg-[#14213D] text-white/90 text-xs border-b border-white/10">
        <div className="w-full mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-4 flex-wrap min-w-0">
            <a
              href={telHref}
              className="inline-flex items-center gap-1.5 font-medium text-white hover:text-[#FFB703] transition-colors shrink-0"
            >
              <Phone className="w-3.5 h-3.5 text-[#D63B3B] shrink-0" />
              <span>{cleanPhone}</span>
            </a>

            {visibility.showOwnerEmail && cleanEmail && (
              <a
                href={`mailto:${cleanEmail}`}
                className="inline-flex items-center gap-1.5 font-medium text-white/90 hover:text-[#FFB703] transition-colors min-w-0 truncate"
              >
                <Mail className="w-3.5 h-3.5 text-[#FFB703] shrink-0" />
                <span className="truncate">{cleanEmail}</span>
              </a>
            )}
          </div>

          <div className="inline-flex items-center gap-1.5 text-white/80 min-w-0 max-w-full">
            <MapPin className="w-3.5 h-3.5 text-[#FFB703] shrink-0" />
            <span className="truncate">{cleanAddress}</span>
          </div>
        </div>
      </div>

      {/* STICKY BLURRED HEADER */}
      <header className="sticky top-0 z-40 w-full max-w-full bg-white/95 backdrop-blur-md border-b border-slate-200/80">
        <div className="w-full mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 lg:h-20 flex items-center justify-between gap-3">
          {/* Left: Wordmark with min-w-0 */}
          <a
            href="#home"
            className="min-w-0 focus-visible:outline-2 focus-visible:outline-[#D63B3B] rounded-lg"
          >
            <Wordmark theme="dark" size="header" />
          </a>

          {/* Center: Desktop Navigation Links (1024px+ only) */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-8 text-sm font-semibold text-[#14213D]"
          >
            <a
              href="#home"
              className="hover:text-[#D63B3B] transition-colors whitespace-nowrap shrink-0"
            >
              Home
            </a>
            <a
              href="#about"
              className="hover:text-[#D63B3B] transition-colors whitespace-nowrap shrink-0"
            >
              About
            </a>
            <a
              href="#services"
              className="hover:text-[#D63B3B] transition-colors whitespace-nowrap shrink-0"
            >
              Services
            </a>
            <a
              href="#colleges"
              className="hover:text-[#D63B3B] transition-colors whitespace-nowrap shrink-0"
            >
              Colleges
            </a>
            <a
              href="#contact"
              className="hover:text-[#D63B3B] transition-colors whitespace-nowrap shrink-0"
            >
              Contact
            </a>
          </nav>

          {/* Right: Below 1024px show compact round Call icon button + hamburger; 1024px+ show full Call Now button */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Desktop Full Call Now Button (1024px+) */}
            <a
              href={telHref}
              className="hidden lg:inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-[#D63B3B] hover:bg-[#B82E2E] text-white text-sm font-semibold shadow-xs transition-colors whitespace-nowrap shrink-0"
            >
              <Phone className="w-4 h-4 shrink-0" />
              <span>Call Now</span>
            </a>

            {/* Mobile/Tablet Compact Round Call Icon Button (<1024px) */}
            <a
              href={telHref}
              aria-label="Call Shiv Enterprise"
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#D63B3B] hover:bg-[#B82E2E] text-white shadow-xs transition-colors shrink-0"
            >
              <Phone className="w-5 h-5" />
            </a>

            {/* Mobile/Tablet Hamburger Icon Button (<1024px) */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-slate-200 text-[#14213D] hover:bg-[#F4F6FA] transition-colors shrink-0 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile/Tablet Full-Width Hamburger Dropdown (<1024px) */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.nav
              aria-label="Mobile Navigation"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden w-full overflow-hidden bg-white border-t border-slate-200 shadow-lg"
            >
              <div className="w-full mx-auto max-w-7xl px-4 sm:px-6 py-4 flex flex-col gap-1.5 text-base font-semibold text-[#14213D]">
                {[
                  { label: 'Home', href: '#home' },
                  { label: 'About', href: '#about' },
                  { label: 'Services', href: '#services' },
                  { label: 'Colleges', href: '#colleges' },
                  { label: 'Contact', href: '#contact' },
                ].map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full min-h-[44px] flex items-center px-3 py-2.5 rounded-xl hover:bg-[#F4F6FA] hover:text-[#D63B3B] transition-colors"
                  >
                    {link.label}
                  </a>
                ))}

                <div className="pt-2 mt-1 border-t border-slate-100">
                  <a
                    href={telHref}
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#D63B3B] hover:bg-[#B82E2E] text-white font-heading font-semibold text-sm shadow-xs transition-colors"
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

      <main className="flex-1 w-full max-w-full overflow-x-hidden">
        {/* TOP-SIDE 3 UPLOADED BUS PHOTOS SHOWCASE */}
        <TopBusShowcase />

        {/* 2. HERO SECTION */}
        <section
          id="home"
          className="relative w-full max-w-full overflow-hidden bg-[#14213D] text-white py-14 sm:py-20 lg:py-24"
        >
          {/* Real Bus Background with Slow Zoom + Dark Navy Gradient Overlay */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <ResilientImage
              src={IMAGES.heroBus}
              alt="Shiv Enterprise Bus Service"
              className="w-full h-full object-cover object-center animate-slow-zoom opacity-35"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#14213D] via-[#14213D]/90 to-[#14213D]/75" />
          </div>

          <div className="relative w-full mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center w-full">
              {/* Left Column: Brand Wordmark, Headline, Supporting Copy, CTAs, Safety Row */}
              <div className="lg:col-span-7 w-full min-w-0 flex flex-col items-center text-center lg:items-start lg:text-left space-y-6">
                <Wordmark theme="light" size="md" className="items-center lg:items-start" />

                <h1
                  className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-[1.15] max-w-2xl"
                  style={{ textWrap: 'balance' }}
                >
                  Safe, Punctual and Comfortable Bus Service
                </h1>

                <p className="text-base sm:text-lg text-white/85 max-w-xl leading-relaxed">
                  Dependable daily college transportation, corporate staff shuttles, and private group tour coaches serving Talegaon Dabhade, Maval, and Pune.
                </p>

                <div className="w-full sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3.5 pt-1">
                  <a
                    href={telHref}
                    className="min-h-[48px] inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#D63B3B] hover:bg-[#B82E2E] text-white font-heading font-semibold text-sm sm:text-base shadow-lg transition-colors"
                  >
                    <Phone className="w-4 h-4 shrink-0" />
                    <span>Call Now</span>
                  </a>

                  <a
                    href={defaultWhatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[48px] inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-white hover:bg-[#F4F6FA] text-[#14213D] font-heading font-semibold text-sm sm:text-base shadow-lg transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-[#D63B3B] shrink-0" />
                    <span>WhatsApp Us</span>
                  </a>
                </div>

                {/* Trust Row ONLY from SAFETY_FEATURES (automatically hidden if empty) */}
                {visibility.showHeroSafetyRow && (
                  <div className="w-full pt-4 border-t border-white/15 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 text-xs sm:text-sm text-white/90">
                    {visibility.safetyFeatures.map((feature, index) => (
                      <React.Fragment key={feature}>
                        {index > 0 && <span aria-hidden="true">·</span>}
                        <span className="font-medium">{feature}</span>
                      </React.Fragment>
                    ))}
                  </div>
                )}
              </div>

              {/* Right Column: Framed Owner Card (full width & centred on mobile, right column on desktop) */}
              <div className="lg:col-span-5 w-full min-w-0 flex justify-center lg:justify-end">
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="w-full max-w-sm bg-white text-[#14213D] rounded-3xl p-5 sm:p-6 border-2 border-[#D63B3B] shadow-2xl mx-auto lg:mx-0"
                >
                  <div className="w-full h-72 sm:h-80 rounded-2xl overflow-hidden bg-[#F4F6FA] border border-slate-200">
                    <ResilientImage
                      src={DATA.OWNER_PHOTO}
                      alt={cleanOwnerName}
                      fallbackLabel={cleanOwnerName}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>

                  <div className="mt-5 text-center space-y-1.5">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D63B3B]">
                      Owner
                    </p>
                    <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#14213D]">
                      {cleanOwnerName}
                    </h2>

                    <div className="pt-2">
                      <a
                        href={telHref}
                        className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#F4F6FA] hover:bg-[#D63B3B] text-[#14213D] hover:text-white font-semibold text-sm sm:text-base border border-slate-200 transition-colors"
                      >
                        <Phone className="w-4 h-4 text-[#D63B3B] group-hover:text-white shrink-0" />
                        <span>{cleanPhone}</span>
                      </a>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. ABOUT SECTION */}
        <section
          id="about"
          className="w-full max-w-full overflow-x-hidden py-16 sm:py-24 bg-white"
        >
          <div className="w-full mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center w-full">
              {/* Bus Photo Column */}
              <div className="lg:col-span-6 w-full min-w-0">
                <div className="relative w-full h-64 sm:h-80 lg:h-96 rounded-3xl overflow-hidden border border-slate-200 shadow-lg bg-[#14213D]">
                  <ResilientImage
                    src={IMAGES.aboutBus}
                    alt="Shiv Enterprise Bus Fleet in Talegaon Dabhade and Pune"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>

              {/* Copy, Counters & Switchable Mission/Vision Tabs */}
              <div className="lg:col-span-6 w-full min-w-0 space-y-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D63B3B] mb-2">
                    About {DATA.COMPANY_NAME}
                  </p>
                  <h2
                    className="font-heading text-3xl md:text-5xl font-bold text-[#14213D] tracking-tight leading-tight"
                    style={{ textWrap: 'balance' }}
                  >
                    Dedicated Bus Transportation for Colleges, Companies & Group Travel
                  </h2>
                </div>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Based in Talegaon Dabhade, Maval, Pune,{' '}
                  <strong className="font-semibold text-[#14213D]">
                    {DATA.COMPANY_NAME} {DATA.COMPANY_SUBTITLE}
                  </strong>{' '}
                  provides daily bus transport for college students and staff, corporate employees, and private group tours. Under the personal supervision of{' '}
                  <strong className="font-semibold text-[#14213D]">{cleanOwnerName}</strong>, we focus on punctual routes, clean buses, and straightforward communication with students, parents, and institutions.
                </p>

                {/* Animated Counters: 2 columns on mobile, 4 on desktop */}
                {visibility.showAnyCounters && (
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-1 w-full">
                    {visibility.showYearsCounter && (
                      <AnimatedCounter
                        rawSpec={DATA.YEARS_IN_BUSINESS}
                        label="Years in Business"
                      />
                    )}
                    {visibility.showBusesCounter && (
                      <AnimatedCounter
                        rawSpec={DATA.NUMBER_OF_BUSES}
                        label="Fleet Strength"
                      />
                    )}
                  </div>
                )}

                {/* Switchable Mission & Vision Tabs */}
                <div className="pt-2 w-full">
                  <div
                    role="tablist"
                    aria-label="Our Mission and Vision"
                    className="inline-flex flex-wrap p-1 rounded-xl bg-[#F4F6FA] border border-slate-200 max-w-full"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={aboutTab === 'mission'}
                      onClick={() => setAboutTab('mission')}
                      className={`min-h-[44px] px-5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                        aboutTab === 'mission'
                          ? 'bg-[#D63B3B] text-white shadow-xs'
                          : 'text-[#14213D] hover:text-[#D63B3B]'
                      }`}
                    >
                      Our Mission
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={aboutTab === 'vision'}
                      onClick={() => setAboutTab('vision')}
                      className={`min-h-[44px] px-5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                        aboutTab === 'vision'
                          ? 'bg-[#D63B3B] text-white shadow-xs'
                          : 'text-[#14213D] hover:text-[#D63B3B]'
                      }`}
                    >
                      Our Vision
                    </button>
                  </div>

                  <div
                    role="tabpanel"
                    className="mt-4 w-full p-5 rounded-2xl bg-[#F4F6FA] border border-slate-200/80 text-sm sm:text-base text-slate-700 leading-relaxed"
                  >
                    {aboutTab === 'mission' ? (
                      <p>
                        To deliver safe, punctual, and comfortable daily bus services so students, faculty, and working professionals reach their campuses and workplaces on time, every day.
                      </p>
                    ) : (
                      <p>
                        To be the most trusted and approachable bus transport partner across Talegaon Dabhade, Maval, and Pune through consistent route reliability and direct customer care.
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. SERVICES SECTION (1 col mobile, 2 col tablet, 4 col large desktop) */}
        <section
          id="services"
          className="w-full max-w-full overflow-x-hidden py-16 sm:py-24 bg-[#F4F6FA] border-t border-slate-200/80"
        >
          <div className="w-full mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D63B3B] mb-2">
                What We Offer
              </p>
              <h2 className="font-heading text-3xl md:text-5xl font-bold text-[#14213D] tracking-tight">
                Our Bus Services
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600">
                Reliable transportation solutions for educational institutions, companies, families, and private groups.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
              {SERVICES_LIST.map((service) => (
                <div
                  key={service.title}
                  className="group w-full min-w-0 bg-white rounded-2xl overflow-hidden border border-slate-200/90 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col"
                >
                  <div className="w-full h-52 overflow-hidden bg-[#14213D]">
                    <ResilientImage
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <h3 className="font-heading text-lg sm:text-xl font-bold text-[#14213D] break-words">
                        {service.title}
                      </h3>
                      <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                    <div className="pt-2">
                      <a
                        href="#enquiry-form"
                        className="min-h-[44px] inline-flex items-center text-xs sm:text-sm font-semibold text-[#D63B3B] hover:text-[#14213D] transition-colors"
                      >
                        Enquire about {service.title} →
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. BOOKING BANNER */}
        <section
          aria-label="Book Your Reliable Ride Today"
          className="relative w-full max-w-full overflow-hidden bg-[#D63B3B] text-white py-12 sm:py-16"
        >
          {/* Decorative Road Graphic */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 180"
            fill="none"
            className="absolute inset-0 w-full h-full object-cover opacity-15 pointer-events-none"
          >
            <path
              d="M-50 150 C 300 40, 800 200, 1250 30"
              stroke="#14213D"
              strokeWidth="44"
              strokeLinecap="round"
            />
            <path
              d="M-50 150 C 300 40, 800 200, 1250 30"
              stroke="#FFFFFF"
              strokeWidth="4"
              strokeDasharray="24 20"
              strokeLinecap="round"
            />
          </svg>

          <div className="relative w-full mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
            <div className="space-y-2 max-w-2xl min-w-0">
              <h2 className="font-heading text-3xl md:text-5xl font-extrabold tracking-tight text-white">
                Book Your Reliable Ride Today!
              </h2>
              <p className="text-sm sm:text-base text-white/90">
                Reserve your monthly college seat, staff shuttle, or private group bus directly with Shiv Enterprise.
              </p>
            </div>

            <a
              href="#enquiry-form"
              className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center px-7 py-4 rounded-xl bg-[#14213D] hover:bg-[#1E315C] text-white font-heading font-bold text-sm sm:text-base shadow-lg transition-colors shrink-0"
            >
              Book Now
            </a>
          </div>
        </section>

        {/* 6. WHY CHOOSE US (1 col mobile, 2 col tablet, 4 col desktop) */}
        <section className="w-full max-w-full overflow-x-hidden py-16 sm:py-24 bg-white">
          <div className="w-full mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D63B3B] mb-2">
                Dependable Daily Commute
              </p>
              <h2 className="font-heading text-3xl md:text-5xl font-bold text-[#14213D] tracking-tight">
                Why Choose Us
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600">
                Practical, punctual, and student-friendly transportation built around your daily schedule.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
              {whyChooseCards.map((item) => {
                const IconComponent = item.icon;
                return (
                  <div
                    key={item.title}
                    className="w-full min-w-0 rounded-2xl bg-[#F4F6FA] border border-slate-200/80 p-6 space-y-3.5 hover:border-[#D63B3B]/40 transition-colors"
                  >
                    <span className="w-12 h-12 rounded-xl bg-white text-[#D63B3B] border border-slate-200/80 flex items-center justify-center shadow-2xs">
                      <IconComponent className="w-6 h-6" />
                    </span>
                    <h3 className="font-heading text-lg font-bold text-[#14213D] break-words">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 7. OUR BUSES (Generated from BUS_TYPES — hidden automatically if empty) */}
        {visibility.showOurBusesSection && (
          <section className="w-full max-w-full overflow-x-hidden py-16 sm:py-24 bg-[#F4F6FA] border-t border-slate-200/80">
            <div className="w-full mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="text-center max-w-3xl mx-auto mb-12">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D63B3B] mb-2">
                  Fleet Options
                </p>
                <h2 className="font-heading text-3xl md:text-5xl font-bold text-[#14213D] tracking-tight">
                  Our Buses
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
                {visibility.busTypes.map((busType, idx) => {
                  const photo =
                    IMAGES.topBusPhotos[idx % IMAGES.topBusPhotos.length]?.src ||
                    IMAGES.busTypesDefault;
                  return (
                    <div
                      key={busType}
                      className="w-full min-w-0 bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-xs"
                    >
                      <div className="w-full h-56 bg-[#14213D] overflow-hidden">
                        <ResilientImage
                          src={photo}
                          alt={busType}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-5 flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <Bus className="w-5 h-5 text-[#D63B3B] shrink-0" />
                          <h3 className="font-heading text-lg font-bold text-[#14213D] truncate">
                            {busType}
                          </h3>
                        </div>
                        <a
                          href="#enquiry-form"
                          className="min-h-[44px] inline-flex items-center text-xs font-semibold text-[#D63B3B] hover:underline shrink-0"
                        >
                          Book →
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* 8. COLLEGES WE SERVE (Key Feature) */}
        {visibility.showCollegesSection && (
          <CollegesSection colleges={visibility.colleges} />
        )}

        {/* 9. TESTIMONIALS (Carousel built from TESTIMONIALS — hidden if empty) */}
        {visibility.showTestimonialsSection && (
          <section className="w-full max-w-full overflow-x-hidden py-16 sm:py-24 bg-white border-t border-slate-200/80">
            <div className="w-full mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D63B3B] mb-2">
                Passenger Feedback
              </p>
              <h2 className="font-heading text-3xl md:text-5xl font-bold text-[#14213D] tracking-tight mb-10">
                Testimonials
              </h2>

              <div className="w-full bg-[#F4F6FA] rounded-3xl p-6 sm:p-10 border border-slate-200">
                <p className="text-base sm:text-lg text-[#14213D] italic leading-relaxed">
                  "{visibility.testimonials[testimonialIndex]?.text}"
                </p>
                <div className="mt-6">
                  <p className="font-heading font-bold text-[#14213D]">
                    {visibility.testimonials[testimonialIndex]?.name}
                  </p>
                  <p className="text-xs text-slate-600 mt-0.5">
                    {visibility.testimonials[testimonialIndex]?.role}
                  </p>
                </div>

                {visibility.testimonials.length > 1 && (
                  <div className="mt-6 flex items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        setTestimonialIndex((prev) =>
                          prev === 0 ? visibility.testimonials.length - 1 : prev - 1
                        )
                      }
                      aria-label="Previous testimonial"
                      className="min-w-[44px] min-h-[44px] p-2 rounded-xl bg-white border border-slate-200 hover:bg-[#D63B3B] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setTestimonialIndex(
                          (prev) => (prev + 1) % visibility.testimonials.length
                        )
                      }
                      aria-label="Next testimonial"
                      className="min-w-[44px] min-h-[44px] p-2 rounded-xl bg-white border border-slate-200 hover:bg-[#D63B3B] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </section>
        )}

        {/* 10. FAQ SECTION (Every question box is w-full inside max-w-7xl container) */}
        <section className="w-full max-w-full overflow-x-hidden py-16 sm:py-24 bg-white border-t border-slate-200/80">
          <div className="w-full mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D63B3B] mb-2">
                Common Questions
              </p>
              <h2 className="font-heading text-3xl md:text-5xl font-bold text-[#14213D] tracking-tight">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-3.5 w-full">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={item.question}
                    className="w-full rounded-2xl bg-[#F4F6FA] border border-slate-200/90 overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex((prev) => (prev === idx ? null : idx))}
                      aria-expanded={isOpen}
                      className="w-full min-h-[56px] flex items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5 text-left font-heading font-semibold text-base sm:text-lg text-[#14213D] hover:text-[#D63B3B] transition-colors cursor-pointer"
                    >
                      <span className="min-w-0 break-words pr-2">{item.question}</span>
                      <ChevronDown
                        className={`w-5 h-5 shrink-0 text-[#D63B3B] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden w-full"
                        >
                          <div className="w-full px-5 pb-5 sm:px-6 sm:pb-6 pt-2 text-sm sm:text-base text-slate-600 leading-relaxed border-t border-slate-200/60">
                            {item.answer}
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

        {/* 11. CONTACT + OFFICE + ENQUIRY FORM */}
        <ContactAndEnquirySection showOfficeTimings={visibility.showOfficeTimings} />
      </main>

      {/* 12. FOOTER */}
      <footer className="w-full max-w-full overflow-x-hidden bg-[#14213D] text-white pt-14 pb-28 sm:pb-16 border-t border-white/10">
        <div className="w-full mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/15 w-full">
            {/* Brand Column */}
            <div className="md:col-span-5 space-y-4 min-w-0">
              <Wordmark theme="light" size="md" />
              <p className="text-sm text-white/75 max-w-sm leading-relaxed">
                Safe, punctual, and comfortable college, staff, and group tour bus service in Talegaon Dabhade, Maval, and Pune.
              </p>
            </div>

            {/* Quick Links */}
            <div className="md:col-span-3 space-y-3 min-w-0">
              <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-[#FFB703]">
                Quick Links
              </h3>
              <ul className="space-y-2 text-sm text-white/80">
                <li>
                  <a href="#home" className="hover:text-white transition-colors">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-white transition-colors">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-white transition-colors">
                    Services
                  </a>
                </li>
                <li>
                  <a href="#colleges" className="hover:text-white transition-colors">
                    Colleges We Serve
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-white transition-colors">
                    Contact & Enquiry
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact Info */}
            <div className="md:col-span-4 space-y-3 min-w-0">
              <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-[#FFB703]">
                Contact Details
              </h3>
              <div className="space-y-2.5 text-sm text-white/85">
                <p className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#D63B3B] shrink-0 mt-1" />
                  <span className="break-words">{cleanAddress}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#D63B3B] shrink-0" />
                  <a href={telHref} className="hover:text-[#FFB703] transition-colors">
                    {cleanPhone}
                  </a>
                </p>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/70 text-center sm:text-left">
            <p>
              © {currentYear} Shiv Enterprise Tours and Travels. All rights reserved.
            </p>
            <p className="text-white/60">Website design by Mohammed Kaif Raut</p>
          </div>
        </div>
      </footer>

      {/* GLOBAL FLOATING ACTION BUTTONS */}
      <div className="fixed bottom-4 right-4 z-40 flex items-center gap-2.5">
        {/* Floating Call Button on Mobile */}
        <a
          href={telHref}
          aria-label="Call Shiv Enterprise Now"
          className="sm:hidden min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#14213D] text-white font-heading font-semibold text-xs shadow-lg border border-white/15"
        >
          <Phone className="w-4 h-4 text-[#FFB703] shrink-0" />
          <span>Call</span>
        </a>

        {/* Floating WhatsApp Button */}
        <a
          href={defaultWhatsAppHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp with Shiv Enterprise"
          className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 sm:px-5 sm:py-3 rounded-full bg-[#D63B3B] hover:bg-[#B82E2E] text-white font-heading font-semibold text-xs sm:text-sm shadow-lg transition-transform hover:scale-105"
        >
          <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
