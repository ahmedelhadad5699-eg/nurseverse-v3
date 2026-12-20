// NurseVerse V3 — specialty track INDEX (metadata only).
//
// Bundle split: the full tracks in src/data/specialties.ts carry every
// lesson body, quiz question and flashcard (~348 KB of source). Metro
// hoists any module shared by several lazy screens into the entry
// bundle, so while notifications / community / forum / owner / library /
// doctor-channels / the tracks list all imported SPECIALTY_TRACKS just
// for names and counts, the whole library shipped in AppEntry.
// This index carries only what those screens render; the full tracks
// are now imported by SpecialtyDetailScreen alone and ship in its lazy
// chunk. specialtyIndex.test.ts pins every field here to the real
// tracks, so the index can never drift from the content.

export interface SpecialtyLessonMeta {
  id: string;
  title: string;
  level: number;
  durationMin: number;
  sectionCount: number;
}

export interface SpecialtyQuizMeta {
  id: string;
  title: string;
  questionCount: number;
}

export interface SpecialtyTrackMeta {
  id: string;
  name: string;
  nameAr: string;
  tagline: string;
  taglineAr: string;
  description: string;
  standards: string[];
  lessonCount: number;
  quizCount: number;
  deckCount: number;
  cardCount: number;
  questionCount: number;
  lessons: SpecialtyLessonMeta[];
  quizSets: SpecialtyQuizMeta[];
}

