import type { CollegeItem, SiteDataConfig } from '../config/siteData';

/**
 * Strips outer brackets or placeholder markers (e.g. "[e.g. ...]") and returns clean text.
 * Returns an empty string for blank values or template placeholder strings.
 */
export function sanitizeFactValue(raw?: string | null): string {
  if (!raw) return '';
  const trimmed = raw.trim().replace(/^\[|\]$/g, '').trim();
  if (!trimmed) return '';
  if (/^(e\.g\.|sample|placeholder)/i.test(trimmed)) {
    return '';
  }
  return trimmed;
}

/**
 * Normalizes a phone string for use in tel: links (e.g. "+919970456805").
 */
export function formatPhoneForTel(phone: string): string {
  return sanitizeFactValue(phone).replace(/[^\d+]/g, '');
}

/**
 * Normalizes a phone string to digits only for WhatsApp URLs (e.g. "919970456805").
 */
export function formatPhoneForWhatsApp(phone: string): string {
  return sanitizeFactValue(phone).replace(/\D/g, '');
}

/**
 * Builds a WhatsApp chat URL with a URL-encoded pre-filled message.
 */
export function buildWhatsAppUrl(phone: string, message: string): string {
  const waNumber = formatPhoneForWhatsApp(phone);
  if (!waNumber) return '';
  return `https://wa.me/${waNumber}?text=${encodeURIComponent(message.trim())}`;
}

/**
 * Strips whitespace and brackets from an email string so mailto: links parse cleanly
 * across Gmail, Outlook, Apple Mail, and mobile email clients.
 */
export function formatEmailAddress(email: string): string {
  return sanitizeFactValue(email).replace(/\s+/g, '');
}

/**
 * Builds a valid mailto: URL for an email address.
 */
export function buildMailtoUrl(email: string): string {
  const cleanEmail = formatEmailAddress(email);
  return cleanEmail ? `mailto:${cleanEmail}` : '';
}

/**
 * Opens an external URL in a new browser tab safely without using window.open.
 */
export function openExternalUrl(url: string): void {
  if (typeof document === 'undefined' || !url) return;
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.target = '_blank';
  anchor.rel = 'noopener noreferrer';
  anchor.click();
}

/**
 * Extracts the primary English line and optional secondary regional (Devanagari) line
 * from a bilingual college or organization name.
 */
export function splitBilingualName(fullName: string): {
  primaryName: string;
  secondaryName: string;
  singleLineName: string;
} {
  const clean = sanitizeFactValue(fullName);
  const lines = clean
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  return {
    primaryName: lines[0] || clean,
    secondaryName: lines.slice(1).join(' '),
    singleLineName: lines.join(' / '),
  };
}

/**
 * Builds an embeddable Google Maps iframe URL for a college or office address.
 * Short links (maps.app.goo.gl / goo.gl) cannot be embedded directly in iframes,
 * so this falls back to a standard Google Maps query embed URL.
 */
export function buildGoogleMapsEmbedUrl(nameOrAddress: string, mapLink?: string): string {
  const cleanLink = sanitizeFactValue(mapLink);
  if (cleanLink && cleanLink.includes('google.com/maps/embed')) {
    return cleanLink;
  }
  const { primaryName } = splitBilingualName(nameOrAddress);
  const query = `${primaryName}, Pune, Maharashtra`;
  return `https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`;
}

/**
 * Builds a Google Maps directions link from optional origin coordinates to a destination.
 */
export function buildDirectionsUrl(
  destinationName: string,
  originCoords?: { latitude: number; longitude: number } | null
): string {
  const { primaryName } = splitBilingualName(destinationName);
  const destinationParam = encodeURIComponent(`${primaryName}, Pune`);
  if (
    originCoords &&
    Number.isFinite(originCoords.latitude) &&
    Number.isFinite(originCoords.longitude)
  ) {
    const originParam = `${originCoords.latitude},${originCoords.longitude}`;
    return `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(originParam)}&destination=${destinationParam}`;
  }
  return `https://www.google.com/maps/dir/?api=1&destination=${destinationParam}`;
}

/**
 * Parses numeric target and suffix text from a stat string such as "12" or "21+ Buses".
 */
