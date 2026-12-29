import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Clock, FileText, MapPin, UserCheck } from 'lucide-react';
import { CLIENT_MOMENTS } from '@/lib/data/clientPhotosData';
import { TRIPADVISOR_URL } from '@/lib/constants';

/** Photos showing our drivers with guests. Captions name a place only where it is recognisable. */
const PHOTOS: { id: string; caption: string; position?: string }[] = [
  { id: 'cm-15', caption: 'Meeting guests at the airport' },
  { id: 'cm-new-11', caption: 'Jama Masjid, Old Delhi' },
  { id: 'cm-11', caption: 'Amber Fort, Jaipur', position: '40% center' },
  { id: 'cm-22', caption: 'Ranakpur, Rajasthan' },
];

/** Only facts the owner has confirmed. No ratings or review counts here: link to Tripadvisor instead. */
const FACTS = [
  { icon: UserCheck, title: 'Background-checked drivers', text: 'They speak English and Hindi.' },
  { icon: MapPin, title: 'GPS-tracked vehicles', text: 'Our desk knows where you are on the road.' },
  { icon: FileText, title: 'A written quote first', text: 'You see every charge before you pay a deposit.' },
  { icon: Clock, title: 'Help by phone and WhatsApp', text: 'Before your trip and while you travel.' },
];

export const MeetYourDriver: React.FC = () => (
  <section aria-labelledby="meet-driver" className="pb-14 sm:pb-20 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mb-8">
        <h2 id="meet-driver" className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F2A52] font-montserrat">
          Travel with a driver you can trust
        </h2>
        <p className="text-sm sm:text-base text-[#57534E] mt-2 font-montserrat">
          These are our drivers with our guests, on real trips.
        </p>
      </div>

      <ul className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {PHOTOS.map(({ id, caption, position }) => {
          const photo = CLIENT_MOMENTS.find((m) => m.id === id);
          if (!photo) return null;
          return (
            <li key={id}>
              <figure>
                <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-[#EAF2FB]">
                  <Image
                    src={photo.image}
                    alt={photo.alt}
                    fill
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="object-cover"
                    style={position ? { objectPosition: position } : undefined}
                  />
                </div>
                <figcaption className="mt-2 text-xs sm:text-sm font-semibold text-stone-700 font-montserrat">{caption}</figcaption>
              </figure>
            </li>
          );
        })}
      </ul>

      <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-5">
        {FACTS.map(({ icon: Icon, title, text }) => (
          <li key={title} className="flex items-start gap-3 font-montserrat">
            <Icon className="w-5 h-5 text-[#1F4BA5] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h3 className="text-base font-bold text-[#0F2A52]">{title}</h3>
              <p className="text-sm text-[#57534E] mt-0.5">{text}</p>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm font-bold font-montserrat">
        <a href={TRIPADVISOR_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-[#1F4BA5] underline underline-offset-4">
          Read our Tripadvisor reviews
          <ArrowRight className="w-4 h-4 ml-1.5" aria-hidden="true" />
        </a>
        <Link href="/gallery" className="inline-flex items-center text-[#1F4BA5] underline underline-offset-4">
          See all guest photos
          <ArrowRight className="w-4 h-4 ml-1.5" aria-hidden="true" />
        </Link>
      </div>
    </div>
  </section>
);
