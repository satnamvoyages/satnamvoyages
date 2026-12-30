'use client';

import React, { useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';
import { nextMonths, sendEnquiry } from '@/lib/sendEnquiry';
import { EnquiryResult } from './EnquiryResult';

const field =
  'w-full h-12 px-4 rounded-xl bg-white border border-[#C9D6E8] text-base text-stone-900 focus:outline-none focus:ring-2 focus:ring-[#1F4BA5] focus:border-[#1F4BA5]';
const label = 'block text-sm font-semibold text-[#0F2A52] mb-1.5';

/** Contact details already typed on this visit, so a guest never types them twice. */
const remembered = { name: '', phone: '', email: '' };

interface QuoteFormProps {
  /** Tour or trip the enquiry is about. */
  topic: string;
  /** Where the lead came from, for the email. */
  source: string;
  formName: string;
  /** Keeps field ids unique when two forms are on one page. */
  idPrefix: string;
  /** Narrow sidebar: WhatsApp and email go on separate lines. */
  narrow?: boolean;
  notesLabel?: string;
  notesPlaceholder?: string;
  firstFieldRef?: React.Ref<HTMLInputElement>;
}

/** The one short quote form: name, one way to reply, month, people and a note. */
export const QuoteForm: React.FC<QuoteFormProps> = ({ topic, source, formName, idPrefix, narrow = false, notesLabel = 'Anything else? (optional)', notesPlaceholder = 'Hotel level, vehicle, places to add', firstFieldRef }) => {
  const [form, setForm] = useState({ ...remembered, month: 'Not sure yet', people: '2', notes: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle');
  const [error, setError] = useState('');
  // Filled in the browser: pages are built ahead of time, so a server-made list would go out of date.
  const [months, setMonths] = useState<string[]>([]);
  useEffect(() => setMonths(nextMonths()), []);
  const id = (k: string) => `${idPrefix}-${k}`;
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    if (k in remembered) remembered[k as keyof typeof remembered] = e.target.value;
    setForm({ ...form, [k]: e.target.value });
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.phone.trim() && !form.email.trim()) {
      setError('Add a WhatsApp number or an email address so we can send your quote.');
      return;
    }
    setError('');
    setStatus('sending');
    const ok = await sendEnquiry(
      {
        name: form.name.trim(),
        phone: form.phone.trim(),
        email: form.email.trim(),
        travelDate: form.month,
        travelers: form.people,
        notes: form.notes.trim(),
        tourTitle: topic,
        source,
      },
      formName
    );
    setStatus(ok ? 'sent' : 'failed');
  };

  if (status === 'sent' || status === 'failed') {
    return (
      <EnquiryResult
        sent={status === 'sent'}
        name={form.name}
        message={`Hello Satnam Voyages, I'm ${form.name}. I'd like a quote for: ${topic}. Month: ${form.month}. People: ${form.people}.${form.notes ? ` ${form.notes}` : ''}`}
      />
    );
  }

  return (
    <form onSubmit={submit} className={narrow ? 'mt-4 space-y-3' : 'mt-5 space-y-4'}>
      <div>
        <label htmlFor={id('name')} className={label}>Your name</label>
        <input ref={firstFieldRef} id={id('name')} required autoComplete="name" value={form.name} onChange={set('name')} className={field} />
      </div>
      <div className={`grid grid-cols-1 gap-4 ${narrow ? '' : 'sm:grid-cols-2'}`}>
        <div>
          <label htmlFor={id('phone')} className={label}>WhatsApp, with country code</label>
          <input id={id('phone')} type="tel" autoComplete="tel" placeholder="+1 212 555 0123" value={form.phone} onChange={set('phone')} className={field} />
        </div>
        <div>
          <label htmlFor={id('email')} className={label}>Or email</label>
          <input id={id('email')} type="email" autoComplete="email" value={form.email} onChange={set('email')} className={field} />
        </div>
      </div>
      <div className={`grid gap-4 ${narrow ? 'grid-cols-[minmax(0,1fr)_100px]' : 'grid-cols-1 sm:grid-cols-2'}`}>
        <div>
          <label htmlFor={id('month')} className={label}>Month</label>
          <select id={id('month')} value={form.month} onChange={set('month')} className={field}>
            <option>Not sure yet</option>
            {months.map((m) => <option key={m}>{m}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor={id('people')} className={label}>People</label>
          <select id={id('people')} value={form.people} onChange={set('people')} className={field}>
            {['1', '2', '3', '4', '5 to 6', '7 to 10', 'More than 10'].map((n) => <option key={n}>{n}</option>)}
          </select>
        </div>
      </div>
      <div>
        <label htmlFor={id('notes')} className={label}>{notesLabel}</label>
        <textarea id={id('notes')} rows={2} value={form.notes} onChange={set('notes')} placeholder={notesPlaceholder} className={`${field} h-auto py-3 resize-none`} />
      </div>
      {error && <p role="alert" className="text-sm font-semibold text-red-700">{error}</p>}
      <button type="submit" id={id('submit')} disabled={status === 'sending'} className="w-full h-12 rounded-full bg-[#CC4A0A] hover:bg-[#A93C06] disabled:opacity-60 text-white font-bold text-base inline-flex items-center justify-center gap-2 transition-colors">
        {status === 'sending' && <Loader2 className="w-4 h-4 animate-spin" />}
        Get my free quote
      </button>
      <p className="text-center text-xs text-stone-600">We use your details only to reply about your trip.</p>
    </form>
  );
};
