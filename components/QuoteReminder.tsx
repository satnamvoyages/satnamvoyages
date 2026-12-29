'use client';

import React, { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { X } from 'lucide-react';
import { useAppContext } from './Providers';

const KEY = 'sv-quote-reminder';
/** Pages with their own form, or where an offer would be out of place. */
const SKIP = ['/contact', '/travel-agents', '/privacy-policy', '/terms', '/cancellation-policy'];

/**
 * A small corner card for visitors who have read half a page. It never covers the page, shows
 * once per visit, and stays off phones, where the bottom bar already has "Free quote".
 */
export const QuoteReminder: React.FC = () => {
  const pathname = usePathname();
  const { openInquiry, inquiryUsed } = useAppContext();
  const [show, setShow] = useState(false);
  const skip = inquiryUsed || SKIP.includes(pathname || '');

  useEffect(() => {
    if (skip || sessionStorage.getItem(KEY)) return;
    const started = Date.now();
    const onScroll = () => {
      const read = (window.scrollY + window.innerHeight) / document.documentElement.scrollHeight;
      if (read < 0.5 || Date.now() - started < 15000) return;
      sessionStorage.setItem(KEY, '1');
      setShow(true);
      window.removeEventListener('scroll', onScroll);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [skip, pathname]);

  if (!show || skip) return null;
  return (
    <aside aria-label="Free quote" className="enter-dialog hidden md:block fixed left-6 bottom-6 z-40 w-80 rounded-3xl bg-[#0F2A52] text-white p-5 shadow-[0_20px_50px_-15px_rgba(15,42,82,0.6)] font-montserrat">
      <button type="button" onClick={() => setShow(false)} aria-label="Close" className="absolute top-2 right-2 w-10 h-10 grid place-items-center rounded-full hover:bg-white/10">
        <X className="w-4 h-4" />
      </button>
      <p className="pr-8 text-lg font-bold leading-snug">Want a route and price for your dates?</p>
      <p className="mt-1 text-sm text-white/85">It is free, and you can change anything.</p>
      <button type="button" onClick={() => { setShow(false); openInquiry(); }} className="mt-4 h-11 w-full rounded-full bg-white text-[#0F2A52] hover:bg-[#EAF2FB] text-sm font-bold transition-colors">
        Get a free quote
      </button>
    </aside>
  );
};
