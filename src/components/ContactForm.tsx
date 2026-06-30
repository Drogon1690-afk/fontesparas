'use client';

import { useState } from 'react';

export function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('loading');

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.get('name'),
          email: data.get('email'),
          message: data.get('message'),
        }),
      });

      if (!res.ok) throw new Error('Failed');
      setStatus('success');
      form.reset();
    } catch {
      setStatus('error');
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-[var(--fg)]">
          Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          autoComplete="name"
          className="mt-1.5 w-full rounded-sm border border-[var(--border)] bg-[var(--card)] px-4 py-2.5 text-sm transition-colors focus:border-accent"
        />
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-medium text-[var(--fg)]">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          className="mt-1.5 w-full rounded-sm border border-[var(--border)] bg-[var(--card)] px-4 py-2.5 text-sm transition-colors focus:border-accent"
        />
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-[var(--fg)]">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className="mt-1.5 w-full resize-y rounded-sm border border-[var(--border)] bg-[var(--card)] px-4 py-2.5 text-sm transition-colors focus:border-accent"
        />
      </div>

      <button
        type="submit"
        disabled={status === 'loading'}
        className="rounded-sm bg-accent px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-hover disabled:opacity-60"
      >
        {status === 'loading' ? 'Sending…' : 'Send message'}
      </button>

      {status === 'success' && (
        <p className="text-sm text-green-700 dark:text-green-400" role="status">
          Message sent. I&apos;ll get back to you soon.
        </p>
      )}
      {status === 'error' && (
        <p className="text-sm text-accent" role="alert">
          Couldn&apos;t send your message. Try emailing directly instead.
        </p>
      )}
    </form>
  );
}
