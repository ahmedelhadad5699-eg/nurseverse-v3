import sys; sys.path.insert(0,'tools/design')
from mkbg import flat2
R=[(300,40,445,80),(848,36,866,56),(255,104,520,255,'L'),(322,274,486,318),
 (322,358,408,424),(490,358,576,424),(660,358,742,424),(812,358,886,424),
 (752,456,868,490),
 (262,494,874,864),
 (262,921,874,1182),
 (262,1240,874,1356),
 (262,1396,874,1502,'L')]
flat2('14',R,'assets/design/bg-studyplan.jpg',(232,0,900,1520))

from PIL import Image
im=Image.open('tools/design/src/design_14-23fcf65f.jpg')
for name,y in (('desk',925),('heart',1013),('quiz',1100)):
    im.crop((266,y+2,400,y+76)).save(f'assets/design/sp-thumb-{name}.jpg',quality=92)
