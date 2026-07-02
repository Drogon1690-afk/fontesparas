import Link from 'next/link';
import type { Metadata } from 'next';
import { buildPageMetadata, breadcrumbJsonLd } from '@/lib/seo';
import { JsonLd } from '@/components/JsonLd';
import { siteConfig } from '@/lib/constants';

export const metadata: Metadata = buildPageMetadata({
  title: `Sobre Nós | ${siteConfig.name}`,
  description: 'Conheça o Fontes Para Instagram, a plataforma gratuita de ferramentas para Instagram: gerador de fontes, bio, legendas, nomes, apelidos, emojis e hashtags.',
  path: '/sobre',
});

export default function SobrePage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([
        { name: 'Início', path: '/' },
        { name: 'Sobre Nós', path: '/sobre' },
      ])} />

      <section className="border-b border-[var(--border)] bg-[var(--card)] py-10">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <nav className="mb-4 flex items-center gap-2 text-sm text-[var(--fg-faint)]">
            <Link href="/" className="hover:text-[var(--color-accent)] transition-colors">Início</Link>
            <span>/</span>
            <span className="text-[var(--fg)]">Sobre Nós</span>
          </nav>
          <h1 className="mb-3 text-3xl font-extrabold text-[var(--fg)] sm:text-4xl">Sobre o {siteConfig.name}</h1>
          <p className="text-[var(--fg-muted)] leading-relaxed">
            A maior plataforma gratuita de ferramentas para Instagram do Brasil.
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 prose prose-sm max-w-none text-[var(--fg-muted)] space-y-4">
          <p>
            O <strong className="text-[var(--fg)]">{siteConfig.name}</strong> nasceu com um objetivo simples: oferecer
            as melhores ferramentas gratuitas para quem quer se destacar no Instagram. Sabemos que criar conteúdo bonito,
            criativo e que engaja não deveria ser complicado nem exigir pagamento — por isso criamos um espaço 100%
            gratuito, sem cadastro e sem complicação.
          </p>
          <p>
            Nossa plataforma conta com o <Link href="/" className="text-[var(--color-accent)] hover:underline">Gerador de Fontes para Instagram</Link>,
            com mais de 500 estilos de letras diferentes para bio, legendas e comentários; o{' '}
            <Link href="/gerador-de-bio-instagram" className="text-[var(--color-accent)] hover:underline">Gerador de Bio com IA</Link>,
            que cria biografias únicas em segundos; o{' '}
            <Link href="/gerador-de-legendas" className="text-[var(--color-accent)] hover:underline">Gerador de Legendas</Link>,
            perfeito para posts e Reels virais; o{' '}
            <Link href="/gerador-de-nomes-instagram" className="text-[var(--color-accent)] hover:underline">Gerador de Nomes</Link>{' '}
            e o <Link href="/gerador-de-apelidos" className="text-[var(--color-accent)] hover:underline">Gerador de Apelidos</Link>,
            para encontrar o nome perfeito para qualquer perfil; além da nossa coleção de{' '}
            <Link href="/emojis-para-copiar" className="text-[var(--color-accent)] hover:underline">Emojis para Copiar e Colar</Link>{' '}
            e do <Link href="/gerador-de-hashtags" className="text-[var(--color-accent)] hover:underline">Gerador de Hashtags</Link>,
            para aumentar o alcance das suas publicações.
          </p>
          <p>
            Trabalhamos constantemente para adicionar novos estilos, ferramentas e conteúdos, sempre ouvindo o feedback
            da nossa comunidade. Se você tem alguma sugestão, entre em contato através da nossa{' '}
            <Link href="/contato" className="text-[var(--color-accent)] hover:underline">página de contato</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
