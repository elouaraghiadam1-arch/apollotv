# Apollo US Homepage Internal Link Audit

## Homepage Outgoing Links

The homepage renders 36 internal links, including navigation and footer links. The added or verified contextual destinations are:

| Destination | Context |
|---|---|
| `/subscription` | plan selection and primary CTA |
| `/devices` | compatibility checks |
| `/how-it-works` | setup sequence |
| `/faq` | complete FAQ destination |
| `/about` | global company navigation |
| `/contact` | global support navigation |
| `/blog` | US guide index |
| `/blog/best-iptv-players-firestick` | Firestick player choice |
| `/blog/how-to-set-up-iptv-firestick-usa` | Firestick setup |
| `/blog/tivimate-vs-iptv-smarters-pro` | player comparison |
| `/blog/how-to-fix-iptv-buffering` | playback troubleshooting |
| `/blog/iptv-smart-tv-usa` | Smart TV compatibility |
| `/blog/4k-iptv-streaming-usa` | 4K performance |

All tested internal destinations returned HTTP 200. WhatsApp links remain external and preserve the existing UK number and GBP prefilled plan messages.

## Incoming Blog Brand Links

- The ten approved US articles remain unchanged.
- Existing audit evidence confirms exactly 2 visible contextual `<a href="/">Apollo IPTV</a>` links per article and exactly 20 total.
- The links remain direct, visible, clickable, and without `nofollow`, `sponsored`, or `ugc` attributes.

## Link Quality

- Homepage anchors describe the destination or task rather than repeating a keyword list.
- No homepage link was added solely to increase link count.
- No production-domain absolute links were added.
