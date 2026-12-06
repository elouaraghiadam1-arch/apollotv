from PIL import Image, ImageDraw, ImageFont
from pathlib import Path
import json, math

root = Path('public/images/blog')
out = Path('.qa/contact-sheets')
out.mkdir(parents=True, exist_ok=True)
manifest = json.loads((root / 'manifest.json').read_text())
font = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 18)
for article in sorted({item['article'] for item in manifest}):
    items = [item for item in manifest if item['article'] == article]
    sheet = Image.new('RGB', (900, 780), '#101b31')
    draw = ImageDraw.Draw(sheet)
    for i, item in enumerate(items):
        image = Image.open(root / Path(item['file']).name).convert('RGB')
        image.thumbnail((280, 230))
        x = 20 + (i % 3) * 295
        y = 20 + (i // 3) * 250
        sheet.paste(image, (x, y))
        draw.text((x, y + 235), Path(item['file']).stem, fill='white', font=font)
    sheet.save(out / f'{article}.webp', 'WEBP', quality=82)
print(f'generated {len({item["article"] for item in manifest})} contact sheets')
