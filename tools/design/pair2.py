"""Side-by-side for screens whose app render differs in height from the design.
usage: python3 tools/design/pair2.py NN shot.png out.png [crop_h_design_px=1600]
Both images are scaled to the design width (800) and cropped to the same top part."""
import sys, glob
from PIL import Image
n, shot, out = sys.argv[1:4]
ch = int(sys.argv[4]) if len(sys.argv) > 4 else 1600
d = Image.open(glob.glob(f'tools/design/src/design_{n}-*')[0]).convert('RGB')
a = Image.open(shot).convert('RGB'); a = a.resize((800, int(a.height * 800 / a.width)))
d = d.crop((0, 0, 800, min(ch, d.height))); a = a.crop((0, 0, 800, min(ch, a.height)))
c = Image.new('RGB', (1610, max(d.height, a.height)), 'white'); c.paste(d, (0, 0)); c.paste(a, (810, 0))
c.save(out)
