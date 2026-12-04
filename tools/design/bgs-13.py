"""Design 13 (Levels & Courses) background: TALL canvas, 18 identical empty row slots.
Run from repo root: python3 tools/design/bgs-13.py"""
import glob, numpy as np, cv2
from PIL import Image
S = 800 / 758.0
src = np.array(Image.open(glob.glob('tools/design/src/design_13-*.jpg')[0]).convert('RGB')).astype(np.float32)
def D(v): return int(round(v * S))
def inpaint(img, rects, blur=10):
    h, w = img.shape[:2]; m = np.zeros((h, w), np.uint8)
    for x0, y0, x1, y1 in rects: m[D(y0):D(y1), D(x0):D(x1)] = 255
    m = cv2.dilate(m, np.ones((7, 7), np.uint8))
    u8 = np.clip(img, 0, 255).astype(np.uint8)
    f = cv2.inpaint(u8, m, 7, cv2.INPAINT_TELEA); f = cv2.GaussianBlur(f, (0, 0), blur)
    a = cv2.GaussianBlur(m, (0, 0), 2).astype(np.float32)[..., None] / 255
    return u8 * (1 - a) + f * a
def flat(img, rects, side='L'):
    o = img.copy()
    for x0, y0, x1, y1 in rects:
        X0, Y0, X1, Y1 = D(x0), D(y0), D(x1), D(y1)
        L = np.median(img[Y0:Y1, X0 - 8:X0 - 2], axis=1)
        L = cv2.GaussianBlur(L.reshape(-1, 1, 3), (1, 0), 4).reshape(-1, 3)
        o[Y0:Y1, X0:X1] = L[:, None]
    return o
PITCH = 74.38; R1 = 296.0; T3 = R1 + 2 * PITCH
top = src.copy()
# live parts: stat numbers, bell dot, sidebar badges, user card
top = flat(top, [(276, 226, 312, 251), (405, 226, 440, 251), (535, 226, 560, 251), (669, 226, 692, 251)])
top = inpaint(top, [(703, 27, 721, 45), (163, 839, 193, 867), (163, 891, 193, 919), (34, 1176, 58, 1200)], 12)
top = inpaint(top, [(76, 1168, 170, 1188), (76, 1188, 170, 1206)], 3)
# row template = design row 3, erased
row = flat(src, [(232, T3 + 4, 721, T3 + 64)])
s0 = D(T3) - 5
def strip(i):
    h = round(78.5 * (i + 1)) - round(78.5 * i)
    return row[s0:s0 + h]
N = 18
cut_main = D(1466)
main_top = top[:D(R1) - 5]
top = inpaint(top, [(206, 1467, 758, 1474)], 6)  # row remnants showing through the tab bar
bottom = top[cut_main:]
parts = [main_top] + [strip(i) for i in range(N)] + [bottom]
main = np.concatenate(parts, axis=0)
Ht = main.shape[0]
sb_w = D(205)
cut_bot = D(1440)
side_top = top[:cut_bot, :sb_w]
fill_rows = Ht - cut_bot - bottom.shape[0]
seg = top[D(1300):cut_bot, :sb_w]  # clean wave art only (below the Log Out row)
tiles, flip = [], True
while sum(t.shape[0] for t in tiles) < fill_rows:
    tiles.append(seg[::-1] if flip else seg); flip = not flip
filler = cv2.GaussianBlur(np.concatenate(tiles, axis=0)[:fill_rows], (0, 0), 2)  # mirrored wave art
side = np.concatenate([side_top, filler, bottom[:, :sb_w]], axis=0)
out = main.copy(); out[:, :sb_w] = side
Image.fromarray(np.clip(out, 0, 255).astype('uint8')).save('assets/design/bg-levels.jpg', quality=90)
print('tall', out.shape, 'TALL_H', Ht)
