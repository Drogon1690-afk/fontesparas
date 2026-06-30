'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/outreach', label: 'Dashboard', icon: 'grid' },
  { href: '/outreach/campaigns', label: 'Campaigns', icon: 'megaphone' },
  { href: '/outreach/leads', label: 'Leads', icon: 'users' },
  { href: '/outreach/inbox', label: 'Inbox', icon: 'inbox' },
  { href: '/outreach/schedule', label: 'Schedule', icon: 'clock' },
  { href: '/outreach/templates', label: 'Templates', icon: 'file' },
  { href: '/outreach/analytics', label: 'Analytics', icon: 'chart' },
  { href: '/outreach/accounts', label: 'Accounts', icon: 'mail' },
] as const;

function NavIcon({ name }: { name: string }) {
  const props = { width: 18, height: 18, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': true as const };
  switch (name) {
    case 'grid':
      return (
        <svg {...props}>
          <rect x="3" y="3" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="1.5" />
          <rect x="14" y="3" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="1.5" />
          <rect x="3" y="14" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="1.5" />
          <rect x="14" y="14" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case 'megaphone':
      return (
        <svg {...props}>
          <path d="M4 10v4M7 8l10-4v16l-10-4H5a1 1 0 01-1-1V9a1 1 0 011-1h2z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      );
    case 'users':
      return (
        <svg {...props}>
          <circle cx="9" cy="7" r="3" stroke="currentColor" strokeWidth="1.5" />
          <path d="M3 19c0-3 2.5-5 6-5s6 2 6 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="17" cy="8" r="2" stroke="currentColor" strokeWidth="1.5" />
          <path d="M15 19c0-2 1.5-3.5 4-3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'inbox':
      return (
        <svg {...props}>
          <path d="M4 6h16v12H4z" stroke="currentColor" strokeWidth="1.5" />
          <path d="M4 13h4l2 3h4l2-3h4" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      );
    case 'clock':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
          <path d="M12 7v5l3 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'file':
      return (
        <svg {...props}>
          <path d="M8 4h8l4 4v12H8z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M16 4v4h4" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case 'chart':
      return (
        <svg {...props}>
          <path d="M4 19V9M10 19V5M16 19v-7M22 19V3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'mail':
      return (
        <svg {...props}>
          <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
          <path d="M3 7l9 6 9-6" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    default:
      return null;
  }
}

export function OutreachShell({
  title,
  description,
  actions,
  children,
}: {
  title: string;
  description?: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[var(--bg)]">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8 sm:px-6 lg:flex-row lg:px-8">
        <aside className="lg:w-56 lg:shrink-0">
          <div className="sticky top-20">
            <p className="stamp mb-4 w-fit">Outreach</p>
            <nav className="flex flex-row gap-1 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0" aria-label="Outreach navigation">
              {navItems.map((item) => {
                const active =
                  item.href === '/outreach'
                    ? pathname === '/outreach'
                    : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      'flex shrink-0 items-center gap-2.5 rounded-md px-3 py-2 text-sm font-medium transition-colors',
                      active
                        ? 'bg-accent/10 text-accent'
                        : 'text-[var(--fg-muted)] hover:bg-[var(--card)] hover:text-[var(--fg)]',
                    )}
                    aria-current={active ? 'page' : undefined}
                  >
                    <NavIcon name={item.icon} />
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>
        </aside>

        <div className="min-w-0 flex-1">
          <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h1 className="font-display text-3xl font-semibold text-[var(--fg)]">{title}</h1>
              {description && (
                <p className="mt-2 max-w-2xl text-[var(--fg-muted)]">{description}</p>
              )}
            </div>
            {actions && <div className="flex shrink-0 flex-wrap gap-2">{actions}</div>}
          </header>
          {children}
        </div>
      </div>
    </div>
  );
}

export function StatCard({
  label,
  value,
  sub,
  trend,
}: {
  label: string;
  value: string | number;
  sub?: string;
  trend?: 'up' | 'down' | 'neutral';
}) {
  return (
    <div className="rounded-lg border border-[var(--border)] bg-[var(--card)] p-5 shadow-soft">
      <p className="text-xs font-semibold tracking-wide text-[var(--fg-faint)] uppercase">{label}</p>
      <p className="mt-2 font-display text-3xl font-semibold text-[var(--fg)]">{value}</p>
      {(sub || trend) && (
        <p
          className={cn(
            'mt-1 text-sm',
            trend === 'up' && 'text-emerald-600 dark:text-emerald-400',
            trend === 'down' && 'text-accent',
            !trend && 'text-[var(--fg-muted)]',
          )}
        >
          {sub}
        </p>
      )}
    </div>
  );
}

export function Badge({
  children,
  variant = 'default',
}: {
  children: React.ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'muted';
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-sm px-2 py-0.5 text-xs font-semibold',
        variant === 'default' && 'bg-accent/10 text-accent',
        variant === 'success' && 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400',
        variant === 'warning' && 'bg-amber-500/10 text-amber-700 dark:text-amber-400',
        variant === 'danger' && 'bg-red-500/10 text-red-700 dark:text-red-400',
        variant === 'muted' && 'bg-[var(--border)]/50 text-[var(--fg-muted)]',
      )}
    >
      {children}
    </span>
  );
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md';
}) {
  return (
    <button
      type="button"
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-md font-medium transition-colors disabled:opacity-50',
        size === 'sm' && 'px-3 py-1.5 text-sm',
        size === 'md' && 'px-4 py-2 text-sm',
        variant === 'primary' && 'bg-accent text-white hover:bg-accent-hover',
        variant === 'secondary' && 'border border-[var(--border)] bg-[var(--card)] text-[var(--fg)] hover:bg-[var(--border)]/30',
        variant === 'ghost' && 'text-[var(--fg-muted)] hover:bg-[var(--card)] hover:text-[var(--fg)]',
        variant === 'danger' && 'bg-red-600 text-white hover:bg-red-700',
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export function EmptyState({ title, description }: { title: string; description: string }) {
  return (
    <div className="rounded-lg border border-dashed border-[var(--border)] bg-[var(--card)]/50 px-6 py-16 text-center">
      <p className="font-display text-lg font-semibold text-[var(--fg)]">{title}</p>
      <p className="mt-2 text-sm text-[var(--fg-muted)]">{description}</p>
    </div>
  );
}

export function Modal({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <button
        type="button"
        className="absolute inset-0 bg-black/40"
        aria-label="Close dialog"
        onClick={onClose}
      />
      <div className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-lg border border-[var(--border)] bg-[var(--card)] p-6 shadow-lift">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-xl font-semibold text-[var(--fg)]">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-sm p-1 text-[var(--fg-muted)] hover:bg-[var(--border)]/30"
            aria-label="Close"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function Input({
  label,
  className,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { label?: string }) {
  return (
    <label className="block">
      {label && <span className="mb-1.5 block text-sm font-medium text-[var(--fg-muted)]">{label}</span>}
      <input
        className={cn(
          'w-full rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--fg)] placeholder:text-[var(--fg-faint)] focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent',
          className,
        )}
        {...props}
      />
    </label>
  );
}

export function Textarea({
  label,
  className,
  ...props
}: React.TextareaHTMLAttributes<HTMLTextAreaElement> & { label?: string }) {
  return (
    <label className="block">
      {label && <span className="mb-1.5 block text-sm font-medium text-[var(--fg-muted)]">{label}</span>}
      <textarea
        className={cn(
          'w-full rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--fg)] placeholder:text-[var(--fg-faint)] focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent',
          className,
        )}
        {...props}
      />
    </label>
  );
}

export function Select({
  label,
  className,
  children,
  ...props
}: React.SelectHTMLAttributes<HTMLSelectElement> & { label?: string }) {
  return (
    <label className="block">
      {label && <span className="mb-1.5 block text-sm font-medium text-[var(--fg-muted)]">{label}</span>}
      <select
        className={cn(
          'w-full rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--fg)] focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent',
          className,
        )}
        {...props}
      >
        {children}
      </select>
    </label>
  );
}
