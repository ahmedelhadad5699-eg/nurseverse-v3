/**
 * Instructor screen — the two interface defects that were fixed by hand, now
 * covered by tests.
 *
 *   1. An invited account signs in with a one-time temporary password. The
 *      screen must stop on "Set your own password" and show nothing else: no
 *      cohort panel, no assign controls, no student list.
 *   2. A student inside somebody else's cohort must not see the instructor
 *      controls (Create / Assign / Add / Invite / Remove). They see their own
 *      row only.
 *
 * The server modules are mocked: this is a test of the screen's own decisions,
 * which is where both defects lived. The database side is proved separately by
 * the RLS audit in docs/instructor-mode.md.
 */
import mockAsyncStorage from '@react-native-async-storage/async-storage/jest/async-storage-mock';

jest.mock('@react-native-async-storage/async-storage', () => mockAsyncStorage);

import React from 'react';
import { Pressable, Text, TextInput } from 'react-native';
// @ts-expect-error — react-test-renderer has no bundled/installed type declarations.
import TestRenderer from 'react-test-renderer';
import InstructorScreen from './InstructorScreen';
import * as remote from '../instructor/remote';
import * as studentRemote from '../student/remote';

jest.mock('../content/repository', () => ({
  loadAllContent: jest.fn(async () => ({ lessons: [], quizzes: [] })),
}));

jest.mock('../instructor/remote', () => ({
  signInAccount: jest.fn(),
  fetchCohorts: jest.fn(),
  fetchMembers: jest.fn(),
  fetchAssignments: jest.fn(),
  fetchCompetencyRecords: jest.fn(),
  fetchStudentProfiles: jest.fn(),
  createCohort: jest.fn(),
  createAssignment: jest.fn(),
  addMemberByEmail: jest.fn(),
  inviteStudent: jest.fn(),
  removeMember: jest.fn(),
}));

jest.mock('../student/remote', () => ({
  fetchMyProfile: jest.fn(),
  changeMyPassword: jest.fn(),
}));

const mocked = remote as unknown as {
  signInAccount: jest.Mock;
  fetchCohorts: jest.Mock;
  fetchMembers: jest.Mock;
  fetchAssignments: jest.Mock;
  fetchCompetencyRecords: jest.Mock;
  fetchStudentProfiles: jest.Mock;
  createCohort: jest.Mock;
};
const studentMocked = studentRemote as unknown as {
  fetchMyProfile: jest.Mock;
  changeMyPassword: jest.Mock;
};

const stubNav = { goBack: () => {}, navigate: () => {} } as never;

type Node = { props: Record<string, unknown>; findAllByType: (t: unknown) => Node[] };

function textsOf(children: unknown): string[] {
  const out: string[] = [];
  const walk = (node: unknown): void => {
    if (typeof node === 'string' || typeof node === 'number') out.push(String(node));
    else if (Array.isArray(node)) node.forEach(walk);
    else if (node && typeof node === 'object') {
      const props = (node as { props?: { children?: unknown } }).props;
      if (props && 'children' in props) walk(props.children);
    }
  };
  walk(children);
  return out;
}

function screenText(root: Node): string[] {
  const out: string[] = [];
  for (const node of root.findAllByType(Text)) walk(node.props.children, out);
  return out;

  function walk(children: unknown, acc: string[]): void {
    if (typeof children === 'string' || typeof children === 'number') acc.push(String(children));
    else if (Array.isArray(children)) children.forEach((child) => walk(child, acc));
  }
}

function all(root: Node): string {
  return screenText(root).join(' | ');
}

/** Press the button whose own label contains `label`. */
async function press(root: Node, label: string): Promise<void> {
  const buttons = root.findAllByType(Pressable as unknown);
  const target = buttons.find((node) =>
    textsOf(node.props.children).some((text) => text.includes(label)),
  );
  if (!target) throw new Error(`No button labelled ${label}. Screen says: ${all(root)}`);
  await TestRenderer.act(async () => {
    (target.props.onPress as () => void)();
    await new Promise((resolve) => setTimeout(resolve, 0));
  });
}

/** Fill the nth text input on the sign-in card. */
async function type(root: Node, index: number, value: string): Promise<void> {
  const inputs = root.findAllByType(TextInput as unknown);
  const input = inputs[index];
  if (!input) throw new Error(`No input at index ${index}`);
  await TestRenderer.act(async () => {
    (input.props.onChangeText as (v: string) => void)(value);
  });
}

async function render(): Promise<Node> {
  let renderer: { root: Node; unmount: () => void } | null = null;
  await TestRenderer.act(async () => {
    renderer = TestRenderer.create(<InstructorScreen navigation={stubNav} />);
    await new Promise((resolve) => setTimeout(resolve, 0));
  });
  return (renderer as unknown as { root: Node }).root;
}

const COHORT = {
  id: 'cohort-a',
  name: 'Cohort A',
  instructor_id: 'instructor-1',
  created_at: '2026-12-05T00:00:00Z',
};

beforeEach(() => {
  jest.clearAllMocks();
  mocked.fetchCohorts.mockResolvedValue([COHORT]);
  mocked.fetchMembers.mockResolvedValue([]);
  mocked.fetchAssignments.mockResolvedValue([]);
  mocked.fetchCompetencyRecords.mockResolvedValue([]);
  mocked.fetchStudentProfiles.mockResolvedValue([]);
});

