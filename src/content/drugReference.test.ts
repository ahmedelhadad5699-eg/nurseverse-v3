/**
 * Drug Reference data layer — fixture tests, no network.
 * Fixtures mirror the real RxNorm `drugs.json` and openFDA
 * `drug/label.json` payload shapes (trimmed), injected via the
 * fetcher parameter exactly as the screen injects global fetch.
 */

import {
  DrugReferenceError,
  NURSING_GUIDE_CLASS_RULE_COUNT,
  NURSING_GUIDE_ROUTE_TIP_COUNT,
  buildNursingGuide,
  buildOpenFdaLabelUrl,
  buildRxNormUrl,
  fetchDrugLabel,
  fetchDrugLabelForNames,
  parseOpenFdaLabel,
  parseRxNormDrugs,
  searchDrugs,
  summarizeText,
  ttyLabel,
} from './drugReference';
import type { DrugFetcher, DrugLabelSummary } from './drugReference';

const RXNORM_METFORMIN = {
  drugGroup: {
    name: 'metformin',
    conceptGroup: [
      {
        tty: 'SCD',
        conceptProperties: [
          {
            rxcui: '861007',
            name: 'metformin hydrochloride 500 MG Oral Tablet',
            synonym: '',
            tty: 'SCD',
            language: 'ENG',
            suppress: 'N',
            umlscui: '',
          },
          {
            rxcui: '999999',
            name: 'metformin suppressed example',
            synonym: '',
            tty: 'SCD',
            language: 'ENG',
            suppress: 'Y',
            umlscui: '',
          },
        ],
      },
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
            umlscui: 'C0025598',
          },
          // Duplicate rxcui must collapse to one concept.
          {
            rxcui: '6809',
            name: 'metformin',
            synonym: '',
            tty: 'IN',
            language: 'ENG',
            suppress: 'N',
            umlscui: 'C0025598',
          },
        ],
      },
      {
        tty: 'BN',
        conceptProperties: [
          {
            rxcui: '151825',
            name: 'Glucophage',
            synonym: '',
            tty: 'BN',
            language: 'ENG',
            suppress: 'N',
            umlscui: '',
          },
        ],
      },
    ],
  },
};

const OPENFDA_METFORMIN_LABEL = {
  meta: {
    disclaimer: 'openFDA is a beta research project.',
    results: { skip: 0, limit: 1, total: 42 },
  },
  results: [
    {
      id: 'fixture-label-id',
      set_id: 'fixture-set-id',
      effective_time: '20240115',
      indications_and_usage: [
        'Metformin hydrochloride tablets are indicated as an adjunct to diet and exercise to improve glycemic control in adults with type 2 diabetes mellitus.',
      ],
      boxed_warning: ['WARNING: LACTIC ACIDOSIS — postmarketing cases have resulted in death.'],
      warnings_and_cautions: [
        'Assess renal function before initiating therapy and periodically thereafter.',
      ],
      contraindications: ['Severe renal impairment (eGFR below 30) is a contraindication.'],
      dosage_and_administration: [
        'The recommended starting dose is 500 mg orally once daily with the evening meal.',
      ],
      adverse_reactions: ['Most common adverse reactions are diarrhea, nausea and vomiting.'],
      openfda: {
        brand_name: ['Glucophage', 'Glucophage'],
        generic_name: ['METFORMIN HYDROCHLORIDE'],
        manufacturer_name: ['Example Pharmaceuticals'],
        route: ['ORAL'],
        pharm_class_epc: ['Biguanide'],
      },
    },
  ],
};

function fixtureFetcher(
  routes: Array<{ match: string; status?: number; body: unknown }>,
): DrugFetcher {
  return async (url: string) => {
    const route = routes.find((entry) => url.includes(entry.match));
    if (!route) throw new Error(`unexpected url in test: ${url}`);
    const status = route.status ?? 200;
    return { ok: status >= 200 && status < 300, status, json: async () => route.body };
  };
}

