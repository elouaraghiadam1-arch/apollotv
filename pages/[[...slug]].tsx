import Head from 'next/head';
import dynamic from 'next/dynamic';
import fs from 'fs';
import path from 'path';
import type { GetStaticPaths, GetStaticProps } from 'next';
import { PageCTA, SiteShell } from '../components/SiteShell';
import { legacyPageByRoute, legacyPages } from '../lib/pages';
import { pageUrl, siteConfig } from '../lib/site';

const HomePage = dynamic(() => import('../components/HomePage'), { ssr: true });
const SubscriptionPage = dynamic(() => import('../components/SubscriptionPage'), { ssr: true });
const DevicesPage = dynamic(() => import('../components/DevicesPage'), { ssr: true });
const HowItWorksPage = dynamic(() => import('../components/HowItWorksPage'), { ssr: true });
const FaqPage = dynamic(() => import('../components/FaqPage'), { ssr: true });
const AboutPage = dynamic(() => import('../components/AboutPage'), { ssr: true });
const ContactPage = dynamic(() => import('../components/ContactPage'), { ssr: true });
const LegalPage = dynamic(() => import('../components/LegalPage'), { ssr: true });
const renderedRoutes = new Set(['/', '/subscription', '/devices', '/how-it-works', '/faq', '/about', '/contact', '/terms', '/privacy-policy', '/refund-policy']);

type PageProps = { route: string; content?: string; title: string; description: string; schemaJson?: string };

export default function Page({ route, content, title, description, schemaJson }: PageProps) {
  const canonical = pageUrl(route);
  const pageTitle = titleFor(route, title);
  const pageDescription = descriptionFor(route, description);
  const isUsRoute = ['/','/subscription','/devices','/how-it-works','/faq','/about','/contact'].includes(route);
  const schema = schemaJson ? JSON.parse(schemaJson) : null;
  return <>
    <Head>
      <title>{pageTitle}</title>
      {pageDescription && <meta name="description" content={pageDescription} />}
      <meta name="robots" content="noindex,nofollow" />
      <link rel="canonical" href={canonical} />
      <link rel="icon" href="/icon0469.png" />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={pageDescription} />
      <meta property="og:url" content={canonical} />
      <meta property="og:site_name" content={siteConfig.name} />
      <meta property="og:locale" content={isUsRoute ? 'en_US' : 'en_GB'} />
      <meta property="og:type" content="website" />
      <meta property="og:image" content={siteConfig.siteUrl ? `${siteConfig.siteUrl}/opengraph-image.png` : '/opengraph-image.png'} />
      <meta name="geo.region" content={isUsRoute ? 'US' : 'GB'} />
      <meta name="theme-color" content="#020617" />
      {route === '/' && <link rel="preload" as="image" href="/assets/apollostreamtv12a2.webp" type="image/webp" />}
      {schema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />}
    </Head>
    <SiteShell>
      {route === '/' ? <HomePage /> : route === '/subscription' ? <><SubscriptionPage /><PageCTA /></> : route === '/devices' ? <><DevicesPage /><PageCTA /></> : route === '/how-it-works' ? <><HowItWorksPage /><PageCTA /></> : route === '/faq' ? <><FaqPage /><PageCTA /></> : route === '/about' ? <><AboutPage /><PageCTA /></> : route === '/contact' ? <><ContactPage /><PageCTA /></> : route === '/terms' ? <><LegalPage kind="terms" /><PageCTA /></> : route === '/privacy-policy' ? <><LegalPage kind="privacy" /><PageCTA /></> : route === '/refund-policy' ? <><LegalPage kind="refund" /><PageCTA /></> : <><div className="legacy-content" dangerouslySetInnerHTML={{ __html: content || '' }} /><PageCTA /></>}
    </SiteShell>
  </>;
}

