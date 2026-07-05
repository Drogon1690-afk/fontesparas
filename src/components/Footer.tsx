import Link from 'next/link';
import { siteConfig } from '@/lib/constants';
import { Logo } from './Logo';

const toolLinks = [
  { href: '/', label: '✍️ Gerador de Fontes' },
  { href: '/gerador-de-bio-instagram', label: '🤖 Bio para Instagram' },
  { href: '/gerador-de-legendas', label: '📸 Gerador de Legendas' },
  { href: '/gerador-de-nomes-instagram', label: '🎯 Nomes para Instagram' },
  { href: '/gerador-de-apelidos', label: '😄 Gerador de Apelidos' },
  { href: '/emojis-para-copiar', label: '😍 Emojis para Copiar' },
  { href: '/gerador-de-hashtags', label: '🏷️ Gerador de Hashtags' },
];

const infoLinks = [
  { href: '/', label: 'Home' },
  { href: '/sobre', label: 'Sobre Nós' },
  { href: '/contato', label: 'Contato' },
  { href: '/politica-de-privacidade', label: 'Política de Privacidade' },
  { href: '/termos-de-uso', label: 'Termos de Uso' },
  { href: '/artigos', label: 'Artigos' },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--card)] mt-16">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <div className="mb-3">
              <Logo />
            </div>
            <p className="text-sm text-[var(--fg-faint)] leading-relaxed">
              As melhores fontes e ferramentas para Instagram. Grátis, rápido e sem cadastro.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-sm text-[var(--fg)] mb-3 uppercase tracking-wider">Ferramentas</h3>
            <ul className="space-y-2">
              {toolLinks.map(tool => (
                <li key={tool.href}>
                  <Link href={tool.href} className="text-sm text-[var(--fg-muted)] hover:text-[var(--color-accent)] transition-colors">
                    {tool.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-sm text-[var(--fg)] mb-3 uppercase tracking-wider">Conteúdo</h3>
            <ul className="space-y-2">
              {[
                { href: '/artigos/fontes-para-instagram', label: 'Guia de Fontes' },
                { href: '/artigos/bio-para-instagram', label: 'Guia de Bio' },
                { href: '/artigos/legendas-para-instagram', label: 'Guia de Legendas' },
                { href: '/artigos/nomes-para-instagram', label: 'Guia de Nomes' },
                { href: '/artigos/hashtags-para-instagram', label: 'Guia de Hashtags' },
              ].map(item => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm text-[var(--fg-muted)] hover:text-[var(--color-accent)] transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-sm text-[var(--fg)] mb-3 uppercase tracking-wider">Informações</h3>
            <ul className="space-y-2">
              {infoLinks.map(item => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm text-[var(--fg-muted)] hover:text-[var(--color-accent)] transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-[var(--border)] pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[var(--fg-faint)]">
            © {year} {siteConfig.name}. Todos os direitos reservados.
          </p>
          <p className="text-xs text-[var(--fg-faint)]">Feito com ❤️ no Brasil 🇧🇷</p>
        </div>
      </div>
    </footer>
  );
}
