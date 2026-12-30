'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Check } from 'lucide-react';
import { CAB_FLEET, POPULAR_CAB_ROUTES } from '@/lib/data/cabsData';
import { useAppContext } from './Providers';
import { QuoteForm } from './QuoteForm';
import { WhatsAppIcon } from './WhatsAppIcon';
import { PHONE_WHATSAPP } from '@/lib/constants';

/** Our own photos where we have them. TODO(owner): photos of the sedan, premium SUV and coach. */
const REAL_PHOTOS: Record<string, { src: string; alt: string; position: string }> = {
  'suv-crysta': { src: '/client/client-new-1.jpeg', alt: 'A guest couple with garlands beside their white Innova Crysta', position: '50% 62%' },
  'tempo-12': { src: '/client/client-new-6.jpeg', alt: 'The Satnam Voyages Tempo Traveller parked on a forest road', position: '50% 65%' },
};

const PROMISES = [
  'Drivers who know the highways and hill roads',
  'Your fare in writing before you travel',
  'Air-conditioned cars with drinking water',
  'Tolls and parking at cost, with receipts',
];

const FARES = [
  { title: 'Quoted for your trip', text: 'The fare depends on your route, dates, vehicle and season. We confirm it in writing before you book.' },
  { title: 'One way, return or several days', text: 'You keep the same driver for the whole journey.' },
  { title: 'Tolls and taxes', text: 'You pay tolls, parking and state entry taxes at cost, with receipts.' },
  { title: 'Overnight trips', text: 'There is a driver allowance for each night away. Your quote shows it separately.' },
];

const h2 = 'text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F2A52]';

export const CabsClient: React.FC = () => {
  const { openInquiry } = useAppContext();

  return (
    <div className="min-h-screen bg-white font-montserrat">
      <header className="bg-[#EAF2FB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_440px] gap-10 items-start">
          <div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.1] text-[#0F2A52]">Outstation cabs from Delhi, with a driver</h1>
            <p className="mt-4 max-w-2xl text-base sm:text-lg text-[#24416B] leading-relaxed">
              Hire a private car and driver from Delhi to Agra, Jaipur, Shimla, Manali, Rishikesh and across North India. Choose a
              sedan, Toyota Innova Crysta or Tempo Traveller.
            </p>
            <ul className="mt-6 space-y-3 text-base font-semibold text-[#0F2A52]">
              {PROMISES.map((p) => (
                <li key={p} className="flex gap-2.5"><Check className="w-5 h-5 mt-0.5 shrink-0 text-[#1F4BA5]" aria-hidden="true" /> {p}</li>
              ))}
            </ul>
            <a
              href={`https://wa.me/${PHONE_WHATSAPP}?text=Hello%20Satnam%20Voyages%2C%20I%20need%20an%20outstation%20cab%20from%20Delhi.`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 h-12 px-6 rounded-full bg-[#0F7F43] hover:bg-[#0E7440] text-white font-bold text-base inline-flex items-center gap-2 transition-colors"
            >
              <WhatsAppIcon className="w-5 h-5" /> Ask on WhatsApp
            </a>
          </div>
          <div className="rounded-3xl bg-white p-5 sm:p-6 shadow-[0_20px_50px_-25px_rgba(15,42,82,0.45)]">
            <h2 className="text-2xl font-extrabold text-[#0F2A52]">Get your fare</h2>
            <p className="mt-1 text-sm text-stone-600">Tell us your route and we will reply with a fare.</p>
            <QuoteForm topic="Outstation cab from Delhi" source="Cabs page form (/cabs)" formName="cabs_form" idPrefix="cab" narrow notesLabel="Your route" notesPlaceholder="Delhi to Jaipur and back, 2 nights" />
          </div>
        </div>
      </header>

      <section aria-labelledby="fleet" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <h2 id="fleet" className={h2}>Choose your vehicle</h2>
        <div className="mt-7 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {CAB_FLEET.map((v) => {
            const photo = REAL_PHOTOS[v.id];
            return (
              <div key={v.id} className="flex flex-col rounded-3xl border border-[#DCE6F2] overflow-hidden">
                <div className="relative h-52 bg-[#EAF2FB]">
                  <Image
                    src={photo?.src ?? v.image}
                    alt={photo?.alt ?? `Drawing of a ${v.category.toLowerCase()}`}
                    fill
                    unoptimized={!photo}
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover"
                    style={{ objectPosition: photo?.position }}
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="text-xl font-bold text-[#0F2A52]">{v.name.replace(' — ', ': ')}</h3>
                  <p className="mt-1 text-sm text-stone-600">{v.models}</p>
                  <p className="mt-3 text-base font-semibold text-[#0F2A52]">{v.seats} seats, room for {v.luggageCount} bags</p>
                  <ul className="mt-3 mb-5 space-y-2 text-base text-stone-700">
                    {v.features.slice(0, 4).map((f) => (
                      <li key={f} className="flex gap-2.5"><Check className="w-5 h-5 mt-0.5 shrink-0 text-[#1F4BA5]" aria-hidden="true" /> {f}</li>
                    ))}
                  </ul>
                  <button type="button" onClick={() => openInquiry(`Private vehicle: ${v.name}`)} aria-label={`Get a quote for ${v.name}`} className="mt-auto h-11 rounded-full bg-[#CC4A0A] hover:bg-[#A93C06] text-white text-sm font-bold transition-colors">
                    Get a quote
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* No fixed prices: fares change with season and availability */}
      <section aria-labelledby="how-fares-work" className="bg-[#0F2A52] text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="how-fares-work" className="text-3xl sm:text-4xl font-extrabold tracking-tight">How our fares work</h2>
          <dl className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {FARES.map((f) => (
              <div key={f.title}>
                <dt className="text-lg font-bold">{f.title}</dt>
                <dd className="mt-1.5 text-base text-white/85">{f.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="popular-routes" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <h2 id="popular-routes" className={h2}>Popular taxi routes from Delhi</h2>
        <ul className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {POPULAR_CAB_ROUTES.map((r) => (
            <li key={r.slug}>
              <Link href={`/cabs/${r.slug}`} className="group block h-full rounded-3xl bg-[#EAF2FB] hover:bg-[#D6E5F6] p-5 transition-colors">
                <span className="block text-lg font-bold text-[#0F2A52]">{r.from} to {r.to}</span>
                <span className="block mt-1 text-base text-[#24416B]">{r.distanceKm} km, {r.driveTime}</span>
                <span className="block mt-3 text-sm font-bold text-[#1F4BA5] group-hover:underline underline-offset-4">See this route</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
};
