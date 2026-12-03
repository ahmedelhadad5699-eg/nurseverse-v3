import sys; sys.path.insert(0,'tools/design')
import bgkit
K=1.0554
CYS=[440,552,664,775,885,985,1090,1195,1297,1397]
V=[(262,338,690,362),(532,280,606,300),(662,280,737,300),
 (166,786,192,818),(166,840,192,870),(70,1094,200,1128),(22,1090,70,1130)]
for c in CYS: V+=[(226,c-44,304,c+44,'L'),(310,c-47,622,c+46),(626,c-42,722,c+42)]
bgkit.make('16',[(round(a*K),round(b*K),round(c*K),round(d*K),*e) for a,b,c,d,*e in V],'assets/design/bg-doctor.jpg')
