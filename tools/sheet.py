"""Contact sheet: python sheet.py OUT.jpg img1 img2 ... (labels = index)"""
import sys
from PIL import Image, ImageDraw
out, files = sys.argv[1], sys.argv[2:]
W, H, C = 320, 220, 4
rows = (len(files) + C - 1) // C
sheet = Image.new("RGB", (W * C, H * rows), "black")
d = ImageDraw.Draw(sheet)
for k, f in enumerate(files):
    try:
        im = Image.open(f).convert("RGB"); im.thumbnail((W, H))
    except Exception:
        continue
    x, y = (k % C) * W, (k // C) * H
    sheet.paste(im, (x, y)); d.text((x + 4, y + 4), str(k), fill="yellow")
sheet.save(out, quality=85)
