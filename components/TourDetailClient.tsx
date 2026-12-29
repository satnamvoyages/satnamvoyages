'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Calendar,
  Clock,
  MapPin,
  CheckCircle2,
  XCircle,
  Car,
  Hotel,
  MessageSquare,
  ShieldCheck,
  ChevronDown,
  Camera,
  X,
  Sparkles,
  Phone,
  AlertTriangle,
  Route,
  Sun,
} from 'lucide-react';
import type { TourPackage } from '@/lib/types';
import { ItineraryBookingForm } from './ItineraryBookingForm';
import { getPhotoForItineraryDay, getBentoGalleryPhotos } from '@/lib/data/itineraryImages';
import { pickClientPhotos, tagsFromText, clientPhotoAlt } from '@/lib/data/clientPhotosData';
import { DRIVE_LEGS, tourVisitsAgra, getRelatedTours } from '@/lib/data/toursData';
import { PHONE_TEL, PHONE_DISPLAY, PHONE_WHATSAPP, TRIPADVISOR_URL, OFFICES } from '@/lib/constants';
import { GOLDEN_TRIANGLE_LENGTHS, type Faq } from '@/lib/data/tourFaqs';

const VEHICLE_OPTIONS = [
  {
    name: 'Sedan (Dzire / Etios)',
    capacity: 'Up to 3 Passengers + 2 Bags',
    ideal: 'Couples & Solo Travelers',
    photo: '',
    features: ['AC', 'Mineral Water', 'Luggage Boot'],
  },
  {
    name: 'Toyota Innova Crysta SUV',
    capacity: 'Up to 6 Passengers + 4 Bags',
    ideal: 'Families & Small Groups (Most Popular)',
    photo: '/client/client-new-1.jpeg',
    features: ['Dual AC', 'Captain Seats', 'Highway Smooth'],
  },
  {
    name: 'Luxury Tempo Traveller',
    capacity: 'Sizes for every group, small or large',
    ideal: 'Large Family Groups & Friends',
    photo: '/client/client-new-6.jpeg',
    features: ['Pushback Seats', 'Individual AC Vents', 'Big Luggage Space'],
  },
];

interface TourDetailProps {
  tour: TourPackage;
  /** Blog guides relevant to this tour, chosen on the server. */
  guides?: { slug: string; title: string; excerpt: string }[];
  /** Region hub page this tour belongs to, if any. */
  region?: { href: string; label: string };
  /** FAQs built on the server from this tour's data (also used for FAQPage schema). */
  faqs?: Faq[];
  /** Visible "last updated" date, e.g. "28 November 2026". */
  lastUpdated?: string;
}

