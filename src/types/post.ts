export interface PostFrontmatter {
  title: string;
  description?: string;
  slug: string;
  date: string;
  updated?: string;
  author: string;
  tags: string[];
  category: string;
  coverImage?: string;
  coverImageAlt?: string;
  draft?: boolean;
  canonical?: string;
  featured?: boolean;
}

export interface Post extends PostFrontmatter {
  content: string;
  readingTime: string;
  excerpt: string;
}

export type PostMeta = Omit<Post, 'content'>;
