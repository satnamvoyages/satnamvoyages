"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { BadgeCheck, Car, ChevronDown, Droplets, Fuel, MessageCircle, PlaneLanding } from "lucide-react";
import { CAB_FLEET } from "@/lib/data/cabsData";
import { GLOBAL_FAQS } from "@/lib/data/faqsData";
import { GuestPhotoWall } from "./GuestPhotoWall";
import { MeetYourDriver } from "./MeetYourDriver";
import { TourCarousel } from "./TourCarousel";
import { TripPlanner } from "./TripPlanner";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { useAppContext } from "./Providers";
import { PHONE_WHATSAPP, TRIPADVISOR_URL } from "@/lib/constants";

const REGION_CARDS = [
  {
    slug: "rajasthan",
    title: "Rajasthan: The Land of Kings",
    blurb: "Jaipur, Jodhpur, Jaisalmer, Udaipur & Ranthambore Tiger Reserve.",
    image:
      "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=800&q=80",
    tourCount: "7 Tours Available",
  },
  {
    slug: "himachal",
    title: "Himachal: Abode of Snow",
    blurb:
      "Shimla colonial promenades, Manali Solang snow adventures & Kasol Parvati Valley.",
    image:
      "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=800&q=80",
    tourCount: "3 Tours Available",
  },
  {
    slug: "uttarakhand",
    title: "Uttarakhand: Devbhoomi",
    blurb:
      "Divine Ganga Aarti at Haridwar & Rishikesh, yoga sanctuaries & misty Mussoorie hills.",
    image:
      "https://images.unsplash.com/photo-1650341259809-9314b0de9268?auto=format&fit=crop&w=800&q=80",
    tourCount: "3 Tours Available",
  },
];
// Plain list, not an import of offersData, which would ship every country page's text to the browser.
const COUNTRY_LINKS = [
  { href: '/offers/india-tour-package-from-usa', label: 'India travel packages from the USA' },
  { href: '/offers/india-tour-package-from-uk', label: 'India tours from the UK' },
  { href: '/offers/india-tour-package-from-australia', label: 'India tours from Australia' },
  { href: '/offers/india-tour-package-from-canada', label: 'India tours from Canada' },
  { href: '/offers/india-tour-package-from-south-africa', label: 'India tours from South Africa' },
];

const HERO_IMAGE = 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1920&q=85';
const WHATSAPP_HREF = `https://wa.me/${PHONE_WHATSAPP}?text=${encodeURIComponent("Hello Satnam Voyages, I would like help planning a trip to India.")}`;

/** Only things listed under "Included" on our tour pages. */
const INCLUDED = [
  { icon: Car, text: "Private air-conditioned car" },
  { icon: BadgeCheck, text: "English-speaking driver" },
  { icon: PlaneLanding, text: "Delhi airport pickup" },
  { icon: Fuel, text: "Fuel, tolls and parking" },
  { icon: Droplets, text: "Bottled water in the car" },
  { icon: MessageCircle, text: "24/7 help on WhatsApp" },
];

const STEPS = [
  { title: "Tell us your dates", text: "Use the trip planner or WhatsApp. It takes about a minute." },
  { title: "Get your route and quote", text: "We write a day-by-day plan with every charge listed. Change anything you like." },
  { title: "Pay a deposit to book", text: "20 to 25% confirms the trip. You pay the balance when you arrive in India." },
];

const VEHICLES = [
  { name: "Toyota Innova Crysta", text: "For couples and families of up to 6, with room for bags.", image: "/client/client-new-1.jpeg", alt: "A guest couple with garlands beside their white Innova Crysta", position: "50% 62%" },
  { name: "Tempo Traveller", text: "For groups of up to 12, with reclining leather seats.", image: "/client/client-new-6.jpeg", alt: "The Satnam Voyages Tempo Traveller parked on a forest road", position: "50% 65%" },
];
/** Everything except the two vehicles shown with photos above. */
const OTHER_VEHICLES = CAB_FLEET.filter((v) => !/Innova|Tempo/.test(v.name));

