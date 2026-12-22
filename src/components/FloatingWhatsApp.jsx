import React from 'react';
import { MessageCircle } from 'lucide-react';
import { buildGeneralEnquiryMessage, buildWhatsAppUrl } from '../utils/whatsapp';

export function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsAppUrl(buildGeneralEnquiryMessage('general'))}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with HomeFoods on WhatsApp"
      className="fixed bottom-5 right-5 z-30 group inline-flex items-center gap-2 rounded-full bg-forest-800 border border-gold-400/55 px-4 py-3 text-cream-50 shadow-elevated transition-all duration-300 hover:bg-forest-700 hover:scale-105 animate-float-soft"
    >
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gold-400 text-forest-950">
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
      </span>
      <span className="hidden sm:inline text-xs font-semibold tracking-wide pr-1">
        WhatsApp Us
      </span>
    </a>
  );
}
