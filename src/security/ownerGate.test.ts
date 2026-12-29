import {
  DEVELOPMENT_MESSAGE_AR,
  OWNER_EMAIL,
  canEnterPlatform,
  isBlockedNonOwner,
  isGuestOpenDay,
  isOwnerDevice,
  isOwnerEmail,
  showsDevelopmentNotice,
} from './ownerGate';

describe('owner only (Ahmed 2026-12-29 latest order)', () => {
  it('recognises only the owner email, case/space-insensitively', () => {
    expect(isOwnerEmail(OWNER_EMAIL)).toBe(true);
    expect(isOwnerEmail(` ${OWNER_EMAIL.toUpperCase()} `)).toBe(true);
    expect(isOwnerEmail('someone.else@gmail.com')).toBe(false);
    expect(isOwnerEmail('')).toBe(false);
    expect(isOwnerEmail(null)).toBe(false);
    expect(isOwnerEmail(undefined)).toBe(false);
  });

  it('only the owner may enter; registered non-owners and guests may not', () => {
    expect(canEnterPlatform(OWNER_EMAIL)).toBe(true);
    expect(canEnterPlatform('learner@gmail.com')).toBe(false);
    expect(canEnterPlatform('')).toBe(false);
    expect(canEnterPlatform(null)).toBe(false);
    expect(isGuestOpenDay(new Date('2026-12-29T15:00:00Z'))).toBe(false);
    expect(isGuestOpenDay(new Date('2026-12-30T12:00:00Z'))).toBe(false);
  });

  it('everyone except the owner sees «المنصة تحت التطوير حالياً»', () => {
    expect(DEVELOPMENT_MESSAGE_AR).toBe('المنصة تحت التطوير حالياً');
    expect(showsDevelopmentNotice({ signedIn: false, hasServerSession: false })).toBe(true);
    expect(showsDevelopmentNotice({ signedIn: true, hasServerSession: true })).toBe(true);
    expect(
      showsDevelopmentNotice({
        signedIn: true,
        hasServerSession: true,
        sessionEmail: 'learner@gmail.com',
        profileEmail: 'learner@gmail.com',
      }),
    ).toBe(true);
    expect(showsDevelopmentNotice({ sessionEmail: OWNER_EMAIL })).toBe(false);
    expect(
      showsDevelopmentNotice({ signedIn: true, hasServerSession: false, profileEmail: OWNER_EMAIL }),
    ).toBe(false);
  });

  it('blocks a signed-in/session non-owner at boot, never the owner', () => {
    expect(
      isBlockedNonOwner({ sessionEmail: 'learner@gmail.com', signedIn: true }),
    ).toBe(true);
    expect(
      isBlockedNonOwner({ profileEmail: 'learner@gmail.com', signedIn: true }),
    ).toBe(true);
    expect(isBlockedNonOwner({ sessionEmail: OWNER_EMAIL, signedIn: true })).toBe(false);
    expect(
      isBlockedNonOwner({ profileEmail: OWNER_EMAIL, signedIn: true }),
    ).toBe(false);
    // Signed-out visitor: development notice handles it, not the block screen.
    expect(isBlockedNonOwner({ sessionEmail: null, profileEmail: null, signedIn: false })).toBe(
      false,
    );
  });

  it('never locks in front of the owner', () => {
    expect(isOwnerDevice({ signedIn: true, profileEmail: OWNER_EMAIL })).toBe(true);
    expect(isOwnerDevice({ sessionEmail: OWNER_EMAIL })).toBe(true);
    expect(isOwnerDevice({ signedIn: false, profileEmail: OWNER_EMAIL })).toBe(false);
    expect(isOwnerDevice({ signedIn: true, profileEmail: 'learner@gmail.com' })).toBe(false);
  });
});
