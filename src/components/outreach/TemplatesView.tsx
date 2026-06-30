'use client';

import { useState } from 'react';
import { DEFAULT_MERGE_TAGS } from '@/lib/outreach/personalization';
import { useOutreach } from './OutreachProvider';
import { Button, EmptyState, Input, Modal, OutreachShell, Textarea } from './ui';

export function TemplatesView() {
  const { state, addTemplate, updateTemplate, deleteTemplate } = useOutreach();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<string | null>(null);
  const [form, setForm] = useState({ name: '', subject: '', body: '', category: 'Cold outreach' });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (editing) {
      const tpl = state.templates.find((t) => t.id === editing);
      if (tpl) updateTemplate({ ...tpl, ...form });
    } else {
      addTemplate(form);
    }
    setOpen(false);
    setEditing(null);
    setForm({ name: '', subject: '', body: '', category: 'Cold outreach' });
  }

  function startEdit(id: string) {
    const tpl = state.templates.find((t) => t.id === id);
    if (tpl) {
      setForm({ name: tpl.name, subject: tpl.subject, body: tpl.body, category: tpl.category });
      setEditing(id);
      setOpen(true);
    }
  }

  return (
    <OutreachShell
      title="Templates"
      description="Reusable email templates with merge tags for personalization at scale."
      actions={<Button onClick={() => { setEditing(null); setOpen(true); }}>New template</Button>}
    >
      <div className="mb-6 rounded-lg border border-[var(--border)] bg-[var(--card)] p-4">
        <p className="text-sm font-medium text-[var(--fg)]">Available merge tags</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {DEFAULT_MERGE_TAGS.map((tag) => (
            <code key={tag} className="rounded bg-[var(--bg)] px-2 py-0.5 text-xs text-accent">{`{{${tag}}}`}</code>
          ))}
        </div>
      </div>

      {state.templates.length === 0 ? (
        <EmptyState title="No templates" description="Create templates to speed up campaign setup." />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {state.templates.map((tpl) => (
            <article key={tpl.id} className="rounded-lg border border-[var(--border)] bg-[var(--card)] p-5 shadow-soft">
              <p className="text-xs font-semibold tracking-wide text-[var(--fg-faint)] uppercase">{tpl.category}</p>
              <h2 className="mt-1 font-display text-lg font-semibold text-[var(--fg)]">{tpl.name}</h2>
              <p className="mt-2 text-sm font-medium text-[var(--fg-muted)]">{tpl.subject}</p>
              <p className="mt-2 line-clamp-3 text-sm text-[var(--fg-faint)]">{tpl.body}</p>
              <div className="mt-4 flex gap-2">
                <Button variant="secondary" size="sm" onClick={() => startEdit(tpl.id)}>Edit</Button>
                <Button variant="ghost" size="sm" onClick={() => deleteTemplate(tpl.id)}>Delete</Button>
              </div>
            </article>
          ))}
        </div>
      )}

      <Modal open={open} onClose={() => setOpen(false)} title={editing ? 'Edit template' : 'New template'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input label="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          <Input label="Category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
          <Input label="Subject" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} required />
          <Textarea label="Body" value={form.body} onChange={(e) => setForm({ ...form, body: e.target.value })} rows={6} required />
          <div className="flex justify-end gap-2">
            <Button variant="secondary" onClick={() => setOpen(false)}>Cancel</Button>
            <button type="submit" className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-white">Save</button>
          </div>
        </form>
      </Modal>
    </OutreachShell>
  );
}
