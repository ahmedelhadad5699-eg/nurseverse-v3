/**
 * shareLink: copy/share a forum post link + image picking.
 * Critical-path gap closed: this module had no direct tests, yet it
 * decides what URL leaves the app and must never claim a copy/share
 * succeeded when it did not (honest-state rule).
 */
import { Platform, Share } from 'react-native';
import { canPickImageFile, copyPostLink, currentOrigin, pickImageFile } from './shareLink';

const g = globalThis as { location?: unknown };
const originalLocation = g.location;

afterEach(() => {
  g.location = originalLocation;
  jest.restoreAllMocks();
});

describe('currentOrigin', () => {
  it('returns an http(s) origin, rejects anything else', () => {
    g.location = { origin: 'https://ahmedelhadad5699-eg.github.io' };
    expect(currentOrigin()).toBe('https://ahmedelhadad5699-eg.github.io');
    g.location = { origin: 'javascript:alert(1)' };
    expect(currentOrigin()).toBeNull();
    g.location = undefined;
    expect(currentOrigin()).toBeNull();
  });
});

describe('copyPostLink', () => {
  it('builds an encoded link and reports share-sheet success honestly', async () => {
    g.location = { origin: 'https://example.github.io' };
    jest.spyOn(Share, 'share').mockResolvedValue({ action: Share.sharedAction } as never);
    const result = await copyPostLink('post 1/2', 'Title');
    expect(result).toEqual({
      ok: true,
      method: 'share-sheet',
      link: 'https://example.github.io/#/forum?post=post%201%2F2',
    });
  });

  it('dismissed or failed share is ok:false with the link to copy manually', async () => {
    g.location = undefined;
    jest.spyOn(Share, 'share').mockResolvedValue({ action: Share.dismissedAction } as never);
    const dismissed = await copyPostLink('p1', 'T');
    expect(dismissed.ok).toBe(false);
    expect(dismissed.link).toBe('nurseverse://forum?post=p1');

    jest.spyOn(Share, 'share').mockRejectedValue(new Error('no sheet'));
    const failed = await copyPostLink('p1', 'T');
    expect(failed.ok).toBe(false);
    if (!failed.ok) expect(failed.message).toContain('copy the link below');
  });
});

describe('pickImageFile', () => {
  it('is honestly unavailable off-web (no fake picker)', async () => {
    if (Platform.OS === 'web') return; // web path needs a real file input
    expect(canPickImageFile).toBe(false);
    const result = await pickImageFile();
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.message).toContain('https image link');
  });
});
