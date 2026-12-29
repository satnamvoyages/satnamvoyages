import { trackLead } from './analytics';

export interface EnquiryPayload {
  name: string;
  phone?: string;
  email?: string;
  notes?: string;
  tourTitle: string;
  travelDate?: string;
  travelers?: string;
  source: string;
}

/** Sends an enquiry email. True only when the email really went out, so forms can offer WhatsApp when it didn't. */
export async function sendEnquiry(payload: EnquiryPayload, formName: string): Promise<boolean> {
  try {
    const res = await fetch('/api/send-inquiry', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok && data.emailSent) {
      trackLead(formName, payload.tourTitle);
      return true;
    }
  } catch (err) {
    console.error('Error sending enquiry:', err);
  }
  return false;
}

/** The next twelve months as "January 2027". Call it in the browser only, so the server's date never shows. */
export function nextMonths(count = 12): string[] {
  const now = new Date();
  return Array.from({ length: count }, (_, i) =>
    new Date(now.getFullYear(), now.getMonth() + i, 1).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })
  );
}
