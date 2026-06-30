import { cn } from '@/lib/utils';

interface ProseProps {
  children: React.ReactNode;
  className?: string;
}

export function Prose({ children, className }: ProseProps) {
  return (
    <div
      className={cn(
        'prose max-w-none prose-width text-[var(--fg-muted)]',
        'prose-headings:font-display prose-headings:font-semibold prose-headings:tracking-tight',
        'prose-h2:mt-10 prose-h2:mb-4 prose-h2:text-2xl',
        'prose-h3:mt-8 prose-h3:mb-3 prose-h3:text-xl',
        'prose-p:leading-[1.75] prose-p:text-[var(--fg-muted)]',
        'prose-a:text-accent prose-a:font-medium prose-a:no-underline hover:prose-a:underline',
        'prose-blockquote:border-l-accent prose-blockquote:text-[var(--fg-muted)] prose-blockquote:font-normal prose-blockquote:not-italic',
        'prose-code:rounded-sm prose-code:bg-parchment prose-code:px-1.5 prose-code:py-0.5 prose-code:text-sm prose-code:font-normal prose-code:before:content-none prose-code:after:content-none',
        'prose-pre:bg-ink prose-pre:text-paper',
        'prose-img:rounded-sm prose-img:shadow-soft',
        'prose-strong:text-[var(--fg)]',
        'dark:prose-invert',
        className,
      )}
    >
      {children}
    </div>
  );
}
