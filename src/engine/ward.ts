/**
 * Virtual Hospital V2 — the ward engine (Phase 7D).
 *
 * The classic four-bed shift in `hospital.ts` stays exactly as it is. This engine
 * runs a richer ward: beds, an event queue and a clock. Events arrive whether or
 * not the learner is free; each has an urgency and a handling window, and an
 * event left past its window becomes missed care and applies its own unhandled
 * consequences. Some consequences land on a different patient or on the ward, so
 * poor prioritisation creates downstream harm rather than only a lower score.
 *
 * Nothing clinical is hard-coded here: events, windows, choices and their effects
 * all live in the ward definition (`src/data/wardV2.ts`).
 */
import type { CompetencyId } from './competency';

export type WardEventKind =
  | 'admission'
  | 'discharge'
  | 'handover'
  | 'medication-round'
  | 'reassessment'
  | 'deterioration'
  | 'escalation'
  | 'documentation'
  | 'delegation'
  | 'interruption'
  | 'emergency';

export type BedStateName =
  'stable' | 'improving' | 'deteriorating' | 'critical' | 'discharged' | 'admitted';

export interface WardEffect {
  /** Omit to affect the whole ward. */
  patientId?: string;
  field?: string;
  delta?: number;
  risk?: string;
  note?: string;
  state?: BedStateName;
}

export interface WardChoice {
  id: string;
  label: string;
  /** Correct handling of this event, per the ward definition's source. */
  correct?: boolean;
  minutes: number;
  effects: WardEffect[];
  note: string;
}

export interface WardEvent {
  id: string;
  atMin: number;
  kind: WardEventKind;
  /** Omit for a ward-wide event. */
  patientId?: string;
  title: string;
  detail: string;
  /** 1 = act now, 2 = within the window, 3 = when you can. */
  urgency: 1 | 2 | 3;
  /** Minutes after `atMin` before the event becomes missed care. */
  windowMin: number;
  choices: WardChoice[];
  /** Applied when the window passes unhandled. */
  unhandled: WardEffect[];
}

export interface WardBedDefinition {
  id: string;
  bed: string;
  label: string;
  acuity: 1 | 2 | 3 | 4;
  handoff: string;
  vitals: Record<string, number>;
}

export interface WardDefinition {
  id: string;
  title: string;
  minutes: number;
  brief: string;
  beds: WardBedDefinition[];
  events: WardEvent[];
  competencyIds: CompetencyId[];
  governance: { source: string; reviewStatus: string; version: string; note: string };
}

export interface WardBedState extends WardBedDefinition {
  vitals: Record<string, number>;
  state: BedStateName;
  seen: boolean;
  documented: boolean;
  minutesWith: number;
  risks: string[];
}

export interface WardLogEntry {
  atMin: number;
  kind: WardEventKind | 'care';
  patientId?: string;
  text: string;
  correct?: boolean;
}

export interface MissedCare {
  eventId: string;
  atMin: number;
  kind: WardEventKind;
  title: string;
  patientId?: string;
}

export interface WardRun {
  wardId: string;
  clockMin: number;
  beds: Record<string, WardBedState>;
  handled: string[];
  delegated: string[];
  missed: MissedCare[];
  log: WardLogEntry[];
  finished: boolean;
}

export interface WardReportCategory {
  id:
    | 'time'
    | 'safety'
    | 'prioritisation'
    | 'communication'
    | 'documentation'
    | 'reasoning'
    | 'missedCare'
    | 'escalation';
  label: string;
  pct: number;
  note: string;
}

export interface WardReport {
  overall: number;
  categories: WardReportCategory[];
  lines: string[];
  missed: MissedCare[];
  evidence: { competencyId: CompetencyId; score: number; note: string }[];
}

const CATEGORY_LABELS: Record<WardReportCategory['id'], string> = {
  time: 'Time',
  safety: 'Patient safety',
  prioritisation: 'Prioritisation',
  communication: 'Communication',
  documentation: 'Documentation',
  reasoning: 'Clinical reasoning',
  missedCare: 'Missed care',
  escalation: 'Escalation',
};

export function startWard(def: WardDefinition): WardRun {
  const beds: Record<string, WardBedState> = {};
  for (const bed of def.beds) {
    beds[bed.id] = {
      ...bed,
      vitals: { ...bed.vitals },
      state: 'stable',
      seen: false,
      documented: false,
      minutesWith: 0,
      risks: [],
    };
  }
  return {
    wardId: def.id,
    clockMin: 0,
    beds,
    handled: [],
    delegated: [],
    missed: [],
    log: [],
    finished: false,
  };
}

