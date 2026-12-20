import { sha256Hex, hashLocalPin, verifyLocalPin } from './pinHash';

describe('sha256Hex', () => {
  it('matches published SHA-256 test vectors', () => {
    expect(sha256Hex('')).toBe('e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855');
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

describe('local PIN helpers', () => {
  it('hashLocalPin is salted and deterministic', () => {
    expect(hashLocalPin('2468')).toBe(hashLocalPin('2468'));
    expect(hashLocalPin('2468')).not.toBe(sha256Hex('2468'));
    expect(hashLocalPin('2468')).not.toBe(hashLocalPin('2469'));
  });
  it('verifyLocalPin accepts only the right PIN', () => {
    const hash = hashLocalPin('135790');
    expect(verifyLocalPin(hash, '135790')).toBe(true);
    expect(verifyLocalPin(hash, '135791')).toBe(false);
  });
});
