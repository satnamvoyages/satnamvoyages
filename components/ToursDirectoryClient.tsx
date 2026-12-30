'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Search } from 'lucide-react';
import { ALL_TOURS } from '@/lib/data/toursData';
import type { TourPackage } from '@/lib/types';
import { TourCard } from './TourCard';
import { useAppContext } from './Providers';
import { TRIPADVISOR_URL, OFFICE_LINE } from '@/lib/constants';

/** Shortcuts for the most common trip types, so visitors don't have to scan all tours. */
const TOUR_PICKS: { label: string; slug: string }[] = [
  { label: 'First visit to India', slug: 'golden-triangle-tour-5-days' },
  { label: 'Only one day', slug: 'same-day-delhi-agra-tour' },
  { label: 'Taj Mahal at sunrise', slug: 'taj-mahal-sunrise-tour-from-delhi' },
  { label: 'Tigers on safari', slug: 'golden-triangle-ranthambore' },
  { label: 'Travelling with seniors', slug: 'india-tour-for-senior-citizens' },
  { label: 'A group of 6 or more', slug: 'golden-triangle-group-tour-tempo-traveller' },
  { label: 'Luxury hotels', slug: 'luxury-rajasthan-tour' },
];

const SECTION_HEADINGS: Record<string, string> = {
  'Golden Triangle': 'Golden Triangle tours: Delhi, Agra and Jaipur',
  'Same Day': 'Same-day tours from Delhi',
  Rajasthan: 'Rajasthan and Central India tours',
  Himachal: 'Himachal Pradesh tours',
  Uttarakhand: 'Uttarakhand tours',
};

const control = 'h-11 rounded-full bg-white border border-[#C9D6E8] text-base text-stone-900 focus:outline-none focus:ring-2 focus:ring-[#1F4BA5]';

