import type {
  ContactStatus,
  InitiativeStatus,
  SubmissionCategory,
  SubmissionStatus,
} from './types';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const VALID_SUBMISSION_CATEGORIES: SubmissionCategory[] = [
  'concern',
  'initiative',
  'activity',
  'idea',
  'participation',
];

export const VALID_SUBMISSION_STATUSES: SubmissionStatus[] = [
  'New',
  'Under Review',
  'Accepted for Further Study',
  'Completed',
  'Rejected',
];

export const VALID_INITIATIVE_STATUSES: InitiativeStatus[] = [
  'proposed',
  'in_progress',
  'completed',
];

export const VALID_CONTACT_STATUSES: ContactStatus[] = [
  'unread',
  'read',
  'replied',
  'archived',
];

export function cleanString(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
}

export function isValidEmail(email: string): boolean {
  return email.length <= 160 && EMAIL_RE.test(email);
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64);
}