export const HomeClient: React.FC = () => {
  const { openInquiry } = useAppContext();

  return (
    <div className="min-h-screen bg-white font-montserrat">
      {/* HERO: the Taj in daylight, with the trip planner over its lower edge */}
      <section className="relative bg-[#EAF2FB]">
        <div className="relative h-[400px] sm:h-[430px] overflow-hidden">
          <Image src={HERO_IMAGE} alt="The Taj Mahal in Agra under a clear sky" fill priority sizes="100vw" className="hero-settle object-cover object-[62%_38%] lg:object-[50%_36%] lg:!left-[22%] lg:!w-[78%]" />
          <div className="absolute inset-0 bg-gradient-to-b from-white via-white/70 to-transparent lg:bg-gradient-to-r lg:from-white lg:from-[24%] lg:via-white/75 lg:via-[42%] lg:to-transparent lg:to-[62%]" aria-hidden="true" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 lg:pt-14">
            <h1 className="max-w-[24ch] text-[2rem] sm:text-[2.6rem] lg:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#0F2A52]">
              Private India tours and Golden Triangle packages
            </h1>
            <p className="mt-4 max-w-md text-base sm:text-lg text-[#24416B] font-medium leading-relaxed">
              See Delhi, Agra, Jaipur and Rajasthan with your own car and English-speaking driver.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer" className="h-12 px-6 rounded-full bg-[#128C4A] hover:bg-[#0E7440] text-white font-bold text-base inline-flex items-center gap-2 transition-colors">
                <WhatsAppIcon className="w-5 h-5" /> Ask on WhatsApp
              </a>
              <a href={TRIPADVISOR_URL} target="_blank" rel="noopener noreferrer" className="hidden sm:inline text-base font-bold text-[#0F2A52] underline underline-offset-4 hover:text-[#1F4BA5]">
                Read our Tripadvisor reviews
              </a>
            </div>
          </div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 lg:max-[1419px]:pr-24 -mt-20 sm:-mt-12 pb-10">
          <TripPlanner />
          <ul aria-label="Included with every tour" className="mt-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-x-4 gap-y-4">
            {INCLUDED.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-2.5 text-sm font-semibold text-[#0F2A52] leading-tight">
                <Icon className="w-5 h-5 shrink-0 text-[#1F4BA5]" aria-hidden="true" /> {text}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <TourCarousel />

      <MeetYourDriver />

      {/* HOW BOOKING WORKS */}
      <section aria-labelledby="how" className="bg-[#0F2A52] text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="how" className="text-3xl sm:text-4xl font-extrabold tracking-tight">How to book your trip</h2>
          <ol className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-8">
            {STEPS.map((s, i) => (
              <li key={s.title} className="flex md:block gap-4">
                <span className="grid place-items-center w-12 h-12 shrink-0 rounded-full bg-white text-[#0F2A52] text-xl font-extrabold">{i + 1}</span>
                <div>
                  <h3 className="md:mt-4 text-xl font-bold">{s.title}</h3>
                  <p className="mt-1.5 text-base text-white/85 max-w-sm">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a href="#plan" className="h-12 px-7 rounded-full bg-[#CC4A0A] hover:bg-[#A93C06] text-white font-bold text-base inline-flex items-center transition-colors">Plan my trip</a>
            <Link href="/cancellation-policy" className="text-base font-semibold underline underline-offset-4 hover:text-[#FDBA74]">Read the cancellation policy</Link>
          </div>
        </div>
      </section>

      <GuestPhotoWall />

      {/* REGIONS */}
      <section aria-labelledby="regions" className="py-14 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 id="regions" className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F2A52]">Explore India by region</h2>
        <div className="mt-7 grid grid-cols-1 md:grid-cols-3 gap-5">
          {REGION_CARDS.map((r) => (
            <Link key={r.slug} href={`/destinations/${r.slug}`} className="group relative block h-72 rounded-3xl overflow-hidden bg-[#D6E5F6]">
              <Image src={r.image} alt="" fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              <span className="absolute inset-0 bg-gradient-to-t from-[#0A1E3D]/95 via-[#0A1E3D]/30 to-transparent" />
              <span className="absolute inset-x-5 bottom-5 text-white">
                <span className="block text-xl font-bold">{r.title}</span>
                <span className="block mt-1 text-sm text-white/90">{r.blurb}</span>
              </span>
            </Link>
          ))}
        </div>

        <h2 className="mt-12 text-xl font-extrabold text-[#0F2A52]">Where are you travelling from?</h2>
        <ul className="mt-3 flex flex-wrap gap-2 text-sm">
          {COUNTRY_LINKS.map((c) => (
            <li key={c.href}>
              <Link href={c.href} className="inline-block px-5 py-3 rounded-full bg-[#EAF2FB] hover:bg-[#D6E5F6] font-bold text-[#0F2A52] transition-colors">{c.label}</Link>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-base text-stone-700">
          Coming for a festival? See our{' '}
          <Link href="/offers/holi-festival-tour-2027" className="font-bold text-[#1F4BA5] underline underline-offset-4">Holi 2027 tour</Link>, the{' '}
          <Link href="/offers/golden-triangle-4-nights-5-days" className="font-bold text-[#1F4BA5] underline underline-offset-4">5-day Golden Triangle offer</Link>{' '}
          or our <Link href="/blog" className="font-bold text-[#1F4BA5] underline underline-offset-4">India travel guides</Link>.
        </p>
      </section>

      {/* VEHICLES: our own photos where we have them */}
      <section aria-labelledby="vehicles" className="bg-[#EAF2FB] py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="vehicles" className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F2A52]">Choose your vehicle</h2>
          <div className="mt-7 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {VEHICLES.map((v) => (
              <div key={v.name} className="rounded-3xl bg-white overflow-hidden flex flex-col">
                <div className="relative h-60">
                  <Image src={v.image} alt={v.alt} fill sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" className="object-cover" style={{ objectPosition: v.position }} />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="text-xl font-bold text-[#0F2A52]">{v.name}</h3>
                  <p className="mt-1 mb-5 text-base text-stone-600">{v.text}</p>
                  <button type="button" onClick={() => openInquiry(`Private vehicle: ${v.name}`)} className="mt-auto h-11 rounded-full bg-[#CC4A0A] hover:bg-[#A93C06] text-white text-sm font-bold transition-colors">
                    Get a quote
                  </button>
                </div>
              </div>
            ))}
            <div className="rounded-3xl bg-white p-6 flex flex-col md:col-span-2 lg:col-span-1">
              <h3 className="text-xl font-bold text-[#0F2A52]">Other sizes</h3>
              <ul className="mt-3 mb-5 divide-y divide-[#DCE6F2] text-base">
                {OTHER_VEHICLES.map((v) => (
                  <li key={v.name} className="py-3.5">
                    <span className="block font-bold text-[#0F2A52]">{v.name}</span>
                    <span className="block text-sm text-stone-600 mt-0.5">Up to {v.seats} seats. {v.models}</span>
                  </li>
                ))}
              </ul>
              <Link href="/cabs" className="mt-auto h-11 grid place-items-center rounded-full border border-[#1F4BA5] text-[#1F4BA5] hover:bg-[#EAF2FB] text-sm font-bold transition-colors">See all vehicles</Link>
            </div>
          </div>
        </div>
      </section>

      <div className="pt-14 sm:pt-20">
      {/* 7. AEO FAQ SECTION (VOICE SEARCH / ANSWER ENGINE OPTIMIZED) */}
      <section className="pb-14 sm:pb-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F2A52]">
            Frequently Asked Questions
          </h2>
          <p className="text-base text-stone-600 mt-2 font-montserrat">
            About drivers, prices, payment and the best time to come.
          </p>
        </div>

        <div className="space-y-3">
          {GLOBAL_FAQS.map((faq, idx) => (
            <details
              key={faq.id}
              open={idx === 0}
              className="group rounded-xl border border-[#DCE6F2] bg-white overflow-hidden shadow-sm"
            >
              <summary className="list-none [&::-webkit-details-marker]:hidden cursor-pointer w-full text-left px-5 py-4 flex items-center justify-between font-bold text-[#0F2A52] text-sm sm:text-base hover:text-[#1F4BA5] transition-colors">
                <h3 className="text-base">{faq.question}</h3>
                <ChevronDown className="w-5 h-5 text-[#1F4BA5] shrink-0 ml-3 transition-transform group-open:rotate-180" />
              </summary>
              <div className="px-5 pb-5 text-base text-stone-600 leading-relaxed border-t border-[#DCE6F2]/60 pt-3 font-montserrat">
                <p>{faq.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </section>

      </div>

      {/* LAST CHANCE TO ASK */}
      <section className="relative overflow-hidden bg-[#0A1E3D] text-white">
        <Image src="https://images.unsplash.com/photo-1592635196078-9fdc757f27f4?auto=format&fit=crop&w=1600&q=75" alt="" fill sizes="100vw" className="object-cover object-[50%_35%]" />
        <div className="absolute inset-0 bg-[#0A1E3D]/70" />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 py-16 sm:py-24 text-center">
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">When are you coming to India?</h2>
          <p className="mt-4 text-lg text-white/90">Tell us your dates and we will send a route and a free quote.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <button type="button" onClick={() => openInquiry()} className="h-12 px-7 rounded-full bg-[#CC4A0A] hover:bg-[#A93C06] font-bold text-base transition-colors">Get my free quote</button>
            <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer" className="h-12 px-7 rounded-full bg-white hover:bg-[#EAF2FB] text-[#0F2A52] font-bold text-base inline-flex items-center gap-2 transition-colors">
              <WhatsAppIcon className="w-5 h-5 text-[#128C4A]" /> Ask on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