export const ToursDirectoryClient: React.FC = () => {
  const { openInquiry } = useAppContext();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'duration' | 'duration-desc'>('featured');

  const categories = ['All', ...Object.keys(SECTION_HEADINGS).filter((c) => ALL_TOURS.some((t) => t.category === c))];

  const filteredTours = ALL_TOURS.filter((tour) => {
    const matchesCategory = selectedCategory === 'All' || tour.category === selectedCategory;
    const matchesSearch =
      tour.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tour.route.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tour.overview.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  }).sort((a, b) => {
    if (sortBy === 'duration-desc') return b.durationDays - a.durationDays;
    if (sortBy === 'duration') return a.durationDays - b.durationDays;
    return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
  });

  const renderCard = (tour: TourPackage) => <TourCard key={tour.id} tour={tour} />;

  const grouped = selectedCategory === 'All' && !searchQuery && sortBy === 'featured';
  const sections = grouped
    ? Object.keys(SECTION_HEADINGS)
        .map((cat) => ({ cat, tours: filteredTours.filter((t) => t.category === cat) }))
        .filter((sec) => sec.tours.length > 0)
    : [];

  return (
    <div className="min-h-screen bg-white pb-20 font-montserrat">
      <header className="bg-[#EAF2FB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <h1 className="max-w-3xl text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.1] text-[#0F2A52]">Private India tour packages</h1>
          <p className="mt-4 max-w-3xl text-base sm:text-lg text-[#24416B] leading-relaxed">
            Choose from {ALL_TOURS.length} private tours: same-day Taj Mahal trips, the Golden Triangle of Delhi, Agra and Jaipur,
            Rajasthan&rsquo;s forts and deserts, and the Himalayan hill towns. You get your own air-conditioned car and
            English-speaking driver. You can change any route, and the quote is free.
          </p>
          <p className="mt-3 text-base text-[#24416B]">
            We have {OFFICE_LINE}.{' '}
            <a href={TRIPADVISOR_URL} target="_blank" rel="noopener noreferrer" className="font-bold text-[#1F4BA5] underline underline-offset-4">
              Read our Tripadvisor reviews
            </a>
          </p>

          <nav aria-labelledby="tour-picks" className="mt-7">
            <h2 id="tour-picks" className="text-base font-bold text-[#0F2A52]">Which tour suits you?</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {TOUR_PICKS.filter((p) => ALL_TOURS.some((t) => t.slug === p.slug)).map((p) => (
                <li key={p.slug}>
                  <Link href={`/tours/${p.slug}`} className="inline-grid place-items-center h-11 px-5 rounded-full bg-white hover:bg-[#D6E5F6] text-sm font-bold text-[#0F2A52] transition-colors">
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      {/* Search and filters stay under the site header */}
      <div className="sticky top-[var(--header-h)] z-20 bg-white border-b border-[#DCE6F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col lg:flex-row lg:items-center gap-3">
          <div className="flex gap-2 overflow-x-auto no-scrollbar lg:flex-1" role="group" aria-label="Filter by region">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                aria-pressed={selectedCategory === cat}
                onClick={() => setSelectedCategory(cat)}
                className={`h-11 px-5 shrink-0 rounded-full text-sm font-bold whitespace-nowrap transition-colors ${
                  selectedCategory === cat ? 'bg-[#0F2A52] text-white' : 'bg-[#EAF2FB] text-[#0F2A52] hover:bg-[#D6E5F6]'
                }`}
              >
                {cat === 'Same Day' ? 'Same day' : cat}
              </button>
            ))}
          </div>
          <div className="hidden sm:flex gap-2">
            <label className="relative flex-1 lg:w-60">
              <span className="sr-only">Search tours</span>
              <Search className="absolute left-4 top-3.5 w-4 h-4 text-stone-500" aria-hidden="true" />
              <input type="search" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search a place" className={`${control} w-full pl-10 pr-4`} />
            </label>
            <label>
              <span className="sr-only">Sort tours</span>
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value as typeof sortBy)} className={`${control} px-4`}>
                <option value="featured">Recommended first</option>
                <option value="duration">Shortest first</option>
                <option value="duration-desc">Longest first</option>
              </select>
            </label>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {filteredTours.length === 0 ? (
          <div className="rounded-3xl bg-[#EAF2FB] p-8 sm:p-12 text-center">
            <h2 className="text-2xl font-extrabold text-[#0F2A52]">We have no ready-made tour for that</h2>
            <p className="mt-2 text-base text-stone-700">We can still plan it for you. Tell us where you would like to go.</p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <button type="button" onClick={() => openInquiry(`Custom trip: ${searchQuery}`)} className="h-12 px-6 rounded-full bg-[#CC4A0A] hover:bg-[#A93C06] text-white font-bold transition-colors">Get a quote</button>
              <button type="button" onClick={() => { setSelectedCategory('All'); setSearchQuery(''); }} className="h-12 px-6 rounded-full border border-[#1F4BA5] text-[#1F4BA5] hover:bg-white font-bold transition-colors">Show all tours</button>
            </div>
          </div>
        ) : grouped ? (
          <div className="space-y-14">
            {sections.map((sec) => (
              <section key={sec.cat} aria-labelledby={`tours-${sec.cat.replace(/\s+/g, '-').toLowerCase()}`}>
                <h2 id={`tours-${sec.cat.replace(/\s+/g, '-').toLowerCase()}`} className="mb-6 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0F2A52]">
                  {SECTION_HEADINGS[sec.cat]}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">{sec.tours.map(renderCard)}</div>
              </section>
            ))}
          </div>
        ) : (
          <section aria-labelledby="tours-results">
            <h2 id="tours-results" className="mb-6 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0F2A52]">
              {selectedCategory === 'All' ? (searchQuery ? 'Matching tours' : 'All tours') : SECTION_HEADINGS[selectedCategory] ?? selectedCategory}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">{filteredTours.map(renderCard)}</div>
          </section>
        )}
      </div>
    </div>
  );
};
