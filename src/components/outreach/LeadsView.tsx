'use client';

import { useState } from 'react';
import { parseCsvLeads } from '@/lib/outreach/mailer';
import type { LeadStatus } from '@/lib/outreach/types';
import { useOutreach } from './OutreachProvider';
import { Badge, Button, EmptyState, Input, Modal, OutreachShell, Select, Textarea } from './ui';

const LEAD_STATUSES: LeadStatus[] = [
  'new', 'contacted', 'opened', 'clicked', 'replied', 'interested', 'meeting', 'won', 'lost', 'unsubscribed', 'bounced',
];

export function LeadsView() {
  const { state, addLead, updateLead, deleteLead, importLeads } = useOutreach();
  const [open, setOpen] = useState(false);
  const [importOpen, setImportOpen] = useState(false);
  const [filter, setFilter] = useState<string>('all');
  const [csv, setCsv] = useState('');
  const [form, setForm] = useState({
    email: '',
    firstName: '',
    lastName: '',
    company: '',
    title: '',
    tags: '',
  });

  const filtered = state.leads.filter((l) => filter === 'all' || l.status === filter);

  function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    addLead({
      email: form.email,
      firstName: form.firstName,
      lastName: form.lastName,
      company: form.company,
      title: form.title,
      phone: '',
      tags: form.tags ? form.tags.split(',').map((t) => t.trim()) : [],
      status: 'new',
      score: 10,
      campaignIds: [],
      notes: '',
      customFields: {},
    });
    setOpen(false);
    setForm({ email: '', firstName: '', lastName: '', company: '', title: '', tags: '' });
  }

  function handleImport() {
    const parsed = parseCsvLeads(csv);
    if (parsed.length) {
      importLeads(parsed);
      setImportOpen(false);
      setCsv('');
    }
  }

  return (
    <OutreachShell
      title="Leads"
      description="CRM-lite with lead scoring, pipeline stages, tags, and CSV import."
      actions={
        <>
          <Button variant="secondary" onClick={() => setImportOpen(true)}>Import CSV</Button>
          <Button onClick={() => setOpen(true)}>Add lead</Button>
        </>
      }
    >
      <div className="mb-6 flex flex-wrap gap-2">
        <Button variant={filter === 'all' ? 'primary' : 'secondary'} size="sm" onClick={() => setFilter('all')}>
          All ({state.leads.length})
        </Button>
        {['interested', 'meeting', 'won', 'replied', 'new'].map((s) => (
          <Button
            key={s}
            variant={filter === s ? 'primary' : 'secondary'}
            size="sm"
            onClick={() => setFilter(s)}
          >
            {s} ({state.leads.filter((l) => l.status === s).length})
          </Button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState title="No leads match" description="Add leads manually or import a CSV file." />
      ) : (
        <div className="overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--card)] shadow-soft">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[var(--border)] bg-[var(--bg)] text-left text-[var(--fg-faint)]">
                <th className="px-4 py-3 font-medium">Lead</th>
                <th className="px-4 py-3 font-medium">Company</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">Score</th>
                <th className="px-4 py-3 font-medium">Tags</th>
                <th className="px-4 py-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((lead) => (
                <tr key={lead.id} className="border-b border-[var(--border)] last:border-0">
                  <td className="px-4 py-3">
                    <p className="font-medium text-[var(--fg)]">{lead.firstName} {lead.lastName}</p>
                    <p className="text-xs text-[var(--fg-faint)]">{lead.email}</p>
                  </td>
                  <td className="px-4 py-3 text-[var(--fg-muted)]">{lead.company || '—'}</td>
                  <td className="px-4 py-3">
                    <Select
                      value={lead.status}
                      onChange={(e) => updateLead({ ...lead, status: e.target.value as LeadStatus })}
                      className="!py-1 text-xs"
                    >
                      {LEAD_STATUSES.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </Select>
                  </td>
                  <td className="px-4 py-3">
                    <Badge variant={lead.score >= 70 ? 'success' : lead.score >= 40 ? 'warning' : 'muted'}>
                      {lead.score}
                    </Badge>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-1">
                      {lead.tags.map((t) => (
                        <Badge key={t} variant="muted">{t}</Badge>
                      ))}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <Button variant="ghost" size="sm" onClick={() => deleteLead(lead.id)}>Remove</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Modal open={open} onClose={() => setOpen(false)} title="Add lead">
        <form onSubmit={handleAdd} className="space-y-4">
          <Input label="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
          <div className="grid grid-cols-2 gap-4">
            <Input label="First name" value={form.firstName} onChange={(e) => setForm({ ...form, firstName: e.target.value })} />
            <Input label="Last name" value={form.lastName} onChange={(e) => setForm({ ...form, lastName: e.target.value })} />
          </div>
          <Input label="Company" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
          <Input label="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          <Input label="Tags (comma-separated)" value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })} />
          <div className="flex justify-end gap-2">
            <Button variant="secondary" onClick={() => setOpen(false)}>Cancel</Button>
            <button type="submit" className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-white">Add lead</button>
          </div>
        </form>
      </Modal>

      <Modal open={importOpen} onClose={() => setImportOpen(false)} title="Import leads (CSV)">
        <p className="mb-4 text-sm text-[var(--fg-muted)]">
          CSV headers: email, firstName, lastName, company, title, tags (semicolon-separated)
        </p>
        <Textarea value={csv} onChange={(e) => setCsv(e.target.value)} rows={8} placeholder="email,firstName,lastName,company&#10;sarah@acme.com,Sarah,Chen,Acme Corp" />
        <div className="mt-4 flex justify-end gap-2">
          <Button variant="secondary" onClick={() => setImportOpen(false)}>Cancel</Button>
          <Button onClick={handleImport}>Import</Button>
        </div>
      </Modal>
    </OutreachShell>
  );
}