describe('URL builders', () => {
  test('RxNorm URL encodes the name and needs no key', () => {
    expect(buildRxNormUrl('metformin hydrochloride')).toBe(
      'https://rxnav.nlm.nih.gov/REST/drugs.json?name=metformin%20hydrochloride',
    );
  });

  test('openFDA URL searches generic_name with limit 1', () => {
    const url = buildOpenFdaLabelUrl('metformin');
    expect(url.startsWith('https://api.fda.gov/drug/label.json?search=')).toBe(true);
    expect(decodeURIComponent(url)).toContain('openfda.generic_name:"metformin"');
    expect(url).toContain('&limit=1');
  });
});

describe('parseRxNormDrugs', () => {
  test('ingredients first, suppressed and duplicate concepts dropped', () => {
    const concepts = parseRxNormDrugs(RXNORM_METFORMIN);
    expect(concepts.map((c) => c.name)).toEqual([
      'metformin',
      'Glucophage',
      'metformin hydrochloride 500 MG Oral Tablet',
    ]);
    expect(concepts[0]).toEqual({ rxcui: '6809', name: 'metformin', tty: 'IN' });
  });

  test('well-formed payload with no concepts is an honest empty list', () => {
    expect(parseRxNormDrugs({ drugGroup: { name: 'zzzz' } })).toEqual([]);
    expect(parseRxNormDrugs({ drugGroup: { conceptGroup: [{ tty: 'IN' }] } })).toEqual([]);
  });

  test('malformed payload throws instead of guessing', () => {
    expect(() => parseRxNormDrugs(null)).toThrow(DrugReferenceError);
    expect(() => parseRxNormDrugs({ nope: true })).toThrow(/unexpected format/);
  });

  test('tty labels are bilingual with a raw fallback', () => {
    expect(ttyLabel('IN').en).toBe('Ingredient');
    expect(ttyLabel('BN').ar).toBe('الاسم التجاري');
    expect(ttyLabel('ZZZ')).toEqual({ en: 'ZZZ', ar: 'ZZZ' });
  });
});

describe('parseOpenFdaLabel', () => {
  test('extracts indications, boxed warning, warnings and identity fields', () => {
    const label = parseOpenFdaLabel(OPENFDA_METFORMIN_LABEL);
    expect(label).not.toBeNull();
    expect(label?.genericName).toBe('METFORMIN HYDROCHLORIDE');
    expect(label?.brandNames).toEqual(['Glucophage']); // deduplicated
    expect(label?.indications).toContain('type 2 diabetes');
    expect(label?.boxedWarning).toContain('LACTIC ACIDOSIS');
    expect(label?.warnings).toContain('renal function');
    expect(label?.contraindications).toContain('eGFR');
    expect(label?.routes).toEqual(['ORAL']);
    expect(label?.pharmClasses).toEqual(['Biguanide']);
    expect(label?.effectiveTime).toBe('20240115');
  });

  test('falls back to legacy warnings field', () => {
    const label = parseOpenFdaLabel({
      results: [{ warnings: ['Legacy warning text.'], openfda: {} }],
    });
    expect(label?.warnings).toBe('Legacy warning text.');
    expect(label?.indications).toBeUndefined();
  });

  test('no results is null, malformed payload throws', () => {
    expect(parseOpenFdaLabel({ meta: {} })).toBeNull();
    expect(parseOpenFdaLabel({ results: [] })).toBeNull();
    expect(() => parseOpenFdaLabel('nope')).toThrow(DrugReferenceError);
    expect(() => parseOpenFdaLabel({ results: 'nope' })).toThrow(DrugReferenceError);
  });
});

