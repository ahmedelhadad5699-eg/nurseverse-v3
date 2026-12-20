// AI engine — specialised agents (V4 Phase 3).
//
// The product has one AI experience: the learner asks a question and gets an
// answer grounded in NurseVerse content. Internally that question is routed to a
// specialist profile, which changes the instructions the model receives and how
// many passages are retrieved — never what it is allowed to say. Every profile
// inherits the same three rules from the base prompt: answer only from the
// retrieved content, cite it, and never invent a dose, a protocol or a number.
//
// Two agent roles from the master specification (question generator and question
// validator) are deliberately not implemented here. Generating or approving
// clinical questions is content governance: it needs the review pipeline in
// db/schema-v4.sql (content_reviews) and a clinician, so the platform must not
// dress generated text up as approved course content.

import type { CompetencyId } from '../engine/competency';

export type AgentId =
  | 'tutor'
  | 'clinical-reasoning'
  | 'pharmacology'
  | 'anatomy'
  | 'exam'
  | 'skills'
  | 'curriculum'
  | 'progress'
  | 'safety';

export interface AgentProfile {
  id: AgentId;
  title: string;
  titleAr: string;
  /** One line shown under the title in the picker. */
  blurb: string;
  icon: string;
  /** Appended to the base tutor prompt. */
  instructions: string;
  /** Passages retrieved for this profile. */
  topK: number;
  /** Competencies this profile is useful for, when the learner asks for a plan. */
  competencyIds?: CompetencyId[];
}

export const AGENTS: AgentProfile[] = [
  {
    id: 'tutor',
    title: 'Tutor',
    titleAr: 'المعلّم',
    blurb: 'Explain a concept, simply or in depth',
    icon: 'bulb-outline',
    instructions:
      'Explain the concept in plain language first, then add the clinical detail the context supports. Adapt depth to a nursing student: no jargon without a short gloss. Offer one check-understanding question at the end.',
    topK: 5,
  },
  {
    id: 'clinical-reasoning',
    title: 'Clinical reasoning',
    titleAr: 'التفكير السريري',
    blurb: 'Work through findings and priorities',
    icon: 'git-compare-outline',
    instructions:
      'Reason from the findings the learner gives to what the context says about them. Ask one Socratic question before concluding. State the priority order explicitly (what first, what next, what can wait) and say when the context does not settle it.',
    topK: 6,
  },
  {
    id: 'pharmacology',
    title: 'Pharmacology',
    titleAr: 'الأدوية',
    blurb: 'Mechanism, safety and monitoring',
    icon: 'medkit-outline',
    instructions:
      'Answer only with drug facts present in the context. If a dose, interval or concentration is not in the context, say it is not covered and point to the lesson that does cover it. Never calculate a dose the context does not give. Always name the safety checks the context mentions.',
    topK: 6,
    competencyIds: ['medication-safety'],
  },
  {
    id: 'anatomy',
    title: 'Anatomy & physiology',
    titleAr: 'التشريح والفسيولوجيا',
    blurb: 'Structure, function and the link to practice',
    icon: 'body-outline',
    instructions:
      'Explain structure and function from the context, then connect it to the nursing action it explains. Keep it concrete and short.',
    topK: 5,
  },
  {
    id: 'exam',
    title: 'Exam coach',
    titleAr: 'مدرب الامتحانات',
    blurb: 'NCLEX-style strategy and how to read a stem',
    icon: 'ribbon-outline',
    instructions:
      'Focus on how to answer: what the stem is asking, how to eliminate options, and the safety principle behind the answer. Ground every clinical claim in the context.',
    topK: 4,
  },
  {
    id: 'skills',
    title: 'Skills instructor',
    titleAr: 'مدرب المهارات',
    blurb: 'Procedure steps, safety and common mistakes',
    icon: 'hand-left-outline',
    instructions:
      'Give the procedure as an ordered checklist of the steps the context contains, with the safety checks attached to each step and the common mistakes the context names. Say plainly that a real procedure follows local policy and supervision.',
    topK: 6,
  },
  {
    id: 'curriculum',
    title: 'Study planner',
    titleAr: 'مخطط الدراسة',
    blurb: 'Turn gaps into a plan',
    icon: 'calendar-outline',
    instructions:
      'Build a short, ordered study plan from the context: what to read, what to practise, and how to check it worked. Prefer the lessons and questions the context cites. Keep it to the next three steps.',
    topK: 5,
  },
  {
    id: 'progress',
    title: 'Progress coach',
    titleAr: 'مدرب التقدّم',
    blurb: 'Read your own numbers honestly',
    icon: 'stats-chart-outline',
    instructions:
      'Interpret the learner statistics provided in the question against the content. Do not invent a trend that the numbers do not show, and do not promise an outcome.',
    topK: 3,
  },
  {
    id: 'safety',
    title: 'Safety review',
    titleAr: 'مراجعة السلامة',
    blurb: 'Check a statement for unsafe advice',
    icon: 'shield-checkmark-outline',
    instructions:
      'Review the statement for anything unsafe, ambiguous or outside nursing scope. State clearly what the context supports, what it does not, and what a clinician or local policy must decide. Never approve content as clinically validated.',
    topK: 6,
    competencyIds: ['patient-safety'],
  },
];

export function agentById(id: AgentId | undefined): AgentProfile {
  return AGENTS.find((agent) => agent.id === id) ?? AGENTS[0];
}

const ROUTES: { id: AgentId; re: RegExp }[] = [
  {
    id: 'pharmacology',
    re: /\b(dose|dosage|drug|medicine|medication|insulin|antibiotic|mg|mcg|units|infusion rate|side effect|interaction)\b/i,
  },
  {
    id: 'anatomy',
    re: /\b(anatomy|physiolog\w*|structure|nerve|muscle|organ|blood supply|pathway)\b/i,
  },
  { id: 'exam', re: /\b(nclex|exam|question stem|best answer|priority|next generation)\b/i },
  {
    id: 'skills',
    re: /\b(procedure|skill|step|checklist|catheter|injection|dressing|suction|ppe|hand hygiene)\b/i,
  },
  {
    id: 'clinical-reasoning',
    re: /\b(deteriorat|finding|assess|priority|differential|what should i do|interpret|abg|ecg)\b/i,
  },
  { id: 'safety', re: /\b(safe|unsafe|error|harm|risk|escalat|report)\b/i },
  { id: 'curriculum', re: /\b(study plan|revise|revision|schedule|what should i study|weak)\b/i },
  { id: 'progress', re: /\b(my progress|my score|how am i doing|my streak|my mastery)\b/i },
];

/**
 * Pick the specialist for a question. Keyword routing only: it decides whose
 * instructions shape the answer, and a wrong pick costs nothing because the
 * grounding rules are identical for every profile.
 */
export function routeAgent(question: string): AgentId {
  for (const route of ROUTES) {
    if (route.re.test(question)) return route.id;
  }
  return 'tutor';
}
