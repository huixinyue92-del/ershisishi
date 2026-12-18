import os, sys, numpy as np, cv2
from PIL import Image

PATCHED = r"D:\二十四食\二十四食_BUG修复_v25\patched"
MASTER = r"D:\二十四食\全片连续动作_v1_20261201\v24立秋分件\qc\complete\master_%05d.tif"

def load_master(i):
    im = cv2.imdecode(np.fromfile(MASTER % i, dtype=np.uint8), cv2.IMREAD_UNCHANGED)
    return np.ascontiguousarray(im[..., :3])   # BGR

def save_patched(i, bgr):
    Image.fromarray(np.ascontiguousarray(bgr[..., ::-1])).save(os.path.join(PATCHED, "master_%05d.tif" % i))

# =====================================================================
# 1) 立冬 3082..3154 : dumpling dangling blob removed -> clean vest/radish (plate from 3030)
# =====================================================================
PLATE = load_master(3030)

def green_centroid(im):
    B = im[..., 0].astype(int); G = im[..., 1].astype(int); R = im[..., 2].astype(int)
    m = ((R - G) < 50) & ((G - B) > 45) & (G > 110) & (R < 235) & (B < 130)
    m[:480, :] = False; m[680:, :] = False; m[:, :1230] = False; m[:, 1450:] = False
    ys, xs = np.nonzero(m)
    return float(xs.mean()), float(ys.mean())

REF = green_centroid(load_master(3140))
POLY = np.array([(1276,604),(1290,606),(1302,612),(1322,617),(1342,615),(1354,611),(1356,625),
                 (1352,644),(1344,654),(1320,658),(1296,652),(1284,636),(1277,618)], np.float32)

for k in range(3081, 3155):
    im = load_master(k)
    gx, gy = green_centroid(im)
    dx, dy = gx - REF[0], gy - REF[1]
    p = (POLY + np.array([dx, dy], np.float32)).astype(np.int32)
    mask = np.zeros(im.shape[:2], np.uint8); cv2.fillPoly(mask, [p], 255)
    alpha = cv2.GaussianBlur(mask.astype(np.float32) / 255.0, (0, 0), 1.6)[..., None]
    # lightness check: match plate brightness to local frame vest neighborhood
    out = im.astype(np.float32) * (1 - alpha) + PLATE.astype(np.float32) * alpha
    out = np.clip(out, 0, 255).astype(np.uint8)
    save_patched(k, out)
    print("LD", k, round(dx, 1), round(dy, 1), flush=True)

