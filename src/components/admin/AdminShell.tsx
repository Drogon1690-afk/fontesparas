'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { siteConfig } from '@/lib/constants';

const navItems = [
  { href: '/admin', label: 'Dashboard', icon: '📊', exact: true },
  { href: '/admin/articles', label: 'Artigos', icon: '📝', exact: false },
  { href: '/admin/seo-urls', label: 'SEO URLs', icon: '🔗', exact: false },
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  async function handleLogout() {
    await fetch('/api/admin/logout', { method: 'POST' });
    router.push('/admin/login');
  }

  return (
    <div className="flex min-h-screen bg-[var(--bg)]">
      {/* Sidebar */}
      <aside className="w-56 shrink-0 border-r border-[var(--border)] bg-[var(--card)] flex flex-col">
        <div className="px-4 py-5 border-b border-[var(--border)]">
          <Link href="/" className="flex items-center gap-2 text-[var(--fg)] no-underline">
            <span className="text-xl">✍️</span>
            <span className="font-bold text-sm">{siteConfig.name}</span>
          </Link>
          <p className="mt-0.5 text-xs text-[var(--fg-faint)]">Admin Panel</p>
        </div>

        <nav className="flex-1 px-2 py-4 space-y-0.5">
          {navItems.map(item => {
            const active = item.exact ? pathname === item.href : pathname.startsWith(item.href) && !(item.exact && pathname !== item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  active
                    ? 'bg-[var(--color-accent)] text-white'
                    : 'text-[var(--fg-muted)] hover:bg-[var(--bg)] hover:text-[var(--fg)]'
                }`}
              >
                <span>{item.icon}</span>
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="px-2 py-4 border-t border-[var(--border)]">
          <Link
            href="/"
            className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-[var(--fg-muted)] hover:bg-[var(--bg)] hover:text-[var(--fg)] transition-colors"
          >
            <span>🌐</span>
            Ver site
          </Link>
          <button
            onClick={handleLogout}
            className="mt-0.5 flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-[var(--fg-muted)] hover:bg-red-500/10 hover:text-red-500 transition-colors"
          >
            <span>🚪</span>
            Sair
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-auto">
        {children}
      </main>
    </div>
  );
}
