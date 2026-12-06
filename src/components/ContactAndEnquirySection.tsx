import React, { useState } from 'react';
import {
  MapPin,
  Clock,
  Phone,
  MessageCircle,
  Send,
  ExternalLink,
  CheckCircle2,
} from 'lucide-react';
import { DATA } from '../config/siteData';
import {
  sanitizeFactValue,
  formatPhoneForTel,
  buildWhatsAppUrl,
  buildGoogleMapsEmbedUrl,
  buildDirectionsUrl,
  splitBilingualName,
  validateAndBuildEnquiry,
  type EnquiryFormInput,
} from '../utils/siteHelpers';

interface ContactAndEnquirySectionProps {
  showOfficeTimings: boolean;
}

export const ContactAndEnquirySection: React.FC<ContactAndEnquirySectionProps> = ({
  showOfficeTimings,
}) => {
  const [form, setForm] = useState<EnquiryFormInput>({
    name: '',
    phone: '',
    tripOrCollege: '',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof EnquiryFormInput, string>>>({});
  const [submittedWhatsappUrl, setSubmittedWhatsappUrl] = useState<string | null>(null);

  const cleanOwnerPhone = sanitizeFactValue(DATA.OWNER_PHONE);
  const cleanAddress = sanitizeFactValue(DATA.OFFICE_ADDRESS);
  const cleanTimings = sanitizeFactValue(DATA.OFFICE_TIMINGS);
  const cleanOwnerName = sanitizeFactValue(DATA.OWNER_NAME);

  const telHref = `tel:${formatPhoneForTel(DATA.OWNER_PHONE)}`;
  const directWhatsAppHref = buildWhatsAppUrl(
    DATA.OWNER_PHONE,
    'Hello Shiv Enterprise, I want to enquire about your bus service.'
  );
  const officeMapEmbedUrl = buildGoogleMapsEmbedUrl(cleanAddress);
  const officeOpenMapUrl = buildDirectionsUrl(cleanAddress);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateAndBuildEnquiry(form, DATA.COMPANY_NAME);
    if (!validation.valid || !validation.whatsappMessage) {
      setErrors(validation.errors);
      setSubmittedWhatsappUrl(null);
      return;
    }

    setErrors({});
    const waUrl = buildWhatsAppUrl(DATA.OWNER_PHONE, validation.whatsappMessage);
    setSubmittedWhatsappUrl(waUrl);

    const anchor = document.createElement('a');
    anchor.href = waUrl;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    anchor.click();
  };

  return (
    <section
      id="contact"
      className="w-full max-w-full overflow-x-hidden py-16 sm:py-24 bg-[#F4F6FA] border-t border-slate-200/80"
    >
      <div className="w-full mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D63B3B] mb-2">
            Get in Touch or Book a Bus
          </p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-[#14213D] tracking-tight">
            Contact & Office Location
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            Reach out directly by phone, WhatsApp, or visit our office in Talegaon Dabhade, Pune.
          </p>
        </div>

        {/* 1 full-width column on mobile, 2 columns on desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full items-start">
          {/* Enquiry / Book a Bus Form (First on mobile, right/second on desktop via order) */}
          <div
            id="enquiry-form"
            className="w-full min-w-0 order-1 lg:order-2 bg-white rounded-2xl p-5 sm:p-8 border border-slate-200/90 shadow-xs"
          >
            <div className="mb-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#D63B3B]">
                Quick WhatsApp Booking
              </p>
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#14213D] mt-1">
                Enquiry / Book a Bus
              </h3>
              <p className="text-sm text-slate-600 mt-1">
                Fill in your route or trip requirements below to send your enquiry straight to our WhatsApp.
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-4 w-full">
              <div className="w-full min-w-0">
                <label
                  htmlFor="enquiry-name"
                  className="block text-sm font-semibold text-[#14213D] mb-1.5"
                >
                  Your Full Name *
                </label>
                <input
                  id="enquiry-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, name: e.target.value }));
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  placeholder="Enter student, parent, or coordinator name"
                  className="w-full max-w-full min-h-[46px] rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#14213D] placeholder:text-slate-400 focus:border-[#D63B3B] focus:outline-none"
                />
                {errors.name && (
                  <p className="mt-1 text-xs font-medium text-[#D63B3B]" role="alert">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="w-full min-w-0">
                <label
                  htmlFor="enquiry-phone"
                  className="block text-sm font-semibold text-[#14213D] mb-1.5"
                >
                  Phone / WhatsApp Number *
                </label>
                <input
                  id="enquiry-phone"
                  type="tel"
                  value={form.phone}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, phone: e.target.value }));
                    if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                  }}
                  placeholder="10-digit mobile number"
                  className="w-full max-w-full min-h-[46px] rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#14213D] placeholder:text-slate-400 focus:border-[#D63B3B] focus:outline-none"
                />
                {errors.phone && (
                  <p className="mt-1 text-xs font-medium text-[#D63B3B]" role="alert">
                    {errors.phone}
                  </p>
                )}
              </div>

              <div className="w-full min-w-0">
                <label
                  htmlFor="enquiry-trip"
                  className="block text-sm font-semibold text-[#14213D] mb-1.5"
                >
                  College or Trip Type *
                </label>
                <select
                  id="enquiry-trip"
                  value={form.tripOrCollege}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, tripOrCollege: e.target.value }));
                    if (errors.tripOrCollege)
                      setErrors((prev) => ({ ...prev, tripOrCollege: undefined }));
                  }}
                  className="w-full max-w-full min-h-[46px] truncate rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#14213D] focus:border-[#D63B3B] focus:outline-none"
                >
                  <option value="">Select a college or service type</option>
                  <optgroup label="Colleges & Institutions We Serve">
                    {DATA.COLLEGES.map((col) => {
                      const { primaryName } = splitBilingualName(col.name);
                      return (
                        <option key={primaryName} value={primaryName}>
                          {primaryName}
                        </option>
                      );
                    })}
                  </optgroup>
                  <optgroup label="Other Transport Services">
                    <option value="College Transport (Monthly Seat)">
                      College Transport (Monthly Seat)
                    </option>
                    <option value="Staff and Corporate Transport">
                      Staff and Corporate Transport
                    </option>
                    <option value="Tours and Trips">Tours and Trips</option>
                    <option value="Group Bookings">Group Bookings</option>
                  </optgroup>
                </select>
                {errors.tripOrCollege && (
                  <p className="mt-1 text-xs font-medium text-[#D63B3B]" role="alert">
                    {errors.tripOrCollege}
                  </p>
                )}
              </div>

              <div className="w-full min-w-0">
                <label
                  htmlFor="enquiry-message"
                  className="block text-sm font-semibold text-[#14213D] mb-1.5"
                >
                  Message / Route Details (Optional)
                </label>
                <textarea
                  id="enquiry-message"
                  rows={3}
                  value={form.message}
                  onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
                  placeholder="Mention your pickup area, travel dates, or number of seats needed"
                  className="w-full max-w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#14213D] placeholder:text-slate-400 focus:border-[#D63B3B] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#D63B3B] hover:bg-[#B82E2E] text-white font-heading font-semibold text-base shadow-sm transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4 shrink-0" />
                <span>Send Enquiry on WhatsApp</span>
              </button>

              {submittedWhatsappUrl && (
                <div
                  role="status"
                  className="mt-4 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-950 text-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3 w-full"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                    <span className="break-words">Your WhatsApp enquiry is ready to send!</span>
                  </div>
                  <a
                    href={submittedWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#D63B3B] underline shrink-0"
                  >
                    Open WhatsApp Chat
                  </a>
                </div>
              )}
            </form>
          </div>

          {/* Office Details + Map (Second on mobile, left/first on desktop) */}
          <div className="w-full min-w-0 order-2 lg:order-1 space-y-6">
            <div className="w-full bg-white rounded-2xl p-5 sm:p-8 border border-slate-200/90 shadow-xs space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#D63B3B]">
                  Head Office
                </p>
                <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#14213D] mt-1 break-words">
                  {DATA.COMPANY_NAME} {DATA.COMPANY_SUBTITLE}
                </h3>
                {cleanOwnerName && (
                  <p className="text-sm text-slate-600 mt-1">
                    Contact Person:{' '}
                    <span className="font-semibold text-[#14213D]">{cleanOwnerName}</span>
                  </p>
                )}
              </div>

              <div className="space-y-4 text-sm sm:text-base">
                <div className="flex items-start gap-3.5">
                  <span className="w-10 h-10 rounded-xl bg-[#F4F6FA] text-[#D63B3B] flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin className="w-5 h-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-semibold text-[#14213D]">Office Address</p>
                    <p className="text-slate-600 mt-0.5 leading-relaxed break-words">
                      {cleanAddress}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="w-10 h-10 rounded-xl bg-[#F4F6FA] text-[#D63B3B] flex items-center justify-center shrink-0 mt-0.5">
                    <Phone className="w-5 h-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-semibold text-[#14213D]">Direct Phone & WhatsApp</p>
                    <a
                      href={telHref}
                      className="text-slate-700 hover:text-[#D63B3B] font-medium mt-0.5 inline-block transition-colors"
                    >
                      {cleanOwnerPhone}
                    </a>
                  </div>
                </div>

                {showOfficeTimings && cleanTimings && (
                  <div className="flex items-start gap-3.5">
                    <span className="w-10 h-10 rounded-xl bg-[#F4F6FA] text-[#D63B3B] flex items-center justify-center shrink-0 mt-0.5">
                      <Clock className="w-5 h-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-semibold text-[#14213D]">Office Timings</p>
                      <p className="text-slate-600 mt-0.5 break-words">{cleanTimings}</p>
                    </div>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 w-full">
                <a
                  href={telHref}
                  className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#D63B3B] hover:bg-[#B82E2E] text-white font-semibold text-sm transition-colors"
                >
                  <Phone className="w-4 h-4 shrink-0" />
                  <span>Call Now</span>
                </a>
                <a
                  href={directWhatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#14213D] hover:bg-[#1E315C] text-white font-semibold text-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#FFB703] shrink-0" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </div>

            {/* Embedded Office Google Map: width 100% with h-72 on mobile and aspect-video on desktop */}
            <div className="w-full bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/90 shadow-xs space-y-4">
              <div className="w-full h-72 sm:h-auto sm:aspect-video rounded-xl overflow-hidden border border-slate-200 bg-[#F4F6FA]">
                <iframe
                  title="Shiv Enterprise Office Map"
                  src={officeMapEmbedUrl}
                  className="w-full h-full border-0 block"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <a
                href={officeOpenMapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#F4F6FA] hover:bg-slate-200/70 text-[#14213D] font-semibold text-sm transition-colors"
              >
                <ExternalLink className="w-4 h-4 text-[#D63B3B] shrink-0" />
                <span>Open in Google Maps</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