export function parseCounterSpec(raw: string): {
  hasValue: boolean;
  targetNumber: number;
  suffix: string;
  rawDisplay: string;
} {
  const cleaned = sanitizeFactValue(raw);
  if (!cleaned) {
    return { hasValue: false, targetNumber: 0, suffix: '', rawDisplay: '' };
  }
  const match = cleaned.match(/^(\d+)\s*(.*)$/);
  if (!match) {
    return { hasValue: true, targetNumber: 0, suffix: cleaned, rawDisplay: cleaned };
  }
  return {
    hasValue: true,
    targetNumber: Number.parseInt(match[1], 10),
    suffix: match[2] ? match[2].trim() : '',
    rawDisplay: cleaned,
  };
}

/**
 * Determines which optional data-driven sections should render based on populated config fields.
 */
export function getVisibleSections(data: SiteDataConfig) {
  const yearsSpec = parseCounterSpec(data.YEARS_IN_BUSINESS);
  const busesSpec = parseCounterSpec(data.NUMBER_OF_BUSES);
  const cleanTimings = sanitizeFactValue(data.OFFICE_TIMINGS);
  const cleanEmail = sanitizeFactValue(data.OWNER_EMAIL);
  const safetyFeatures = (data.SAFETY_FEATURES || []).map(sanitizeFactValue).filter(Boolean);
  const busTypes = (data.BUS_TYPES || []).map(sanitizeFactValue).filter(Boolean);
  const testimonials = (data.TESTIMONIALS || []).filter(
    (t) => sanitizeFactValue(t.name) && sanitizeFactValue(t.text)
  );
  const colleges = (data.COLLEGES || []).filter((c) => sanitizeFactValue(c.name));

  return {
    showYearsCounter: yearsSpec.hasValue,
    showBusesCounter: busesSpec.hasValue,
    showAnyCounters: yearsSpec.hasValue || busesSpec.hasValue,
    showOfficeTimings: Boolean(cleanTimings),
    showOwnerEmail: Boolean(cleanEmail),
    showHeroSafetyRow: safetyFeatures.length > 0,
    showOurBusesSection: busTypes.length > 0,
    showTestimonialsSection: testimonials.length > 0,
    showCollegesSection: colleges.length > 0,
    safetyFeatures,
    busTypes,
    testimonials,
    colleges,
  };
}

export interface EnquiryFormInput {
  name: string;
  phone: string;
  tripOrCollege: string;
  message: string;
}

export interface EnquiryValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof EnquiryFormInput, string>>;
  whatsappMessage?: string;
}

/**
 * Validates the enquiry form input and constructs the pre-filled WhatsApp message.
 */
export function validateAndBuildEnquiry(
  input: EnquiryFormInput,
  companyName: string
): EnquiryValidationResult {
  const errors: Partial<Record<keyof EnquiryFormInput, string>> = {};
  const cleanName = input.name.trim();
  const cleanPhone = input.phone.trim();
  const cleanTrip = input.tripOrCollege.trim();
  const cleanMessage = input.message.trim();

  if (!cleanName) {
    errors.name = 'Please enter your full name.';
  }

  const digitsOnly = cleanPhone.replace(/\D/g, '');
  if (!cleanPhone) {
    errors.phone = 'Please enter your phone number.';
  } else if (digitsOnly.length < 10) {
    errors.phone = 'Please enter a valid 10-digit phone number.';
  }

  if (!cleanTrip) {
    errors.tripOrCollege = 'Please select or enter a college or trip type.';
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  const lines = [
    `Hello ${companyName}, I want to enquire about your bus service.`,
    `Name: ${cleanName}`,
    `Phone: ${cleanPhone}`,
    `Route / Service: ${cleanTrip}`,
  ];

  if (cleanMessage) {
    lines.push(`Details: ${cleanMessage}`);
  }

  return {
    valid: true,
    errors: {},
    whatsappMessage: lines.join('\n'),
  };
}

/**
 * Builds the college-specific WhatsApp enquiry message.
 */
export function buildCollegeWhatsAppMessage(college: CollegeItem, companyName: string): string {
  const { primaryName } = splitBilingualName(college.name);
  return `Hello ${companyName}, I want to enquire about the bus route, timings, and seat availability for ${primaryName}.`;
}