# =====================================================================
# 2) 大雪 3358..3454 : lips blob -> neat pout, red-in-spoon -> spoon shadow
# =====================================================================
def build_dx_patch(im):
    out0 = im.copy()
    B, G, R = out0[..., 0].astype(int), out0[..., 1].astype(int), out0[..., 2].astype(int)
    red = (((R - G > 55) & (R > 150) & (G < 160))).astype(np.uint8)
    n, lab = cv2.connectedComponents(red)
    cid = lab[676, 1468]
    if cid == 0:
        ys, xs = np.nonzero(red); j = np.argmin((ys - 676) ** 2 + (xs - 1468) ** 2); cid = lab[ys[j], xs[j]]
    m_sp = ((lab == cid) & (np.indices(lab.shape)[1] < 1484)).astype(np.uint8) * 255
    m_sp = cv2.dilate(m_sp, np.ones((3, 3), np.uint8), iterations=1)
    inp = cv2.inpaint(out0, m_sp, 4, cv2.INPAINT_TELEA)
    soft = cv2.GaussianBlur(m_sp.astype(np.float32) / 255, (0, 0), 1.0)[..., None]
    tgt = np.zeros_like(out0, dtype=np.float32); tgt[:] = (104, 148, 196)
    tinted = inp.astype(np.float32) * 0.45 + tgt * 0.55
    out = np.clip(out0.astype(np.float32) * (1 - soft) + tinted * soft, 0, 255).astype(np.uint8)

    B, G, R = out[..., 0].astype(int), out[..., 1].astype(int), out[..., 2].astype(int)
    m_lip = np.zeros(out.shape[:2], np.uint8)
    lipred = ((R - G > 45) & (R > 120) & (G < 160))
    box = np.zeros(out.shape[:2], bool); box[601:631, 1456:1491] = True
    m_lip[(lipred & box)] = 255
    dil = cv2.dilate(m_lip, np.ones((5, 5), np.uint8))
    dark = ((R + G + B) < 430)
    m_lip[(dil > 0) & dark & box] = 255
    m_lip = cv2.dilate(m_lip, np.ones((3, 3), np.uint8), iterations=1)
    m_lip[~box] = 0
    res = out.astype(np.float32)
    skin = np.array([118, 181, 251], np.float32)
    rad = np.array([214, 236, 251], np.float32)
    for y in range(601, 631):
        for x in range(1456, 1491):
            if m_lip[y, x] == 0: continue
            yr = 617.8 + 0.0045 * (x - 1470.0) ** 2
            res[y, x] = rad if y > yr else skin
    softm = cv2.GaussianBlur((m_lip > 0).astype(np.float32), (0, 0), 1.0)[..., None]
    fillb = cv2.GaussianBlur(res, (0, 0), 0.6)
    res2 = np.clip(out.astype(np.float32) * (1 - softm) + fillb * softm, 0, 255).astype(np.uint8)
    for x in range(1458, 1489):
        yr = 617.8 + 0.0045 * (x - 1470.0) ** 2
        y0 = int(round(yr)); col = np.array([48, 72, 102], np.float32)
        res2[y0, x] = (res2[y0, x] * (1 - 0.55) + col * 0.55).astype(np.uint8)
        res2[y0 + 1, x] = (res2[y0 + 1, x] * (1 - 0.22) + col * 0.22).astype(np.uint8)
    S = 4
    x0, x1, y0, y1 = 1450, 1487, 594, 622
    cs_ = cv2.resize(res2[y0:y1, x0:x1], None, fx=S, fy=S, interpolation=cv2.INTER_CUBIC)
    cx, cy = 1467.5, 608.0
    off = np.array([x0 * S, y0 * S], np.float32)
    out_pts = np.array([[-7.4,-4.8],[-2.6,-6.5],[3.0,-6.1],[7.4,-1.1],[7.7,1.8],[4.4,5.1],
                        [0,6.4],[-4.4,5.5],[-7.7,2.0],[-8.0,-1.5]], np.float32) + np.array([cx, cy], np.float32)
    cv2.fillPoly(cs_, [(out_pts * S - off).astype(np.int32)], (42, 60, 112), lineType=cv2.LINE_AA)
    lip_pts = np.array([[-6.0,-3.8],[-1.6,-5.2],[2.8,-4.4],[6.0,-0.8],[6.0,1.6],[3.4,4.0],
                        [0,5.2],[-3.6,4.4],[-6.4,1.6],[-6.6,-1.2]], np.float32) + np.array([cx, cy], np.float32)
    cv2.fillPoly(cs_, [(lip_pts * S - off).astype(np.int32)], (64, 105, 218), lineType=cv2.LINE_AA)
    hole = np.array([[0.8,-1.8],[2.8,-1.2],[3.4,0.4],[2.4,2.0],[0.6,2.4],[-1.2,1.4],[-1.4,-0.2],[-0.6,-1.4]],
                    np.float32) + np.array([cx, cy], np.float32)
    cv2.fillPoly(cs_, [(hole * S - off).astype(np.int32)], (82, 102, 196), lineType=cv2.LINE_AA)
    hl = np.array([[-3.2,-3.0],[-1.4,-3.7],[-0.8,-2.8],[-2.4,-2.1]], np.float32) + np.array([cx, cy], np.float32)
    cv2.fillPoly(cs_, [(hl * S - off).astype(np.int32)], (128, 156, 236), lineType=cv2.LINE_AA)
    res2[y0:y1, x0:x1] = cv2.resize(cs_, (x1 - x0, y1 - y0), interpolation=cv2.INTER_AREA)
    return res2

BASE = load_master(3400)
PATCH = build_dx_patch(BASE)
diff = np.abs(PATCH.astype(int) - BASE.astype(int)).max(axis=2)
dm = (diff > 2).astype(np.uint8) * 255
dm = cv2.dilate(dm, np.ones((3, 3), np.uint8), iterations=1)
ALPHA = cv2.GaussianBlur(dm.astype(np.float32) / 255.0, (0, 0), 0.8)[..., None]
ys, xs = np.nonzero(dm); print("DX diff bbox x", xs.min(), xs.max(), "y", ys.min(), ys.max(), "px", int((dm > 0).sum()))
Image.fromarray(np.ascontiguousarray(PATCH[..., ::-1])).save(r"D:\二十四食\二十四食_BUG修复_v25\验收帧\newbug\dx_patch_master3400.png")

# track radish offset per frame relative to 3400
tpl = BASE[624:668, 1452:1496]
H, W = BASE.shape[:2]
for k in range(3357, 3455):
    im = load_master(k)
    r = cv2.matchTemplate(im[580:720, 1400:1560], tpl, cv2.TM_CCOEFF_NORMED)
    _, mx, _, ml = cv2.minMaxLoc(r)
    dx = ml[0] + 1400 - 1452; dy = ml[1] + 580 - 624
    if mx < 0.7: dx, dy = 0, 0
    # shifted patch
    M = np.float32([[1, 0, dx], [0, 1, dy]])
    ps = cv2.warpAffine(PATCH, M, (W, H), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
    al = np.roll(np.roll(ALPHA, dy, axis=0), dx, axis=1)
    out = im.astype(np.float32) * (1 - al) + ps.astype(np.float32) * al
    out = np.clip(out, 0, 255).astype(np.uint8)
    save_patched(k, out)
    print("DX", k, dx, dy, round(float(mx), 2), flush=True)

# AE rendered frames -> patched (RGB)
import glob
RD = r"D:\二十四食\二十四食_BUG修复_v25\ae\render"
for pat in ("ds_fix_*.tif", "dz_fix_*.tif"):
    for p in sorted(glob.glob(os.path.join(RD, pat))):
        n = int(os.path.basename(p).split("_")[-1].split(".")[0])
        im = Image.open(p).convert("RGB")
        im.save(os.path.join(PATCHED, "master_%05d.tif" % n))
        print("AE->patched", n, flush=True)
print("ALL DONE")
