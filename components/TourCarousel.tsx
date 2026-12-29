'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, Search } from 'lucide-react';
import { ALL_TOURS } from '@/lib/data/toursData';
import { TourCard } from './TourCard';
import { useAppContext } from './Providers';

const photo = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=700&q=75`;

/** Destination photos for the first cards, so neighbours don't all show the same Taj Mahal picture. */
const CARD_PHOTOS: Record<string, string> = {
  'golden-triangle-tour-3-days': photo('1599661046827-dacff0c0f09a'),
  'golden-triangle-tour-4-days': photo('1706961121783-4ae6c933983a'),
  'golden-triangle-tour': photo('1609670289875-590e8ec05c88'),
  'golden-triangle-varanasi-tour': photo('1548013146-72479768bada'),
  'same-day-delhi-agra-tour': photo('1564507592333-c60657eea523'),
  'taj-mahal-sunrise-tour-from-delhi': photo('1592635196078-9fdc757f27f4'),
  'rajasthan-heritage-tour': photo('1697464025977-cde058cfce42'),
  'luxury-rajasthan-tour': photo('1703092289078-ff03b771237c'),
};

/** Main tours first; every other tour follows in its usual order. */
const FIRST = [
  'golden-triangle-tour-5-days',
  'golden-triangle-ranthambore',
  'golden-triangle-tour-3-days',
  'golden-triangle-tour-4-days',
  'golden-triangle-tour',
  'golden-triangle-varanasi-tour',
  'delhi-agra-jaipur-udaipur-tour',
  'same-day-delhi-agra-tour',
];
const rank = (slug: string) => (FIRST.includes(slug) ? FIRST.indexOf(slug) : FIRST.length);
const TOURS = [...ALL_TOURS].sort((a, b) => rank(a.slug) - rank(b.slug));

const FILTERS = [
  { id: 'All', label: 'All tours' },
  { id: 'Golden Triangle', label: 'Golden Triangle' },
  { id: 'Rajasthan', label: 'Rajasthan' },
  { id: 'Same Day', label: 'Day trips' },
  { id: 'Himachal', label: 'Himachal' },
  { id: 'Uttarakhand', label: 'Uttarakhand' },
];

export const TourCarousel: React.FC = () => {
  const { openInquiry } = useAppContext();
  const [filter, setFilter] = useState('All');
  const [query, setQuery] = useState('');
  const track = useRef<HTMLUListElement>(null);

  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const shown = TOURS.filter((t) => {
    if (filter !== 'All' && t.category !== filter) return false;
    const text = `${t.title} ${t.route} ${t.durationLabel} ${t.category}`.toLowerCase();
    return words.every((w) => text.includes(w));
  });
  const reset = () => track.current?.scrollTo({ left: 0 });
  const slide = (dir: 1 | -1) => track.current?.scrollBy({ left: dir * track.current.clientWidth * 0.8, behavior: 'smooth' });

  return (
    <section id="tours" aria-labelledby="tours-heading" className="scroll-mt-32 py-14 sm:py-20 font-montserrat">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div>
            <h2 id="tours-heading" className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F2A52]">India tour packages</h2>
            <p className="mt-2 text-base text-stone-600 max-w-xl">Every tour is private: only your group, your car and your driver. Change any part of it.</p>
          </div>
          <div className="relative w-full lg:w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#1F4BA5]" aria-hidden="true" />
            <input
              type="search"
              aria-label="Find a tour"
              placeholder="Try “5 days”, “tiger” or “Udaipur”"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                reset();
              }}
              className="w-full h-12 pl-12 pr-4 rounded-full border border-[#C9D6E8] bg-white text-base text-stone-900 focus:outline-none focus:ring-2 focus:ring-[#1F4BA5]"
            />
          </div>
        </div>

        <div className="mt-6 flex items-center gap-3">
          <div className="flex gap-2 overflow-x-auto no-scrollbar flex-1 py-1">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                aria-pressed={filter === f.id}
                onClick={() => {
                  setFilter(f.id);
                  reset();
                }}
                className={`h-11 px-5 rounded-full text-sm font-bold whitespace-nowrap transition-colors ${filter === f.id ? 'bg-[#0F2A52] text-white' : 'bg-[#EAF2FB] text-[#0F2A52] hover:bg-[#D6E5F6]'}`}
              >
                {f.label}
              </button>
            ))}
          </div>
          <div className="hidden sm:flex gap-2">
            {([-1, 1] as const).map((d) => (
              <button key={d} type="button" onClick={() => slide(d)} aria-label={d === 1 ? 'More tours' : 'Previous tours'} className="w-11 h-11 grid place-items-center rounded-full border border-[#C9D6E8] text-[#0F2A52] hover:bg-[#0F2A52] hover:text-white transition-colors">
                {d === 1 ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
              </button>
            ))}
          </div>
        </div>

        <p className="sr-only" role="status">{shown.length} tours shown</p>
        {shown.length === 0 ? (
          <div className="mt-6 rounded-3xl bg-[#EAF2FB] p-8 text-center">
            <p className="text-lg font-bold text-[#0F2A52]">No ready-made tour matches that, but we can plan one.</p>
            <button type="button" onClick={() => openInquiry(query ? `Custom trip: ${query}` : undefined)} className="mt-4 h-12 px-7 rounded-full bg-[#CC4A0A] hover:bg-[#A93C06] text-white font-bold transition-colors">
              Ask for a custom trip
            </button>
          </div>
        ) : (
          <ul ref={track} className="mt-6 -mx-4 px-4 sm:mx-0 sm:px-0 flex gap-5 overflow-x-auto no-scrollbar snap-x scroll-px-4 sm:scroll-px-0 pb-3">
            {shown.map((t) => (
              <li key={t.slug} className="snap-start shrink-0 w-[82%] sm:w-[330px]">
                <TourCard tour={t} image={CARD_PHOTOS[t.slug] || t.galleryImages[0]} />
              </li>
            ))}
          </ul>
        )}
        <Link href="/tours" className="mt-5 inline-block text-base font-bold text-[#1F4BA5] underline underline-offset-4 hover:text-[#0F2A52]">
          See all {ALL_TOURS.length} tours on one page
        </Link>
      </div>
    </section>
  );
};
