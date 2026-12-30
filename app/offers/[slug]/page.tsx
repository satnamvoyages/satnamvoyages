import type { Metadata } from 'next';
import { clientPhotoAlt, pickClientPhotos } from '@/lib/data/clientPhotosData';
import Link from 'next/link';
import Image from 'next/image';
import { CustomTripForm } from '@/components/CustomTripForm';
import { SimpleEnquiryForm } from '@/components/SimpleEnquiryForm';
import { notFound } from 'next/navigation';
import { GuestPhotos } from '@/app/_components/GuestPhotos';
import { COUNTRY_OFFERS, getCountryOffer } from '@/lib/data/offersData';
import { ALL_TOURS } from '@/lib/data/toursData';
import { SEASONAL_OFFERS, getSeasonalOffer } from '@/lib/data/seasonalOffersData';
import { SeasonalOfferView, seasonalOfferImage } from '../_components/SeasonalOfferView';
import {
  SITE_URL,
  SITE_NAME,
  PHONE_TEL,
  PHONE_DISPLAY,
  PHONE_WHATSAPP,
  CONTACT_EMAIL,
  OG_IMAGE,
  TRIPADVISOR_URL,
} from '@/lib/constants';

// Festival/seasonal offers (SeasonalOfferView) and country-targeted 2027 offer pages. No prices, discounts or reviews: every trip is quoted individually.

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return [...SEASONAL_OFFERS, ...COUNTRY_OFFERS].map((o) => ({ slug: o.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const s = getSeasonalOffer(slug);
  if (s) {
    const url = `${SITE_URL}/offers/${s.slug}`;
    const img = seasonalOfferImage(s);
    return {
      title: s.seoTitle,
      description: s.metaDescription,
      keywords: s.keywords,
      alternates: { canonical: url },
      openGraph: { title: s.seoTitle, description: s.metaDescription, url, images: img ? [img] : [OG_IMAGE] },
    };
  }
  const o = getCountryOffer(slug);
  if (!o) return {};
  const url = `${SITE_URL}/offers/${o.slug}`;
  return {
    title: o.seoTitle,
    description: o.metaDescription,
    keywords: o.keywords,
    alternates: { canonical: url },
    openGraph: { title: o.seoTitle, description: o.metaDescription, url, images: [OG_IMAGE] },
  };
}

export default async function CountryOfferPage({ params }: PageProps) {
  const { slug } = await params;
  const seasonal = getSeasonalOffer(slug);
  if (seasonal) return <SeasonalOfferView offer={seasonal} />;
  const o = getCountryOffer(slug);
  if (!o) notFound();

  const url = `${SITE_URL}/offers/${o.slug}`;
  const tours = o.recommendedTourSlugs
    .map((s) => ALL_TOURS.find((t) => t.slug === s))
    .filter((t): t is (typeof ALL_TOURS)[number] => Boolean(t));
  const otherOffers = COUNTRY_OFFERS.filter((x) => x.slug !== o.slug);
  const waHref = `https://wa.me/${PHONE_WHATSAPP}?text=${encodeURIComponent(o.waText)}`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: o.h1,
        description: o.metaDescription,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': `${SITE_URL}/#agency` },
        audience: { '@type': 'Audience', geographicArea: { '@type': 'Country', name: o.country } },
        mainEntity: {
          '@type': 'ItemList',
          name: `Recommended India tours for travellers from ${o.country}`,
          numberOfItems: tours.length,
          itemListElement: tours.map((t, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            item: {
              '@type': 'TouristTrip',
              name: t.title,
              url: `${SITE_URL}/tours/${t.slug}`,
              provider: { '@id': `${SITE_URL}/#agency` },
            },
          })),
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Offers', item: `${SITE_URL}/offers` },
          { '@type': 'ListItem', position: 3, name: o.label, item: url },
        ],
      },
    ],
  };

  const h2 = 'font-headline text-2xl font-extrabold text-[#0F2A52] mb-3';
  const p = 'text-sm sm:text-base text-stone-700 leading-relaxed';

  return (
    <div className="min-h-screen bg-[#F5F9FD] pb-20 font-montserrat">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero */}
      <div className="relative bg-[#0F2A52] text-white py-16 px-4 sm:px-6 lg:px-8 border-b border-white/20 overflow-hidden">
        {tours[0] && (
          <><Image
            src={tours[0].primaryImage}
            alt={clientPhotoAlt(tours[0].primaryImage, `${tours[0].title} for travellers ${o.label.toLowerCase()}`)}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          /><div className="absolute inset-0 bg-gradient-to-r from-[#0A1E3D]/95 via-[#0A1E3D]/75 to-[#0A1E3D]/30" aria-hidden="true" /></>
        )}
        <div className="relative max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_380px] gap-8 lg:gap-12 items-center">
          <div>
          <nav aria-label="Breadcrumb" className="text-xs text-white/85 mb-4">
            <Link href="/" className="hover:text-white">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/offers" className="hover:text-white">Offers</Link>
            <span className="mx-2">/</span>
            <span className="text-white">{o.label}</span>
          </nav>
          <span className="text-xs font-bold text-[#FDBA74] block mb-2 font-headline">
            2027 Offer · Travellers {o.label.toLowerCase()}
          </span>
          <h1 className="font-headline text-3xl sm:text-4xl lg:text-5xl font-extrabold">{o.h1}</h1>
          <p className="mt-4 text-white/85 text-sm sm:text-base max-w-3xl leading-relaxed">{o.intro}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-full bg-[#CC4A0A] hover:bg-[#A93C06] text-white font-bold text-sm transition-all"
            >
              Get a Free Quote on WhatsApp
            </a>
            <a
              href={`tel:${PHONE_TEL}`}
              className="px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold text-sm border border-white/40 transition-all"
            >
              Call {PHONE_DISPLAY}
            </a>
            <a
              href="#build-trip"
              className="px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold text-sm border border-white/40 transition-all"
            >
              Customise Your Trip
            </a>
          </div>
          </div>
          <SimpleEnquiryForm
            heading="Get a free written quote"
            topic={`India tour for travellers ${o.label.toLowerCase()}`}
            source={`Country page short form (/offers/${o.slug})`}
            formName="country_quote_form"
            phoneExample={o.phoneExample}
          />
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        {/* Booking with confidence: policy facts only, matching /cancellation-policy */}
        <section aria-labelledby="confidence" className="bg-white border border-[#DCE6F2] rounded-2xl p-6">
          <h2 id="confidence" className={h2}>Book with Confidence</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 text-sm text-stone-700 list-disc pl-5 marker:text-[#1F4BA5]">
            <li>A quote is free. You pay nothing until you have agreed a written itinerary.</li>
            <li>A 20–25% deposit confirms the trip; the balance is paid on arrival in India.</li>
            <li>
              Cancel more than 48 hours before the trip starts and we refund your deposit, less any non-refundable hotel, safari or ticket costs listed in your quote.{' '}
              <Link href="/cancellation-policy" className="font-semibold underline text-[#1F4BA5]">Read the policy</Link>.
            </li>
            <li>
              We have an office in Delhi and one opening soon in Agra.{' '}
              <Link href="/contact" className="font-semibold underline text-[#1F4BA5]">Contact details</Link>.
            </li>
            <li>
              <a href={TRIPADVISOR_URL} target="_blank" rel="noopener noreferrer" className="font-semibold underline text-[#1F4BA5]">
                Read our guest reviews on Tripadvisor
              </a>.
            </li>
            <li>We arrange the trip in India. International flights and travel insurance are not included, so book those yourself.</li>
          </ul>
        </section>

        {/* How many days (only for countries that define it) */}
        {o.tripLengths && (
          <section aria-labelledby="trip-length">
            <h2 id="trip-length" className={h2}>{o.tripLengths.heading}</h2>
            <p className={`${p} mb-4`}>{o.tripLengths.intro}</p>
            <ul className="bg-white border border-[#DCE6F2] rounded-2xl divide-y divide-[#DCE6F2]">
              {o.tripLengths.options.map((x) => {
                const tour = ALL_TOURS.find((t) => t.slug === x.tourSlug);
                if (!tour) return null;
                return (
                  <li key={x.tourSlug} className="p-5 grid grid-cols-1 sm:grid-cols-[150px_minmax(0,1fr)] gap-1 sm:gap-6">
                    <span className="font-bold text-[#1F4BA5] text-sm sm:text-base">{tour.durationLabel}</span>
                    <span>
                      <Link href={`/tours/${tour.slug}`} className="font-bold text-[#0F2A52] underline underline-offset-4 hover:text-[#0F2A52]">
                        {x.name}
                      </Link>
                      <span className="block mt-1 text-sm text-stone-700">{x.bestFor}</span>
                    </span>
                  </li>
                );
              })}
            </ul>
          </section>
        )}

        {/* Recommended tours */}
        {tours.length > 0 && (
          <section aria-labelledby="tours">
            <h2 id="tours" className={h2}>
              Recommended Tours for Travellers {o.label}
            </h2>
            <p className={`${p} mb-4`}>{o.recommendationNote}</p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {tours.map((t) => (
                <li key={t.slug}>
                  <Link
                    href={`/tours/${t.slug}`}
                    className="block h-full bg-white border border-[#DCE6F2] rounded-2xl overflow-hidden hover:border-[#1F4BA5] transition-all"
                  >
                    <span className="relative block h-44 bg-[#D6E5F6]">
                      <Image src={t.primaryImage} alt={clientPhotoAlt(t.primaryImage, t.title)} fill sizes="(min-width: 640px) 50vw, 100vw" className="object-cover" />
                      <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#0F2A52]/85 text-white text-xs font-bold">{t.durationLabel}</span>
                    </span>
                    <span className="block p-5">
                    <span className="block font-headline font-bold text-[#0F2A52] leading-snug">{t.title}</span>
                    <span className="block text-xs text-stone-600 mt-1">{t.durationLabel}</span>
                    <span className="block text-xs text-stone-600 mt-2 line-clamp-2">{t.route}</span>
                    <span className="block mt-3 text-sm font-semibold text-[#1F4BA5]">View itinerary</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-stone-600">
              Every tour includes a private air-conditioned car, an English-speaking chauffeur, fuel, tolls and parking. Hotels
              on request. Prices are quoted for your dates.
            </p>
          </section>
        )}

        {o.photoTags && (
          <GuestPhotos
            photos={pickClientPhotos(o.photoTags, o.slug, 3, 3)}
            heading="Our drivers and guests"
            intro="Real photos from our trips."
          />
        )}

        {/* Flights */}
        <section aria-labelledby="flights">
          <h2 id="flights" className={h2}>{o.flights.heading}</h2>
          <div className="space-y-3">
            {o.flights.paragraphs.map((t) => (
              <p key={t} className={p}>{t}</p>
            ))}
          </div>
        </section>

        {/* Time zone + day 1 */}
        <section aria-labelledby="timezone" className="bg-white border border-[#DCE6F2] rounded-2xl p-6">
          <h2 id="timezone" className={h2}>{o.timeZone.heading}</h2>
          <div className="space-y-3">
            {o.timeZone.paragraphs.map((t) => (
              <p key={t} className={p}>{t}</p>
            ))}
          </div>
          <h3 className="mt-5 font-headline text-lg font-bold text-[#0F2A52]">Your Day 1 plan</h3>
          <ol className="mt-2 list-decimal pl-5 space-y-1.5 text-sm text-stone-700">
            {o.timeZone.dayOnePlan.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ol>
        </section>

        {/* Visa */}
        <section aria-labelledby="visa">
          <h2 id="visa" className={h2}>e-Visa for {o.country} Citizens</h2>
          <div className="space-y-3">
            {o.visa.map((t) => (
              <p key={t} className={p}>{t}</p>
            ))}
          </div>
        </section>

        {/* Best months */}
        <section aria-labelledby="months">
          <h2 id="months" className={h2}>{o.bestMonths.heading}</h2>
          <div className="space-y-3">
            {o.bestMonths.paragraphs.map((t) => (
              <p key={t} className={p}>{t}</p>
            ))}
          </div>
        </section>

        {/* Practical */}
        <section aria-labelledby="practical">
          <h2 id="practical" className={h2}>Practical Tips</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {o.practical.map((x) => (
              <div key={x.title} className="bg-white border border-[#DCE6F2] rounded-2xl p-5">
                <h3 className="font-bold text-[#0F2A52] text-sm sm:text-base">{x.title}</h3>
                <p className="mt-2 text-sm text-stone-700 leading-relaxed">{x.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Build your trip form */}
        <section aria-labelledby="build-trip-h" id="build-trip" className="scroll-mt-28">
          <h2 id="build-trip-h" className={h2}>Build Your Trip &amp; Get a Free Quote</h2>
          <p className={`${p} mb-4`}>
            Tick what you need: airport arrival and departure, taxi, hotels, meals, sightseeing guide, transfers, a guide who
            speaks your language or a tour escort. We reply with a written itinerary and quote.
          </p>
          <CustomTripForm packageTitle={`India tour for travellers ${o.label.toLowerCase()}`} source={`Country offer form (/offers/${o.slug})`} defaultCountry={o.country} phoneExample={o.phoneExample} />
        </section>

        {/* How booking works */}
        <section aria-labelledby="booking" className="bg-white border border-[#DCE6F2] rounded-2xl p-6">
          <h2 id="booking" className={h2}>How Booking Works</h2>
          <ol className="list-decimal pl-5 space-y-2 text-sm text-stone-700">
            <li>Message us on WhatsApp or email with your dates, number of travellers and hotel preference.</li>
            <li>We send a written, day-by-day itinerary and quote listing every inclusion and exclusion.</li>
            <li>A 20–25% deposit by international card or bank transfer confirms your booking.</li>
            <li>The balance is paid on arrival. Your chauffeur meets you at Delhi Airport on Day 1.</li>
          </ol>
          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-full bg-[#CC4A0A] hover:bg-[#A93C06] text-white font-bold text-sm transition-all"
            >
              WhatsApp {PHONE_DISPLAY}
            </a>
            <a
              href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`India tour quote (${o.label})`)}`}
              className="px-6 py-3 rounded-full bg-white hover:bg-[#EAF2FB] text-[#1F4BA5] font-bold text-sm transition-all border border-[#1F4BA5]"
            >
              Email {CONTACT_EMAIL}
            </a>
          </div>
        </section>

        {/* FAQs */}
        <section aria-labelledby="faq">
          <h2 id="faq" className="font-headline text-2xl font-extrabold text-[#0F2A52] mb-4">
            Questions from Travellers {o.label}
          </h2>
          <div className="space-y-4">
            {o.faqs.map((f) => (
              <div key={f.q} className="bg-white border border-[#DCE6F2] rounded-xl p-5">
                <h3 className="font-bold text-[#0F2A52] text-sm sm:text-base">{f.q}</h3>
                <p className="mt-2 text-sm text-stone-700 leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Other offers + internal links */}
        <section aria-labelledby="more" className="text-sm text-stone-700">
          <h2 id="more" className="font-headline text-xl font-extrabold text-[#0F2A52] mb-3">More 2027 Offers</h2>
          <ul className="flex flex-wrap gap-3">
            <li>
              <Link href="/offers/golden-triangle-4-nights-5-days" className="inline-block px-4 py-2 rounded-xl bg-white border border-[#DCE6F2] hover:border-[#1F4BA5] font-semibold">
                Golden Triangle 4 Nights / 5 Days
              </Link>
            </li>
            {otherOffers.map((x) => (
              <li key={x.slug}>
                <Link
                  href={`/offers/${x.slug}`}
                  className="inline-block px-4 py-2 rounded-xl bg-white border border-[#DCE6F2] hover:border-[#1F4BA5] font-semibold"
                >
                  India tours {x.label.toLowerCase()}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-4">
            Browse <Link href="/tours" className="font-semibold underline text-[#1F4BA5]">all tour packages</Link>, our{' '}
            <Link href="/destinations/rajasthan" className="font-semibold underline text-[#1F4BA5]">Rajasthan tours</Link>, or
            read the <Link href="/blog" className="font-semibold underline text-[#1F4BA5]">{SITE_NAME} travel blog</Link>.
          </p>
        </section>
      </div>
    </div>
  );
}
