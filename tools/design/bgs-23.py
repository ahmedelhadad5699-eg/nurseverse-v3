"""Design 23 (Library & Resources) background: erases the live text (bell badge, avatar photo,
search placeholder, resource card text, latest-row text) and the sidebar badges / user card.
Run from repo root: python3 tools/design/bgs-23.py"""
import glob, numpy as np, cv2
from PIL import Image
S = 800 / 758.0
src = np.array(Image.open(glob.glob('tools/design/src/design_23-*.jpg')[0]).convert('RGB')).astype(np.float32)
def D(v): return int(round(v * S))
def inpaint(img, rects, blur=8):
    h, w = img.shape[:2]; m = np.zeros((h, w), np.uint8)
    for x0, y0, x1, y1 in rects: m[D(y0):D(y1), D(x0):D(x1)] = 255
    m = cv2.dilate(m, np.ones((7, 7), np.uint8))
    u8 = np.clip(img, 0, 255).astype(np.uint8)
    f = cv2.inpaint(u8, m, 7, cv2.INPAINT_TELEA); f = cv2.GaussianBlur(f, (0, 0), blur)
    a = cv2.GaussianBlur(m, (0, 0), 2).astype(np.float32)[..., None] / 255
    return u8 * (1 - a) + f * a
def flatL(img, rects):
    o = img.copy()
    for x0, y0, x1, y1 in rects:
        X0, Y0, X1, Y1 = D(x0), D(y0), D(x1), D(y1)
        L = np.median(img[Y0:Y1, X0 - 8:X0 - 2], axis=1)
        L = cv2.GaussianBlur(L.reshape(-1, 1, 3), (1, 0), 4).reshape(-1, 3)
        o[Y0:Y1, X0:X1] = L[:, None]
    return o
im = src
im = inpaint(im, [(634, 28, 654, 48), (665, 28, 708, 70), (136, 623, 161, 647), (136, 665, 161, 689),
                  (68, 892, 140, 908), (68, 910, 140, 924), (27, 900, 54, 919)], 3)
CARDS = [(187, 364), (379, 556), (570, 745)]
rects = [(228, 343, 430, 366), (262, 1392, 592, 1412)]
for x0, x1 in CARDS:
    rects += [(x1 - 60, 429, x1 - 6, 454), (x0 + 6, 512, x1 - 8, 568), (x0 + 6, 570, x1 - 6, 598)]
for k in range(5):
    T = 878 + 96 * k
    rects.append((299, T + 6, 736, T + 84))
im = flatL(im, rects)
Image.fromarray(np.clip(im, 0, 255).astype('uint8')).save('assets/design/bg-library.jpg', quality=90)
print('ok')
