/**
 * Phase 22 bundle split: the web registry's lazy loader must resolve a
 * screen (spinner first, real screen after the chunk loads) and offer a
 * working retry when the chunk fetch fails — never hang or crash the
 * shell. Jest cannot run Metro chunk imports (dynamic import() needs
 * --experimental-vm-modules here), so the loader is exercised with stub
 * chunk loaders; the real chunk split is verified by the web export
 * (51 bundles, entry 4.88 MB — see Phase 22 review).
 */
import mockAsyncStorage from '@react-native-async-storage/async-storage/jest/async-storage-mock';

jest.mock('@react-native-async-storage/async-storage', () => mockAsyncStorage);

import React from 'react';
import { ActivityIndicator, Pressable, Text, View } from 'react-native';
// @ts-expect-error — react-test-renderer has no bundled/installed type declarations.
import TestRenderer from 'react-test-renderer';
import { lazyScreen, reloadOnceForStaleChunk } from './screens.web';

function StubScreen() {
  return <Text>Stub screen loaded</Text>;
}

type Root = {
  findAllByType: (t: unknown) => Array<{ props: { children?: unknown; onPress?: () => void } }>;
};

function allText(root: Root): string[] {
  return root
    .findAllByType(Text)
    .map((n) => n.props.children)
    .filter((c): c is string => typeof c === 'string');
}

const flush = () =>
  TestRenderer.act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 20));
  });

