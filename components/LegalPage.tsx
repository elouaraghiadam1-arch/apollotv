import Link from 'next/link';
import { whatsappUrl } from '../lib/site';

type LegalKind = 'terms' | 'privacy' | 'refund';

const pageData = {
  terms: {
    eyebrow: 'Owner Review Draft',
    title: 'Terms and Conditions',
    description: 'Review the owner-review draft terms for Apollo IPTV subscriptions, supported devices, service access, customer use, and support.',
    intro: 'This is an original owner-review draft for the Apollo Group TV service presented on this website. It is not a statement that the owner has completed legal review, selected a governing jurisdiction, or approved every commercial rule below.',
  },
  privacy: {
    eyebrow: 'Owner Review Draft',
    title: 'Privacy Policy',
    description: 'Review the owner-review privacy draft for website requests, WhatsApp communications, technical information, third-party services, and privacy choices.',
    intro: 'This is an original owner-review privacy draft based on the current project code. It describes what is visible in the website implementation and identifies hosting, WhatsApp, retention, and legal-coverage questions that require confirmation before launch.',
  },
  refund: {
    eyebrow: 'Owner Approval Required',
    title: 'Refund Policy',
    description: 'Review the owner-approval refund draft for Apollo IPTV subscription requests, cancellation questions, and unresolved policy decisions.',
    intro: 'Refund requests are reviewed individually on a case-by-case basis. This page remains an owner-review draft pending professional legal review and does not create a guaranteed refund promise.',
  },
} as const;

export default function LegalPage({ kind }: { kind: LegalKind }) {
  const data = pageData[kind];
  return <>
    <div className="page-hero"><span>{data.eyebrow}</span><h1>{data.title}</h1><p>{data.intro}</p></div>
    {kind === 'terms' ? <TermsContent/> : kind === 'privacy' ? <PrivacyContent/> : <RefundContent/>}
  </>;
}

function LegalNav({ items }: { items: readonly string[] }) {
  return <nav className="legal-toc" aria-label="On this page"><strong>On this page</strong>{items.map(item => <a key={item} href={`#${slug(item)}`}>{item}</a>)}</nav>;
}

function LegalFrame({ children, nav }: { children: React.ReactNode; nav: readonly string[] }) {
  return <section className="section legal-section"><div className="container narrow"><LegalNav items={nav}/><div className="legal-copy">{children}</div><p className="legal-note"><strong>Owner review required:</strong> These draft pages are not legal advice and must be reviewed against the owner’s legal identity, business model, payment arrangements, jurisdiction, content rights, and applicable law before publication as binding policies.</p><div className="section-link"><Link href="/">Apollo IPTV</Link><span> · </span><Link href="/contact">Contact support</Link><span> · </span><Link href="/faq">Read the FAQ</Link></div></div></section>;
}

function TermsContent() {
  const nav = ['Introduction and scope', 'Service description', 'Eligibility and account responsibilities', 'Plans, pricing, and devices', 'Acceptable use and content rights', 'Access, availability, and security', 'Changes, cancellation, and refunds', 'Support and contact'];
  return <LegalFrame nav={nav}>
    <h2 id={slug(nav[0])}>Introduction and scope</h2><p>These draft Terms and Conditions describe proposed rules for using the Apollo Group TV website and any subscription service offered through it. Apollo IPTV and Apollo TV may appear as search or service names for the offering presented here; this site does not claim to be affiliated with another Apollo company, device maker, broadcaster, or platform owner.</p><p>Before publication, the owner should confirm the legal business name, contracting entity, business location, governing law, dispute process, and the version of these terms that customers will actually accept.</p>
    <h2 id={slug(nav[1])}>Service description</h2><p>The website presents an internet television subscription service intended for compatible devices and supported application routes. IPTV is a delivery technology, not a guarantee that a particular app, device, channel, stream, or content source is available. The <Link href="/devices">Devices page</Link> describes compatibility conservatively, and the <Link href="/how-it-works">How It Works page</Link> explains the setup sequence.</p>
    <h2 id={slug(nav[2])}>Eligibility and account responsibilities</h2><p>The owner has not approved a minimum age, geographic eligibility rule, account-transfer rule, or identity-verification process for this draft. Those decisions require owner and legal review. Customers should provide accurate information through the approved support route, protect account details, and avoid sharing passwords or payment credentials in ordinary messages.</p>
    <h2 id={slug(nav[3])}>Plans, pricing, and devices</h2><p>The current pricing configuration lists 1-, 3-, 6-, and 12-month terms and 1-, 2-, 3-, and 4-device options in USD. The <Link href="/subscription">Subscription page</Link> displays the approved totals. A device tier must not be interpreted as a promise about simultaneous streams unless the owner confirms that policy in writing. Payment arrangements are discussed directly through WhatsApp. The website has no integrated checkout or payment gateway.</p>
    <h2 id={slug(nav[4])}>Acceptable use and content rights</h2><p>The owner should publish a final acceptable-use rule before treating these terms as binding. Customers should not use the service unlawfully, bypass platform security, misuse another person’s account, or request access to content that the provider is not authorized to distribute. The owner must verify the content distribution rights and any copyright-notice process; this page does not claim a license or broadcasting authorization.</p>
    <h2 id={slug(nav[5])}>Access, availability, and security</h2><p>Device performance, application availability, network conditions, source conditions, and third-party platform policies can affect access. No uptime, uninterrupted service, error-free playback, device availability, or activation-time guarantee is approved here. The owner should also approve any account suspension, termination, security incident, limitation-of-liability, warranty, and accessibility language before publication.</p>
    <h2 id={slug(nav[6])}>Changes, cancellation, and refunds</h2><p>Your subscription does not renew automatically. Customers choose whether to renew by contacting support manually through WhatsApp and selecting an available subscription plan. The website does not automatically charge customers. Refund requests are reviewed individually on a case-by-case basis; review the <Link href="/refund-policy">Refund Policy draft</Link> and applicable consumer rights before assuming that a request qualifies.</p>
    <h2 id={slug(nav[7])}>Support and contact</h2><p>The currently approved contact path is <a href={whatsappUrl('generalContact')} target="_blank" rel="noreferrer">WhatsApp</a>. Customer support is available 24 hours a day, 7 days a week through WhatsApp, but availability does not guarantee an immediate response or a particular outcome. Customers can confirm a selected subscription and discuss payment arrangements through that conversation. Privacy practices are described separately in the <Link href="/privacy-policy">Privacy Policy draft</Link>. Questions about these proposed terms can be sent through <Link href="/contact">Contact</Link>.</p>
  </LegalFrame>;
}

