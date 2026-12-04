"""Design 03 (Community): erase tabs, filter chips, feed and widget rows (live on top). Run from repo root."""
import sys; sys.path.insert(0, 'tools/design')
import numpy as np, cv2
from PIL import Image
import bgkit
K = 1.0554
V = lambda a, b, c, d: (round(a*K), round(b*K), round(c*K), round(d*K))
o = bgkit.load('03')
def rowfill(img, rect, cols):
    x0, y0, x1, y1 = rect; a, b = cols
    c = np.median(img[y0:y1, a:b], axis=1)
    c = cv2.GaussianBlur(c.reshape(-1, 1, 3), (1, 0), 4).reshape(-1, 3)
    img[y0:y1, x0:x1] = c[:, None, :]
rowfill(o, V(189, 94, 556, 130), (round(280*K), round(284*K)))       # tabs (gap column between pills)
rowfill(o, V(188, 479, 553, 513), (round(266*K), round(268*K)))      # filter chips
o = bgkit.flat(o, [(191, 554, 592, 1482)])                           # feed
for r in [V(574,132,742,338), V(574,392,742,618), V(574,668,742,878), V(573,892,742,958), V(574,1008,742,1192)]:
    rowfill(o, r, (r[0]-5, r[0]-1))
img = np.clip(o, 0, 255).astype('uint8')
shell = [(138,653,164,679), (138,699,164,725), (626,35,641,50)]
mask = np.zeros(img.shape[:2], np.uint8)
for a, b, c, d in shell: mask[int(b*K):int(d*K), int(a*K):int(c*K)] = 255
mask = cv2.dilate(mask, np.ones((9, 9), np.uint8))
h, w = img.shape[:2]
small = cv2.resize(img, (w//2, h//2), interpolation=cv2.INTER_AREA); ms = cv2.resize(mask, (w//2, h//2), interpolation=cv2.INTER_NEAREST)
fill = cv2.inpaint(small, ms, 9, cv2.INPAINT_TELEA); fill = cv2.resize(fill, (w, h), interpolation=cv2.INTER_CUBIC); fill = cv2.GaussianBlur(fill, (0, 0), 6)
m = cv2.GaussianBlur(mask, (0, 0), 2).astype(float)[..., None] / 255
Image.fromarray(np.clip(img * (1 - m) + fill * m, 0, 255).astype('uint8')).save('assets/design/bg-community.jpg', quality=92)
