import Head from 'next/head';
import type { GetStaticPaths, GetStaticProps } from 'next';
import { SiteShell } from '../../components/SiteShell';
import { BlogArticle } from '../../components/BlogArticle';
import { blogPosts, getBlogPost } from '../../lib/blog-posts';
import { pageUrl, siteConfig } from '../../lib/site';
import type { BlogPostMeta } from '../../lib/blog';

type Props = { slug: string };

export default function BlogPostPage({ slug }: Props) {
  const post = getBlogPost(slug);
  if (!post) return null;
  const canonical = siteConfig.siteUrl ? pageUrl(`/blog/${post.meta.slug}`) : `/blog/${post.meta.slug}`;
  const ogImage = siteConfig.siteUrl ? `${siteConfig.siteUrl}${post.meta.hero.src}` : post.meta.hero.src;
  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: pageUrl('/') },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: pageUrl('/blog') },
      { '@type': 'ListItem', position: 3, name: post.meta.title, item: canonical },
    ],
  };
  const blogPosting = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.meta.h1,
    description: post.meta.description,
    datePublished: post.meta.published,
    dateModified: post.meta.updated,
    inLanguage: 'en-US',
    mainEntityOfPage: canonical,
    image: siteConfig.siteUrl ? [`${siteConfig.siteUrl}${post.meta.hero.src}`] : [post.meta.hero.src],
    author: { '@type': 'Organization', name: post.meta.author },
    publisher: { '@type': 'Organization', name: siteConfig.name, logo: { '@type': 'ImageObject', url: siteConfig.siteUrl ? `${siteConfig.siteUrl}/apollostreamtv-logo.webp` : '/apollostreamtv-logo.webp' } },
  };
  const faqPage = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: post.faqs.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
  };
  return (
    <>
      <Head>
        <title>{post.meta.title}</title>
        <meta name="description" content={post.meta.description} />
        <meta name="robots" content="noindex,nofollow" />
        <link rel="canonical" href={canonical} />
        <meta property="og:type" content="article" />
        <meta property="og:title" content={post.meta.title} />
        <meta property="og:description" content={post.meta.description} />
        <meta property="og:url" content={canonical} />
        <meta property="og:site_name" content={siteConfig.name} />
        <meta property="og:locale" content="en_US" />
        <meta property="og:image" content={ogImage} />
        <meta property="og:image:alt" content={post.meta.hero.alt} />
        <meta property="article:published_time" content={post.meta.published} />
        <meta property="article:modified_time" content={post.meta.updated} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={post.meta.title} />
        <meta name="twitter:description" content={post.meta.description} />
        <meta name="twitter:image" content={ogImage} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPosting) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPage) }} />
      </Head>
      <SiteShell>
        <BlogArticle post={post} />
      </SiteShell>
    </>
  );
}

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: blogPosts.map((p) => ({ params: { slug: p.meta.slug } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<Props> = async ({ params }) => {
  const slug = String(params?.slug || '');
  if (!getBlogPost(slug)) return { notFound: true };
  return { props: { slug } };
};
