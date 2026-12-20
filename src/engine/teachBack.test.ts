import {
  MAX_TEACH_BACK_PROMPTS,
  parseTeachBackDone,
  serializeTeachBackDone,
  teachBackProgress,
  teachBackPrompts,
  teachBackStorageKey,
  toggleTeachBackDone,
} from './teachBack';
import type { Lesson, LessonSection } from '../data/types';

const section = (title: string, extra: Partial<LessonSection> = {}): LessonSection => ({
  title,
  titleAr: `عنوان ${title}`,
  bodyEn: 'Body.',
  bodyAr: 'نص.',
  keyPoints: [`${title} point one`, `${title} point two`],
  keyPointsAr: [`نقطة ${title} الأولى`, `نقطة ${title} الثانية`],
  ...extra,
});

const lesson = (extra: Partial<Lesson> = {}): Lesson => ({
  id: 'NV-L01-001',
  level: 1,
  levelName: 'Foundations',
  unit: 'Unit 1',
  title: 'Test Lesson',
  subtitle: 'Sub',
  durationMin: 10,
  sections: [section('Alpha'), section('Beta'), section('Gamma')],
  ...extra,
});

describe('teachBackPrompts', () => {
  it('puts written objectives first, quoted verbatim, then section prompts', () => {
    const prompts = teachBackPrompts(
      lesson({ learningObjectives: ['Assess the patient systematically', 'Escalate when unsure'] }),
    );
    expect(prompts.map((p) => p.kind)).toEqual([
      'objective',
      'objective',
      'section',
      'section',
      'section',
    ]);
    expect(prompts[0].sourceEn).toBe('Assess the patient systematically');
    expect(prompts[0].promptEn).toContain('Assess the patient systematically');
    expect(prompts[0].id).toBe('NV-L01-001:objective:0');
    // Objectives have no Arabic source in the content model: the Arabic
    // line is the generic instruction, never an invented translation.
    expect(prompts[0].sourceAr).toBeUndefined();
    expect(prompts[0].promptAr).not.toContain('Assess');
    expect(prompts[0].checkEn).toEqual([]);
  });

  it('section prompts quote the title and key points verbatim, EN + AR', () => {
    const [prompt] = teachBackPrompts(lesson());
    expect(prompt.sourceEn).toBe('Alpha');
    expect(prompt.sourceAr).toBe('عنوان Alpha');
    expect(prompt.promptEn).toContain('Alpha');
    expect(prompt.promptAr).toContain('عنوان Alpha');
    expect(prompt.checkEn).toEqual(['Alpha point one', 'Alpha point two']);
    expect(prompt.checkAr).toEqual(['نقطة Alpha الأولى', 'نقطة Alpha الثانية']);
  });

  it('invents nothing: every check point comes from the lesson itself', () => {
    const source = lesson({ learningObjectives: ['Do the thing'] });
    const lessonText = new Set([
      'Do the thing',
      ...source.sections.flatMap((s) => [s.title, ...s.keyPoints]),
    ]);
    for (const prompt of teachBackPrompts(source)) {
      expect(lessonText.has(prompt.sourceEn)).toBe(true);
      for (const point of prompt.checkEn) expect(lessonText.has(point)).toBe(true);
    }
  });

  it('caps at MAX and spreads section picks across a long lesson', () => {
    const sections = Array.from({ length: 9 }, (_, i) => section(`S${i + 1}`));
    const prompts = teachBackPrompts(lesson({ sections }));
    expect(prompts).toHaveLength(MAX_TEACH_BACK_PROMPTS);
    // First and last sections are always covered, order preserved.
    expect(prompts[0].sourceEn).toBe('S1');
    expect(prompts[prompts.length - 1].sourceEn).toBe('S9');
    const indexes = prompts.map((p) => Number(p.id.split(':')[2]));
    expect(indexes).toEqual([...indexes].sort((a, b) => a - b));
  });

  it('dedupes an objective that repeats a section title, and blank entries', () => {
    const prompts = teachBackPrompts(lesson({ learningObjectives: ['  alpha ', '', 'Beta'] }));
    const sources = prompts.map((p) => p.sourceEn.toLowerCase());
    expect(new Set(sources).size).toBe(sources.length);
    expect(prompts.filter((p) => p.kind === 'objective')).toHaveLength(2);
  });

  it('handles missing Arabic and empty lessons without crashing', () => {
    const noAr = teachBackPrompts(
      lesson({ sections: [section('Solo', { titleAr: undefined, keyPointsAr: undefined })] }),
    );
    expect(noAr).toHaveLength(1);
    expect(noAr[0].sourceAr).toBeUndefined();
    expect(noAr[0].promptAr.length).toBeGreaterThan(0);
    expect(noAr[0].checkAr).toEqual([undefined, undefined]);

    expect(teachBackPrompts(lesson({ sections: [] }))).toEqual([]);
    expect(teachBackPrompts(lesson({ sections: [section('  ')] }))).toEqual([]);
  });

  it('is deterministic', () => {
    const source = lesson({ learningObjectives: ['One', 'Two'] });
    expect(teachBackPrompts(source)).toEqual(teachBackPrompts(source));
  });
});

describe('local completion state', () => {
  it('storage key is namespaced per lesson', () => {
    expect(teachBackStorageKey('NV-L01-001')).toBe('nurseverse:teachback:v1:NV-L01-001');
  });

  it('round-trips through serialize/parse', () => {
    const done = ['NV-L01-001:section:0', 'NV-L01-001:objective:1'];
    expect(parseTeachBackDone(serializeTeachBackDone(done))).toEqual(done);
  });

  it('drops malformed, duplicate and unknown ids instead of trusting storage', () => {
    expect(parseTeachBackDone(null)).toEqual([]);
    expect(parseTeachBackDone('not json')).toEqual([]);
    expect(parseTeachBackDone('{"doneIds":"nope"}')).toEqual([]);
    expect(parseTeachBackDone('["a","a",42,"","b"]')).toEqual(['a', 'b']);
    expect(parseTeachBackDone('["a","stale"]', ['a', 'b'])).toEqual(['a']);
  });

  it('toggles without mutating the input', () => {
    const done = ['a'];
    expect(toggleTeachBackDone(done, 'b')).toEqual(['a', 'b']);
    expect(toggleTeachBackDone(done, 'a')).toEqual([]);
    expect(done).toEqual(['a']);
  });

  it('progress counts only real prompts and completes only when all done', () => {
    const prompts = teachBackPrompts(lesson());
    expect(teachBackProgress(prompts, [])).toEqual({ done: 0, total: 3, complete: false });
    expect(teachBackProgress(prompts, [prompts[0].id, 'stale-id'])).toEqual({
      done: 1,
      total: 3,
      complete: false,
    });
    expect(
      teachBackProgress(
        prompts,
        prompts.map((p) => p.id),
      ).complete,
    ).toBe(true);
    expect(teachBackProgress([], [])).toEqual({ done: 0, total: 0, complete: false });
  });
});
