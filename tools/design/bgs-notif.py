import sys;sys.path.insert(0,'/tmp');sys.path.insert(0,'tools/design')
import mkbg
S=1600/1516
def V(rs): return [(int(a*S),int(b*S),int(c*S),int(d*S)) for a,b,c,d in rs]
# design 04 sidebar: Messages/Notifications badges, user name+role, avatar initials
SHELL04=[(135,608,161,632),(135,656,161,680),(66,888,134,922),(29,896,53,916)]
r=SHELL04+[(719,26,745,48),(190,87,745,133),(184,142,748,1394)]
mkbg.build('04',V(r),'assets/design/bg-notifications.jpg',blur=20)
