# Apollo Final WhatsApp Message Verification

## Result

- Rendered WhatsApp actions discovered across the 21 intended routes: **39**.
- Tested rendered actions: **39/39** use `https://wa.me/212753936672`.
- Correct intent matches: **39/39**.
- Incorrect messages: **0**.
- Outdated-number references in active source and HTML: **0**. Historical reports containing prior numbers were preserved.
- Selected-plan pricing message verification: **32/32**.
- No WhatsApp message was sent.

## Centralized Builder

`lib/site.ts` now exports typed `WhatsAppIntent`, `WhatsAppContext`, `whatsappMessage()`, and `whatsappUrl()`. `lib/pricing.ts` remains the price source of truth and calls the builder with the selected duration, devices, and calculated price.

## Final Templates

| Intent | Message |
|---|---|
| Subscription | `Hi Apollo IPTV! I'd like the {duration}-month plan for {device(s)} (${price} USD). How can I pay?` |
| Subscription inquiry | `Hi Apollo IPTV! I'd like help choosing a subscription plan.` |
| Renewal | `Hi Apollo IPTV! I'd like to renew my subscription.` |
| Technical support | `Hi Apollo IPTV! I need help with my streaming service.` |
| Device setup | `Hi Apollo IPTV! I need help setting up my device.` |
| Device-specific setup | `Hi Apollo IPTV! I need help setting up my {device}.` |
| Compatibility | `Hi Apollo IPTV! I'd like to check if my device is compatible.` |
| Refund review | `Hi Apollo IPTV! I'd like to request a refund review.` |
| Payment inquiry | `Hi Apollo IPTV! I'd like information about payment options.` |
| General contact | `Hi Apollo IPTV! I'd like more information about your service.` |
| Assistance | `Hi Apollo IPTV! I'd like some assistance.` |

All messages are URL-encoded by the centralized builder. Plan messages use singular `device` and plural `devices` correctly and use the selected approved USD total.
