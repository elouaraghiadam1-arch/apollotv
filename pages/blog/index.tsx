import Head from 'next/head';
import BlogIndex, { BlogCardPost } from '../../components/BlogIndex';
import { SiteShell } from '../../components/SiteShell';
import { blogPosts } from '../../lib/blog-posts';
import { pageUrl, siteConfig } from '../../lib/site';

export default function BlogPage() {
  const title = 'Apollo Group TV Blog: Streaming Guides & Setup Tips';
  const description = 'Original US streaming guides on IPTV setup, devices, troubleshooting, sports, and internet TV, written for American households.';
  const canonical = pageUrl('/blog');
  const posts: BlogCardPost[] = blogPosts.map((p) => ({
    href: `/blog/${p.meta.slug}`,
    title: p.meta.title,
    description: p.meta.excerpt,
    category: p.meta.category,
    published: p.meta.published,
    readingMinutes: p.meta.readingMinutes,
    image: p.meta.hero,
  }));
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="robots" content="noindex,nofollow" />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={canonical} />
        <meta property="og:site_name" content={siteConfig.name} />
        <meta property="og:locale" content="en_US" />
        <meta property="og:type" content="website" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@graph': [
            { '@type': 'CollectionPage', name: title, description, inLanguage: 'en-US', url: canonical },
            { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: pageUrl('/') }, { '@type': 'ListItem', position: 2, name: 'Blog', item: canonical }] },
          ],
        }) }} />
      </Head>
      <SiteShell>
        <BlogIndex posts={posts} />
      </SiteShell>
    </>
  );
}
