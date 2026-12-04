import { useState } from 'preact/hooks';

// ShareBar reposicionado (decisão do shabi, 3 dez 2026): saiu do fim da
// página (área do rodapé) e virou uma barra lateral de compartilhamento.
// - Desktop (lg+): trilho vertical fixo no lado esquerdo, centralizado
//   na vertical, com os botões em círculo sobre um cartão no esquema rosa.
// - Mobile (<lg): barra fina fixa no rodapé da tela, com os mesmos
//   botões em formato compacto; um padding-bottom no body (só nas
//   páginas com ShareBar) impede que ela cubra o conteúdo do rodapé.
// Funções, redes, URLs e textos de compartilhamento: idênticos aos da
// versão original (WhatsApp, Facebook, Twitter/X e copiar link).
export function ShareBar({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);

  function getUrl() {
    return typeof window !== 'undefined' ? window.location.href : '';
  }

  function share(network: 'whatsapp' | 'facebook' | 'twitter') {
    const url = encodeURIComponent(getUrl());
    const text = encodeURIComponent(title);
    const links: Record<typeof network, string> = {
      whatsapp: `https://wa.me/?text=${text}%20${url}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
      twitter: `https://twitter.com/intent/tweet?text=${text}&url=${url}`,
    };
    window.open(links[network], '_blank', 'noopener,noreferrer,width=600,height=600');
  }

  function copyLink() {
    navigator.clipboard.writeText(getUrl());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  const railBtn =
    'flex h-10 w-10 items-center justify-center rounded-full text-base transition-opacity hover:opacity-90';
  const pillBtn =
    'flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-semibold transition-opacity hover:opacity-90';

  return (
    <>
      <style>{`@media (max-width: 1023.5px) { body { padding-bottom: 60px; } }`}</style>

      {/* Desktop: trilho lateral esquerdo */}
      <div
        className="fixed left-3 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)] p-2 shadow-lift lg:flex xl:left-5"
        role="group"
        aria-label="Compartilhe esta ferramenta"
      >
        <span
          className="text-[10px] font-semibold uppercase tracking-widest text-[var(--fg-faint)]"
          style={{ writingMode: 'vertical-rl' }}
          aria-hidden="true"
        >
          Compartilhe
        </span>
        <button
          onClick={() => share('whatsapp')}
          className={`${railBtn} bg-[#25D366] text-white`}
          title="Compartilhar no WhatsApp"
          aria-label="Compartilhar no WhatsApp"
        >
          💬
        </button>
        <button
          onClick={() => share('facebook')}
          className={`${railBtn} bg-[#1877F2] text-white`}
          title="Compartilhar no Facebook"
          aria-label="Compartilhar no Facebook"
        >
          📘
        </button>
        <button
          onClick={() => share('twitter')}
          className={`${railBtn} bg-black text-white`}
          title="Compartilhar no Twitter"
          aria-label="Compartilhar no Twitter"
        >
          ✕
        </button>
        <button
          onClick={copyLink}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] text-base text-[var(--fg)] transition-colors hover:border-[var(--color-accent)]"
          title={copied ? 'Link copiado!' : 'Copiar link'}
          aria-label={copied ? 'Link copiado!' : 'Copiar link'}
        >
          {copied ? '✓' : '🔗'}
        </button>
      </div>

      {/* Mobile: barra fina fixa na parte inferior */}
      <div
        className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--border)] bg-[var(--card)]/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden"
        role="group"
        aria-label="Compartilhe esta ferramenta"
      >
        <div className="mx-auto flex max-w-xl items-center justify-center gap-2 px-3 py-2">
          <button
            onClick={() => share('whatsapp')}
            className={`${pillBtn} bg-[#25D366] text-white`}
            aria-label="Compartilhar no WhatsApp"
          >
            💬 WhatsApp
          </button>
          <button
            onClick={() => share('facebook')}
            className={`${pillBtn} bg-[#1877F2] text-white`}
            aria-label="Compartilhar no Facebook"
          >
            📘 Facebook
          </button>
          <button
            onClick={() => share('twitter')}
            className={`${pillBtn} bg-black text-white`}
            aria-label="Compartilhar no Twitter"
          >
            ✕ Twitter
          </button>
          <button
            onClick={copyLink}
            className="flex items-center gap-1.5 rounded-full border border-[var(--border)] px-3 py-2 text-xs font-semibold text-[var(--fg)] transition-colors hover:border-[var(--color-accent)]"
            aria-label="Copiar link"
          >
            {copied ? '✓ Copiado!' : '🔗 Copiar'}
          </button>
        </div>
      </div>
    </>
  );
}
