import {
  NURSEVERSE_APP_URL,
  copyLink,
  invitePayload,
  isShareableUrl,
  shareOrCopy,
  shareResultMessage,
} from './shareInvite';

const payload = { title: 'T', text: 'Hello', url: NURSEVERSE_APP_URL };
const abort = () => Object.assign(new Error('cancelled'), { name: 'AbortError' });

describe('share / invite (Phase 22)', () => {
  it('uses the Web Share API first when available and shareable', async () => {
    const share = jest.fn(async () => {});
    const writeClipboard = jest.fn(async () => {});
    const result = await shareOrCopy(payload, { share, canShare: () => true, writeClipboard });
    expect(result).toEqual({ ok: true, method: 'web-share', url: payload.url });
    expect(share).toHaveBeenCalledWith(payload);
    expect(writeClipboard).not.toHaveBeenCalled();
  });

  it('reports a dismissed sheet as dismissed, never as shared or copied', async () => {
    const writeClipboard = jest.fn(async () => {});
    const result = await shareOrCopy(payload, {
      share: async () => {
        throw abort();
      },
      writeClipboard,
    });
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.method).toBe('dismissed');
      expect(result.message).toMatch(/nothing was sent/);
    }
    expect(writeClipboard).not.toHaveBeenCalled();
  });

  it('falls back to clipboard when Web Share is absent or refuses', async () => {
    const copied: string[] = [];
    const env = { writeClipboard: async (t: string) => void copied.push(t) };
    await expect(shareOrCopy(payload, env)).resolves.toMatchObject({
      ok: true,
      method: 'clipboard',
    });
    await expect(
      shareOrCopy(payload, {
        ...env,
        share: async () => {
          throw new Error('nope');
        },
      }),
    ).resolves.toMatchObject({ ok: true, method: 'clipboard' });
    await expect(
      shareOrCopy(payload, { ...env, share: async () => {}, canShare: () => false }),
    ).resolves.toMatchObject({ ok: true, method: 'clipboard' });
    expect(copied).toEqual([payload.url, payload.url, payload.url]);
  });

  it('falls back to the native share sheet, and reports its dismissal honestly', async () => {
    await expect(
      shareOrCopy(payload, { nativeShare: async () => 'shared' }),
    ).resolves.toMatchObject({ ok: true, method: 'share-sheet' });
    const dismissed = await shareOrCopy(payload, { nativeShare: async () => 'dismissed' });
    expect(dismissed.ok).toBe(false);
    if (!dismissed.ok) expect(dismissed.method).toBe('dismissed');
  });

  it('never claims a copy the clipboard refused', async () => {
    const result = await copyLink(payload.url, {
      writeClipboard: async () => {
        throw new Error('denied');
      },
    });
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.url).toBe(payload.url);
      expect(result.message).toMatch(/manually/);
    }
    await expect(copyLink(payload.url, {})).resolves.toMatchObject({ ok: false });
  });

  it('refuses non-web URLs instead of sharing them', async () => {
    expect(isShareableUrl('https://example.com/x')).toBe(true);
    expect(isShareableUrl('javascript:alert(1)')).toBe(false);
    expect(isShareableUrl('not a url')).toBe(false);
    const share = jest.fn(async () => {});
    const result = await shareOrCopy({ ...payload, url: 'javascript:alert(1)' }, { share });
    expect(result.ok).toBe(false);
    expect(share).not.toHaveBeenCalled();
  });

  it('invite payload is bilingual, real-linked, and promises no reward/tracking', () => {
    const invite = invitePayload();
    expect(invite.url).toBe(NURSEVERSE_APP_URL);
    expect(invite.text).toMatch(/18 levels/);
    expect(invite.text).toMatch(/تعلّم التمريض/);
    expect(invite.text).not.toMatch(/reward|referral code|\bearn\b/i);
    expect(shareResultMessage({ ok: true, method: 'clipboard', url: invite.url })).toMatch(
      /copied/,
    );
  });
});
