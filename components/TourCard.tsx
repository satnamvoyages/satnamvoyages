'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Check } from 'lucide-react';
import type { TourPackage } from '@/lib/types';
import { clientPhotoAlt } from '@/lib/data/clientPhotosData';
import { useAppContext } from './Providers';

/** "Delhi • Agra" and "Delhi ➔ Agra" read better as "Delhi, Agra". */
export const plainTitle = (title: string) => title.replace(/ • /g, ', ').replace(' — ', ': ');
export const plainRoute = (route: string) => route.split('➔').map((s) => s.trim()).join(', ');

/** One tour, the same everywhere: homepage row, tours list, region pages and related tours. */
export const TourCard: React.FC<{ tour: TourPackage; image?: string }> = ({ tour: t, image }) => {
  const { openInquiry } = useAppContext();
  const src = image || t.primaryImage;
  return (
    <div id={`tour-package-card-${t.slug}`} className="group h-full flex flex-col rounded-3xl bg-white border border-[#DCE6F2] overflow-hidden font-montserrat">
      <Link href={`/tours/${t.slug}`} tabIndex={-1} className="relative block h-52 overflow-hidden bg-[#D6E5F6]">
        <Image src={src} alt={clientPhotoAlt(src, plainTitle(t.title))} fill sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 90vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
        <span className="absolute left-3 bottom-3 px-3 py-1.5 rounded-full bg-white text-[#0F2A52] text-sm font-bold">{t.durationLabel}</span>
      </Link>
      <div className="p-5 flex-1 flex flex-col">
        <h3 className="text-lg font-bold leading-snug text-[#0F2A52]">
          <Link href={`/tours/${t.slug}`} className="hover:text-[#1F4BA5]">{plainTitle(t.title)}</Link>
        </h3>
        <p className="mt-1.5 text-sm text-stone-600 line-clamp-2">{plainRoute(t.route)}</p>
        <ul className="mt-4 mb-5 grid gap-1.5 text-sm text-stone-700">
          {['Private air-conditioned car', 'English-speaking driver', 'Fuel, tolls and parking'].map((x) => (
            <li key={x} className="flex gap-2">
              <Check className="w-4 h-4 mt-0.5 shrink-0 text-[#1F4BA5]" aria-hidden="true" /> {x}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex items-center gap-2">
          <button type="button" onClick={() => openInquiry(t.title)} aria-label={`Get a quote for ${plainTitle(t.title)}`} className="flex-1 h-11 rounded-full bg-[#CC4A0A] hover:bg-[#A93C06] text-white text-sm font-bold transition-colors">
            Get a quote
          </button>
          <Link href={`/tours/${t.slug}`} aria-label={`See the route for ${plainTitle(t.title)}`} className="flex-1 h-11 grid place-items-center rounded-full border border-[#1F4BA5] text-[#1F4BA5] hover:bg-[#EAF2FB] text-sm font-bold transition-colors">
            See the route
          </Link>
        </div>
      </div>
    </div>
  );
};
