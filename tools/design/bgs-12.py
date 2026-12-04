"""Design 12 (Simulation Lab) background, 800x1600 image px (= design px).

Every value the design filled with demo data is cleared here and drawn live by
SimulationLabScreen: stat counts, per-category counts, the three featured rows
(text / button / progress bar), and the skills ring + counts. Each cleared
rect is filled with that rect's own dominant dark colour, so no bright smear
bleeds in from a neighbouring button or thumbnail.

Run from repo root: python3 tools/design/bgs-12.py
"""
import sys, glob
sys.path.insert(0, 'tools/design')
import numpy as np, cv2
from PIL import Image

src = np.array(Image.open(glob.glob('tools/design/src/design_12-*')[0]).convert('RGB')).astype(np.float32)
img = src.copy()

def flat(rect):
    x0, y0, x1, y1 = rect
    reg = src[y0:y1, x0:x1]
    dark = reg.reshape(-1, 3)[reg.reshape(-1, 3).sum(axis=1) < 240]
    col = np.median(dark, axis=0) if len(dark) else np.median(reg.reshape(-1, 3), axis=0)
    img[y0:y1, x0:x1] = col

F = []
for col, x1 in ((304, 382), (448, 520), (586, 659), (718, 798)):
    F.append((col - 3, 306, x1 - 16, 345))
for x0, x1 in ((240, 357), (366, 462), (470, 565), (580, 672), (680, 798)):
    F.append((x0 + 5, 538, x1 - 8, 570))
ROWS = [640, 772, 904, 1036, 1168]
for t in ROWS[:3]:
    F.append((326, t - 10, 778, t + 118))
# Rows 4 and 5 have no real content: clear both cards completely, frames
# included, so the note that replaces them sits on a flat field.
F.append((240, ROWS[3] - 24, 784, ROWS[4] + 122))
F.append((250, 1312, 372, 1438))
F.append((246, 1434, 358, 1470))
F.append((516, 1316, 574, 1464))
for r in F:
    flat(r)

SHELL = [
    (188, 949, 218, 979), (188, 1008, 218, 1038),
    (18, 1298, 208, 1352), (18, 1368, 176, 1406),
    (704, 50, 734, 80),
]
h, w = img.shape[:2]
mask = np.zeros((h, w), np.uint8)
for a, b, c, d in SHELL:
    mask[b:d, a:c] = 255
mask = cv2.dilate(mask, np.ones((9, 9), np.uint8))
s = np.clip(img, 0, 255).astype(np.uint8)
small = cv2.resize(s, (w // 2, h // 2), interpolation=cv2.INTER_AREA)
ms = cv2.resize(mask, (w // 2, h // 2), interpolation=cv2.INTER_NEAREST)
fill = cv2.inpaint(small, ms, 9, cv2.INPAINT_TELEA)
fill = cv2.resize(fill, (w, h), interpolation=cv2.INTER_CUBIC)
fill = cv2.GaussianBlur(fill, (0, 0), 5)
m = cv2.GaussianBlur(mask, (0, 0), 2).astype(float)[..., None] / 255
out = s * (1 - m) + fill * m
Image.fromarray(np.clip(out, 0, 255).astype('uint8')).save('assets/design/bg-simlab.jpg', quality=92)
print('ok', len(F), 'flat +', len(SHELL), 'shell')
