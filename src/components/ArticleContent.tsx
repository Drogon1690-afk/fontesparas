interface ArticleContentProps {
  html: string;
}

/**
 * Renders long-form SEO article content embedded directly on a tool page.
 * Styling lives in the `.article-body` rules in globals.css so spacing and
 * heading hierarchy are fully controlled and consistent.
 * Images referenced inside the HTML live under /public/artigos/.
 */
export function ArticleContent({ html }: ArticleContentProps) {
  return (
    <section className="border-t border-[var(--border)] bg-[var(--bg)] py-14">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <article
          className="article-body"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </div>
    </section>
  );
}
