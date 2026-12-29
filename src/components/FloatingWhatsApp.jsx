import WhatsAppIcon from './WhatsAppIcon';
import React from 'react';
import { waLink } from '../utils/whatsapp';

const FloatingWhatsApp = () => {
  return (
    <a
      href={waLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Vignesh on WhatsApp"
      className="floating-whatsapp fixed z-[100] bottom-[calc(20px+env(safe-area-inset-bottom,0px))] right-[calc(20px+env(safe-area-inset-right,0px))] w-[58px] h-[58px] rounded-full bg-[#16ad55] hover:bg-[#12974a] flex items-center justify-center shadow-[0_8px_28px_rgba(37,211,102,0.35)] hover:scale-105 transition-transform duration-200 motion-reduce:transition-none motion-reduce:hover:scale-100"
    >
      <span className="absolute inset-0 rounded-full border-2 border-[#25D366] animate-ping opacity-40 motion-reduce:animate-none pointer-events-none" />
      <WhatsAppIcon className="relative z-10 size-8 text-white" />
    </a>
  );
};

export default FloatingWhatsApp;
