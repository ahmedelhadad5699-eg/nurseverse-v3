"""Design 08 (Clinical Cases): erase live text/rows, cut the row thumbnails. Run from repo root."""
import sys; sys.path.insert(0, 'tools/design')
import glob
from PIL import Image
import bgkit
K = 1.0554
F = [(309,324,343,347),(448,324,476,347),(586,324,612,347),(718,324,746,347),
     (384,406,432,426),(516,406,592,426),(670,406,760,426),
     (246,452,786,1482),(300,1484,560,1516),(676,1486,786,1512)]
SHELL = [(176,895,204,923),(176,947,204,975),(738/K,57/K,757/K,76/K)]
bgkit.make('08', F, 'assets/design/bg-cases.jpg', shell_rects=SHELL, shell_scale=K, blur=6)
# row thumbnails (viewer px rows of the design) -> assets
TOP = [435,566,695,823,947,1071,1195,1303]; BOT = [554,684,811,939,1062,1186,1310,1400]
src = Image.open(glob.glob('tools/design/src/design_08-*')[0]).convert('RGB')
NAMES = {0: 'icu', 1: 'xray', 2: 'heart', 3: 'child', 4: 'surgery', 5: 'brain', 6: 'kidney', 7: 'elder'}
for i, n in NAMES.items():
    x0 = round(251 * K); x1 = round(337 * K); y0 = round((TOP[i] + 14) * K); y1 = round((BOT[i] - 14) * K)
    src.crop((x0, y0, x1, y1)).save(f'assets/design/case-{n}.jpg', quality=92)
