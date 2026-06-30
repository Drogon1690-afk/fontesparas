# Meridian

An editorial engineering blog built with **Next.js 15** (App Router), **TypeScript**, **Tailwind CSS v4**, and **MDX** content. Designed for performance, accessibility, and first-class SEO.

**Live URL (after deploy):** Set `NEXT_PUBLIC_SITE_URL` to your production domain.

## Design

Warm editorial zine aesthetic — cream paper tones, ink navy (`#1a1a2e`), coral accent (`#e94560`), **Fraunces** display + **Source Sans 3** body. Dark mode via system preference + manual toggle (persisted).

## Quick start

```bash
cd ~/Projects/meridian-blog
cp .env.example .env.local
npm install
npm run dev
```

Open **http://localhost:3000**

## Scripts

| Command            | Description                    |
| ------------------ | ------------------------------ |
| `npm run dev`      | Start dev server (Turbopack)   |
| `npm run build`    | Production build               |
| `npm run start`    | Serve production build         |
| `npm run lint`     | ESLint                         |
| `npm run format`   | Prettier                       |
| `npm run test`     | Vitest smoke tests             |

## Project structure

```
meridian-blog/
├── content/posts/       # MDX blog posts (frontmatter + body)
├── public/              # Static assets (favicon, OG image)
├── src/
│   ├── app/             # App Router pages & API routes
│   ├── components/      # UI components
│   ├── lib/             # Posts loader, SEO helpers, utils
│   └── types/           # TypeScript types
├── .env.example         # Environment variable template
└── vercel.json          # Vercel deployment config
```

## Writing posts

Create a file in `content/posts/your-slug.mdx`:

```yaml
---
title: "Your Post Title"
description: "Meta description (~150–160 chars). Used for SEO and cards."
slug: your-slug
date: "2025-06-01"
updated: "2025-06-05"        # optional — shows "Last updated"
author: Elena Vasquez
category: Engineering
tags: [performance, craft]
featured: false              # optional — surfaces on home
coverImage: "/images/cover.jpg"
coverImageAlt: "Required descriptive alt text for cover images"
draft: false                 # drafts excluded from prod build & sitemap
canonical: "https://..."     # optional canonical override
---
```

**Content guidelines:**

- One `<h1>` per post (auto-rendered from `title` on the post page; use `##` / `###` in MDX)
- Always provide meaningful **alt text** for images (`coverImageAlt` + inline images)
- Internal links to related posts improve SEO (e.g. `/blog/other-slug`)
- Descriptions auto-truncate to ~160 characters if omitted (excerpt generated from body)

## Environment variables

| Variable                      | Required | Description                              |
| ----------------------------- | -------- | ---------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`        | Yes*     | Production URL for canonical, RSS, sitemap |
| `NEXT_PUBLIC_PLAUSIBLE_DOMAIN`| No     | Plausible analytics domain               |
| `NEWSLETTER_API_KEY`          | No       | Newsletter provider API key              |

\* Defaults to `https://meridian.blog` if unset — set explicitly before deploy.

Copy `.env.example` to `.env.local` for local development. **Never commit `.env` files.**

## SEO features

- Unique `<title>` and meta description per page
- Canonical URLs on all pages
- `robots.txt` and dynamic `sitemap.xml`
- RSS feed at `/feed.xml`
- JSON-LD: `WebSite`, `BlogPosting`, `BreadcrumbList`, `Person`
- Open Graph + Twitter Card tags
- `manifest.webmanifest` for PWA basics
- Clean URLs: `/blog/my-post-slug`

## Blog features

- Category archives: `/blog/category/{slug}`
- Tag archives: `/blog/tag/{slug}`
- Client-side search on `/blog?q=...`
- Pagination on blog index and archives
- Related posts by shared tags/category
- Reading time estimates
- Draft posts hidden in production
- Newsletter signup UI (stub API at `/api/newsletter`)
- Contact form (stub API at `/api/contact`)

## Comments (optional)

Comments are disabled by default. To add [giscus](https://giscus.app) or [utterances](https://utteranc.es):

1. Configure the provider for your repo
2. Add a `<Comments />` component to `src/app/blog/[slug]/page.tsx`
3. Pass `NEXT_PUBLIC_*` env vars as needed

## Deploy to Vercel

1. Push the repo to GitHub/GitLab/Bitbucket
2. Import the project at [vercel.com/new](https://vercel.com/new)
3. Set environment variables:
   - `NEXT_PUBLIC_SITE_URL` → `https://yourdomain.com`
4. Deploy — Vercel auto-detects Next.js

**Custom domain:**

1. Vercel project → **Settings** → **Domains**
2. Add your domain and configure DNS per Vercel instructions
3. Update `NEXT_PUBLIC_SITE_URL` to match

Build command: `npm run build`  
Output: Next.js default (`.next`)

## Deploy to Netlify

```toml
# netlify.toml (optional — create if using Netlify)
[build]
  command = "npm run build"
  publish = ".next"

[[plugins]]
  package = "@netlify/plugin-nextjs"
```

Set `NEXT_PUBLIC_SITE_URL` in Netlify environment variables.

## Performance targets

Designed for Lighthouse 90+ across Performance, Accessibility, Best Practices, and SEO:

- `next/image` with AVIF/WebP
- Google Fonts with `display: swap` and subsetting
- Minimal client JS (server components by default)
- `prefers-reduced-motion` respected

**Tradeoffs:** Client-side search loads post metadata in memory — fine for &lt;500 posts; switch to a server route or Algolia/Pagefind for larger catalogs.

## Analytics

Set `NEXT_PUBLIC_PLAUSIBLE_DOMAIN=yourdomain.com` to enable [Plausible](https://plausible.io) (privacy-friendly). Leave empty to disable.

## License

MIT — customize freely for your personal or company blog.
