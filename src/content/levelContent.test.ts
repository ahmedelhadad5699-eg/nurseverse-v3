// Level content loader: one download per level, and a level already on the
// device still opens with no network.
import AsyncStorage from '@react-native-async-storage/async-storage';
import { loadLevel, resetContentCache } from './levelContent';

const level3 = {
  level: 3,
  lessons: [{ id: 'NV-L03-001', title: 'Shock', level: 3 }],
  quizzes: [{ id: 'q3', title: 'Quiz 3', level: 3 }],
};

describe('levelContent', () => {
  beforeEach(async () => {
    resetContentCache();
    await AsyncStorage.clear();
    (global as unknown as { fetch: unknown }).fetch = jest.fn(async () => ({
      ok: true,
      status: 200,
      json: async () => level3,
    }));
  });

  it('fetches a level once and serves it from memory afterwards', async () => {
    const first = await loadLevel(3);
    const second = await loadLevel(3);
    expect(first.level).toBe(3);
    expect(second.lessons).toHaveLength(1);
    expect((global as unknown as { fetch: jest.Mock }).fetch.mock.calls).toHaveLength(1);
  });

  it('writes the level to device storage so it opens offline', async () => {
    await loadLevel(3);
    const stored = await AsyncStorage.getItem('nv.content.v1.level-03');
    expect(stored).not.toBeNull();
    expect(JSON.parse(stored as string).level).toBe(3);
  });

  it('opens a stored level with no network at all', async () => {
    await AsyncStorage.setItem('nv.content.v1.level-03', JSON.stringify(level3));
    resetContentCache();
    (global as unknown as { fetch: unknown }).fetch = jest.fn(async () => {
      throw new Error('offline');
    });

    const content = await loadLevel(3);
    expect(content.quizzes[0].id).toBe('q3');
  });

  it('rejects a corrupt stored copy and goes to the network', async () => {
    await AsyncStorage.setItem('nv.content.v1.level-03', '{not json');
    resetContentCache();
    const content = await loadLevel(3);
    expect(content.level).toBe(3);
    expect((global as unknown as { fetch: jest.Mock }).fetch).toHaveBeenCalled();
  });
});
