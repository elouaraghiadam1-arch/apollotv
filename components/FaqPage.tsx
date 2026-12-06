import Link from 'next/link';
import { useState } from 'react';
import { Icon } from './Icons';

export type FaqEntry = { question: string; answer: string };
export type FaqCategory = { title: string; entries: FaqEntry[] };

export const faqCategories: FaqCategory[] = [
  {
    title: 'General Apollo IPTV questions',
    entries: [
      { question: 'What is Apollo IPTV?', answer: 'Apollo IPTV is the search-facing name used on this site for the Apollo Group TV streaming subscription service. It describes an internet-delivered television setup that uses an account, compatible software, a supported device, and an internet connection rather than a traditional broadcast box.' },
      { question: 'What is Apollo TV?', answer: 'Apollo TV is another name customers may use when looking for the Apollo Group TV service presented here. It is a service name used on this site, not a claim of affiliation with an unrelated Apollo business, manufacturer, broadcaster, or platform owner.' },
      { question: 'How does IPTV work?', answer: 'IPTV delivers video using Internet Protocol networks. A compatible player requests an authorized stream, the device decodes it, and the television or screen displays it; quality depends on the source, account, app, hardware, display, and network working together.' },
      { question: 'What is the difference between an IPTV service and an IPTV player app?', answer: 'An IPTV service provides the account or authorized stream access, while a player app is software that organizes and plays a playlist or account. A player does not automatically include channels, create content rights, or prove that a service works on every platform.' },
      { question: 'Is IPTV legal in the United States?', answer: 'IPTV is a delivery technology and can be legal when the service distributes content with the necessary authorization. Legality depends on the provider, the content rights, and how the streams are distributed, so customers should review the service terms and request clarification before subscribing.' },
    ],
  },
  {
    title: 'Subscriptions and pricing',
    entries: [
      { question: 'What subscription durations are available?', answer: 'The available terms are 1, 3, 6, and 12 months. Each plan card shows the total for the selected term and device tier in USD, rather than presenting a separate monthly installment.' },
      { question: 'How much does Apollo IPTV cost?', answer: 'Approved totals range from $23 for 1 month and 1 device to $342 for 12 months and 4 devices. The complete pricing table is $23/$37/$47/$67 for 1 device, $39/$63/$80/$114 for 2 devices, $78/$126/$160/$228 for 3 devices, and $117/$189/$240/$342 for 4 devices across 1, 3, 6, and 12 months.' },
      { question: 'What do the 1-, 2-, 3-, and 4-device tiers mean?', answer: 'The tiers identify the number of devices included in the selected subscription option. They should not be treated as an automatic promise about simultaneous streams, app behavior, or every possible household arrangement; ask support about your intended use.' },
      { question: 'How do I choose the right subscription plan?', answer: 'Choose the exact term you want and start with the number of supported devices you actually plan to use. Check compatibility on the Devices page and compare the approved USD totals on the Subscription page before opening the existing subscription flow.' },
       { question: 'Who should I contact with subscription questions?', answer: 'Customer support is available 24 hours a day, 7 days a week through WhatsApp. Use the existing subscription flow or the Contact page for questions about a plan, account, device tier, renewal, billing, or setup. Ask for clarification before sending information through a channel that is not linked from this website.' },
       { question: 'Does my subscription renew automatically?', answer: 'No. Your Apollo IPTV subscription does not renew automatically. To renew your plan, contact us through WhatsApp and confirm your preferred subscription duration and device option. The website does not automatically charge customers.' },
    ],
  },
  {
    title: 'Compatible devices',
    entries: [
      { question: 'Does Apollo IPTV work on Amazon Firestick or Fire TV?', answer: 'Fire TV and Fire TV Stick are listed device paths, but the exact model, Fire OS version, player route, and current provider instructions still matter. Check the Firestick setup guide and confirm the route before relying on a particular device.' },
      { question: 'Does Apollo TV work on Android TV or Google TV?', answer: 'Android TV and Google TV can use compatible Android TV player routes when the app, account format, device, and remote are supported. Confirm the exact model and current Play Store or provider instructions rather than assuming every Android app works on every Google TV device.' },
      { question: 'Can I use Apollo IPTV on a Samsung or LG Smart TV?', answer: 'Samsung and LG use separate Tizen and webOS ecosystems, so native support depends on the exact model, region, store listing, and current instructions. Do not transfer Fire TV or Android installation steps to either platform without confirmation.' },
      { question: 'Does Apollo IPTV work on Roku or Apple TV?', answer: 'Native Apollo-specific support for Roku and Apple TV is not verified on this site. Check the current Roku channel store or Apple App Store and ask support before treating either platform as a confirmed setup path.' },
      { question: 'Can I use Apollo TV on phones, tablets, or computers?', answer: 'Android and iOS are listed device categories, but the exact app, operating-system version, account method, and screen controls require confirmation. Windows and macOS support is not verified here, so ask support before subscribing specifically for computer use.' },
    ],
  },
  {
    title: 'Installation and activation',
    entries: [
      { question: 'What should I prepare before installing a player?', answer: 'Identify the exact device and operating system, connect it to a stable network, check the official app store or approved app route, and review the plan and device tier you want. This prevents an app or instruction for one platform from being applied to another.' },
      { question: 'Which application should I use for Apollo IPTV?', answer: 'Use the player or application route confirmed for your exact device, operating system, and account. There is no single universal app claimed here for Fire TV, Android TV, Smart TV, Roku, Apple TV, phones, and computers.' },
      { question: 'How does Apollo TV activation work?', answer: 'Activation starts when you select a plan and use the existing pre-filled WhatsApp subscription flow. The support team explains the next account and configuration steps; this site does not promise a fixed activation time or a particular credential-delivery method.' },
      { question: 'What should I do if the installation instructions do not match my device?', answer: 'Stop before installing unverified software, record the device model and operating-system version, and contact support through the official Contact page or subscription flow. Platform security should not be bypassed to force an unsupported installation.' },
      { question: 'How do I test the setup after activation?', answer: 'Open the confirmed player, enter the account information exactly as provided, and test playback on the intended device and network. Check one stream first, then note the app, device, connection type, and error pattern if something fails.' },
    ],
  },
  {
    title: 'Streaming quality and troubleshooting',
    entries: [
      { question: 'Why does IPTV keep buffering?', answer: 'Buffering can come from weak or congested Wi-Fi, router load, device heat, app state, account issues, source conditions, or insufficient usable capacity for the selected stream. Change one variable at a time so you can identify the likely cause instead of reinstalling everything at once.' },
      { question: 'What internet speed is needed for IPTV?', answer: 'There is no single speed that guarantees every IPTV stream. Stable usable capacity, headroom for other household traffic, Wi-Fi quality, device capability, and the source bitrate all matter; test the connection where the screen is located, not only beside the router.' },
      { question: 'Is Ethernet better than Wi-Fi for streaming?', answer: 'Ethernet can reduce wireless interference and make the connection between the router and device more predictable. Good Wi-Fi can also work, but compare both paths at the same time and location before concluding that the internet service or the player is at fault.' },
      { question: 'What do I need for HD or 4K playback?', answer: 'HD and 4K playback require a capable source, player, device, display, HDMI path where applicable, and stable network with enough headroom. A 4K television does not turn every stream into 4K, and stable HD is preferable to interrupted higher resolution.' },
      { question: 'What should I check when playback stops or an app will not sign in?', answer: 'Check the account details, device date and time, app state, network path, available storage, software updates, and whether the problem affects one stream or all streams. Record the exact error and contact support if the issue remains after a controlled restart and network check.' },
    ],
  },
  {
    title: 'Account and customer support',
    entries: [
       { question: 'How can I contact Apollo IPTV support?', answer: 'Customer support is available 24 hours a day, 7 days a week through WhatsApp. Use the Contact page or the existing WhatsApp subscription flow for account, plan, compatibility, setup, and troubleshooting questions. Availability does not guarantee an immediate response; use links from this website and avoid sharing credentials through an unverified contact channel.' },
       { question: 'How do I ask about renewing my subscription?', answer: 'Contact support through WhatsApp and confirm your preferred subscription duration and device option. Customers choose whether to renew, requests are handled manually, and the website does not automatically charge customers.' },
      { question: 'Can I change the devices associated with my subscription?', answer: 'Ask support before moving an account to different hardware or changing a device tier. The site lists 1- to 4-device options, but it does not promise a transfer, upgrade, downgrade, or simultaneous-use result without confirmation.' },
      { question: 'How should I protect my account?', answer: 'Use the official support route, keep account details private, avoid reusing credentials, and do not share login information in public posts or with an unverified installer. Sign out on hardware you no longer control and contact support if you suspect unauthorized access.' },
      { question: 'How do I ask about billing, refunds, or a policy that is not listed?', answer: 'Contact support and request the current policy before making a purchase or change. If a specific refund, cancellation, billing, or account outcome is not stated on the applicable policy page, it should be treated as unconfirmed rather than assumed.' },
    ],
  },
];

