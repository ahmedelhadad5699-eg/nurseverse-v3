import fs from 'fs';
import path from 'path';
import { SHELL_LABEL } from './SideDrawer';
import { SIDEBAR_EDGE } from './DesignCanvas';

const nav = fs.readFileSync(path.join(__dirname, '../navigation/AppNavigator.tsx'), 'utf8');
const TABS = ['Home', 'Learn', 'Quizzes', 'Flashcards', 'Tools', 'More'];

describe('side drawer menu', () => {
  it('every menu entry points at a real tab or stack route', () => {
    for (const key of Object.keys(SHELL_LABEL)) {
      const isTab = TABS.includes(key);
      const isStack = nav.includes(`name="${key}"`);
      expect(isTab || isStack).toBe(true);
    }
  });
  it('has the Study Plan entry', () => {
    expect(SHELL_LABEL.StudyPlan).toBe('Study Plan');
  });
  it('has a positive crop edge for every menu screen that uses art', () => {
    for (const k of ['Home', 'Store', 'Forum', 'Settings', 'StudyPlan', 'StudyPlanPhone', 'StudyPlanSchedule']) {
      expect(SIDEBAR_EDGE[k]).toBeGreaterThan(100);
      expect(SIDEBAR_EDGE[k]).toBeLessThan(300);
    }
  });
});

describe('brand assets', () => {
  it('ships the logo, icon and Android adaptive icon', () => {
    const root = path.join(__dirname, '../..');
    for (const f of ['assets/brand/logo.png', 'assets/brand/icon.png', 'android/app/src/main/res/mipmap-anydpi-v26/ic_launcher.xml', 'android/app/src/main/res/mipmap-xxxhdpi/ic_launcher_foreground.png']) {
      expect(fs.existsSync(path.join(root, f))).toBe(true);
    }
  });
});

describe('shell tokens', () => {
  it('drawer and header read their colors from the shared theme', () => {
    const { SHELL } = require('../theme');
    expect(SHELL.headerHeight).toBe(52);
    const drawer = fs.readFileSync(path.join(__dirname, 'SideDrawer.tsx'), 'utf8');
    expect(drawer).toContain('SHELL.drawerBg');
    expect(drawer).not.toMatch(/'#061A2F'/);
  });
});
