import Link from 'next/link';
import type { Metadata } from 'next';
import { buildPageMetadata, breadcrumbJsonLd } from '@/lib/seo';
import { JsonLd } from '@/components/JsonLd';
import { siteConfig } from '@/lib/constants';

export const metadata: Metadata = buildPageMetadata({
  title: `Termos de Uso | ${siteConfig.name}`,
  description: 'Termos e condições de uso do Fontes IG. Leia antes de utilizar nossas ferramentas gratuitas.',
  path: '/termos-de-uso',
});

export default function TermosPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([
        { name: 'Início', path: '/' },
        { name: 'Termos de Uso', path: '/termos-de-uso' },
      ])} />

      <section className="border-b border-[var(--border)] bg-[var(--card)] py-10">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <nav className="mb-4 flex items-center gap-2 text-sm text-[var(--fg-faint)]">
            <Link href="/" className="hover:text-[var(--color-accent)] transition-colors">Início</Link>
            <span>/</span>
            <span className="text-[var(--fg)]">Termos de Uso</span>
          </nav>
          <h1 className="mb-3 text-3xl font-extrabold text-[var(--fg)] sm:text-4xl">Termos de Uso</h1>
          <p className="text-sm text-[var(--fg-faint)]">Última atualização: julho de 2026</p>
        </div>
      </section>

      <section className="py-12">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 prose prose-sm max-w-none text-[var(--fg-muted)] space-y-5">
          <p>
            Ao acessar e usar o <strong className="text-[var(--fg)]">{siteConfig.name}</strong> ({siteConfig.url}),
            você concorda com os termos e condições descritos abaixo.
          </p>

          <h2 className="text-xl font-bold text-[var(--fg)]">1. Uso do serviço</h2>
          <p>
            O {siteConfig.name} oferece ferramentas gratuitas para criação de conteúdo para o Instagram, incluindo o{' '}
            <Link href="/" className="text-[var(--color-accent)] hover:underline">Gerador de Fontes</Link>,{' '}
            <Link href="/gerador-de-bio-instagram" className="text-[var(--color-accent)] hover:underline">Gerador de Bio</Link>,{' '}
            <Link href="/gerador-de-legendas" className="text-[var(--color-accent)] hover:underline">Gerador de Legendas</Link>,{' '}
            <Link href="/gerador-de-nomes-instagram" className="text-[var(--color-accent)] hover:underline">Gerador de Nomes</Link>,{' '}
            <Link href="/gerador-de-apelidos" className="text-[var(--color-accent)] hover:underline">Gerador de Apelidos</Link>,{' '}
            <Link href="/emojis-para-copiar" className="text-[var(--color-accent)] hover:underline">Emojis para Copiar</Link> e{' '}
            <Link href="/gerador-de-hashtags" className="text-[var(--color-accent)] hover:underline">Gerador de Hashtags</Link>.
            Essas ferramentas são de uso livre, gratuito e não exigem cadastro.
          </p>

          <h2 className="text-xl font-bold text-[var(--fg)]">2. Responsabilidade do usuário</h2>
          <p>
            Você é responsável pelo conteúdo gerado e publicado usando nossas ferramentas. O {siteConfig.name} não se
            responsabiliza pelo uso indevido do conteúdo gerado, incluindo textos, nomes, bios ou hashtags que
            violem as diretrizes de qualquer rede social.
          </p>

          <h2 className="text-xl font-bold text-[var(--fg)]">3. Conteúdo gerado por IA</h2>
          <p>
            Algumas ferramentas utilizam inteligência artificial para gerar sugestões de texto. Esse conteúdo é
            gerado automaticamente e pode não ser sempre preciso ou adequado a todos os contextos — recomendamos
            revisar o conteúdo antes de publicá-lo.
          </p>

          <h2 className="text-xl font-bold text-[var(--fg)]">4. Propriedade intelectual</h2>
          <p>
            O design, código-fonte e identidade visual do {siteConfig.name} são de propriedade da plataforma.
            O conteúdo gerado pelas ferramentas (fontes, bios, legendas, etc.) é de uso livre pelo usuário.
          </p>

          <h2 className="text-xl font-bold text-[var(--fg)]">5. Disponibilidade do serviço</h2>
          <p>
            Nos esforçamos para manter o site disponível 24 horas por dia, mas não garantimos disponibilidade
            ininterrupta. Manutenções e atualizações podem causar indisponibilidade temporária.
          </p>

          <h2 className="text-xl font-bold text-[var(--fg)]">6. Alterações nos termos</h2>
          <p>
            Estes termos podem ser atualizados a qualquer momento. O uso contínuo do site após alterações
            representa a aceitação dos novos termos.
          </p>

          <h2 className="text-xl font-bold text-[var(--fg)]">7. Contato</h2>
          <p>
            Dúvidas sobre estes termos podem ser enviadas pela nossa{' '}
            <Link href="/contato" className="text-[var(--color-accent)] hover:underline">página de contato</Link>.
            Consulte também nossa{' '}
            <Link href="/politica-de-privacidade" className="text-[var(--color-accent)] hover:underline">Política de Privacidade</Link>{' '}
            e a página{' '}
            <Link href="/sobre" className="text-[var(--color-accent)] hover:underline">Sobre Nós</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
