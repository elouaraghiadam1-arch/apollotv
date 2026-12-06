# Apollo Final WhatsApp Payment Workflow

## Approved configuration

- Central configuration: `lib/site.ts`.
- Approved number: `212753936672`.
- Active URL: `https://wa.me/212753936672`.
- WhatsApp is the exclusive communication channel for subscription orders and payment arrangements.
- The site has no online checkout, payment gateway, credit-card form, or payment SDK.
- The website does not claim or invent a specific payment method or processor.

## Customer journey

1. Select a subscription duration.
2. Select the number of devices.
3. Review the exact USD total from `lib/pricing.ts`.
4. Click Subscribe.
5. Open WhatsApp with the selected duration, device tier, and exact USD total.
6. Contact the owner on WhatsApp to confirm the subscription and arrange payment.

Subscription messages are URL-encoded and use this structure:

```text
Hello Apollo IPTV,

I would like to subscribe to the following plan:

Duration: 12 Months
Devices: 1 Device
Total Price: $67 USD

Please provide the payment and activation instructions.
```

## Verification status

- Old number references in active React/TypeScript source: 0.
- Active WhatsApp links use `https://wa.me/212753936672` through `siteConfig.whatsapp`.
- Pricing QA: 32/32.
- WhatsApp URL QA: 32/32.
- Approved prices in `lib/pricing.ts`: unchanged.
- ContactPoint telephone schema: `+212753936672`.
- No WhatsApp messages were sent.

Legal pages remain owner-review drafts. Refund, cancellation, renewal, tax, business identity, data retention, legal jurisdiction, and any specific payment processor or method remain unconfirmed.
