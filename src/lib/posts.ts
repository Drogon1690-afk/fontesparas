import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import readingTime from 'reading-time';
import type { Post, PostMeta } from '@/types/post';
import { slugify, truncate } from './utils';

const POSTS_DIRECTORY = path.join(process.cwd(), 'content/posts');

function isProduction(): boolean {
  return process.env.NODE_ENV === 'production';
}

function generateExcerpt(content: string, description?: string): string {
  if (description) return truncate(description, 160);
  const plain = content
    .replace(/```[\s\S]*?```/g, '')
    .replace(/`[^`]+`/g, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[#>*_~\-]/g, '')
    .replace(/\n+/g, ' ')
    .trim();
  return truncate(plain, 160);
}

function parsePost(filename: string): Post {
  const filePath = path.join(POSTS_DIRECTORY, filename);
  const raw = fs.readFileSync(filePath, 'utf8');
  const { data, content } = matter(raw);
  const stats = readingTime(content);

  const slug = (data.slug as string) ?? filename.replace(/\.mdx?$/, '');

  const post: Post = {
    title: data.title as string,
    description: data.description as string | undefined,
    slug,
    date: data.date as string,
    updated: data.updated as string | undefined,
    author: (data.author as string) ?? 'Elena Vasquez',
    tags: (data.tags as string[]) ?? [],
    category: (data.category as string) ?? 'Uncategorized',
    coverImage: data.coverImage as string | undefined,
    coverImageAlt: data.coverImageAlt as string | undefined,
    draft: Boolean(data.draft),
    canonical: data.canonical as string | undefined,
    featured: Boolean(data.featured),
    content,
    readingTime: stats.text,
    excerpt: generateExcerpt(content, data.description as string | undefined),
  };

  return post;
}

function getPostFilenames(): string[] {
  if (!fs.existsSync(POSTS_DIRECTORY)) return [];
  return fs.readdirSync(POSTS_DIRECTORY).filter((f) => /\.mdx?$/.test(f));
}

export function getAllPosts(includeDrafts = false): PostMeta[] {
  const posts = getPostFilenames()
    .map(parsePost)
    .filter((post) => includeDrafts || !post.draft || !isProduction())
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .map(({ content: _content, ...meta }) => meta);

  return posts;
}

export function getPostBySlug(slug: string): Post | null {
  const filename = getPostFilenames().find((f) => {
    const post = parsePost(f);
    return post.slug === slug;
  });

  if (!filename) return null;

  const post = parsePost(filename);
  if (post.draft && isProduction()) return null;

  return post;
}

export function getFeaturedPosts(limit = 2): PostMeta[] {
  const featured = getAllPosts().filter((p) => p.featured);
  if (featured.length >= limit) return featured.slice(0, limit);
  return getAllPosts().slice(0, limit);
}

export function getPostsByCategory(category: string): PostMeta[] {
  const slug = slugify(category);
  return getAllPosts().filter((p) => slugify(p.category) === slug);
}

export function getPostsByTag(tag: string): PostMeta[] {
  const slug = slugify(tag);
  return getAllPosts().filter((p) => p.tags.some((t) => slugify(t) === slug));
}

export function getAllCategories(): { name: string; slug: string; count: number }[] {
  const map = new Map<string, number>();
  for (const post of getAllPosts()) {
    const slug = slugify(post.category);
    map.set(post.category, (map.get(post.category) ?? 0) + 1);
  }
  return Array.from(map.entries())
    .map(([name, count]) => ({ name, slug: slugify(name), count }))
    .sort((a, b) => b.count - a.count);
}

export function getAllTags(): { name: string; slug: string; count: number }[] {
  const map = new Map<string, number>();
  for (const post of getAllPosts()) {
    for (const tag of post.tags) {
      map.set(tag, (map.get(tag) ?? 0) + 1);
    }
  }
  return Array.from(map.entries())
    .map(([name, count]) => ({ name, slug: slugify(name), count }))
    .sort((a, b) => b.count - a.count);
}

export function getRelatedPosts(post: PostMeta, limit = 3): PostMeta[] {
  const all = getAllPosts().filter((p) => p.slug !== post.slug);

  const scored = all.map((p) => {
    let score = 0;
    if (p.category === post.category) score += 3;
    score += p.tags.filter((t) => post.tags.includes(t)).length;
    return { post: p, score };
  });

  return scored
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score || new Date(b.post.date).getTime() - new Date(a.post.date).getTime())
    .slice(0, limit)
    .map((s) => s.post);
}

export function paginatePosts<T>(items: T[], page: number, perPage: number) {
  const totalPages = Math.max(1, Math.ceil(items.length / perPage));
  const currentPage = Math.min(Math.max(1, page), totalPages);
  const start = (currentPage - 1) * perPage;
  return {
    items: items.slice(start, start + perPage),
    currentPage,
    totalPages,
    totalItems: items.length,
  };
}

export function searchPosts(query: string): PostMeta[] {
  const q = query.toLowerCase().trim();
  if (!q) return getAllPosts();

  return getAllPosts().filter((post) => {
    const haystack = [
      post.title,
      post.description ?? '',
      post.excerpt,
      post.category,
      ...post.tags,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });
}