export const TourDetailClient: React.FC<TourDetailProps> = ({ tour, guides = [], region, faqs = [], lastUpdated }) => {
  const [openDays, setOpenDays] = useState<Set<number>>(() => new Set([1]));
  const allDaysOpen = openDays.size === tour.itinerary.length;
  const [selectedTier, setSelectedTier] = useState<'Standard' | 'Deluxe' | 'Luxury'>('Deluxe');
  const [selectedVehicle, setSelectedVehicle] = useState<'Sedan' | 'Innova Crysta' | 'Tempo Traveller'>('Innova Crysta');
  const [activePhotoModalIndex, setActivePhotoModalIndex] = useState<number | null>(null);

  const bentoPhotos = useMemo(() => getBentoGalleryPhotos(tour.primaryImage, tour.galleryImages), [tour]);

  const visitsAgra = useMemo(() => tourVisitsAgra(tour), [tour]);
  const relatedTours = useMemo(() => getRelatedTours(tour.slug, 4), [tour.slug]);

  const scrollToBookingForm = () => {
    const el = document.getElementById('itinerary-booking-form-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const whatsappInquiryUrl = `https://wa.me/${PHONE_WHATSAPP}?text=${encodeURIComponent(
    `Hello Satnam Voyages! I am interested in booking "${tour.title}" (${tour.durationLabel}) with a ${selectedVehicle} (hotel preference: ${selectedTier}). Please share availability and a quote.`
  )}`;

  const relevantMoments = useMemo(
    () =>
      // Skip the hero image so the same photo isn't shown twice on the page.
      pickClientPhotos(
        tagsFromText(`${tour.slug} ${tour.title} ${tour.route} ${tour.itinerary.map((d) => d.location).join(' ')}`),
        tour.slug,
        4
      )
        .filter((m) => m.image !== tour.primaryImage)
        .slice(0, 3),
    [tour]
  );

  return (
    <div className="min-h-screen bg-[#FAF6F0] pb-28 font-montserrat">
      {/* Main Title & Key Specs Header */}
      <div className="bg-white border-b border-[#E8DFD3] pt-6 pb-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-orange-50 border border-orange-200 text-[#EA580C] font-bold text-xs uppercase tracking-wider font-headline">
                  {tour.category}
                </span>
                <span className="px-3 py-1 rounded-full bg-[#FAF6F0] border border-[#E8DFD3] text-stone-700 text-xs font-semibold flex items-center">
                  <Clock className="w-3.5 h-3.5 mr-1 text-[#EA580C]" />
                  {tour.durationLabel}
                </span>
                {tour.bestSeason && (
                  <span className="px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-semibold flex items-center">
                    <Sun className="w-3.5 h-3.5 mr-1 text-amber-500" />
                    Best season: {tour.bestSeason}
                  </span>
                )}
                <span className="px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center">
                  <ShieldCheck className="w-3.5 h-3.5 mr-1 text-emerald-600" />
                  100% Private Group Tour
                </span>
              </div>

              <h1 className="font-headline text-2xl sm:text-4xl font-extrabold tracking-tight text-[#1C1917] uppercase leading-tight">
                {tour.title}
              </h1>

              <p className="text-stone-600 text-sm sm:text-base leading-relaxed max-w-4xl">{tour.subtitle}</p>

              <div className="flex items-center text-xs text-stone-600 pt-1">
                <MapPin className="w-4 h-4 text-[#EA580C] mr-1.5 shrink-0" />
                <span className="font-semibold text-stone-900 mr-1">Route:</span>
                <span className="break-words">{tour.route}</span>
              </div>

              <p className="text-xs text-stone-600 pt-1">
                Run by our own team, with offices in {OFFICES} ·{' '}
                <a href={TRIPADVISOR_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#C2410C] underline">
                  Read our guest reviews on Tripadvisor
                </a>
              </p>
            </div>

            <div className="flex items-center sm:items-end lg:flex-col lg:items-end justify-between gap-3 bg-[#FAF6F0] p-4 rounded-2xl border border-[#E8DFD3] shrink-0">
              <div className="lg:text-right">
                <span className="text-[10px] text-stone-500 uppercase font-bold block font-headline tracking-wider">Private tour</span>
                <span className="text-xl sm:text-2xl font-extrabold text-[#1C1917] font-headline">Free Custom Quote</span>
                <span className="text-[10px] text-stone-400 block">Car, chauffeur, fuel &amp; tolls included. Hotels on request.</span>
              </div>
              <button
                onClick={scrollToBookingForm}
                className="px-6 py-2.5 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white font-bold text-xs uppercase tracking-wider shadow-md shadow-orange-600/20 transition-all font-headline"
              >
                Fill Booking Form ↓
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* BENTO-BOX PHOTO GALLERY */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div className="relative rounded-3xl overflow-hidden border border-[#E8DFD3] shadow-md bg-stone-900">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-1.5 h-[340px] sm:h-[420px] lg:h-[480px]">
            <div
              className="md:col-span-2 relative overflow-hidden group cursor-pointer h-full"
              onClick={() => setActivePhotoModalIndex(0)}
            >
              <Image
                src={bentoPhotos[0]}
                alt={clientPhotoAlt(bentoPhotos[0], tour.title)}
                fill
                priority
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20"></div>
              <div className="absolute bottom-4 left-4">
                <span className="px-3 py-1 rounded-full bg-black/70 backdrop-blur text-white text-xs font-bold font-headline uppercase flex items-center">
                  <MapPin className="w-3.5 h-3.5 text-[#EA580C] mr-1" />
                  {tour.route.split('➔')[0].trim()} and beyond
                </span>
              </div>
            </div>

            <div className="hidden md:flex flex-col gap-1.5 h-full">
              {[1, 2].map((i) => (
                <div key={i} className="relative flex-1 overflow-hidden group cursor-pointer" onClick={() => setActivePhotoModalIndex(i)}>
                  {bentoPhotos[i] && (
                    <Image
                      src={bentoPhotos[i]}
                      alt={`${tour.title}, photo ${i + 1}`}
                      fill
                      sizes="25vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  )}
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors"></div>
                </div>
              ))}
            </div>

            <div className="hidden md:flex flex-col gap-1.5 h-full">
              {[3, 4].map((i) => (
                <div key={i} className="relative flex-1 overflow-hidden group cursor-pointer" onClick={() => setActivePhotoModalIndex(i)}>
                  {bentoPhotos[i] && (
                    <Image
                      src={bentoPhotos[i]}
                      alt={`${tour.title}, photo ${i + 1}`}
                      fill
                      sizes="25vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  )}
                  <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors"></div>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={() => setActivePhotoModalIndex(0)}
            className="absolute bottom-4 right-4 px-4 py-2 rounded-xl bg-white/95 hover:bg-white text-stone-900 font-bold text-xs uppercase tracking-wider backdrop-blur shadow-lg transition-all flex items-center space-x-2 font-headline"
          >
            <Camera className="w-4 h-4 text-[#EA580C]" />
            <span>View All Photos ({bentoPhotos.length})</span>
          </button>
        </div>
      </div>

      {/* QUICK TRUST ATTRIBUTES STRIP */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#E8DFD3] shadow-sm grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-montserrat">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-xl bg-orange-50 text-[#EA580C] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <strong className="block text-stone-900 font-headline uppercase text-[11px]">Private Chauffeur</strong>
              <span className="text-stone-500 text-[11px]">English speaking, uniformed</span>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <strong className="block text-stone-900 font-headline uppercase text-[11px]">Free Cancellation</strong>
              <span className="text-stone-500 text-[11px]">Up to 48 hours prior</span>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
              <Car className="w-5 h-5" />
            </div>
            <div>
              <strong className="block text-stone-900 font-headline uppercase text-[11px]">Doorstep Pickup</strong>
              <span className="text-stone-500 text-[11px]">Delhi Airport (T3) / Hotel</span>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <strong className="block text-stone-900 font-headline uppercase text-[11px]">Tailored Itinerary</strong>
              <span className="text-stone-500 text-[11px]">100% customizable schedule</span>
            </div>
          </div>
        </div>
      </div>

      {/* MAIN TWO-COLUMN LAYOUT */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* LEFT: Journey Details */}
          <div className="lg:col-span-2 space-y-10">
            <section className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E8DFD3] shadow-sm space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#EA580C] block font-headline mb-1">
                  Introduction
                </span>
                <h2 className="font-headline text-2xl font-extrabold text-[#1C1917] uppercase">Journey Overview</h2>
              </div>

              <p className="text-stone-700 text-sm sm:text-base leading-relaxed font-montserrat">{tour.overview}</p>

              {tour.highlights.length > 0 && <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-stone-900 mb-3 font-headline">
                  Curated Tour Highlights
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {tour.highlights.map((h, i) => (
                    <div key={i} className="flex items-start text-xs sm:text-sm text-stone-700 bg-[#FAF6F0] p-3 rounded-xl border border-[#E8DFD3]/80">
                      <CheckCircle2 className="w-4 h-4 text-[#EA580C] mr-2.5 shrink-0 mt-0.5" />
                      <span className="font-medium">{h}</span>
                    </div>
                  ))}
                </div>
              </div>}
            </section>

            {/* GOLDEN TRIANGLE: HOW MANY DAYS? */}
            {GOLDEN_TRIANGLE_LENGTHS.some((l) => l.slug === tour.slug) && (
              <section className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E8DFD3] shadow-sm space-y-4">
                <h2 className="font-headline text-2xl font-extrabold text-[#1C1917] uppercase">How Many Days Do You Need?</h2>
                <p className="text-sm text-stone-700">
                  The same Delhi, Agra and Jaipur circuit runs in four lengths. All are private, with one car and chauffeur throughout.
                </p>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-[#E8DFD3] text-xs uppercase tracking-wider text-stone-500">
                        <th className="py-2 pr-4">Length</th>
                        <th className="py-2 pr-4">Pace</th>
                        <th className="py-2">What it covers</th>
                      </tr>
                    </thead>
                    <tbody>
                      {GOLDEN_TRIANGLE_LENGTHS.map((l) => (
                        <tr key={l.slug} className={`border-b border-[#E8DFD3]/60 align-top ${l.slug === tour.slug ? 'bg-orange-50' : ''}`}>
                          <td className="py-3 pr-4 font-bold whitespace-nowrap">
                            {l.slug === tour.slug ? (
                              <span>{l.days} (this tour)</span>
                            ) : (
                              <Link href={`/tours/${l.slug}`} className="text-[#C2410C] underline">
                                {l.days} Golden Triangle tour
                              </Link>
                            )}
                          </td>
                          <td className="py-3 pr-4 text-stone-700">{l.pace}</td>
                          <td className="py-3 text-stone-700">{l.adds}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            {/* TAJ MAHAL FRIDAY CLOSURE NOTICE */}
            {visitsAgra && (
              <div className="flex items-start gap-3 bg-amber-50 border border-amber-200 rounded-2xl p-4 text-xs sm:text-sm text-amber-900 font-montserrat">
                <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <p>
                  <strong>Please note:</strong> the Taj Mahal is closed to visitors every Friday. We plan the Agra day of this
                  tour around that, so tell us your travel dates when you enquire.
                </p>
              </div>
            )}

            {/* DAY-BY-DAY ITINERARY: every day is rendered in the HTML; <details> only controls visibility. */}
            <section className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E8DFD3] shadow-sm space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E8DFD3] pb-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#EA580C] block font-headline">
                    Complete Day-by-Day Schedule
                  </span>
                  <h2 className="font-headline text-2xl font-extrabold text-[#1C1917] uppercase">
                    {tour.itinerary.length === 1 ? 'Detailed Itinerary' : `Detailed Itinerary (${tour.itinerary.length} Days)`}
                  </h2>
                </div>
                {tour.itinerary.length > 1 && (
                  <button
                    type="button"
                    onClick={() =>
                      setOpenDays(allDaysOpen ? new Set() : new Set(tour.itinerary.map((d) => d.day)))
                    }
                    className="text-xs font-bold text-[#EA580C] hover:text-[#C2410C] uppercase tracking-wider font-headline"
                  >
                    {allDaysOpen ? 'Collapse All' : 'Expand All Days'}
                  </button>
                )}
              </div>

              <div className="space-y-5">
                {tour.itinerary.map((day) => {
                  const isExpanded = openDays.has(day.day);
                  const dayPhoto = getPhotoForItineraryDay(day.location, day.title);
                  const leg = DRIVE_LEGS[day.location];

                  return (
                    <details
                      key={day.day}
                      open={isExpanded}
                      onToggle={(e) => {
                        const nowOpen = (e.currentTarget as HTMLDetailsElement).open;
                        setOpenDays((prev) => {
                          if (prev.has(day.day) === nowOpen) return prev;
                          const next = new Set(prev);
                          if (nowOpen) next.add(day.day);
                          else next.delete(day.day);
                          return next;
                        });
                      }}
                      className="group/day border border-[#E8DFD3] rounded-2xl overflow-hidden shadow-xs hover:border-[#EA580C]/40 transition-all bg-white"
                    >
                      <summary className="list-none [&::-webkit-details-marker]:hidden cursor-pointer w-full text-left p-4 sm:p-5 bg-[#FAF6F0]/70 hover:bg-[#F5ECE0] flex items-center justify-between transition-colors gap-4">
                        <div className="flex items-center space-x-4">
                          <span className="w-10 h-10 rounded-xl bg-[#EA580C] text-white font-bold text-[11px] leading-tight text-center flex items-center justify-center shrink-0 font-headline shadow-sm">
                            Day {day.day}
                          </span>
                          <div>
                            <h3 className="font-bold text-[#1C1917] text-sm sm:text-base font-headline uppercase leading-snug">
                              {day.title}
                            </h3>
                            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1 text-xs text-stone-500 font-montserrat">
                              <span className="text-[#EA580C] font-semibold flex items-center">
                                <MapPin className="w-3.5 h-3.5 mr-1" />
                                {day.location}
                              </span>
                              {leg && (
                                <span className="flex items-center">
                                  <Route className="w-3.5 h-3.5 mr-1 text-stone-400" />
                                  approx. {leg.km} km · {leg.time}
                                </span>
                              )}
                              {day.stayCity && day.stayCity !== 'Departure' && (
                                <span>
                                  • Overnight: <strong className="text-stone-800">{day.stayCity}</strong>
                                </span>
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center space-x-2 shrink-0">
                          <span className="text-[11px] text-stone-400 uppercase font-bold hidden sm:inline font-headline">
                            {isExpanded ? 'Hide' : 'View Details'}
                          </span>
                          <ChevronDown className="w-5 h-5 text-stone-500 transition-transform group-open/day:rotate-180 group-open/day:text-[#EA580C]" />
                        </div>
                      </summary>

                      <div className="p-5 sm:p-6 border-t border-stone-100 bg-white font-montserrat space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 items-start">
                          <div className="sm:col-span-1 rounded-2xl overflow-hidden h-48 sm:h-44 bg-stone-900 border border-[#E8DFD3] relative group">
                            <Image
                              src={dayPhoto}
                              alt={`Day ${day.day}: ${day.title}`}
                              fill
                              sizes="(min-width: 640px) 240px, 100vw"
                              className="object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
                            <span className="absolute bottom-2 left-2 text-[10px] text-white font-bold bg-black/60 px-2 py-0.5 rounded backdrop-blur uppercase">
                              {day.location}
                            </span>
                          </div>

                          <div className="sm:col-span-2 space-y-3">
                            <p className="text-stone-700 text-xs sm:text-sm leading-relaxed">{day.description}</p>

                            {day.highlights && day.highlights.length > 0 && (
                              <div>
                                <span className="font-bold text-[#1C1917] text-xs block mb-1.5 font-headline uppercase">
                                  Key Sightseeing &amp; Activities:
                                </span>
                                <ul className="flex flex-wrap gap-1.5">
                                  {day.highlights.map((sight, idx) => (
                                    <li key={idx} className="px-3 py-1 rounded-full bg-[#FAF6F0] text-[#EA580C] text-xs font-semibold border border-[#E8DFD3] flex items-center">
                                      ★ {sight}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}

                            <div className="pt-2 flex flex-wrap items-center gap-4 text-xs text-stone-500 border-t border-stone-100">
                              <span>
                                Transport: <strong>Dedicated private AC vehicle with chauffeur</strong>
                              </span>
                              {day.stayCity && day.stayCity !== 'Departure' && (
                                <span>
                                  Hotel: <strong>not included</strong> (we can book one on request)
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </details>
                  );
                })}
              </div>
            </section>

            {/* CLIENT MOMENTS FOR THIS ITINERARY */}
            {relevantMoments.length > 0 && (
              <section className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E8DFD3] shadow-sm space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#EA580C] block font-headline">
                      Guest Memories
                    </span>
                    <h2 className="font-headline text-2xl font-extrabold text-[#1C1917] uppercase">Photos From Our Guests</h2>
                  </div>
                  <Link href="/gallery" className="text-xs font-bold text-[#EA580C] hover:text-[#C2410C] uppercase tracking-wider font-headline">
                    View Full Gallery →
                  </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {relevantMoments.map((m) => (
                    <div key={m.id} className="relative h-48 rounded-2xl overflow-hidden bg-stone-200 border border-[#E8DFD3]">
                      <Image
                        src={m.image}
                        alt={m.alt}
                        fill
                        sizes="(min-width: 640px) 33vw, 100vw"
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
                <p className="text-sm text-stone-700">
                  Read what past guests say about travelling with us in our{' '}
                  <a href={TRIPADVISOR_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#C2410C] underline">
                    Tripadvisor reviews
                  </a>
                  .
                </p>
              </section>
            )}

            {/* FLEET OPTIONS */}
            <section className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E8DFD3] shadow-sm space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#EA580C] block font-headline mb-1">
                  Private Transportation Fleet
                </span>
                <h2 className="font-headline text-2xl font-extrabold text-[#1C1917] uppercase">Available Chauffeur Vehicles</h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {VEHICLE_OPTIONS.map((v, i) => (
                  <div key={i} className="bg-[#FAF6F0] rounded-2xl border border-[#E8DFD3] overflow-hidden p-4 space-y-3 flex flex-col justify-between">
                    {/* Real photos of our own vehicles. TODO(owner): add a photo of the sedan. */}
                    {v.photo ? (
                      <div className="relative h-32 rounded-xl overflow-hidden">
                        <Image src={v.photo} alt={clientPhotoAlt(v.photo, v.name)} fill sizes="(min-width: 640px) 240px, 100vw" className="object-cover" />
                      </div>
                    ) : (
                      <div className="h-32 rounded-xl bg-white border border-[#E8DFD3] flex flex-col items-center justify-center text-[#EA580C]">
                        <Car className="w-10 h-10" aria-hidden="true" />
                        <span className="mt-1 text-[11px] font-semibold text-stone-500">{v.capacity}</span>
                      </div>
                    )}
                    <div>
                      <h4 className="font-bold text-stone-900 text-sm font-headline uppercase">{v.name}</h4>
                      <p className="text-[11px] text-[#EA580C] font-semibold mt-0.5">{v.capacity}</p>
                      <p className="text-xs text-stone-500 mt-1">{v.ideal}</p>
                    </div>
                    <div className="pt-2 border-t border-[#E8DFD3] flex flex-wrap gap-1">
                      {v.features.map((f, fi) => (
                        <span key={fi} className="text-[10px] bg-white px-2 py-0.5 rounded-md border border-[#E8DFD3] text-stone-600">
                          {f}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Inclusions & Exclusions */}
            <section className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E8DFD3] shadow-sm space-y-6">
              <h2 className="font-headline text-2xl font-extrabold text-[#1C1917] uppercase">What&apos;s Included &amp; Excluded</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-6 rounded-2xl bg-orange-50/60 border border-orange-200/80 space-y-3">
                  <h3 className="text-xs font-bold text-[#EA580C] uppercase tracking-wider flex items-center font-headline">
                    <CheckCircle2 className="w-4 h-4 text-[#EA580C] mr-1.5" />
                    Included in Your Tour
                  </h3>
                  <ul className="space-y-2.5 text-xs sm:text-sm text-stone-700 font-montserrat">
                    {tour.inclusions.map((inc, i) => (
                      <li key={i} className="flex items-start">
                        <CheckCircle2 className="w-4 h-4 text-[#EA580C] mr-2 shrink-0 mt-0.5" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-6 rounded-2xl bg-stone-50 border border-stone-200 space-y-3">
                  <h3 className="text-xs font-bold text-stone-800 uppercase tracking-wider flex items-center font-headline">
                    <XCircle className="w-4 h-4 text-rose-500 mr-1.5" />
                    Not Included
                  </h3>
                  <ul className="space-y-2.5 text-xs sm:text-sm text-stone-600 font-montserrat">
                    {tour.exclusions.map((exc, i) => (
                      <li key={i} className="flex items-start">
                        <XCircle className="w-4 h-4 text-rose-500 mr-2 shrink-0 mt-0.5" />
                        <span>{exc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* BOOKING FORM */}
            <section id="itinerary-booking-form-section" className="scroll-mt-24">
              <ItineraryBookingForm
                tourTitle={tour.title}
                tourSlug={tour.slug}
                durationLabel={tour.durationLabel}
                defaultTier={selectedTier}
                defaultVehicle={selectedVehicle}
                isCompactSidebar={false}
              />
            </section>

            {/* FAQ: plain HTML, always visible; same text as the FAQPage schema */}
            {faqs.length > 0 && (
              <section className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E8DFD3] shadow-sm space-y-4">
                <h2 className="font-headline text-2xl font-extrabold text-[#1C1917] uppercase">Frequently Asked Questions</h2>
                <div className="space-y-4">
                  {faqs.map((f) => (
                    <div key={f.q} className="rounded-2xl border border-[#E8DFD3] bg-[#FAF6F0] p-4">
                      <h3 className="font-bold text-[#1C1917] text-sm sm:text-base">{f.q}</h3>
                      <p className="mt-1.5 text-sm text-stone-700 leading-relaxed">{f.a}</p>
                    </div>
                  ))}
                </div>
                {lastUpdated && <p className="text-xs text-stone-500">Itinerary last updated {lastUpdated}.</p>}
              </section>
            )}

            {/* RELATED TOURS */}
            {relatedTours.length > 0 && (
              <section className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E8DFD3] shadow-sm space-y-6">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#EA580C] block font-headline mb-1">
                    Keep exploring
                  </span>
                  <h2 className="font-headline text-2xl font-extrabold text-[#1C1917] uppercase">Related Tours</h2>
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {relatedTours.map((t) => (
                    <li key={t.slug}>
                      <Link
                        href={`/tours/${t.slug}`}
                        className="flex gap-3 items-center bg-[#FAF6F0] rounded-2xl border border-[#E8DFD3] p-3 hover:border-[#EA580C]/50 transition-colors"
                      >
                        <div className="relative w-20 h-20 rounded-xl overflow-hidden shrink-0 bg-stone-200">
                          <Image src={t.primaryImage} alt={clientPhotoAlt(t.primaryImage, t.title)} fill sizes="80px" className="object-cover" />
                        </div>
                        <div className="min-w-0">
                          <span className="block text-sm font-bold text-[#1C1917] font-headline uppercase leading-snug">{t.title}</span>
                          <span className="block text-xs text-stone-500 mt-0.5">{t.durationLabel}</span>
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
                {region && (
                  <p className="text-sm text-stone-700">
                    See every itinerary in this region on our{' '}
                    <Link href={region.href} className="font-semibold text-[#C2410C] underline">
                      {region.label}
                    </Link>{' '}
                    page.
                  </p>
                )}
              </section>
            )}

            {/* TRAVEL GUIDES */}
            {guides.length > 0 && (
              <section className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E8DFD3] shadow-sm space-y-6">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#EA580C] block font-headline mb-1">
                    Before you go
                  </span>
                  <h2 className="font-headline text-2xl font-extrabold text-[#1C1917] uppercase">Travel Guides for This Trip</h2>
                </div>
                <ul className="space-y-4">
                  {guides.map((g) => (
                    <li key={g.slug}>
                      <Link href={`/blog/${g.slug}`} className="text-sm sm:text-base font-bold text-[#C2410C] hover:underline">
                        {g.title}
                      </Link>
                      <p className="mt-1 text-sm text-stone-600 leading-relaxed">{g.excerpt}</p>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          {/* RIGHT SIDEBAR */}
          <div className="space-y-6 lg:sticky lg:top-24">
            <div className="bg-white rounded-3xl p-6 border border-[#E8DFD3] shadow-md space-y-6">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#EA580C] block font-headline">
                  Plan Your Private Tour
                </span>
                <h3 className="font-headline text-xl font-extrabold text-[#1C1917] uppercase">Select Travel Preferences</h3>
                <p className="mt-2 text-xs text-stone-600">Choose your preferences and we&apos;ll send a written quote for your dates. Car, chauffeur, fuel &amp; tolls are included; hotels and entry tickets on request.</p>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase tracking-wide mb-2 flex items-center font-headline">
                  <Hotel className="w-3.5 h-3.5 text-[#EA580C] mr-1.5" />
                  Hotel Preference (quoted separately)
                </label>
                <div className="grid grid-cols-3 gap-2 font-montserrat">
                  {(['Standard', 'Deluxe', 'Luxury'] as const).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setSelectedTier(t)}
                      className={`p-2.5 rounded-xl border text-center transition-all ${
                        selectedTier === t ? 'border-[#EA580C] bg-orange-50 text-[#1C1917] font-bold shadow-xs' : 'border-stone-200 text-stone-600 hover:bg-[#FAF6F0]'
                      }`}
                    >
                      <span className="block text-xs font-semibold">{t}</span>
                      <span className="block text-[10px] text-stone-400">
                        {t === 'Standard' ? '3-Star' : t === 'Deluxe' ? '4-Star' : '5-Star Heritage'}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase tracking-wide mb-2 flex items-center font-headline">
                  <Car className="w-3.5 h-3.5 text-[#EA580C] mr-1.5" />
                  Vehicle Preference
                </label>
                <div className="space-y-2 font-montserrat">
                  {[
                    { name: 'Sedan', desc: 'Maruti Dzire / Etios (Up to 3 Pax)' },
                    { name: 'Innova Crysta', desc: 'Toyota Innova Crysta SUV (Up to 6 Pax)' },
                    { name: 'Tempo Traveller', desc: 'Maharaja Luxury Tempo (any group size)' },
                  ].map((v) => (
                    <div
                      key={v.name}
                      onClick={() => setSelectedVehicle(v.name as typeof selectedVehicle)}
                      className={`p-3 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${
                        selectedVehicle === v.name ? 'border-[#EA580C] bg-orange-50 text-[#1C1917]' : 'border-stone-200 text-stone-600 hover:bg-[#FAF6F0]'
                      }`}
                    >
                      <div>
                        <span className="block text-xs font-bold text-[#1C1917]">{v.name}</span>
                        <span className="block text-[11px] text-stone-500">{v.desc}</span>
                      </div>
                      <input type="radio" checked={selectedVehicle === v.name} onChange={() => {}} className="accent-[#EA580C] text-[#EA580C] focus:ring-[#EA580C]" />
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5 pt-1">
                <button
                  onClick={scrollToBookingForm}
                  className="w-full py-3.5 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-orange-600/20 flex items-center justify-center space-x-2 transition-all font-headline"
                >
                  <Calendar className="w-4 h-4 text-amber-200" />
                  <span>Fill Booking Form Online</span>
                </button>

                <a
                  href={whatsappInquiryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 rounded-xl bg-[#25D366] hover:bg-[#1ebd5a] text-white font-bold text-xs uppercase tracking-wider shadow-sm flex items-center justify-center space-x-2 transition-all font-headline"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Quick WhatsApp Inquire</span>
                </a>
              </div>

              <div className="pt-2 border-t border-stone-100 flex items-center space-x-2 text-xs text-stone-500 font-montserrat">
                <ShieldCheck className="w-4 h-4 text-[#EA580C] shrink-0" />
                <span>Zero advance deposit needed to receive quote</span>
              </div>
            </div>

            <div className="bg-[#FAF6F0] rounded-2xl p-5 border border-[#E8DFD3] space-y-3 font-montserrat">
              <h4 className="font-headline text-xs font-bold text-stone-900 uppercase tracking-wider">Need Help Customizing?</h4>
              <p className="text-xs text-stone-600">
                Speak directly with our senior tour manager for custom hotel upgrades or route modifications.
              </p>
              <div className="space-y-1 text-xs">
                <a href={`tel:${PHONE_TEL}`} className="flex items-center text-stone-800 font-bold hover:text-[#EA580C]">
                  <Phone className="w-3.5 h-3.5 text-[#EA580C] mr-2 shrink-0" />
                  {PHONE_DISPLAY} (24/7)
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal for Photos */}
      {activePhotoModalIndex !== null && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4" onClick={() => setActivePhotoModalIndex(null)}>
          <div className="max-w-4xl w-full bg-black rounded-3xl overflow-hidden border border-stone-800 shadow-2xl relative" onClick={(e) => e.stopPropagation()}>
            <div className="relative h-[480px] sm:h-[540px]">
              <Image
                src={bentoPhotos[activePhotoModalIndex % bentoPhotos.length]}
                alt={`${tour.title}, photo ${(activePhotoModalIndex % bentoPhotos.length) + 1}`}
                fill
                sizes="(min-width: 896px) 896px, 100vw"
                className="object-cover"
              />
              <button
                onClick={() => setActivePhotoModalIndex(null)}
                className="absolute top-4 right-4 p-2.5 rounded-full bg-black/60 hover:bg-black text-white transition-colors"
                aria-label="Close photo modal"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white text-xs bg-black/70 backdrop-blur p-3 rounded-xl">
                <span className="font-bold font-headline uppercase">{tour.title}</span>
                <span>
                  Photo {activePhotoModalIndex + 1} of {bentoPhotos.length}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tablet booking bar. Phones use the site-wide bottom bar, which jumps to this form. */}
      <div className="hidden md:flex lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#E8DFD3] px-4 py-2.5 shadow-lg items-center justify-between font-montserrat">
        <div>
          <span className="text-[10px] text-stone-400 uppercase font-bold block font-headline">Private tour</span>
          <span className="text-base font-extrabold text-[#1C1917] font-headline">Free Quote</span>
        </div>

        <div className="flex space-x-2">
          <button onClick={scrollToBookingForm} className="px-3.5 py-2 rounded-xl bg-[#EA580C] text-white text-xs font-bold uppercase tracking-wider font-headline">
            Book Form
          </button>
          <a
            href={whatsappInquiryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-2 rounded-xl bg-[#25D366] text-white text-xs font-bold flex items-center uppercase tracking-wider font-headline"
          >
            <MessageSquare className="w-3.5 h-3.5 mr-1" /> WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
};
