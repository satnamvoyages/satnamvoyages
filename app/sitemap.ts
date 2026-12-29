import type { MetadataRoute } from 'next';
import { ALL_TOURS } from '@/lib/data/toursData';
import { DESTINATIONS } from '@/lib/data/destinationsData';
import { POPULAR_CAB_ROUTES } from '@/lib/data/cabsData';
import { BLOG_POSTS } from '@/lib/data/blogData';
import { COUNTRY_OFFERS } from '@/lib/data/offersData';
import { SEASONAL_OFFERS } from '@/lib/data/seasonalOffersData';
import { SITE_URL, CONTENT_UPDATED as CONTENT_UPDATED_ISO } from '@/lib/constants';

// Real "last content change" date. Do NOT use `new Date()` here: that stamps
// every URL with the build time on each deploy, which tells search engines
// nothing. When you materially edit a page's content, bump this date (or give
// that page its own date below).
const CONTENT_UPDATED = new Date(CONTENT_UPDATED_ISO);

export default function sitemap(): MetadataRoute.Sitemap {
  // Pages edited after the last site-wide content update.
  const updated: Record<string, string> = {
    '/': '2026-12-29',
    '/travel-agents': '2026-12-29',
    '/offers/india-tour-package-from-usa': '2026-12-29',
  };
  const page = (path: string): MetadataRoute.Sitemap[number] => ({
    url: `${SITE_URL}${path}`,
    lastModified: updated[path] ? new Date(updated[path]) : CONTENT_UPDATED,
  });

  const staticPaths = [
    '/',
    '/tours',
    '/offers',
    '/blog',
    '/cabs',
    '/gallery',
    '/about',
    '/contact',
    '/privacy-policy',
    '/terms',
    '/cancellation-policy',
  ];

  return [
    ...staticPaths.map(page),
    page('/travel-agents'),
    ...ALL_TOURS.map((tour) => page(`/tours/${tour.slug}`)),
    ...Object.values(DESTINATIONS).map((dest) => page(`/destinations/${dest.slug}`)),
    ...POPULAR_CAB_ROUTES.map((route) => page(`/cabs/${route.slug}`)),
    page('/offers/golden-triangle-4-nights-5-days'),
    ...SEASONAL_OFFERS.map((offer) => page(`/offers/${offer.slug}`)),
    ...COUNTRY_OFFERS.map((offer) => page(`/offers/${offer.slug}`)),
    ...BLOG_POSTS.map((post) => ({ url: `${SITE_URL}/blog/${post.slug}`, lastModified: new Date(post.dateModified) })),
  ];
}
