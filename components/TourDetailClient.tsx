'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { AlertTriangle, BadgeCheck, CalendarX, Camera, Check, ChevronDown, ChevronLeft, ChevronRight, PlaneLanding, Route, X } from 'lucide-react';
import type { TourPackage } from '@/lib/types';
import { QuoteForm } from './QuoteForm';
import { TourCard, plainRoute, plainTitle } from './TourCard';
import { WhatsAppIcon } from './WhatsAppIcon';
import { getPhotoForItineraryDay, getBentoGalleryPhotos } from '@/lib/data/itineraryImages';
import { pickClientPhotos, tagsFromText, clientPhotoAlt } from '@/lib/data/clientPhotosData';
import { DRIVE_LEGS, tourVisitsAgra, getRelatedTours } from '@/lib/data/toursData';
import { PHONE_TEL, PHONE_DISPLAY, PHONE_WHATSAPP, TRIPADVISOR_URL, OFFICE_LINE } from '@/lib/constants';
import { GOLDEN_TRIANGLE_LENGTHS, type Faq } from '@/lib/data/tourFaqs';

/** The site-wide phone bar scrolls to this id, so keep it in step with MobileBottomNav. */
const FORM_ID = 'itinerary-booking-form-section';

const VEHICLE_OPTIONS = [
  { name: 'Sedan', text: 'Dzire or Etios. For up to 3 people and 2 bags.', photo: '/assets/fleet/sedan.svg', alt: 'Drawing of a sedan', position: '50% 50%' },
  { name: 'Toyota Innova Crysta', text: 'For up to 6 people and 4 bags.', photo: '/client/client-new-1.jpeg', alt: '', position: '50% 62%' },
  { name: 'Tempo Traveller', text: 'For larger families and groups, with reclining seats.', photo: '/client/client-new-6.jpeg', alt: '', position: '50% 65%' },
];

const FACTS = [
  { icon: BadgeCheck, title: 'English-speaking driver', text: 'The same driver for your whole trip' },
  { icon: PlaneLanding, title: 'Pickup in Delhi', text: 'From the airport or your hotel' },
  { icon: Route, title: 'Change anything', text: 'Add days, places or hotels' },
  { icon: CalendarX, title: 'Cancel up to 48 hours before', text: 'See the cancellation policy', href: '/cancellation-policy' },
];

