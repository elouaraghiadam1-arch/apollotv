# Apollo US Devices Internal Link Audit

## Contextual Homepage Links

The Devices page contains exactly two non-template homepage links:

```html
<p>...start with <a href="/">Apollo IPTV</a> and compare the setup path rather than treating a platform name as a guarantee.</p>
<p>...Return to <a href="/">Apollo TV</a> if you want to review the broader service context first.</p>
```

Both are visible, direct, clickable links without `nofollow`, `sponsored`, or `ugc` attributes. Header, footer, skip-link, logo, and navigation links are excluded.

## Relevant Existing Routes

| Route | Use |
|---|---|
| `/` | broader service context and two brand links |
| `/subscription` | device tiers and approved USD plans |
| `/how-it-works` | activation process |
| `/faq` | general support questions |
| `/contact` | compatibility support |
| `/blog` | US guide index |

## Evergreen Article Links

- `/blog/best-iptv-players-firestick`
- `/blog/how-to-set-up-iptv-firestick-usa`
- `/blog/tivimate-vs-iptv-smarters-pro`
- `/blog/how-to-fix-iptv-buffering`
- `/blog/iptv-smart-tv-usa`
- `/blog/4k-iptv-streaming-usa`

All were verified against the current blog registry and returned HTTP 200. Existing subscription-to-homepage links and all 20 blog-to-homepage links were not modified.
