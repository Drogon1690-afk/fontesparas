'use client';

import Link from 'next/link';
import { useState } from 'react';
import { createId } from '@/lib/outreach/id';
import type { Campaign, CampaignStatus } from '@/lib/outreach/types';
import { useOutreach } from './OutreachProvider';
import { Badge, Button, EmptyState, Input, Modal, OutreachShell, Select, Textarea } from './ui';

const statusColors: Record<CampaignStatus, 'default' | 'success' | 'warning' | 'muted'> = {
  draft: 'muted',
  active: 'success',
  paused: 'warning',
  completed: 'default',
};

export function CampaignsView() {
  const { state, addCampaign, updateCampaign, deleteCampaign, sendBulkToCampaign } = useOutreach();
  const [open, setOpen] = useState(false);
  const [sending, setSending] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: '',
    description: '',
    accountId: state.accounts[0]?.id ?? '',
    subject: '',
    body: '',
  });

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    addCampaign({
      name: form.name,
      description: form.description,
      status: 'draft',
      accountId: form.accountId,
      leadIds: [],
      sequence: [
        {
          id: createId('step'),
          order: 1,
          subject: form.subject,
          body: form.body,
          delayDays: 0,
        },
      ],
      schedule: {
        timezone: 'America/Los_Angeles',
        sendWindowStart: '09:00',
        sendWindowEnd: '17:00',
        skipWeekends: true,
        dailyCap: 25,
      },
      abTestEnabled: false,
    });
    setOpen(false);
    setForm({ name: '', description: '', accountId: state.accounts[0]?.id ?? '', subject: '', body: '' });
  }

  async function handleBulkSend(campaign: Campaign) {
    setSending(campaign.id);
    await sendBulkToCampaign(campaign.id);
    setSending(null);
  }

  return (
    <OutreachShell
      title="Campaigns"
      description="Multi-step sequences with A/B subject testing, send windows, and daily caps per account."
      actions={<Button onClick={() => setOpen(true)}>New campaign</Button>}
    >
      {state.campaigns.length === 0 ? (
        <EmptyState title="No campaigns yet" description="Create your first outreach campaign to start sending." />
      ) : (
        <div className="space-y-4">
          {state.campaigns.map((campaign) => {
            const account = state.accounts.find((a) => a.id === campaign.accountId);
            return (
              <article
                key={campaign.id}
                className="rounded-lg border border-[var(--border)] bg-[var(--card)] p-6 shadow-soft"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="font-display text-xl font-semibold text-[var(--fg)]">{campaign.name}</h2>
                      <Badge variant={statusColors[campaign.status]}>{campaign.status}</Badge>
                      {campaign.abTestEnabled && <Badge variant="default">A/B test</Badge>}
                    </div>
                    <p className="mt-1 text-sm text-[var(--fg-muted)]">{campaign.description}</p>
                    <p className="mt-2 text-xs text-[var(--fg-faint)]">
                      {account?.email} · {campaign.sequence.length} steps · {campaign.leadIds.length} leads
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Button
                      variant="secondary"
                      size="sm"
                      disabled={sending === campaign.id || campaign.status !== 'active'}
                      onClick={() => handleBulkSend(campaign)}
                    >
                      {sending === campaign.id ? 'Sending…' : 'Send bulk now'}
                    </Button>
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() =>
                        updateCampaign({
                          ...campaign,
                          status: campaign.status === 'active' ? 'paused' : 'active',
                        })
                      }
                    >
                      {campaign.status === 'active' ? 'Pause' : 'Activate'}
                    </Button>
                    <Link href={`/outreach/campaigns/${campaign.id}`}>
                      <Button variant="ghost" size="sm">Edit</Button>
                    </Link>
                    <Button variant="ghost" size="sm" onClick={() => deleteCampaign(campaign.id)}>
                      Delete
                    </Button>
                  </div>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-5">
                  {[
                    ['Sent', campaign.stats.sent],
                    ['Opened', campaign.stats.opened],
                    ['Replied', campaign.stats.replied],
                    ['Interested', campaign.stats.interested],
                    ['Won', campaign.stats.won],
                  ].map(([label, val]) => (
                    <div key={label as string} className="rounded-md bg-[var(--bg)] px-3 py-2 text-center">
                      <p className="text-xs text-[var(--fg-faint)]">{label}</p>
                      <p className="font-display text-lg font-semibold text-[var(--fg)]">{val}</p>
                    </div>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      )}

      <Modal open={open} onClose={() => setOpen(false)} title="New campaign">
        <form onSubmit={handleCreate} className="space-y-4">
          <Input label="Campaign name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          <Textarea label="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={2} />
          <Select label="Sending account" value={form.accountId} onChange={(e) => setForm({ ...form, accountId: e.target.value })} required>
            {state.accounts.map((a) => (
              <option key={a.id} value={a.id}>{a.email}</option>
            ))}
          </Select>
          <Input label="Step 1 subject" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} placeholder="{{firstName}}, quick question" required />
          <Textarea label="Step 1 body" value={form.body} onChange={(e) => setForm({ ...form, body: e.target.value })} rows={5} required />
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="secondary" onClick={() => setOpen(false)}>Cancel</Button>
            <button type="submit" className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent-hover">
              Create campaign
            </button>
          </div>
        </form>
      </Modal>
    </OutreachShell>
  );
}
