'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Check } from 'lucide-react';
import type { DestinationRegion } from '@/lib/types';
import { getRegionTours } from '@/lib/data/regionTours';
import { TourCard } from './TourCard';
import { useAppContext } from './Providers';

const REGION_TABS = [
  { slug: 'rajasthan', label: 'Rajasthan' },
  { slug: 'himachal', label: 'Himachal Pradesh' },
  { slug: 'uttarakhand', label: 'Uttarakhand' },
];

export const DestinationClient: React.FC<{ destination: DestinationRegion }> = ({ destination }) => {
  const { openInquiry } = useAppContext();
  const regionalTours = getRegionTours(destination);
  const regionName = destination.name.split('—')[0].trim();

  return (
    <div className="min-h-screen bg-white font-montserrat">
      <header className="bg-[#EAF2FB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div>
            <nav aria-label="Breadcrumb" className="text-sm text-[#24416B]">
              <Link href="/" className="hover:underline">Home</Link>
              <span className="mx-2">/</span>
              <Link href="/tours" className="hover:underline">Tours</Link>
              <span className="mx-2">/</span>
              <span>{regionName}</span>
            </nav>
            <h1 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.1] text-[#0F2A52]">{destination.headline ?? destination.name}</h1>
            {destination.intro && <p className="mt-4 text-base sm:text-lg text-[#24416B] leading-relaxed">{destination.intro}</p>}
            <p className="mt-3 text-base text-[#24416B] leading-relaxed">{destination.description}</p>
            <dl className="mt-5 space-y-1.5 text-base text-[#0F2A52]">
              <div className="flex gap-2"><dt className="font-bold shrink-0">Best time:</dt><dd>{destination.bestSeason}</dd></div>
              <div className="flex gap-2"><dt className="font-bold shrink-0">Drive from Delhi:</dt><dd>{destination.cabTravelTimeFromDelhi}</dd></div>
            </dl>
            <div className="mt-6 flex flex-wrap gap-3">
              <button type="button" onClick={() => openInquiry(`${regionName} tour`)} className="h-12 px-7 rounded-full bg-[#CC4A0A] hover:bg-[#A93C06] text-white font-bold text-base transition-colors">Get a free quote</button>
              <a href="#region-packages" className="h-12 px-7 grid place-items-center rounded-full border border-[#1F4BA5] text-[#1F4BA5] hover:bg-white font-bold text-base transition-colors">See the {regionalTours.length} tours</a>
            </div>
          </div>
          <div className="relative h-64 sm:h-80 lg:h-[440px] rounded-3xl overflow-hidden bg-[#D6E5F6]">
            <Image src={destination.heroImage} alt={regionName} fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
        </div>
      </header>

      <nav aria-label="Regions" className="sticky top-[var(--header-h)] z-20 bg-white border-b border-[#DCE6F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex gap-2 overflow-x-auto no-scrollbar">
          {REGION_TABS.map((tab) => (
            <Link
              key={tab.slug}
              href={`/destinations/${tab.slug}`}
              aria-current={destination.slug === tab.slug ? 'page' : undefined}
              className={`h-11 px-5 shrink-0 grid place-items-center rounded-full text-sm font-bold whitespace-nowrap transition-colors ${
                destination.slug === tab.slug ? 'bg-[#0F2A52] text-white' : 'bg-[#EAF2FB] text-[#0F2A52] hover:bg-[#D6E5F6]'
              }`}
            >
              {tab.label}
            </Link>
          ))}
        </div>
      </nav>

      <section id="region-packages" aria-labelledby="region-tours" className="scroll-mt-[190px] max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <h2 id="region-tours" className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F2A52]">{regionName} tour packages</h2>
        <p className="mt-3 max-w-3xl text-base text-stone-700">
          Every tour includes a private air-conditioned car and driver for the whole trip, fuel and tolls. We can add hotels,
          guides and entry tickets. <Link href="/tours" className="font-bold text-[#1F4BA5] underline underline-offset-4">See all our tours</Link>
        </p>
        <div className="mt-7 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {regionalTours.map((tour) => <TourCard key={tour.id} tour={tour} />)}
        </div>
      </section>

      <section aria-labelledby="region-places" className="bg-[#EAF2FB] py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="region-places" className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F2A52]">Places to visit in {regionName}</h2>
          <div className="mt-7 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {destination.keyCities.map((city) => (
              <div key={city.name} className="flex flex-col rounded-3xl bg-white overflow-hidden">
                <div className="relative h-52 bg-[#D6E5F6]">
                  <Image src={city.image} alt={`${city.name}, ${regionName}`} fill sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" className="object-cover" />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="text-xl font-bold text-[#0F2A52]">{city.name}</h3>
                  <p className="mt-1 text-sm text-stone-600">{city.tagline}</p>
                  <ul className="mt-4 mb-5 space-y-2 text-base text-stone-700">
                    {city.attractions.map((a) => (
                      <li key={a} className="flex gap-2.5"><Check className="w-5 h-5 mt-0.5 shrink-0 text-[#1F4BA5]" aria-hidden="true" /> {a}</li>
                    ))}
                  </ul>
                  <button type="button" onClick={() => openInquiry(`Private car to ${city.name}`)} className="mt-auto h-11 rounded-full border border-[#1F4BA5] text-[#1F4BA5] hover:bg-[#EAF2FB] text-sm font-bold transition-colors">
                    Get a quote for {city.name}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