function titleFor(route: string, fallback: string) {
  return route === '/' ? 'Apollo IPTV & Apollo TV | IPTV Streaming USA' : route === '/subscription' ? 'Apollo IPTV Subscription & Apollo TV Plans | USA' : route === '/devices' ? 'Apollo IPTV Devices & Apollo TV Compatibility | USA' : route === '/how-it-works' ? 'How Apollo IPTV & Apollo TV Work | USA Setup Guide' : route === '/faq' ? 'Apollo IPTV FAQ & Apollo TV Help Center | USA' : route === '/about' ? 'About Apollo IPTV & Apollo TV | USA' : route === '/contact' ? 'Apollo IPTV Contact & Apollo TV Support | USA' : route === '/terms' ? 'Terms and Conditions | Apollo IPTV' : route === '/privacy-policy' ? 'Privacy Policy | Apollo IPTV' : route === '/refund-policy' ? 'Refund Policy | Apollo IPTV' : fallback;
}

function descriptionFor(route: string, fallback: string) {
  return route === '/' ? 'Explore Apollo IPTV and Apollo TV streaming options in the USA. Discover plans, compatible devices, setup guides, and support.' : route === '/subscription' ? 'Compare Apollo IPTV subscription plans and Apollo TV pricing in USD for 1 to 4 devices and 1, 3, 6, or 12-month terms.' : route === '/devices' ? 'Explore Apollo IPTV device compatibility, streaming requirements, supported applications, and setup options for US viewers.' : route === '/how-it-works' ? 'Learn how Apollo IPTV works, choose a subscription, check device compatibility, and follow the setup process with this practical US streaming guide.' : route === '/faq' ? 'Find answers to common Apollo IPTV and Apollo TV questions about subscriptions, compatible devices, setup, streaming quality, and support.' : route === '/about' ? 'Learn about Apollo IPTV, streaming technology, subscription options, compatible devices, and customer support for viewers in the United States.' : route === '/contact' ? 'Contact Apollo IPTV for help with subscriptions, compatible devices, setup, and streaming issues. Explore available customer support options.' : route === '/terms' ? 'Review the owner-review draft terms for Apollo IPTV subscriptions, supported devices, service access, customer use, and support.' : route === '/privacy-policy' ? 'Review the owner-review privacy draft for website requests, WhatsApp communications, technical information, third-party services, and privacy choices.' : route === '/refund-policy' ? 'Review the owner-approval refund draft for Apollo IPTV subscription requests, cancellation questions, and unresolved policy decisions.' : fallback;
}

export const getStaticPaths: GetStaticPaths = async () => ({ paths: legacyPages.map((p) => ({ params: { slug: p.route === '/' ? [] : p.route.slice(1).split('/') } })), fallback: false });

export const getStaticProps: GetStaticProps<PageProps> = async ({ params }) => {
  const route = '/' + ((params?.slug as string[] | undefined) || []).join('/');
  const normalized = route === '/' ? '/' : route.replace(/\/$/, '');
  const meta = legacyPageByRoute[normalized];
  if (!meta) return { notFound: true };
  let content = '';
  if (!renderedRoutes.has(normalized)) {
    const localPath = path.join(process.cwd(), 'public', meta.source.replace(/^\//, ''));
    if (fs.existsSync(localPath)) content = cleanMain(fs.readFileSync(localPath, 'utf8'));
  }
  const title = titleFor(normalized, meta.title);
  const description = descriptionFor(normalized, meta.description);
  const { buildRouteSchema } = await import('../lib/route-schema');
  return { props: { route: normalized, content, title, description, schemaJson: JSON.stringify(buildRouteSchema(normalized, title, description)) } };
};

function cleanMain(html: string) {
  const start = html.lastIndexOf('<main id="main-content"');
  if (start < 0) return '';
  const openEnd = html.indexOf('>', start) + 1;
  const end = html.indexOf('</main>', openEnd);
  let body = html.slice(openEnd, end < 0 ? html.length : end).replace(/<script[\s\S]*?<\/script>/gi, '');
  body = body.replace(/<header[\s\S]*?<\/header>/gi, '').replace(/<footer[\s\S]*?<\/footer>/gi, '');
  body = body.replace(/(?:\.\.\/)+index\.html/g, '/').replace(/index\.html/g, '/');
  body = body.replace(/(?:\.\.\/)+([a-z0-9-]+)\.html/g, '/$1').replace(/(?:\.\.\/)+_next\//g, '/assets/').replace(/(?:\.\.\/)+opengraph-image\.png/g, '/opengraph-image.png');
  return body;
}
