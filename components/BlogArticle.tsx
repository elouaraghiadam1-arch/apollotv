import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { blogPosts } from '../lib/blog-posts';

type Post = (typeof blogPosts)[number];

function formatDate(iso: string) {
  return new Date(iso + 'T00:00:00Z').toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}

const sourceNotes: Record<string, string> = {
  'iptv-usa-trends-2027': 'US trend and device context is tied to the linked Nielsen, platform, and manufacturer pages; forecasts are labelled as expectations rather than treated as confirmed announcements.',
  'nfl-christmas-day-2026': 'NFL schedule and broadcast details are time-sensitive; the linked NFL page is the authority for current US viewing information.',
  'nba-christmas-day-2026': 'NBA schedule and broadcast details are time-sensitive; the linked NBA page is the authority for current US viewing information.',
  'college-football-playoff-2026-27': 'College Football Playoff schedule and broadcast details are time-sensitive; use the linked official CFP schedule before game day.',
  'how-to-set-up-iptv-firestick-usa': 'The setup steps focus on device operation and supported app use; confirm the current Fire TV interface and use authorized services.',
  'iptv-smart-tv-usa': 'Samsung and LG compatibility depends on model, region, operating-system version, and app support; manufacturer pages take precedence.',
  '4k-iptv-streaming-usa': 'The 4K guidance is a planning aid rather than a bandwidth guarantee; confirm the TV, device, HDMI, app, and content capabilities together.',
  'best-iptv-players-firestick': 'The player comparison uses the linked developer, app-store and Amazon Fire TV information; check the exact Fire TV operating system before applying Android TV or sideloading instructions.',
  'tivimate-vs-iptv-smarters-pro': 'The comparison separates player features from content rights and relies on the linked developer, store and platform pages; app availability and premium features should be checked on the installation date.',
  'how-to-fix-iptv-buffering': 'Buffering advice describes common home-network causes, not a guaranteed service diagnosis; use the linked device, regulator and support information alongside tests from the actual viewing room.',
};

export function BlogArticle({ post }: { post: Post }) {
  const related = blogPosts.filter((p) => p.meta.slug !== post.meta.slug).slice(0, 3);
  return (
    <article className="blog-article">
      <header className="blog-article-hero">
        <div className="container blog-article-hero-inner">
          <p className="breadcrumb"><Link href="/">Home</Link> / <Link href="/blog">Blog</Link> / <span>{post.meta.category}</span></p>
          <p className="blog-kicker">{post.meta.category}</p>
          <h1>{post.meta.h1}</h1>
          <p className="blog-lead">{post.lead}</p>
          <div className="blog-meta-row">
            <span>By {post.meta.author}</span>
            <span>Published {formatDate(post.meta.published)}</span>
            <span>Updated {formatDate(post.meta.updated)}</span>
            <span>{post.meta.readingMinutes} min read</span>
          </div>
        </div>
        <div className="container blog-hero-image-wrap">
          <Image src={post.meta.hero.src} alt={post.meta.hero.alt} width={post.meta.hero.width} height={post.meta.hero.height} priority sizes="(max-width: 900px) 100vw, 1200px" className="blog-hero-image" />
        </div>
      </header>

      <div className="container blog-layout">
        <aside className="blog-toc" aria-label="Table of contents">
          <div className="blog-toc-inner">
            <h2>On this page</h2>
            <ul>
              {post.sections.filter((s) => s.level === 2).map((s) => (
                <li key={s.id}><a href={`#${s.id}`}>{s.heading}</a></li>
              ))}
              <li><a href="#faqs">FAQs</a></li>
              <li><a href="#conclusion">Conclusion</a></li>
              <li><a href="#sources">Sources</a></li>
            </ul>
          </div>
        </aside>

        <div className="blog-body">
          <p className="blog-intro"><strong>Quick answer:</strong> {post.answerFirst}</p>

          {post.body.map((block, i) => <Block key={i} block={block} />)}

          <section id="faqs" className="blog-section">
            <h2>Frequently asked questions</h2>
            <div className="blog-faqs">
              {post.faqs.map((faq) => (
                <details key={faq.question} className="blog-faq">
                  <summary>{faq.question}</summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </section>

          <section id="conclusion" className="blog-section">
            <h2>Conclusion</h2>
            {post.conclusion.map((p, i) => <p key={i}>{p}</p>)}
          </section>

          <section id="sources" className="blog-section">
            <h2>Sources and verification</h2>
            <p className="sources-note">{sourceNotes[post.meta.slug]}</p>
            <ul className="sources-list">
              {post.sources.map((s) => (
                <li key={s.url}><a href={s.url} target="_blank" rel="noreferrer noopener">{s.label}</a> <span>(accessed {s.accessed})</span>{s.note ? <span> — {s.note}</span> : null}</li>
              ))}
            </ul>
          </section>

          <section className="blog-related" aria-label="Related articles">
            <h2>Related guides</h2>
            <div className="blog-related-grid">
              {related.map((r) => (
                <Link key={r.meta.slug} href={`/blog/${r.meta.slug}`} className="blog-related-card">
                  <span>{r.meta.category}</span>
                  <strong>{r.meta.title}</strong>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </div>
    </article>
  );
}

type BodyBlock =
  | { type: 'h2'; id: string; text: string }
  | { type: 'h3'; id: string; text: string }
  | { type: 'p'; text: ReactNode }
  | { type: 'ul'; items: ReactNode[] }
  | { type: 'ol'; items: ReactNode[] }
  | { type: 'table'; caption: string; headers: string[]; rows: string[][] }
  | { type: 'image'; src: string; alt: string; width: number; height: number; caption: string }
  | { type: 'note'; text: ReactNode };

function Block({ block }: { block: BodyBlock }) {
  switch (block.type) {
    case 'h2': return <h2 id={block.id} className="blog-h2">{block.text}</h2>;
    case 'h3': return <h3 id={block.id} className="blog-h3">{block.text}</h3>;
    case 'p': return <p>{block.text}</p>;
    case 'ul': return <ul className="blog-list">{block.items.map((it, i) => <li key={i}>{it}</li>)}</ul>;
    case 'ol': return <ol className="blog-list ordered">{block.items.map((it, i) => <li key={i}>{it}</li>)}</ol>;
    case 'note': return <div className="blog-note"><p>{block.text}</p></div>;
    case 'image': return (
      <figure className="blog-figure">
        <Image src={block.src} alt={block.alt} width={block.width} height={block.height} loading="lazy" sizes="(max-width: 900px) 100vw, 860px" />
        <figcaption>{block.caption}</figcaption>
      </figure>
    );
    case 'table': return (
      <div className="blog-table-wrap">
        <table className="blog-table">
          <caption>{block.caption}</caption>
          <thead><tr>{block.headers.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
          <tbody>{block.rows.map((row, i) => <tr key={i}>{row.map((cell, j) => <td key={j}>{cell}</td>)}</tr>)}</tbody>
        </table>
      </div>
    );
  }
}
