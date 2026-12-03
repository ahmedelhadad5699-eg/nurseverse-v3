"""bgkit: build full-size design backgrounds.
make(n, flat_rects, out, shell=True): rects are TRUE design px (x0,y0,x1,y1[,'L'|'R']).
  - flat rects: row-wise fill from the pixels left/right of the rect (best on plain panels).
  - shell=True also erases AppShell's badge/user-card rects (shell.py SHELL_RECTS are viewer px of 800-wide designs).
"""
import glob, numpy as np, cv2
from PIL import Image
import sys; sys.path.insert(0, 'tools/design')

def load(n):
    return np.array(Image.open((glob.glob(f'/downloads/design_{n}-*') or glob.glob(f'tools/design/src/design_{n}-*'))[0]).convert('RGB')).astype(np.float32)

def flat(src, rects, sig=5):
    o = src.copy()
    for r in rects:
        x0, y0, x1, y1 = r[:4]; side = r[4] if len(r) > 4 else 'LR'
        L = np.median(src[y0:y1, x0-8:x0-2], axis=1); R = np.median(src[y0:y1, x1+2:x1+8], axis=1)
        if side == 'L': R = L
        if side == 'R': L = R
        if y1 - y0 > 3:
            L = cv2.GaussianBlur(L.reshape(-1, 1, 3), (1, 0), sig).reshape(-1, 3)
            R = cv2.GaussianBlur(R.reshape(-1, 1, 3), (1, 0), sig).reshape(-1, 3)
        tx = np.linspace(0, 1, x1 - x0)[None, :, None]
        o[y0:y1, x0:x1] = (1 - tx) * L[:, None] + tx * R[:, None]
    return o

def make(n, rects, out, shell_rects=(), shell_scale=1.0554, blur=14):
    img = flat(load(n), rects)
    if shell_rects:
        from mkbg import build  # inpaint style used by the build agent
        h, w = img.shape[:2]; mask = np.zeros((h, w), np.uint8)
        for a, b, c, d in shell_rects:
            mask[int(b*shell_scale):int(d*shell_scale), int(a*shell_scale):int(c*shell_scale)] = 255
        mask = cv2.dilate(mask, np.ones((9, 9), np.uint8))
        src = np.clip(img, 0, 255).astype(np.uint8)
        small = cv2.resize(src, (w//2, h//2), interpolation=cv2.INTER_AREA); ms = cv2.resize(mask, (w//2, h//2), interpolation=cv2.INTER_NEAREST)
        fill = cv2.inpaint(small, ms, 9, cv2.INPAINT_TELEA); fill = cv2.resize(fill, (w, h), interpolation=cv2.INTER_CUBIC); fill = cv2.GaussianBlur(fill, (0, 0), blur)
        m = cv2.GaussianBlur(mask, (0, 0), 2).astype(float)[..., None] / 255
        img = src * (1 - m) + fill * m
    Image.fromarray(np.clip(img, 0, 255).astype('uint8')).save(out, quality=92)
