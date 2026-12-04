// @ts-check
import { defineConfig } from 'astro/config';
import preact from '@astrojs/preact';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const rootDir = dirname(fileURLToPath(import.meta.url));

// Real per-page lastmod (plan golden rule): each sitemap URL takes the
// newest modification time among its page file and its content/data
// source files. No shared fake build date.
const lastmodSources = {
  '/': ['src/pages/index.astro', 'src/content/fontes.ts', 'src/content/fontes-upgrades.ts'],
  '/emojis-para-copiar': ['src/pages/emojis-para-copiar.astro', 'src/lib/emoji-data.ts'],
  '/gerador-de-bio-instagram': ['src/pages/gerador-de-bio-instagram.astro', 'src/content/bio.ts'],
  '/gerador-de-legendas': ['src/pages/gerador-de-legendas.astro', 'src/content/legendas.ts'],
  '/gerador-de-nomes-instagram': ['src/pages/gerador-de-nomes-instagram.astro', 'src/content/nomes.ts'],
  '/gerador-de-apelidos': ['src/pages/gerador-de-apelidos.astro', 'src/content/apelidos.ts'],
  '/gerador-de-hashtags': ['src/pages/gerador-de-hashtags.astro', 'src/content/hashtags.ts', 'src/lib/hashtag-data.ts'],
  '/frases-para-bio-do-instagram': ['src/pages/frases-para-bio-do-instagram.astro', 'src/content/frases.ts', 'src/lib/frases-data.ts'],
  '/espaco-invisivel': ['src/pages/espaco-invisivel.astro', 'src/content/espaco.ts'],
  '/nicks-para-free-fire': ['src/pages/nicks-para-free-fire.astro', 'src/content/nicks.ts', 'src/lib/nicks-data.ts'],
  '/simbolos-para-nick-e-bio': ['src/pages/simbolos-para-nick-e-bio.astro', 'src/content/simbolos.ts', 'src/lib/simbolos-data.ts'],
  '/sobre': ['src/pages/sobre.astro'],
  '/contato': ['src/pages/contato.astro'],
  '/politica-de-privacidade': ['src/pages/politica-de-privacidade.astro'],
  '/termos-de-uso': ['src/pages/termos-de-uso.astro'],
};

function lastmodFor(pathname) {
  const files = lastmodSources[pathname];
  if (!files) return undefined;
  let newest = 0;
  for (const file of files) {
    try {
      newest = Math.max(newest, statSync(join(rootDir, file)).mtimeMs);
    } catch {
      // Missing source file: ignore it, other sources still count.
    }
  }
  return newest ? new Date(newest).toISOString() : undefined;
}

// URL parity with the Next.js source: pages are emitted as flat .html files
// (build.format: 'file') so Cloudflare Pages serves /emojis-para-copiar
// with NO trailing slash, exactly like the current live site and sitemap.
export default defineConfig({
  site: 'https://fontesig.com',
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [
    preact(),
    sitemap({
      // Decisão do shabi (3 dez 2026): só /sobre e /contato indexáveis
      // entre as páginas de confiança. As páginas legais ficam no ar e
      // linkadas no rodapé, mas fora do sitemap e com noindex, follow.
      filter(page) {
        const pathname = new URL(page).pathname.replace(/\/$/, '') || '/';
        return pathname !== '/politica-de-privacidade' && pathname !== '/termos-de-uso';
      },
      serialize(item) {
        const pathname = new URL(item.url).pathname.replace(/\/$/, '') || '/';
        const lastmod = lastmodFor(pathname);
        if (lastmod) item.lastmod = lastmod;
        return item;
      },
    }),
  ],
  vite: { plugins: [tailwindcss()] },
});