const h2 = 'text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0F2A52]';
const link = 'font-bold text-[#1F4BA5] underline underline-offset-4';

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
  const [photoIndex, setPhotoIndex] = useState<number | null>(null);

  const title = plainTitle(tour.title);
  const photos = useMemo(() => getBentoGalleryPhotos(tour.primaryImage, tour.galleryImages), [tour]);
  const relatedTours = useMemo(() => getRelatedTours(tour.slug, 4), [tour.slug]);
  const guestPhotos = useMemo(
    () =>
      // Skip photos already in the gallery so none is shown twice.
      pickClientPhotos(
        tagsFromText(`${tour.slug} ${tour.title} ${tour.route} ${tour.itinerary.map((d) => d.location).join(' ')}`),
        tour.slug,
        8
      )
        .filter((m) => !photos.includes(m.image))
        .slice(0, 3),
    [tour, photos]
  );

  const viewerOpen = photoIndex !== null;
  useEffect(() => {
    if (!viewerOpen) return;
    const step = (n: number) => setPhotoIndex((i) => (i === null ? i : (i + n + photos.length) % photos.length));
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPhotoIndex(null);
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    document.addEventListener('keydown', onKeyDown);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = overflow;
    };
  }, [viewerOpen, photos.length]);

  const whatsappHref = `https://wa.me/${PHONE_WHATSAPP}?text=${encodeURIComponent(
    `Hello Satnam Voyages, I would like a quote for "${title}" (${tour.durationLabel}).`
  )}`;

  return (
    <div className="bg-white pb-28 lg:pb-20 font-montserrat">
      {/* TITLE */}
      <header className="bg-[#EAF2FB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-24 sm:pb-28">
          <nav aria-label="Breadcrumb" className="text-sm text-[#24416B]">
            <Link href="/" className="hover:underline">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/tours" className="hover:underline">Tours</Link>
            {region && (
              <>
                <span className="mx-2">/</span>
                <Link href={region.href} className="hover:underline">{tour.category}</Link>
              </>
            )}
          </nav>
          <h1 className="mt-4 max-w-4xl text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.1] text-[#0F2A52]">{title}</h1>
          <p className="mt-3 max-w-3xl text-base sm:text-lg text-[#24416B]">{tour.subtitle}</p>
          <dl className="mt-5 grid gap-x-8 gap-y-2 sm:flex sm:flex-wrap text-base text-[#0F2A52]">
            <div className="flex gap-2"><dt className="font-bold">Length:</dt><dd>{tour.durationLabel}</dd></div>
            <div className="flex gap-2"><dt className="font-bold">Route:</dt><dd>{plainRoute(tour.route)}</dd></div>
            {tour.bestSeason && <div className="flex gap-2"><dt className="font-bold shrink-0">Best time:</dt><dd>{tour.bestSeason}</dd></div>}
          </dl>
        </div>
      </header>

      {/* PHOTOS */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 sm:-mt-20">
        <div className="relative grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-2 h-[280px] sm:h-[400px] lg:h-[460px] rounded-3xl overflow-hidden bg-white">
          {photos.slice(0, 5).map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setPhotoIndex(i)}
              aria-label={`Open photo ${i + 1} of ${photos.length}`}
              className={`group relative overflow-hidden bg-[#D6E5F6] ${i === 0 ? 'md:col-span-2 md:row-span-2' : 'hidden md:block'}`}
            >
              <Image
                src={src}
                alt={i === 0 ? clientPhotoAlt(src, title) : clientPhotoAlt(src, `${title}, photo ${i + 1}`)}
                fill
                priority={i === 0}
                sizes={i === 0 ? '(min-width: 768px) 50vw, 100vw' : '25vw'}
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </button>
          ))}
          <button type="button" onClick={() => setPhotoIndex(0)} className="absolute bottom-4 right-4 h-11 px-5 rounded-full bg-white hover:bg-[#EAF2FB] text-[#0F2A52] text-sm font-bold inline-flex items-center gap-2 transition-colors">
            <Camera className="w-4 h-4" aria-hidden="true" /> See {photos.length} photos
          </button>
        </div>

        <ul className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-4">
          {FACTS.map(({ icon: Icon, title: t, text, href }) => (
            <li key={t} className="flex items-start gap-3">
              <Icon className="w-5 h-5 mt-0.5 shrink-0 text-[#1F4BA5]" aria-hidden="true" />
              <div>
                <p className="text-base font-bold text-[#0F2A52]">{t}</p>
                <p className="text-sm text-stone-600">{href ? <Link href={href} className="underline underline-offset-4 hover:text-[#1F4BA5]">{text}</Link> : text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* The form sits between the two halves in the page order, so phones reach it before the FAQ. */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_380px] lg:grid-rows-[auto_1fr] gap-x-10 gap-y-12">
        <div className="min-w-0 space-y-12">
          <section aria-labelledby="overview">
            <h2 id="overview" className={h2}>About this tour</h2>
            <p className="mt-4 text-base text-stone-700 leading-relaxed max-w-[70ch]">{tour.overview}</p>
            {tour.highlights.length > 0 && (
              <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-base text-stone-700">
                {tour.highlights.map((h) => (
                  <li key={h} className="flex gap-2.5"><Check className="w-5 h-5 mt-0.5 shrink-0 text-[#1F4BA5]" aria-hidden="true" /> {h}</li>
                ))}
              </ul>
            )}
          </section>

          {GOLDEN_TRIANGLE_LENGTHS.some((l) => l.slug === tour.slug) && (
            <section aria-labelledby="how-long">
              <h2 id="how-long" className={h2}>How many days do you need?</h2>
              <p className="mt-3 text-base text-stone-700">
                You can see Delhi, Agra and Jaipur in four different lengths. Each one is private, with the same car and driver throughout.
              </p>
              <ul className="mt-5 divide-y divide-[#DCE6F2] border-y border-[#DCE6F2]">
                {GOLDEN_TRIANGLE_LENGTHS.map((l) => (
                  <li key={l.slug} className={`py-4 px-3 grid gap-1 sm:grid-cols-[190px_minmax(0,1fr)] sm:gap-5 text-base ${l.slug === tour.slug ? 'bg-[#EAF2FB]' : ''}`}>
                    <span className="font-bold text-[#0F2A52]">
                      {l.slug === tour.slug ? `${l.days} (this tour)` : <Link href={`/tours/${l.slug}`} className={link}>{l.days} Golden Triangle tour</Link>}
                    </span>
                    <span className="text-stone-700"><strong className="text-[#0F2A52]">{l.pace}.</strong> {l.adds}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Every day is in the HTML; <details> only controls visibility. */}
          <section aria-labelledby="itinerary">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 id="itinerary" className={h2}>{tour.itinerary.length === 1 ? 'Your day' : 'Your trip, day by day'}</h2>
              {tour.itinerary.length > 1 && (
                <button type="button" onClick={() => setOpenDays(allDaysOpen ? new Set() : new Set(tour.itinerary.map((d) => d.day)))} className="h-11 px-5 rounded-full border border-[#1F4BA5] text-[#1F4BA5] hover:bg-[#EAF2FB] text-sm font-bold transition-colors">
                  {allDaysOpen ? 'Close all days' : 'Open all days'}
                </button>
              )}
            </div>
            {tourVisitsAgra(tour) && (
              <p className="mt-4 flex gap-3 rounded-2xl bg-[#FFF4E5] p-4 text-base text-[#5C3A00]">
                <AlertTriangle className="w-5 h-5 mt-0.5 shrink-0" aria-hidden="true" />
                <span><strong>The Taj Mahal is closed on Fridays.</strong> Tell us your dates and we will plan your Agra day around it.</span>
              </p>
            )}
            <div className="mt-5 space-y-3">
              {tour.itinerary.map((day) => {
                const leg = DRIVE_LEGS[day.location];
                const overnight = day.stayCity && day.stayCity !== 'Departure' ? day.stayCity : '';
                return (
                  <details
                    key={day.day}
                    open={openDays.has(day.day)}
                    onToggle={(e) => {
                      const nowOpen = e.currentTarget.open;
                      setOpenDays((prev) => {
                        if (prev.has(day.day) === nowOpen) return prev;
                        const next = new Set(prev);
                        if (nowOpen) next.add(day.day);
                        else next.delete(day.day);
                        return next;
                      });
                    }}
                    className="group/day rounded-3xl border border-[#DCE6F2] bg-white overflow-hidden"
                  >
                    <summary className="list-none [&::-webkit-details-marker]:hidden cursor-pointer p-4 sm:p-5 flex items-center gap-4 hover:bg-[#F5F9FD] transition-colors">
                      <span className="grid place-items-center h-11 px-4 shrink-0 rounded-full bg-[#0F2A52] text-white text-sm font-bold whitespace-nowrap">Day {day.day}</span>
                      <span className="min-w-0 flex-1">
                        <h3 className="text-base sm:text-lg font-bold leading-snug text-[#0F2A52]">{day.title}</h3>
                        <span className="block mt-0.5 text-sm text-stone-600">
                          {[plainRoute(day.location), leg && `about ${leg.km} km, ${leg.time}`, overnight && `night in ${overnight}`].filter(Boolean).join(' · ')}
                        </span>
                      </span>
                      <ChevronDown className="w-5 h-5 shrink-0 text-[#1F4BA5] transition-transform group-open/day:rotate-180" aria-hidden="true" />
                    </summary>
                    <div className="px-4 sm:px-5 pb-5 grid grid-cols-1 sm:grid-cols-[220px_minmax(0,1fr)] gap-5">
                      <div className="relative h-48 sm:h-44 rounded-2xl overflow-hidden bg-[#D6E5F6]">
                        <Image src={getPhotoForItineraryDay(day.location, day.title)} alt={`Day ${day.day}: ${day.title}`} fill sizes="(min-width: 640px) 220px, 100vw" className="object-cover" />
                      </div>
                      <div>
                        <p className="text-base text-stone-700 leading-relaxed">{day.description}</p>
                        {day.highlights && day.highlights.length > 0 && (
                          <ul className="mt-3 flex flex-wrap gap-2">
                            {day.highlights.map((s) => <li key={s} className="px-3 py-1.5 rounded-full bg-[#EAF2FB] text-sm font-semibold text-[#0F2A52]">{s}</li>)}
                          </ul>
                        )}
                        {overnight && <p className="mt-3 text-sm text-stone-600">The hotel is not included. We can book one for you if you ask.</p>}
                      </div>
                    </div>
                  </details>
                );
              })}
            </div>
          </section>

          <section aria-labelledby="included">
            <h2 id="included" className={h2}>What is included</h2>
            <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="rounded-3xl bg-[#EAF2FB] p-6">
                <h3 className="text-lg font-bold text-[#0F2A52]">In your quote</h3>
                <ul className="mt-3 space-y-2.5 text-base text-stone-700">
                  {tour.inclusions.map((x) => <li key={x} className="flex gap-2.5"><Check className="w-5 h-5 mt-0.5 shrink-0 text-[#1F4BA5]" aria-hidden="true" /> {x}</li>)}
                </ul>
              </div>
              <div className="rounded-3xl border border-[#DCE6F2] p-6">
                <h3 className="text-lg font-bold text-[#0F2A52]">Not included</h3>
                <ul className="mt-3 space-y-2.5 text-base text-stone-700">
                  {tour.exclusions.map((x) => <li key={x} className="flex gap-2.5"><X className="w-5 h-5 mt-0.5 shrink-0 text-stone-500" aria-hidden="true" /> {x}</li>)}
                </ul>
              </div>
            </div>
          </section>

          <section aria-labelledby="vehicles">
            <h2 id="vehicles" className={h2}>Your car</h2>
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {VEHICLE_OPTIONS.map((v) => (
                <div key={v.name}>
                  {/* TODO(owner): replace the sedan drawing with a real photo. */}
                  <div className="relative h-44 rounded-3xl overflow-hidden bg-[#EAF2FB]">
                    <Image src={v.photo} alt={v.alt || clientPhotoAlt(v.photo, v.name)} fill unoptimized={v.photo.endsWith('.svg')} sizes="(min-width: 640px) 260px, 100vw" className="object-cover" style={{ objectPosition: v.position }} />
                  </div>
                  <h3 className="mt-3 text-base font-bold text-[#0F2A52]">{v.name}</h3>
                  <p className="text-sm text-stone-600">{v.text}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* QUOTE FORM */}
        <aside className="lg:col-start-2 lg:row-start-1 lg:row-span-2">
          <div id={FORM_ID} className="scroll-mt-[136px] lg:sticky lg:top-[128px]">
            <div className="rounded-3xl bg-white border border-[#C9D6E8] shadow-[0_20px_50px_-25px_rgba(15,42,82,0.45)] p-5 sm:p-6">
              <h2 className="text-2xl font-extrabold text-[#0F2A52]">Get your free quote</h2>
              <p className="mt-1 text-sm text-stone-600">For this tour, on your dates. You pay nothing for a quote.</p>
              <QuoteForm topic={title} source={`Tour page form (/tours/${tour.slug})`} formName="itinerary_booking_form" idPrefix="tour" narrow />
            </div>
            <p className="mt-4 text-center text-sm text-stone-700">
              Prefer to talk? <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className={link}>WhatsApp</a> or <a href={`tel:${PHONE_TEL}`} className={`${link} whitespace-nowrap`}>{PHONE_DISPLAY}</a>
            </p>
          </div>
        </aside>

        <div className="min-w-0 space-y-12">
          {guestPhotos.length > 0 && (
            <section aria-labelledby="guests">
              <h2 id="guests" className={h2}>Photos from our guests</h2>
              <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 gap-3">
                {guestPhotos.map((m, i) => (
                  <div key={m.id} className={`relative aspect-[4/5] rounded-3xl overflow-hidden bg-[#D6E5F6] ${i === 2 ? 'hidden sm:block' : ''}`}>
                    <Image src={m.image} alt={m.alt} fill sizes="(min-width: 640px) 260px, 50vw" className="object-cover" />
                  </div>
                ))}
              </div>
              <p className="mt-4 text-base text-stone-700">
                Read our <a href={TRIPADVISOR_URL} target="_blank" rel="noopener noreferrer" className={link}>Tripadvisor reviews</a> or{' '}
                <Link href="/gallery" className={link}>see all guest photos</Link>.
              </p>
            </section>
          )}

          {/* Always visible; same text as the FAQPage schema. */}
          {faqs.length > 0 && (
            <section aria-labelledby="faq">
              <h2 id="faq" className={h2}>Questions guests ask</h2>
              <div className="mt-4 divide-y divide-[#DCE6F2]">
                {faqs.map((f) => (
                  <div key={f.q} className="py-5">
                    <h3 className="text-base sm:text-lg font-bold text-[#0F2A52]">{f.q}</h3>
                    <p className="mt-1.5 text-base text-stone-700 leading-relaxed max-w-[70ch]">{f.a}</p>
                  </div>
                ))}
              </div>
              {lastUpdated && <p className="mt-2 text-sm text-stone-600">Last updated {lastUpdated}.</p>}
            </section>
          )}

          {guides.length > 0 && (
            <section aria-labelledby="guides">
              <h2 id="guides" className={h2}>Read before you go</h2>
              <ul className="mt-5 space-y-5">
                {guides.map((g) => (
                  <li key={g.slug}>
                    <Link href={`/blog/${g.slug}`} className={`text-base ${link}`}>{g.title}</Link>
                    <p className="mt-1 text-base text-stone-600 leading-relaxed max-w-[70ch]">{g.excerpt}</p>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <p className="text-base text-stone-700">Satnam Voyages runs every tour with its own team. We have {OFFICE_LINE}.</p>
        </div>
      </div>

      {relatedTours.length > 0 && (
        <section aria-labelledby="related" className="mt-16 bg-[#EAF2FB] py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 id="related" className={h2}>Similar tours</h2>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
              {relatedTours.map((t) => <TourCard key={t.slug} tour={t} />)}
            </div>
            {region && <p className="mt-6 text-base text-stone-700">See all our <Link href={region.href} className={link}>{region.label}</Link>.</p>}
          </div>
        </section>
      )}

      {/* PHOTO VIEWER */}
      {photoIndex !== null && (
        <div role="dialog" aria-modal="true" aria-label={`Photos of ${title}`} className="fixed inset-0 z-[60] bg-[#0A1E3D]/95 grid place-items-center p-4" onClick={() => setPhotoIndex(null)}>
          <div className="relative w-full max-w-5xl h-[80vh]" onClick={(e) => e.stopPropagation()}>
            <Image src={photos[photoIndex]} alt={clientPhotoAlt(photos[photoIndex], `${title}, photo ${photoIndex + 1}`)} fill sizes="(min-width: 1024px) 1024px, 100vw" className="object-contain" />
            <button type="button" autoFocus onClick={() => setPhotoIndex(null)} aria-label="Close photos" className="absolute top-2 right-2 w-12 h-12 grid place-items-center rounded-full bg-white text-[#0F2A52]"><X className="w-5 h-5" /></button>
            <button type="button" onClick={() => setPhotoIndex((photoIndex - 1 + photos.length) % photos.length)} aria-label="Previous photo" className="absolute left-2 top-1/2 -translate-y-1/2 w-12 h-12 grid place-items-center rounded-full bg-white text-[#0F2A52]"><ChevronLeft className="w-6 h-6" /></button>
            <button type="button" onClick={() => setPhotoIndex((photoIndex + 1) % photos.length)} aria-label="Next photo" className="absolute right-2 top-1/2 -translate-y-1/2 w-12 h-12 grid place-items-center rounded-full bg-white text-[#0F2A52]"><ChevronRight className="w-6 h-6" /></button>
            <p className="absolute bottom-2 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-white text-sm font-bold text-[#0F2A52]">{photoIndex + 1} of {photos.length}</p>
          </div>
        </div>
      )}

      {/* Tablets only: phones have the site-wide bottom bar, laptops keep the form in view. */}
      <div className="hidden md:flex lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white border-t border-[#DCE6F2] pl-4 pr-28 py-3 items-center gap-3">
        <button type="button" onClick={() => document.getElementById(FORM_ID)?.scrollIntoView({ behavior: 'smooth' })} className="flex-1 h-12 rounded-full bg-[#CC4A0A] hover:bg-[#A93C06] text-white font-bold transition-colors">Get a free quote</button>
        <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="flex-1 h-12 rounded-full bg-[#0F7F43] hover:bg-[#0E7440] text-white font-bold inline-flex items-center justify-center gap-2 transition-colors"><WhatsAppIcon className="w-5 h-5" /> WhatsApp</a>
      </div>
    </div>
  );
};
