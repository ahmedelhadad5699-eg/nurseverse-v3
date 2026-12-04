#!/usr/bin/env python3
"""Wire one finished level into src/data/catalog.ts.

usage: python3 tools/wire-level.py 2

Reads the level's content + quizzes exports, inserts the imports next to the
neighbouring level and adds both spreads. Idempotent: running it twice, or on a
level that is already wired, changes nothing. Fails loudly if the content files
or the expected exports are missing.
"""
import os
import re
import sys

CATALOG = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'src', 'data', 'catalog.ts')
CONTENT_DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'src', 'data', 'curriculum-content')


def level_tag(n):
    return f'{n:02d}'


def find_export(path, n):
    if not os.path.exists(path):
        return None
    src = open(path, encoding='utf-8').read()
    m = re.search(r'^export const (LEVEL_%s_(?:CONTENT|QUIZZES))' % level_tag(n), src, re.M)
    return m.group(1) if m else None


def main():
    if len(sys.argv) != 2:
        print('usage: python3 tools/wire-level.py N')
        return 2
    n = int(sys.argv[1])
    tag = level_tag(n)
    content_file = os.path.join(CONTENT_DIR, f'level-{tag}.ts')
    quiz_file = os.path.join(CONTENT_DIR, f'quizzes-level-{tag}.ts')
    content_export = find_export(content_file, n)
    quiz_export = find_export(quiz_file, n)
    if not content_export:
        print(f'level {n}: no {content_export or "LEVEL_%s_CONTENT"} export in {content_file} - not ready' % tag)
        return 1
    if not quiz_export:
        print(f'level {n}: content is there but no LEVEL_{tag}_QUIZZES in {quiz_file} - not ready')
        return 1

    s = open(CATALOG, encoding='utf-8').read()
    if content_export in s and quiz_export in s:
        print(f'level {n}: already wired, nothing to do')
        return 0

    content_import = f"import {{ {content_export} }} from './curriculum-content/level-{tag}';"
    quiz_import = f"import {{ {quiz_export} }} from './curriculum-content/quizzes-level-{tag}';"

    # place the imports after the last existing level import, so the block stays in level order
    lines = s.split('\n')
    last_level_import = -1
    for i, line in enumerate(lines):
        if line.startswith('import ') and "from './curriculum-content/" in line:
            last_level_import = i
    if last_level_import < 0:
        print('could not find the curriculum-content import block')
        return 1
    if content_export not in s:
        lines.insert(last_level_import + 1, content_import)
        last_level_import += 1
    if quiz_export not in s:
        lines.insert(last_level_import + 1, quiz_import)
    s = '\n'.join(lines)

    if f'...{content_export},' not in s:
        # spread after the last content spread, keeping level order where possible
        m = list(re.finditer(r'^  \.\.\.LEVEL_[0-9]+_CONTENT[A-Z_0-9]*,?$', s, re.M))
        if not m:
            print('could not find the ALL_LESSONS spread block')
            return 1
        insert_at = m[-1].end()
        s = s[:insert_at] + f'\n  ...{content_export},' + s[insert_at:]
    if f'...{quiz_export},' not in s:
        m = list(re.finditer(r'^  \.\.\.LEVEL_[0-9]+_QUIZZES[A-Z_0-9]*,?$', s, re.M))
        if not m:
            print('could not find the ALL_QUIZ_SETS spread block')
            return 1
        insert_at = m[-1].end()
        s = s[:insert_at] + f'\n  ...{quiz_export},' + s[insert_at:]

    open(CATALOG, 'w', encoding='utf-8').write(s)
    print(f'level {n}: wired {content_export} and {quiz_export}')
    return 0


if __name__ == '__main__':
    sys.exit(main())
