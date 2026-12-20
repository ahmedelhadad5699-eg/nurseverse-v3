// NurseVerse V3 — ICU pathway (owner directive 2026-12-11: develop the
// ICU pathway). The ICU specialty track itself holds 2 lessons; the real
// critical-care curriculum is Level 14 (Emergency, Trauma & Critical
// Care). This module orders every Level-14 lesson plus the 2 ICU track
// lessons into 7 clinical stages so the learner sees one pathway with
// real progress instead of a 2-lesson island. Titles are pinned to
// LESSON_INDEX by icuPathway.test.ts; no new lesson ids are created, so
// curriculum counts (718 + 33 = 751 openable) are untouched.
// English first, Arabic underneath. General nursing education only.

export interface IcuPathwayLesson {
  id: string;
  title: string;
}

export interface IcuPathwayStage {
  id: string;
  title: string;
  titleAr: string;
  goal: string;
  goalAr: string;
  lessons: IcuPathwayLesson[];
}

export const ICU_PATHWAY_STAGES: IcuPathwayStage[] = [
  {
    id: "recognise",
    title: "1 · Recognise & Respond",
    titleAr: "التعرّف والاستجابة",
    goal: "Spot deterioration early, assess ABCDE in order, and escalate before arrest.",
    goalAr: "اكتشف التدهور مبكراً وقيّم ABCDE بالترتيب وصعّد قبل التوقف.",
    lessons: [
      { id: "icu-01", title: "ABCDE Assessment in Critical Care" },
      { id: "NV-L14-004", title: "The Primary Survey: The ABCDE Approach" },
      { id: "NV-L14-001", title: "Triage: The Manchester System" },
      { id: "NV-L14-002", title: "Triage: The Emergency Severity Index" },
      { id: "NV-L14-026", title: "Acute Respiratory Distress: Assessment and Oxygen Therapy" },
      { id: "NV-L14-044", title: "Handover and Communication in Emergency and Critical Care" },
    ],
  },
  {
    id: "airway",
    title: "2 · Airway & Ventilation",
    titleAr: "مجرى الهواء والتنفس الصناعي",
    goal: "Keep the airway open, support breathing, and prevent ventilator harm.",
    goalAr: "حافظ على مجرى الهواء وادعم التنفس وامنع ضرر جهاز التنفس.",
    lessons: [
      { id: "icu-02", title: "Mechanical Ventilation Basics for Nurses" },
      { id: "NV-L14-005", title: "Airway Management: Assessment, Positioning and Adjuncts" },
      { id: "NV-L14-006", title: "Suctioning: Oropharyngeal, Nasopharyngeal and Endotracheal Techniques" },
      { id: "NV-L14-027", title: "Non-Invasive Ventilation: CPAP and BiPAP in Acute Care" },
      { id: "NV-L14-028", title: "Mechanical Ventilation Basics for the Critical Care Nurse" },
      { id: "NV-L14-021", title: "Chest Trauma: Pneumothorax and Haemothorax" },
      { id: "NV-L14-022", title: "Chest Drains: Insertion Support, Management and Removal" },
      { id: "NV-L14-042", title: "Drowning and Near-Drowning: Emergency Care" },
    ],
  },
  {
    id: "circulation",
    title: "3 · Circulation, Shock & Sepsis",
    titleAr: "الدورة والصدمة والإنتان",
    goal: "Recognise shock type, restore perfusion, and act in the first hour of sepsis.",
    goalAr: "تعرّف على نوع الصدمة واستعد التروية وتحرّك في الساعة الأولى للإنتان.",
    lessons: [
      { id: "crit-01", title: "Shock Recognition: Types & First Response" },
      { id: "NV-L14-012", title: "Shock: Recognition and the Four Categories" },
      { id: "NV-L14-013", title: "Hypovolaemic Shock: Causes, Assessment and Resuscitation" },
      { id: "NV-L14-014", title: "Cardiogenic Shock: Assessment and Management" },
      { id: "NV-L14-015", title: "Septic Shock: Early Recognition and the Sepsis Bundle" },
      { id: "NV-L14-017", title: "Sepsis Bundles and Early Goal-Directed Care" },
      { id: "NV-L14-016", title: "Anaphylactic Shock and Anaphylaxis Management" },
      { id: "NV-L14-029", title: "Vasopressors and Inotropes: Indications and Titration" },
      { id: "NV-L14-030", title: "Invasive Monitoring: Arterial Lines" },
      { id: "NV-L14-031", title: "Central Venous Access: Care, Complications and Line Safety" },
      { id: "NV-L14-039", title: "Fluid Resuscitation: Crystalloids, Colloids and Balanced Strategies" },
      { id: "NV-L14-040", title: "Blood Transfusion in Emergency and Critical Care" },
    ],
  },
  {
    id: "arrest",
    title: "4 · Cardiac Arrest & Heart",
    titleAr: "توقف القلب والقلب",
    goal: "High-quality CPR, rhythms, defibrillation and post-resuscitation care.",
    goalAr: "إنعاش عالي الجودة والنظم وإزالة الرجفان ورعاية ما بعد الإنعاش.",
    lessons: [
      { id: "NV-L14-007", title: "Basic Life Support: High-Quality CPR and AED Use" },
      { id: "NV-L14-008", title: "Advanced Life Support: Algorithms and Team Roles" },
      { id: "NV-L14-009", title: "Defibrillation: Principles, Safety and Post-Shock Care" },
      { id: "NV-L14-010", title: "ECG Rhythm Recognition in Emergencies" },
      { id: "NV-L14-011", title: "Cardiac Arrest Rhythms: VF, VT, PEA and Asystole" },
      { id: "NV-L14-032", title: "Acute Coronary Syndromes in the Emergency Department" },
      { id: "NV-L14-047", title: "Post-Resuscitation Care: Targeted Temperature Management, Prognostication and Family Communication" },
    ],
  },
  {
    id: "neuro",
    title: "5 · Brain, Metabolic & Kidney",
    titleAr: "الدماغ والأيض والكلى",
    goal: "Protect the brain and correct the metabolic emergencies that mimic it.",
    goalAr: "احمِ الدماغ وصحّح طوارئ الأيض التي تقلّده.",
    lessons: [
      { id: "NV-L14-020", title: "Head Injury: Assessment and Raised Intracranial Pressure" },
      { id: "NV-L14-033", title: "Acute Stroke: Recognition, Thrombolysis and Emergency Care" },
      { id: "NV-L14-035", title: "Status Epilepticus: Emergency Assessment and Management" },
      { id: "NV-L14-037", title: "ICU Delirium: Prevention, Assessment and Management" },
      { id: "NV-L14-038", title: "Sedation and Analgesia in Critical Care" },
      { id: "NV-L14-034", title: "Diabetic Emergencies: DKA and Hypoglycaemia in Acute Care" },
      { id: "NV-L14-036", title: "Acute Kidney Injury in Critical Care" },
      { id: "NV-L14-024", title: "Poisoning and Overdose: Assessment and Decontamination" },
      { id: "NV-L14-025", title: "Opioid Overdose: Recognition and Naloxone Administration" },
    ],
  },
  {
    id: "trauma",
    title: "6 · Trauma & Environmental",
    titleAr: "الإصابات والبيئة",
    goal: "Primary survey, haemorrhage control, burns and temperature emergencies.",
    goalAr: "المسح الأولي والسيطرة على النزيف والحروق وطوارئ الحرارة.",
    lessons: [
      { id: "NV-L14-018", title: "Major Trauma: The Primary and Secondary Survey" },
      { id: "NV-L14-019", title: "Haemorrhage Control: Direct Pressure, Tourniquets and Massive Transfusion" },
      { id: "NV-L14-023", title: "Burns: Assessment, TBSA Estimation and Fluid Resuscitation" },
      { id: "NV-L14-041", title: "Hypothermia and Hyperthermia Emergencies" },
      { id: "NV-L14-003", title: "Mass Casualty Triage: The START System" },
      { id: "NV-L14-046", title: "Major Incident and Disaster Response: Command, Surge and Hospital Preparedness" },
    ],
  },
  {
    id: "mastery",
    title: "7 · ICU Daily Care, Family & Mastery",
    titleAr: "الرعاية اليومية والأسرة والإتقان",
    goal: "Handover, end-of-life care, integrated cases and exam synthesis.",
    goalAr: "التسليم ورعاية نهاية الحياة والحالات المتكاملة وتوليف الامتحان.",
    lessons: [
      { id: "NV-L14-043", title: "End-of-Life Care in Critical Care" },
      { id: "NV-L14-045", title: "Clinical Integration and Case Synthesis in Emergency and Critical Care" },
      { id: "NV-L14-048", title: "Emergency and Critical Care Review, Exam Preparation and Safety Synthesis" },
    ],
  },
];

export const ICU_PATHWAY_LESSON_IDS: string[] = ICU_PATHWAY_STAGES.flatMap((s) =>
  s.lessons.map((l) => l.id),
);

/** First not-yet-completed pathway lesson, or undefined when all done. */
export function nextIcuLesson(
  isComplete: (lessonId: string) => boolean,
): IcuPathwayLesson | undefined {
  for (const stage of ICU_PATHWAY_STAGES) {
    for (const lesson of stage.lessons) {
      if (!isComplete(lesson.id)) return lesson;
    }
  }
  return undefined;
}
