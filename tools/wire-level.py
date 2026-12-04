#!/usr/bin/env python3
"""Wire one finished level into src/data/catalog.ts.

usage: python3 tools/wire-level.py 2

Finds the level's content and quiz exports (level-0N.ts, level-0N-*.ts,
quizzes-level-0N*.ts, exports LEVEL_0N*_CONTENT / LEVEL_0N*_QUIZZES), inserts the
imports after the curriculum-content import block and adds both spreads.
Level 1's extension block is spread right after the L01 wave-1 entries.

Idempotent: running it twice, or on a level that is already wired, changes
nothing. Fails loudly when the level's files or exports are missing.
"""
import glob
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CATALOG = os.path.join(ROOT, 'src', 'data', 'catalog.ts')
CONTENT_DIR = os.path.join(ROOT, 'src', 'data', 'curriculum-content')


def collect(n):
    tag = f'{n:02d}'
    content, quizzes = [], []
    files = sorted(
        f
        for f in glob.glob(os.path.join(CONTENT_DIR, f'*level-{tag}*.ts'))
        if not f.endswith('.test.ts')
    )
    for path in files:
        src = open(path, encoding='utf-8').read()
        base = os.path.basename(path)
        pat = re.compile(r'^export const (LEVEL_%s[A-Z_0-9]*_(?:CONTENT|QUIZZES))(?![A-Z_0-9])' % tag, re.M)
        for name in pat.findall(src):
            rel = './curriculum-content/' + base[:-3]
            entry = (name, rel)
            if name.endswith('_CONTENT'):
                content.append(entry)
            else:
                quizzes.append(entry)
    return content, quizzes


def insert_import(s, name, rel):
    if name in s:
        return s
    line = f"import {{ {name} }} from '{rel}';"
    lines = s.split('\n')
    last = -1
    for i, l in enumerate(lines):
        if l.startswith('import ') and "from './curriculum-content/" in l:
            last = i
    if last < 0:
        raise SystemExit('could not find the curriculum-content import block')
    lines.insert(last + 1, line)
    return '\n'.join(lines)


def insert_spread(s, name, kind, level):
    token = f'...{name},'
    if token in s:
        return s
    if kind == 'content' and level == 1:
        anchor = re.search(r'^  \.\.\.LEVEL_01_CONTENT_WAVE1,?$', s, re.M)
        if anchor:
            return s[: anchor.end()] + f'\n  {token}' + s[anchor.end():]
    pat = r'^  \.\.\.LEVEL_[0-9]+_%s[A-Z_0-9]*,?$' % ('CONTENT' if kind == 'content' else 'QUIZZES')
    hits = list(re.finditer(pat, s, re.M))
    if not hits:
        raise SystemExit(f'could not find the {kind} spread block')
    at = hits[-1].end()
    return s[:at] + f'\n  {token}' + s[at:]


def main():
    if len(sys.argv) != 2:
        print('usage: python3 tools/wire-level.py N')
        return 2
    n = int(sys.argv[1])
    content, quizzes = collect(n)
    if not content or not quizzes:
        print(f'level {n}: not ready (content exports {len(content)}, quiz exports {len(quizzes)})')
        return 1
    s = open(CATALOG, encoding='utf-8').read()
    before = s
    for name, rel in content:
        s = insert_import(s, name, rel)
    for name, rel in quizzes:
        s = insert_import(s, name, rel)
    for name, _ in content:
        s = insert_spread(s, name, 'content', n)
    for name, _ in quizzes:
        s = insert_spread(s, name, 'quiz', n)
    if s == before:
        print(f'level {n}: already wired, nothing to do')
        return 0
    open(CATALOG, 'w', encoding='utf-8').write(s)
    print(f'level {n}: wired ' + ', '.join([c[0] for c in content] + [q[0] for q in quizzes]))
    return 0


if __name__ == '__main__':
    sys.exit(main())
