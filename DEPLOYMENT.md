# Deployment Guide — FontesParaIG

## Prerequisites

- Node.js 18 or higher
- npm 9+
- Git
- A Vercel account (recommended) or any Node.js hosting provider

---

## Environment Variables

Create a `.env.local` file at the project root (never commit this file):

```env
# Admin panel — comma-separated user:password pairs
ADMIN_USERS=admin:your_secure_password,editor:another_password

# Anthropic API — for AI bio/caption/name generation
# Falls back to rule-based generation if not set
ANTHROPIC_API_KEY=sk-ant-...

# Optional: public site URL (used in sitemap & canonical tags)
NEXT_PUBLIC_SITE_URL=https://fontesparaig.com.br
```

---

## Local Development

```bash
# 1. Install dependencies
npm install

# 2. Copy the example env file and fill in your values
cp .env.example .env.local   # or create .env.local manually

# 3. Start the development server
npm run dev

# 4. Open http://localhost:3000
```

---

## Build & Test Locally

```bash
npm run build    # TypeScript compile + Next.js build
npm run start    # Start production server on http://localhost:3000
```

---

## Deploy to Vercel (Recommended)

### Option A — Vercel Dashboard (easiest)

1. Push your code to a GitHub (or GitLab / Bitbucket) repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import your repository.
3. Vercel auto-detects Next.js — no framework config needed.
4. Under **Environment Variables**, add:
   - `ADMIN_USERS`
   - `ANTHROPIC_API_KEY`
5. Click **Deploy**.

### Option B — Vercel CLI

```bash
npm install -g vercel

# First deploy (interactive setup)
vercel

# Production deploy
vercel --prod
```

---

## Custom Domain Setup

1. In the Vercel dashboard, open your project → **Settings → Domains**.
2. Add `fontesparaig.com.br` and `www.fontesparaig.com.br`.
3. Vercel shows the DNS records to add. At your domain registrar (e.g. Registro.br, GoDaddy), add:

   | Type  | Name | Value                        |
   |-------|------|------------------------------|
   | A     | @    | 76.76.21.21                  |
   | CNAME | www  | cname.vercel-dns.com         |

4. Wait for DNS propagation (usually 5–30 minutes).
5. Vercel automatically provisions an SSL certificate.

---

## Admin Panel

Visit `https://fontesparaig.com.br/admin` after deploying.

- Log in with the credentials you set in `ADMIN_USERS`.
- **Articles** — create, edit, publish, or delete SEO content articles.
- **SEO URLs** — add 301/302 redirects and canonical URL rules.

Published articles appear at `/artigos/[slug]` and are included in the sitemap.

---

## AI Features

Set `ANTHROPIC_API_KEY` in Vercel environment variables to enable the AI bio, caption, and username generators. Without the key, they fall back to high-quality rule-based suggestions automatically — no errors, no downtime.

---

## Google Search Console

1. Go to [search.google.com/search-console](https://search.google.com/search-console).
2. Add property → **URL prefix** → `https://fontesparaig.com.br`.
3. Verify ownership (Vercel makes the HTML-tag method easiest — add the meta tag to `src/app/layout.tsx` metadata).
4. Submit sitemap: `https://fontesparaig.com.br/sitemap.xml`

---

## Analytics (Optional)

[Plausible Analytics](https://plausible.io) is a privacy-friendly, lightweight option:

1. Sign up at plausible.io and add your domain.
2. Add the snippet to `src/app/layout.tsx` in the `<head>`:
   ```html
   <script defer data-domain="fontesparaig.com.br" src="https://plausible.io/js/script.js"></script>
   ```

---

## Data Storage Notes

- Articles and SEO URLs are stored in `data/articles.json` and `data/seo-urls.json`.
- On Vercel, the filesystem is **ephemeral** — data is lost on each new deployment.
- For production persistence, migrate to a managed database (Supabase, PlanetScale, Turso) or use Vercel KV/Blob.
- For low-traffic sites, the file-based store works fine; just keep backups by committing the `data/` directory or adding periodic exports.
