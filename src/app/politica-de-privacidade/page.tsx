import Link from 'next/link';
import type { Metadata } from 'next';
import { buildPageMetadata, breadcrumbJsonLd } from '@/lib/seo';
import { JsonLd } from '@/components/JsonLd';
import { siteConfig } from '@/lib/constants';

export const metadata: Metadata = buildPageMetadata({
  title: `Política de Privacidade | ${siteConfig.name}`,
  description: 'Política de privacidade do Fontes IG: como coletamos, usamos e protegemos os dados dos usuários.',
  path: '/politica-de-privacidade',
  noIndex: false,
});

export default function PrivacidadePage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([
        { name: 'Início', path: '/' },
        { name: 'Política de Privacidade', path: '/politica-de-privacidade' },
      ])} />

      <section className="border-b border-[var(--border)] bg-[var(--card)] py-10">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <nav className="mb-4 flex items-center gap-2 text-sm text-[var(--fg-faint)]">
            <Link href="/" className="hover:text-[var(--color-accent)] transition-colors">Início</Link>
            <span>/</span>
            <span className="text-[var(--fg)]">Política de Privacidade</span>
          </nav>
          <h1 className="mb-3 text-3xl font-extrabold text-[var(--fg)] sm:text-4xl">Política de Privacidade</h1>
          <p className="text-sm text-[var(--fg-faint)]">Última atualização: julho de 2026</p>
        </div>
      </section>

      <section className="py-12">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 prose prose-sm max-w-none text-[var(--fg-muted)] space-y-5">
          <p>
            Esta Política de Privacidade descreve como o <strong className="text-[var(--fg)]">{siteConfig.name}</strong>{' '}
            ({siteConfig.url}) coleta, usa e protege as informações dos visitantes do site.
          </p>

          <h2 className="text-xl font-bold text-[var(--fg)]">1. Dados que coletamos</h2>
          <p>
            Nossas ferramentas — como o Gerador de Fontes, Gerador de Bio, Gerador de Legendas, Gerador de Nomes,
            Gerador de Apelidos, Emojis para Copiar e Gerador de Hashtags — funcionam inteiramente no seu navegador
            ou por meio de requisições anônimas aos nossos servidores. Não exigimos cadastro, login ou informações
            pessoais para usar qualquer ferramenta do site.
          </p>
          <p>
            Podemos coletar dados anônimos de navegação (como páginas visitadas, tipo de dispositivo e localização
            aproximada) por meio de ferramentas de analytics, com o objetivo de melhorar a experiência do usuário.
          </p>

          <h2 className="text-xl font-bold text-[var(--fg)]">2. Cookies</h2>
          <p>
            Utilizamos cookies para lembrar preferências como o tema (claro/escuro) e para fins estatísticos.
            Você pode desativar os cookies nas configurações do seu navegador a qualquer momento.
          </p>

          <h2 className="text-xl font-bold text-[var(--fg)]">3. Ferramentas de IA</h2>
          <p>
            Ferramentas como o Gerador de Bio e o Gerador de Legendas utilizam inteligência artificial para gerar
            conteúdo com base no texto que você digita. Esse texto é processado para gerar a resposta, mas não é
            armazenado permanentemente nem associado à sua identidade.
          </p>

          <h2 className="text-xl font-bold text-[var(--fg)]">4. Compartilhamento de dados</h2>
          <p>
            Não vendemos nem compartilhamos dados pessoais com terceiros para fins de marketing. Podemos utilizar
            serviços de terceiros (como provedores de hospedagem e analytics) que possuem suas próprias políticas
            de privacidade.
          </p>

          <h2 className="text-xl font-bold text-[var(--fg)]">5. Seus direitos</h2>
          <p>
            Você pode entrar em contato conosco a qualquer momento pela nossa{' '}
            <Link href="/contato" className="text-[var(--color-accent)] hover:underline">página de contato</Link>{' '}
            para esclarecer dúvidas sobre esta política ou solicitar informações sobre dados eventualmente coletados.
          </p>

          <h2 className="text-xl font-bold text-[var(--fg)]">6. Alterações nesta política</h2>
          <p>
            Esta política pode ser atualizada periodicamente. Recomendamos revisitar esta página de tempos em tempos
            para se manter informado sobre eventuais mudanças.
          </p>

          <p className="mt-6 text-sm">
            Consulte também nossos{' '}
            <Link href="/termos-de-uso" className="text-[var(--color-accent)] hover:underline">Termos de Uso</Link>{' '}
            e a página{' '}
            <Link href="/sobre" className="text-[var(--color-accent)] hover:underline">Sobre Nós</Link>{' '}
            para conhecer melhor a plataforma.
          </p>
        </div>
      </section>
    </>
  );
}