export const SPECIALTY_TRACK_INDEX: SpecialtyTrackMeta[] = [
  {
    "id": "icu",
    "name": "Critical Care (ICU)",
    "nameAr": "العناية المركزة",
    "tagline": "Care for the sickest patients, minute by minute",
    "taglineAr": "رعاية أشد المرضى خطورة، دقيقة بدقيقة",
    "description": "Critical care nursing is the continuous assessment and support of patients with life-threatening illness or injury. The ICU nurse watches trends, not single numbers: a falling blood pressure with a rising heart rate, a falling urine output, a change in consciousness. This track is the front door to the full ICU pathway below: 51 real lessons in 7 stages — recognise and respond, airway and ventilation, circulation, shock and sepsis, cardiac arrest, brain and metabolic emergencies, trauma, and ICU daily care with family and mastery — with simulations, quizzes and flashcards linked at every stage.",
    "standards": [
      "NCLEX",
      "QSEN",
      "ICN",
      "WHO"
    ],
    "lessonCount": 2,
    "quizCount": 1,
    "deckCount": 1,
    "cardCount": 6,
    "questionCount": 10,
    "lessons": [
      {
        "id": "icu-01",
        "title": "ABCDE Assessment in Critical Care",
        "level": 14,
        "durationMin": 18,
        "sectionCount": 6
      },
      {
        "id": "icu-02",
        "title": "Mechanical Ventilation Basics for Nurses",
        "level": 14,
        "durationMin": 20,
        "sectionCount": 6
      }
    ],
    "quizSets": [
      {
        "id": "icu-quiz-01",
        "title": "Critical Care Quiz",
        "questionCount": 10
      }
    ]
  },
  {
    "id": "emerg",
    "name": "Emergency",
    "nameAr": "الطوارئ",
    "tagline": "First minutes, right priorities",
    "taglineAr": "الدقائق الأولى والأولويات الصحيحة",
    "description": "Emergency nursing is rapid assessment, triage and stabilisation when minutes matter. The emergency nurse sorts patients by urgency, recognises shock and deterioration early, and acts in a team under pressure. This track covers triage systems and the recognition and first response to shock. This track is the front door to the full pathway below: 53 real lessons in 8 stages, with quizzes and flashcards linked at every stage.",
    "standards": [
      "NCLEX",
      "QSEN",
      "ICN",
      "WHO"
    ],
    "lessonCount": 2,
    "quizCount": 1,
    "deckCount": 1,
    "cardCount": 6,
    "questionCount": 10,
    "lessons": [
      {
        "id": "emerg-01",
        "title": "Triage: Sorting Patients by Priority",
        "level": 14,
        "durationMin": 16,
        "sectionCount": 6
      },
      {
        "id": "emerg-02",
        "title": "Shock: Recognition and First Response",
        "level": 14,
        "durationMin": 18,
        "sectionCount": 4
      }
    ],
    "quizSets": [
      {
        "id": "emerg-quiz-01",
        "title": "Emergency Quiz",
        "questionCount": 10
      }
    ]
  },
  {
    "id": "peds",
    "name": "Pediatrics",
    "nameAr": "طب الأطفال",
    "tagline": "Small patients, different rules",
    "taglineAr": "مرضى صغار وقواعد مختلفة",
    "description": "Children are not small adults: their airways, vital signs, fluid needs and drug doses all change with age and weight, and their development shapes how they understand illness and pain. The paediatric nurse assesses the child and supports the family. This track covers paediatric assessment and the common problems of fever and dehydration. This track is the front door to the full pathway below: 42 real lessons in 8 stages, with quizzes and flashcards linked at every stage.",
    "standards": [
      "NCLEX",
      "QSEN",
      "ICN",
      "WHO"
    ],
    "lessonCount": 2,
    "quizCount": 1,
    "deckCount": 1,
    "cardCount": 6,
    "questionCount": 10,
    "lessons": [
      {
        "id": "peds-01",
        "title": "Paediatric Assessment: Children Are Not Small Adults",
        "level": 11,
        "durationMin": 17,
        "sectionCount": 4
      },
      {
        "id": "peds-02",
        "title": "Fever and Dehydration in Children",
        "level": 11,
        "durationMin": 16,
        "sectionCount": 4
      }
    ],
    "quizSets": [
      {
        "id": "peds-quiz-01",
        "title": "Pediatrics Quiz",
        "questionCount": 10
      }
    ]
  },
  {
    "id": "ob",
    "name": "Obstetrics & Maternity",
    "nameAr": "التوليد والأمومة",
    "tagline": "Safe birth, supported mothers",
    "taglineAr": "ولادة آمنة وأمهات مدعومات",
    "description": "Maternity nursing supports women through pregnancy, labour, birth and the postnatal period — two patients at once, mother and baby. The maternity nurse knows normal labour, watches for the complications that can turn it dangerous, and supports bonding and breastfeeding. This track covers the stages of normal labour and the leading cause of maternal death worldwide: postpartum haemorrhage. This track is the front door to the full pathway below: 44 real lessons in 8 stages, with quizzes and flashcards linked at every stage.",
    "standards": [
      "NCLEX",
      "QSEN",
      "ICN",
      "WHO"
    ],
    "lessonCount": 2,
    "quizCount": 1,
    "deckCount": 1,
    "cardCount": 6,
    "questionCount": 10,
    "lessons": [
      {
        "id": "ob-01",
        "title": "Normal Labour: Stages and Nursing Support",
        "level": 10,
        "durationMin": 18,
        "sectionCount": 4
      },
      {
        "id": "ob-02",
        "title": "Postpartum Haemorrhage: Recognise and Act",
        "level": 10,
        "durationMin": 18,
        "sectionCount": 4
      }
    ],
    "quizSets": [
      {
        "id": "ob-quiz-01",
        "title": "Obstetrics & Maternity Quiz",
        "questionCount": 10
      }
    ]
  },
  {
    "id": "mh",
    "name": "Mental Health",
    "nameAr": "الصحة النفسية",
    "tagline": "Listen first, judge never",
    "taglineAr": "استمع أولاً ولا تحكم أبداً",
    "description": "Mental health nursing is care for people whose thoughts, feelings or behaviour cause them distress or put them at risk. The mental health nurse builds trust, communicates therapeutically, de-escalates crises and keeps people safe. This track covers therapeutic communication and the assessment of suicide risk with safety planning. This track is the front door to the full pathway below: 42 real lessons in 9 stages, with quizzes and flashcards linked at every stage.",
    "standards": [
      "NCLEX",
      "QSEN",
      "ICN",
      "WHO"
    ],
    "lessonCount": 2,
    "quizCount": 1,
    "deckCount": 1,
    "cardCount": 6,
    "questionCount": 10,
    "lessons": [
      {
        "id": "mh-01",
        "title": "Therapeutic Communication in Mental Health",
        "level": 12,
        "durationMin": 16,
        "sectionCount": 4
      },
      {
        "id": "mh-02",
        "title": "Suicide Risk Assessment and Safety Planning",
        "level": 12,
        "durationMin": 18,
        "sectionCount": 4
      }
    ],
    "quizSets": [
      {
        "id": "mh-quiz-01",
        "title": "Mental Health Quiz",
        "questionCount": 10
      }
    ]
  },
  {
    "id": "comm",
    "name": "Community Health",
    "nameAr": "صحة المجتمع",
    "tagline": "Health where people live",
    "taglineAr": "الصحة حيث يعيش الناس",
    "description": "Community health nursing brings care out of the hospital and into homes, schools and neighbourhoods. The community nurse prevents illness, promotes health, finds people at risk early and links them to care. This track covers immunisation — one of the most effective public health measures — and home visiting with health promotion. This track is the front door to the full pathway below: 42 real lessons in 8 stages, with quizzes and flashcards linked at every stage.",
    "standards": [
      "NCLEX",
      "QSEN",
      "ICN",
      "WHO"
    ],
    "lessonCount": 2,
    "quizCount": 1,
    "deckCount": 1,
    "cardCount": 6,
    "questionCount": 10,
    "lessons": [
      {
        "id": "comm-01",
        "title": "Immunisation: The Nurse’s Role",
        "level": 13,
        "durationMin": 16,
        "sectionCount": 4
      },
      {
        "id": "comm-02",
        "title": "Home Visiting and Health Promotion",
        "level": 13,
        "durationMin": 16,
        "sectionCount": 4
      }
    ],
    "quizSets": [
      {
        "id": "comm-quiz-01",
        "title": "Community Health Quiz",
        "questionCount": 10
      }
    ]
  },
  {
    "id": "surg",
    "name": "Surgery (Perioperative)",
    "nameAr": "الجراحة (ما حول العمليات)",
    "tagline": "Safe care before, during and after the operation",
    "taglineAr": "رعاية آمنة قبل العملية وأثناءها وبعدها",
    "description": "Perioperative nursing follows the patient through the whole surgical journey: preparing them safely, protecting them in theatre, and catching complications early in recovery. This track covers pre-operative assessment and preparation, post-operative monitoring, and wound care with infection prevention. This track is the front door to the full pathway below: 26 real lessons in 7 stages, with quizzes and flashcards linked at every stage.",
    "standards": [
      "QSEN",
      "NCLEX",
      "WHO",
      "ICN"
    ],
    "lessonCount": 2,
    "quizCount": 1,
    "deckCount": 1,
    "cardCount": 6,
    "questionCount": 10,
    "lessons": [
      {
        "id": "surg-01",
        "title": "Pre-Operative Assessment and Preparation",
        "level": 8,
        "durationMin": 18,
        "sectionCount": 5
      },
      {
        "id": "surg-02",
        "title": "Post-Operative Monitoring and Wound Care",
        "level": 8,
        "durationMin": 20,
        "sectionCount": 6
      }
    ],
    "quizSets": [
      {
        "id": "surg-quiz-01",
        "title": "Perioperative Nursing Quiz",
        "questionCount": 10
      }
    ]
  },
  {
    "id": "onc",
    "name": "Oncology",
    "nameAr": "الأورام",
    "tagline": "Safe chemotherapy care and comfort through the journey",
    "taglineAr": "رعاية آمنة للعلاج الكيميائي وراحة طوال الرحلة",
    "description": "Oncology nursing combines treatment safety with human support: understanding cancer basics and staging language, handling chemotherapy safely, spotting dangerous side effects early, and controlling symptoms at every stage including palliative care. This track is the front door to the full pathway below: 22 real lessons in 7 stages, with quizzes and flashcards linked at every stage.",
    "standards": [
      "ICN",
      "QSEN",
      "NCLEX",
      "WHO"
    ],
    "lessonCount": 2,
    "quizCount": 1,
    "deckCount": 1,
    "cardCount": 6,
    "questionCount": 10,
    "lessons": [
      {
        "id": "onc-01",
        "title": "Chemotherapy Safety and Side Effects",
        "level": 15,
        "durationMin": 20,
        "sectionCount": 6
      },
      {
        "id": "onc-02",
        "title": "Palliative Symptom Control and Family Support",
        "level": 15,
        "durationMin": 18,
        "sectionCount": 6
      }
    ],
    "quizSets": [
      {
        "id": "onc-quiz-01",
        "title": "Oncology Nursing Quiz",
        "questionCount": 10
      }
    ]
  },
  {
    "id": "neph",
    "name": "Dialysis & Nephrology",
    "nameAr": "غسيل الكلى وأمراض الكلى",
    "tagline": "Fluids, electrolytes and safe dialysis care",
    "taglineAr": "السوائل والكهارل ورعاية غسيل كلى آمنة",
    "description": "Kidney nursing is balance: fluids, electrolytes, acid–base and the dialysis access that keeps the patient alive. This track covers kidney function basics, haemodialysis and peritoneal dialysis principles, and vascular access care. This track is the front door to the full pathway below: 24 real lessons in 7 stages, with quizzes and flashcards linked at every stage.",
    "standards": [
      "NCLEX",
      "QSEN",
      "ICN",
      "WHO"
    ],
    "lessonCount": 2,
    "quizCount": 1,
    "deckCount": 1,
    "cardCount": 6,
    "questionCount": 10,
    "lessons": [
      {
        "id": "neph-01",
        "title": "Kidney Function, Fluids and Electrolytes",
        "level": 11,
        "durationMin": 18,
        "sectionCount": 5
      },
      {
        "id": "neph-02",
        "title": "Dialysis Principles and Vascular Access Care",
        "level": 11,
        "durationMin": 20,
        "sectionCount": 4
      }
    ],
    "quizSets": [
      {
        "id": "neph-quiz-01",
        "title": "Dialysis & Nephrology Quiz",
        "questionCount": 10
      }
    ]
  },
  {
    "id": "home",
    "name": "Home Care",
    "nameAr": "الرعاية المنزلية",
    "tagline": "Safe care where the patient actually lives",
    "taglineAr": "رعاية آمنة حيث يعيش المريض فعلاً",
    "description": "Home care nursing brings clinical skill into the patient's own environment: assessing safety at home, managing medicines for older adults, supporting family carers, and recognising deterioration outside the hospital. This track is the front door to the full pathway below: 30 real lessons in 8 stages, with quizzes and flashcards linked at every stage.",
    "standards": [
      "WHO",
      "ICN",
      "QSEN",
      "NCLEX"
    ],
    "lessonCount": 2,
    "quizCount": 1,
    "deckCount": 1,
    "cardCount": 6,
    "questionCount": 10,
    "lessons": [
      {
        "id": "home-01",
        "title": "The Safe Home Visit and Medicines Management",
        "level": 13,
        "durationMin": 18,
        "sectionCount": 4
      },
      {
        "id": "home-02",
        "title": "Family Carers and Recognising Deterioration",
        "level": 13,
        "durationMin": 18,
        "sectionCount": 4
      }
    ],
    "quizSets": [
      {
        "id": "home-quiz-01",
        "title": "Home Care Nursing Quiz",
        "questionCount": 10
      }
    ]
  }
];
