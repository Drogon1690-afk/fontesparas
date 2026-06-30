import Link from 'next/link';
import { getAllCategories } from '@/lib/posts';
import { cn } from '@/lib/utils';

interface CategoryFilterProps {
  activeCategory?: string;
}

export function CategoryFilter({ activeCategory }: CategoryFilterProps) {
  const categories = getAllCategories();

  return (
    <div className="flex flex-wrap gap-2" role="list" aria-label="Filter by category">
      <Link
        href="/blog"
        className={cn(
          'rounded-sm border px-3 py-1.5 text-xs font-medium transition-colors',
          !activeCategory
            ? 'border-accent bg-accent/10 text-accent'
            : 'border-[var(--border)] text-[var(--fg-muted)] hover:border-accent hover:text-accent',
        )}
        role="listitem"
      >
        All
      </Link>
      {categories.map((cat) => (
        <Link
          key={cat.slug}
          href={`/blog/category/${cat.slug}`}
          className={cn(
            'rounded-sm border px-3 py-1.5 text-xs font-medium transition-colors',
            activeCategory === cat.slug
              ? 'border-accent bg-accent/10 text-accent'
              : 'border-[var(--border)] text-[var(--fg-muted)] hover:border-accent hover:text-accent',
          )}
          role="listitem"
        >
          {cat.name} ({cat.count})
        </Link>
      ))}
    </div>
  );
}
