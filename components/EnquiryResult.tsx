import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { PHONE_WHATSAPP } from '@/lib/constants';
import { WhatsAppIcon } from './WhatsAppIcon';

/** What the guest sees after pressing send. If the email failed, WhatsApp becomes the way to reach us. */
export const EnquiryResult: React.FC<{ sent: boolean; name: string; message: string }> = ({ sent, name, message }) => (
  <div role="status" className="enter-step py-4 text-center font-montserrat">
    {sent && <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto mb-3" aria-hidden="true" />}
    <p className="text-xl font-extrabold text-[#0F2A52]">{sent ? `Thank you, ${name}` : 'One more step'}</p>
    <p className="mt-2 text-sm text-stone-600 max-w-md mx-auto">
      {sent
        ? "We have your trip details and will reply with a route and a free quote. If you gave an email, check your spam folder too."
        : 'Your details could not be sent from the website. Send them on WhatsApp instead. The message is ready for you.'}
    </p>
    <a
      href={`https://wa.me/${PHONE_WHATSAPP}?text=${encodeURIComponent(message)}`}
      target="_blank"
      rel="noopener noreferrer"
      className="mt-5 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#128C4A] hover:bg-[#0E7440] text-white font-bold text-sm transition-colors"
    >
      <WhatsAppIcon className="w-5 h-5" />
      {sent ? 'Chat with us on WhatsApp' : 'Send on WhatsApp'}
    </a>
  </div>
);
