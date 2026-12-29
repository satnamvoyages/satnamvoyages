import type { Metadata } from 'next';
import Link from 'next/link';
import { InfoPage, JsonLd, breadcrumbJsonLd } from '../_components/InfoPage';
import { GuestPhotos } from '../_components/GuestPhotos';
import { SimpleEnquiryForm } from '@/components/SimpleEnquiryForm';
import { pickClientPhotos } from '@/lib/data/clientPhotosData';
import {
  SITE_URL,
  SITE_NAME,
  OFFICES,
  OG_IMAGE,
  CONTACT_EMAIL,
  PHONE_DISPLAY,
  PHONE_WHATSAPP,
  TRIPADVISOR_URL,
} from '@/lib/constants';

const PATH = '/travel-agents';
const TITLE = 'North India Ground Partner for Travel Agencies';
const DESCRIPTION =
  'Private cars, English-speaking drivers and tour planning in North India for travel agencies in the UK, USA and Australia. Your guests stay yours. Ask for a net rate.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${SITE_URL}${PATH}`, images: [OG_IMAGE] },
};

export default function TravelAgentsPage() {
  return (
    <>
      <JsonLd
        data={{
          '@graph': [
            {
              '@type': 'WebPage',
              '@id': `${SITE_URL}${PATH}#page`,
              url: `${SITE_URL}${PATH}`,
              name: TITLE,
              description: DESCRIPTION,
              inLanguage: 'en',
              about: { '@id': `${SITE_URL}/#agency` },
            },
            breadcrumbJsonLd('For travel agencies', PATH),
          ],
        }}
      />
      <InfoPage
        eyebrow="For travel agencies"
        title="Your ground partner in North India"
        intro={`You sell the trip and look after your client. We provide the car, the driver and the day-to-day help on the road, from our offices in ${OFFICES}.`}
      >
        <div className="grid md:grid-cols-2 gap-8 items-start">
          <div className="space-y-8">
            <section>
              <h2>Your guests stay your clients</h2>
              <ul>
                <li>We agree rates with you and don&apos;t discuss them with your guests.</li>
                <li>We don&apos;t contact your guests to sell them other trips.</li>
                <li>Any change that affects the cost comes to you first.</li>
              </ul>
            </section>

            <section>
              <h2>What we can arrange</h2>
              <ul>
                <li>A private air-conditioned vehicle and driver for the whole route</li>
                <li>Delhi airport pickups and drops</li>
                <li>Hotels and local guides, if you want us to book them</li>
                <li>Day-by-day route planning with realistic driving times</li>
              </ul>
            </section>
          </div>

          <div id="net-rate">
            <SimpleEnquiryForm
              variant="agency"
              heading="Ask for a net rate"
              topic="Net rate request"
              source="Travel agencies page (/travel-agents)"
              formName="agency_form"
            />
          </div>
        </div>

        <section>
          <h2>Vehicles and drivers</h2>
          <ul>
            <li>Sedans for one or two guests, and the Toyota Innova Crysta for families</li>
            <li>Tempo Travellers for small groups, and larger coaches when you need them</li>
            <li>Background-checked drivers who speak English and Hindi</li>
            <li>GPS-tracked vehicles, so our desk knows where your guests are on the road</li>
          </ul>
        </section>

        <section>
          <h2>Where we work</h2>
          <p>
            Delhi, Agra and Jaipur, the rest of Rajasthan, Himachal Pradesh, Uttarakhand, and Gwalior, Orchha and
            Khajuraho. Our <Link href="/tours">tour pages</Link> show typical routes. We can quote for those or for your
            own itinerary.
          </p>
        </section>

        <GuestPhotos
          photos={pickClientPhotos(['van', 'fleet', 'airport'], 'travel-agents', 3, 1)}
          heading="Our vehicles and guests"
          intro="Real photos from our trips."
        />

        <section>
          <h2>How to start</h2>
          <ul>
            <li>Send us one of your current North India itineraries.</li>
            <li>We reply with a net rate that lists what is and isn&apos;t included.</li>
            <li>Try us with one booking before you commit to more.</li>
          </ul>
        </section>

        <section>
          <h2>Before you book with us</h2>
          <p>
            We can send our business registration, GST details and vehicle papers when you ask. Payment and cancellation
            terms are agreed in writing before the first trip. You can also{' '}
            <a href={TRIPADVISOR_URL} target="_blank" rel="noopener noreferrer">
              read our guest reviews on Tripadvisor
            </a>
            .
          </p>
          <p className="mt-3">
            Prefer to write directly? Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> or message{' '}
            <a
              href={`https://wa.me/${PHONE_WHATSAPP}?text=${encodeURIComponent(`Hello ${SITE_NAME}, I work for a travel agency and would like a net rate.`)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              {PHONE_DISPLAY} on WhatsApp
            </a>
            .
          </p>
        </section>
      </InfoPage>
    </>
  );
}
