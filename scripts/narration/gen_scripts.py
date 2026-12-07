#!/usr/bin/env python3
"""Generate teacher-style narration scripts EN/AR per lesson from content chunks.
Explanation, not reading: hook -> idea -> key points in own flow -> golden rule."""
import json, os, re, sys
CHUNKS = os.path.expanduser('~/workspace/tools/nurseverse-v3-council/dist/content')
OUT = os.path.expanduser('~/workspace/tmp/narration/scripts.json')

def clean(t): return re.sub(r'\s+', ' ', (t or '')).strip()

def en_script(l):
    kps = []
    for s in l['sections']:
        kps += [clean(k) for k in s.get('keyPoints', [])[:2]]
    body = ' '.join(kps[:6])
    return clean(f"Welcome to NurseVerse. Today's lesson: {l['title']}. "
                 f"Here is the big idea. {clean(l.get('summary',''))} "
                 f"Now let's walk through it together. {body} "
                 f"So remember: {clean(kps[0]) if kps else clean(l.get('summary',''))} "
                 f"That's the heart of {l['title']}. See you in the next lesson.")

def ar_script(l):
    kps = []
    for s in l['sections']:
        kps += [clean(k) for k in s.get('keyPointsAr', [])[:2]]
    body = ' '.join(kps[:6])
    title = clean(l.get('titleAr') or l['title'])
    return clean(f"أهلاً بيك في نيرسفيرس. درس النهاردة: {title}. "
                 f"الفكرة الكبيرة ببساطة: {clean(l.get('subtitleAr',''))}. "
                 f"تعالى نمشي فيها واحدة واحدة. {body} "
                 f"وافتكر دايماً: {clean(kps[0]) if kps else ''} "
                 f"ده قلب درس {title}. أشوفك في الدرس اللي جاي.")

def main():
    scripts = {}
    for fn in sorted(os.listdir(CHUNKS)):
        if not fn.startswith('chunk-'): continue
        d = json.load(open(os.path.join(CHUNKS, fn)))
        for l in d['lessons']:
            scripts[l['id']] = {'level': l['level'], 'title': l['title'],
                                'en': en_script(l), 'ar': ar_script(l)}
    json.dump(scripts, open(OUT, 'w'), ensure_ascii=False, indent=1)
    en = sum(len(v['en'].split()) for v in scripts.values())
    ar = sum(len(v['ar'].split()) for v in scripts.values())
    print(f"{len(scripts)} lessons, EN {en} words, AR {ar} words -> {OUT}")

if __name__ == '__main__':
    main()
