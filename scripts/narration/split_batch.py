#!/usr/bin/env python3
"""Split a batch narration WAV into per-lesson mp3s.
Boundaries estimated by word proportion, snapped to nearest silence."""
import json, os, re, subprocess, sys
wav, ids_file, lang, outdir = sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4]
ids = json.load(open(ids_file))
scripts = json.load(open(os.path.expanduser('~/workspace/tmp/narration/scripts.json')))
words = [len(scripts[i][lang].split()) for i in ids]
dur = float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',wav]))
out = subprocess.run(['ffmpeg','-i',wav,'-af','silencedetect=noise=-35dB:d=0.35','-f','null','-'],
                     capture_output=True, text=True).stderr
sil = [(float(a), float(b)) for a, b in re.findall(r'silence_start: ([\d.]+).*?silence_end: ([\d.]+)', out, re.S)]
bounds, acc = [0.0], 0
for w in words[:-1]:
    acc += w
    est = dur * acc / sum(words)
    cand = [((a+b)/2) for a, b in sil if abs((a+b)/2 - est) < 10]
    bounds.append(min(cand, key=lambda x: abs(x-est)) if cand else est)
bounds.append(dur)
os.makedirs(outdir, exist_ok=True)
for i, lid in enumerate(ids):
    dst = os.path.join(outdir, f'{lid}-{lang}.mp3')
    subprocess.run(['ffmpeg','-y','-v','error','-i',wav,'-ss',str(bounds[i]),'-to',str(bounds[i+1]),
                    '-codec:a','libmp3lame','-b:a','64k',dst], check=True)
    print(lid, round(bounds[i+1]-bounds[i],1), 's', os.path.getsize(dst)//1024, 'KB')
