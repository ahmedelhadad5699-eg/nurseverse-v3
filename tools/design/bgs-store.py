import sys;sys.path.insert(0,'/tmp');sys.path.insert(0,'tools/design')
import mkbg
from shell import SHELL_RECTS
S=1600/1516
def V(rs): return [(int(a*S),int(b*S),int(c*S),int(d*S)) for a,b,c,d in rs]
r=SHELL_RECTS+[(709,24,732,46)]
mkbg.build('01',V(r),'assets/design/bg-store.jpg',blur=6)
