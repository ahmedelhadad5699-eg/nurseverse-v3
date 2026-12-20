/** Artwork tab badge geometry: the pill never leaves the 758-wide artwork. */
import { ARTWORK_WIDTH, appShellBadgeLayout, NOTIF_LAYOUT, STORE_LAYOUT } from './AppShell';

describe('appShellBadgeLayout', () => {
  it('clamps the widest count inside the artwork for both shell layouts', () => {
    for (const layout of [STORE_LAYOUT, NOTIF_LAYOUT]) {
      const more = layout.tabs.find((t) => t.label === 'More');
      expect(more).toBeDefined();
      const badge = appShellBadgeLayout({
        unread: 250,
        moreTabX: more!.x,
        badgeSize: layout.badgeSize,
        badgeFont: layout.badgeFont,
      });
      expect(badge.label).toBe('99+');
      expect(badge.x).toBeGreaterThanOrEqual(0);
      expect(badge.x + badge.width).toBeLessThanOrEqual(ARTWORK_WIDTH);
    }
  });

  it('sizes single digits at the badge circle and sanitizes counts', () => {
    const one = appShellBadgeLayout({ unread: 3, moreTabX: 699, badgeSize: 30, badgeFont: 15 });
    expect(one.label).toBe('3');
    expect(one.width).toBeGreaterThanOrEqual(30);
    expect(
      appShellBadgeLayout({ unread: Number.NaN, moreTabX: 699, badgeSize: 30, badgeFont: 15 })
        .label,
    ).toBe('0');
  });
});