export const faqEntries = faqCategories.flatMap((category) => category.entries);

export default function FaqPage() {
  return <>
    <div className="page-hero"><span>USA Help Center</span><h1>Apollo IPTV &amp; Apollo TV Frequently Asked Questions</h1><p>Find practical answers about subscriptions, compatible devices, setup, streaming quality, account questions, and support for US viewers.</p></div>
    <section className="section intro"><div className="container split"><div><div className="section-heading"><span>Start With The Basics</span><h2>Clear answers before you choose a setup</h2></div><p>This Apollo IPTV FAQ explains the service, internet television technology, approved plans, device checks, activation boundaries, and troubleshooting steps without assuming that every app or platform works the same way.</p><p>Apollo Group TV is the service presented on this site. <Link href="/">Apollo IPTV</Link> and Apollo TV are names customers may use when researching that service; compatibility and content availability still depend on the account, application, device, network, and authorization.</p><p>Use this page for concise answers, then visit the <Link href="/subscription">subscription plans</Link>, <Link href="/devices">device compatibility guide</Link>, <Link href="/how-it-works">setup overview</Link>, <Link href="/contact">support page</Link>, or <Link href="/about">About page</Link> for the next level of detail. If you are comparing a broader service overview, return to <Link href="/">Apollo TV</Link>.</p></div><div className="glass-stat"><strong>30</strong><span>original US-focused questions across six support categories</span></div></div></section>
    <section className="section alt"><div className="container"><div className="section-heading centered"><span>Frequently Asked Questions</span><h2>Browse Apollo TV help by topic</h2><p>Open a question to read the answer. The content is included in the server-rendered page so it remains available to users and assistive technology.</p></div><div className="faq-categories">{faqCategories.map((category) => <section className="faq-category" key={category.title}><h2>{category.title}</h2><FaqList entries={category.entries}/></section>)}</div></div></section>
    <section className="section advantage"><div className="container"><div className="section-heading"><span>Detailed US Guides</span><h2>Continue with a focused setup or troubleshooting guide</h2><p>The FAQ keeps common customer questions together. These existing US articles provide deeper instructions without turning this page into a duplicate installation or buffering guide.</p></div><div className="advantage-grid"><article><h3>Fire TV and player choices</h3><p>Compare the <Link href="/blog/best-iptv-players-firestick">best IPTV players for Firestick</Link> before selecting an app route.</p></article><article><h3>Firestick setup</h3><p>Follow the <Link href="/blog/how-to-set-up-iptv-firestick-usa">Firestick IPTV setup guide</Link> for model and platform checks.</p></article><article><h3>App comparison</h3><p>Read the <Link href="/blog/tivimate-vs-iptv-smarters-pro">TiviMate vs IPTV Smarters Pro comparison</Link> for player-specific tradeoffs.</p></article><article><h3>Playback and platform help</h3><p>Use the <Link href="/blog/how-to-fix-iptv-buffering">IPTV buffering troubleshooting guide</Link>, <Link href="/blog/iptv-smart-tv-usa">Smart TV compatibility guide</Link>, and <Link href="/blog/4k-iptv-streaming-usa">4K IPTV streaming guide</Link> for deeper context.</p></article></div><div className="section-link"><Link href="/blog">Browse all US streaming guides</Link><span> · </span><Link href="/contact">Ask support a question</Link></div></div></section>
  </>;
}

function FaqList({ entries }: { entries: FaqEntry[] }) {
  const [open, setOpen] = useState<number | null>(null);
  return <div>{entries.map((entry, index) => <div className="faq-item" key={entry.question}><button type="button" onClick={() => setOpen(open === index ? null : index)} aria-expanded={open === index}>{entry.question}<b className={open === index ? 'open' : ''}><Icon name="chevron" /></b></button><p hidden={open !== index}>{entry.answer}</p></div>)}</div>;
}
