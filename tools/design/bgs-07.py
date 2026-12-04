"""Design 07 (Messages): erase list rows, chips, pane content; cut avatars. Run from repo root."""
import sys; sys.path.insert(0, 'tools/design')
import glob, numpy as np
from PIL import Image
import bgkit
K = 1.0554
src = bgkit.load('07')
def rowfill(img, rect, cols):
    x0, y0, x1, y1 = rect; a, b = cols
    c = np.median(img[y0:y1, a:b], axis=1)
    import cv2
    c = cv2.GaussianBlur(c.reshape(-1, 1, 3), (1, 0), 4).reshape(-1, 3)
    img[y0:y1, x0:x1] = c[:, None, :]
o = src.copy()
rowfill(o, (197, 90, 484, 131), (293, 302))            # chip bar interior
o[160:1346, 504:787] = (1, 21, 43)                         # chat pane body
o[93:148, 533:750] = (1, 21, 45)             # chat header (avatar, name, status)
# search placeholder + list rows via flat fill from clean side columns
o = bgkit.flat(o, [(232, 154, 362, 176)])
o = bgkit.flat(o, [(190, 192, 490, 1402)])
# composer placeholder
o = bgkit.flat(o, [(556, 1372, 660, 1396)])
import cv2
from PIL import Image as I
img = np.clip(o, 0, 255).astype('uint8')
Image.fromarray(img).save('/tmp/bg07_pre.jpg', quality=95)
# sidebar badges (Messages / Notifications) + the empty row badges are inside the erased list
import mkbg
mkbg.build_crop  # noqa
shell = [(136, 638, 164, 664), (134, 689, 162, 715)]
mask = np.zeros(img.shape[:2], np.uint8)
for a, b, c, d in shell: mask[int(b*K):int(d*K), int(a*K):int(c*K)] = 255
mask = cv2.dilate(mask, np.ones((9, 9), np.uint8))
h, w = img.shape[:2]
small = cv2.resize(img, (w//2, h//2), interpolation=cv2.INTER_AREA); ms = cv2.resize(mask, (w//2, h//2), interpolation=cv2.INTER_NEAREST)
fill = cv2.inpaint(small, ms, 9, cv2.INPAINT_TELEA); fill = cv2.resize(fill, (w, h), interpolation=cv2.INTER_CUBIC); fill = cv2.GaussianBlur(fill, (0, 0), 6)
m = cv2.GaussianBlur(mask, (0, 0), 2).astype(float)[..., None] / 255
res = img * (1 - m) + fill * m
Image.fromarray(np.clip(res, 0, 255).astype('uint8')).save('assets/design/bg-messages.jpg', quality=92)
# avatars of the sample rows (viewer px row tops of the design)
TOP = [185,278,359,440,520,600,681,762,847,929,1010,1088,1168,1250]
im = Image.open(glob.glob('tools/design/src/design_07-*')[0]).convert('RGB')
for i, t in enumerate(TOP):
    cy = round((232 if i == 0 else t + 36) * K); cx = round(217 * K)
    im.crop((cx - 27, cy - 27, cx + 27, cy + 27)).save(f'assets/design/msg-av-{i+1:02d}.jpg', quality=92)