describe('web screen registry lazy loader', () => {
  it('shows a spinner, then renders the loaded screen', async () => {
    const Lazy = lazyScreen(
      () => new Promise((resolve) => setTimeout(() => resolve({ default: StubScreen }), 5)),
      'StubScreen',
    );
    let renderer: { root: Root; unmount: () => void } | null = null;
    await TestRenderer.act(async () => {
      renderer = TestRenderer.create(<Lazy />);
    });
    expect(renderer!.root.findAllByType(ActivityIndicator).length).toBe(1);
    await flush();
    expect(allText(renderer!.root)).toContain('Stub screen loaded');
    expect(renderer!.root.findAllByType(ActivityIndicator).length).toBe(0);
    renderer!.unmount();
  });

  it('renders instantly on revisit without re-running the import (Phase 37 cache)', async () => {
    let loads = 0;
    const Lazy = lazyScreen(() => {
      loads += 1;
      return Promise.resolve({ default: StubScreen });
    }, 'StubScreen');
    let first: { root: Root; unmount: () => void } | null = null;
    await TestRenderer.act(async () => {
      first = TestRenderer.create(<Lazy />);
    });
    await flush();
    expect(allText(first!.root)).toContain('Stub screen loaded');
    first!.unmount();
    // Stack screens unmount on pop; the revisit must not flash the
    // spinner or re-import a chunk Metro already has.
    let second: { root: Root; unmount: () => void } | null = null;
    await TestRenderer.act(async () => {
      second = TestRenderer.create(<Lazy />);
    });
    expect(second!.root.findAllByType(ActivityIndicator).length).toBe(0);
    expect(allText(second!.root)).toContain('Stub screen loaded');
    expect(loads).toBe(1);
    second!.unmount();
  });

  it('shows an honest retry on chunk failure and recovers on retry', async () => {
    let attempts = 0;
    const Lazy = lazyScreen(() => {
      attempts += 1;
      // Phase 27 auto-retries twice with backoff; fail all three
      // automatic tries so the honest Retry appears, then recover.
      return attempts <= 6
        ? Promise.reject(new Error('chunk fetch failed'))
        : Promise.resolve({ default: StubScreen });
    }, 'StubScreen');
    let renderer: { root: Root; unmount: () => void } | null = null;
    await TestRenderer.act(async () => {
      renderer = TestRenderer.create(<Lazy />);
    });
    for (
      let i = 0;
      i < 160 &&
      !allText(renderer!.root)
        .join(' ')
        .match(/could not load/);
      i += 1
    ) {
      await flush();
      await TestRenderer.act(async () => {
        await new Promise((r) => setTimeout(r, 100));
      });
    }
    expect(attempts).toBe(6);
    expect(allText(renderer!.root).join(' ')).toMatch(/could not load/);
    const retry = renderer!.root.findAllByType(Pressable)[0];
    await TestRenderer.act(async () => {
      retry.props.onPress?.();
    });
    await flush();
    expect(attempts).toBe(7);
    expect(allText(renderer!.root)).toContain('Stub screen loaded');
    renderer!.unmount();
  }, 15000);

  it('times out a hung chunk fetch and recovers on the next attempt (Phase 67)', async () => {
    let attempts = 0;
    const Lazy = lazyScreen(
      () => {
        attempts += 1;
        // First attempt hangs forever (bad 4G: neither resolve nor
        // reject); without the per-attempt timeout the spinner would
        // never clear and no retry would ever run.
        return attempts === 1
          ? new Promise<{ default: typeof StubScreen }>(() => undefined)
          : Promise.resolve({ default: StubScreen });
      },
      'StubScreen',
      50,
    );
    let renderer: { root: Root; unmount: () => void } | null = null;
    await TestRenderer.act(async () => {
      renderer = TestRenderer.create(<Lazy />);
    });
    expect(renderer!.root.findAllByType(ActivityIndicator).length).toBe(1);
    for (let i = 0; i < 40 && !allText(renderer!.root).includes('Stub screen loaded'); i += 1) {
      await flush();
      await TestRenderer.act(async () => {
        await new Promise((r) => setTimeout(r, 50));
      });
    }
    expect(attempts).toBeGreaterThanOrEqual(2);
    expect(allText(renderer!.root)).toContain('Stub screen loaded');
    renderer!.unmount();
  }, 15000);

  it('contains a render crash inside the lazy screen; shell survives, retry recovers', async () => {
    let shouldThrow = true;
    function BoomScreen() {
      if (shouldThrow) throw new Error('screen render exploded');
      return <Text>Boom screen recovered</Text>;
    }
    const Lazy = lazyScreen(() => Promise.resolve({ default: BoomScreen }), 'BoomScreen');
    const consoleError = jest.spyOn(console, 'error').mockImplementation(() => undefined);
    try {
      let renderer: { root: Root; unmount: () => void } | null = null;
      await TestRenderer.act(async () => {
        renderer = TestRenderer.create(
          <View>
            <Text>Shell chrome</Text>
            <Lazy />
          </View>,
        );
      });
      await flush();
      const texts = allText(renderer!.root).join(' ');
      // Contained: fallback inside the screen, shell sibling untouched,
      // no raw error detail shown to the learner.
      expect(texts).toContain('Shell chrome');
      expect(texts).toContain('Something went wrong on this screen');
      expect(texts).not.toContain('screen render exploded');
      shouldThrow = false;
      const retry = renderer!.root.findAllByType(Pressable)[0];
      await TestRenderer.act(async () => {
        retry.props.onPress?.();
      });
      expect(allText(renderer!.root)).toContain('Boom screen recovered');
      renderer!.unmount();
    } finally {
      consoleError.mockRestore();
    }
  });

  it('stale-chunk rescue reloads once per session, never offline, never loops', () => {
    const g = globalThis as Record<string, unknown>;
    const store = new Map<string, string>();
    let reloads = 0;
    g.window = {
      location: {
        reload: () => {
          reloads += 1;
        },
      },
    };
    g.sessionStorage = {
      getItem: (k: string) => store.get(k) ?? null,
      setItem: (k: string, v: string) => {
        store.set(k, v);
      },
    };
    g.navigator = { onLine: true };
    try {
      expect(reloadOnceForStaleChunk()).toBe(true);
      expect(reloads).toBe(1);
      expect(reloadOnceForStaleChunk()).toBe(false); // guard: no loop
      expect(reloads).toBe(1);
      store.clear();
      g.navigator = { onLine: false };
      expect(reloadOnceForStaleChunk()).toBe(false); // offline: Retry, not reload
      expect(reloads).toBe(1);
    } finally {
      delete g.window;
      delete g.sessionStorage;
      delete g.navigator;
    }
    expect(reloadOnceForStaleChunk()).toBe(false); // no web globals (native/jest)
  });
});
