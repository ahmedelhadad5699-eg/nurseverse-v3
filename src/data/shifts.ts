// Shift definitions for the virtual hospital. Four beds, one nurse, competing
// priorities. Acuity and handover text are part of the shift brief and carry the
// same draft status as the scenarios they point at.
import type { ShiftDefinition } from '../engine/hospital';

export const WARD_SHIFT: ShiftDefinition = {
  id: 'shift-ward-4beds',
  title: 'Ward shift — four beds',
  titleAr: 'شيفت عنبر — أربعة أسرّة',
  minutes: 90,
  brief:
    'You are the nurse for four patients. Two are unstable. You have 90 simulated minutes, one pair of hands and a handover sheet. See the sickest first, act, document, and escalate.',
  competencyIds: ['assessment', 'clinical-judgment', 'emergency-response', 'patient-safety', 'communication'],
  governance: {
    source: 'Composed from the app scenarios (DKA, hypoglycaemia, sepsis, postpartum haemorrhage) and their lessons',
    reviewStatus: 'draft',
    version: '0.1.0',
    note: 'The order of the beds is a teaching exercise; the shift brief states acuity and the report scores against it.',
  },
  patients: [
    {
      id: 'bed-1-dka',
      scenarioId: 'vp-dka-deterioration',
      bed: 'Bed 1',
      label: 'DKA, drowsy, breathing deep',
      acuity: 1,
      handoff: 'Type 1 diabetes, stopped insulin, vomiting for two days. Drowsy and breathing deep.',
    },
    {
      id: 'bed-2-pph',
      scenarioId: 'vp-postpartum-haemorrhage',
      bed: 'Bed 2',
      label: 'Postpartum, heavy bleeding',
      acuity: 1,
      handoff: 'Delivered 30 minutes ago, bleeding heavily, uterus boggy.',
    },
    {
      id: 'bed-3-sepsis',
      scenarioId: 'vp-sepsis',
      bed: 'Bed 3',
      label: 'Confused, fast breathing, low pressure',
      acuity: 2,
      handoff: 'Urinary infection, catheter ten days, confused overnight.',
    },
    {
      id: 'bed-4-hypo',
      scenarioId: 'vp-hypoglycaemia',
      bed: 'Bed 4',
      label: 'Sweating and shaky after insulin',
      acuity: 3,
      handoff: 'Ate little at breakfast, sweaty and shaky an hour after insulin.',
    },
  ],
};

export const SHIFTS: ShiftDefinition[] = [WARD_SHIFT];
