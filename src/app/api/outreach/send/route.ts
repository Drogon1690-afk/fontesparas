export const runtime = 'edge';
import { NextResponse } from 'next/server';
import { sendBulk, type BulkSendRequest } from '@/lib/outreach/mailer';
import type { EmailAccount, Lead } from '@/lib/outreach/types';

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      account: EmailAccount;
      leads: Lead[];
      subject: string;
      body: string;
      campaignId?: string;
    };

    if (!body.account || !body.leads?.length || !body.subject || !body.body) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const requests: BulkSendRequest[] = body.leads.map((lead) => ({
      account: body.account,
      lead,
      subject: body.subject,
      body: body.body,
      campaignId: body.campaignId,
    }));

    const result = await sendBulk(requests);
    return NextResponse.json(result);
  } catch (e) {
    return NextResponse.json(
      { error: e instanceof Error ? e.message : 'Send failed' },
      { status: 500 },
    );
  }
}
