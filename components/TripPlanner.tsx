'use client';

import React, { useEffect, useId, useRef, useState } from 'react';
import Image from 'next/image';
import { ArrowLeft, Loader2, Minus, Plus } from 'lucide-react';
import { nextMonths, sendEnquiry } from '@/lib/sendEnquiry';
import { EnquiryResult } from './EnquiryResult';

const photo = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=400&q=75`;

const PLACES = [
  { name: 'Golden Triangle', detail: 'Delhi, Agra, Jaipur', image: photo('1564507592333-c60657eea523') },
  { name: 'Rajasthan', detail: 'Forts, lakes, desert', image: photo('1615836245337-f5b9b2303f10') },
  { name: 'Taj Mahal day trip', detail: 'From Delhi and back', image: photo('1548013146-72479768bada') },
  { name: 'Himalayan hills', detail: 'Shimla, Manali, Rishikesh', image: photo('1662944113366-123561a844e1') },
  { name: 'Help me choose', detail: 'We suggest a route', image: photo('1599661046827-dacff0c0f09a') },
];
const LENGTHS = ['1 to 3 days', '4 to 6 days', '7 to 10 days', 'More than 10 days', 'Not sure yet'];
const QUESTIONS = ['Where would you like to go?', 'When, and how many of you?', 'Where should we send your quote?'];

const field =
  'w-full h-12 px-4 rounded-xl bg-white border border-[#C9D6E8] text-base text-stone-900 focus:outline-none focus:ring-2 focus:ring-[#1F4BA5] focus:border-[#1F4BA5]';
const label = 'block text-sm font-semibold text-[#0F2A52] mb-1.5';

/** Three quick questions instead of one long form. The guest only types on the last step. */
export const TripPlanner: React.FC = () => {
  const uid = useId();
  const [step, setStep] = useState(0);
  const [place, setPlace] = useState('');
  const [month, setMonth] = useState('Not sure yet');
  const [length, setLength] = useState('');
  const [people, setPeople] = useState(2);
  const [contact, setContact] = useState({ name: '', phone: '', email: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle');
  const [error, setError] = useState('');
  const headingRef = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  // Move keyboard and screen-reader focus to the new question, but not on first load.
  useEffect(() => {
    if (moved.current) headingRef.current?.focus({ preventScroll: true });
  }, [step]);
  const go = (n: number) => {
    moved.current = true;
    setError('');
    setStep(n);
  };

  const peopleText = `${people}${people === 12 ? ' or more' : ''} ${people === 1 ? 'person' : 'people'}`;
  const summary = [place, month === 'Not sure yet' ? 'dates flexible' : month, length && length !== 'Not sure yet' ? length : '', peopleText]
    .filter(Boolean)
    .join(', ');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!contact.phone.trim() && !contact.email.trim()) {
      setError('Add a WhatsApp number or an email address so we can send your quote.');
      return;
    }
    setError('');
    setStatus('sending');
    const ok = await sendEnquiry(
      {
        name: contact.name.trim(),
        phone: contact.phone.trim(),
        email: contact.email.trim(),
        tourTitle: place,
        travelDate: month,
        travelers: peopleText,
        notes: `Trip length: ${length || 'Not sure yet'}`,
        source: 'Homepage trip planner (/)',
      },
      'home_trip_planner'
    );
    setStatus(ok ? 'sent' : 'failed');
  };

  return (
    <section
      id="plan"
      aria-label="Plan your trip"
      className="scroll-mt-32 bg-white rounded-3xl shadow-[0_24px_60px_-20px_rgba(15,42,82,0.35)] p-4 sm:p-6 font-montserrat"
    >
      {status === 'sent' || status === 'failed' ? (
        <EnquiryResult
          sent={status === 'sent'}
          name={contact.name}
          message={`Hello Satnam Voyages, I'm ${contact.name}. I'd like a quote for: ${summary}.`}
        />
      ) : (
        <>
          <div className="flex items-center justify-between gap-4">
            <h2 ref={headingRef} tabIndex={-1} className="text-lg sm:text-xl font-extrabold text-[#0F2A52] focus:outline-none">
              {QUESTIONS[step]}
            </h2>
            <p className="shrink-0 text-sm font-semibold text-stone-600">Step {step + 1} of 3</p>
          </div>
          <div className="mt-3 h-1.5 rounded-full bg-[#E4EDF7] overflow-hidden" aria-hidden="true">
            <div className="h-full rounded-full bg-[#EA580C] transition-[width] duration-500 ease-out" style={{ width: `${((step + 1) / 3) * 100}%` }} />
          </div>

          {step === 0 && (
            <ul className="mt-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              {PLACES.map((p, i) => (
                <li key={p.name} className={i === 4 ? 'col-span-2 sm:col-span-1' : ''}>
                  <button
                    type="button"
                    onClick={() => {
                      setPlace(p.name);
                      go(1);
                    }}
                    className={`group relative block w-full h-24 sm:h-28 overflow-hidden rounded-2xl text-left focus:outline-none focus-visible:ring-4 focus-visible:ring-[#1F4BA5] ${place === p.name ? 'ring-4 ring-[#EA580C]' : ''}`}
                  >
                    <Image src={p.image} alt="" fill sizes="(min-width: 1024px) 230px, 50vw" className="object-cover transition-transform duration-500 group-hover:scale-110" />
                    <span className="absolute inset-0 bg-gradient-to-t from-[#0A1E3D]/90 via-[#0A1E3D]/35 to-transparent" />
                    <span className="absolute inset-x-3 bottom-2.5 text-white">
                      <span className="block text-sm sm:text-base font-bold leading-tight">{p.name}</span>
                      <span className="block text-xs text-white/90 mt-0.5">{p.detail}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}

          {step === 1 && (
            <div className="enter-step mt-4">
              <div className="grid grid-cols-1 md:grid-cols-[220px_minmax(0,1fr)_170px] gap-5">
                <div>
                  <label htmlFor={`${uid}-month`} className={label}>Month</label>
                  <select id={`${uid}-month`} value={month} onChange={(e) => setMonth(e.target.value)} className={field}>
                    <option>Not sure yet</option>
                    {nextMonths().map((m) => <option key={m}>{m}</option>)}
                  </select>
                </div>
                <fieldset>
                  <legend className={label}>How long?</legend>
                  <div className="flex flex-wrap gap-2">
                    {LENGTHS.map((l) => (
                      <button
                        key={l}
                        type="button"
                        aria-pressed={length === l}
                        onClick={() => setLength(l)}
                        className={`h-12 px-4 rounded-xl border text-sm font-semibold transition-colors ${length === l ? 'bg-[#0F2A52] border-[#0F2A52] text-white' : 'bg-white border-[#C9D6E8] text-[#0F2A52] hover:border-[#0F2A52]'}`}
                      >
                        {l}
                      </button>
                    ))}
                  </div>
                </fieldset>
                <div>
                  <span id={`${uid}-people`} className={label}>People</span>
                  <div role="group" aria-labelledby={`${uid}-people`} className="flex items-center justify-between h-12 rounded-xl border border-[#C9D6E8] px-1.5">
                    <button type="button" aria-label="One person fewer" disabled={people <= 1} onClick={() => setPeople(people - 1)} className="w-10 h-10 grid place-items-center rounded-lg text-[#0F2A52] hover:bg-[#EAF2FB] disabled:opacity-30">
                      <Minus className="w-4 h-4" />
                    </button>
                    <span aria-live="polite" className="font-bold text-[#0F2A52]">{people === 12 ? '12+' : people}</span>
                    <button type="button" aria-label="One person more" disabled={people >= 12} onClick={() => setPeople(people + 1)} className="w-10 h-10 grid place-items-center rounded-lg text-[#0F2A52] hover:bg-[#EAF2FB] disabled:opacity-30">
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
              <div className="mt-5 flex items-center justify-between">
                <Back onClick={() => go(0)} />
                <button type="button" onClick={() => go(2)} className="h-12 px-8 rounded-full bg-[#CC4A0A] hover:bg-[#A93C06] text-white font-bold text-base transition-colors">
                  Next
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <form onSubmit={submit} className="enter-step mt-4">
              <p className="text-sm text-stone-600 mb-4">
                Your trip: <strong className="text-[#0F2A52]">{summary}</strong>
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label htmlFor={`${uid}-name`} className={label}>Your name</label>
                  <input id={`${uid}-name`} required autoComplete="name" value={contact.name} onChange={(e) => setContact({ ...contact, name: e.target.value })} className={field} />
                </div>
                <div>
                  <label htmlFor={`${uid}-phone`} className={label}>WhatsApp, with country code</label>
                  <input id={`${uid}-phone`} type="tel" autoComplete="tel" placeholder="+1 212 555 0123" value={contact.phone} onChange={(e) => setContact({ ...contact, phone: e.target.value })} className={field} />
                </div>
                <div>
                  <label htmlFor={`${uid}-email`} className={label}>Or email</label>
                  <input id={`${uid}-email`} type="email" autoComplete="email" value={contact.email} onChange={(e) => setContact({ ...contact, email: e.target.value })} className={field} />
                </div>
              </div>
              {error && <p role="alert" className="mt-3 text-sm font-semibold text-red-700">{error}</p>}
              <div className="mt-5 flex items-center justify-between gap-3">
                <Back onClick={() => go(1)} />
                <button type="submit" disabled={status === 'sending'} className="h-12 px-6 sm:px-8 rounded-full bg-[#CC4A0A] hover:bg-[#A93C06] disabled:opacity-60 text-white font-bold text-base inline-flex items-center gap-2 transition-colors">
                  {status === 'sending' && <Loader2 className="w-4 h-4 animate-spin" />}
                  Get my free quote
                </button>
              </div>
            </form>
          )}
        </>
      )}
    </section>
  );
};

const Back: React.FC<{ onClick: () => void }> = ({ onClick }) => (
  <button type="button" onClick={onClick} className="h-12 inline-flex items-center gap-2 pr-3 text-sm font-bold text-[#1F4BA5] hover:text-[#0F2A52]">
    <ArrowLeft className="w-4 h-4" aria-hidden="true" /> Back
  </button>
);
