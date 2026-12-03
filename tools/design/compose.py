import sys,glob
from PIL import Image
n,shot,out=sys.argv[1:4]
d=Image.open((glob.glob(f'/downloads/design_{n}-*') or glob.glob(f'tools/design/src/design_{n}-*'))[0]).convert('RGB');a=Image.open(shot).convert('RGB')
# crop the app shot to the design aspect (the canvas is letterboxed on taller phones)
ch=int(round(a.width*d.height/d.width))
if a.height>ch: a=a.crop((0,0,a.width,ch))
h=1000;d=d.resize((int(d.width*h/d.height),h));a=a.resize((int(a.width*h/a.height),h))
c=Image.new('RGB',(d.width+a.width+10,h),'white');c.paste(d,(0,0));c.paste(a,(d.width+10,0));c.save(out)
