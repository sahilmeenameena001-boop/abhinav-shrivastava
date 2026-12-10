"""Prepares the client's own photographs (saved from his earlier site into PHOTO/old-site) for the site.
Run: python -I scripts/process-photos.py PHOTO/old-site
They are small originals, so each is enlarged, cleaned a little, sharpened and balanced, then saved as WebP."""
import sys
from pathlib import Path
from PIL import Image, ImageEnhance, ImageFilter, ImageOps

src = Path(sys.argv[1])
out = Path(__file__).resolve().parent.parent / 'public' / 'images'


def enhance(im, scale=2.0, sat=1.0, contrast=1.06, sharp=70, denoise=True):
    im = im.convert('RGB')
    if denoise:  # soften JPEG blocks before enlarging
        im = im.filter(ImageFilter.GaussianBlur(0.35))
    if scale != 1:
        im = im.resize((round(im.width * scale), round(im.height * scale)), Image.LANCZOS)
    im = ImageOps.autocontrast(im, cutoff=(0.3, 0.3), preserve_tone=True)
    im = ImageEnhance.Color(im).enhance(sat)
    im = ImageEnhance.Contrast(im).enhance(contrast)
    return im.filter(ImageFilter.UnsharpMask(radius=2.2, percent=sharp, threshold=2))


def save(im, name, widths):
    for tag, w in widths.items():
        v = im if im.width <= w else im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
        v.save(out / f'{name}-{tag}.webp', 'WEBP', quality=82, method=6)
        print(name, tag, v.size)


# Portrait: cropped to him, leaving out the lettering on the building behind.
p = Image.open(src / 'WhatsApp-Image-2024-12-31-at-2.15.20-PM-729x1024.jpeg')
save(enhance(p.crop((185, 424, 665, 1024)), 2.5, sat=0.86, contrast=1.03), 'portrait', {'lg': 1200, 'sm': 640})
# The office team.
save(enhance(Image.open(src / 'IMG_2267-1.jpg'), 2.3, sat=0.95), 'chamber', {'lg': 1600, 'sm': 800})
# The law reports.
save(enhance(Image.open(src / 'crop-2-1-scaled.jpg'), 1, sat=0.95, contrast=1.08, sharp=40, denoise=False), 'library', {'lg': 1920, 'sm': 960})
# Event announcements, in date order.
events = ['Advocate-Abhinav-Shrivastava-1024x769.jpg', 'Advocate-Abhinav-Shrivastava-in-an-Event-723x1024.jpg', 'Advocate-Abhinav-in-an-Event-674x1024.jpg', 'Abhinav-Shrivastava-Advocate-in-Event-724x1024.jpg', 'Abhinav-Shrivastava-Advocate-1024x819.jpg']
for i, f in enumerate(events, 1):
    e = Image.open(src / f)
    if i == 3:
        e = e.crop((0, 8, e.width, 958))  # drop the poster-maker's strip at the foot
    save(enhance(e, 1.5, sharp=50), f'event-{i}', {'lg': 1600})
