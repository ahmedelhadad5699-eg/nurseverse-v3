# usage: pair.py NN shot.png out.png y0 y1 [app_y0] -> design rows y0..y1 (design px) left, app right.
# app_y0 (design px) lets the app side start elsewhere (tall canvases). Shot is 2x DPR of a 480 wide phone.
import sys,glob
from PIL import Image
n,shot,out,y0,y1=sys.argv[1:6]; y0,y1=int(y0),int(y1); ay0=int(sys.argv[6]) if len(sys.argv)>6 else y0
d=Image.open((glob.glob(f'/downloads/design_{n}-*') or glob.glob(f'tools/design/src/design_{n}-*'))[0]).convert('RGB')
a=Image.open(shot).convert('RGB'); k=a.width/d.width
dc=d.crop((0,y0,d.width,y1)); ac=a.crop((0,int(ay0*k),a.width,int((ay0+y1-y0)*k))).resize(dc.size)
c=Image.new('RGB',(dc.width*2+10,dc.height),'white'); c.paste(dc,(0,0)); c.paste(ac,(dc.width+10,0)); c.save(out); print(c.size)
