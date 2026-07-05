'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Logo } from './Logo';
import { ThemeToggle } from './ThemeToggle';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/gerador-de-bio-instagram', label: 'Bio IG' },
  { href: '/gerador-de-legendas', label: 'Legendas' },
  { href: '/gerador-de-nomes-instagram', label: 'Nomes' },
  { href: '/gerador-de-apelidos', label: 'Apelidos' },
  { href: '/emojis-para-copiar', label: 'Emojis' },
  { href: '/gerador-de-hashtags', label: 'Hashtags' },
];

const moreLinks = [
  { href: '/artigos', label: 'Artigos' },
  { href: '/sobre', label: 'Sobre Nós' },
  { href: '/contato', label: 'Contato' },
  { href: '/politica-de-privacidade', label: 'Política de Privacidade' },
  { href: '/termos-de-uso', label: 'Termos de Uso' },
];

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--bg)]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <Logo compact />

        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Navegação principal">
          {navLinks.map(link => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-lg px-2.5 py-1.5 text-sm font-medium transition-colors ${
                pathname === link.href
                  ? 'bg-[var(--color-accent)] text-white'
                  : 'text-[var(--fg-muted)] hover:bg-[var(--card)] hover:text-[var(--fg)]'
              }`}
            >
              {link.label}
            </Link>
          ))}

          <div className="relative">
            <button
              type="button"
              onClick={() => setMoreOpen(!moreOpen)}
              onBlur={() => setTimeout(() => setMoreOpen(false), 150)}
              className="rounded-lg px-2.5 py-1.5 text-sm font-medium text-[var(--fg-muted)] transition-colors hover:bg-[var(--card)] hover:text-[var(--fg)]"
            >
              Mais ▾
            </button>
            {moreOpen && (
              <div className="absolute right-0 top-full mt-1 w-56 rounded-xl border border-[var(--border)] bg-[var(--card)] p-2 shadow-lg">
                {moreLinks.map(link => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="block rounded-lg px-3 py-2 text-sm text-[var(--fg-muted)] transition-colors hover:bg-[var(--bg)] hover:text-[var(--fg)]"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            className="flex items-center justify-center rounded-lg p-2 text-[var(--fg-muted)] transition-colors hover:bg-[var(--card)] lg:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Abrir menu"
            aria-expanded={menuOpen}
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen
                ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              }
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-[var(--border)] bg-[var(--bg)] px-4 py-3 lg:hidden">
          <nav className="flex flex-col gap-1">
            {[...navLinks, ...moreLinks].map(link => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  pathname === link.href
                    ? 'bg-[var(--color-accent)] text-white'
                    : 'text-[var(--fg-muted)] hover:bg-[var(--card)]'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
