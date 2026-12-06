import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { Icon } from './Icons';
import { deviceOptions, pricingCurrency, priceFor, subscriptionTerms, whatsappPlanUrl } from '../lib/pricing';

export function Pricing({compact=false}:{compact?:boolean}) {
  const [devices,setDevices] = useState(1);
  return <section className="section pricing-section" id="plans"><div className="container">
     <div className="section-heading centered"><span>USA Subscription Plans</span><h2>Explore Apollo TV subscription plans</h2><p>Pick 1 to 4 devices, compare every term side by side, and subscribe through WhatsApp. All approved totals are shown in USD.</p></div>
    <div className="device-tabs" role="tablist" aria-label="Number of devices">{deviceOptions.map(value=><button key={value} role="tab" aria-selected={devices===value} className={devices===value?'active':''} onClick={()=>setDevices(value)}>{value} Device{value>1?'s':''}</button>)}</div>
    <p className="price-context">Showing plans for {devices} device{devices>1?'s':''}. Prices are the total for each term, in {pricingCurrency}.</p>
    <div className="price-grid">{subscriptionTerms.map(term=><article key={term} className={'price-card '+(term===6?'popular':'')}>
      {term===6&&<div className="popular-badge">Most Popular</div>}<h3>{term} Month{term>1?'s':''}</h3><div className="device-label">{devices} Device{devices>1?'s':''}</div>
      <div className="price"><b>${priceFor(devices, term)}</b> <span>{pricingCurrency}</span></div><p className="billing">Total price · billed every {term} month{term>1?'s':''}</p>
      <ul><li><Icon name="check"/>Plan includes {devices} device{devices>1?'s':''}</li><li><Icon name="check"/>One Apollo Group TV account across your supported devices</li><li><Icon name="check"/>Ongoing platform updates included</li><li><Icon name="check"/>Access to responsive customer support</li></ul>
      <a className="button button-block" target="_blank" rel="noreferrer" href={whatsappPlanUrl(term, devices)}>Subscribe</a>
    </article>)}</div>
      {!compact&&<p className="pricing-note">Choose a plan and tap Subscribe — WhatsApp opens with your duration, device tier, and exact USD total already filled in. Contact us on WhatsApp to confirm your selected subscription and arrange payment. Subscriptions do not renew automatically; renewal requests are handled manually through WhatsApp.</p>}
  </div></section>;
}

const features = [
  ['devices','One account, every screen','Sign in with the same Apollo IPTV account across your supported devices.'],
  ['zap','Built for smooth performance','Streaming technology tuned for stable playback — actual results depend on your device and connection.'],
  ['layers','Flexible device tiers','Choose whether you need one screen or multiple screens streaming at once.'],
  ['grid','Flexible plan lengths','Pick a 1, 3, 6, or 12-month term — whatever fits your household.'],
  ['headphones','24/7 WhatsApp support','Contact Apollo IPTV support 24 hours a day, 7 days a week for setup, account, and device questions.'],
  ['refresh','Ongoing platform updates','The Apollo TV app is maintained and improved over time.'],
  ['lock','Secure account management','Manage your subscription through a secure, straightforward account system.'],
  ['shield','Transparent plan terms','Clear terms with no hidden steps — know exactly what a plan includes before you choose it.'],
] as const;

