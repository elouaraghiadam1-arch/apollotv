# Apollo US Pricing Verification

## Approved Matrix

| Duration | 1 Device | 2 Devices | 3 Devices | 4 Devices |
|---|---:|---:|---:|---:|
| 1 Month | $23 | $39 | $78 | $117 |
| 3 Months | $37 | $63 | $126 | $189 |
| 6 Months | $47 | $80 | $160 | $240 |
| 12 Months | $67 | $114 | $228 | $342 |

The 6 Months / 3 Devices value is verified as **$160**.

## Automated Results

- Homepage pricing checks: 16/16 passed.
- Subscription pricing checks: 16/16 passed.
- Combined pricing checks: 32/32 passed.
- Homepage WhatsApp checks: 16/16 passed.
- Subscription WhatsApp checks: 16/16 passed.
- Combined WhatsApp checks: 32/32 passed.
- All links preserved the number `447460645940`.
- Every decoded message contained the selected duration, selected device tier, exact approved `$` total, and `USD`.
- No WhatsApp message was sent.

## Evidence

Machine-readable evidence is stored in `.qa/subscription-pricing-qa.json`. The test covers both `/` and `/subscription`, all four device selectors, all four terms, and six viewports per page.
