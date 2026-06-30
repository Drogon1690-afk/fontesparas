import { describe, it, expect } from 'vitest';
import { getAllPosts, getPostBySlug, searchPosts, paginatePosts } from './posts';

describe('posts', () => {
  it('loads published posts', () => {
    const posts = getAllPosts();
    expect(posts.length).toBeGreaterThanOrEqual(3);
    expect(posts.every((p) => p.title && p.slug && p.date)).toBe(true);
  });

  it('retrieves a post by slug', () => {
    const posts = getAllPosts();
    const first = posts[0];
    const post = getPostBySlug(first.slug);
    expect(post).not.toBeNull();
    expect(post?.title).toBe(first.title);
  });

  it('searches posts by title keyword', () => {
    const results = searchPosts('latency');
    expect(results.length).toBeGreaterThan(0);
  });

  it('paginates correctly', () => {
    const items = Array.from({ length: 10 }, (_, i) => i);
    const page = paginatePosts(items, 2, 3);
    expect(page.items).toEqual([3, 4, 5]);
    expect(page.currentPage).toBe(2);
    expect(page.totalPages).toBe(4);
  });
});
