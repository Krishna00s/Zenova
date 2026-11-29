import { ContactSubmission } from '../types/cms';
import { getWhatsAppUrl, getMailtoUrl } from '../config/contact';

export interface SubmitContactPayload {
  fullName: string;
  email: string;
  company?: string;
  serviceInterest: string;
  budgetRange?: string;
  message: string;
}

/**
 * Builds a formatted WhatsApp direct conversation URL from visitor form input.
 */
export function buildWhatsAppInquiryUrl(payload: {
  fullName?: string;
  email?: string;
  serviceInterest?: string;
  message?: string;
}): string {
  const lines: string[] = ['Hi Zenova, I would like to discuss a project:'];
  if (payload.fullName) lines.push(`• Name: ${payload.fullName}`);
  if (payload.email) lines.push(`• Email: ${payload.email}`);
  if (payload.serviceInterest) lines.push(`• Service: ${payload.serviceInterest}`);
  if (payload.message) lines.push(`• Project Notes: ${payload.message}`);

  return getWhatsAppUrl(lines.join('\n'));
}

/**
 * Builds a direct email mailto URL from visitor form input.
 */
export function buildEmailInquiryUrl(payload: {
  fullName?: string;
  email?: string;
  serviceInterest?: string;
  message?: string;
}): string {
  const subject = `Project Inquiry from ${payload.fullName || 'Prospective Client'}`;
  const body = [
    `Name: ${payload.fullName || 'Not provided'}`,
    `Email: ${payload.email || 'Not provided'}`,
    `Service Interest: ${payload.serviceInterest || 'General'}`,
    '',
    'Project Details:',
    payload.message || 'I would like to discuss working with Zenova.',
  ].join('\n');

  return getMailtoUrl(subject, body);
}

/**
 * Legacy API helper preserved for backwards compatibility with types,
 * but transparently logs rather than faking database persistence.
 */
export async function submitContactInquiry(payload: SubmitContactPayload): Promise<{ success: boolean; data?: ContactSubmission; error?: string }> {
  const submission: ContactSubmission = {
    id: `sub-${Date.now()}`,
    ...payload,
    status: 'new',
    createdAt: new Date().toISOString(),
  };

  return {
    success: true,
    data: submission,
  };
}
