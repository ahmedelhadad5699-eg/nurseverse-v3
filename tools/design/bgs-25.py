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
 # 6 day chips: weekday + date + dot (chip borders stay as artwork)
 (204,526,692,578),
 # 4 task rows: title/meta + status pill (icons stay as artwork)
 (263,610,545,652),(566,608,674,646),
 (263,664,545,706),(566,662,674,700),
 (263,718,545,760),(566,716,674,754),
 (263,771,545,813),(566,769,674,807),
 # Upcoming Tasks header + View All
 (238,840,382,872),(622,842,702,864),
 # 3 upcoming rows: title/sub/meta + action button (thumbnails stay as art)
 (322,878,565,952),(588,886,698,934),
 (322,960,565,1028),(588,972,698,1020),
 (322,1040,565,1108),(588,1056,698,1104),
 # Study Goals header + View All + the 4 rings block
 (238,1132,342,1162),(628,1136,702,1158),
 (218,1163,702,1278),
 # Today's Progress header, 3/5 circle, checklist
 (232,1288,352,1318),
 (220,1308,332,1422),
 (338,1316,556,1422),
 # tip panel: text only (the bulb + waveform stay as artwork)
 (606,1326,700,1400),
 # sidebar: unread badges (Messages cy 853.5, Notifications cy 903.5), user card avatar+name+role
 (150,840,178,868),(150,890,178,918),(16,1136,152,1188),
]
bgkit.make('25',R,'assets/design/bg-studyplan-phone.jpg')
print('wrote assets/design/bg-studyplan-phone.jpg')
