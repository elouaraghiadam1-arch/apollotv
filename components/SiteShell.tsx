import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/router';
import { ReactNode, useState } from 'react';
import { Icon } from './Icons';
import { siteConfig, whatsappUrl } from '../lib/site';

const navigation = [
  ['Home', '/'], ['Subscription', '/subscription'], ['Devices', '/devices'],
  ['How It Works', '/how-it-works'], ['FAQ', '/faq'], ['Blog', '/blog'],
  ['About', '/about'], ['Contact', '/contact'],
] as const;

export function Header() {
  const { pathname, asPath } = useRouter();
  const [open, setOpen] = useState(false);
  const current = asPath.split('?')[0];
  return <header className="site-header">
    <div className="nav-wrap">
      <Link href="/" className="brand" aria-label="Apollo Group TV home">
        <Image src="/apollostreamtv-logo.webp" alt="Apollo Stream TV" width={151} height={50} priority />
      </Link>
      <nav className="desktop-nav" aria-label="Primary navigation">
        {navigation.map(([label, href]) => <Link key={href} href={href} className={current === href ? 'active' : ''}>{label}</Link>)}
      </nav>
      <Link href="/subscription" className="button button-small desktop-cta">View Plans</Link>
      <button className="menu-button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? 'Close menu' : 'Open menu'}>
        <span/><span/><span/>
      </button>
    </div>
    {open && <nav id="mobile-nav" className="mobile-nav" aria-label="Mobile navigation">
      {navigation.map(([label, href]) => <Link key={href} href={href} onClick={() => setOpen(false)} className={current === href ? 'active' : ''}>{label}</Link>)}
      <Link href="/subscription" className="button" onClick={() => setOpen(false)}>View Plans</Link>
    </nav>}
  </header>;
}

export function Footer() {
  return <footer className="footer">
    <div className="footer-grid container">
      <div className="footer-brand">
        <Link href="/"><Image src="/apollostreamtv-logo.webp" alt="Apollo Stream TV" width={180} height={60} /></Link>
        <p>Apollo Group TV is an IPTV streaming subscription service for US viewers using supported Smart TV, phone, tablet, and streaming devices.</p>
         <a className="whatsapp" href={whatsappUrl('technicalSupport')} target="_blank" rel="noreferrer"><Icon name="message"/>24/7 WhatsApp Support</a>
      </div>
      <FooterColumn title="Product" links={[["Subscription Plans", "/subscription"], ["Supported Devices", "/devices"], ["How It Works", "/how-it-works"]]} />
      <FooterColumn title="Support" links={[["FAQ", "/faq"], ["Contact", "/contact"], ["Blog", "/blog"]]} />
      <FooterColumn title="Company" links={[["About Apollo Group TV", "/about"], ["Contact", "/contact"]]} />
      <FooterColumn title="Legal" links={[["Privacy Policy", "/privacy-policy"], ["Terms & Conditions", "/terms"], ["Refund Policy", "/refund-policy"]]} />
    </div>
    <div className="footer-bottom container">
      <p>© 2026 Apollo Group TV. All rights reserved.</p><p>US IPTV streaming, built for supported devices.</p>
    </div>
  </footer>;
}

function FooterColumn({ title, links }: { title: string; links: readonly (readonly [string, string])[] }) {
  return <div className="footer-column"><h3>{title}</h3>{links.map(([label, href]) => <Link key={href + label} href={href}>{label}</Link>)}</div>;
}

export function SiteShell({ children }: { children: ReactNode }) {
  return <><a href="#main-content" className="skip-link">Skip to content</a><Header/><main id="main-content">{children}</main><Footer/></>;
}

export function PageCTA() {
  return <section className="final-cta"><div className="container"><h2>Ready to start streaming with Apollo Group TV?</h2><p>Choose your plan, then contact us on WhatsApp to confirm your selected subscription and arrange payment. Customer support is available 24 hours a day, 7 days a week.</p><div className="button-row"><Link href="/subscription" className="button">Choose Your Plan</Link><Link href="/contact" className="button button-ghost">Contact Us</Link></div></div></section>;
}