export function dueEvents(def: WardDefinition, run: WardRun): WardEvent[] {
  return def.events
    .filter((event) => event.atMin <= run.clockMin)
    .filter((event) => !run.handled.includes(event.id) && !run.delegated.includes(event.id))
    .filter((event) => !run.missed.some((item) => item.eventId === event.id));
}

function applyEffects(run: WardRun, effects: WardEffect[]): WardRun {
  const beds: Record<string, WardBedState> = {};
  for (const [id, bed] of Object.entries(run.beds)) {
    beds[id] = { ...bed, vitals: { ...bed.vitals }, risks: [...bed.risks] };
  }
  const log = [...run.log];
  for (const effect of effects) {
    const targets = effect.patientId ? [effect.patientId] : Object.keys(beds);
    for (const id of targets) {
      const bed = beds[id];
      if (!bed) continue;
      if (effect.field && typeof effect.delta === 'number') {
        const current = bed.vitals[effect.field] ?? 0;
        bed.vitals[effect.field] = Math.round((current + effect.delta) * 10) / 10;
      }
      if (effect.risk) bed.risks.push(effect.risk);
      if (effect.state) bed.state = effect.state;
    }
    // A note describes one thing that happened, not one thing per bed: log it once.
    if (effect.note)
      log.push({
        atMin: run.clockMin,
        kind: 'care',
        patientId: effect.patientId,
        text: effect.note,
      });
  }
  return { ...run, beds, log };
}

/** Advance the clock. Anything past its window becomes missed care, with its consequences. */
export function tick(run: WardRun, def: WardDefinition, minutes: number): WardRun {
  let next: WardRun = { ...run, clockMin: run.clockMin + minutes };
  const overdue = def.events.filter(
    (event) =>
      event.atMin + event.windowMin <= next.clockMin &&
      !next.handled.includes(event.id) &&
      !next.delegated.includes(event.id) &&
      !next.missed.some((item) => item.eventId === event.id),
  );
  for (const event of overdue) {
    next = applyEffects(next, event.unhandled);
    next = {
      ...next,
      missed: [
        ...next.missed,
        {
          eventId: event.id,
          atMin: event.atMin,
          kind: event.kind,
          title: event.title,
          patientId: event.patientId,
        },
      ],
      log: [
        ...next.log,
        {
          atMin: next.clockMin,
          kind: event.kind,
          patientId: event.patientId,
          text: `Missed: ${event.title}`,
        },
      ],
    };
  }
  return next;
}

/** Handle an event at the bedside. Costs the choice's minutes for the whole ward. */
export function handle(
  run: WardRun,
  def: WardDefinition,
  eventId: string,
  choiceId: string,
): WardRun {
  if (run.finished) return run;
  const event = def.events.find((item) => item.id === eventId);
  const choice = event?.choices.find((item) => item.id === choiceId);
  if (!event || !choice) return run;
  let next = applyEffects(
    {
      ...run,
      handled: [...run.handled, event.id],
      log: [
        ...run.log,
        {
          atMin: run.clockMin,
          kind: event.kind,
          patientId: event.patientId,
          text: `${event.title} → ${choice.label}`,
          correct: choice.correct,
        },
      ],
    },
    choice.effects,
  );
  if (event.patientId && next.beds[event.patientId]) {
    const bed = next.beds[event.patientId];
    next = {
      ...next,
      beds: {
        ...next.beds,
        [event.patientId]: { ...bed, seen: true, minutesWith: bed.minutesWith + choice.minutes },
      },
    };
  }
  return tick(next, def, choice.minutes);
}

/** Ask a colleague to take the event. Counts as communication, but the care is not yours. */
export function delegate(run: WardRun, def: WardDefinition, eventId: string): WardRun {
  if (run.finished) return run;
  const event = def.events.find((item) => item.id === eventId);
  if (!event || run.handled.includes(eventId) || run.delegated.includes(eventId)) return run;
  const next: WardRun = {
    ...run,
    delegated: [...run.delegated, eventId],
    log: [
      ...run.log,
      {
        atMin: run.clockMin,
        kind: 'delegation',
        patientId: event.patientId,
        text: `Delegated: ${event.title}`,
      },
    ],
  };
  return tick(next, def, 2);
}

/** Document a bed. Costs two minutes and is what the report checks. */
export function documentBed(run: WardRun, def: WardDefinition, patientId: string): WardRun {
  if (run.finished || !run.beds[patientId]) return run;
  const bed = run.beds[patientId];
  const next: WardRun = {
    ...run,
    beds: { ...run.beds, [patientId]: { ...bed, documented: true, seen: true } },
    log: [
      ...run.log,
      { atMin: run.clockMin, kind: 'documentation', patientId, text: `Documented ${bed.bed}` },
    ],
  };
  return tick(next, def, 2);
}

