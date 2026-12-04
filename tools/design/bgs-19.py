"""Design 19 (Learning Path) background: a TALL canvas. The 9 art rows of the design are
replaced by 18 identical empty row slots (live text/icons/buttons are drawn over them).
Run from repo root: python3 tools/design/bgs-19.py"""
import glob, numpy as np, cv2
from PIL import Image
S = 800 / 758.0           # viewer px -> design px
src = np.array(Image.open(glob.glob('tools/design/src/design_19-*.jpg')[0]).convert('RGB')).astype(np.float32)
H, W = src.shape[:2]
def D(v): return int(round(v * S))

def inpaint(img, rects, blur=10):
    h, w = img.shape[:2]; m = np.zeros((h, w), np.uint8)
    for x0, y0, x1, y1 in rects: m[D(y0):D(y1), D(x0):D(x1)] = 255
    m = cv2.dilate(m, np.ones((7, 7), np.uint8))
    u8 = np.clip(img, 0, 255).astype(np.uint8)
    f = cv2.inpaint(u8, m, 7, cv2.INPAINT_TELEA)
    f = cv2.GaussianBlur(f, (0, 0), blur)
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

# --- erase live parts in the top block of the design (hero, bell dot, sidebar badges/user card)
top = src.copy()
top = inpaint(top, [(232, 236, 337, 346), (344, 250, 470, 346), (690, 326, 728, 347), (692, 55, 707, 70),
                    (180, 921, 207, 949), (180, 978, 207, 1006), (34, 1268, 60, 1292)], 12)
top = inpaint(top, [(78, 1262, 162, 1280), (78, 1282, 162, 1297)], 3)
# --- row template: design row 5 (top 925), erased
R_TOP, PITCH = 925, 96
row = src.copy()
row = flatL(row, [(240, R_TOP + 6, 736, R_TOP + 86)])
strip = row[D(R_TOP):D(R_TOP + PITCH), :, :]
L1 = 540                      # list top (viewer)
N = 18
cut_top = D(L1)
cut_bot = D(1404)
cut_main = D(1409)
sb_w = D(218)
main_top = top[:cut_top]
bottom = top[cut_main:]
mid_h = strip.shape[0] * N
parts_main = [main_top] + [strip] * N + [bottom]
main = np.concatenate(parts_main, axis=0)
Ht = main.shape[0]
# sidebar column: original 0..cut_bot, then stretched filler, then original bottom
side_top = top[:cut_bot, :sb_w]
fill_rows = Ht - cut_bot - bottom.shape[0]
base = top[cut_bot - 30:cut_bot - 2, :sb_w].mean(axis=0, keepdims=True)
base = cv2.GaussianBlur(base, (0, 0), 25)
filler = np.repeat(base, fill_rows, axis=0)
side = np.concatenate([side_top, filler, bottom[:, :sb_w]], axis=0)
assert side.shape[0] == Ht, (side.shape, Ht)
out = main.copy(); out[:, :sb_w] = side
Image.fromarray(np.clip(out, 0, 255).astype('uint8')).save('assets/design/bg-learningpath.jpg', quality=90)
print('tall', out.shape, 'viewer H', Ht / S)
