"""Design 10 (Challenges) background. Run from repo root: python3 tools/design/bgs-10.py"""
import sys; sys.path.insert(0, 'tools/design')
import bgkit
K = 1.0554
def T(r): return tuple(int(round(v * K)) for v in r)
cards = [(217, 385), (397, 566), (577, 744)]
V = []
for x0, x1 in cards:
    V.append((x0 + 12, 393, x1 - 12, 497))          # pill, title, description, pts/ends row
rows = [595, 671, 747, 823, 900]
for y in rows:
    V.append((300, y + 8, 622, y + 62))              # title, pill, students, bar, count
    V.append((641, y + 10, 735, y + 32))             # "Ends in" text (clock icon at 625-640 kept? it is inside)
    V.append((657, y + 38, 714, y + 56))             # button label
F = [T(r) for r in V]
SHELL = [(163, 770, 191, 797), (163, 827, 191, 853), (70, 1080, 176, 1118), (34, 1090, 56, 1108), (716, 22, 745, 46)]
bgkit.make('10', F, 'assets/design/bg-challenges.jpg', shell_rects=SHELL, shell_scale=K, blur=6)
