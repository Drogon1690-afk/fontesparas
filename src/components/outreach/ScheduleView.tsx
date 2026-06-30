'use client';

import { format, formatDistanceToNow } from 'date-fns';
import { useState } from 'react';
import { useOutreach } from './OutreachProvider';
import { Badge, Button, EmptyState, Input, Modal, OutreachShell, Select, Textarea } from './ui';

export function ScheduleView() {
  const { state, scheduleEmail, cancelScheduled, sendNow } = useOutreach();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    campaignId: state.campaigns[0]?.id ?? '',
    leadId: state.leads[0]?.id ?? '',
    accountId: state.accounts[0]?.id ?? '',
    subject: '',
    body: '',
    scheduledAt: '',
  });

  const pending = state.scheduled.filter((s) => s.status === 'pending');
  const past = state.scheduled.filter((s) => s.status !== 'pending');

  function handleSchedule(e: React.FormEvent) {
    e.preventDefault();
    const campaign = state.campaigns.find((c) => c.id === form.campaignId);
    scheduleEmail({
      campaignId: form.campaignId,
      leadId: form.leadId,
      accountId: form.accountId || campaign?.accountId || '',
      stepId: 'manual',
      subject: form.subject,
      body: form.body,
      scheduledAt: new Date(form.scheduledAt).toISOString(),
    });
    setOpen(false);
  }

  return (
    <OutreachShell
      title="Scheduled emails"
      description="Queue one-off or sequence follow-ups with timezone-aware send windows."
      actions={<Button onClick={() => setOpen(true)}>Schedule email</Button>}
    >
      <section>
        <h2 className="mb-4 font-display text-lg font-semibold text-[var(--fg)]">
          Pending ({pending.length})
        </h2>
        {pending.length === 0 ? (
          <EmptyState title="Nothing scheduled" description="Schedule emails to send at a specific date and time." />
        ) : (
          <div className="space-y-3">
            {pending.map((item) => {
              const lead = state.leads.find((l) => l.id === item.leadId);
              const campaign = state.campaigns.find((c) => c.id === item.campaignId);
              return (
                <div
                  key={item.id}
                  className="flex flex-col gap-3 rounded-lg border border-[var(--border)] bg-[var(--card)] p-4 shadow-soft sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <p className="font-medium text-[var(--fg)]">{item.subject}</p>
                    <p className="text-sm text-[var(--fg-muted)]">
                      To {lead?.email ?? 'unknown'} · {campaign?.name ?? 'Manual'}
                    </p>
                    <p className="mt-1 text-xs text-[var(--fg-faint)]">
                      {format(new Date(item.scheduledAt), 'PPp')} (
                      {formatDistanceToNow(new Date(item.scheduledAt), { addSuffix: true })})
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="secondary" size="sm" onClick={() => sendNow(item.id)}>
                      Send now
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => cancelScheduled(item.id)}>
                      Cancel
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {past.length > 0 && (
        <section className="mt-10">
          <h2 className="mb-4 font-display text-lg font-semibold text-[var(--fg)]">History</h2>
          <div className="overflow-hidden rounded-lg border border-[var(--border)]">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[var(--border)] bg-[var(--card)] text-left text-[var(--fg-faint)]">
                  <th className="px-4 py-3 font-medium">Subject</th>
                  <th className="px-4 py-3 font-medium">Scheduled</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {past.slice(0, 20).map((item) => (
                  <tr key={item.id} className="border-b border-[var(--border)] bg-[var(--card)] last:border-0">
                    <td className="px-4 py-3 text-[var(--fg)]">{item.subject}</td>
                    <td className="px-4 py-3 text-[var(--fg-muted)]">{format(new Date(item.scheduledAt), 'PP')}</td>
                    <td className="px-4 py-3">
                      <Badge variant={item.status === 'sent' ? 'success' : item.status === 'failed' ? 'danger' : 'muted'}>
                        {item.status}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      <Modal open={open} onClose={() => setOpen(false)} title="Schedule email">
        <form onSubmit={handleSchedule} className="space-y-4">
          <Select label="Campaign" value={form.campaignId} onChange={(e) => setForm({ ...form, campaignId: e.target.value })}>
            {state.campaigns.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </Select>
          <Select label="Lead" value={form.leadId} onChange={(e) => setForm({ ...form, leadId: e.target.value })}>
            {state.leads.map((l) => (
              <option key={l.id} value={l.id}>{l.firstName} {l.lastName} ({l.email})</option>
            ))}
          </Select>
          <Select label="From account" value={form.accountId} onChange={(e) => setForm({ ...form, accountId: e.target.value })}>
            {state.accounts.map((a) => (
              <option key={a.id} value={a.id}>{a.email}</option>
            ))}
          </Select>
          <Input label="Subject" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} required />
          <Textarea label="Body" value={form.body} onChange={(e) => setForm({ ...form, body: e.target.value })} rows={5} required />
          <Input
            label="Send at"
            type="datetime-local"
            value={form.scheduledAt}
            onChange={(e) => setForm({ ...form, scheduledAt: e.target.value })}
            required
          />
          <div className="flex justify-end gap-2">
            <Button variant="secondary" onClick={() => setOpen(false)}>Cancel</Button>
            <button type="submit" className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-white">Schedule</button>
          </div>
        </form>
      </Modal>
    </OutreachShell>
  );
}
