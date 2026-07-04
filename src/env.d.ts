interface CloudflareEnv {
  ARTICLES_KV: KVNamespace;
  GROQ_API_KEY: string;
  NEXT_PUBLIC_SITE_URL: string;
}

declare module '@cloudflare/next-on-pages' {
  interface CloudflareEnv extends CloudflareEnv {}
}
