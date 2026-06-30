'use client';

import Link from 'next/link';
import { proPricing } from '@/lib/jumble/pro';
import { usePro } from './ProProvider';

const PRO_FEATURES = [
  'Daily Jumble mobile reminder — never miss a puzzle',
  'One-tap solve for all words on the Today page',
  'Smart Best Play ranking with bingo bonuses',
  'Official-style NWL & CSW dictionary access',
] as const;

export function ProUpgradeCard({ compact = false }: { compact?: boolean }) {
  const { isPro, enableProDemo, disablePro } = usePro();

  if (isPro) {
    return (
      <div className="rounded-md border border-accent/30 bg-accent/5 px-4 py-4">
        <p className="text-sm font-semibold text-accent">Jumble Pro active</p>
        <p className="mt-1 text-sm text-[var(--fg-muted)]">
          Daily reminders, smart ranking, and Today page auto-solve are unlocked.
        </p>
        <button
          type="button"
          onClick={disablePro}
          className="mt-3 text-xs text-[var(--fg-faint)] hover:text-[var(--fg-muted)]"
        >
          End demo (for testing)
        </button>
      </div>
    );
  }

  return (
    <div
      className={
        compact
          ? 'rounded-md border border-[var(--border)] bg-[var(--card)] px-4 py-4'
          : 'rounded-md border border-[var(--border)] bg-[var(--card)] p-5 shadow-[var(--shadow-soft)] sm:p-6'
      }
    >
      <p className="stamp mb-2 w-fit">Pro</p>
      <h2 className="font-display text-xl font-semibold text-[var(--fg)]">
        Jumble Pro — solver-only, no spoilers
      </h2>
      <p className="mt-2 text-sm text-[var(--fg-muted)]">
        We never publish copyrighted puzzle answers. Pro members get a daily reminder on their
        phone, then enter today&apos;s scrambled letters for instant, ranked solutions.
      </p>

      <ul className="mt-4 space-y-2 text-sm text-[var(--fg-muted)]">
        {PRO_FEATURES.map((feature) => (
          <li key={feature} className="flex gap-2">
            <span className="text-accent" aria-hidden="true">
              ✓
            </span>
            {feature}
          </li>
        ))}
      </ul>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={enableProDemo}
          className="rounded-sm bg-accent px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
        >
          Try Pro free (demo)
        </button>
        <span className="text-sm text-[var(--fg-faint)]">
          ${proPricing.monthly}/mo · ${proPricing.yearly}/yr when billing launches
        </span>
      </div>

      <p className="mt-3 text-xs text-[var(--fg-faint)]">
        Demo mode stores Pro status locally on your device.{' '}
        <Link href="/tools/jumble-solver/today" className="text-accent hover:text-accent-hover">
          Open Today&apos;s Jumble →
        </Link>
      </p>
    </div>
  );
}
