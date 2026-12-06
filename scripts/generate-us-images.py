from PIL import Image, ImageDraw, ImageFont
from pathlib import Path
import hashlib, json, random

OUT = Path('public/images/blog')
OUT.mkdir(parents=True, exist_ok=True)
FONT = '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'
BOLD = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
ARTICLES = [
    ('iptv-usa-trends-2027', 'US IPTV TRENDS 2027', 'connected TV', (20, 39, 76), (56, 189, 248)),
    ('firestick-players', 'FIRE TV PLAYERS', 'guide and remote', (33, 25, 16), (255, 167, 38)),
    ('nfl-christmas-day-2026', 'NFL CHRISTMAS 2026', 'football schedule', (10, 54, 43), (239, 68, 68)),
    ('nba-christmas-day-2026', 'NBA CHRISTMAS 2026', 'basketball schedule', (30, 35, 80), (251, 146, 60)),
    ('college-football-playoff-2026-27', 'CFP 2026-27', 'playoff bracket', (42, 27, 69), (167, 139, 250)),
    ('firestick-setup-usa', 'FIRE TV SETUP', 'device checklist', (15, 45, 68), (56, 189, 248)),
    ('tivimate-vs-smarters', 'PLAYER COMPARISON', 'TiviMate and Smarters', (22, 48, 45), (52, 211, 153)),
    ('iptv-buffering-fix', 'BUFFERING FIX', 'home network', (66, 36, 25), (251, 146, 60)),
    ('iptv-smart-tv-usa', 'US SMART TV GUIDE', 'Roku Samsung LG Apple TV', (20, 42, 63), (96, 165, 250)),
    ('4k-iptv-streaming-usa', '4K STREAMING', 'speed and HDMI', (33, 24, 70), (45, 212, 191)),
]
CAPTIONS = ['overview', 'device map', 'step checklist', 'comparison', 'settings', 'performance', 'home setup', 'troubleshooting', 'summary']

def font(size, bold=False):
    return ImageFont.truetype(BOLD if bold else FONT, size)

def icon(draw, kind, x, y, size, color):
    if 'football' in kind:
        draw.ellipse((x-size, y-size//2, x+size, y+size//2), outline=color, width=7)
        draw.line((x-size//2, y-size//3, x+size//2, y+size//3), fill=color, width=5)
        for offset in (-18, 0, 18):
            draw.line((x+offset, y-18, x+offset, y+18), fill=color, width=4)
    elif 'basketball' in kind:
        draw.ellipse((x-size, y-size, x+size, y+size), outline=color, width=7)
        draw.line((x-size, y, x+size, y), fill=color, width=4)
        draw.line((x, y-size, x, y+size), fill=color, width=4)
    elif 'network' in kind or 'connected' in kind:
        for radius in (size // 3, size * 2 // 3, size):
            draw.arc((x-radius, y-radius, x+radius, y+radius), 210, 330, fill=color, width=7)
        draw.ellipse((x-8, y+size//2, x+8, y+size//2+16), fill=color)
    elif 'bracket' in kind or 'comparison' in kind:
        for row in range(3):
            yy = y-size + row*size
            draw.rounded_rectangle((x-size, yy, x-20, yy+32), radius=8, outline=color, width=5)
            draw.rounded_rectangle((x+20, yy+size//3, x+size, yy+size//3+32), radius=8, outline=color, width=5)
            draw.line((x-20, yy+16, x+20, yy+size//3+16), fill=color, width=4)
    elif 'remote' in kind or 'device' in kind:
        draw.rounded_rectangle((x-size//3, y-size, x+size//3, y+size), radius=18, outline=color, width=7)
        for row in range(3):
            draw.ellipse((x-12, y-size//2+row*45, x+12, y-size//2+row*45+24), fill=color)
    elif 'speed' in kind or 'home' in kind:
        draw.arc((x-size, y-size, x+size, y+size), 180, 360, fill=color, width=8)
        draw.line((x, y, x+size//2, y-size//2), fill=color, width=8)
        draw.ellipse((x-10, y-10, x+10, y+10), fill=color)
    else:
        draw.rounded_rectangle((x-size, y-size*2//3, x+size, y+size*2//3), radius=16, outline=color, width=7)
        draw.polygon((x-25, y-32, x-25, y+32, x+35, y), fill=color)

manifest = []
seen = set()
for article_index, (slug, title, theme, bg, accent) in enumerate(ARTICLES):
    for number, caption in enumerate(CAPTIONS):
        width, height = (1200, 630) if number == 0 else (1200, 800)
        image = Image.new('RGB', (width, height), bg)
        draw = ImageDraw.Draw(image)
        random.seed(article_index * 100 + number)
        for _ in range(8):
            x = random.randint(-100, width - 100)
            y = random.randint(-100, height - 100)
            draw.rounded_rectangle((x, y, x + random.randint(150, 480), y + random.randint(100, 320)), radius=24, outline=accent, width=2)
        draw.rounded_rectangle((64, 64, width - 64, height - 64), radius=30, outline=accent, width=3)
        draw.text((110, 110), 'APOLLO IPTV / US EDITORIAL', fill=accent, font=font(26, True))
        draw.text((110, 175), title, fill='white', font=font(56 if number == 0 else 48, True))
        draw.text((110, 255), f'{caption.upper()} • {theme.upper()}', fill=accent, font=font(28))
        icon(draw, theme, width - 260, height // 2, 120, accent)
        draw.text((110, height - 125), 'Original local illustration • United States market', fill='white', font=font(22))
        draw.text((width - 270, height - 125), f'{article_index:02d}-{number:02d}', fill=accent, font=font(20, True))
        suffix = 'overview' if number == 0 else f'detail-{number}'
        filename = f'{slug}-{suffix}.webp'
        path = OUT / filename
        image.save(path, 'WEBP', quality=78, method=6)
        digest = hashlib.sha256(path.read_bytes()).hexdigest()
        if digest in seen:
            raise RuntimeError(f'duplicate image: {filename}')
        seen.add(digest)
        manifest.append({'article': slug, 'file': f'/images/blog/{filename}', 'width': width, 'height': height, 'sha256': digest, 'kind': 'hero' if number == 0 else 'supporting', 'caption': caption, 'provenance': 'original project-generated illustration'})

(OUT / 'manifest.json').write_text(json.dumps(manifest, indent=2) + '\n')
print(f'generated {len(manifest)} unique US illustrations')
