import type { Metadata } from 'next';
import { buildPageMetadata, faqJsonLd, softwareAppJsonLd } from '@/lib/seo';
import { JsonLd } from '@/components/JsonLd';
import { FontGenerator } from '@/components/tools/FontGenerator';
import { MostUsed } from '@/components/MostUsed';
import { ShareBar } from '@/components/ShareBar';
import { siteConfig } from '@/lib/constants';
import Link from 'next/link';

export const metadata: Metadata = buildPageMetadata({
  title: 'Fontes para Instagram — +900 Letras Copiar e Colar | Fontes IG',
  description:
    'Gerador de fontes para Instagram grátis com +900 estilos. Letras bonitas, cursivas e estéticas para bio, legendas e comentários. Copie e cole sem cadastro!',
  path: '/',
});

const faqs = [
  {
    question: 'Como usar o gerador de fontes para Instagram?',
    answer: 'Digite seu texto no campo acima, escolha o estilo que preferir e clique em "Copiar". Depois cole direto no Instagram, TikTok, WhatsApp ou onde quiser.',
  },
  {
    question: 'As fontes funcionam no Instagram?',
    answer: 'Sim! Usamos caracteres Unicode especiais que funcionam em qualquer plataforma que aceite texto: Instagram, TikTok, WhatsApp, Twitter, bio, legendas e comentários.',
  },
  {
    question: 'Preciso baixar algum aplicativo ou fazer cadastro?',
    answer: 'Não! O Fontes IG é 100% gratuito e funciona direto no navegador. Sem app, sem cadastro, sem limite de uso.',
  },
  {
    question: 'Quantos estilos de fonte estão disponíveis?',
    answer: 'Mais de 900 estilos únicos: cursivas, góticas, negrito, itálico, estético, bubble, emoji, fancy, vaporwave, y2k, aesthetic e muito mais. Novos estilos são adicionados regularmente.',
  },
  {
    question: 'Posso usar as fontes na bio do Instagram?',
    answer: 'Sim! Nossas fontes funcionam perfeitamente na bio, no nome de usuário, nas legendas, comentários e stories do Instagram.',
  },
  {
    question: 'Por que as letras aparecem diferentes no Instagram?',
    answer: 'Usamos caracteres do alfabeto Unicode (letras matemáticas especiais) que qualquer dispositivo pode exibir, por isso parecem fontes diferentes mas são na verdade caracteres de texto comuns.',
  },
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd data={softwareAppJsonLd({ name: 'Gerador de Fontes para Instagram', description: 'Gerador gratuito com +900 estilos de fontes para Instagram. Copie e cole letras bonitas na bio, legendas e comentários.', url: 'https://fontesig.com/' })} />

      {/* Hero */}
      <section className="hero-gradient border-b border-[var(--border)] py-10 sm:py-14">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[var(--color-accent)]/30 bg-[var(--color-accent)]/10 px-4 py-1.5 text-sm font-medium text-[var(--color-accent)]">
            🔥 Mais de 900 estilos disponíveis — 100% grátis
          </div>
          <h1 className="mb-4 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl text-[var(--fg)]">
            Gerador de{' '}
            <span className="gradient-text">Fontes para Instagram</span>
          </h1>
          <p className="mx-auto mb-3 max-w-2xl text-base text-[var(--fg-muted)] leading-relaxed">
            Digite seu texto e copie +900 letras bonitas para bio, legendas e comentários.
            Letras cursivas, góticas, estéticas, emojis e muito mais — <strong>copiar e colar</strong> em segundos!
          </p>
          <p className="mx-auto mb-6 max-w-xl text-sm text-[var(--fg-faint)]">
            Funciona no Instagram, TikTok, WhatsApp e qualquer rede social — sem app, sem cadastro.
          </p>
        </div>
      </section>

      {/* MAIN TOOL — Font Generator */}
      <section className="py-8">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <FontGenerator />
        </div>
      </section>

      {/* Other Tools */}
      <section className="border-t border-[var(--border)] bg-[var(--card)] py-12">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <h2 className="mb-2 text-center text-2xl font-bold text-[var(--fg)]">Mais Ferramentas para Instagram</h2>
          <p className="mb-8 text-center text-sm text-[var(--fg-muted)]">Tudo que você precisa para arrasar nas redes sociais</p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              { href: '/gerador-de-bio-instagram', icon: '🤖', title: 'Gerador de Bio', desc: 'Bio bonita e criativa para o Instagram. Estilos: estético, engraçado, profissional e viral.', badge: 'Novo' },
              { href: '/gerador-de-legendas', icon: '📸', title: 'Gerador de Legendas', desc: 'Legendas virais para fotos e reels. Copie e cole direto no Instagram.', badge: 'Popular' },
              { href: '/gerador-de-nomes-instagram', icon: '✨', title: 'Gerador de Nomes', desc: 'Nomes criativos e únicos para o seu perfil do Instagram.', badge: 'Grátis' },
              { href: '/gerador-de-apelidos', icon: '😄', title: 'Gerador de Apelidos', desc: 'Apelidos fofos, engraçados e estéticos para qualquer nome.', badge: 'Grátis' },
              { href: '/emojis-para-copiar', icon: '😍', title: 'Emojis para Copiar', desc: 'Centenas de emojis prontos para copiar e colar em qualquer rede social.', badge: 'Grátis' },
              { href: '/gerador-de-hashtags', icon: '🏷️', title: 'Gerador de Hashtags', desc: 'Hashtags por nicho para aumentar seu alcance no Instagram.', badge: 'Novo' },
            ].map(tool => (
              <Link
                key={tool.href}
                href={tool.href}
                className="flex flex-col gap-2 rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-5 no-underline hover:border-[var(--color-accent)] transition-colors group"
              >
                <div className="flex items-center justify-between">
                  <span className="text-3xl">{tool.icon}</span>
                  <span className="rounded-full bg-[var(--color-accent)]/15 px-2 py-0.5 text-xs font-bold text-[var(--color-accent)]">{tool.badge}</span>
                </div>
                <h3 className="font-semibold text-[var(--fg)] group-hover:text-[var(--color-accent)] transition-colors">{tool.title}</h3>
                <p className="text-sm text-[var(--fg-faint)]">{tool.desc}</p>
                <span className="mt-auto text-sm font-medium text-[var(--color-accent)]">Acessar →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-12">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <h2 className="mb-8 text-center text-2xl font-bold text-[var(--fg)]">Como Usar as Fontes para Instagram?</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {[
              { icon: '⌨️', title: '1. Digite o texto', desc: 'Insira seu nome, frase, bio ou legenda no campo acima' },
              { icon: '✨', title: '2. Escolha o estilo', desc: '+900 estilos únicos aparecem instantaneamente para você escolher' },
              { icon: '📋', title: '3. Copie e cole', desc: 'Clique em Copiar e cole direto no seu Instagram, WhatsApp ou TikTok' },
            ].map(item => (
              <div key={item.title} className="text-center">
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--color-accent)]/10 text-2xl">
                  {item.icon}
                </div>
                <h3 className="mb-1 font-semibold text-[var(--fg)]">{item.title}</h3>
                <p className="text-sm text-[var(--fg-faint)]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SEO Content */}
      <section className="border-t border-[var(--border)] bg-[var(--card)] py-12">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h2 className="mb-4 text-2xl font-bold text-[var(--fg)]">Letras Bonitas para Copiar e Colar — {siteConfig.name}</h2>
          <div className="prose prose-sm max-w-none text-[var(--fg-muted)] space-y-3">
            <p>
              O <strong className="text-[var(--fg)]">Fontes IG</strong> é o melhor gerador de <strong className="text-[var(--fg)]">fontes para Instagram</strong> grátis do Brasil.
              Com mais de 900 estilos de <strong className="text-[var(--fg)]">letras diferentes</strong>, você transforma qualquer texto em algo único e estético para usar na sua bio, legendas, nomes e comentários.
            </p>
            <p>
              Nossa ferramenta de <strong className="text-[var(--fg)]">converter letras</strong> usa caracteres Unicode especiais — os mesmos que grandes criadores de conteúdo usam para
              deixar o perfil mais bonito. As <strong className="text-[var(--fg)]">letras cursivas</strong>, góticas, em negrito e estéticas funcionam em qualquer dispositivo.
            </p>
            <p>
              Diferente de outros sites, o Fontes IG oferece <strong className="text-[var(--fg)]">letras bonitas copiar e colar</strong> com filtros por categoria,
              busca por estilo, modo escuro e compatibilidade total com mobile. Tudo isso sem precisar de cadastro ou instalar aplicativo.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {['Fontes Cursivas', 'Letras Góticas', 'Bio Bonita', 'Letras Estéticas', 'Letras Diferentes', 'Copiar e Colar', 'Bubble Letters', 'Letras Fancy', 'Vaporwave', 'Y2K Fonts'].map(tag => (
              <span key={tag} className="rounded-full border border-[var(--border)] px-3 py-1 text-xs text-[var(--fg-muted)]">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      <MostUsed />

      {/* Long-form informational content with interlinking */}
      <section className="py-12">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 prose prose-sm max-w-none text-[var(--fg-muted)] space-y-4">
          <h2 className="text-2xl font-bold text-[var(--fg)]">
            Tudo Sobre Fontes para Instagram: Guia Completo
          </h2>
          <p>
            As <strong className="text-[var(--fg)]">fontes para Instagram</strong> se tornaram indispensáveis para quem
            quer se destacar no feed. Como o Instagram não oferece uma opção nativa para mudar a fonte da bio ou das
            legendas, ferramentas como o {siteConfig.name} usam caracteres <strong className="text-[var(--fg)]">Unicode</strong> —
            símbolos especiais que se parecem com letras estilizadas, mas que na verdade são caracteres de texto padrão
            aceitos por qualquer dispositivo. É por isso que você consegue copiar uma fonte cursiva ou gótica e colar
            direto na sua bio, sem precisar instalar nenhum aplicativo.
          </p>
          <p>
            Uma bio bem escrita combina <strong className="text-[var(--fg)]">letras diferentes</strong> com uma
            mensagem clara sobre quem você é. Se você não sabe por onde começar, experimente o nosso{' '}
            <Link href="/gerador-de-bio-instagram" className="text-[var(--color-accent)] hover:underline">Gerador de Bio com IA</Link>{' '}
            para criar frases únicas, e depois aplique uma das <strong className="text-[var(--fg)]">fontes estéticas</strong>{' '}
            geradas aqui em cima para deixar tudo ainda mais bonito.
          </p>
          <p>
            Além da bio, as fontes diferentes funcionam muito bem em legendas de posts e Reels. Combine com o nosso{' '}
            <Link href="/gerador-de-legendas" className="text-[var(--color-accent)] hover:underline">Gerador de Legendas com IA</Link>{' '}
            para criar textos virais, adicione um toque especial com{' '}
            <Link href="/emojis-para-copiar" className="text-[var(--color-accent)] hover:underline">emojis para copiar e colar</Link>{' '}
            e finalize com hashtags relevantes usando nosso{' '}
            <Link href="/gerador-de-hashtags" className="text-[var(--color-accent)] hover:underline">Gerador de Hashtags</Link>{' '}
            para aumentar o alcance da publicação.
          </p>
          <p>
            Está criando um perfil novo e precisa de um nome de usuário criativo? Nosso{' '}
            <Link href="/gerador-de-nomes-instagram" className="text-[var(--color-accent)] hover:underline">Gerador de Nomes para Instagram</Link>{' '}
            sugere opções únicas baseadas no seu nicho, e o{' '}
            <Link href="/gerador-de-apelidos" className="text-[var(--color-accent)] hover:underline">Gerador de Apelidos</Link>{' '}
            ajuda a encontrar o apelido perfeito para amigos, grupos ou para a bio.
          </p>
          <p>
            Todas as nossas ferramentas são <strong className="text-[var(--fg)]">100% gratuitas</strong>, funcionam
            direto no navegador, sem necessidade de cadastro, e são atualizadas regularmente com novos estilos e
            recursos com base no feedback da nossa comunidade.
          </p>
        </div>
      </section>

      <section className="py-8">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <p className="text-sm text-[var(--fg-muted)] leading-relaxed">
            As fontes estilizadas usam o padrão Unicode. Saiba mais sobre como funciona no site oficial do{' '}
            <a href="https://home.unicode.org/" target="_blank" rel="noopener noreferrer" className="text-[var(--color-accent)] hover:underline">Unicode Consortium</a>.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-12">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h2 className="mb-8 text-center text-2xl font-bold text-[var(--fg)]">Perguntas Frequentes</h2>
          <div className="flex flex-col gap-4">
            {faqs.map(faq => (
              <div key={faq.question} className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5">
                <h3 className="mb-2 font-semibold text-[var(--fg)]">{faq.question}</h3>
                <p className="text-sm text-[var(--fg-muted)] leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ShareBar title="Gerador de Fontes para Instagram | Fontes IG" />
    </>
  );
}
