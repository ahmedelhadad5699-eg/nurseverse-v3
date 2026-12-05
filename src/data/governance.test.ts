// The stage an item is really in.
//
// The lifecycle has six stages; the older governance block only had four review
// statuses. This pins the mapping so a skill or scenario can record its real
// stage without anything being promoted on the way through.

import { stageOf, needsReview, type Governance } from './governance';

const base: Governance = { source: 'WHO 2009', reviewStatus: 'draft', version: '0.1.0' };

describe('stageOf', () => {
  it('treats an item with no governance record as a draft', () => {
    expect(stageOf(undefined)).toBe('draft');
  });

  it('uses the recorded stage when the item has one', () => {
    expect(stageOf({ ...base, stage: 'safety_review' })).toBe('safety_review');
    expect(stageOf({ ...base, stage: 'published' })).toBe('published');
    expect(stageOf({ ...base, stage: 'retired' })).toBe('retired');
  });

  it('maps the old statuses without promoting anything past approved', () => {
    expect(stageOf({ ...base, reviewStatus: 'reviewed' })).toBe('approved');
    expect(stageOf({ ...base, reviewStatus: 'in-review' })).toBe('clinical_review');
    expect(stageOf({ ...base, reviewStatus: 'unreviewed' })).toBe('draft');
    expect(stageOf({ ...base, reviewStatus: 'draft' })).toBe('draft');
  });

  it('keeps review required for everything that is not approved or published', () => {
    expect(needsReview(undefined)).toBe(true);
    expect(needsReview({ ...base, reviewStatus: 'in-review' })).toBe(true);
    expect(needsReview({ ...base, reviewStatus: 'reviewed' })).toBe(false);
    expect(needsReview({ ...base, stage: 'published' })).toBe(false);
    expect(needsReview({ ...base, stage: 'retired' })).toBe(true);
  });
});
