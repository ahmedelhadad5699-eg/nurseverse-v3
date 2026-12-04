"""Design 06 (Exams & Quizzes): background with live parts erased (bg-quizzes.jpg) and a
row-less copy (bg-quizzes-blank.jpg) used to hide unused row slots.
Row tops/heights measured from the design (rows 8-10 are squashed in the artwork).
Run from repo root: python3 tools/design/bgs-06.py"""
import glob, numpy as np, cv2
from PIL import Image
S = 800 / 758.0
src = np.array(Image.open(glob.glob('tools/design/src/design_06-*.jpg')[0]).convert('RGB')).astype(np.float32)
def D(v): return int(round(v * S))
def inpaint(img, rects, blur=10):
    h, w = img.shape[:2]; m = np.zeros((h, w), np.uint8)
    for x0, y0, x1, y1 in rects: m[D(y0):D(y1), D(x0):D(x1)] = 255
    m = cv2.dilate(m, np.ones((7, 7), np.uint8))
    u8 = np.clip(img, 0, 255).astype(np.uint8)
    f = cv2.inpaint(u8, m, 7, cv2.INPAINT_TELEA); f = cv2.GaussianBlur(f, (0, 0), blur)
    a = cv2.GaussianBlur(m, (0, 0), 2).astype(np.float32)[..., None] / 255
    return u8 * (1 - a) + f * a
def flat(img, rects):
    o = img.copy()
    for x0, y0, x1, y1 in rects:
        X0, Y0, X1, Y1 = D(x0), D(y0), D(x1), D(y1)
        L = np.median(img[Y0:Y1, X0 - 8:X0 - 2], axis=1)
        L = cv2.GaussianBlur(L.reshape(-1, 1, 3), (1, 0), 4).reshape(-1, 3)
        o[Y0:Y1, X0:X1] = L[:, None]
    return o
TOP = [415.0, 517.3, 620.6, 725.8, 831.9, 938.0, 1043.2, 1145.5, 1239.3, 1331.2]
BOT = [506.0, 610.2, 714.4, 820.5, 926.7, 1031.8, 1134.2, 1229.9, 1318.9, 1410.0]
img = src.copy()
# header bell dot, stat numbers, sidebar badges + user card
img = flat(img, [(284, 268, 312, 290), (415, 268, 440, 290), (543, 268, 566, 290), (673, 268, 712, 290)])
img = inpaint(img, [(704, 53, 720, 71), (180, 886, 207, 914), (180, 941, 207, 969), (36, 1229, 62, 1251)], 12)
img = inpaint(img, [(80, 1219, 200, 1238), (80, 1239, 200, 1258)], 3)
# filter chips: dim "All" like the others (copy of Quizzes chip), then clear icons + labels
cy0, cy1 = D(334), D(392)
q = img[cy0:cy1, D(331):D(433)]
ax0, ax1 = D(233), D(330)
img[cy0:cy1, ax0:ax1] = cv2.resize(q, (ax1 - ax0, cy1 - cy0), interpolation=cv2.INTER_AREA)
chips = [(237, 324), (334, 430), (440, 530), (540, 636), (647, 743)]
img = flat(img, [(x0 + 7, 348, x1 - 5, 380) for x0, x1 in chips])
# pagination + showing text
img = flat(img, [(322, 1416, 488, 1446), (640, 1420, 742, 1442)])
# rows
rects = []
for t, b in zip(TOP, BOT):
    rects.append((247, t + 6, 738, b - 3 if t > 1200 else b - 6))
full = flat(img, rects)
Image.fromarray(np.clip(full, 0, 255).astype('uint8')).save('assets/design/bg-quizzes.jpg', quality=90)
# blank: no row panels in the list area (rows replaced by the background seen left of the panels)
blank = full.copy()
Y0, Y1, X0, X1 = D(408), D(1418), D(231), D(745)
L = np.median(full[Y0:Y1, D(222):D(228)], axis=1)
L = cv2.GaussianBlur(L.reshape(-1, 1, 3), (1, 0), 12).reshape(-1, 3)
blank[Y0:Y1, X0:X1] = L[:, None]
Image.fromarray(np.clip(blank, 0, 255).astype('uint8')).save('assets/design/bg-quizzes-blank.jpg', quality=85)
