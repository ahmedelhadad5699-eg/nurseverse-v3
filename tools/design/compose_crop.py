# usage: compose_crop.py NN x0 y0 x1 y1 shot.png out.png [app_top=0]
# design crop on the left, app shot (cropped to the same aspect, from app_top px) on the right
import sys,glob
from PIL import Image
n,x0,y0,x1,y1,shot,out=sys.argv[1:8]; top=int(sys.argv[8]) if len(sys.argv)>8 else 0
x0,y0,x1,y1=map(int,(x0,y0,x1,y1))
d=Image.open((glob.glob(f'/downloads/design_{n}-*') or glob.glob(f'tools/design/src/design_{n}-*'))[0]).convert('RGB').crop((x0,y0,x1,y1))
a=Image.open(shot).convert('RGB'); ah=round(a.width*d.height/d.width); a=a.crop((0,top,a.width,min(a.height,top+ah)))
h=1000;d=d.resize((int(d.width*h/d.height),h));a=a.resize((int(a.width*h/a.height),int(h*a.height/(a.width*d.height/d.width))) if False else (d.width,int(d.width*a.height/a.width)))
c=Image.new('RGB',(d.width*2+10,max(d.height,a.height)),'white');c.paste(d,(0,0));c.paste(a,(d.width+10,0));c.save(out)
print(c.size)
