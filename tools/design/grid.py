import sys,glob
from PIL import Image,ImageDraw
# usage: grid.py NN x0 y0 x1 y1 out [step]  -> crop with true-pixel grid labels
n,x0,y0,x1,y1,out=sys.argv[1:7];x0,y0,x1,y1=map(int,(x0,y0,x1,y1));step=int(sys.argv[7]) if len(sys.argv)>7 else 50
im=Image.open((glob.glob(f'/downloads/design_{n}-*') or glob.glob(f'tools/design/src/design_{n}-*'))[0]).convert('RGB').crop((x0,y0,x1,y1))
d=ImageDraw.Draw(im)
for x in range((x0//step+1)*step,x1,step):
    d.line([(x-x0,0),(x-x0,im.height)],fill=(255,0,0) if x%100==0 else (255,200,0),width=1);d.text((x-x0+2,2),str(x),fill=(255,255,0))
for y in range((y0//step+1)*step,y1,step):
    d.line([(0,y-y0),(im.width,y-y0)],fill=(255,0,0) if y%100==0 else (255,200,0),width=1);d.text((2,y-y0+2),str(y),fill=(255,255,0))
im.save(out)
