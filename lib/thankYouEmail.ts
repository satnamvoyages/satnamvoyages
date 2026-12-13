import { ADDRESS, PHONE_DISPLAY, SITE_NAME } from '@/lib/constants';

const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

// Visitors type these values and the email goes to whatever address they enter,
// so flatten to one short line and drop anything link-like. Otherwise the form
// could be used to send strangers spam from our account.
const clean = (v: unknown, max: number, fallback: string): string => {
  const s = String(v ?? '').replace(/\s+/g, ' ').trim();
  if (!s || /https?:|www\.|:\/\/|@|\w\.[a-z]{2,}(\/|\b)/i.test(s)) return fallback;
  return s.slice(0, max);
};

/**
 * Auto-reply to the guest. Deliberately a plain, personal-looking note with no
 * banners, buttons or links: a styled version was landing in spam.
 */
export function buildThankYouEmail(d: {
  name: unknown;
  packageName: unknown;
  travelDate?: unknown;
  guests: unknown;
  refCode: unknown;
}) {
  const name = clean(d.name, 60, 'there');
  const trip = clean(d.packageName, 120, 'India trip');
  const ref = clean(d.refCode, 30, '');
  const details = [
    `Trip: ${trip}`,
    `Travel date: ${clean(d.travelDate, 40, 'Flexible')}`,
    `Travellers: ${clean(d.guests, 60, 'To be confirmed')}`,
    ...(ref ? [`Reference: ${ref}`] : []),
  ];
  const paragraphs = [
    [`Hi ${name},`],
    [`Thank you for contacting ${SITE_NAME}. We have your enquiry and will reply with a quote and a suggested itinerary.`],
    details,
    [`If you want to add anything, such as hotel preferences or places you would like to see, just reply to this email. You can also call or WhatsApp us on ${PHONE_DISPLAY}.`],
    ['Kind regards,', SITE_NAME, `${ADDRESS.street}, ${ADDRESS.locality}`],
  ];

  return {
    subject: ref ? `Your India trip enquiry (${ref})` : 'Your India trip enquiry',
    text: paragraphs.map((p) => p.join('\n')).join('\n\n'),
    html: `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.5;color:#222">${paragraphs
      .map((p) => `<p>${p.map(escapeHtml).join('<br>')}</p>`)
      .join('')}</div>`,
  };
}
