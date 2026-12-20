import { validateListing } from './remoteComplete';
describe('community complete', () => {
  it('validates marketplace listings', () => {
    expect(validateListing('Book', '10')).toBe(true);
    expect(validateListing('', '-1')).toBe(false);
  });
});
