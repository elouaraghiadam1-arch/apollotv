export type LegacyPage = { route: string; source: string; title: string; description: string };

export const legacyPages: LegacyPage[] = [
  { route: '/', source: '/legacy/www.apollostreamtv.com/index.html', title: 'Apollo IPTV & Apollo TV | IPTV Streaming USA', description: 'Explore Apollo IPTV and Apollo TV streaming options in the USA. Discover plans, compatible devices, setup guides, and support.' },
  { route: '/about', source: '/legacy/www.apollostreamtv.com/about.html', title: 'About Apollo Group TV | Our Streaming Platform', description: 'Learn about Apollo Group TV, the streaming subscription platform built around flexible plans, broad device support, and a straightforward customer experience.' },
  { route: '/refund-policy', source: '/legacy/www.apollostreamtv.com/refund-policy.html', title: 'Refund Policy | Apollo Group TV', description: 'Read the refund policy for Apollo Group TV subscription purchases, including how to contact support to request a refund.' },
  { route: '/devices', source: '/legacy/www.apollostreamtv.com/devices.html', title: 'Apollo IPTV Devices & Apollo TV Compatibility | USA', description: 'Explore Apollo IPTV device compatibility, streaming requirements, supported applications, and setup options for US viewers.' },
  { route: '/contact', source: '/legacy/www.apollostreamtv.com/contact.html', title: 'Contact Apollo Group TV Support | Subscription & Setup Help', description: 'Contact Apollo Group TV support for help with your subscription, setup, login, or billing questions by contact form or WhatsApp.' },
  { route: '/how-it-works', source: '/legacy/www.apollostreamtv.com/how-it-works.html', title: 'How Apollo IPTV & Apollo TV Work | USA Setup Guide', description: 'Learn how Apollo IPTV works, choose a subscription, check device compatibility, and follow the setup process with this practical US streaming guide.' },
  { route: '/terms', source: '/legacy/www.apollostreamtv.com/terms.html', title: 'Terms & Conditions | Apollo Group TV', description: 'Read the terms and conditions governing use of the Apollo Group TV streaming subscription service.' },
  { route: '/privacy-policy', source: '/legacy/www.apollostreamtv.com/privacy-policy.html', title: 'Privacy Policy | Apollo Group TV', description: 'Read how Apollo Group TV collects, uses, and protects information when you use our streaming subscription service.' },
  { route: '/subscription', source: '/legacy/www.apollostreamtv.com/subscription.html', title: 'Apollo IPTV Subscription & Apollo TV Plans | USA', description: 'Compare Apollo IPTV subscription plans and Apollo TV pricing in USD for 1 to 4 devices and 1, 3, 6, or 12-month terms.' },
  { route: '/faq', source: '/legacy/www.apollostreamtv.com/faq.html', title: 'Apollo Group TV FAQ: Login, Devices, Billing & Setup Answers', description: 'Answers to common questions about Apollo Group TV: login and app help, supported devices, plans and billing, setup, and troubleshooting.' },
];

export const legacyPageByRoute = Object.fromEntries(legacyPages.map((p) => [p.route, p]));
