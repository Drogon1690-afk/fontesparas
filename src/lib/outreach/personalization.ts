import type { Lead } from './types';

const MERGE_PATTERN = /\{\{(\w+)\}\}/g;

export function personalize(text: string, lead: Lead, extras: Record<string, string> = {}): string {
  const vars: Record<string, string> = {
    firstName: lead.firstName || 'there',
    lastName: lead.lastName,
    fullName: [lead.firstName, lead.lastName].filter(Boolean).join(' ') || lead.email,
    email: lead.email,
    company: lead.company,
    title: lead.title,
    phone: lead.phone,
    ...lead.customFields,
    ...extras,
  };

  return text.replace(MERGE_PATTERN, (_, key: string) => vars[key] ?? `{{${key}}}`);
}

export function extractMergeTags(text: string): string[] {
  const tags = new Set<string>();
  let match: RegExpExecArray | null;
  const re = new RegExp(MERGE_PATTERN);
  while ((match = re.exec(text)) !== null) {
    tags.add(match[1]);
  }
  return [...tags];
}

export const DEFAULT_MERGE_TAGS = [
  'firstName',
  'lastName',
  'fullName',
  'email',
  'company',
  'title',
  'phone',
] as const;
