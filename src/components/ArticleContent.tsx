interface ArticleContentProps {
  html: string;
}

/**
 * Renders long-form SEO article content embedded directly on a tool page.
 * Images referenced inside the HTML live under /public/artigos/.
 */
export function ArticleContent({ html }: ArticleContentProps) {
  return (
    <section className="border-t border-[var(--border)] py-12">
      <div
        className="mx-auto max-w-3xl px-4 sm:px-6 prose prose-sm max-w-none text-[var(--fg-muted)] prose-headings:text-[var(--fg)] prose-h2:text-2xl prose-h2:font-bold prose-h2:mt-8 prose-a:text-[var(--color-accent)] prose-strong:text-[var(--fg)] prose-img:rounded-xl prose-img:border prose-img:border-[var(--border)] prose-figure:my-6 prose-figcaption:text-center prose-figcaption:text-xs prose-figcaption:text-[var(--fg-faint)]"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </section>
  );
}
