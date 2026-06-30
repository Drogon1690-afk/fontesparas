import { MDXRemote } from 'next-mdx-remote/rsc';
import Image from 'next/image';
import Link from 'next/link';
import remarkGfm from 'remark-gfm';

const components = {
  img: (props: React.ImgHTMLAttributes<HTMLImageElement>) => {
    const { src, alt, width, height } = props;
    if (!src || typeof src !== 'string') return null;
    return (
      <span className="my-8 block">
        <Image
          src={src}
          alt={alt ?? ''}
          width={Number(width) || 800}
          height={Number(height) || 450}
          className="rounded-sm shadow-soft"
        />
        {alt && (
          <span className="mt-2 block text-center text-xs text-[var(--fg-faint)]">
            {alt}
          </span>
        )}
      </span>
    );
  },
  a: ({ href, children, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement>) => {
    const isExternal = href?.startsWith('http');
    if (isExternal) {
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href ?? '#'} {...props}>
        {children}
      </Link>
    );
  },
};

interface MdxContentProps {
  source: string;
}

export function MdxContent({ source }: MdxContentProps) {
  return (
    <MDXRemote
      source={source}
      components={components}
      options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }}
    />
  );
}
