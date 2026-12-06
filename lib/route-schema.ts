import { homepageFaqs } from '../components/HomePage';
import { subscriptionFaqs } from '../components/SubscriptionPage';
import { deviceFaqs } from '../components/DevicesPage';
import { howItWorksFaqs } from '../components/HowItWorksPage';
import { faqEntries } from '../components/FaqPage';
import { supportFaqs } from '../components/ContactPage';
import { pricingByDevice, pricingCurrency, subscriptionTerms } from './pricing';
import { siteConfig } from './site';

const questions = (entries: readonly (readonly [string, string])[]) => entries.map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } }));
const faqObjects = (entries: readonly { question: string; answer: string }[]) => entries.map(({ question, answer }) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } }));
const breadcrumb = (name: string, route: string) => ({ '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: siteConfig.siteUrl || '/' }, { '@type': 'ListItem', position: 2, name, item: siteConfig.siteUrl ? `${siteConfig.siteUrl}${route}` : route }] });
const webPage = (type: string, name: string, description: string, route: string) => ({ '@type': type, name, description, inLanguage: 'en-US', ...(siteConfig.siteUrl ? { url: `${siteConfig.siteUrl}${route}` } : {}) });

export function buildRouteSchema(route: string, title: string, description: string) {
  const page = (type = 'WebPage') => webPage(type, title, description, route);
  if (route === '/') return { '@context': 'https://schema.org', '@graph': [
    { '@type': 'Organization', name: siteConfig.name, description: 'The Apollo Group TV streaming subscription service presented on this website.', ...(siteConfig.siteUrl ? { url: siteConfig.siteUrl } : {}) },
    { '@type': 'WebSite', name: 'Apollo IPTV & Apollo TV', inLanguage: 'en-US', ...(siteConfig.siteUrl ? { url: siteConfig.siteUrl } : {}) },
    { ...page(), url: undefined },
    { '@type': 'FAQPage', mainEntity: questions(homepageFaqs) },
  ] };
  if (route === '/subscription') return { '@context': 'https://schema.org', '@graph': [page(), breadcrumb('Subscription', route), { '@type': 'Product', name: 'Apollo IPTV subscription plans', description, brand: { '@type': 'Brand', name: 'Apollo Group TV' }, offers: Object.entries(pricingByDevice).flatMap(([devices, terms]) => subscriptionTerms.map((months) => ({ '@type': 'Offer', name: `${months} Month${months > 1 ? 's' : ''}, ${devices} Device${Number(devices) > 1 ? 's' : ''}`, price: terms[months], priceCurrency: pricingCurrency }))) }, { '@type': 'FAQPage', mainEntity: questions(subscriptionFaqs) }] };
  if (route === '/devices') return { '@context': 'https://schema.org', '@graph': [page(), breadcrumb('Devices', route), { '@type': 'FAQPage', mainEntity: questions(deviceFaqs) }] };
  if (route === '/how-it-works') return { '@context': 'https://schema.org', '@graph': [page(), breadcrumb('How It Works', route), { '@type': 'FAQPage', mainEntity: questions(howItWorksFaqs.map(([question, answer]) => [question, answer.replace(/<[^>]+>/g, '')])) }] };
  if (route === '/faq') return { '@context': 'https://schema.org', '@graph': [page(), breadcrumb('FAQ', route), { '@type': 'FAQPage', mainEntity: faqObjects(faqEntries) }] };
  if (route === '/about') return { '@context': 'https://schema.org', '@graph': [page('AboutPage'), breadcrumb('About', route), { '@type': 'Organization', name: siteConfig.name, description: 'The Apollo Group TV streaming subscription service presented on this website.', ...(siteConfig.siteUrl ? { url: siteConfig.siteUrl } : {}) }] };
  if (route === '/contact') return { '@context': 'https://schema.org', '@graph': [page('ContactPage'), breadcrumb('Contact', route), { '@type': 'Organization', name: siteConfig.name, description: 'The Apollo Group TV streaming subscription service presented on this website.', ...(siteConfig.siteUrl ? { url: siteConfig.siteUrl } : {}), contactPoint: [{ '@type': 'ContactPoint', telephone: `+${siteConfig.whatsappNumber}`, contactType: 'customer support', url: siteConfig.whatsapp, availableLanguage: 'en-US', hoursAvailable: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], opens: '00:00', closes: '23:59' }] }] }, { '@type': 'FAQPage', mainEntity: questions(supportFaqs) }] };
  if (route === '/terms') return legalSchema('Terms and Conditions', description, route);
  if (route === '/privacy-policy') return legalSchema('Privacy Policy', description, route);
  if (route === '/refund-policy') return legalSchema('Refund Policy', description, route);
  return null;
}

function legalSchema(name: string, description: string, route: string) {
  return { '@context': 'https://schema.org', '@graph': [webPage('WebPage', name, description, route), breadcrumb(name, route)] };
}
