'use client';

import React, { useState } from 'react';
import { CheckCircle2, Loader2, Send } from 'lucide-react';
import { trackLead } from '@/lib/analytics';
import { PHONE_WHATSAPP } from '@/lib/constants';

const field =
  'w-full px-3.5 py-2.5 rounded-xl bg-[#F5F9FD] border border-[#DCE6F2] text-[#0F2A52] text-sm focus:outline-none focus:ring-2 focus:ring-[#1F4BA5] focus:bg-white transition-all';
const lbl = 'block text-xs font-bold text-stone-700 mb-1';

/** Short enquiry form: name, a phone/WhatsApp number or an email, and a message. */
export const SimpleEnquiryForm: React.FC<{
  heading?: string;
  /** What the enquiry is about, shown in the email (e.g. the blog post or offer). */
  topic: string;
  /** Where the lead came from, for the email and analytics. */
  source: string;
  formName?: string;
  phoneExample?: string;
  /** 'agency' asks for a company name and uses trade wording (net rate instead of quote). */
  variant?: 'guest' | 'agency';
  /** Shorter layout for the homepage hero: phone and email side by side. */
  compact?: boolean;
}> = ({ heading = 'Plan your India trip', topic, source, formName = 'simple_enquiry_form', phoneExample = '+44 7700 900123', variant = 'guest', compact = false }) => {
  const isAgency = variant === 'agency';
  const [form, setForm] = useState({ name: '', company: '', phone: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'done'>('idle');
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [k]: e.target.value });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    if (!form.phone.trim() && !form.email.trim()) {
      setError('Please add a phone / WhatsApp number or an email address so we can reply.');
      return;
    }
    setError('');
    setStatus('sending');
    try {
      const res = await fetch('/api/send-inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          phone: form.phone.trim(),
          email: form.email.trim(),
          notes: form.message.trim(),
          tourTitle: topic,
          source,
          ...(isAgency
            ? { travelers: 'As in your message', serviceDetails: [{ label: 'Travel agency', value: form.company.trim() }] }
            : {}),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.emailSent) {
        setSent(true);
        trackLead(formName, topic);
      }
    } catch (err) {
      console.error('Error sending enquiry:', err);
    }
    setStatus('done');
  };

  if (status === 'done') {
    const intro = isAgency
      ? `Hello, I'm ${form.name} from ${form.company}. I'd like a net rate for a North India trip.`
      : `Hello, I'm ${form.name}. I'd like help planning my India trip (${topic}).`;
    const wa = encodeURIComponent(`${intro}${form.message ? `\n\n${form.message}` : ''}`);
    return (
      <div className="bg-white rounded-2xl border border-[#DCE6F2] p-6 text-center space-y-3 font-montserrat">
        {sent && <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />}
        <h3 className="font-headline text-lg font-extrabold text-[#0F2A52]">
          {sent ? `Thank you, ${form.name}!` : 'One more step'}
        </h3>
        <p className="text-sm text-stone-600" role="status">
          {sent
            ? `We'll reply soon with ${isAgency ? 'a net rate' : 'ideas and a free quote'}. If you gave an email, check your spam folder for our reply. For a faster answer, message us on WhatsApp.`
            : "Your message could not be sent from the website. Please send it to us on WhatsApp so we don't miss it."}
        </p>
        <a
          href={`https://wa.me/${PHONE_WHATSAPP}?text=${wa}`}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full py-3 rounded-full bg-[#0F7F43] hover:bg-[#0E7440] text-white font-bold text-sm"
        >
          Chat on WhatsApp
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="bg-white rounded-2xl border border-[#DCE6F2] p-5 space-y-4 font-montserrat">
      <div>
        <h3 className="font-headline text-lg font-extrabold text-[#0F2A52]">{heading}</h3>
        <p className="text-xs text-stone-600 mt-1">
          {isAgency
            ? "Send us an itinerary and we'll reply with a net rate. No obligation."
            : "Tell us a little and we'll send a free, no-obligation quote."}
        </p>
      </div>
      <div>
        <label htmlFor="se-name" className={lbl}>
          Name <span className="text-[#1F4BA5]">*</span>
        </label>
        <input id="se-name" required autoComplete="name" value={form.name} onChange={set('name')} className={field} />
      </div>
      {isAgency && (
        <div>
          <label htmlFor="se-company" className={lbl}>
            Travel agency <span className="text-[#1F4BA5]">*</span>
          </label>
          <input id="se-company" required autoComplete="organization" value={form.company} onChange={set('company')} className={field} />
        </div>
      )}
      <div className={compact ? 'grid grid-cols-1 sm:grid-cols-2 gap-4' : 'space-y-4'}>
      <div>
        <label htmlFor="se-phone" className={lbl}>
          Phone / WhatsApp {!compact && <span className="font-normal text-stone-600">(or email below)</span>}
        </label>
        <input
          id="se-phone"
          type="tel"
          autoComplete="tel"
          placeholder={compact ? phoneExample : `With country code, e.g. ${phoneExample}`}
          value={form.phone}
          onChange={set('phone')}
          className={field}
        />
      </div>
      <div>
        <label htmlFor="se-email" className={lbl}>
          {compact ? 'Or email' : 'Email'}
        </label>
        <input id="se-email" type="email" autoComplete="email" value={form.email} onChange={set('email')} className={field} />
      </div>
      </div>
      <div>
        <label htmlFor="se-msg" className={lbl}>
          {isAgency ? 'Itinerary to quote' : 'Your trip'}
        </label>
        <textarea
          id="se-msg"
          rows={compact ? 2 : 3}
          placeholder={isAgency ? 'Route, dates or season, group size, hotels needed or not' : "Dates, number of travellers, places you'd like to see"}
          value={form.message}
          onChange={set('message')}
          className={`${field} resize-none`}
        />
      </div>
      {error && <p className="text-sm text-rose-600" role="alert">{error}</p>}
      <button
        type="submit"
        disabled={status === 'sending'}
        className="w-full py-3 rounded-full bg-[#CC4A0A] hover:bg-[#A93C06] disabled:opacity-60 text-white font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors"
      >
        {status === 'sending' ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
        {isAgency ? 'Request a Net Rate' : 'Get a Free Quote'}
      </button>
    </form>
  );
};
