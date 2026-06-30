import Image from 'next/image';
import Link from 'next/link';
import type { PostMeta } from '@/types/post';
import { formatDate, slugify } from '@/lib/utils';

interface PostCardProps {
  post: PostMeta;
  featured?: boolean;
}

export function PostCard({ post, featured = false }: PostCardProps) {
  return (
    <article
      className={
        featured
          ? 'group grid gap-6 sm:grid-cols-2 sm:items-center'
          : 'group flex flex-col'
      }
    >
      <Link
        href={`/blog/${post.slug}`}
        className={
          featured
            ? 'relative aspect-[16/10] overflow-hidden rounded-sm bg-parchment shadow-soft'
            : 'relative mb-4 aspect-[16/10] overflow-hidden rounded-sm bg-parchment shadow-soft'
        }
        tabIndex={-1}
        aria-hidden="true"
      >
        {post.coverImage ? (
          <Image
            src={post.coverImage}
            alt={post.coverImageAlt ?? post.title}
            fill
            sizes={featured ? '(max-width: 640px) 100vw, 50vw' : '(max-width: 640px) 100vw, 33vw'}
            className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-gradient-to-br from-parchment to-paper">
            <span className="font-display text-4xl text-ink/10">M</span>
          </div>
        )}
      </Link>

      <div className={featured ? 'flex flex-col' : 'flex flex-1 flex-col'}>
        <div className="mb-2 flex flex-wrap items-center gap-2">
          <Link
            href={`/blog/category/${slugify(post.category)}`}
            className="stamp transition-colors hover:border-accent hover:bg-accent/5"
          >
            {post.category}
          </Link>
          <span className="text-xs text-[var(--fg-faint)]" aria-hidden="true">
            ·
          </span>
          <time dateTime={post.date} className="text-xs text-[var(--fg-faint)]">
            {formatDate(post.date)}
          </time>
          <span className="text-xs text-[var(--fg-faint)]" aria-hidden="true">
            ·
          </span>
          <span className="text-xs text-[var(--fg-faint)]">{post.readingTime}</span>
        </div>

        <h2
          className={
            featured
              ? 'font-display text-2xl leading-snug font-semibold text-[var(--fg)] sm:text-3xl'
              : 'font-display text-xl leading-snug font-semibold text-[var(--fg)]'
          }
        >
          <Link
            href={`/blog/${post.slug}`}
            className="transition-colors hover:text-accent"
          >
            {post.title}
          </Link>
        </h2>

        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[var(--fg-muted)]">
          {post.excerpt}
        </p>

        <Link
          href={`/blog/${post.slug}`}
          className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-accent transition-colors hover:text-accent-hover"
        >
          Read essay
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}
