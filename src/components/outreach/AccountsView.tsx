'use client';

import { useState } from 'react';
import type { AccountProvider } from '@/lib/outreach/types';
import { useOutreach } from './OutreachProvider';
import { Badge, Button, EmptyState, Input, Modal, OutreachShell, Select, Textarea } from './ui';

export function AccountsView() {
  const { state, addAccount, updateAccount, deleteAccount, resetDemo } = useOutreach();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    provider: 'gmail' as AccountProvider,
    dailyLimit: 50,
    warmupEnabled: true,
    signature: '',
  });

  function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    addAccount({
      ...form,
      warmupStage: form.warmupEnabled ? 1 : 5,
      status: 'active',
    });
    setOpen(false);
    setForm({ name: '', email: '', provider: 'gmail', dailyLimit: 50, warmupEnabled: true, signature: '' });
  }

  return (
    <OutreachShell
      title="Email accounts"
      description="Connect multiple sending accounts with daily limits, warmup stages, and deliverability protection."
      actions={
        <>
          <Button variant="secondary" onClick={resetDemo}>Reset demo data</Button>
          <Button onClick={() => setOpen(true)}>Add account</Button>
        </>
      }
    >
      {state.accounts.length === 0 ? (
        <EmptyState title="No accounts connected" description="Add a Gmail, Outlook, SMTP, or Resend account to start sending." />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {state.accounts.map((account) => (
            <article key={account.id} className="rounded-lg border border-[var(--border)] bg-[var(--card)] p-6 shadow-soft">
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="font-display text-lg font-semibold text-[var(--fg)]">{account.name}</h2>
                  <p className="text-sm text-[var(--fg-muted)]">{account.email}</p>
                </div>
                <Badge variant={account.status === 'active' ? 'success' : 'warning'}>{account.status}</Badge>
              </div>

              <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
                <div>
                  <dt className="text-[var(--fg-faint)]">Provider</dt>
                  <dd className="font-medium capitalize text-[var(--fg)]">{account.provider}</dd>
                </div>
                <div>
                  <dt className="text-[var(--fg-faint)]">Sent today</dt>
                  <dd className="font-medium text-[var(--fg)]">{account.sentToday} / {account.dailyLimit}</dd>
                </div>
                <div>
                  <dt className="text-[var(--fg-faint)]">Warmup</dt>
                  <dd className="font-medium text-[var(--fg)]">
                    {account.warmupEnabled ? `Stage ${account.warmupStage}/5` : 'Disabled'}
                  </dd>
                </div>
                <div>
                  <dt className="text-[var(--fg-faint)]">Inbox</dt>
                  <dd className="font-medium text-[var(--fg)]">
                    {state.inbox.filter((m) => m.accountId === account.id && !m.archived).length} threads
                  </dd>
                </div>
              </dl>

              {account.signature && (
                <pre className="mt-4 whitespace-pre-wrap rounded-md bg-[var(--bg)] p-3 text-xs text-[var(--fg-muted)]">
                  {account.signature}
                </pre>
              )}

              <div className="mt-4 flex flex-wrap gap-2">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() =>
                    updateAccount({
                      ...account,
                      status: account.status === 'active' ? 'paused' : 'active',
                    })
                  }
                >
                  {account.status === 'active' ? 'Pause' : 'Resume'}
                </Button>
                {account.warmupEnabled && account.warmupStage < 5 && (
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() =>
                      updateAccount({ ...account, warmupStage: Math.min(5, account.warmupStage + 1) })
                    }
                  >
                    Advance warmup
                  </Button>
                )}
                <Button variant="ghost" size="sm" onClick={() => deleteAccount(account.id)}>Remove</Button>
              </div>

              <div className="mt-4 h-2 overflow-hidden rounded-full bg-[var(--border)]/50">
                <div
                  className="h-full rounded-full bg-accent transition-all"
                  style={{ width: `${Math.min(100, (account.sentToday / account.dailyLimit) * 100)}%` }}
                />
              </div>
            </article>
          ))}
        </div>
      )}

      <section className="mt-10 rounded-lg border border-[var(--border)] bg-[var(--card)] p-6">
        <h2 className="font-display text-lg font-semibold text-[var(--fg)]">Deliverability features</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 text-sm text-[var(--fg-muted)]">
          <li>✓ Per-account daily send limits</li>
          <li>✓ Gradual inbox warmup (5 stages)</li>
          <li>✓ Send window & weekend skip per campaign</li>
          <li>✓ Bounce & unsubscribe tracking</li>
          <li>✓ Separate inbox per connected account</li>
          <li>✓ Resend API integration (set RESEND_API_KEY)</li>
        </ul>
      </section>

      <Modal open={open} onClose={() => setOpen(false)} title="Add email account">
        <form onSubmit={handleAdd} className="space-y-4">
          <Input label="Display name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          <Input label="Email address" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
          <Select label="Provider" value={form.provider} onChange={(e) => setForm({ ...form, provider: e.target.value as AccountProvider })}>
            <option value="gmail">Gmail</option>
            <option value="outlook">Outlook</option>
            <option value="smtp">SMTP</option>
            <option value="resend">Resend</option>
          </Select>
          <Input label="Daily send limit" type="number" min={1} max={500} value={form.dailyLimit} onChange={(e) => setForm({ ...form, dailyLimit: Number(e.target.value) })} />
          <label className="flex items-center gap-2 text-sm text-[var(--fg-muted)]">
            <input type="checkbox" checked={form.warmupEnabled} onChange={(e) => setForm({ ...form, warmupEnabled: e.target.checked })} />
            Enable inbox warmup
          </label>
          <Textarea label="Email signature" value={form.signature} onChange={(e) => setForm({ ...form, signature: e.target.value })} rows={3} />
          <div className="flex justify-end gap-2">
            <Button variant="secondary" onClick={() => setOpen(false)}>Cancel</Button>
            <button type="submit" className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-white">Add account</button>
          </div>
        </form>
      </Modal>
    </OutreachShell>
  );
}
