import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-lg flex-col items-center justify-center px-4 py-20 text-center">
      <div className="mb-4 text-6xl">🔍</div>
      <h1 className="text-4xl font-bold text-[var(--fg)]">Página não encontrada</h1>
      <p className="mt-4 text-[var(--fg-muted)]">
        A página que você procura não existe. Que tal explorar nossas ferramentas?
      </p>
      <nav className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="rounded-xl bg-[var(--color-accent)] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[var(--color-accent-hover)]"
        >
          Início
        </Link>
        <Link
          href="/gerador-de-fontes"
          className="rounded-xl border border-[var(--border)] px-6 py-2.5 text-sm font-medium text-[var(--fg)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
        >
          Gerador de Fontes
        </Link>
        <Link
          href="/gerador-de-bio-instagram"
          className="rounded-xl border border-[var(--border)] px-6 py-2.5 text-sm font-medium text-[var(--fg)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
        >
          Bio Instagram
        </Link>
      </nav>
    </div>
  );
}
