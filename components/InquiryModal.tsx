'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import { Check, X } from 'lucide-react';
import { QuoteForm } from './QuoteForm';

interface InquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  prefilledPackageTitle?: string;
}

const PHOTO = 'https://images.unsplash.com/photo-1592635196078-9fdc757f27f4?auto=format&fit=crop&w=900&q=80';

/** The quote pop-up used across the site. It opens from "Get a quote" buttons with the tour name already filled in. */
export const InquiryModal: React.FC<InquiryModalProps> = ({ isOpen, onClose, prefilledPackageTitle }) => {
  const dialogRef = useRef<HTMLDivElement>(null);
  const firstFieldRef = useRef<HTMLInputElement>(null);
  const topic = prefilledPackageTitle || 'Private India trip';

  // Escape closes, Tab stays inside, the page behind doesn't scroll, and focus returns to the button that opened it.
  useEffect(() => {
    if (!isOpen) return;
    const opener = document.activeElement as HTMLElement | null;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key !== 'Tab' || !dialogRef.current) return;
      const items = dialogRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input, select, textarea');
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const timer = window.setTimeout(() => firstFieldRef.current?.focus(), 0);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = overflow;
      window.clearTimeout(timer);
      opener?.focus?.();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center sm:p-4 bg-[#0A1E3D]/60 font-montserrat" onClick={onClose}>
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="inquiry-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="enter-dialog relative w-full max-w-4xl bg-white rounded-t-3xl sm:rounded-3xl overflow-hidden max-h-[92vh] grid md:grid-cols-[320px_minmax(0,1fr)]"
      >
        <button type="button" onClick={onClose} aria-label="Close" className="absolute top-3 right-3 z-10 w-11 h-11 grid place-items-center rounded-full bg-white text-[#0F2A52] hover:bg-[#EAF2FB]">
          <X className="w-5 h-5" />
        </button>

        <div className="relative hidden md:block bg-[#24416B]">
          <Image src={PHOTO} alt="" fill sizes="320px" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A1E3D] via-[#0A1E3D]/50 to-transparent" />
          <ul className="absolute inset-x-6 bottom-6 space-y-2.5 text-sm font-semibold text-white">
            {['Your own car and driver', 'A route planned around you', 'Every charge written in your quote', 'Nothing to pay for a quote'].map((t) => (
              <li key={t} className="flex gap-2.5">
                <Check className="w-5 h-5 shrink-0 text-[#FDBA74]" aria-hidden="true" /> {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="overflow-y-auto max-h-[92vh] p-5 sm:p-8">
          <h2 id="inquiry-modal-title" className="pr-12 text-2xl font-extrabold text-[#0F2A52]">Get your free quote</h2>
          <p className="mt-1 pr-10 text-sm text-stone-600">
            For: <strong className="text-[#0F2A52]">{topic}</strong>
          </p>

          <QuoteForm
            topic={topic}
            source={`Quote pop-up (${window.location.pathname})`}
            formName="inquiry_modal"
            idPrefix="inq"
            firstFieldRef={firstFieldRef}
          />
        </div>
      </div>
    </div>
  );
};
