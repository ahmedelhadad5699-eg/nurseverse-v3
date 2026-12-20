/**
 * Desktop persistent sidebar (task A): web >=1024 shows the reference
 * left sidebar permanently with content shifted right; phone/tablet and
 * native keep drawer + tabs. The sidebar and drawer share one ShellMenu
 * (same items/active/badge/logout), auth routes show no sidebar.
 */
import React from 'react';
import fs from 'fs';
import path from 'path';
import { TouchableOpacity } from 'react-native';
// @ts-expect-error — react-test-renderer has no bundled/installed type declarations.
import TestRenderer from 'react-test-renderer';
import type { TestNode, TestRendererHandle } from '../test-utils/testTypes';
import { PersistentSidebar, SHELL_LABEL } from './SideDrawer';
import {
  DESKTOP_SIDEBAR_WIDTH,
  contentAreaWidth,
  showPersistentSidebar,
  sidebarCurrentForRoute,
  sidebarHiddenForRoute,
} from './shellLayout';
import { SHELL } from '../theme';

describe('persistent sidebar breakpoint', () => {
  it('phone/tablet keep the drawer, desktop web gets the sidebar', () => {
    for (const w of [320, 390, 768, 1023]) expect(showPersistentSidebar(w, 'web')).toBe(false);
    for (const w of [1024, 1440, 2560]) expect(showPersistentSidebar(w, 'web')).toBe(true);
  });
  it('native never gets the persistent sidebar, even wide', () => {
    expect(showPersistentSidebar(1440, 'ios')).toBe(false);
    expect(showPersistentSidebar(2560, 'android')).toBe(false);
  });
  it('content area shifts right by exactly the sidebar width on desktop', () => {
    expect(contentAreaWidth(390, 'web')).toBe(390);
    expect(contentAreaWidth(768, 'web')).toBe(768);
    expect(contentAreaWidth(1024, 'web')).toBe(1024 - DESKTOP_SIDEBAR_WIDTH);
    expect(contentAreaWidth(1440, 'web')).toBe(1440 - DESKTOP_SIDEBAR_WIDTH);
    expect(contentAreaWidth(2560, 'web')).toBe(2560 - DESKTOP_SIDEBAR_WIDTH);
    expect(contentAreaWidth(1440, 'ios')).toBe(1440);
  });
});

describe('sidebar visibility + active item by route', () => {
  it('auth/public routes hide the sidebar', () => {
    for (const r of [
      'Welcome',
      'SignIn',
      'CreateAccount',
      'ResetPassword',
      'PublicCertificate',
      undefined,
    ]) {
      expect(sidebarHiddenForRoute(r)).toBe(true);
    }
    for (const r of ['Home', 'Learn', 'Store', 'Settings', 'Profile']) {
      expect(sidebarHiddenForRoute(r)).toBe(false);
    }
  });
  it('detail routes highlight their parent menu item', () => {
    expect(sidebarCurrentForRoute('Home')).toBe('Home');
    expect(sidebarCurrentForRoute('LessonDetail')).toBe('Learn');
    expect(sidebarCurrentForRoute('QuizRunner')).toBe('Quizzes');
    expect(sidebarCurrentForRoute('SpecialtyDetail')).toBe('Specialties');
    expect(sidebarCurrentForRoute('StudyPlan')).toBe('StudyPlan');
    expect(sidebarCurrentForRoute('Profile')).toBe('Profile');
    // Tabs without a sidebar entry highlight nothing in the menu.
    expect(sidebarCurrentForRoute('Flashcards')).toBeUndefined();
    expect(sidebarCurrentForRoute('Tools')).toBeUndefined();
    expect(sidebarCurrentForRoute('More')).toBeUndefined();
  });
  it('every mapped key is a real menu key (or the profile card)', () => {
    const src = fs.readFileSync(path.join(__dirname, 'shellLayout.ts'), 'utf8');
    const mapped = [...src.matchAll(/^\s{2}\w+: '(\w+)',$/gm)].map((m) => m[1]);
    expect(mapped.length).toBeGreaterThan(10);
    for (const key of mapped) expect(key === 'Profile' || key in SHELL_LABEL).toBe(true);
  });
});

describe('one shared menu, no divergent copy', () => {
  const src = fs.readFileSync(path.join(__dirname, 'SideDrawer.tsx'), 'utf8');
  it('MENU is defined once and both shells render ShellMenu', () => {
    expect(src.match(/const MENU/g)).toHaveLength(1);
    expect(src.match(/<ShellMenu/g)).toHaveLength(2); // drawer + persistent
  });
  it('drawer self-suppresses on desktop; persistent has no close/Escape', () => {
    expect(src).toContain('if (desktop) return null;');
    const persistent = src.slice(
      src.indexOf('export function PersistentSidebar'),
      src.indexOf('export default function SideDrawer'),
    );
    expect(persistent).not.toContain('onClose');
    expect(persistent).toContain('role="navigation"');
    expect(persistent).toContain('aria-label="Primary"');
  });
});

describe('PersistentSidebar render', () => {
  function render(current = 'Store') {
    const navigate = jest.fn();
    let renderer: TestRendererHandle | null = null;
    TestRenderer.act(() => {
      renderer = TestRenderer.create(
        <PersistentSidebar navigation={{ navigate }} current={current} />,
      );
    });
    return {
      root: (renderer as never as { root: TestNode }).root,
      navigate,
      unmount: () => TestRenderer.act(() => renderer!.unmount()),
    };
  }
  const byLabel = (root: TestNode, label: string) =>
    root
      .findAllByType(TouchableOpacity)
      .filter((n: TestNode) => n.props.accessibilityLabel === label);

  it('shows every drawer menu item plus profile and Log Out, no close button', () => {
    const { root, unmount } = render();
    for (const label of Object.values(SHELL_LABEL)) {
      // Notifications label gains ", N unread" only when the real count > 0.
      const found = root
        .findAllByType(TouchableOpacity)
        .some(
          (n: TestNode) =>
            n.props.accessibilityLabel === label ||
            String(n.props.accessibilityLabel).startsWith(`${label}, `),
        );
      expect(found).toBe(true);
    }
    expect(byLabel(root, 'Profile')).toHaveLength(1);
    expect(byLabel(root, 'Log Out')).toHaveLength(1);
    expect(byLabel(root, 'Close menu')).toHaveLength(0);
    unmount();
  });

  it('active item is selected + aria-current; pressing navigates like the drawer', () => {
    const { root, navigate, unmount } = render('Store');
    const store = byLabel(root, 'Store')[0];
    expect(store.props.accessibilityState).toEqual({ selected: true });
    expect(store.props['aria-current']).toBe('page');
    expect(byLabel(root, 'Home')[0].props.accessibilityState).toEqual({ selected: false });
    TestRenderer.act(() => byLabel(root, 'Forum')[0].props.onPress());
    expect(navigate).toHaveBeenCalledWith('Forum');
    TestRenderer.act(() => byLabel(root, 'Learning Path')[0].props.onPress());
    expect(navigate).toHaveBeenCalledWith('Main', { screen: 'Learn' });
    unmount();
  });

  it('keyboard focus paints the identity-cyan border (visible focus)', () => {
    const { root, unmount } = render();
    const home = () => byLabel(root, 'Home')[0];
    expect(home().props.style.borderColor).toBe('transparent');
    TestRenderer.act(() => home().props.onFocus());
    expect(home().props.style.borderColor).toBe(SHELL.accent);
    unmount();
  });
});
