import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { CalendarDays, ArrowRight } from 'lucide-react';
import { ALL_TOURS } from '@/lib/data/toursData';
import { COUNTRY_OFFERS } from '@/lib/data/offersData';
import { SEASONAL_OFFERS } from '@/lib/data/seasonalOffersData';
import { seasonalOfferImage } from './_components/SeasonalOfferView';
import { SimpleEnquiryForm } from '@/components/SimpleEnquiryForm';
import { SITE_URL, OG_IMAGE } from '@/lib/constants';

// The offers hub: every 2027 festival, seasonal, package and country offer in one place.
// No prices or discounts anywhere: every trip is quoted individually.

const PAGE_PATH = '/offers';
// Layout template appends " | Satnam Voyages" (keep ≤ 45 chars).
const TITLE = 'India Tour Offers 2027: Holi, Diwali & More';
const DESCRIPTION =
  'All our 2027 India tour offers: Holi in Mathura, Diwali in Jaipur, the Pushkar Camel Fair, Himalayan summers and winter in Rajasthan. Private car, free quote.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}${PAGE_PATH}` },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${SITE_URL}${PAGE_PATH}`, images: [OG_IMAGE] },
};

const GT_OFFER = {
  href: '/offers/golden-triangle-4-nights-5-days',
  image: ALL_TOURS.find((t) => t.slug === 'golden-triangle-tour-5-days')?.primaryImage,
};