export default function HomePage(){return <>
  <section className="hero"><div className="hero-bg"/><div className="hero-content container"><span className="eyebrow-light">US IPTV Streaming</span><h1>Apollo IPTV &amp; Apollo TV Streaming in the USA</h1><p>Apollo Group TV is the streaming service presented on this site. Apollo IPTV and Apollo TV are the search names customers may use when exploring a flexible internet TV setup for compatible devices.</p><div className="button-row"><Link href="/subscription" className="button">View Subscription Plans</Link><Link href="/how-it-works" className="button button-ghost">How It Works</Link></div><ul className="hero-points"><li><Icon name="check"/>Flexible device support</li><li><Icon name="check"/>Simple setup</li><li><Icon name="check"/>Responsive customer support</li></ul></div></section>
  <div className="platform-strip"><span><Icon name="windows"/>Windows</span><span><Icon name="android"/>Android</span><span><Icon name="apple"/>Apple</span><span><Icon name="fire"/>Fire TV</span><span><Icon name="fire"/>Fire TV Stick</span></div>
  <Pricing/>
   <section className="section intro"><div className="container split"><div><div className="section-heading"><span>IPTV USA</span><h2>What is Apollo IPTV?</h2></div><p>Apollo Group TV is an IPTV streaming subscription platform for US viewers. Instead of a separate box, you sign in to a supported player with one account on compatible devices you already own, including Smart TV, Fire TV, Android TV, Android, and iOS.</p><p>The service name used on this site is Apollo Group TV; Apollo IPTV and Apollo TV describe the same on-site service context, not an affiliation with an unrelated Apollo company. Check the <Link href="/devices">supported devices</Link>, compare <Link href="/subscription">subscription plans and pricing</Link>, or see <Link href="/how-it-works">how setup works</Link> before subscribing.</p><p>Already subscribed? Use the <Link href="/blog/how-to-set-up-iptv-firestick-usa">Firestick setup guide</Link>, the <Link href="/blog/iptv-smart-tv-usa">Smart TV compatibility guide</Link>, or our <Link href="/blog/how-to-fix-iptv-buffering">buffering troubleshooting guide</Link>.</p></div><div className="glass-stat"><strong>1</strong><span>account across every supported screen</span></div></div></section>
   <section className="section alt"><div className="container"><div className="section-heading centered"><span>Why Apollo IPTV</span><h2>A practical IPTV streaming service for US households</h2><p>Apollo TV combines flexible device tiers, supported-app guidance, and account help without promising that every device or stream behaves identically.</p></div><div className="feature-grid">{features.map(([icon,title,text])=><article className="feature-card" key={title}><i><Icon name={icon}/></i><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
   <section className="section advantage"><div className="container"><div className="section-heading"><span>The Apollo TV Difference</span><h2>Streaming guidance built around real households</h2><p>Choose a device, plan, and setup path that match your household instead of assuming every IPTV app, television, or network works the same way.</p></div><div className="advantage-grid"><article><h3>Streaming technology, not a rigid box</h3><p>A software platform that moves with you across supported devices.</p></article><article><h3>Plans that scale with your household</h3><p>Start with one device and choose a tier for the number of screens you need.</p></article><article><h3>24/7 WhatsApp support</h3><p>Customer support is available 24 hours a day, 7 days a week through WhatsApp. Availability does not guarantee an immediate response.</p></article><article><h3>Manual renewal by choice</h3><p>Subscriptions do not renew automatically. Contact support through WhatsApp when you choose to renew.</p></article></div><div className="section-link"><Link href="/blog">Read all US streaming guides</Link></div><div className="section-link guide-links"><Link href="/blog/best-iptv-players-firestick">Best IPTV players for Firestick</Link><Link href="/blog/tivimate-vs-iptv-smarters-pro">TiviMate vs IPTV Smarters Pro</Link><Link href="/blog/4k-iptv-streaming-usa">4K IPTV streaming guide</Link></div></div></section>
   <section className="section app-preview"><div className="container split"><div><div className="section-heading"><span>Inside the App</span><h2>Explore a streaming interface built for discovery</h2></div><p>Browse live TV, sport, films, and series from one clean interface. The preview shows the Apollo Group TV app layout; available content and playback depend on the account, app, device, and authorized source.</p></div><Image src="/assets/apollo-movie-detail205d.webp" alt="Apollo Group TV streaming app interface preview" width={1672} height={941} /></div></section>
   <section className="section devices-home"><div className="container"><div className="section-heading centered"><span>Stream Anywhere</span><h2>Apollo IPTV on the Devices You Already Own</h2><p>From the living room to the device in your pocket, check the exact model and current app support first.</p></div><div className="device-grid">{([['tv','Smart TV'],['android','Android'],['apple','iOS'],['fire','Fire TV'],['monitor','Android TV'],['devices','Other Compatible Platforms']] as const).map(([icon,label])=><div key={label}><b><Icon name={icon}/></b><span>{label}</span></div>)}</div><div className="centered-action"><Link className="button button-outline" href="/devices">See Full Device Compatibility</Link></div></div></section>
   <section className="section steps"><div className="container"><div className="section-heading centered"><span>How It Works</span><h2>From sign-up to streaming in four steps</h2><p>Setup means choosing a plan, confirming device compatibility, receiving account instructions, and testing playback on your own connection.</p></div><div className="steps-grid">{([['sliders','Choose a subscription plan','Compare subscription lengths and 1- to 4-device options.'],['message','Contact us on WhatsApp','Tap Subscribe and send the pre-filled plan message.'],['shield','Complete your subscription','Our team replies with instructions and account details.'],['play','Start streaming','Open the supported app, sign in, and test playback.']] as const).map(([icon,title,text],i)=><article key={title}><b>{i+1}</b><i><Icon name={icon}/></i><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
  <FAQPreview/>
</>}

function FAQPreview(){
   const questions=homepageFaqs;
  const [open,setOpen]=useState(0);
  return <section className="section faq-preview"><div className="container narrow"><div className="section-heading centered"><span>Frequently Asked Questions</span><h2>Answers before you subscribe</h2></div>{questions.map(([q,a],i)=><div className="faq-item" key={q}><button onClick={()=>setOpen(open===i?-1:i)} aria-expanded={open===i}>{q}<b className={open===i?'open':''}><Icon name="chevron"/></b></button>{open===i&&<p>{a}</p>}</div>)}<div className="centered-action"><Link href="/faq" className="button button-outline">View all FAQs</Link></div></div></section>;
}

export const homepageFaqs = [
  ['What is Apollo IPTV?', 'Apollo IPTV is the search-facing name used here for the Apollo Group TV streaming subscription service, which is designed for supported apps and devices.'],
  ['What is Apollo TV?', 'Apollo TV is another name customers may use when looking for the Apollo Group TV service presented on this site. It is not presented as an unrelated company or official affiliate of another Apollo business.'],
   ['How do the subscription plans work?', 'Choose a 1, 3, 6, or 12-month term and a tier for 1, 2, 3, or 4 devices. Current approved totals are displayed in USD.'],
  ['Which devices are supported?', 'The current device guidance covers Smart TV, Android, iOS, Fire TV, Android TV, and select other platforms. Check the exact model and current app support before subscribing.'],
  ['Can I use Apollo IPTV on Firestick?', 'Fire TV is one supported setup path. Follow the Firestick guide and confirm the exact model, operating system, app route, and account instructions.'],
  ['What internet speed is recommended?', 'There is no single speed that guarantees every stream. Stable usable capacity, Wi-Fi quality, device capability, source bitrate, and household traffic all affect playback.'],
  ['How many devices can be connected?', 'Plans are available for 1 to 4 devices, and the selected tier determines how many screens can stream at once.'],
   ['How does customer support work?', 'Customer support is available 24 hours a day, 7 days a week through WhatsApp. Use the subscription flow or Contact page for plan, account, setup, and device questions; availability does not guarantee an immediate response.'],
   ['Does my subscription renew automatically?', 'No. Your Apollo IPTV subscription does not renew automatically. To renew, contact us through WhatsApp and confirm your preferred subscription duration and device option.'],
  ['How can common streaming problems be resolved?', 'Check the device, app, account, Wi-Fi path, and stream pattern one variable at a time. The buffering troubleshooting guide provides a practical diagnostic sequence.'],
] as const;
