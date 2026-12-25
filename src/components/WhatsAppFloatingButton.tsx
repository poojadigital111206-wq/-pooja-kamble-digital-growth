import React from 'react';
import {MessageCircle} from 'lucide-react';
import {WHATSAPP_DISPLAY, WHATSAPP_LINK} from '../data/content';

export const WhatsAppFloatingButton: React.FC = () => {
  return (
    <a
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`WhatsApp वर संपर्क साधा: ${WHATSAPP_DISPLAY}`}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center justify-center gap-2 rounded-full bg-[#15803D] text-white hover:bg-[#166534] transition-transform duration-200 hover:-translate-y-0.5 whatsapp-shadow h-12 w-12 sm:h-13 sm:w-auto sm:px-5"
    >
      <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline text-sm font-semibold whitespace-nowrap">
        WhatsApp
      </span>
    </a>
  );
};
