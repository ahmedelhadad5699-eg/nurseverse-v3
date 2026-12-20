/**
 * Phase 22 render tests: completion certificates + share/invite cards.
 * Real catalog denominators, empty vs earned progress, honest labels.
 */
import React from 'react';
import { Pressable, Text } from 'react-native';
// @ts-expect-error — react-test-renderer has no bundled type declarations.
import TestRenderer from 'react-test-renderer';
import CompletionCertificates from './CompletionCertificates';
import ShareInviteCard from '../components/ShareInviteCard';
import { LESSON_INDEX } from '../data/catalog-index';

function texts(root: {
  findAllByType: (t: unknown) => Array<{ props: { children?: unknown } }>;
}): string {
  const out: string[] = [];
  const walk = (node: unknown): void => {
    if (typeof node === 'string' || typeof node === 'number') out.push(String(node));
    else if (Array.isArray(node)) node.forEach(walk);
    else if (node && typeof node === 'object') {
      const props = (node as { props?: { children?: unknown } }).props;
      if (props && 'children' in props) walk(props.children);
    }
  };
  for (const node of root.findAllByType(Text)) walk(node.props.children);
  return out.join(' ');
}

function pressableLabels(root: {
  findAllByType: (t: unknown) => Array<{ props: Record<string, unknown> }>;
}): string[] {
  return root
    .findAllByType(Pressable)
    .map((p) => p.props.accessibilityLabel)
    .filter((l): l is string => typeof l === 'string');
}

function render(element: React.ReactElement) {
  let renderer: { root: Parameters<typeof texts>[0] } | null = null;
  TestRenderer.act(() => {
    renderer = TestRenderer.create(element);
  });
  return renderer!;
}

describe('CompletionCertificates', () => {
  it('shows exact real progress and no certificate when nothing is earned', () => {
    const r = render(
      <CompletionCertificates learnerName="Test Learner" completedLessonIds={new Set()} />,
    );
    const joined = texts(r.root);
    expect(joined).toContain('Certificates of completion');
    expect(joined).toContain('شهادات الإتمام');
    expect(joined).toMatch(/0\s*\/\s*718/);
    expect(joined).toContain('No completion certificate earned yet');
    expect(joined).toMatch(/non-accredited/i);
    expect(joined).toMatch(/غير معتمدة/);
    expect(joined).not.toContain('CERTIFICATE OF COMPLETION');
  });

  it('renders an earned level certificate with share/copy actions from real progress', () => {
    const level1 = LESSON_INDEX.filter((l) => l.level === 1).map((l) => l.id);
    const r = render(
      <CompletionCertificates learnerName="Test Learner" completedLessonIds={new Set(level1)} />,
    );
    const joined = texts(r.root);
    expect(joined).toContain('CERTIFICATE OF COMPLETION');
    expect(joined).toContain('Test Learner');
    expect(joined).toMatch(/30\s*\/\s*30/);
    expect(joined).toContain('no public verification page');
    const labels = pressableLabels(r.root);
    expect(labels.some((l) => l.startsWith('Share Level 1'))).toBe(true);
    expect(labels).toContain('Copy NurseVerse link');
  });
});

describe('ShareInviteCard', () => {
  it('shows the real invite link with working share and copy buttons', () => {
    const r = render(<ShareInviteCard />);
    const joined = texts(r.root);
    expect(joined).toContain('Invite a colleague');
    expect(joined).toContain('ادعُ زميلاً أو زميلة');
    expect(joined).toContain('https://ahmedelhadad5699-eg.github.io/nurseverse-v3/');
    expect(joined).toMatch(/no referral reward or tracking/);
    const labels = pressableLabels(r.root);
    expect(labels).toEqual(expect.arrayContaining(['Share invite', 'Copy invite link']));
  });
});
