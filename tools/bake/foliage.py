"""Shrinks the baked foliage sheets and spreads leaf colour under the cut-out edge, so distant leaves have no dark rim."""
import cv2, numpy as np, sys
src, out = sys.argv[1:3]
def fill(rgb, a):
    # pull-push: average the known pixels at every scale, then fill holes from the coarser one
    lv = [(rgb * a[..., None], a)]
    while min(lv[-1][1].shape) > 2:
        c, w = lv[-1]; lv.append((cv2.resize(c, None, fx=.5, fy=.5, interpolation=cv2.INTER_AREA), cv2.resize(w, None, fx=.5, fy=.5, interpolation=cv2.INTER_AREA)))
    cur = lv[-1][0] / np.maximum(lv[-1][1], 1e-6)[..., None]
    for c, w in reversed(lv[:-1]):
        up = cv2.resize(cur, (w.shape[1], w.shape[0]), interpolation=cv2.INTER_LINEAR); k = np.clip(w * 4, 0, 1)[..., None]
        cur = up * (1 - k) + (c / np.maximum(w, 1e-6)[..., None]) * k
    return cur
c = cv2.imread(f'{src}/foliage-raw.png', cv2.IMREAD_UNCHANGED).astype(np.float32); n = cv2.imread(f'{src}/foliage-n-raw.png', cv2.IMREAD_UNCHANGED).astype(np.float32)
S = 2048
def down(im):
    a = im[..., 3] / 255; pm = cv2.resize(im[..., :3] * a[..., None], (S, S), interpolation=cv2.INTER_AREA); aa = cv2.resize(a, (S, S), interpolation=cv2.INTER_AREA)
    return pm / np.maximum(aa, 1e-4)[..., None], aa
col, a = down(c); nor, _ = down(n)
G = S // 4
# the close-up of the island tree crown fills its whole tile: trim it to a ragged clump so it reads as one leafy bough
yy, xx = np.mgrid[0:G, 0:G] / G - .5; th = np.arctan2(yy, xx); rad = np.hypot(xx, yy)
rng = np.random.default_rng(4); edge = .40 + sum(rng.uniform(.012, .035) * np.sin(k * th + rng.uniform(0, 6.3)) for k in (2, 3, 5, 7, 11, 17, 26))
a[0:G, 2 * G:3 * G] *= np.clip((edge - rad) * 60, 0, 1)
full = np.zeros((S, S, 4), np.uint8); nfull = np.zeros((S, S, 3), np.uint8)
for (x, y, w, h) in [(i % 4, i // 4, 1, 1) for i in range(8)] + [(0, 2, 1, 2), (1, 2, .5, 2), (1.5, 2, .5, 2), (2, 2, 1, 1), (3, 2, 1, 1), (2, 3, 1, 1), (3, 3, 1, 1)]:
    s = np.s_[int(y * G):int((y + h) * G), int(x * G):int((x + w) * G)]; m = (a[s] > .3).astype(np.float32) * a[s]
    full[s][..., :3] = np.clip(fill(col[s], m), 0, 255); nfull[s] = np.clip(fill(nor[s], m), 0, 255)
full[..., 3] = np.clip(a * 255, 0, 255)
cv2.imwrite(f'{out}/foliage.webp', full, [cv2.IMWRITE_WEBP_QUALITY, 86])
cv2.imwrite(f'{out}/foliage-n.webp', cv2.resize(nfull, (1024, 1024), interpolation=cv2.INTER_AREA), [cv2.IMWRITE_WEBP_QUALITY, 86])
bg = np.full((S, S, 3), 150, np.float32); k = a[..., None]
cv2.imwrite(f'{src}/prev.jpg', cv2.resize(np.hstack([bg * (1 - k) + full[..., :3] * k, nfull * k + bg * (1 - k)]), (2000, 1000), interpolation=cv2.INTER_AREA))