function PrivacyContent() {
  const nav = ['Information visible in this implementation', 'Information sent voluntarily', 'Technical information and hosting', 'Cookies and similar technologies', 'WhatsApp and third parties', 'Uses and sharing', 'Retention and security', 'Privacy choices and children', 'Changes and contact'];
  return <LegalFrame nav={nav}>
    <h2 id={slug(nav[0])}>Information visible in this implementation</h2><p>The active Next.js project does not contain a contact form, account-registration form, payment integration, analytics tag, advertising pixel, explicit cookie code, local-storage call, session-storage call, or embedded third-party content. The site does render local images and links to other pages. This audit cannot determine what the hosting provider records in server logs or what services may be added outside the repository.</p>
    <h2 id={slug(nav[1])}>Information sent voluntarily</h2><p>If a visitor chooses to open WhatsApp and sends a message, the visitor may provide a name, account details, device information, subscription question, technical description, or other message content. The website code does not receive that WhatsApp conversation through a form. WhatsApp and its providers process messages under their own terms and privacy practices.</p><p>Subscription buttons may place the selected term, device count, and approved USD total in the WhatsApp URL message text. Review the message before sending it and do not include passwords, full payment-card details, security codes, or unnecessary sensitive information.</p>
    <h2 id={slug(nav[2])}>Technical information and hosting</h2><p>A web host, CDN, reverse proxy, browser, or Next.js runtime may process technical request information such as an IP address, user agent, requested URL, timestamps, referrer, or error data. The owner has not supplied the hosting provider, log configuration, storage location, access controls, or retention period, so this draft does not claim that technical information is not collected or is deleted after a fixed period.</p>
    <h2 id={slug(nav[3])}>Cookies and similar technologies</h2><p>No explicit cookie, local-storage, session-storage, analytics, or advertising implementation was found in the project audit. Browsers, hosting infrastructure, security services, or future third-party tools may still use technologies that are outside this repository. The owner should confirm whether any such services are enabled before publishing a final cookie or notice-at-collection statement.</p>
    <h2 id={slug(nav[4])}>WhatsApp and third parties</h2><p>The active contact link points to the owner-approved WhatsApp channel. Clicking the link takes the visitor to an independent service. WhatsApp may process device, account, message, and usage information under its own privacy documentation. This website does not control that independent processing.</p><p>No online checkout, payment gateway, payment SDK, analytics vendor, advertising network, email provider, or social-media integration is configured in the reviewed application code. Subscription inquiries and manual renewal requests are handled through WhatsApp, and payment arrangements are discussed there. The owner must update this policy if any external payment or support service is added.</p>
    <h2 id={slug(nav[5])}>Uses and sharing</h2><p>Based on the visible implementation, information voluntarily sent through the support route may be used to respond to the customer’s question, review a subscription inquiry, investigate a device or playback issue, or discuss a policy request. The owner has not confirmed internal access, service providers, international transfers, sale or sharing practices, or legal-disclosure procedures. No sale or sharing claim is made here.</p>
    <h2 id={slug(nav[6])}>Retention and security</h2><p>No retention period, deletion workflow, database, account system, or incident-response process has been verified. The owner should document where support and transaction records are stored, who can access them, how long they are retained, and how deletion or legal-preservation requests are handled. No absolute security promise is made.</p>
    <h2 id={slug(nav[7])}>Privacy choices and children</h2><p>Visitors can choose not to open WhatsApp and can use browser controls for local browser data, but those controls may not affect independent service or server logs. Applicability of the CCPA, other state privacy laws, children’s privacy rules, and any cross-border requirements depends on the owner’s identity, location, audience, data practices, thresholds, and contracts. The site does not knowingly target children, but no age-verification system is present.</p>
    <h2 id={slug(nav[8])}>Changes and contact</h2><p>The owner should date and approve a final version before publishing it as a binding privacy notice. Questions and privacy requests can currently be directed through the <Link href="/contact">Contact page</Link> and the verified <a href={whatsappUrl('generalContact')} target="_blank" rel="noreferrer">WhatsApp route</a>, subject to the owner confirming a lawful request method and identity-verification process.</p>
  </LegalFrame>;
}

