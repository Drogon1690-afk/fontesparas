// Ported from the Next.js source src/lib/seo.ts.
// Only change: the Next `Metadata` return type was dropped (plain object
// with the same fields is returned); all values/logic are identical.
import { siteConfig } from './constants';

const META_DESCRIPTION_LENGTH = 160;

export function getSiteUrl(): string {
  return siteConfig.url.replace(/\/$/, '');
}

export function buildCanonical(path: string): string {
  const base = getSiteUrl();
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${base}${normalized}`;
}

export function truncate(str: string, maxLen: number): string {
  if (str.length <= maxLen) return str;
  return str.slice(0, maxLen - 3) + '...';
}

export function buildPageMetadata({
  title,
  description,
  path = '/',
  image,
  type = 'website',
  noIndex = false,
  robots: robotsOverride,
}: {
  title: string;
  description: string;
  path?: string;
  image?: string;
  type?: 'website' | 'article';
  noIndex?: boolean;
  robots?: string;
}) {
  const canonical = buildCanonical(path);
  // Default share image: PNG (Wave 3). Social platforms do not render
  // SVG og:images; the old Meridian-branded og-default.svg was replaced
  // by a Fontes IG image (source kept at public/og-default.svg,
  // rasterised by scripts/generate-og.mjs).
  const ogImage = image ?? `${getSiteUrl()}/og-default.png`;
  const ogImageType = ogImage.endsWith('.png')
    ? 'image/png'
    : ogImage.endsWith('.jpg') || ogImage.endsWith('.jpeg')
      ? 'image/jpeg'
      : ogImage.endsWith('.webp')
        ? 'image/webp'
        : 'image/svg+xml';
  const metaDescription = truncate(description, META_DESCRIPTION_LENGTH);

  return {
    title,
    description: metaDescription,
    canonical,
    robots: robotsOverride ?? (noIndex ? 'noindex, nofollow' : 'index, follow'),
    openGraph: {
      title,
      description: metaDescription,
      url: canonical,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      type,
      images: [{ url: ogImage, width: 1200, height: 630, type: ogImageType, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: metaDescription,
      images: [ogImage],
    },
  };
}

/**
 * Site graph: source emitted a standalone WebSite block from the root
 * layout. Per the migration plan (max 4 schema blocks/page, @id-linked
 * graph), WebSite + Organization are merged into ONE @graph block.
 */
export function siteGraphJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${getSiteUrl()}/#website`,
        name: siteConfig.name,
        description: siteConfig.description,
        url: getSiteUrl(),
        inLanguage: 'pt-BR',
        publisher: { '@id': `${getSiteUrl()}/#organization` },
        // No SearchAction: the site has no search endpoint (the old
        // /gerador-de-fontes?q= target is a 301 to / and performs no
        // search), so advertising one would be invalid structured data.
      },
      {
        '@type': 'Organization',
        '@id': `${getSiteUrl()}/#organization`,
        name: siteConfig.name,
        url: getSiteUrl(),
        logo: `${getSiteUrl()}/favicon.svg`,
      },
    ],
  };
}

/**
 * Typed page schema for the trust pages (AboutPage / ContactPage /
 * WebPage), @id-linked to the site graph. Only facts the page itself
 * states; no invented data.
 */
export function webPageJsonLd({
  type,
  name,
  description,
  path,
}: {
  type: 'AboutPage' | 'ContactPage' | 'WebPage';
  name: string;
  description: string;
  path: string;
}) {
  const url = buildCanonical(path);
  return {
    '@context': 'https://schema.org',
    '@type': type,
    '@id': `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: 'pt-BR',
    isPartOf: { '@id': `${getSiteUrl()}/#website` },
    publisher: { '@id': `${getSiteUrl()}/#organization` },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: buildCanonical(item.path),
    })),
  };
}

export function faqJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function softwareAppJsonLd({
  name,
  description,
  url,
}: {
  name: string;
  description: string;
  url: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name,
    description,
    url,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Web',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'BRL',
    },
    inLanguage: 'pt-BR',
  };
}
