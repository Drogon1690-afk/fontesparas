import type { EmailAccount, Lead, ScheduledEmail } from './types';
import { personalize } from './personalization';

export interface SendResult {
  success: boolean;
  messageId?: string;
  error?: string;
  simulated?: boolean;
}

export interface BulkSendRequest {
  account: EmailAccount;
  lead: Lead;
  subject: string;
  body: string;
  campaignId?: string;
}

function simulateDelay(ms = 300): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function sendEmail(request: BulkSendRequest): Promise<SendResult> {
  const { account, lead, subject, body } = request;
  const finalSubject = personalize(subject, lead);
  const finalBody = personalize(body, lead);

  if (account.sentToday >= account.dailyLimit) {
    return { success: false, error: `Daily limit (${account.dailyLimit}) reached for ${account.email}` };
  }

  const resendKey = process.env.RESEND_API_KEY;
  if (resendKey && account.provider === 'resend') {
    try {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: account.email,
          to: lead.email,
          subject: finalSubject,
          text: finalBody,
        }),
      });
      if (!res.ok) {
        const err = await res.text();
        return { success: false, error: err };
      }
      const data = (await res.json()) as { id: string };
      return { success: true, messageId: data.id };
    } catch (e) {
      return { success: false, error: e instanceof Error ? e.message : 'Send failed' };
    }
  }

  await simulateDelay(200 + Math.random() * 300);
  const messageId = `sim_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  console.info('[Outreach] Simulated send', {
    from: account.email,
    to: lead.email,
    subject: finalSubject,
    messageId,
  });
  return { success: true, messageId, simulated: true };
}

export async function sendBulk(
  requests: BulkSendRequest[],
  onProgress?: (done: number, total: number) => void,
): Promise<{ results: SendResult[]; sent: number; failed: number }> {
  const results: SendResult[] = [];
  let sent = 0;
  let failed = 0;

  for (let i = 0; i < requests.length; i++) {
    const result = await sendEmail(requests[i]);
    results.push(result);
    if (result.success) sent++;
    else failed++;
    onProgress?.(i + 1, requests.length);
    await simulateDelay(100);
  }

  return { results, sent, failed };
}

export function isWithinSendWindow(
  schedule: { sendWindowStart: string; sendWindowEnd: string; skipWeekends: boolean },
  date = new Date(),
): boolean {
  if (schedule.skipWeekends) {
    const day = date.getDay();
    if (day === 0 || day === 6) return false;
  }
  const [startH, startM] = schedule.sendWindowStart.split(':').map(Number);
  const [endH, endM] = schedule.sendWindowEnd.split(':').map(Number);
  const minutes = date.getHours() * 60 + date.getMinutes();
  const start = startH * 60 + startM;
  const end = endH * 60 + endM;
  return minutes >= start && minutes <= end;
}

export function getDueScheduled(scheduled: ScheduledEmail[], now = new Date()): ScheduledEmail[] {
  return scheduled.filter(
    (s) => s.status === 'pending' && new Date(s.scheduledAt).getTime() <= now.getTime(),
  );
}

export function parseCsvLeads(csv: string): Omit<Lead, 'id' | 'createdAt'>[] {
  const lines = csv.trim().split('\n');
  if (lines.length < 2) return [];
  const headers = lines[0].split(',').map((h) => h.trim().toLowerCase());
  const emailIdx = headers.indexOf('email');
  if (emailIdx === -1) return [];

  return lines.slice(1).map((line) => {
    const cols = line.split(',').map((c) => c.trim().replace(/^"|"$/g, ''));
    const get = (name: string) => {
      const idx = headers.indexOf(name);
      return idx >= 0 ? cols[idx] : '';
    };
    return {
      email: get('email') || cols[emailIdx],
      firstName: get('firstname') || get('first_name') || get('first name'),
      lastName: get('lastname') || get('last_name') || get('last name'),
      company: get('company'),
      title: get('title'),
      phone: get('phone'),
      tags: get('tags') ? get('tags').split(';') : [],
      status: 'new' as const,
      score: 10,
      campaignIds: [],
      notes: '',
      customFields: {},
    };
  }).filter((l) => l.email.includes('@'));
}
