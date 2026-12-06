# Apollo Final Business Policy Consistency

## Consistent Active Policy Statements

| Policy | Active implementation status |
|---|---|
| WhatsApp-only contact | Active pages use the centralized `siteConfig.whatsapp` route. Static/legacy public HTML links were updated to `https://wa.me/212753936672`. |
| Manual renewal | Homepage, Subscription, How It Works, FAQ, Contact, Terms, and Refund Policy state that subscriptions do not renew automatically and renewal is handled manually through WhatsApp. |
| No automatic billing | Subscription, Terms, Privacy, Refund, FAQ, and Contact copy distinguish plan selection/communication from payment processing and state that the website does not automatically charge customers. |
| Payment workflow | Customers select duration and devices, review the exact USD total, open the pre-filled WhatsApp message, and discuss payment/activation directly through WhatsApp. |
| Refund review | Refund Policy and linked commercial/legal copy use individual, case-by-case review language without deadlines, guarantees, fees, non-refundable rules, or processor promises. |
| 24/7 support | Homepage, Subscription, How It Works, Devices, FAQ, About, Contact, Terms, and ContactPoint schema state 24-hour/7-day WhatsApp availability. Copy explicitly avoids an immediate-response guarantee. |
| Legal status | Terms, Privacy Policy, and Refund Policy remain owner-review drafts pending professional legal review. |
| Pricing | The approved 16-price matrix remains in `lib/pricing.ts`; no pricing source change was made. |

## Contradiction Audit

- Active source pages were searched for automatic renewal, recurring billing, refund guarantees/deadlines, support hours, unsupported response promises, checkout, payment gateways, and outdated WhatsApp numbers.
- Historical audit reports were preserved as historical evidence and were not rewritten.
- Static/legacy public HTML WhatsApp references were aligned with the approved number.
- FAQPage schema is generated from the updated FAQ data for homepage, subscription, devices, How It Works, FAQ, and contact routes.

## Remaining Qualifications

- 24/7 availability means the channel is available; it does not guarantee immediate response, resolution, activation time, or a particular support outcome.
- WhatsApp communication is not represented as payment processing.
- Legal, privacy, tax, rights, jurisdiction, identity, retention, and production-launch decisions remain pending where not verified.
