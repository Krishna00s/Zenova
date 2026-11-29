/**
 * Zenova Enterprises — Centralized Contact & Direct Action Configuration
 * 
 * Verified Channels:
 * - WhatsApp & Direct Phone: +91 96938 21174
 * - Primary Email: krishnaoncreation@gmail.com
 * - Physical Base: Ranchi, Jharkhand, India
 * - Instagram: @zenova_enterprises
 * - LinkedIn: /in/zenova-enterprises-997824428/
 */

export const CONTACT_CONFIG = {
  phone: {
    display: '+91 96938 21174',
    raw: '919693821174',
    international: '+91 96938 21174',
    telLink: 'tel:+919693821174',
  },
  whatsapp: {
    number: '919693821174',
    display: '+91 96938 21174',
    baseUrl: 'https://wa.me/919693821174',
    defaultMessage: "Hi Zenova! I'd like to talk about a project for my business.",
  },
  email: {
    primary: 'krishnaoncreation@gmail.com',
    mailtoLink: 'mailto:krishnaoncreation@gmail.com',
    gmailComposeUrl: 'https://mail.google.com/mail/?view=cm&fs=1&to=krishnaoncreation@gmail.com',
    responseCommitment: 'We respond within 1 business day',
  },
  location: {
    city: 'Ranchi',
    state: 'Jharkhand',
    country: 'India',
    display: 'Ranchi, Jharkhand, India',
    shortDisplay: 'Ranchi, India',
  },
  hours: {
    display: 'Mon – Fri, 10:00 AM – 7:00 PM IST',
  },
  social: {
    instagram: {
      label: 'Instagram',
      handle: '@zenova_enterprises',
      url: 'https://www.instagram.com/zenova_enterprises/',
    },
    linkedin: {
      label: 'LinkedIn',
      handle: 'Zenova Enterprises',
      url: 'https://www.linkedin.com/in/zenova-enterprises-997824428/',
    },
  },
} as const;

/**
 * Generates a WhatsApp direct messaging URL with an optional pre-filled message.
 */
export function getWhatsAppUrl(customMessage?: string): string {
  const message = customMessage || CONTACT_CONFIG.whatsapp.defaultMessage;
  return `${CONTACT_CONFIG.whatsapp.baseUrl}?text=${encodeURIComponent(message)}`;
}

/**
 * Generates an email mailto URL with subject and optional body.
 */
export function getMailtoUrl(subject?: string, body?: string): string {
  const params = new URLSearchParams();
  if (subject) params.set('subject', subject);
  if (body) params.set('body', body);
  const queryString = params.toString();
  return `${CONTACT_CONFIG.email.mailtoLink}${queryString ? `?${queryString}` : ''}`;
}

/**
 * Generates a direct webmail (Gmail) compose URL.
 */
export function getGmailComposeUrl(subject?: string, body?: string): string {
  let url = CONTACT_CONFIG.email.gmailComposeUrl;
  if (subject) url += `&su=${encodeURIComponent(subject)}`;
  if (body) url += `&body=${encodeURIComponent(body)}`;
  return url;
}
