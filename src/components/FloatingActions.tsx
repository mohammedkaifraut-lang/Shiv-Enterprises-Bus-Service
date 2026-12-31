import React from 'react';
import { MessageCircle, Phone } from 'lucide-react';

interface FloatingActionsProps {
  telHref: string;
  whatsAppHref: string;
}

export const FloatingActions: React.FC<FloatingActionsProps> = ({
  telHref,
  whatsAppHref,
}) => {
  return (
    <div
      role="region"
      aria-label="Quick Contact Actions"
      className="fixed bottom-0 inset-x-0 z-40 px-3 py-2.5 bg-[#14213D]/95 backdrop-blur-md border-t border-white/15 grid grid-cols-2 gap-2.5 sm:inset-x-auto sm:bottom-5 sm:right-5 sm:p-0 sm:bg-transparent sm:backdrop-blur-none sm:border-t-0 sm:flex sm:items-center sm:gap-2.5"
    >
      <a
        href={telHref}
        aria-label="Call Shiv Enterprises Bus Services Now"
        className="sm:hidden min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-heading font-semibold text-base border border-white/20 transition-colors"
      >
        <Phone className="w-4 h-4 text-[#FFB703] shrink-0" />
        <span>Call Now</span>
      </a>

      <a
        href={whatsAppHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with Shiv Enterprises Bus Services"
        className="min-h-[44px] sm:min-h-[48px] inline-flex items-center justify-center gap-2 px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl sm:rounded-full bg-[#D63B3B] hover:bg-[#B82E2E] text-white font-heading font-semibold text-base shadow-lg sm:transition-transform sm:hover:scale-105"
      >
        <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
        <span>WhatsApp</span>
      </a>
    </div>
  );
};
