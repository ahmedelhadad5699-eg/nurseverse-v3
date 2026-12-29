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

describe('open to registered accounts (Ahmed 2026-12-28)', () => {
  const closed = new Date('2026-12-23T10:00:00Z');
  it('recognises only the owner email, case/space-insensitively', () => {
    expect(isOwnerEmail(OWNER_EMAIL)).toBe(true);
    expect(isOwnerEmail(` ${OWNER_EMAIL.toUpperCase()} `)).toBe(true);
    expect(isOwnerEmail('someone.else@gmail.com')).toBe(false);
    expect(isOwnerEmail('')).toBe(false);
    expect(isOwnerEmail(null)).toBe(false);
    expect(isOwnerEmail(undefined)).toBe(false);
  });

  it('lets the owner in (session + signed-in profile)', () => {
    expect(
      isBlockedNonOwner(
        { sessionEmail: OWNER_EMAIL, profileEmail: OWNER_EMAIL, signedIn: true },
        closed,
      ),
    ).toBe(false);
  });

  it('does not block a registered non-owner session or profile', () => {
    expect(
      isBlockedNonOwner(
        { sessionEmail: 'learner@gmail.com', profileEmail: 'learner@gmail.com', signedIn: true },
        closed,
      ),
    ).toBe(false);
    expect(
      isBlockedNonOwner(
        { sessionEmail: null, profileEmail: 'learner@gmail.com', signedIn: true },
        closed,
      ),
    ).toBe(false);
  });

  it('any registered email may enter; empty email may not', () => {
    expect(canEnterPlatform('learner@gmail.com', closed)).toBe(true);
    expect(canEnterPlatform(OWNER_EMAIL, closed)).toBe(true);
    expect(canEnterPlatform('', closed)).toBe(false);
    expect(canEnterPlatform(null, closed)).toBe(false);
  });

  it('does not block a signed-out visitor (Welcome/SignIn only)', () => {
    expect(
      isBlockedNonOwner({ sessionEmail: null, profileEmail: null, signedIn: false }, closed),
    ).toBe(false);
    expect(
      isBlockedNonOwner(
        { sessionEmail: null, profileEmail: 'learner@gmail.com', signedIn: false },
        closed,
      ),
    ).toBe(false);
  });
});

describe('one-day guest opening 2026-12-22 Africa/Cairo (Ahmed)', () => {
  it('opens exactly at Cairo midnight and closes at next Cairo midnight', () => {
    expect(isGuestOpenDay(new Date('2026-12-21T21:59:59.999Z'))).toBe(false);
    expect(isGuestOpenDay(new Date('2026-12-21T22:00:00.000Z'))).toBe(true);
    expect(isGuestOpenDay(new Date('2026-12-22T21:59:59.999Z'))).toBe(true);
    expect(isGuestOpenDay(new Date('2026-12-22T22:00:00.000Z'))).toBe(false);
  });
  it('anyone/guest enters on the open day; registered accounts enter after', () => {
    const open = new Date('2026-12-22T10:00:00Z');
    const after = new Date('2026-12-22T22:00:01Z');
    expect(canEnterPlatform(null, open)).toBe(true);
    expect(canEnterPlatform('learner@gmail.com', open)).toBe(true);
    expect(isBlockedNonOwner({ sessionEmail: 'learner@gmail.com', signedIn: true }, open)).toBe(
      false,
    );
    expect(canEnterPlatform(null, after)).toBe(false);
    // Owner-only gate lifted 2026-12-28: registered learners enter after too.
    expect(canEnterPlatform('learner@gmail.com', after)).toBe(true);
    expect(canEnterPlatform(OWNER_EMAIL, after)).toBe(true);
    expect(isBlockedNonOwner({ sessionEmail: 'learner@gmail.com', signedIn: true }, after)).toBe(
      false,
    );
  });
});

describe('development mode (Ahmed 2026-12-29)', () => {
  it('shows «قيد التطوير الآن» to anyone not signed in registered', () => {
    expect(DEVELOPMENT_MESSAGE_AR).toBe('المنصة قيد التطوير الآن');
    expect(showsDevelopmentNotice({ signedIn: false, hasServerSession: false })).toBe(true);
    expect(showsDevelopmentNotice({ signedIn: true, hasServerSession: false })).toBe(true);
    expect(showsDevelopmentNotice({})).toBe(true);
  });
  it('registered signed-in accounts enter without the notice', () => {
    expect(showsDevelopmentNotice({ signedIn: true, hasServerSession: true })).toBe(false);
  });
  it('never locks in front of the owner (Ahmed 2026-12-29)', () => {
    // Owner profile signed in on device, server session slow/expired/failed.
    expect(isOwnerDevice({ signedIn: true, profileEmail: OWNER_EMAIL })).toBe(true);
    expect(
      showsDevelopmentNotice({ signedIn: true, hasServerSession: false, profileEmail: OWNER_EMAIL }),
    ).toBe(false);
    // Owner server session alone also enters.
    expect(isOwnerDevice({ sessionEmail: OWNER_EMAIL })).toBe(true);
    expect(showsDevelopmentNotice({ sessionEmail: OWNER_EMAIL })).toBe(false);
    // Non-owner without a server session still sees the notice.
    expect(
      showsDevelopmentNotice({ signedIn: true, hasServerSession: false, profileEmail: 'learner@gmail.com' }),
    ).toBe(true);
    expect(isOwnerDevice({ signedIn: false, profileEmail: OWNER_EMAIL })).toBe(false);
  });
});
