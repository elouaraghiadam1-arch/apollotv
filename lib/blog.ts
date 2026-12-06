export type BlogFAQ = { question: string; answer: string };
export type BlogImage = { src: string; alt: string; width: number; height: number; caption?: string };
export type BlogSection = { id: string; heading: string; level: 2 | 3; };
export type BlogSource = { label: string; url: string; accessed: string; note?: string };

export type BlogPostMeta = {
  slug: string;
  title: string;
  description: string;
  h1: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  category: string;
  published: string;
  updated: string;
  author: string;
  hero: BlogImage;
  excerpt: string;
  readingMinutes: number;
};
