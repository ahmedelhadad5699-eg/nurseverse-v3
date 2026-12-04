import sys; sys.path.insert(0,'tools/design')
import bgkit
# design_25 = 715x1600 phone layout. Rects are TRUE px of that image.
R=[
 # status bar clock
 (618,12,706,48),
 # top bar title
 (228,128,345,162),
 # hero copy block
 (194,178,422,302),
 # "On Track" banner text
 (238,318,400,362),
 # 4 stat tiles: value + label
 (250,396,322,464),(375,396,447,464),(505,396,577,464),(637,396,707,464),
 # Weekly Study Schedule header + View Calendar
 (238,486,412,516),(596,490,702,512),
 # 6 day chips text
 (212,526,690,572),
 # 4 task rows: title/meta + status pill
 (263,608,545,652),(570,608,670,652),
 (263,662,545,702),(570,662,670,702),
 (263,716,545,752),(570,716,670,752),
 (263,770,545,808),(570,770,670,808),
 # Upcoming Tasks header + View All
 (238,840,382,872),(622,842,702,864),
 # 3 upcoming rows: title/sub/meta + action button (thumbnails stay as art)
 (322,878,565,952),(588,886,698,934),
 (322,960,565,1028),(588,972,698,1020),
 (322,1040,565,1108),(588,1056,698,1104),
 # Study Goals header + View All + the 4 rings block
 (238,1132,342,1162),(628,1136,702,1158),
 (218,1163,702,1278),
 # Today's Progress header, 3/5 circle, checklist, tip
 (232,1288,352,1318),
 (220,1308,332,1422),
 (338,1316,562,1422),
 (563,1322,702,1402),
 # sidebar: unread badges, user card name+role
 (163,853,194,884),(163,938,194,970),(56,1148,162,1182),
]
bgkit.make('25',R,'assets/design/bg-studyplan-phone.jpg')
print('wrote assets/design/bg-studyplan-phone.jpg')
