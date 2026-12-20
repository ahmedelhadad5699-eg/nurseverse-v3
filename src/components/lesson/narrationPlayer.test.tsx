import React from 'react';
// @ts-expect-error — react-test-renderer has no bundled/installed type declarations.
import TestRenderer from 'react-test-renderer';
import type { TestNode, TestRendererHandle } from '../../test-utils/testTypes';
import { NarrationPlayer, resetNarrationIndexCache } from './NarrationPlayer';
import type { NarrationIndex } from './NarrationPlayer';

type Node = TestNode;
type Renderer = TestRendererHandle;

class MockAudio {
  static instances: MockAudio[] = [];
  src: string;
  currentTime = 0;
  duration = 0;
  paused = true;
  preload = '';
  play = jest.fn(() => {
    this.paused = false;
    return Promise.resolve();
  });
  pause = jest.fn(() => {
    this.paused = true;
  });
  private listeners = new Map<string, Set<() => void>>();

  constructor(src = '') {
    this.src = src;
    MockAudio.instances.push(this);
  }

  addEventListener(type: string, listener: () => void) {
    if (!this.listeners.has(type)) this.listeners.set(type, new Set());
    this.listeners.get(type)!.add(listener);
  }

  removeEventListener(type: string, listener: () => void) {
    this.listeners.get(type)?.delete(listener);
  }

  emit(type: string) {
    this.listeners.get(type)?.forEach((listener) => listener());
  }
}

const INDEX: NarrationIndex = {
  'NV-L01-001': {
    en: 'NV-L01-001-en.mp3',
    ar: 'NV-L01-001-ar.mp3',
    durationEn: 125,
    durationAr: 140,
  },
  'NV-L01-002': { en: 'audio/NV-L01-002-en.mp3', durationEn: 60 },
};

function mockFetchIndex(index: NarrationIndex = INDEX) {
  const fetchMock = jest.fn(async (_url: string) => ({
    ok: true,
    status: 200,
    json: async () => index,
  }));
  (globalThis as { fetch?: unknown }).fetch = fetchMock;
  return fetchMock;
}

async function renderPlayer(lessonId: string): Promise<Renderer> {
  let renderer: Renderer | undefined;
  await TestRenderer.act(async () => {
    renderer = TestRenderer.create(<NarrationPlayer lessonId={lessonId} />) as Renderer;
  });
  return renderer as Renderer;
}

function textOf(renderer: Renderer): string {
  const parts: string[] = [];
  const walk = (node: unknown) => {
    if (typeof node === 'string') parts.push(node);
    else if (Array.isArray(node)) node.forEach(walk);
    else if (node && typeof node === 'object') walk((node as Node).children);
  };
  renderer.root.findAll(() => true).forEach((node) => walk(node.children));
  return parts.join(' ');
}

function buttons(renderer: Renderer): Node[] {
  return renderer.root.findAll((n) => n.props?.accessibilityRole === 'button');
}

