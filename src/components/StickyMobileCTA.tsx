'use client';

import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';

interface StickyMobileCTAProps {
  propertyName?: string;
}

export default function StickyMobileCTA({ propertyName }: StickyMobileCTAProps) {
  const whatsappText = propertyName
    ? `Hello, I am interested in ${propertyName}. Please share more details.`
    : 'Hello Shree Krishna Construction, I am interested in exploring plots in Ujjain.';

  const whatsappUrl = `https://wa.me/919575131552?text=${encodeURIComponent(whatsappText)}`;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-white/95 backdrop-blur-md border-t border-gray-200 p-3 shadow-elevated">
      <div className="grid grid-cols-2 gap-2.5 max-w-md mx-auto">
        <a
          href="tel:9575131552"
          className="inline-flex items-center justify-center gap-2 py-3 px-3 rounded-xl text-xs font-bold text-forest-900 bg-forest-50 border border-forest-200 active:bg-forest-100 transition-colors shadow-xs"
        >
          <Phone className="w-4 h-4 text-forest-700" />
          <span>Call 9575131552</span>
        </a>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 py-3 px-3 rounded-xl text-xs font-bold text-white bg-forest-900 hover:bg-forest-950 active:scale-[0.98] transition-all shadow-xs"
        >
          <MessageCircle className="w-4 h-4 text-emerald-300" />
          <span>WhatsApp Inquiry</span>
        </a>
      </div>
    </div>
  );
}