describe('instructor screen — forced password change', () => {
  it('stops an invited account on "Set your own password" and shows no instructor panel', async () => {
    mocked.signInAccount.mockResolvedValue({
      ok: true,
      session: { accessToken: 'token-invited', userId: 'student-1' },
      email: 'invited.student@example.com',
    });
    studentMocked.fetchMyProfile.mockResolvedValue({
      mustChangePassword: true,
      displayName: 'Invited Student',
    });

    const root = await render();
    await type(root, 0, 'invited.student@example.com');
    await type(root, 1, 'Temp-Password-1');
    await press(root, 'Sign in');

    const text = all(root);
    expect(text).toContain('Set your own password');
    expect(text).toContain('temporary password');
    // The panel behind the gate must not be reachable before the change.
    expect(text).not.toContain('Cohorts —');
    expect(text).not.toContain('Assign —');
    expect(text).not.toContain('Create');
    expect(text).not.toContain('Students');
  });

  it('clears the gate once the account sets its own password', async () => {
    mocked.signInAccount.mockResolvedValue({
      ok: true,
      session: { accessToken: 'token-invited', userId: 'student-1' },
      email: 'invited.student@example.com',
    });
    studentMocked.fetchMyProfile.mockResolvedValue({
      mustChangePassword: true,
      displayName: 'Invited Student',
    });
    studentMocked.changeMyPassword.mockResolvedValue({ ok: true });

    const root = await render();
    await type(root, 0, 'invited.student@example.com');
    await type(root, 1, 'Temp-Password-1');
    await press(root, 'Sign in');

    await type(root, 0, 'my-own-password');
    await type(root, 1, 'my-own-password');
    await press(root, 'Change password');

    expect(studentMocked.changeMyPassword).toHaveBeenCalledTimes(1);
    expect(studentMocked.changeMyPassword.mock.calls[0][1]).toBe('my-own-password');
    const text = all(root);
    expect(text).toContain('Password changed');
    expect(text).toContain('Cohorts — 1');
    expect(text).not.toContain('Set your own password');
  });

  it('keeps the gate closed when the two passwords do not match', async () => {
    mocked.signInAccount.mockResolvedValue({
      ok: true,
      session: { accessToken: 'token-invited', userId: 'student-1' },
      email: 'invited.student@example.com',
    });
    studentMocked.fetchMyProfile.mockResolvedValue({ mustChangePassword: true, displayName: null });

    const root = await render();
    await type(root, 0, 'invited.student@example.com');
    await type(root, 1, 'Temp-Password-1');
    await press(root, 'Sign in');

    await type(root, 0, 'my-own-password');
    await type(root, 1, 'something-else');
    await press(root, 'Change password');

    expect(studentMocked.changeMyPassword).not.toHaveBeenCalled();
    expect(all(root)).toContain('do not match');
  });
});

describe('instructor screen — a student sees no instructor controls', () => {
  beforeEach(() => {
    mocked.signInAccount.mockResolvedValue({
      ok: true,
      session: { accessToken: 'token-student', userId: 'student-9' },
      email: 'student.9@example.com',
    });
    studentMocked.fetchMyProfile.mockResolvedValue({
      mustChangePassword: false,
      displayName: 'Student Nine',
    });
    // The cohort belongs to somebody else: this account is a member, not the owner.
    mocked.fetchCohorts.mockResolvedValue([{ ...COHORT, instructor_id: 'instructor-other' }]);
    mocked.fetchMembers.mockResolvedValue([
      { cohort_id: COHORT.id, student_id: 'student-9', joined_at: '2026-12-05T00:00:00Z' },
      { cohort_id: COHORT.id, student_id: 'student-10', joined_at: '2026-12-05T00:00:00Z' },
    ]);
    mocked.fetchCompetencyRecords.mockResolvedValue([
      {
        student_id: 'student-9',
        competency_id: 'infection_control',
        score: 78,
        evidence_count: 3,
        updated_at: '2026-12-05T10:00:00Z',
        source: 'quiz',
        source_id: 'quiz-set-1',
        last_evidence_at: '2026-12-05T09:00:00Z',
      },
    ]);
  });

  it("hides Create, Assign, Add, Invite and Remove and shows only the student's own row", async () => {
    const root = await render();
    await type(root, 0, 'student.9@example.com');
    await type(root, 1, 'student-password');
    await press(root, 'Sign in');

    const text = all(root);
    expect(text).toContain('Your record');
    // Instructor-only controls are absent from the rendered screen, not merely
    // refused by the server.
    expect(text).not.toContain('Create');
    expect(text).not.toContain('Assign —');
    expect(text).not.toContain('Invite');
    expect(text).not.toContain('Remove');
    expect(text).not.toContain('New student email');
    // Own row present, the other student's row absent.
    expect(text).toContain('student.9@example.com');
    expect(text).not.toContain('student-10');
  });

  it('shows the instructor controls to the account that owns the cohort', async () => {
    mocked.signInAccount.mockResolvedValue({
      ok: true,
      session: { accessToken: 'token-instructor', userId: 'instructor-1' },
      email: 'instructor@example.com',
    });
    studentMocked.fetchMyProfile.mockResolvedValue({
      mustChangePassword: false,
      displayName: 'Instructor',
    });
    // This account owns the cohort.
    mocked.fetchCohorts.mockResolvedValue([COHORT]);
    mocked.fetchMembers.mockResolvedValue([
      { cohort_id: COHORT.id, student_id: 'student-9', joined_at: '2026-12-05T00:00:00Z' },
    ]);

    const root = await render();
    await type(root, 0, 'instructor@example.com');
    await type(root, 1, 'instructor-password');
    await press(root, 'Sign in');

    const text = all(root);
    expect(text).toContain('Cohorts — 1');
    expect(text).toContain('Create');
    expect(text).toContain('Assign —');
    expect(text).toContain('Invite');
    expect(text).toContain('Students');
  });
});
