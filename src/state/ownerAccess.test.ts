import { fetchOwnerIdentity, ownerActionsFor, ownerRoleOf } from './ownerAccess';
import type { StudentSession } from '../student/remote';

const CONFIG = { url: 'https://project.test', key: 'client-key' };
const session: StudentSession = { accessToken: 'tok', userId: 'u-1', email: 'owner@example.com' };
const reply = (status: number, body: unknown) =>
  ({ ok: status >= 200 && status < 300, status, json: async () => body }) as unknown as Response;

describe('ownerRoleOf', () => {
  it('accepts only owner and publisher rows', () => {
    expect(ownerRoleOf({ role: 'owner' })).toBe('owner');
    expect(ownerRoleOf({ role: 'publisher' })).toBe('publisher');
    expect(ownerRoleOf({ role: 'author' })).toBeNull();
    expect(ownerRoleOf({ role: 'clinical_reviewer' })).toBeNull();
    expect(ownerRoleOf(null)).toBeNull();
    expect(ownerRoleOf(undefined)).toBeNull();
  });
});

describe('fetchOwnerIdentity', () => {
  it('returns the identity for an owner row, read with the session token', async () => {
    const fetchImpl = jest.fn(async () =>
      reply(200, [{ role: 'owner', display_name: 'Ahmed', credentials: null, organisation: null }]),
    );
    const identity = await fetchOwnerIdentity(session, fetchImpl as unknown as typeof fetch, CONFIG);
    expect(identity?.role).toBe('owner');
    expect(identity?.displayName).toBe('Ahmed');
    const [url, init] = fetchImpl.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toContain('reviewer_roles');
    expect(url).toContain('user_id=eq.u-1');
    expect((init.headers as Record<string, string>).Authorization).toBe('Bearer tok');
  });

  it('refuses learners, missing rows, failures and no session identically', async () => {
    const learner = jest.fn(async () => reply(200, []));
    expect(await fetchOwnerIdentity(session, learner as unknown as typeof fetch, CONFIG)).toBeNull();
    const author = jest.fn(async () => reply(200, [{ role: 'author', display_name: 'A' }]));
    expect(await fetchOwnerIdentity(session, author as unknown as typeof fetch, CONFIG)).toBeNull();
    const down = jest.fn(async () => reply(500, null));
    expect(await fetchOwnerIdentity(session, down as unknown as typeof fetch, CONFIG)).toBeNull();
    expect(await fetchOwnerIdentity(null, learner as unknown as typeof fetch, CONFIG)).toBeNull();
  });
});

describe('ownerActionsFor', () => {
  it('owner publishes/rejects from approved, retires/rejects from published', () => {
    expect(ownerActionsFor('approved', 'owner')).toEqual(['publish', 'reject']);
    expect(ownerActionsFor('published', 'owner')).toEqual(['retire', 'reject']);
  });

  it('publisher cannot reject, and earlier stages are not owner actions', () => {
    expect(ownerActionsFor('approved', 'publisher')).toEqual(['publish']);
    expect(ownerActionsFor('published', 'publisher')).toEqual(['retire']);
    for (const stage of ['draft', 'clinical_review', 'safety_review', 'retired']) {
      expect(ownerActionsFor(stage, 'owner')).toEqual([]);
    }
  });
});
