import { resumeRoute } from './resume';

test('Resume lesson opens the next lesson, never a deck', () => {
  expect(resumeRoute('NV-L05-001')).toEqual({ kind: 'lesson', lessonId: 'NV-L05-001' });
});

test('with nothing left to open it goes to the level list, not to cards', () => {
  expect(resumeRoute(undefined)).toEqual({ kind: 'levels' });
  expect(resumeRoute('   ')).toEqual({ kind: 'levels' });
});