/** Close the shift and score it from the log, not from a self-report. */
export function endOfShift(run: WardRun, def: WardDefinition): WardReport {
  const beds = Object.values(run.beds);
  const highAcuity = beds.filter((bed) => bed.acuity === 1);
  const seenHigh = highAcuity.filter((bed) => bed.seen);
  const urgent = def.events.filter((event) => event.urgency === 1);
  const urgentHandled = urgent.filter((event) => run.handled.includes(event.id));
  const missedUrgent = run.missed.filter((item) =>
    urgent.some((event) => event.id === item.eventId),
  );
  const documented = beds.filter((bed) => bed.documented);
  const escalations = def.events.filter((event) => event.kind === 'escalation');
  const escalationsDone = escalations.filter((event) => run.handled.includes(event.id));
  const decisions = run.log.filter((entry) => typeof entry.correct === 'boolean');
  const correct = decisions.filter((entry) => entry.correct).length;

  const pct = (part: number, whole: number) =>
    whole === 0 ? 100 : Math.round((100 * part) / whole);

  const categories: WardReportCategory[] = [
    {
      id: 'time',
      label: CATEGORY_LABELS.time,
      pct:
        run.clockMin <= def.minutes
          ? 100
          : Math.max(0, Math.round((100 * def.minutes) / run.clockMin)),
      note: `${run.clockMin} of ${def.minutes} shift minutes used.`,
    },
    {
      id: 'safety',
      label: CATEGORY_LABELS.safety,
      pct: Math.round(pct(seenHigh.length, highAcuity.length) * (missedUrgent.length ? 0.6 : 1)),
      note: `${seenHigh.length} of ${highAcuity.length} highest-acuity beds seen; ${missedUrgent.length} urgent event(s) missed.`,
    },
    {
      id: 'prioritisation',
      label: CATEGORY_LABELS.prioritisation,
      pct: Math.round(
        pct(urgentHandled.length, urgent.length) * 0.7 +
          pct(beds.filter((bed) => bed.seen).length, beds.length) * 0.3,
      ),
      note: `${urgentHandled.length} of ${urgent.length} urgency-1 events handled in time.`,
    },
    {
      id: 'communication',
      label: CATEGORY_LABELS.communication,
      pct: pct(
        run.delegated.length + escalationsDone.length,
        Math.max(1, run.delegated.length + escalations.length),
      ),
      note: `${run.delegated.length} delegated, ${escalationsDone.length} of ${escalations.length} escalations made.`,
    },
    {
      id: 'documentation',
      label: CATEGORY_LABELS.documentation,
      pct: pct(documented.length, beds.length),
      note: `${documented.length} of ${beds.length} beds documented.`,
    },
    {
      id: 'reasoning',
      label: CATEGORY_LABELS.reasoning,
      pct: pct(correct, decisions.length),
      note: `${correct} of ${decisions.length} clinical choices were the right call.`,
    },
    {
      id: 'missedCare',
      label: CATEGORY_LABELS.missedCare,
      pct: Math.max(0, 100 - run.missed.length * 20),
      note: run.missed.length
        ? `Missed: ${run.missed.map((item) => item.title).join('; ')}`
        : 'Nothing was missed.',
    },
    {
      id: 'escalation',
      label: CATEGORY_LABELS.escalation,
      pct: pct(escalationsDone.length, escalations.length),
      note: `${escalationsDone.length} of ${escalations.length} escalation points taken.`,
    },
  ];

  const overall = Math.round(
    categories.reduce((sum, item) => sum + item.pct, 0) / categories.length,
  );
  const lines = [
    `${def.title}: ${run.clockMin} of ${def.minutes} minutes used, ${run.handled.length} events handled, ${run.missed.length} missed.`,
    ...beds.map(
      (bed) =>
        `${bed.bed} (${bed.label}): ${bed.state}, ${bed.seen ? 'seen' : 'never seen'}, ${bed.documented ? 'documented' : 'not documented'}${bed.risks.length ? `, risks: ${bed.risks.join('; ')}` : ''}`,
    ),
    run.missed.length
      ? `Missed care: ${run.missed.map((item) => `${item.title} (${item.atMin} min)`).join(' · ')}`
      : 'No missed care.',
    'This is a training shift, not a protocol for real care. Local policy and the treating clinician decide.',
  ];

  return {
    overall,
    categories,
    lines,
    missed: run.missed,
    evidence: def.competencyIds.map((competencyId) => ({
      competencyId,
      score: overall,
      note: `ward shift v2 ${def.id}`,
    })),
  };
}
