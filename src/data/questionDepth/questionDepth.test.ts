/**
 * Question-depth integrity: every overlay entry must match a real
 * question in the real catalog, cover every question of its sets,
 * align 1:1 with the existing options, be bilingual, and state no
 * invented dose. Hand-authored coverage is now complete: all 8,746
 * questions in 731 sets (batches through 147); derived depth remains
 * only as the runtime fallback before authored chunks load.
 */
import { ALL_QUIZ_SETS } from '../catalog';
import {
  QUESTION_DEPTH,
  QUESTION_DEPTH_SET_IDS,
  questionDepthCoverage,
  questionDepthFor,
} from './index';
import { AUTHORED_A } from './authoredA';
import { AUTHORED_B } from './authoredB';
import { AUTHORED_C } from './authoredC';
import { AUTHORED_D } from './authoredD';
import { AUTHORED_E } from './authoredE';
import { AUTHORED_F } from './authoredF';
import { AUTHORED_G } from './authoredG';
import { AUTHORED_H } from './authoredH';
import { AUTHORED_I } from './authoredI';
import { AUTHORED_J } from './authoredJ';
import { AUTHORED_K } from './authoredK';
import { AUTHORED_L } from './authoredL';
import { AUTHORED_M } from './authoredM';
import { AUTHORED_N } from './authoredN';
import { questionDepthRuntime } from './runtime';

const byId = new Map(
  ALL_QUIZ_SETS.flatMap((set) => set.questions.map((q) => [q.id, q] as const)),
);

describe('Phase 20–33 per-option rationales + vignettes (sample)', () => {
  it('covers every question of all covered sets and nothing unknown', () => {
    for (const setId of QUESTION_DEPTH_SET_IDS) {
      const set = ALL_QUIZ_SETS.find((s) => s.id === setId);
      expect(set).toBeDefined();
      for (const q of set?.questions ?? []) {
        expect(QUESTION_DEPTH[q.id]).toBeDefined();
      }
    }
    for (const id of Object.keys(QUESTION_DEPTH)) {
      expect(byId.has(id)).toBe(true);
    }
    expect(questionDepthCoverage()).toEqual({ questions: 8746, sets: 731 });
  });

  it('aligns one bilingual rationale per existing option, with a vignette', () => {
    for (const [id, depth] of Object.entries(QUESTION_DEPTH)) {
      const q = byId.get(id);
      expect(q).toBeDefined();
      expect(depth.optionRationales).toHaveLength(q?.options.length ?? -1);
      expect(depth.vignette.en.length).toBeGreaterThan(30);
      expect(depth.vignette.ar.length).toBeGreaterThan(20);
      for (const r of depth.optionRationales) {
        expect(r.en.length).toBeGreaterThan(30);
        expect(r.ar.length).toBeGreaterThan(20);
      }
      // Exactly the correct option's rationale is marked correct. The
      // overlay is authored-order; the catalog question is balanced, so
      // the authored key position is optionOrder[correctIndex].
      const marked = depth.optionRationales
        .map((r, i) => (r.en.startsWith('Correct') ? i : -1))
        .filter((i) => i >= 0);
      expect(marked).toEqual([
        q?.optionOrder ? q.optionOrder[q.correctIndex] : q?.correctIndex,
      ]);
      // Balanced at catalog load: rationales are permuted to the
      // displayed order, so identity with the authored overlay only
      // holds when the permutation is the identity.
      const aligned = questionDepthFor(q as NonNullable<typeof q>);
      expect(aligned.optionRationales[q?.correctIndex ?? -1]).toBe(
        depth.optionRationales.find((r) => r.en.startsWith('Correct')),
      );
    }
  });

  it('states no dose amounts in the authored overlay', () => {
    const dosePattern = /\b\d+(\.\d+)?\s?(mg|mcg|µg|g|ml|units?|iu)\b/i;
    for (const depth of Object.values(QUESTION_DEPTH)) {
      const text = [depth.vignette.en, ...depth.optionRationales.map((r) => r.en)].join(' ');
      expect(text).not.toMatch(dosePattern);
    }
  });

  it('gives EVERY question per-option bilingual rationales (authored or derived)', () => {
    const all = ALL_QUIZ_SETS.flatMap((s) => s.questions);
    // 8,746 authored + 18,024 Mastery Expansion = 26,770.
    expect(all.length).toBe(26770);
    let authored = 0;
    let own = 0;
    let derived = 0;
    for (const q of all) {
      const depth = questionDepthFor(q);
      expect(depth.optionRationales).toHaveLength(q.options.length);
      for (const r of depth.optionRationales) {
        expect(r.en.length).toBeGreaterThan(30);
        expect(r.ar.length).toBeGreaterThan(20);
      }
      const marked = depth.optionRationales
        .map((r, i) => (r.en.startsWith('Correct') ? i : -1))
        .filter((i) => i >= 0);
      expect(marked).toEqual([q.correctIndex]);
      if (depth.source === 'derived') {
        derived += 1;
        // No fabricated vignette, and the correct rationale is the
        // question's own explanation verbatim (nothing invented).
        expect(depth.vignette.en).toBe('');
        expect(depth.optionRationales[q.correctIndex].en).toBe(
          `Correct — ${q.explanation.trim()}`,
        );
      } else if (q.optionRationales) {
        // Mastery Expansion questions carry their own bilingual
        // per-option rationales (vignette only for case questions).
        own += 1;
      } else {
        authored += 1;
        expect(depth.vignette.en.length).toBeGreaterThan(30);
      }
    }
    expect(authored).toBe(Object.keys(QUESTION_DEPTH).length);
    expect(own).toBe(18024);
    expect(authored + own + derived).toBe(26770);
    expect(derived).toBe(0);
  });

  it('authored dynamic groups union to the full overlay; runtime falls back to derived', () => {
    const union = { ...AUTHORED_A, ...AUTHORED_B, ...AUTHORED_C, ...AUTHORED_D, ...AUTHORED_E, ...AUTHORED_F, ...AUTHORED_G, ...AUTHORED_H, ...AUTHORED_I, ...AUTHORED_J, ...AUTHORED_K, ...AUTHORED_L, ...AUTHORED_M, ...AUTHORED_N };
    expect(Object.keys(union).sort()).toEqual(Object.keys(QUESTION_DEPTH).sort());
    const all = ALL_QUIZ_SETS.flatMap((s) => s.questions);
    for (const q of all) {
      // Before chunks arrive: derived, never nothing.
      expect(questionDepthRuntime(q, undefined).optionRationales).toHaveLength(
        q.options.length,
      );
      // After: identical to the static overlay path.
      expect(questionDepthRuntime(q, union)).toEqual(questionDepthFor(q));
    }
  });
});