describe('searchDrugs / fetchDrugLabel with injected fetcher', () => {
  test('searchDrugs hits RxNorm and parses the fixture', async () => {
    const fetcher = fixtureFetcher([{ match: 'rxnav.nlm.nih.gov', body: RXNORM_METFORMIN }]);
    const concepts = await searchDrugs('metformin', fetcher);
    expect(concepts[0].name).toBe('metformin');
  });

  test('empty query is rejected before any network call', async () => {
    const fetcher: DrugFetcher = async () => {
      throw new Error('must not be called');
    };
    await expect(searchDrugs('   ', fetcher)).rejects.toMatchObject({ kind: 'empty-query' });
    await expect(fetchDrugLabel('', fetcher)).rejects.toMatchObject({ kind: 'empty-query' });
  });

  test('network failure is an honest offline error, bilingual', async () => {
    const fetcher: DrugFetcher = async () => {
      throw new TypeError('Network request failed');
    };
    const error = await searchDrugs('metformin', fetcher).catch((e: unknown) => e);
    expect(error).toBeInstanceOf(DrugReferenceError);
    expect((error as DrugReferenceError).kind).toBe('offline');
    expect((error as DrugReferenceError).messageAr.length).toBeGreaterThan(0);
  });

  test('HTTP failure carries its status', async () => {
    const fetcher = fixtureFetcher([{ match: 'rxnav.nlm.nih.gov', status: 503, body: {} }]);
    await expect(searchDrugs('metformin', fetcher)).rejects.toMatchObject({
      kind: 'http',
      status: 503,
    });
  });

  test('openFDA 404 means no label found (null), not an error', async () => {
    const fetcher = fixtureFetcher([
      {
        match: 'api.fda.gov',
        status: 404,
        body: { error: { code: 'NOT_FOUND', message: 'No matches found!' } },
      },
    ]);
    await expect(fetchDrugLabel('zzzznotadrug', fetcher)).resolves.toBeNull();
  });

  test('fetchDrugLabelForNames falls back from clinical-drug name to ingredient', async () => {
    const fetcher: DrugFetcher = async (url) => {
      const decoded = decodeURIComponent(url);
      if (decoded.includes('"metformin hydrochloride 500 MG Oral Tablet"')) {
        return { ok: false, status: 404, json: async () => ({ error: { code: 'NOT_FOUND' } }) };
      }
      return { ok: true, status: 200, json: async () => OPENFDA_METFORMIN_LABEL };
    };
    const label = await fetchDrugLabelForNames(
      ['metformin hydrochloride 500 MG Oral Tablet', 'metformin', 'metformin'],
      fetcher,
    );
    expect(label?.genericName).toBe('METFORMIN HYDROCHLORIDE');
  });

  test('fetchDrugLabelForNames returns null when no candidate matches', async () => {
    const fetcher = fixtureFetcher([{ match: 'api.fda.gov', status: 404, body: {} }]);
    await expect(fetchDrugLabelForNames(['zzzz', ''], fetcher)).resolves.toBeNull();
  });
});

describe('summarizeText', () => {
  test('short text passes through with whitespace normalised', () => {
    expect(summarizeText('  Take  with\n food. ')).toBe('Take with food.');
  });

  test('long text is cut at a sentence boundary and marked', () => {
    const sentence = 'Assess renal function before starting therapy. ';
    const long = sentence.repeat(40).trim();
    const summary = summarizeText(long, 200);
    expect(summary.length).toBeLessThanOrEqual(205);
    expect(summary.endsWith('…')).toBe(true);
    expect(summary).toContain('Assess renal function');
  });
});

