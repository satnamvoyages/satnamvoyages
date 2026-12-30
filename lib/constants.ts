// Canonical host. The apex (satnamvoyages.com) 308-redirects to www, so every
// canonical, sitemap URL, og:url and JSON-LD @id must use the www host.
export const SITE_URL = 'https://www.satnamvoyages.com';
export const SITE_NAME = 'Satnam Voyages';

/** Absolute URL for an image path, for schema and Open Graph (local photos are stored as /client/...). */
export function absoluteUrl(src: string): string {
  return src.startsWith('http') ? src : `${SITE_URL}${src}`;
}

/** Last real content update. Used by the sitemap and the visible "updated" lines; bump it when page content changes. */
export const CONTENT_UPDATED = '2026-12-30';
export const PHONE_DISPLAY = '+91 97184 50905';
export const PHONE_TEL = '+919718450905';
export const PHONE_WHATSAPP = '919718450905';
export const CONTACT_EMAIL = 'satnamvoyages@gmail.com';
export const ADDRESS = {
  street: 'House No. 45A, Street No. 7, Shakti Vihar, Mithapur, Badarpur',
  locality: 'New Delhi',
  region: 'Delhi',
  postalCode: '110044',
  country: 'IN',
};

/** Reads after "We have" or "with". TODO (owner): change to "offices in Delhi and Agra" once the Agra office opens. */
export const OFFICE_LINE = 'an office in Delhi and one opening soon in Agra';

export const MAP_URL =
  'https://www.google.com/maps/search/?api=1&query=Street+No.+7,+Shakti+Vihar,+Mithapur,+Badarpur,+New+Delhi+110044';

// Official off-site profiles. Add Google Business Profile, Facebook,
// Justdial etc. here as they are created/claimed.
export const TRIPADVISOR_URL =
  'https://www.tripadvisor.com/Attraction_Review-g304551-d34662373-Reviews-Satnam_Voyages-New_Delhi_National_Capital_Territory_of_Delhi.html';

export const SOCIAL_PROFILES: string[] = ['https://www.instagram.com/satnamvoyages/', TRIPADVISOR_URL];

export const INSTAGRAM_URL = 'https://www.instagram.com/satnamvoyages/';

// Default social share image. Pages that define their own `openGraph` must include it,
// because Next.js replaces (not merges) the layout's openGraph object.
export const OG_IMAGE = {
  url: '/og-image.jpg',
  width: 1200,
  height: 630,
  alt: 'Satnam Voyages chauffeur with travellers beside a Tempo Traveller',
};
