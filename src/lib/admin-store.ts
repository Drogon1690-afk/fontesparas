// crypto.randomUUID is available on both edge and Node.js runtimes

export interface Article {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  metaTitle: string;
  metaDescription: string;
  focusKeyword: string;
  canonicalUrl: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  robots: string;
  schemaType: 'Article' | 'BlogPosting' | 'HowTo' | 'FAQPage';
  tags: string[];
  author: string;
  content: string;
  status: 'draft' | 'published';
  publishedAt: string;
  createdAt: string;
  updatedAt: string;
}

export interface SeoUrl {
  id: string;
  source: string;
  destination: string;
  type: 'redirect' | 'canonical';
  statusCode: 301 | 302;
  active: boolean;
  createdAt: string;
}

// KV is passed in from the API route via getRequestContext().env
// This keeps store functions pure and testable

async function kvGet<T>(kv: KVNamespace, key: string): Promise<T[]> {
  try {
    const raw = await kv.get(key);
    return raw ? (JSON.parse(raw) as T[]) : [];
  } catch {
    return [];
  }
}

async function kvPut<T>(kv: KVNamespace, key: string, data: T[]): Promise<void> {
  await kv.put(key, JSON.stringify(data));
}

export function makeArticleStore(kv: KVNamespace) {
  return {
    list: () => kvGet<Article>(kv, 'articles'),

    get: async (id: string) => {
      const list = await kvGet<Article>(kv, 'articles');
      return list.find(a => a.id === id) ?? null;
    },

    getBySlug: async (slug: string) => {
      const list = await kvGet<Article>(kv, 'articles');
      return list.find(a => a.slug === slug) ?? null;
    },

    create: async (data: Omit<Article, 'id' | 'createdAt' | 'updatedAt'>) => {
      const list = await kvGet<Article>(kv, 'articles');
      const article: Article = {
        ...data,
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      list.push(article);
      await kvPut(kv, 'articles', list);
      return article;
    },

    update: async (id: string, data: Partial<Omit<Article, 'id' | 'createdAt'>>) => {
      const list = await kvGet<Article>(kv, 'articles');
      const idx = list.findIndex(a => a.id === id);
      if (idx === -1) return null;
      list[idx] = { ...list[idx], ...data, updatedAt: new Date().toISOString() };
      await kvPut(kv, 'articles', list);
      return list[idx];
    },

    delete: async (id: string) => {
      const list = await kvGet<Article>(kv, 'articles');
      const next = list.filter(a => a.id !== id);
      if (next.length === list.length) return false;
      await kvPut(kv, 'articles', next);
      return true;
    },
  };
}

export function makeSeoUrlStore(kv: KVNamespace) {
  return {
    list: () => kvGet<SeoUrl>(kv, 'seo-urls'),

    get: async (id: string) => {
      const list = await kvGet<SeoUrl>(kv, 'seo-urls');
      return list.find(u => u.id === id) ?? null;
    },

    create: async (data: Omit<SeoUrl, 'id' | 'createdAt'>) => {
      const list = await kvGet<SeoUrl>(kv, 'seo-urls');
      const url: SeoUrl = {
        ...data,
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
      };
      list.push(url);
      await kvPut(kv, 'seo-urls', list);
      return url;
    },

    update: async (id: string, data: Partial<Omit<SeoUrl, 'id' | 'createdAt'>>) => {
      const list = await kvGet<SeoUrl>(kv, 'seo-urls');
      const idx = list.findIndex(u => u.id === id);
      if (idx === -1) return null;
      list[idx] = { ...list[idx], ...data };
      await kvPut(kv, 'seo-urls', list);
      return list[idx];
    },

    delete: async (id: string) => {
      const list = await kvGet<SeoUrl>(kv, 'seo-urls');
      const next = list.filter(u => u.id !== id);
      if (next.length === list.length) return false;
      await kvPut(kv, 'seo-urls', next);
      return true;
    },
  };
}
