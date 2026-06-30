'use client';

import { useState } from 'react';

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus('loading');

    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      if (!res.ok) throw new Error('Failed');
      setStatus('success');
      setEmail('');
    } catch {
      setStatus('error');
    }
  }

  return (
    <section
      className="rounded-sm border border-[var(--border)] bg-[var(--card)] p-6 sm:p-8"
      aria-labelledby="newsletter-heading"
    >
      <p className="stamp mb-3 w-fit">Newsletter</p>
      <h2
        id="newsletter-heading"
        className="font-display text-xl font-semibold text-[var(--fg)] sm:text-2xl"
      >
        One essay, twice a month
      </h2>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-[var(--fg-muted)]">
        No funnels, no growth hacks. Just thoughtful writing on engineering and craft,
        delivered to your inbox.
      </p>

      <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-3 sm:flex-row">
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="flex-1 rounded-sm border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 text-sm transition-colors focus:border-accent"
        />
        <button
          type="submit"
          disabled={status === 'loading'}
          className="rounded-sm bg-accent px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-hover disabled:opacity-60"
        >
          {status === 'loading' ? 'Subscribing…' : 'Subscribe'}
        </button>
      </form>

      {status === 'success' && (
        <p className="mt-3 text-sm text-green-700 dark:text-green-400" role="status">
          Thanks — you&apos;re on the list.
        </p>
      )}
      {status === 'error' && (
        <p className="mt-3 text-sm text-accent" role="alert">
          Something went wrong. Please try again.
        </p>
      )}
    </section>
  );
}
