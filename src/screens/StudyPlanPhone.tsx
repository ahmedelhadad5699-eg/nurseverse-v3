import React from 'react';
import StudyPlanSchedule from './StudyPlanSchedule';
import type { StudyPlanScheduleProps } from './StudyPlanSchedule';

/**
 * Study Plan phone entry point. The schedule presentation is now one
 * responsive native layout (see StudyPlanSchedule): stacked day cards
 * on phone, a two-column grid on tablet and a seven-column table on
 * desktop — no pictured canvas shrinking text, no seven-across day
 * chips with colour-only dots. Props/data/callbacks are unchanged.
 */
export default function StudyPlanPhone(p: StudyPlanScheduleProps) {
  return <StudyPlanSchedule {...p} />;
}
