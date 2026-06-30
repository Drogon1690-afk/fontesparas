'use client';

import { useCallback } from 'react';
import { type Locale, locales } from '@/lib/constants';

const localeConfig: Record<Locale, { flag: string; label: string }> = {
  pt: { flag: '🇧🇷', label: 'PT' },
  es: { flag: '🇪🇸', label: 'ES' },
  en: { flag: '🇺🇸', label: 'EN' },
};

interface LanguageSwitcherProps {
  currentLocale: Locale;
  compact?: boolean;
}

export function LanguageSwitcher({ currentLocale, compact = false }: LanguageSwitcherProps) {
  const switchLocale = useCallback((locale: Locale) => {
    // Set cookie and reload
    document.cookie = `NEXT_LOCALE=${locale};path=/;max-age=31536000;SameSite=Lax`;
    window.location.reload();
  }, []);

  return (
    <div className={`flex items-center gap-1 ${compact ? '' : 'gap-1.5'}`}>
      {locales.map((locale) => {
        const { flag, label } = localeConfig[locale];
        const isActive = locale === currentLocale;
        return (
          <button
            key={locale}
            onClick={() => switchLocale(locale)}
            title={label}
            className={`flex items-center gap-0.5 rounded-lg px-2 py-1 text-xs font-semibold transition-all ${
              isActive
                ? 'bg-[var(--color-accent)] text-white shadow-sm'
                : 'border border-[var(--border)] bg-[var(--card)] text-[var(--fg-muted)] hover:border-[var(--color-accent)] hover:text-[var(--fg)]'
            }`}
          >
            <span>{flag}</span>
            {!compact && <span className="ml-0.5">{label}</span>}
          </button>
        );
      })}
    </div>
  );
}
