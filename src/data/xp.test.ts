import { totalXp } from './xp';
describe('totalXp', () => {
  it('is zero with no progress', () => expect(totalXp({}, 0)).toBe(0));
  it('adds quiz and lesson xp', () =>
    expect(totalXp({ a: { score: 8 }, b: { score: 5 } }, 3)).toBe(130 + 60));
});