describe('buildNursingGuide (nursing info per drug)', () => {
  const metforminLabel = parseOpenFdaLabel(OPENFDA_METFORMIN_LABEL) as DrugLabelSummary;

  test('coverage: class rules and route tips are broad, universal checks cover every drug', () => {
    expect(NURSING_GUIDE_CLASS_RULE_COUNT).toBeGreaterThanOrEqual(24);
    expect(NURSING_GUIDE_ROUTE_TIP_COUNT).toBeGreaterThanOrEqual(12);
  });

  test('metformin: five bilingual sections, class + route matched, label prompts first', () => {
    const guide = buildNursingGuide(metforminLabel, 'metformin');
    expect(guide.isClassSpecific).toBe(true);
    expect(guide.matchedClasses.map((c) => c.en)).toContain('Antidiabetic (non-insulin)');
    expect(guide.matchedRoutes).toEqual(['ORAL']);
    expect(guide.sections.map((s) => s.id)).toEqual([
      'assessment',
      'administration',
      'monitoring',
      'redFlags',
      'teaching',
    ]);
    for (const section of guide.sections) {
      expect(section.title.length).toBeGreaterThan(0);
      expect(section.titleAr.length).toBeGreaterThan(0);
      expect(section.items.length).toBeGreaterThanOrEqual(3);
      for (const item of section.items) {
        expect(item.en.length).toBeGreaterThan(0);
        expect(item.ar.length).toBeGreaterThan(0);
      }
    }
    const assessment = guide.sections[0].items.map((i) => i.en).join(' ');
    expect(assessment).toContain('contraindications above');
    expect(assessment).toContain('renal function');
    const redFlags = guide.sections[3].items.map((i) => i.en).join(' ');
    expect(redFlags).toContain('boxed warning');
    expect(redFlags).toContain('Hold the dose and notify');
    const administration = guide.sections[1].items.map((i) => i.en).join(' ');
    expect(administration).toContain('Oral: check swallowing');
    expect(guide.scope.en).toContain('not a drug-specific order');
    expect(guide.scope.ar.length).toBeGreaterThan(0);
  });

  test('insulin and anticoagulant classes match by class/name with their key nursing checks', () => {
    const insulin = buildNursingGuide(
      {
        brandNames: [],
        routes: ['SUBCUTANEOUS'],
        pharmClasses: ['Insulin Analog'],
        genericName: 'INSULIN GLARGINE',
      },
      'insulin glargine',
    );
    expect(insulin.matchedClasses.map((c) => c.en)).toContain('Insulin');
    expect(insulin.sections.flatMap((s) => s.items.map((i) => i.en)).join(' ')).toContain(
      'hypoglycemia',
    );
    expect(insulin.sections[1].items.map((i) => i.en).join(' ')).toContain(
      'Subcutaneous: rotate sites',
    );

    const heparin = buildNursingGuide(
      {
        brandNames: [],
        routes: ['INTRAVENOUS'],
        pharmClasses: ['Anticoagulant'],
        genericName: 'HEPARIN SODIUM',
      },
      'heparin',
    );
    expect(heparin.matchedClasses.map((c) => c.en)).toContain('Anticoagulant');
    expect(heparin.sections.flatMap((s) => s.items.map((i) => i.en)).join(' ')).toContain(
      'bleeding risk',
    );
    expect(heparin.sections[1].items.map((i) => i.en).join(' ')).toContain('never guess them');
  });

  test('unknown class and missing label still get honest universal guidance', () => {
    const unknown = buildNursingGuide(
      { brandNames: [], routes: [], pharmClasses: ['Some Unlisted Class'], genericName: 'ZZZZ' },
      'zzzz',
    );
    expect(unknown.isClassSpecific).toBe(false);
    expect(unknown.scope.en).toContain('only universal nursing checks');
    expect(unknown.sections).toHaveLength(5);
    expect(unknown.sections.every((s) => s.items.length >= 2)).toBe(true);

    const noLabel = buildNursingGuide(null, 'somebrand');
    expect(noLabel.isClassSpecific).toBe(false);
    expect(noLabel.sections).toHaveLength(5);
    expect(noLabel.sections[4].items.map((i) => i.en).join(' ')).toContain('never share medicines');
  });

  test('no invented doses, rates or numeric thresholds anywhere in the guide', () => {
    const guides = [
      buildNursingGuide(metforminLabel, 'metformin'),
      buildNursingGuide(null, 'insulin'),
      buildNursingGuide(
        {
          brandNames: [],
          routes: ['INTRAVENOUS', 'ORAL'],
          pharmClasses: ['Opioid Agonist', 'Anticoagulant'],
        },
        'morphine',
      ),
    ];
    for (const guide of guides) {
      const allEn = [
        guide.scope.en,
        ...guide.sections.flatMap((s) => s.items.map((i) => i.en)),
      ].join(' ');
      expect(allEn).not.toMatch(/\d+\s?(mg|mcg|µg|ml|units?|iu|mmol|mg\/dl)\b/i);
      expect(allEn).not.toMatch(/\b(below|above|under|over)\s+\d+/i);
    }
  });

  test('look-alike names do not false-match (nystatin is not a statin, naloxone is not an opioid agonist)', () => {
    const nystatin = buildNursingGuide(
      { brandNames: [], routes: ['ORAL'], pharmClasses: ['Antifungal'], genericName: 'NYSTATIN' },
      'nystatin',
    );
    expect(nystatin.matchedClasses.map((c) => c.en)).not.toContain('Statin / lipid-lowering');
    const naloxone = buildNursingGuide(
      {
        brandNames: [],
        routes: ['INTRAVENOUS'],
        pharmClasses: ['Opioid Antagonist'],
        genericName: 'NALOXONE',
      },
      'naloxone',
    );
    expect(naloxone.matchedClasses.map((c) => c.en)).not.toContain('Opioid');
  });
});
