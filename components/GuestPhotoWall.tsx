import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { CLIENT_MOMENTS, type ClientMoment } from '@/lib/data/clientPhotosData';
import { TRIPADVISOR_URL } from '@/lib/constants';

const half = Math.ceil(CLIENT_MOMENTS.length / 2);

/** One endless row. Each photo appears twice so the loop has no gap; hover pauses it (see .marquee in globals.css). */
const Row: React.FC<{ photos: ClientMoment[]; reverse?: boolean }> = ({ photos, reverse }) => (
  <div className="marquee overflow-hidden">
    <ul className={`marquee-track ${reverse ? 'reverse' : ''}`} style={{ ['--marquee-duration' as string]: `${photos.length * 5}s` }}>
      {[...photos, ...photos].map((p, i) => (
        // The gap is part of each item (pr-3), so half the track is exactly one full set.
        <li key={`${p.id}-${i}`} aria-hidden={i >= photos.length || undefined} className="shrink-0 pr-3">
          <div className={`relative h-44 sm:h-60 overflow-hidden rounded-2xl bg-[#D6E5F6] ${i % photos.length % 3 === 0 ? 'w-60 sm:w-80' : 'w-36 sm:w-48'}`}>
            <Image src={p.image} alt={i >= photos.length ? '' : p.alt} fill sizes="(min-width: 640px) 320px, 240px" className="object-cover object-[50%_30%]" />
          </div>
        </li>
      ))}
    </ul>
  </div>
);

export const GuestPhotoWall: React.FC = () => (
  <section aria-labelledby="guest-wall" className="py-14 sm:py-20 bg-[#EAF2FB] overflow-hidden font-montserrat">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
      <div>
        <h2 id="guest-wall" className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F2A52]">Our guests, on the road</h2>
        <p className="mt-2 text-base text-stone-700">Real photos from real trips. No models and no stock pictures.</p>
      </div>
      <div className="flex flex-wrap gap-x-6 gap-y-2 text-base font-bold text-[#1F4BA5]">
        <a href={TRIPADVISOR_URL} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-[#0F2A52]">Read our Tripadvisor reviews</a>
        <Link href="/gallery" className="underline underline-offset-4 hover:text-[#0F2A52]">See all photos</Link>
      </div>
    </div>
    <div className="space-y-3">
      <Row photos={CLIENT_MOMENTS.slice(0, half)} />
      <Row photos={CLIENT_MOMENTS.slice(half)} reverse />
    </div>
  </section>
);
