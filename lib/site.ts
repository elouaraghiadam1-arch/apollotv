export const siteConfig = {
  name: 'Apollo Group TV',
  brandShort: 'Apollo IPTV',
  locale: 'en-US',
  region: 'US',
  currency: 'USD',
  whatsappNumber: '212753936672',
  supportAvailability: '24 hours a day, 7 days a week',
  supportLabel: '24/7 WhatsApp Support',
  renewalPolicy: 'Subscriptions do not renew automatically. Renewal requests are handled manually through WhatsApp.',
  refundPolicy: 'Refund requests are reviewed individually on a case-by-case basis.',
  // Final production domain is not purchased yet. Set NEXT_PUBLIC_SITE_URL when available.
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL || '').replace(/\/$/, ''),
  whatsapp: 'https://wa.me/212753936672',
  contactEmail: '',
  twitter: '',
};

export type WhatsAppIntent =
  | 'subscription'
  | 'subscriptionInquiry'
  | 'renewal'
  | 'technicalSupport'
  | 'deviceSetup'
  | 'compatibility'
  | 'refundReview'
  | 'paymentInquiry'
  | 'generalContact'
  | 'assistance';

export type WhatsAppContext = {
  months?: number;
  devices?: number;
  price?: number;
  deviceName?: string;
};

export function whatsappMessage(intent: WhatsAppIntent, context: WhatsAppContext = {}) {
  if (intent === 'subscription') {
    if (!context.months || !context.devices || context.price == null) {
      throw new Error('Subscription WhatsApp messages require months, devices, and price.');
    }
    const duration = `${context.months}-month`;
    const deviceLabel = `${context.devices} device${context.devices === 1 ? '' : 's'}`;
    return `Hi Apollo IPTV! I'd like the ${duration} plan for ${deviceLabel} ($${context.price} USD). How can I pay?`;
  }

  if (intent === 'deviceSetup' && context.deviceName) {
    return `Hi Apollo IPTV! I need help setting up my ${context.deviceName}.`;
  }

  const messages: Record<Exclude<WhatsAppIntent, 'subscription' | 'deviceSetup'>, string> = {
    subscriptionInquiry: "Hi Apollo IPTV! I'd like help choosing a subscription plan.",
    renewal: "Hi Apollo IPTV! I'd like to renew my subscription.",
    technicalSupport: 'Hi Apollo IPTV! I need help with my streaming service.',
    compatibility: "Hi Apollo IPTV! I'd like to check if my device is compatible.",
    refundReview: "Hi Apollo IPTV! I'd like to request a refund review.",
    paymentInquiry: "Hi Apollo IPTV! I'd like information about payment options.",
    generalContact: "Hi Apollo IPTV! I'd like more information about your service.",
    assistance: "Hi Apollo IPTV! I'd like some assistance.",
  };
  if (intent === 'deviceSetup') return 'Hi Apollo IPTV! I need help setting up my device.';
  return messages[intent];
}

export function whatsappUrl(intent: WhatsAppIntent, context: WhatsAppContext = {}) {
  return `${siteConfig.whatsapp}?text=${encodeURIComponent(whatsappMessage(intent, context))}`;
}

export function absoluteUrl(path: string) {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (!siteConfig.siteUrl) return clean;
  return `${siteConfig.siteUrl}${clean === '/' ? '' : clean}`;
}

export function pageUrl(path: string) {
  return absoluteUrl(path || '/');
}
