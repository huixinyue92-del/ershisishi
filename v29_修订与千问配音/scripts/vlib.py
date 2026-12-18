import os, io, sys
import numpy as np
from PIL import Image, ImageDraw

QC = r"D:\二十四食\全片连续动作_v1_20261201\v24立秋分件\qc"
COMP = os.path.join(QC, "complete")
FULL = os.path.join(QC, "full")
OUT = r"D:\二十四食\二十四食_BUG修复_v25\检查帧"
os.makedirs(OUT, exist_ok=True)
FPS = 25.0
_qc_override = None  # set to folder with master_%05d.tif for patched frames

def set_qc(folder):
    global _qc_override
    _qc_override = folder

def frame(t):
    """t in seconds -> HxWx3 uint8 RGB"""
    i = int(round(t * FPS))
    return frame_i(i)

def frame_i(i):
    if _qc_override:
        p = os.path.join(_qc_override, f"master_{i:05d}.tif")
        if os.path.exists(p):
            return np.array(Image.open(p).convert("RGB"))
    if 2155 <= i < 2315:
        p = os.path.join(FULL, f"open_{i-2155:05d}.tif")
    else:
        p = os.path.join(COMP, f"master_{i:05d}.tif")
    return np.array(Image.open(p).convert("RGB"))

def label(im, text):
    d = ImageDraw.Draw(im)
    d.rectangle([0, 0, 10 + 7*len(text), 20], fill=(0, 0, 0))
    d.text((4, 3), text, fill=(255, 255, 0))
    return im

def grid(name, tiles, cols=4, quality=90):
    w, h = tiles[0].size
    rows = (len(tiles) + cols - 1) // cols
    sh = Image.new("RGB", (w*cols, h*rows), (20, 20, 20))
    for k, im in enumerate(tiles):
        sh.paste(im, ((k % cols)*w, (k // cols)*h))
    p = os.path.join(OUT, name + ".jpg")
    sh.save(p, quality=quality)
    print(p, sh.size)

def crop_times(name, x, y, w, h, times, cols=4, zoom=1.0, src="in"):
    tiles = []
    for t in times:
        a = frame(t)[y:y+h, x:x+w]
        im = Image.fromarray(a)
        if zoom != 1.0:
            im = im.resize((int(w*zoom), int(h*zoom)), Image.LANCZOS)
        tiles.append(label(im, f"#{int(round(t*FPS))} {t:.2f}s"))
    grid(name, tiles, cols)

def frac_sheet(name, x, y, w, h, t0, t1, cols=5, zoom=1.0, step=1):
    i0, i1 = int(round(t0*FPS)), int(round(t1*FPS))
    tiles = []
    for i in range(i0, i1+1, step):
        a = frame_i(i)[y:y+h, x:x+w]
        im = Image.fromarray(a)
        if zoom != 1.0:
            im = im.resize((int(w*zoom), int(h*zoom)), Image.LANCZOS)
        tiles.append(label(im, f"#{i} {i/FPS:.2f}s"))
    grid(name, tiles, cols)

def full_times(name, times, cols=3, scale=0.33):
    tiles = []
    for t in times:
        im = Image.fromarray(frame(t)).resize((int(1920*scale), int(1080*scale)), Image.LANCZOS)
        tiles.append(label(im, f"{t:.2f}s"))
    grid(name, tiles, cols, quality=86)