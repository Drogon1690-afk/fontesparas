'use client';

import { useParams } from 'next/navigation';
import { useState } from 'react';
import { createId } from '@/lib/outreach/id';
import { useOutreach } from '@/components/outreach/OutreachProvider';
import { Badge, Button, Input, OutreachShell, Select, Textarea } from '@/components/outreach/ui';

export function CampaignDetailView() {
  const params = useParams();
  const id = params.id as string;
  const { state, updateCampaign } = useOutreach();
  const campaign = state.campaigns.find((c) => c.id === id);
  const [newLeadId, setNewLeadId] = useState('');

  if (!campaign) {
    return (
      <OutreachShell title="Campaign not found" description="This campaign may have been deleted.">
        <p className="text-[var(--fg-muted)]">Return to the campaigns list to continue.</p>
      </OutreachShell>
    );
  }

  const account = state.accounts.find((a) => a.id === campaign.accountId);
  const availableLeads = state.leads.filter((l) => !campaign.leadIds.includes(l.id));

  function addLeadToCampaign() {
    if (!newLeadId) return;
    updateCampaign({
      ...campaign,
      leadIds: [...campaign.leadIds, newLeadId],
    });
    setNewLeadId('');
  }

  function removeLead(leadId: string) {
    updateCampaign({
      ...campaign,
      leadIds: campaign.leadIds.filter((id) => id !== leadId),
    });
  }

  function updateStep(stepId: string, field: 'subject' | 'body' | 'delayDays', value: string | number) {
    updateCampaign({
      ...campaign,
      sequence: campaign.sequence.map((s) =>
        s.id === stepId ? { ...s, [field]: value } : s,
      ),
    });
  }

  function addStep() {
    const order = campaign.sequence.length + 1;
    updateCampaign({
      ...campaign,
      sequence: [
        ...campaign.sequence,
        {
          id: createId('step'),
          order,
          subject: `Follow-up ${order}`,
          body: 'Hi {{firstName}},\n\nFollowing up on my previous note.',
          delayDays: 3,
        },
      ],
    });
  }

  function toggleAbTest() {
    updateCampaign({ ...campaign, abTestEnabled: !campaign.abTestEnabled });
  }

  return (
    <OutreachShell
      title={campaign.name}
      description={`${account?.email ?? 'Unknown account'} · ${campaign.status}`}
      actions={
        <Badge variant={campaign.abTestEnabled ? 'default' : 'muted'}>
          A/B testing {campaign.abTestEnabled ? 'on' : 'off'}
        </Badge>
      }
    >
      <div className="mb-8 grid gap-4 sm:grid-cols-3">
        <div className="rounded-lg border border-[var(--border)] bg-[var(--card)] p-4">
          <p className="text-xs text-[var(--fg-faint)]">Send window</p>
          <p className="font-medium text-[var(--fg)]">
            {campaign.schedule.sendWindowStart}–{campaign.schedule.sendWindowEnd}
          </p>
          <p className="text-xs text-[var(--fg-muted)]">
            {campaign.schedule.skipWeekends ? 'Skips weekends' : 'Includes weekends'} · cap {campaign.schedule.dailyCap}/day
          </p>
        </div>
        <div className="rounded-lg border border-[var(--border)] bg-[var(--card)] p-4">
          <p className="text-xs text-[var(--fg-faint)]">Leads enrolled</p>
          <p className="font-display text-2xl font-semibold text-[var(--fg)]">{campaign.leadIds.length}</p>
        </div>
        <div className="rounded-lg border border-[var(--border)] bg-[var(--card)] p-4">
          <Button variant="secondary" size="sm" onClick={toggleAbTest}>Toggle A/B test</Button>
        </div>
      </div>

      <section className="mb-10">
        <h2 className="mb-4 font-display text-lg font-semibold text-[var(--fg)]">Sequence steps</h2>
        <div className="space-y-4">
          {campaign.sequence.map((step) => (
            <div key={step.id} className="rounded-lg border border-[var(--border)] bg-[var(--card)] p-5">
              <p className="text-xs font-semibold text-[var(--fg-faint)]">Step {step.order} · +{step.delayDays} days</p>
              <Input
                label="Subject"
                value={step.subject}
                onChange={(e) => updateStep(step.id, 'subject', e.target.value)}
                className="mt-3"
              />
              <Textarea
                label="Body"
                value={step.body}
                onChange={(e) => updateStep(step.id, 'body', e.target.value)}
                rows={4}
                className="mt-3"
              />
              {step.variants && campaign.abTestEnabled && (
                <p className="mt-2 text-xs text-[var(--fg-muted)]">
                  A/B variants: {step.variants.map((v) => v.subject).join(' vs ')}
                </p>
              )}
            </div>
          ))}
        </div>
        <Button variant="secondary" size="sm" className="mt-4" onClick={addStep}>Add follow-up step</Button>
      </section>

      <section>
        <h2 className="mb-4 font-display text-lg font-semibold text-[var(--fg)]">Enrolled leads</h2>
        <div className="mb-4 flex gap-2">
          <Select value={newLeadId} onChange={(e) => setNewLeadId(e.target.value)} className="max-w-xs">
            <option value="">Select lead…</option>
            {availableLeads.map((l) => (
              <option key={l.id} value={l.id}>{l.firstName} {l.lastName}</option>
            ))}
          </Select>
          <Button onClick={addLeadToCampaign} disabled={!newLeadId}>Add to campaign</Button>
        </div>
        <ul className="divide-y divide-[var(--border)] rounded-lg border border-[var(--border)] bg-[var(--card)]">
          {campaign.leadIds.map((leadId) => {
            const lead = state.leads.find((l) => l.id === leadId);
            if (!lead) return null;
            return (
              <li key={leadId} className="flex items-center justify-between px-4 py-3">
                <div>
                  <p className="font-medium text-[var(--fg)]">{lead.firstName} {lead.lastName}</p>
                  <p className="text-sm text-[var(--fg-muted)]">{lead.email}</p>
                </div>
                <Button variant="ghost" size="sm" onClick={() => removeLead(leadId)}>Remove</Button>
              </li>
            );
          })}
        </ul>
      </section>
    </OutreachShell>
  );
}