function RefundContent() {
  const nav = ['Scope of this draft', 'Subscription payments', 'Refund eligibility', 'Technical support first', 'Duplicate or incorrect payments', 'Cancellation inquiries', 'How to request review', 'Processing information', 'Owner decisions required'];
  return <LegalFrame nav={nav}>
    <h2 id={slug(nav[0])}>Scope of this draft</h2><p>This Refund Policy is an owner-review draft pending professional legal review. Refund requests are reviewed individually on a case-by-case basis. Nothing on this page should be treated as a guaranteed refund promise or as a waiver of rights under applicable law.</p>
    <h2 id={slug(nav[1])}>Subscription payments</h2><p>The <Link href="/subscription">Subscription page</Link> displays approved USD totals for 1-, 3-, 6-, and 12-month terms and 1- to 4-device options. The existing WhatsApp flow carries the selected plan information. Customers contact the owner on WhatsApp to confirm the subscription and arrange payment. This website has no online checkout, payment gateway, card form, or payment SDK. Specific payment methods, processor, billing descriptor, taxes, transaction records, and chargeback process remain unconfirmed in this draft.</p>
    <h2 id={slug(nav[2])}>Refund eligibility</h2><p>Each request is reviewed individually according to the circumstances of the request and applicable consumer protection requirements. This draft does not promise a refund, automatic eligibility, a deadline, a guaranteed outcome, or a particular refund method.</p>
    <h2 id={slug(nav[3])}>Technical support first</h2><p>Customers who experience a problem with their subscription may contact Apollo IPTV through WhatsApp to explain the situation and request a review. Technical support may help resolve service-related problems, but support assistance is not a promise that a refund will be approved or that a technical issue will be resolved.</p>
    <h2 id={slug(nav[4])}>Duplicate or incorrect payments</h2><p>If a customer believes a payment was duplicated or the selected plan information was incorrect, they should preserve the relevant non-sensitive transaction details and contact support through the <Link href="/contact">Contact page</Link>. Do not send full card numbers, security codes, passwords, or banking credentials through WhatsApp.</p>
    <h2 id={slug(nav[5])}>Cancellation inquiries</h2><p>Your subscription does not renew automatically. Customers choose whether to renew and can contact support manually through WhatsApp to select an available plan. This draft does not specify cancellation fees, access after cancellation, or a processing time. Applicable statutory consumer rights remain unaffected.</p>
    <h2 id={slug(nav[6])}>How to request review</h2><p>Use the approved <a href={whatsappUrl('refundReview')} target="_blank" rel="noreferrer">WhatsApp route</a> or the <Link href="/contact">Contact page</Link>. Include relevant subscription information, such as the selected term and device tier, and a concise description of the issue. A non-sensitive transaction reference may help if available. Customers should not send passwords, full payment credentials, card numbers, or security codes.</p>
    <h2 id={slug(nav[7])}>Processing information</h2><p>No processing deadline, approval standard, refund method, partial-refund calculation, or confirmation format has been supplied. Support should explain the next step after the owner approves the final policy. This page does not promise that a request will be accepted, processed within a particular period, or returned through a particular payment method.</p>
    <h2 id={slug(nav[8])}>Owner decisions required</h2><ul><li>Final legal review of this case-by-case review process.</li><li>How the policy interacts with mandatory federal or state consumer rights.</li><li>Any lawful request-verification and record-handling process.</li></ul><p>Until professional legal review is complete, customers should treat this page as a transparent owner-review draft, not a final refund policy.</p>
  </LegalFrame>;
}

function slug(value: string) { return value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
