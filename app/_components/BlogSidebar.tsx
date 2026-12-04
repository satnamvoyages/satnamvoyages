import Image from 'next/image';
import Link from 'next/link';
import { Camera } from 'lucide-react';
import { SimpleEnquiryForm } from '@/components/SimpleEnquiryForm';
import { CLIENT_MOMENTS, type ClientMoment } from '@/lib/data/clientPhotosData';

/** One endless row of guest photos. Each photo appears twice so the loop has no gap. */
function PhotoRow({ photos, reverse = false }: { photos: ClientMoment[]; reverse?: boolean }) {
  return (
    <div className="marquee overflow-hidden">
      <ul
        className={`marquee-track gap-3 ${reverse ? 'reverse' : ''}`}
        style={{ ['--marquee-duration' as string]: `${photos.length * 4}s` }}
      >
        {[...photos, ...photos].map((p, i) => (
          // The second copy is only there for the loop, so screen readers skip it.
          <li key={`${p.id}-${i}`} aria-hidden={i >= photos.length || undefined} className="shrink-0">
            <Link
              href="/gallery"
              tabIndex={i >= photos.length ? -1 : undefined}
              className="relative block h-36 w-28 overflow-hidden rounded-xl border border-[#E8DFD3] bg-stone-200"
            >
              <Image
                src={p.image}
                alt={i >= photos.length ? '' : p.alt}
                fill
                sizes="112px"
                className="object-cover transition-transform duration-500 hover:scale-110"
              />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Right-hand column on blog pages: a short enquiry form, then guest photos scrolling past (each opens the gallery). */
export function BlogSidebar({ topic = 'India travel blog', showForm = true }: { topic?: string; showForm?: boolean }) {
  // Newest photos first, split across two rows that move in opposite directions.
  const photos = [...CLIENT_MOMENTS].reverse();
  const half = Math.ceil(photos.length / 2);

  return (
    <aside className="space-y-6">
      {showForm && <SimpleEnquiryForm topic={topic} source={`Blog enquiry form (${topic})`} formName="blog_enquiry_form" />}

      <section aria-labelledby="sidebar-guest-photos" className="rounded-2xl border border-[#E8DFD3] bg-white p-5 shadow-sm">
        <span className="block text-[10px] font-bold uppercase tracking-wider text-[#EA580C]">Moments from the road</span>
        <h2
          id="sidebar-guest-photos"
          className="mt-1 flex items-center gap-2 font-headline text-base font-extrabold uppercase text-[#1C1917]"
        >
          <Camera className="h-4 w-4 text-[#EA580C]" />
          Our guests in India
        </h2>
        <div className="-mx-5 mt-4 space-y-3">
          <PhotoRow photos={photos.slice(0, half)} />
          <PhotoRow photos={photos.slice(half)} reverse />
        </div>
        <Link href="/gallery" className="mt-4 inline-block text-xs font-bold uppercase tracking-wider text-[#C2410C] hover:underline">
          See all guest photos &rarr;
        </Link>
      </section>
    </aside>
  );
}
