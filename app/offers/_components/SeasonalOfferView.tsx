import Image from 'next/image';
import Link from 'next/link';
import { CalendarDays, CheckCircle2 } from 'lucide-react';
import { ALL_TOURS } from '@/lib/data/toursData';
import { SEASONAL_OFFERS, type SeasonalOffer } from '@/lib/data/seasonalOffersData';
import { SimpleEnquiryForm } from '@/components/SimpleEnquiryForm';
import { GuestPhotos } from '@/app/_components/GuestPhotos';
import { pickClientPhotos, tagsFromText, clientPhotoAlt } from '@/lib/data/clientPhotosData';
import { SITE_URL, PHONE_TEL, PHONE_DISPLAY, PHONE_WHATSAPP, absoluteUrl } from '@/lib/constants';

const findTour = (slug: string) => ALL_TOURS.find((t) => t.slug === slug);

/** Image for an offer: its own heroImage, else the photo of the tour it is built on. */
export function seasonalOfferImage(o: SeasonalOffer): string | undefined {
  return o.heroImage ?? findTour(o.tourSlug)?.primaryImage;
}

export function SeasonalOfferView({ offer: o }: { offer: SeasonalOffer }) {
  const url = `${SITE_URL}/offers/${o.slug}`;
  const hero = seasonalOfferImage(o);
  const tours = o.relatedTourSlugs.map(findTour).filter((t): t is (typeof ALL_TOURS)[number] => Boolean(t));
  const others = SEASONAL_OFFERS.filter((x) => x.slug !== o.slug);
  const waHref = `https://wa.me/${PHONE_WHATSAPP}?text=${encodeURIComponent(o.waText)}`;
  const photos = pickClientPhotos(tagsFromText(`${o.slug} ${o.name} ${o.intro}`), o.slug);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        // TouristTrip only, no Product: there are no prices or reviews to show.
        '@type': 'TouristTrip',
        '@id': `${url}#trip`,
        name: o.h1,
        description: o.metaDescription,
        url,
        ...(hero ? { image: absoluteUrl(hero) } : {}),
        provider: { '@id': `${SITE_URL}/#agency` },
        itinerary: {
          '@type': 'ItemList',
          itemListElement: o.plan.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.title, description: p.text })),
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: o.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Offers', item: `${SITE_URL}/offers` },
          { '@type': 'ListItem', position: 3, name: o.name, item: url },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#FAF6F0] pb-20 font-montserrat">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero */}
      <div className="relative bg-[#141210] text-white border-b border-stone-800 overflow-hidden">
        {hero && <Image src={hero} alt="" fill priority sizes="100vw" className="object-cover opacity-35" />}
        <div className="relative max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="text-xs text-stone-300 mb-4">
            <Link href="/" className="hover:text-white">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/offers" className="hover:text-white">Offers</Link>
            <span className="mx-2">/</span>
            <span className="text-stone-100">{o.name}</span>
          </nav>
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="px-3 py-1 rounded-full bg-[#EA580C] text-xs font-bold uppercase tracking-wider">{o.badge}</span>
            <span className="px-3 py-1 rounded-full bg-white/15 text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5">
              <CalendarDays className="w-3.5 h-3.5" /> {o.when}
            </span>
          </div>
          <h1 className="max-w-4xl font-headline text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight uppercase">{o.h1}</h1>
          <p className="mt-4 max-w-2xl text-stone-200 text-sm sm:text-base leading-relaxed">{o.intro}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white font-bold text-sm uppercase tracking-wider shadow-lg transition-all"
            >
              Get a Free Quote on WhatsApp
            </a>
            <a
              href={`tel:${PHONE_TEL}`}
              className="px-6 py-3 rounded-xl bg-stone-900/80 hover:bg-black text-white font-bold text-sm uppercase tracking-wider border border-stone-600 transition-all"
            >
              Call {PHONE_DISPLAY}
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_360px] gap-10 items-start">
        <div className="min-w-0 space-y-12">
          {o.perks.length > 0 && (
            <section aria-labelledby="perks" className="bg-orange-50 border border-orange-200 rounded-2xl p-6">
              <h2 id="perks" className="font-headline text-xl font-extrabold text-[#1C1917] uppercase mb-3">Offer extras</h2>
              <ul className="list-disc pl-5 space-y-1 text-sm text-stone-700">
                {o.perks.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </section>
          )}

          <section aria-labelledby="highlights">
            <h2 id="highlights" className="font-headline text-2xl font-extrabold text-[#1C1917] uppercase mb-4">Highlights</h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {o.highlights.map((h) => (
                <li key={h} className="flex gap-3 bg-white border border-[#E8DFD3] rounded-xl p-4 text-sm text-stone-700">
                  <CheckCircle2 className="w-5 h-5 shrink-0 text-[#EA580C]" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="plan">
            <h2 id="plan" className="font-headline text-2xl font-extrabold text-[#1C1917] uppercase mb-4">The trip, step by step</h2>
            <ol className="space-y-3">
              {o.plan.map((p, i) => (
                <li key={p.title} className="flex gap-4 bg-white border border-[#E8DFD3] rounded-2xl p-5">
                  <span className="w-10 h-10 shrink-0 rounded-xl bg-[#EA580C] text-white font-headline font-extrabold flex items-center justify-center">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-bold text-[#1C1917]">{p.title}</h3>
                    <p className="mt-1 text-sm text-stone-700 leading-relaxed">{p.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-3 text-sm text-stone-600">
              The number of days is up to you. Tell us your dates and we send a day-by-day plan and a written quote.
            </p>
          </section>

          <section aria-labelledby="know" className="bg-white border border-[#E8DFD3] rounded-2xl p-6">
            <h2 id="know" className="font-headline text-xl font-extrabold text-[#1C1917] uppercase mb-3">Good to know</h2>
            <ul className="list-disc pl-5 space-y-2 text-sm text-stone-700">
              {o.goodToKnow.map((g) => (
                <li key={g}>{g}</li>
              ))}
            </ul>
          </section>

          {tours.length > 0 && (
            <section aria-labelledby="tours">
              <h2 id="tours" className="font-headline text-2xl font-extrabold text-[#1C1917] uppercase mb-4">Tours for this offer</h2>
              <ul className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {tours.map((t) => (
                  <li key={t.slug}>
                    <Link
                      href={`/tours/${t.slug}`}
                      className="block h-full bg-white border border-[#E8DFD3] rounded-2xl overflow-hidden hover:border-[#EA580C] hover:shadow-md transition-all"
                    >
                      <span className="relative block h-32 bg-stone-200">
                        <Image src={t.primaryImage} alt={clientPhotoAlt(t.primaryImage, t.title)} fill sizes="(min-width: 640px) 260px, 100vw" className="object-cover" />
                      </span>
                      <span className="block p-4">
                        <span className="block font-semibold text-sm text-[#1C1917] leading-snug">{t.title}</span>
                        <span className="block text-xs text-stone-500 mt-1">{t.durationLabel}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section aria-labelledby="faq">
            <h2 id="faq" className="font-headline text-2xl font-extrabold text-[#1C1917] uppercase mb-4">Questions</h2>
            <div className="space-y-4">
              {o.faqs.map((f) => (
                <div key={f.q} className="bg-white border border-[#E8DFD3] rounded-xl p-5">
                  <h3 className="font-bold text-[#1C1917] text-sm sm:text-base">{f.q}</h3>
                  <p className="mt-2 text-sm text-stone-700 leading-relaxed">{f.a}</p>
                </div>
              ))}
            </div>
          </section>

          <GuestPhotos photos={photos} />

          <section aria-labelledby="more" className="text-sm text-stone-700">
            <h2 id="more" className="font-headline text-xl font-extrabold text-[#1C1917] uppercase mb-3">More 2027 offers</h2>
            <ul className="flex flex-wrap gap-3">
              {others.map((x) => (
                <li key={x.slug}>
                  <Link
                    href={`/offers/${x.slug}`}
                    className="inline-block px-4 py-2 rounded-xl bg-white border border-[#E8DFD3] hover:border-[#EA580C] font-semibold"
                  >
                    {x.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/offers" className="inline-block px-4 py-2 rounded-xl bg-[#1C1917] text-white font-semibold">
                  All offers &rarr;
                </Link>
              </li>
            </ul>
          </section>
        </div>

        <aside className="lg:sticky lg:top-24">
          <SimpleEnquiryForm
            heading={`Enquire: ${o.name}`}
            topic={o.name}
            source={`Offer enquiry form (/offers/${o.slug})`}
            formName="offer_enquiry_form"
          />
        </aside>
      </div>
    </div>
  );
}
