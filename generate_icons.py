#!/usr/bin/env python3
"""Generate squircle PWA icons — Vietnamese flag star motif."""
from PIL import Image, ImageDraw
import math, os

def squircle_mask(size, n=4.0):
    img = Image.new('L', (size, size), 0)
    draw = ImageDraw.Draw(img)
    cx = cy = size / 2
    r = size * 0.44
    pts = []
    for i in range(360):
        theta = 2 * math.pi * i / 360
        c, s = math.cos(theta), math.sin(theta)
        x = cx + r * math.copysign(abs(c)**(2/n), c)
        y = cy + r * math.copysign(abs(s)**(2/n), s)
        pts.append((x, y))
    draw.polygon(pts, fill=255)
    return img

def star_polygon(cx, cy, r_outer, r_inner, points=5):
    pts = []
    for i in range(points * 2):
        angle = math.pi * i / points - math.pi / 2
        r = r_outer if i % 2 == 0 else r_inner
        pts.append((cx + r * math.cos(angle), cy + r * math.sin(angle)))
    return pts

def create_icon(size):
    img = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)
    # Red background
    draw.rectangle([0, 0, size, size], fill=(200, 16, 46, 255))
    # Gold star
    cx, cy = size / 2, size / 2
    ro = size * 0.36
    ri = size * 0.15
    star = star_polygon(cx, cy, ro, ri)
    draw.polygon(star, fill=(255, 215, 0, 255))
    # Apply squircle mask
    mask = squircle_mask(size)
    result = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    result.paste(img, mask=mask)
    return result

os.makedirs('icons', exist_ok=True)
for s in [72, 96, 128, 144, 152, 192, 384, 512]:
    create_icon(s).save(f'icons/icon-{s}.png', 'PNG')
    print(f'icons/icon-{s}.png')
print('Done!')
