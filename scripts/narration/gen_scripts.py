#!/usr/bin/env python3
"""Generate teacher-style narration scripts EN/AR per lesson from content chunks.
Explanation, not reading: hook -> idea -> key points in own flow -> golden rule.

Audit fix 2026-12-12 (docs/REVIEW-2026-12-12-narration-match-phrase-library.md):
- Key points are allocated round-robin across sections (then emitted in
  section order), so EVERY section of the lesson is narrated. The old
  "first 2 per section, cap 6" silently dropped the last section(s) of
  all 751 lessons.
- Each key point gets terminal punctuation; without it 4,503/4,506 EN
  points ran together as one mega-sentence for the TTS voice.
- Arabic: 44 sections in 13 legacy lessons have no keyPointsAr. Those
  sections fall back to the first sentence of their own bodyAr (derived
  from the same lesson, never invented), so EN and AR no longer cover
  disjoint sections. Proper fix is still adding keyPointsAr to content.
- Known data gap, not fixed here: lessons have no titleAr/summaryAr, so
  the AR script speaks the English title and uses subtitleAr as the big
  idea. Do not invent translations in this generator.
"""
import json, os, re, sys
CHUNKS = os.path.expanduser('~/workspace/tools/nurseverse-v3-council/dist/content')
OUT = os.path.expanduser('~/workspace/tmp/narration/scripts.json')

def clean(t): return re.sub(r'\s+', ' ', (t or '')).strip()

def sentence(t):
    t = clean(t)
    return t if not t or t[-1] in '.!?؟…' else t + '.'

def first_sentence(t):
    parts = re.split(r'(?<=[.!؟])\s+', clean(t))
    return parts[0] if parts else ''

def select_points(l, key):
    """Round-robin allocation across sections, emitted in section order.
    Cap stays 6 for 4-6 section lessons; 7-8 section lessons get one
    point per section so no section is dropped."""
    pools, used_fallback = [], False
    for s in l['sections']:
        pool = [clean(k) for k in s.get(key, []) if clean(k)]
        if not pool and key == 'keyPointsAr' and clean(s.get('bodyAr')):
            pool = [first_sentence(s['bodyAr'])]
            used_fallback = True
        pools.append(pool)
    cap = max(6, len(pools))
    counts = [0] * len(pools)
    while sum(counts) < cap:
        progressed = False
        for i, pool in enumerate(pools):
            if sum(counts) >= cap:
                break
            if counts[i] < len(pool):
                counts[i] += 1
                progressed = True
        if not progressed:
            break
    points = [p for pool, n in zip(pools, counts) for p in pool[:n]]
    return points, used_fallback

def en_script(l):
    kps, _ = select_points(l, 'keyPoints')
    body = ' '.join(sentence(k) for k in kps)
    remember = kps[0] if kps else clean(l.get('summary', ''))
    return clean(f"Welcome to NurseVerse. Today's lesson: {l['title']}. "
                 f"Here is the big idea. {sentence(l.get('summary', ''))} "
                 f"Now let's walk through it together. {body} "
                 f"So remember: {sentence(remember)} "
                 f"That's the heart of {l['title']}. See you in the next lesson.")

def ar_script(l):
    kps, used_fallback = select_points(l, 'keyPointsAr')
    body = ' '.join(sentence(k) for k in kps)
    title = clean(l.get('titleAr') or l['title'])
    # With a bodyAr fallback the first point can be a long case sentence;
    # repeating it as the golden rule would bloat the track, so the
    # lesson's own subtitleAr carries the closing reminder instead.
    remember = clean(l.get('subtitleAr', '')) if used_fallback else (kps[0] if kps else '')
    return clean(f"أهلاً بيك في نيرسفيرس. درس النهاردة: {title}. "
                 f"الفكرة الكبيرة ببساطة: {sentence(l.get('subtitleAr', ''))} "
                 f"تعالى نمشي فيها واحدة واحدة. {body} "
                 f"وافتكر دايماً: {sentence(remember)} "
                 f"ده قلب درس {title}. أشوفك في الدرس اللي جاي.")

def main():
    scripts = {}
    for fn in sorted(os.listdir(CHUNKS)):
        if not fn.startswith('chunk-'): continue
        d = json.load(open(os.path.join(CHUNKS, fn)))
        for l in d['lessons']:
            scripts[l['id']] = {'level': l['level'], 'title': l['title'],
                                'en': en_script(l), 'ar': ar_script(l)}
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    json.dump(scripts, open(OUT, 'w'), ensure_ascii=False, indent=1)
    en = sum(len(v['en'].split()) for v in scripts.values())
    ar = sum(len(v['ar'].split()) for v in scripts.values())
    print(f"{len(scripts)} lessons, EN {en} words, AR {ar} words -> {OUT}")

if __name__ == '__main__':
    main()
