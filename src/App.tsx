import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Bus,
  CalendarCheck,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Compass,
  MessageCircle,
  Phone,
  ShieldCheck,
  Users,
  type LucideIcon,
} from 'lucide-react';
import {
  DATA,
  DEFAULT_BENEFITS,
  FAQ_ITEMS,
  IMAGES,
  NAV_LINKS,
  SERVICES_LIST,
  type BenefitItem,
  type SectionId,
} from './config/siteData';
import {
  buildWhatsAppUrl,
  formatPhoneForTel,
  getVisibleSections,
  sanitizeFactValue,
} from './utils/siteHelpers';
import { AnimatedCounter } from './components/AnimatedCounter';
import { CollegesSection } from './components/CollegesSection';
import { ContactAndEnquirySection } from './components/ContactAndEnquirySection';
import { FloatingActions } from './components/FloatingActions';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { ResilientImage } from './components/ResilientImage';
import { TopBusShowcase } from './components/TopBusShowcase';
import { Wordmark } from './components/Wordmark';

const BENEFIT_ICON_MAP: Record<BenefitItem['icon'], LucideIcon> = {
  clock: Clock,
  users: Users,
  calendar: CalendarCheck,
  compass: Compass,
};

export default function App() {
  const [showPreloader, setShowPreloader] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [aboutTab, setAboutTab] = useState<'mission' | 'vision'>('mission');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState<SectionId>('home');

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

      const headerEl = document.querySelector('header');
      const headerHeight = headerEl ? headerEl.getBoundingClientRect().height : 81;
      const markerY = scrollTop + headerHeight + 24;

      let current: SectionId = 'home';
      for (const link of NAV_LINKS) {
        const section = document.getElementById(link.id);
        if (section && section.offsetTop <= markerY) {
          current = link.id;
        }
      }
      setActiveSection(current);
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

  const handleSectionNav = (
    event: React.MouseEvent<HTMLAnchorElement>,
    id: SectionId
  ) => {
    event.preventDefault();
    setMobileMenuOpen(false);

    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      window.history.replaceState(null, '', '#home');
      return;
    }

    const target = document.getElementById(id);
    if (target) {
      window.history.replaceState(null, '', `#${id}`);
      window.requestAnimationFrame(() => {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  };

  const visibility = useMemo(() => getVisibleSections(DATA), []);
  const cleanPhone = sanitizeFactValue(DATA.OWNER_PHONE);
  const cleanOwnerName = sanitizeFactValue(DATA.OWNER_NAME);
  const cleanAddress = sanitizeFactValue(DATA.OFFICE_ADDRESS);
  const cleanEmail = sanitizeFactValue(DATA.OWNER_EMAIL);
  const telHref = `tel:${formatPhoneForTel(DATA.OWNER_PHONE)}`;
  const defaultWhatsAppHref = buildWhatsAppUrl(
    DATA.OWNER_PHONE,
    `Hello ${DATA.COMPANY_NAME}, I would like to make an enquiry.`
  );

  const whyChooseCards = useMemo(() => {
    const safetyCards = visibility.safetyFeatures.map((feature) => ({
      title: feature,
      description:
        'Included in our daily operations for safe and dependable passenger transport.',
      icon: ShieldCheck,
    }));

    const benefitCards = DEFAULT_BENEFITS.map((benefit) => ({
      title: benefit.title,
      description: benefit.description,
      icon: BENEFIT_ICON_MAP[benefit.icon],
    }));

    return [...safetyCards, ...benefitCards].slice(0, 4);
  }, [visibility.safetyFeatures]);

  const currentYear = new Date().getFullYear();

  return (
    <div className="w-full max-w-full overflow-x-clip min-h-screen flex flex-col bg-white text-[#14213D]">
      <div
        style={{ transform: `scaleX(${scrollProgress})` }}
        className="fixed top-0 left-0 right-0 h-1 bg-[#D63B3B] origin-left z-50 pointer-events-none transition-transform duration-100 ease-out"
      />

      <AnimatePresence>
        {showPreloader && (
          <motion.div
            key="preloader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-[#14213D] flex flex-col items-center justify-center px-4 text-center"
            aria-label={`Loading ${DATA.COMPANY_NAME}`}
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

      <Header
        cleanPhone={cleanPhone}
        cleanAddress={cleanAddress}
        cleanEmail={cleanEmail}
        showOwnerEmail={visibility.showOwnerEmail}
        telHref={telHref}
        activeSection={activeSection}
        mobileMenuOpen={mobileMenuOpen}
        onToggleMobileMenu={() => setMobileMenuOpen((prev) => !prev)}
        onCloseMobileMenu={() => setMobileMenuOpen(false)}
        onSectionNav={handleSectionNav}
      />

      <main className="flex-1 w-full max-w-full overflow-x-clip">
        <section
          id="home"
          className="relative w-full max-w-full overflow-hidden scroll-mt-0 bg-[#14213D] text-white py-14 sm:py-20 lg:py-24"
        >
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <ResilientImage
              src={IMAGES.heroBus}
              alt={DATA.COMPANY_NAME}
              fetchPriority="high"
              className="w-full h-full object-cover object-center animate-slow-zoom opacity-35"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#14213D] via-[#14213D]/90 to-[#14213D]/75" />
          </div>

          <div className="relative w-full mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center w-full">
              <div className="lg:col-span-7 w-full min-w-0 flex flex-col items-center text-center lg:items-start lg:text-left space-y-6">
                <Wordmark theme="light" size="md" className="items-center lg:items-start" />

                <h1 className="font-heading text-[28px] min-[360px]:text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-[1.16] max-w-2xl break-words">
                  Safe, Punctual and Comfortable Bus Service
                </h1>

                <p className="text-base sm:text-lg text-white/85 max-w-xl leading-relaxed">
                  Dependable daily college transportation, corporate staff shuttles, and private group tour coaches serving Talegaon Dabhade, Maval, and Pune.
                </p>

                <div className="w-full sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3.5 pt-1">
                  <a
                    href={telHref}
                    className="min-h-[48px] inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#D63B3B] hover:bg-[#B82E2E] text-white font-heading font-semibold text-base shadow-lg transition-colors"
                  >
                    <Phone className="w-4 h-4 shrink-0" />
                    <span>Call Now</span>
                  </a>

                  <a
                    href={defaultWhatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[48px] inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-white hover:bg-[#F4F6FA] text-[#14213D] font-heading font-semibold text-base shadow-lg transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-[#D63B3B] shrink-0" />
                    <span>WhatsApp Us</span>
                  </a>
                </div>

                {visibility.showHeroSafetyRow && (
                  <div className="w-full pt-4 border-t border-white/15 flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2 text-sm sm:text-base text-white/90">
                    {visibility.safetyFeatures.map((feature, index) => (
                      <React.Fragment key={feature}>
                        {index > 0 && <span aria-hidden="true">·</span>}
                        <span className="font-medium">{feature}</span>
                      </React.Fragment>
                    ))}
                  </div>
                )}
              </div>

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
                        className="group w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#F4F6FA] hover:bg-[#D63B3B] text-[#14213D] hover:text-white font-semibold text-base border border-slate-200 transition-colors"
                      >
                        <Phone className="w-4 h-4 text-[#D63B3B] group-hover:text-white shrink-0 transition-colors" />
                        <span>{cleanPhone}</span>
                      </a>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        <TopBusShowcase />

        <section
          id="about"
          className="w-full max-w-full overflow-x-hidden scroll-mt-[68px] lg:scroll-mt-[81px] pt-8 pb-16 sm:pt-10 sm:pb-24 bg-white"
        >
          <div className="w-full mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start w-full">
              <div className="lg:col-span-6 w-full min-w-0 order-2 lg:order-1">
                <div className="relative w-full h-64 sm:h-80 lg:h-96 rounded-3xl overflow-hidden border border-slate-200 shadow-lg bg-[#14213D]">
                  <ResilientImage
                    src={IMAGES.aboutBus}
                    alt={`${DATA.COMPANY_NAME} fleet in Talegaon Dabhade and Pune`}
                    loading="lazy"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>

              <div className="lg:col-span-6 w-full min-w-0 order-1 lg:order-2 space-y-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D63B3B] mb-2">
                    About {DATA.COMPANY_NAME}
                  </p>
                  <h2 className="font-heading text-2xl min-[360px]:text-3xl md:text-5xl font-bold text-[#14213D] tracking-tight leading-tight break-words">
                    Dedicated Bus Transportation for Colleges, Companies & Group Travel
                  </h2>
                </div>

                <p className="text-base text-slate-600 leading-relaxed">
                  Based in Talegaon Dabhade, Maval, Pune,{' '}
                  <strong className="font-semibold text-[#14213D]">
                    {DATA.COMPANY_NAME}
                  </strong>{' '}
                  provides daily bus transport for college students and staff, corporate employees, and private group tours. Under the personal supervision of{' '}
                  <strong className="font-semibold text-[#14213D]">{cleanOwnerName}</strong>, we focus on punctual routes, clean buses, and straightforward communication with students, parents, and institutions.
                </p>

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
                      className={`min-h-[44px] px-5 py-2.5 rounded-lg text-sm sm:text-base font-semibold transition-colors cursor-pointer ${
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
                      className={`min-h-[44px] px-5 py-2.5 rounded-lg text-sm sm:text-base font-semibold transition-colors cursor-pointer ${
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
                    className="mt-4 w-full p-5 rounded-2xl bg-[#F4F6FA] border border-slate-200/80 text-base text-slate-700 leading-relaxed"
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

        <section
          id="services"
          className="w-full max-w-full overflow-x-hidden scroll-mt-[68px] lg:scroll-mt-[81px] pt-8 pb-16 sm:pt-10 sm:pb-24 bg-[#F4F6FA] border-t border-slate-200/80"
        >
          <div className="w-full mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D63B3B] mb-2">
                What We Offer
              </p>
              <h2 className="font-heading text-2xl min-[360px]:text-3xl md:text-5xl font-bold text-[#14213D] tracking-tight break-words">
                Our Bus Services
              </h2>
              <p className="mt-3 text-base text-slate-600">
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
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <h3 className="font-heading text-lg sm:text-xl font-bold text-[#14213D] break-words">
                        {service.title}
                      </h3>
                      <p className="mt-2 text-base text-slate-600 leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                    <div className="pt-2">
                      <a
                        href="#enquiry-form"
                        className="min-h-[44px] inline-flex items-center text-sm sm:text-base font-semibold text-[#D63B3B] hover:text-[#14213D] transition-colors"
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

        <section
          aria-label="Book Your Reliable Ride Today"
          className="relative w-full max-w-full overflow-hidden bg-[#D63B3B] text-white py-12 sm:py-16"
        >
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
              <h2 className="font-heading text-2xl min-[360px]:text-3xl md:text-5xl font-extrabold tracking-tight text-white break-words">
                Book Your Reliable Ride Today!
              </h2>
              <p className="text-base text-white/90">
                Reserve your monthly college seat, staff shuttle, or private group bus directly with {DATA.COMPANY_NAME}.
              </p>
            </div>

            <a
              href="#enquiry-form"
              className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center px-7 py-4 rounded-xl bg-[#14213D] hover:bg-[#1E315C] text-white font-heading font-bold text-base shadow-lg transition-colors shrink-0"
            >
              Book Now
            </a>
          </div>
        </section>

        <section className="w-full max-w-full overflow-x-hidden py-16 sm:py-24 bg-white">
          <div className="w-full mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D63B3B] mb-2">
                Dependable Daily Commute
              </p>
              <h2 className="font-heading text-2xl min-[360px]:text-3xl md:text-5xl font-bold text-[#14213D] tracking-tight break-words">
                Why Choose Us
              </h2>
              <p className="mt-3 text-base text-slate-600">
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
                    <p className="text-base text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {visibility.showOurBusesSection && (
          <section className="w-full max-w-full overflow-x-hidden py-16 sm:py-24 bg-[#F4F6FA] border-t border-slate-200/80">
            <div className="w-full mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="text-center max-w-3xl mx-auto mb-12">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D63B3B] mb-2">
                  Fleet Options
                </p>
                <h2 className="font-heading text-2xl min-[360px]:text-3xl md:text-5xl font-bold text-[#14213D] tracking-tight break-words">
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
                          loading="lazy"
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
                          className="min-h-[44px] inline-flex items-center text-sm sm:text-base font-semibold text-[#D63B3B] hover:underline shrink-0"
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

        {visibility.showCollegesSection && (
          <CollegesSection colleges={visibility.colleges} />
        )}

        {visibility.showTestimonialsSection && (
          <section className="w-full max-w-full overflow-x-hidden py-16 sm:py-24 bg-white border-t border-slate-200/80">
            <div className="w-full mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D63B3B] mb-2">
                Passenger Feedback
              </p>
              <h2 className="font-heading text-2xl min-[360px]:text-3xl md:text-5xl font-bold text-[#14213D] tracking-tight mb-10 break-words">
                Testimonials
              </h2>

              <div className="w-full bg-[#F4F6FA] rounded-3xl p-6 sm:p-10 border border-slate-200">
                <p className="text-base sm:text-lg text-[#14213D] italic leading-relaxed">
                  &ldquo;{visibility.testimonials[testimonialIndex]?.text}&rdquo;
                </p>
                <div className="mt-6">
                  <p className="font-heading font-bold text-[#14213D]">
                    {visibility.testimonials[testimonialIndex]?.name}
                  </p>
                  <p className="text-sm text-slate-600 mt-0.5">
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

        <section className="w-full max-w-full overflow-x-hidden py-16 sm:py-24 bg-white border-t border-slate-200/80">
          <div className="w-full mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D63B3B] mb-2">
                Common Questions
              </p>
              <h2 className="font-heading text-2xl min-[360px]:text-3xl md:text-5xl font-bold text-[#14213D] tracking-tight break-words">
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
                          <div className="w-full px-5 pb-5 sm:px-6 sm:pb-6 pt-2 text-base text-slate-600 leading-relaxed border-t border-slate-200/60">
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

        <ContactAndEnquirySection showOfficeTimings={visibility.showOfficeTimings} />
      </main>

      <Footer
        cleanAddress={cleanAddress}
        cleanPhone={cleanPhone}
        telHref={telHref}
        currentYear={currentYear}
        onSectionNav={handleSectionNav}
      />

      <FloatingActions telHref={telHref} whatsAppHref={defaultWhatsAppHref} />
    </div>
  );
}
