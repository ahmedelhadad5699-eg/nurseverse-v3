"""Design 11 (Home): background with the live parts erased (bg-home.jpg).
Run from repo root: python3 tools/design/bgs-11.py"""
import glob, numpy as np, cv2
from PIL import Image
S = 800 / 758.0
src = np.array(Image.open(glob.glob('tools/design/src/design_11-*.jpg')[0]).convert('RGB')).astype(np.float32)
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
img = src.copy()
img = flat(img, [(247, 427, 330, 447), (377, 427, 455, 447),
                 (455, 541, 520, 565), (455, 590, 520, 613), (455, 638, 520, 662),
                 (366, 707, 575, 792),
                 (290, 1250, 470, 1283), (290, 1293, 470, 1326), (290, 1336, 470, 1369)                 ])
img = inpaint(img, [(650, 60, 666, 76), (685, 73, 709, 91), (182, 935, 208, 962), (182, 993, 208, 1020), (36, 1287, 62, 1311)], 12)
img = inpaint(img, [(84, 1279, 200, 1297), (84, 1299, 200, 1317)], 3)
img = inpaint(img, [(282, 74, 490, 93), (246, 142, 360, 162), (244, 162, 468, 198), (244, 244, 385, 264), (245, 268, 424, 282)], 9)
img = inpaint(img, [(534, 1219, 632, 1241), (547, 1250, 676, 1285), (547, 1293, 676, 1328), (547, 1336, 676, 1371)], 8)
img = inpaint(img, [(254, 523, 378, 647), (249, 705, 353, 796)], 22)
img = inpaint(img, [(243, 862, 740, 1002)], 25)
Image.fromarray(np.clip(img, 0, 255).astype('uint8')).save('assets/design/bg-home.jpg', quality=90)
