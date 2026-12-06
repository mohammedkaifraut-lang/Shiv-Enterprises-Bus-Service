import type { CollegeItem, SiteDataConfig } from '../config/siteData';

/**
 * Strips brackets or placeholder markers (e.g. "[e.g. ...]") and returns clean text.
 * If the string is empty or a template example ("e.g. ..."), returns empty string.
 */
export function sanitizeFactValue(raw?: string | null): string {
  if (!raw) return '';
  const trimmed = raw.trim().replace(/^\[|\]$/g, '').trim();
  if (!trimmed) return '';
  if (/^e\.g\./i.test(trimmed) || /^sample/i.test(trimmed) || /^placeholder/i.test(trimmed)) {
    return '';
  }
  return trimmed;
}

/**
 * Normalizes a phone string into digits-only format for WhatsApp links (e.g. "919970456805")
 * and tel: hrefs (e.g. "+919970456805").
 */
export function formatPhoneForTel(phone: string): string {
  const cleaned = sanitizeFactValue(phone).replace(/[^\d+]/g, '');
  return cleaned || '+919970456805';
}

export function formatPhoneForWhatsApp(phone: string): string {
  const digits = sanitizeFactValue(phone).replace(/\D/g, '');
  return digits || '919970456805';
}

/**
 * Builds a WhatsApp URL with a pre-filled message.
 */
export function buildWhatsAppUrl(phone: string, message: string): string {
  const waNumber = formatPhoneForWhatsApp(phone);
  return `https://wa.me/${waNumber}?text=${encodeURIComponent(message.trim())}`;
}

/**
 * Extracts the primary English line and optional secondary regional (Devanagari) line
 * from a college/organization name without dropping either.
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

  const primaryName = lines[0] || clean;
  const secondaryName = lines.slice(1).join(' ');
  const singleLineName = lines.join(' / ');

  return {
    primaryName,
    secondaryName,
    singleLineName,
  };
}

/**
 * Builds an embeddable Google Maps iframe URL for a college or office address.
 * Short links (maps.app.goo.gl / goo.gl) cannot be directly embedded in an iframe due to X-Frame-Options,
 * so we fall back to `https://www.google.com/maps?q=<query>&output=embed`.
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
 * Builds a Google Maps directions link from an optional live origin coordinate pair to a destination.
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
 * Parses numeric value and suffix from a counter string like "12" or "21+ Buses".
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
 * Determines which optional data-driven sections should be rendered according to the Honesty Rules.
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
 * Validates the enquiry form and constructs the pre-filled WhatsApp message.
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
 * Builds the college-specific WhatsApp enquiry text.
 */
export function buildCollegeWhatsAppMessage(college: CollegeItem, companyName: string): string {
  const { primaryName } = splitBilingualName(college.name);
  return `Hello ${companyName}, I want to enquire about the bus route, timings, and seat availability for ${primaryName}.`;
}
