import type { PostMeta } from '@/types/post';
import { PostCard } from './PostCard';

interface RelatedPostsProps {
  posts: PostMeta[];
}

export function RelatedPosts({ posts }: RelatedPostsProps) {
  if (posts.length === 0) return null;

  return (
    <section aria-labelledby="related-heading" className="mt-16 border-t border-[var(--border)] pt-12">
      <h2
        id="related-heading"
        className="font-display text-2xl font-semibold text-[var(--fg)]"
      >
        Continue reading
      </h2>
      <div className="mt-8 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>
    </section>
  );
}
