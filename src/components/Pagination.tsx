import Link from 'next/link';
import { cn } from '@/lib/utils';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  basePath: string;
  searchParams?: Record<string, string>;
}

function buildHref(
  basePath: string,
  page: number,
  searchParams?: Record<string, string>,
): string {
  const params = new URLSearchParams(searchParams);
  if (page > 1) {
    params.set('page', String(page));
  } else {
    params.delete('page');
  }
  const qs = params.toString();
  return qs ? `${basePath}?${qs}` : basePath;
}

export function Pagination({
  currentPage,
  totalPages,
  basePath,
  searchParams,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  return (
    <nav aria-label="Pagination" className="mt-12 flex items-center justify-center gap-2">
      <Link
        href={buildHref(basePath, currentPage - 1, searchParams)}
        aria-disabled={currentPage <= 1}
        className={cn(
          'rounded-sm border border-[var(--border)] px-4 py-2 text-sm font-medium transition-colors',
          currentPage <= 1
            ? 'pointer-events-none opacity-40'
            : 'hover:border-accent hover:text-accent',
        )}
      >
        Previous
      </Link>

      <span className="px-3 text-sm text-[var(--fg-faint)]">
        Page {currentPage} of {totalPages}
      </span>

      <Link
        href={buildHref(basePath, currentPage + 1, searchParams)}
        aria-disabled={currentPage >= totalPages}
        className={cn(
          'rounded-sm border border-[var(--border)] px-4 py-2 text-sm font-medium transition-colors',
          currentPage >= totalPages
            ? 'pointer-events-none opacity-40'
            : 'hover:border-accent hover:text-accent',
        )}
      >
        Next
      </Link>
    </nav>
  );
}
