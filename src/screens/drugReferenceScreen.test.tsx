/**
 * Drug Reference screen — render + live-search flow with a mocked
 * global fetch (fixture payloads, no network). Asserts the honest
 * idle state, source attribution, disclaimer, and that a search
 * renders RxNorm results and an openFDA label summary.
 */

import React from 'react';
import { Text } from 'react-native';
// @ts-expect-error — react-test-renderer has no bundled/installed type declarations.
import TestRenderer from 'react-test-renderer';
import DrugReferenceScreen from './DrugReferenceScreen';

const stubNav = { goBack: () => {}, navigate: () => {} } as never;

function allText(root: {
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
  for (const textNode of root.findAllByType(Text)) walk(textNode.props.children);
  return out.join(' ').replace(/\s+/g, ' ');
}

const RXNORM_FIXTURE = {
  drugGroup: {
    name: 'metformin',
    conceptGroup: [
      {
        tty: 'IN',
        conceptProperties: [
          {
            rxcui: '6809',
            name: 'metformin',
            synonym: '',
            tty: 'IN',
            language: 'ENG',
            suppress: 'N',
          },
        ],
      },
    ],
  },
};

const OPENFDA_FIXTURE = {
  results: [
    {
      effective_time: '20240115',
      indications_and_usage: [
        'Indicated to improve glycemic control in adults with type 2 diabetes mellitus.',
      ],
      boxed_warning: ['WARNING: LACTIC ACIDOSIS.'],
      openfda: {
        generic_name: ['METFORMIN HYDROCHLORIDE'],
        brand_name: ['Glucophage'],
        route: ['ORAL'],
        pharm_class_epc: ['Biguanide'],
      },
    },
  ],
};

describe('DrugReferenceScreen', () => {
  const originalFetch = global.fetch;

  afterEach(() => {
    global.fetch = originalFetch;
    jest.restoreAllMocks();
  });

  test('idle state is honest: live sources, Arabic, disclaimer, no fake results', () => {
    let renderer: { root: Parameters<typeof allText>[0]; unmount: () => void } | null = null;
    TestRenderer.act(() => {
      renderer = TestRenderer.create(<DrugReferenceScreen navigation={stubNav} />);
    });
    const text = allText(renderer!.root);
    expect(text).toContain('Drug Reference');
    expect(text).toContain('Search by generic or brand name');
    expect(text).toContain('RxNorm');
    expect(text).toContain('openFDA');
    expect(text).toContain('not medical advice');
    expect(text).toContain('مرجع أدوية');
    renderer!.unmount();
  });

  test('example search renders RxNorm result, tap renders FDA label summary', async () => {
    global.fetch = jest.fn(async (url: string) => ({
      ok: true,
      status: 200,
      json: async () =>
        String(url).includes('rxnav.nlm.nih.gov') ? RXNORM_FIXTURE : OPENFDA_FIXTURE,
    })) as never;

    let renderer: {
      root: Parameters<typeof allText>[0] & {
        findAll: (fn: (node: { props: Record<string, unknown> }) => boolean) => Array<{
          props: Record<string, unknown>;
        }>;
      };
      unmount: () => void;
    } | null = null;
    TestRenderer.act(() => {
      renderer = TestRenderer.create(<DrugReferenceScreen navigation={stubNav} />);
    });
    const root = renderer!.root;

    const example = root.findAll((node) => node.props.accessibilityLabel === 'Search metformin')[0];
    expect(example).toBeTruthy();
    await TestRenderer.act(async () => {
      (example.props.onPress as () => void)();
    });
    let text = allText(root);
    expect(text).toContain('1 result');
    expect(text).toContain('metformin');
    expect(text).toContain('Ingredient');
    expect(text).toContain('المادة الفعّالة');

    const concept = root.findAll(
      (node) =>
        typeof node.props.accessibilityLabel === 'string' &&
        (node.props.accessibilityLabel as string).startsWith('metformin, Ingredient'),
    )[0];
    expect(concept).toBeTruthy();
    await TestRenderer.act(async () => {
      (concept.props.onPress as () => void)();
    });
    text = allText(root);
    expect(text).toContain('Indications and usage');
    expect(text).toContain('type 2 diabetes');
    expect(text).toContain('Boxed warning');
    expect(text).toContain('LACTIC ACIDOSIS');
    expect(text).toContain('دواعي الاستعمال');
    // Nursing guide (Ahmed 2026-12-11): all five sections, EN + AR,
    // class-matched for metformin, honestly labelled as generic.
    expect(text).toContain('Nursing guide');
    expect(text).toContain('دليل التمريض');
    expect(text).toContain('Matched class guidance: Antidiabetic (non-insulin)');
    expect(text).toContain('Before giving — nursing assessment');
    expect(text).toContain('قبل الإعطاء — تقييم التمريض');
    expect(text).toContain('Administration tips');
    expect(text).toContain('Monitoring after giving');
    expect(text).toContain('Red flags — hold & notify');
    expect(text).toContain('علامات خطر — أوقف وأبلغ');
    expect(text).toContain('Patient teaching');
    expect(text).toContain('تعليم المريض');
    expect(text).toContain('renal function');
    expect(text).toContain('not a drug-specific order');
    renderer!.unmount();
  });

  test('no FDA label still shows universal nursing checks, honestly labelled', async () => {
    global.fetch = jest.fn(async (url: string) =>
      String(url).includes('rxnav.nlm.nih.gov')
        ? { ok: true, status: 200, json: async () => RXNORM_FIXTURE }
        : { ok: false, status: 404, json: async () => ({ error: { code: 'NOT_FOUND' } }) },
    ) as never;

    let renderer: {
      root: Parameters<typeof allText>[0] & {
        findAll: (fn: (node: { props: Record<string, unknown> }) => boolean) => Array<{
          props: Record<string, unknown>;
        }>;
      };
      unmount: () => void;
    } | null = null;
    TestRenderer.act(() => {
      renderer = TestRenderer.create(<DrugReferenceScreen navigation={stubNav} />);
    });
    const root = renderer!.root;
    const example = root.findAll((node) => node.props.accessibilityLabel === 'Search metformin')[0];
    await TestRenderer.act(async () => {
      (example.props.onPress as () => void)();
    });
    const concept = root.findAll(
      (node) =>
        typeof node.props.accessibilityLabel === 'string' &&
        (node.props.accessibilityLabel as string).startsWith('metformin, Ingredient'),
    )[0];
    await TestRenderer.act(async () => {
      (concept.props.onPress as () => void)();
    });
    const text = allText(root);
    expect(text).toContain('No FDA label was found');
    expect(text).toContain('Nursing guide');
    expect(text).toContain('Before giving — nursing assessment');
    expect(text).toContain('Patient teaching');
    renderer!.unmount();
  });

  test('offline search shows the honest bilingual error with retry', async () => {
    global.fetch = jest.fn(async () => {
      throw new TypeError('Network request failed');
    }) as never;

    let renderer: {
      root: Parameters<typeof allText>[0] & {
        findAll: (fn: (node: { props: Record<string, unknown> }) => boolean) => Array<{
          props: Record<string, unknown>;
        }>;
      };
      unmount: () => void;
    } | null = null;
    TestRenderer.act(() => {
      renderer = TestRenderer.create(<DrugReferenceScreen navigation={stubNav} />);
    });
    const root = renderer!.root;
    const example = root.findAll((node) => node.props.accessibilityLabel === 'Search insulin')[0];
    await TestRenderer.act(async () => {
      (example.props.onPress as () => void)();
    });
    // Deadline + one transient retry (v92) must elapse before the error shows.
    await TestRenderer.act(async () => {
      await new Promise((res) => setTimeout(res, 2500));
    });
    const text = allText(root);
    expect(text).toContain('Search failed');
    expect(text).toContain('Could not reach the drug database');
    expect(text).toContain('تعذّر الوصول');
    expect(text).toContain('Try again');
    renderer!.unmount();
  });
});