describe('NarrationPlayer', () => {
  const realAudio = (globalThis as { Audio?: unknown }).Audio;
  const realFetch = (globalThis as { fetch?: unknown }).fetch;

  beforeEach(() => {
    resetNarrationIndexCache();
    MockAudio.instances = [];
    (globalThis as { Audio?: unknown }).Audio = MockAudio;
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  afterAll(() => {
    (globalThis as { Audio?: unknown }).Audio = realAudio;
    (globalThis as { fetch?: unknown }).fetch = realFetch;
  });

  it('fetches the index lazily once and shows EN + AR buttons for available tracks', async () => {
    const fetchMock = mockFetchIndex();
    const first = await renderPlayer('NV-L01-001');
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(String(fetchMock.mock.calls[0][0])).toContain('audio/index.json');
    expect(first.root.findByProps({ testID: 'narration-play-en' }).props.accessibilityLabel).toBe(
      'Play English narration',
    );
    expect(first.root.findByProps({ testID: 'narration-play-ar' }).props.accessibilityLabel).toBe(
      'Play Arabic narration',
    );
    expect(textOf(first)).toContain('Listen in English');
    expect(textOf(first)).toContain('استمع بالعربية');
    await TestRenderer.act(async () => first.unmount());

    // Second lesson screen reuses the cached index — no second fetch.
    const second = await renderPlayer('NV-L01-002');
    expect(fetchMock).toHaveBeenCalledTimes(1);
    await TestRenderer.act(async () => second.unmount());
  });

  it('plays, reports progress with Nura teaching, pauses, and resets on ended', async () => {
    mockFetchIndex();
    const r = await renderPlayer('NV-L01-001');
    expect(r.root.findByProps({ testID: 'narration-nura' }).props.accessibilityLabel).toContain(
      'ready to read',
    );

    await TestRenderer.act(async () => {
      r.root.findByProps({ testID: 'narration-play-en' }).props.onPress();
    });
    expect(MockAudio.instances).toHaveLength(1);
    expect(MockAudio.instances[0].src).toContain('audio/NV-L01-001-en.mp3');
    expect(MockAudio.instances[0].play).toHaveBeenCalledTimes(1);
    expect(r.root.findByProps({ testID: 'narration-play-en' }).props.accessibilityLabel).toBe(
      'Pause English narration',
    );
    expect(r.root.findByProps({ testID: 'narration-nura' }).props.accessibilityLabel).toContain(
      'teaching',
    );

    const audio = MockAudio.instances[0];
    await TestRenderer.act(async () => {
      audio.duration = 125;
      audio.currentTime = 25;
      audio.emit('loadedmetadata');
      audio.emit('timeupdate');
    });
    const progress = r.root.findByProps({ testID: 'narration-progress' });
    expect(progress.props.accessibilityRole).toBe('progressbar');
    expect(progress.props.accessibilityValue).toEqual({ min: 0, max: 100, now: 20 });
    expect(textOf(r)).toContain('0:25 / 2:05');

    await TestRenderer.act(async () => {
      r.root.findByProps({ testID: 'narration-play-en' }).props.onPress();
    });
    expect(audio.pause).toHaveBeenCalled();
    expect(r.root.findByProps({ testID: 'narration-play-en' }).props.accessibilityLabel).toBe(
      'Play English narration',
    );

    await TestRenderer.act(async () => {
      r.root.findByProps({ testID: 'narration-play-en' }).props.onPress();
    });
    await TestRenderer.act(async () => {
      audio.currentTime = 125;
      audio.emit('ended');
    });
    expect(r.root.findByProps({ testID: 'narration-play-en' }).props.accessibilityLabel).toBe(
      'Play English narration',
    );
    await TestRenderer.act(async () => r.unmount());
  });

  it('switching language stops the first track and starts the second', async () => {
    mockFetchIndex();
    const r = await renderPlayer('NV-L01-001');
    await TestRenderer.act(async () => {
      r.root.findByProps({ testID: 'narration-play-en' }).props.onPress();
    });
    await TestRenderer.act(async () => {
      r.root.findByProps({ testID: 'narration-play-ar' }).props.onPress();
    });
    expect(MockAudio.instances).toHaveLength(2);
    expect(MockAudio.instances[0].pause).toHaveBeenCalled();
    expect(MockAudio.instances[1].src).toContain('audio/NV-L01-001-ar.mp3');
    expect(MockAudio.instances[1].play).toHaveBeenCalledTimes(1);
    expect(r.root.findByProps({ testID: 'narration-play-ar' }).props.accessibilityLabel).toBe(
      'Pause Arabic narration',
    );
    await TestRenderer.act(async () => r.unmount());
    // Unmount never leaves narration playing behind.
    expect(MockAudio.instances[1].pause).toHaveBeenCalled();
  });

  it('.b64 track: duplicate tap does not refetch, and a download finishing after unmount never plays', async () => {
    const b64 = Buffer.from('fake-mp3').toString('base64');
    let resolveAudio: ((v: unknown) => void) | undefined;
    const fetchMock = jest.fn(async (url: string) => {
      if (String(url).includes('audio/index.json')) {
        return {
          ok: true,
          status: 200,
          json: async () => ({ 'NV-L01-001': { en: 'NV-L01-001-en.mp3.b64', durationEn: 10 } }),
        };
      }
      return new Promise((res) => {
        resolveAudio = res;
      });
    });
    (globalThis as { fetch?: unknown }).fetch = fetchMock;
    const createObjectURL = jest.fn(() => 'blob:mock');
    const revokeObjectURL = jest.fn();
    (globalThis as { URL: { createObjectURL: unknown } }).URL.createObjectURL = createObjectURL;
    (globalThis as { URL: { revokeObjectURL: unknown } }).URL.revokeObjectURL = revokeObjectURL;

    const r = await renderPlayer('NV-L01-001');
    await TestRenderer.act(async () => {
      r.root.findByProps({ testID: 'narration-play-en' }).props.onPress();
    });
    expect(r.root.findByProps({ testID: 'narration-play-en' }).props.accessibilityLabel).toBe(
      'Loading English narration',
    );
    await TestRenderer.act(async () => {
      r.root.findByProps({ testID: 'narration-play-en' }).props.onPress();
    });
    const audioFetches = fetchMock.mock.calls.filter((c) => String(c[0]).includes('.b64'));
    expect(audioFetches).toHaveLength(1);

    await TestRenderer.act(async () => r.unmount());
    await TestRenderer.act(async () => {
      resolveAudio?.({ ok: true, status: 200, text: async () => b64 });
      await Promise.resolve();
      await Promise.resolve();
    });
    expect(MockAudio.instances).toHaveLength(0);
    expect(createObjectURL).not.toHaveBeenCalled();
  });

  it('shows only the available track plus an honest note for the missing one', async () => {
    mockFetchIndex();
    const r = await renderPlayer('NV-L01-002');
    expect(r.root.findByProps({ testID: 'narration-play-en' })).toBeTruthy();
    expect(r.root.findAll((n) => n.props?.testID === 'narration-play-ar')).toHaveLength(0);
    expect(textOf(r)).toContain('Arabic audio coming soon');
    expect(textOf(r)).toContain('الصوت بالعربية قريباً');
    await TestRenderer.act(async () => r.unmount());
  });

  it('lesson with no audio yet gets the coming-soon note and no buttons', async () => {
    mockFetchIndex();
    const r = await renderPlayer('NV-L09-099');
    expect(buttons(r)).toHaveLength(0);
    expect(textOf(r)).toContain('Audio coming soon');
    expect(textOf(r)).toContain('الصوت قريباً');
    await TestRenderer.act(async () => r.unmount());
  });

  it('missing index (404, nothing published yet) also reads as coming soon', async () => {
    (globalThis as { fetch?: unknown }).fetch = jest.fn(async () => ({
      ok: false,
      status: 404,
      json: async () => ({}),
    }));
    const r = await renderPlayer('NV-L01-001');
    expect(buttons(r)).toHaveLength(0);
    expect(textOf(r)).toContain('Audio coming soon');
    await TestRenderer.act(async () => r.unmount());
  });

  it('empty index is not cached: audio appears on a later lesson once verified tracks return', async () => {
    // Narration can be legitimately withdrawn (index {}) and later
    // restored from verified tracks; caching {} pinned "coming soon"
    // for the whole session (v101).
    let published = false;
    const fetchMock = jest.fn(async () => ({
      ok: true,
      status: 200,
      json: async () => (published ? INDEX : {}),
    }));
    (globalThis as { fetch?: unknown }).fetch = fetchMock;
    const first = await renderPlayer('NV-L01-001');
    expect(buttons(first)).toHaveLength(0);
    expect(textOf(first)).toContain('Audio coming soon');
    await TestRenderer.act(async () => first.unmount());

    published = true;
    const second = await renderPlayer('NV-L01-001');
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(second.root.findByProps({ testID: 'narration-play-en' })).toBeTruthy();
    await TestRenderer.act(async () => second.unmount());

    // The non-empty index is cached again — no third fetch.
    const third = await renderPlayer('NV-L01-002');
    expect(fetchMock).toHaveBeenCalledTimes(2);
    await TestRenderer.act(async () => third.unmount());
  });

  it('without web Audio (native) shows the web-app note instead of dead buttons', async () => {
    mockFetchIndex();
    (globalThis as { Audio?: unknown }).Audio = undefined;
    const r = await renderPlayer('NV-L01-001');
    expect(buttons(r)).toHaveLength(0);
    expect(textOf(r)).toContain('available in the NurseVerse web app');
    await TestRenderer.act(async () => r.unmount());
  });
});
