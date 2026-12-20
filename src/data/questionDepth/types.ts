/** Phase 20 question-depth overlay types (see index.ts). */
export interface BilingualText {
  en: string;
  ar: string;
}

export interface QuestionDepth {
  /**
   * Short fictional clinical vignette shown above the question.
   * Empty for derived depth (no vignette is fabricated); UI hides it.
   */
  vignette: BilingualText;
  /** One rationale per option, in the question's existing option order. */
  optionRationales: BilingualText[];
  /**
   * 'authored' = hand-written overlay with vignette (default).
   * 'derived' = built at runtime from the question's own explanation
   * and options only (see derived.ts); labelled honestly in the UI.
   */
  source?: 'authored' | 'derived';
}
