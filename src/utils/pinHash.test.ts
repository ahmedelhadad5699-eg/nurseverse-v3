import { sha256Hex, hashOwnerPin, verifyOwnerPin, isValidOwnerPin } from './pinHash';

describe('sha256Hex', () => {
  it('matches published SHA-256 test vectors', () => {
    expect(sha256Hex('')).toBe(
      'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
    );
    expect(sha256Hex('abc')).toBe(
      'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad',
    );
    expect(sha256Hex('1234')).toBe(
      '03ac674216f3e15c761ee1a5e255f067953623c8b388b4459e13f978d7c846f4',
    );
  });

  it('handles multi-block and non-ASCII input', () => {
    const long = 'a'.repeat(200);
    expect(sha256Hex(long)).toMatch(/^[0-9a-f]{64}$/);
    expect(sha256Hex('أحمد')).toMatch(/^[0-9a-f]{64}$/);
    expect(sha256Hex('أحمد')).not.toBe(sha256Hex('ahmed'));
  });
});

describe('owner PIN helpers', () => {
  it('hashOwnerPin is salted and deterministic', () => {
    expect(hashOwnerPin('2468')).toBe(hashOwnerPin('2468'));
    expect(hashOwnerPin('2468')).not.toBe(sha256Hex('2468'));
    expect(hashOwnerPin('2468')).not.toBe(hashOwnerPin('2469'));
  });

  it('verifyOwnerPin accepts only the right PIN', () => {
    const hash = hashOwnerPin('135790');
    expect(verifyOwnerPin(hash, '135790')).toBe(true);
    expect(verifyOwnerPin(hash, '135791')).toBe(false);
    expect(verifyOwnerPin(hash, '')).toBe(false);
  });

  it('isValidOwnerPin enforces 6–12 digits for setup/change', () => {
    expect(isValidOwnerPin('1234')).toBe(false);
    expect(isValidOwnerPin('123456')).toBe(true);
    expect(isValidOwnerPin('123456789012')).toBe(true);
    expect(isValidOwnerPin('123')).toBe(false);
    expect(isValidOwnerPin('1234567890123')).toBe(false);
    expect(isValidOwnerPin('12a4')).toBe(false);
    expect(isValidOwnerPin('')).toBe(false);
  });
});
