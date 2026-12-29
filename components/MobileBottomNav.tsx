'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Compass } from 'lucide-react';
import { PHONE_WHATSAPP, SITE_URL } from '@/lib/constants';
import { WhatsAppIcon } from './WhatsAppIcon';
import { useAppContext } from './Providers';

export const MobileBottomNav: React.FC = () => {
  const pathname = usePathname();
  const { openInquiry } = useAppContext();
  const onTourPage = /^\/tours\/.+/.test(pathname || '');
  const message = onTourPage
    ? `Hello Satnam Voyages, I would like a quote for this tour: ${SITE_URL}${pathname}`
    : 'Hello Satnam Voyages, I would like help planning a trip to India.';

  // Tour pages have their own booking form with the tour filled in, so go there instead of the pop-up.
  const askForQuote = () => {
    const form = onTourPage && document.getElementById('itinerary-booking-form-section');
    if (form) form.scrollIntoView({ behavior: 'smooth' });
    else openInquiry();
  };

  return (
    <div
      id="mobile-bottom-navbar"
      className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-t border-[#DCE6F2] shadow-lg px-2 py-1.5 flex justify-around items-center font-montserrat"
    >
      <Link
        href="/"
        className={`flex flex-col items-center justify-center flex-1 py-1 transition-colors ${
          pathname === '/' ? 'text-[#1F4BA5] font-bold' : 'text-stone-600 hover:text-[#0F2A52]'
        }`}
      >
        <Home className="w-5 h-5 mb-0.5" />
        <span className="text-xs leading-tight font-semibold">Home</span>
      </Link>

      <Link
        href="/tours"
        className={`flex flex-col items-center justify-center flex-1 py-1 transition-colors ${
          pathname?.startsWith('/tours') ? 'text-[#1F4BA5] font-bold' : 'text-stone-600 hover:text-[#0F2A52]'
        }`}
      >
        <Compass className="w-5 h-5 mb-0.5" />
        <span className="text-xs leading-tight font-semibold">Tours</span>
      </Link>

      <a
        href={`https://wa.me/${PHONE_WHATSAPP}?text=${encodeURIComponent(message)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-col items-center justify-center flex-1 py-1 text-[#0E7440]"
      >
        <WhatsAppIcon className="w-5 h-5 mb-0.5" />
        <span className="text-xs leading-tight font-semibold">WhatsApp</span>
      </a>

      <button
        type="button"
        onClick={askForQuote}
        className="flex-[1.4] ml-1 h-12 rounded-full bg-[#CC4A0A] hover:bg-[#A93C06] text-white text-sm font-bold transition-colors"
      >
        Free quote
      </button>
    </div>
  );
};
