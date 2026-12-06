import Link from 'next/link';
import Image from 'next/image';

export type BlogCardPost = {
  href: string;
  title: string;
  description: string;
  category: string;
  published: string;
  readingMinutes: number;
  image: { src: string; alt: string; width: number; height: number };
};

function formatDate(iso: string) {
  return new Date(iso + 'T00:00:00Z').toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}

export default function BlogIndex({ posts }: { posts: BlogCardPost[] }) {
  return (
    <>
      <section className="blog-hero">
        <div className="container">
          <span>IPTV USA Blog</span>
          <h1>Streaming guides, setup tips, and buying advice</h1>
          <p>Practical American English guides to IPTV subscriptions, device setup, home networking, and streaming sports in the United States.</p>
        </div>
      </section>
      <section className="blog-index">
        <div className="container">
          <div className="blog-grid">
            {posts.map((post) => (
              <article className="blog-card" key={post.href}>
                <Link className="blog-card-image" href={post.href} aria-label={post.title}>
                  <Image src={post.image.src} alt={post.image.alt} width={post.image.width} height={post.image.height} sizes="(max-width: 720px) 100vw, (max-width: 1100px) 50vw, 33vw" />
                </Link>
                <div className="blog-card-body">
                  <div className="blog-card-meta">
                    <span className="blog-pill">{post.category}</span>
                    <span>{formatDate(post.published)}</span>
                    <span>{post.readingMinutes} min read</span>
                  </div>
                  <h2><Link href={post.href}>{post.title}</Link></h2>
                  <p>{post.description}</p>
                  <Link className="read-link" href={post.href}>Read article</Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
