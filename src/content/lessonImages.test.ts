import { LESSON_IMAGES, lessonImage } from './lessonImages';
import { ALL_LESSONS } from '../data/catalog';

test('every illustration points at a lesson that exists', () => {
  const ids = new Set(ALL_LESSONS.map((l: any) => l.id));
  const missing = Object.keys(LESSON_IMAGES).filter((id) => !ids.has(id));
  expect(missing).toEqual([]);
});

test('every image carries a credit line and alt text', () => {
  for (const [id, image] of Object.entries(LESSON_IMAGES)) {
    expect(image.credit.length).toBeGreaterThan(10);
    expect(image.alt.length).toBeGreaterThan(10);
    // Metro turns a required image into a module id; Jest hands back an object.
    expect(['number', 'object']).toContain(typeof image.src);
    expect(image.src).toBeTruthy();
    expect(lessonImage(id)).toBe(image);
  }
});

test('generated illustrations say they are illustrative, not clinical references', () => {
  const generated = Object.entries(LESSON_IMAGES).filter(([id]) => id.startsWith('NV-L05-00'));
  expect(generated.length).toBeGreaterThanOrEqual(3);
  for (const [, image] of generated) expect(image.credit).toMatch(/not a clinical reference/);
});