export default function OffersHubPage() {
  const url = `${SITE_URL}${PAGE_PATH}`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${url}#webpage`,
        url,
        name: 'India Tour Offers 2027',
        description: DESCRIPTION,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: [
            ...SEASONAL_OFFERS.map((o) => ({ name: o.name, url: `${SITE_URL}/offers/${o.slug}` })),
            { name: 'Golden Triangle Tour Offer 2027: 4 Nights / 5 Days', url: `${SITE_URL}${GT_OFFER.href}` },
            ...COUNTRY_OFFERS.map((c) => ({ name: `India Tours ${c.label}`, url: `${SITE_URL}/offers/${c.slug}` })),
          ].map((item, i) => ({ '@type': 'ListItem', position: i + 1, ...item })),
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Offers', item: url },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#F5F9FD] pb-20 font-montserrat">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero */}
      <div className="bg-[#EAF2FB] text-[#0F2A52] py-14 px-4 sm:px-6 lg:px-8 ">
        <div className="max-w-7xl mx-auto">
          <nav aria-label="Breadcrumb" className="text-xs text-stone-600 mb-4">
            <Link href="/" className="hover:text-[#1F4BA5]">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-[#24416B]">Offers</span>
          </nav>
          <span className="text-[#1F4BA5] text-xs font-bold block mb-2 font-headline">
            Festivals &amp; seasons · 2027
          </span>
          <h1 className="font-headline text-3xl sm:text-4xl lg:text-5xl font-extrabold">India Tour Offers 2027</h1>
          <p className="mt-3 max-w-2xl text-[#24416B] text-sm sm:text-base leading-relaxed">
            Holi in Mathura, Diwali in Jaipur, the Pushkar Camel Fair and the best season for every region. Each offer is a
            private tour with your own car and chauffeur, quoted free for your dates.
          </p>
          {/* Quick jump to each offer */}
          <ul className="mt-6 flex flex-wrap gap-2">
            {SEASONAL_OFFERS.map((o) => (
              <li key={o.slug}>
                <Link
                  href={`/offers/${o.slug}`}
                  className="inline-block px-3 py-1.5 rounded-full border border-[#C9D6E8] text-xs font-semibold text-[#24416B] hover:bg-[#CC4A0A] hover:border-[#1F4BA5] hover:text-[#1F4BA5] transition-colors"
                >
                  {o.name.replace(/ 2027$/, '')}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-14">
        {/* Festival & seasonal offers */}
        <section aria-labelledby="seasonal">
          <h2 id="seasonal" className="font-headline text-2xl sm:text-3xl font-extrabold text-[#0F2A52] mb-2">
            Festival &amp; seasonal offers
          </h2>
          <p className="text-sm text-stone-600 mb-6">In date order through 2027. Festival dates follow the lunar calendar; we confirm them when you enquire.</p>
          <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SEASONAL_OFFERS.map((o) => {
              const img = seasonalOfferImage(o);
              return (
                <li key={o.slug}>
                  <Link
                    href={`/offers/${o.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#DCE6F2] bg-white transition-all hover:border-[#1F4BA5]"
                  >
                    <div className="relative h-52 bg-[#D6E5F6]">
                      {img && (
                        <Image
                          src={img}
                          alt=""
                          fill
                          sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      )}
                      <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#CC4A0A] text-white text-xs font-bold shadow">
                        {o.badge}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <p className="text-xs font-semibold text-[#1F4BA5] inline-flex items-center gap-1.5">
                        <CalendarDays className="w-3.5 h-3.5" /> {o.when}
                      </p>
                      <h3 className="mt-2 font-headline text-lg font-bold text-[#0F2A52] leading-snug">{o.name}</h3>
                      <p className="mt-2 flex-1 text-sm text-stone-600 leading-relaxed">{o.summary}</p>
                      <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[#1F4BA5]">
                        See the offer <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>

        {/* Featured package offer */}
        <section aria-labelledby="featured">
          <h2 id="featured" className="sr-only">Featured package offer</h2>
          <Link
            href={GT_OFFER.href}
            className="group grid grid-cols-1 md:grid-cols-2 overflow-hidden rounded-2xl bg-[#0F2A52] text-white transition-shadow"
          >
            <div className="relative h-56 md:h-auto bg-white/10">
              {GT_OFFER.image && <Image src={GT_OFFER.image} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />}
            </div>
            <div className="p-8">
              <span className="text-[#FDBA74] text-xs font-bold">All year · 2027 season</span>
              <h3 className="mt-2 font-headline text-2xl font-extrabold">Golden Triangle Offer: 4 Nights / 5 Days</h3>
              <p className="mt-3 text-sm text-white/85 leading-relaxed">
                Delhi, the Taj Mahal at sunrise, Fatehpur Sikri and Jaipur with your own car and English-speaking chauffeur,
                airport pickup to airport drop. Free Delhi Airport pickup on arrival.
              </p>
              <span className="mt-5 inline-flex items-center gap-1 px-5 py-2.5 rounded-xl bg-[#CC4A0A] group-hover:bg-[#A93C06] text-sm font-bold">
                See the offer <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </Link>
        </section>

        {/* Country offers */}
        <section aria-labelledby="country">
          <h2 id="country" className="font-headline text-2xl sm:text-3xl font-extrabold text-[#0F2A52] mb-2">Offers by country</h2>
          <p className="text-sm text-stone-600 mb-6">Flights, time differences, e-Visa notes and the best months, planned for where you fly from.</p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {COUNTRY_OFFERS.map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/offers/${c.slug}`}
                  className="block h-full bg-white border border-[#DCE6F2] rounded-2xl p-5 hover:border-[#1F4BA5] transition-all"
                >
                  <span className="block font-headline font-bold text-[#0F2A52]">India Tours {c.label}</span>
                  <span className="block text-xs text-stone-600 mt-2 leading-relaxed">{c.metaDescription}</span>
                  <span className="block mt-3 text-sm font-semibold text-[#1F4BA5]">See the offer</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* Enquiry */}
        <section aria-labelledby="ask" className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_400px] gap-8 items-center">
          <div>
            <h2 id="ask" className="font-headline text-2xl sm:text-3xl font-extrabold text-[#0F2A52]">Not sure which offer fits?</h2>
            <p className="mt-3 text-sm sm:text-base text-stone-700 leading-relaxed max-w-xl">
              Tell us when you can travel and what you&apos;d like to see. We suggest the best festival or season for your dates
              and send a free written quote. You can also browse{' '}
              <Link href="/tours" className="font-semibold text-[#1F4BA5] underline">all tour packages</Link>.
            </p>
          </div>
          <SimpleEnquiryForm heading="Ask about an offer" topic="2027 offers" source="Offers hub form (/offers)" formName="offer_enquiry_form" />
        </section>
      </div>
    </div>
  );
}
