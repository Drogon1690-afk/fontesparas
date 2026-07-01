'use client';

import { useState } from 'react';

export function ShareBar({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);

  function getUrl() {
    return typeof window !== 'undefined' ? window.location.href : '';
  }

  function share(network: 'whatsapp' | 'facebook' | 'twitter') {
    const url = encodeURIComponent(getUrl());
    const text = encodeURIComponent(title);
    const links: Record<typeof network, string> = {
      whatsapp: `https://wa.me/?text=${text}%20${url}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
      twitter: `https://twitter.com/intent/tweet?text=${text}&url=${url}`,
    };
    window.open(links[network], '_blank', 'noopener,noreferrer,width=600,height=600');
  }

  function copyLink() {
    navigator.clipboard.writeText(getUrl());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <section className="border-t border-[var(--border)] py-10">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
        <h2 className="mb-4 text-lg font-semibold text-[var(--fg)]">Compartilhe esta ferramenta</h2>
        <div className="flex flex-wrap justify-center gap-3">
          <button
            onClick={() => share('whatsapp')}
            className="rounded-full bg-[#25D366] px-4 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90"
          >
            💬 WhatsApp
          </button>
          <button
            onClick={() => share('facebook')}
            className="rounded-full bg-[#1877F2] px-4 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90"
          >
            📘 Facebook
          </button>
          <button
            onClick={() => share('twitter')}
            className="rounded-full bg-black px-4 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90"
          >
            ✕ Twitter
          </button>
          <button
            onClick={copyLink}
            className="rounded-full border border-[var(--border)] px-4 py-2 text-sm font-semibold text-[var(--fg)] transition-colors hover:border-[var(--color-accent)]"
          >
            {copied ? '✓ Link copiado!' : '🔗 Copiar link'}
          </button>
        </div>
      </div>
    </section>
  );
}
