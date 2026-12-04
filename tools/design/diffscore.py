# usage: diffscore.py NN shot.png [x0 y0 x1 y1]: mean abs pixel difference (0-255) between design and app shot over a region (design px)
import sys,glob
from PIL import Image, ImageChops, ImageStat
n,shot=sys.argv[1:3]
d=Image.open(glob.glob(f'tools/design/src/design_{n}-*')[0]).convert('RGB')
a=Image.open(shot).convert('RGB'); k=a.width/d.width
a=a.crop((0,0,a.width,int(round(d.height*k)))).resize(d.size)
box=tuple(map(int,sys.argv[3:7])) if len(sys.argv)>=7 else (0,0,d.width,d.height)
diff=ImageChops.difference(d.crop(box),a.crop(box))
print('mean abs diff', round(sum(ImageStat.Stat(diff).mean)/3,2))
Image.merge('RGB',[ImageChops.multiply(c,Image.new('L',c.size,3)) for c in diff.split()]).save('/tmp/diff.png')
