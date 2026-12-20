import { authSessionStorage, isAuthStorageKey, purgeAuthStorage } from './sessionStorage';

function fakeStore() {
  const map = new Map<string, string>();
  return {
    map,
    getItem: (k: string) => (map.has(k) ? (map.get(k) as string) : null),
    setItem: (k: string, v: string) => void map.set(k, v),
    removeItem: (k: string) => void map.delete(k),
  };
}

const STUDENT_KEY = '@nurseverse/student-session/v1';
const SB_KEY = 'sb-abc123-auth-token';

describe('isAuthStorageKey', () => {
  it('matches token keys and nothing else', () => {
    expect(isAuthStorageKey(STUDENT_KEY)).toBe(true);
    expect(isAuthStorageKey(SB_KEY)).toBe(true);
    expect(isAuthStorageKey('sb-abc123-auth-token-code-verifier')).toBe(true);
    expect(isAuthStorageKey('@nurseverse/profile/v1')).toBe(false);
    expect(isAuthStorageKey('sb-abc123-other')).toBe(false);
  });
});

describe('web persistent auth storage', () => {
  const g = globalThis as unknown as { window?: unknown };
  let previous: unknown;
  let session: ReturnType<typeof fakeStore>;
  let local: ReturnType<typeof fakeStore>;

  beforeEach(() => {
    previous = g.window;
    session = fakeStore();
    local = fakeStore();
    g.window = { sessionStorage: session, localStorage: local };
  });
  afterEach(() => {
    g.window = previous;
  });

  it('writes tokens to persistent localStorage so login survives tab close', async () => {
    await authSessionStorage.setItem(SB_KEY, 'token-json');
    expect(local.map.get(SB_KEY)).toBe('token-json');
    expect(session.map.has(SB_KEY)).toBe(false);
    await expect(authSessionStorage.getItem(SB_KEY)).resolves.toBe('token-json');
  });

  it('migrates a tab-scoped sessionStorage token once, then deletes the copy', async () => {
    session.map.set(STUDENT_KEY, 'legacy');
    await expect(authSessionStorage.getItem(STUDENT_KEY)).resolves.toBe('legacy');
    expect(local.map.get(STUDENT_KEY)).toBe('legacy');
    expect(session.map.has(STUDENT_KEY)).toBe(false);
  });

  it('purge erases both stores', async () => {
    session.map.set(SB_KEY, 'a');
    local.map.set(SB_KEY, 'a');
    session.map.set(STUDENT_KEY, 'b');
    await purgeAuthStorage([SB_KEY, STUDENT_KEY]);
    expect(session.map.size).toBe(0);
    expect(local.map.size).toBe(0);
  });
});
