// NurseVerse V3 — full specialty pathways (owner directive 2026-12-11:
// complete all 10 specialty tracks with full lessons and content).
// ICU already had its pathway (icuPathway.ts, 51 lessons); this module
// gives the other 9 tracks the same treatment: staged pathways built
// ONLY from real published lessons (the track's own 2 specialty lessons
// plus the matching curriculum level / related lessons), so no new
// lesson ids are created and curriculum counts (718 + 33 = 751
// openable) are untouched. Titles are pinned to LESSON_INDEX by
// specialtyPathways.test.ts. English first, Arabic underneath.
// General nursing education only; no invented doses or statistics.

export interface SpecialtyPathwayLesson {
  id: string;
  title: string;
}

export interface SpecialtyPathwayStage {
  id: string;
  title: string;
  titleAr: string;
  goal: string;
  goalAr: string;
  lessons: SpecialtyPathwayLesson[];
}

export interface SpecialtyPathway {
  trackId: string;
  name: string;
  nameAr: string;
  stages: SpecialtyPathwayStage[];
}

export const SPECIALTY_PATHWAYS: Record<string, SpecialtyPathway> = {
  "emerg": {
    "trackId": "emerg",
    "name": "Emergency Pathway",
    "nameAr": "مسار الطوارئ",
    "stages": [
      {
        "id": "triage",
        "title": "1 · Triage & Primary Survey",
        "titleAr": "الفرز والمسح الأولي",
        "goal": "Sort by priority and run ABCDE before anything else.",
        "goalAr": "رتّب حسب الأولوية ونفّذ ABCDE قبل أي شيء.",
        "lessons": [
          {
            "id": "emerg-01",
            "title": "Triage: Sorting Patients by Priority"
          },
          {
            "id": "NV-L14-001",
            "title": "Triage: The Manchester System"
          },
          {
            "id": "NV-L14-002",
            "title": "Triage: The Emergency Severity Index"
          },
          {
            "id": "NV-L14-003",
            "title": "Mass Casualty Triage: The START System"
          },
          {
            "id": "NV-L14-004",
            "title": "The Primary Survey: The ABCDE Approach"
          },
          {
            "id": "NV-L14-005",
            "title": "Airway Management: Assessment, Positioning and Adjuncts"
          },
          {
            "id": "NV-L14-006",
            "title": "Suctioning: Oropharyngeal, Nasopharyngeal and Endotracheal Techniques"
          }
        ]
      },
      {
        "id": "arrest",
        "title": "2 · Cardiac Arrest & Rhythms",
        "titleAr": "توقف القلب والنظم",
        "goal": "High-quality CPR, defibrillation and rhythm recognition.",
        "goalAr": "إنعاش عالي الجودة وإزالة رجفان وتعرّف على النظم.",
        "lessons": [
          {
            "id": "NV-L14-007",
            "title": "Basic Life Support: High-Quality CPR and AED Use"
          },
          {
            "id": "NV-L14-008",
            "title": "Advanced Life Support: Algorithms and Team Roles"
          },
          {
            "id": "NV-L14-009",
            "title": "Defibrillation: Principles, Safety and Post-Shock Care"
          },
          {
            "id": "NV-L14-010",
            "title": "ECG Rhythm Recognition in Emergencies"
          },
          {
            "id": "NV-L14-011",
            "title": "Cardiac Arrest Rhythms: VF, VT, PEA and Asystole"
          }
        ]
      },
      {
        "id": "shock",
        "title": "3 · Shock & Sepsis",
        "titleAr": "الصدمة والإنتان",
        "goal": "Recognise shock type and act in the first hour.",
        "goalAr": "تعرّف على نوع الصدمة وتحرّك في الساعة الأولى.",
        "lessons": [
          {
            "id": "emerg-02",
            "title": "Shock: Recognition and First Response"
          },
          {
            "id": "crit-01",
            "title": "Shock Recognition: Types & First Response"
          },
          {
            "id": "crit-03",
            "title": "Sepsis Basics: Recognition & the First Hour"
          },
          {
            "id": "NV-L14-012",
            "title": "Shock: Recognition and the Four Categories"
          },
          {
            "id": "NV-L14-013",
            "title": "Hypovolaemic Shock: Causes, Assessment and Resuscitation"
          },
          {
            "id": "NV-L14-014",
            "title": "Cardiogenic Shock: Assessment and Management"
          },
          {
            "id": "NV-L14-015",
            "title": "Septic Shock: Early Recognition and the Sepsis Bundle"
          },
          {
            "id": "NV-L14-016",
            "title": "Anaphylactic Shock and Anaphylaxis Management"
          },
          {
            "id": "NV-L14-017",
            "title": "Sepsis Bundles and Early Goal-Directed Care"
          }
        ]
      },
      {
        "id": "trauma",
        "title": "4 · Trauma & Haemorrhage",
        "titleAr": "الإصابات والنزيف",
        "goal": "Primary and secondary survey, bleeding control, head and chest trauma.",
        "goalAr": "المسح الأولي والثانوي والتحكم بالنزيف وإصابات الرأس والصدر.",
        "lessons": [
          {
            "id": "NV-L14-018",
            "title": "Major Trauma: The Primary and Secondary Survey"
          },
          {
            "id": "NV-L14-019",
            "title": "Haemorrhage Control: Direct Pressure, Tourniquets and Massive Transfusion"
          },
          {
            "id": "NV-L14-020",
            "title": "Head Injury: Assessment and Raised Intracranial Pressure"
          },
          {
            "id": "NV-L14-021",
            "title": "Chest Trauma: Pneumothorax and Haemothorax"
          },
          {
            "id": "NV-L14-022",
            "title": "Chest Drains: Insertion Support, Management and Removal"
          },
          {
            "id": "NV-L14-023",
            "title": "Burns: Assessment, TBSA Estimation and Fluid Resuscitation"
          }
        ]
      },
      {
        "id": "tox",
        "title": "5 · Poisoning & Overdose",
        "titleAr": "التسمم والجرعة الزائدة",
        "goal": "Assess, decontaminate and reverse opioid overdose.",
        "goalAr": "قيّم وأزل التلوث واعكس جرعة الأفيون الزائدة.",
        "lessons": [
          {
            "id": "NV-L14-024",
            "title": "Poisoning and Overdose: Assessment and Decontamination"
          },
          {
            "id": "NV-L14-025",
            "title": "Opioid Overdose: Recognition and Naloxone Administration"
          }
        ]
      },
      {
        "id": "medical",
        "title": "6 · Medical Emergencies",
        "titleAr": "الطوارئ الباطنية",
        "goal": "Respiratory distress, ACS, stroke, diabetic and seizure emergencies.",
        "goalAr": "ضيق التنفس ومتلازمة الشريان التاجي والسكتة وطوارئ السكر والتشنجات.",
        "lessons": [
          {
            "id": "NV-L14-026",
            "title": "Acute Respiratory Distress: Assessment and Oxygen Therapy"
          },
          {
            "id": "NV-L14-027",
            "title": "Non-Invasive Ventilation: CPAP and BiPAP in Acute Care"
          },
          {
            "id": "NV-L14-028",
            "title": "Mechanical Ventilation Basics for the Critical Care Nurse"
          },
          {
            "id": "NV-L14-032",
            "title": "Acute Coronary Syndromes in the Emergency Department"
          },
          {
            "id": "NV-L14-033",
            "title": "Acute Stroke: Recognition, Thrombolysis and Emergency Care"
          },
          {
            "id": "NV-L14-034",
            "title": "Diabetic Emergencies: DKA and Hypoglycaemia in Acute Care"
          },
          {
            "id": "NV-L14-035",
            "title": "Status Epilepticus: Emergency Assessment and Management"
          },
          {
            "id": "NV-L14-036",
            "title": "Acute Kidney Injury in Critical Care"
          },
          {
            "id": "crit-02",
            "title": "DKA: Diabetic Ketoacidosis"
          }
        ]
      },
      {
        "id": "support",
        "title": "7 · Resuscitation Support",
        "titleAr": "دعم الإنعاش",
        "goal": "Vasopressors, lines, fluids, transfusion and temperature emergencies.",
        "goalAr": "رافعات الضغط والخطوط والسوائل ونقل الدم وطوارئ الحرارة.",
        "lessons": [
          {
            "id": "NV-L14-029",
            "title": "Vasopressors and Inotropes: Indications and Titration"
          },
          {
            "id": "NV-L14-030",
            "title": "Invasive Monitoring: Arterial Lines"
          },
          {
            "id": "NV-L14-031",
            "title": "Central Venous Access: Care, Complications and Line Safety"
          },
          {
            "id": "NV-L14-037",
            "title": "ICU Delirium: Prevention, Assessment and Management"
          },
          {
            "id": "NV-L14-038",
            "title": "Sedation and Analgesia in Critical Care"
          },
          {
            "id": "NV-L14-039",
            "title": "Fluid Resuscitation: Crystalloids, Colloids and Balanced Strategies"
          },
          {
            "id": "NV-L14-040",
            "title": "Blood Transfusion in Emergency and Critical Care"
          },
          {
            "id": "NV-L14-041",
            "title": "Hypothermia and Hyperthermia Emergencies"
          },
          {
            "id": "NV-L14-042",
            "title": "Drowning and Near-Drowning: Emergency Care"
          }
        ]
      },
      {
        "id": "mastery",
        "title": "8 · Disaster, Handover & Mastery",
        "titleAr": "الكوارث والتسليم والإتقان",
        "goal": "Major incidents, post-resuscitation care, handover and synthesis.",
        "goalAr": "الحوادث الكبرى ورعاية ما بعد الإنعاش والتسليم والتكامل.",
        "lessons": [
          {
            "id": "NV-L14-043",
            "title": "End-of-Life Care in Critical Care"
          },
          {
            "id": "NV-L14-044",
            "title": "Handover and Communication in Emergency and Critical Care"
          },
          {
            "id": "NV-L14-046",
            "title": "Major Incident and Disaster Response: Command, Surge and Hospital Preparedness"
          },
          {
            "id": "NV-L14-047",
            "title": "Post-Resuscitation Care: Targeted Temperature Management, Prognostication and Family Communication"
          },
          {
            "id": "NV-L14-045",
            "title": "Clinical Integration and Case Synthesis in Emergency and Critical Care"
          },
          {
            "id": "NV-L14-048",
            "title": "Emergency and Critical Care Review, Exam Preparation and Safety Synthesis"
          }
        ]
      }
    ]
  },
  "peds": {
    "trackId": "peds",
    "name": "Pediatrics Pathway",
    "nameAr": "مسار الأطفال",
    "stages": [
      {
        "id": "growth",
        "title": "1 · Growth & Development",
        "titleAr": "النمو والتطور",
        "goal": "Know normal development from infancy to adolescence.",
        "goalAr": "اعرف التطور الطبيعي من الرضاعة للمراهقة.",
        "lessons": [
          {
            "id": "NV-L11-001",
            "title": "Growth and Development: The Infant from Birth to Twelve Months"
          },
          {
            "id": "NV-L11-002",
            "title": "Growth and Development: The Toddler from One to Three Years"
          },
          {
            "id": "NV-L11-003",
            "title": "Growth and Development: The Preschool Child from Three to Five Years"
          },
          {
            "id": "NV-L11-004",
            "title": "Growth and Development: The School-Age Child from Six to Twelve Years"
          },
          {
            "id": "NV-L11-005",
            "title": "Adolescent Growth and Development: Puberty and Identity"
          }
        ]
      },
      {
        "id": "assess",
        "title": "2 · Assessment & Medication Safety",
        "titleAr": "التقييم وأمان الدواء",
        "goal": "Paediatric vitals, assessment and weight-based dosing safety.",
        "goalAr": "علامات الأطفال والتقييم وأمان الجرعة بالوزن.",
        "lessons": [
          {
            "id": "peds-01",
            "title": "Paediatric Assessment: Children Are Not Small Adults"
          },
          {
            "id": "NV-L11-006",
            "title": "Paediatric Vital Signs: Normal Ranges and Measurement"
          },
          {
            "id": "NV-L11-007",
            "title": "Paediatric Health Assessment: History and Physical Examination"
          },
          {
            "id": "NV-L11-008",
            "title": "Paediatric Medication Calculations and Safe Administration"
          },
          {
            "id": "NV-L11-009",
            "title": "Medication Safety in Children: Weight-Based Dosing and Double Checks"
          },
          {
            "id": "NV-L11-038",
            "title": "Discharge Planning and Health Promotion for Children and Families"
          }
        ]
      },
      {
        "id": "infect",
        "title": "3 · Infection, Fever & Fluids",
        "titleAr": "العدوى والحمى والسوائل",
        "goal": "Immunisation, common infections, fever, dehydration and fluids.",
        "goalAr": "التطعيم والعدوى الشائعة والحمى والجفاف والسوائل.",
        "lessons": [
          {
            "id": "peds-02",
            "title": "Fever and Dehydration in Children"
          },
          {
            "id": "NV-L11-010",
            "title": "The Childhood Immunisation Schedule and Vaccine Counselling"
          },
          {
            "id": "NV-L11-011",
            "title": "Common Childhood Infections: Recognition and Nursing Care"
          },
          {
            "id": "NV-L11-012",
            "title": "Asthma in Children: Assessment and Management"
          },
          {
            "id": "NV-L11-013",
            "title": "Dehydration and Gastroenteritis in Children"
          },
          {
            "id": "NV-L11-023",
            "title": "Paediatric Emergencies: The Acutely Unwell Child"
          },
          {
            "id": "NV-L11-024",
            "title": "Respiratory Emergencies in Children: Croup and Bronchiolitis"
          }
        ]
      },
      {
        "id": "chronic",
        "title": "4 · Chronic Conditions",
        "titleAr": "الحالات المزمنة",
        "goal": "Asthma, heart disease, diabetes, cystic fibrosis and childhood cancer.",
        "goalAr": "الربو وأمراض القلب والسكر والتليف الكيسي وسرطان الأطفال.",
        "lessons": [
          {
            "id": "NV-L11-014",
            "title": "Congenital Heart Disease in Children: An Overview"
          },
          {
            "id": "NV-L11-015",
            "title": "Type 1 Diabetes in Children and Adolescents"
          },
          {
            "id": "NV-L11-027",
            "title": "Failure to Thrive: Assessment and Nursing Care"
          },
          {
            "id": "NV-L11-028",
            "title": "Chronic Illness in Childhood: Supporting the Child and Family"
          },
          {
            "id": "NV-L11-029",
            "title": "Cystic Fibrosis in Children: Care and Airway Clearance"
          }
        ]
      },
      {
        "id": "pain",
        "title": "5 · Pain, Family & Safeguarding",
        "titleAr": "الألم والأسرة والحماية",
        "goal": "Pain scales, family-centred care and child safeguarding.",
        "goalAr": "مقاييس الألم والرعاية المتمركزة حول الأسرة وحماية الطفل.",
        "lessons": [
          {
            "id": "NV-L11-016",
            "title": "Febrile Seizures: Recognition and Parent Education"
          },
          {
            "id": "NV-L11-017",
            "title": "Pain Assessment in Children: FLACC and Wong-Baker Scales"
          },
          {
            "id": "NV-L11-018",
            "title": "Pain Management in Children: Pharmacological and Non-Pharmacological Approaches"
          },
          {
            "id": "NV-L11-019",
            "title": "Caring for the Hospitalised Child: Family-Centred Care"
          }
        ]
      },
      {
        "id": "adol",
        "title": "6 · Adolescent Health",
        "titleAr": "صحة المراهقين",
        "goal": "Mental health, risk behaviours and communication by stage.",
        "goalAr": "الصحة النفسية وسلوكيات الخطر والتواصل حسب المرحلة.",
        "lessons": [
          {
            "id": "NV-L11-020",
            "title": "Child Safeguarding: Recognising Abuse and Neglect"
          },
          {
            "id": "NV-L11-021",
            "title": "Adolescent Mental Health: Anxiety, Depression and Self-Harm"
          },
          {
            "id": "NV-L11-031",
            "title": "Paediatric Surgical Care: Preoperative and Postoperative Nursing"
          },
          {
            "id": "NV-L11-032",
            "title": "Communicating with Children at Different Developmental Stages"
          }
        ]
      },
      {
        "id": "emerg",
        "title": "7 · Paediatric Emergencies",
        "titleAr": "طوارئ الأطفال",
        "goal": "The acutely unwell child, croup, seizures and anaphylaxis.",
        "goalAr": "الطفل المريض بشدة والخناق والتشنجات والحساسية المفرطة.",
        "lessons": [
          {
            "id": "NV-L11-022",
            "title": "Risk Behaviours in Adolescence: Substance Use and Sexual Health"
          },
          {
            "id": "NV-L11-034",
            "title": "The Dying Child: Palliative Care and Family Support"
          },
          {
            "id": "NV-L11-035",
            "title": "Accidental Injury Prevention in Childhood"
          }
        ]
      },
      {
        "id": "mastery",
        "title": "8 · Surgery, Palliative & Mastery",
        "titleAr": "الجراحة والرعاية التلطيفية والإتقان",
        "goal": "Surgical care, play therapy, dying child, discharge and synthesis.",
        "goalAr": "الرعاية الجراحية والعلاج باللعب والطفل المحتضر والخروج والتكامل.",
        "lessons": [
          {
            "id": "NV-L11-025",
            "title": "Paediatric Fluid and Electrolyte Balance"
          },
          {
            "id": "NV-L11-026",
            "title": "Nutritional Needs and Feeding Difficulties in Childhood"
          },
          {
            "id": "NV-L11-030",
            "title": "Childhood Cancer: An Introduction to Nursing Care"
          },
          {
            "id": "NV-L11-033",
            "title": "Play as Therapy: Supporting Development in Hospital"
          },
          {
            "id": "NV-L11-036",
            "title": "Epilepsy in Children: Seizure Care and Safety"
          },
          {
            "id": "NV-L11-037",
            "title": "Allergic Reactions and Anaphylaxis in Children"
          },
          {
            "id": "NV-L11-039",
            "title": "Clinical Integration and Case Synthesis in Pediatric and Adolescent Nursing"
          },
          {
            "id": "NV-L11-040",
            "title": "Pediatric Review, Exam Preparation and Safety Synthesis"
          }
        ]
      }
    ]
  },
  "ob": {
    "trackId": "ob",
    "name": "Obstetrics & Maternity Pathway",
    "nameAr": "مسار التوليد والأمومة",
    "stages": [
      {
        "id": "found",
        "title": "1 · Reproductive Foundations",
        "titleAr": "أساسيات الجهاز التناسلي",
        "goal": "Anatomy, menstrual cycle, contraception and infertility.",
        "goalAr": "التشريح والدورة الشهرية ومنع الحمل والعقم.",
        "lessons": [
          {
            "id": "NV-L10-001",
            "title": "Anatomy and Physiology of the Female Reproductive System"
          },
          {
            "id": "NV-L10-002",
            "title": "The Menstrual Cycle and Hormonal Regulation"
          },
          {
            "id": "NV-L10-003",
            "title": "Common Menstrual Disorders: Dysmenorrhoea and Amenorrhoea"
          },
          {
            "id": "NV-L10-004",
            "title": "Polycystic Ovary Syndrome: Assessment and Nursing Care"
          },
          {
            "id": "NV-L10-005",
            "title": "Contraception: Methods, Counselling and Informed Choice"
          },
          {
            "id": "NV-L10-006",
            "title": "Infertility: Causes, Investigations and Supportive Care"
          }
        ]
      },
      {
        "id": "antenatal",
        "title": "2 · Antenatal Care",
        "titleAr": "رعاية ما قبل الولادة",
        "goal": "Pregnancy changes, screening, nutrition and surveillance.",
        "goalAr": "تغيرات الحمل والفحص والتغذية والمتابعة.",
        "lessons": [
          {
            "id": "NV-L10-007",
            "title": "Physiological Changes of Pregnancy by Trimester"
          },
          {
            "id": "NV-L10-008",
            "title": "Antenatal Assessment: History, Examination and Screening"
          },
          {
            "id": "NV-L10-009",
            "title": "Antenatal Screening Tests and Foetal Surveillance"
          },
          {
            "id": "NV-L10-010",
            "title": "Nutrition, Supplements and Health Promotion in Pregnancy"
          }
        ]
      },
      {
        "id": "risk",
        "title": "3 · High-Risk Pregnancy",
        "titleAr": "الحمل عالي الخطورة",
        "goal": "Hypertension, pre-eclampsia, diabetes and antepartum haemorrhage.",
        "goalAr": "ارتفاع الضغط وتسمم الحمل والسكر ونزيف ما قبل الولادة.",
        "lessons": [
          {
            "id": "NV-L10-011",
            "title": "Gestational Hypertension and Chronic Hypertension in Pregnancy"
          },
          {
            "id": "NV-L10-012",
            "title": "Pre-eclampsia: Recognition, Assessment and Management"
          },
          {
            "id": "NV-L10-013",
            "title": "Eclampsia and HELLP Syndrome: Emergency Nursing Care"
          },
          {
            "id": "NV-L10-014",
            "title": "Gestational Diabetes Mellitus: Screening and Management"
          },
          {
            "id": "NV-L10-015",
            "title": "Antepartum Haemorrhage: Placenta Praevia and Abruption"
          }
        ]
      },
      {
        "id": "labour",
        "title": "4 · Labour & Birth",
        "titleAr": "المخاض والولادة",
        "goal": "Stages of labour, pain relief, fetal monitoring and birth.",
        "goalAr": "مراحل المخاض وتسكين الألم ومراقبة الجنين والولادة.",
        "lessons": [
          {
            "id": "ob-01",
            "title": "Normal Labour: Stages and Nursing Support"
          },
          {
            "id": "NV-L10-016",
            "title": "Stages of Labour: Physiology and Nursing Support"
          },
          {
            "id": "NV-L10-017",
            "title": "Pain Management in Labour: Non-Pharmacological and Pharmacological Approaches"
          },
          {
            "id": "NV-L10-018",
            "title": "Fetal Monitoring: Interpreting the Cardiotocograph"
          },
          {
            "id": "NV-L10-019",
            "title": "Normal Vaginal Birth: The Role of the Nurse"
          },
          {
            "id": "NV-L10-020",
            "title": "Caesarean Birth: Indications, Preparation and Recovery"
          },
          {
            "id": "NV-L10-039",
            "title": "Discharge Planning and Parent Education for the Newborn"
          }
        ]
      },
      {
        "id": "postpartum",
        "title": "5 · Postpartum Care",
        "titleAr": "رعاية ما بعد الولادة",
        "goal": "Postpartum assessment, haemorrhage, breastfeeding and mood.",
        "goalAr": "تقييم ما بعد الولادة والنزيف والرضاعة والمزاج.",
        "lessons": [
          {
            "id": "ob-02",
            "title": "Postpartum Haemorrhage: Recognise and Act"
          },
          {
            "id": "NV-L10-021",
            "title": "Postpartum Assessment and Care in the First Week"
          },
          {
            "id": "NV-L10-022",
            "title": "Postpartum Haemorrhage: Recognition and Emergency Response"
          },
          {
            "id": "NV-L10-023",
            "title": "Breastfeeding Support and Common Challenges"
          },
          {
            "id": "NV-L10-024",
            "title": "Postpartum Depression: Recognition and Supportive Care"
          },
          {
            "id": "NV-L10-040",
            "title": "Safe Sleep and Sudden Infant Death Syndrome Prevention"
          }
        ]
      },
      {
        "id": "newborn",
        "title": "6 · Newborn Transition",
        "titleAr": "انتقال حديث الولادة",
        "goal": "First breath, APGAR, assessment and thermoregulation.",
        "goalAr": "النفس الأول وAPGAR والتقييم وتنظيم الحرارة.",
        "lessons": [
          {
            "id": "NV-L10-025",
            "title": "Transition to Extrauterine Life: The First Breath"
          },
          {
            "id": "NV-L10-026",
            "title": "APGAR Scoring in the First Minutes"
          },
          {
            "id": "NV-L10-027",
            "title": "Newborn Assessment: A Head-to-Toe Approach"
          },
          {
            "id": "NV-L10-028",
            "title": "Thermoregulation in the Newborn: Preventing Heat Loss"
          }
        ]
      },
      {
        "id": "neonatal",
        "title": "7 · Neonatal Problems",
        "titleAr": "مشاكل حديثي الولادة",
        "goal": "Jaundice, resuscitation, preterm, hypoglycaemia and sepsis.",
        "goalAr": "الصفراء والإنعاش والخدج وهبوط السكر والإنتان.",
        "lessons": [
          {
            "id": "NV-L10-029",
            "title": "Neonatal Jaundice: Assessment and Phototherapy Care"
          },
          {
            "id": "NV-L10-030",
            "title": "Neonatal Resuscitation: Basic Principles and Steps"
          },
          {
            "id": "NV-L10-031",
            "title": "Preterm Birth: Care of the Premature Infant"
          },
          {
            "id": "NV-L10-032",
            "title": "Hypoglycaemia in the Newborn"
          },
          {
            "id": "NV-L10-033",
            "title": "Neonatal Sepsis: Early Signs and Nursing Care"
          }
        ]
      },
      {
        "id": "mastery",
        "title": "8 · Feeding, Discharge & Mastery",
        "titleAr": "التغذية والخروج والإتقان",
        "goal": "Feeding, screening, anomalies, kangaroo care, safe sleep and synthesis.",
        "goalAr": "التغذية والفحص والعيوب ورعاية الكنغر والنوم الآمن والتكامل.",
        "lessons": [
          {
            "id": "NV-L10-034",
            "title": "Formula Feeding and Safe Preparation"
          },
          {
            "id": "NV-L10-035",
            "title": "Newborn Screening Tests and Immunisations at Birth"
          },
          {
            "id": "NV-L10-036",
            "title": "Common Congenital Anomalies: Recognition and Referral"
          },
          {
            "id": "NV-L10-037",
            "title": "Care of the Small-for-Gestational-Age Infant"
          },
          {
            "id": "NV-L10-038",
            "title": "Kangaroo Care and Bonding in the Neonatal Unit"
          },
          {
            "id": "NV-L10-041",
            "title": "Clinical Integration and Case Synthesis in Maternal and Newborn Health"
          },
          {
            "id": "NV-L10-042",
            "title": "Maternal and Newborn Review, Exam Preparation and Safety Synthesis"
          }
        ]
      }
    ]
  },
  "mh": {
    "trackId": "mh",
    "name": "Mental Health Pathway",
    "nameAr": "مسار الصحة النفسية",
    "stages": [
      {
        "id": "relation",
        "title": "1 · Therapeutic Relationship",
        "titleAr": "العلاقة العلاجية",
        "goal": "Communication skills and the mental status examination.",
        "goalAr": "مهارات التواصل وفحص الحالة العقلية.",
        "lessons": [
          {
            "id": "mh-01",
            "title": "Therapeutic Communication in Mental Health"
          },
          {
            "id": "NV-L12-001",
            "title": "The Therapeutic Relationship in Mental Health Nursing"
          },
          {
            "id": "NV-L12-002",
            "title": "Therapeutic Communication: Skills and Techniques"
          },
          {
            "id": "NV-L12-003",
            "title": "The Mental Status Examination: A Structured Approach"
          },
          {
            "id": "NV-L12-037",
            "title": "Dual Diagnosis: Mental Illness and Substance Use Together"
          }
        ]
      },
      {
        "id": "anxiety",
        "title": "2 · Anxiety & Related Disorders",
        "titleAr": "القلق والاضطرابات المرتبطة",
        "goal": "Anxiety, panic, phobias and OCD care.",
        "goalAr": "رعاية القلق والهلع والرهاب والوسواس القهري.",
        "lessons": [
          {
            "id": "NV-L12-004",
            "title": "Anxiety Disorders: Assessment and Nursing Care"
          },
          {
            "id": "NV-L12-005",
            "title": "Panic Disorder and Phobias: Recognition and Interventions"
          },
          {
            "id": "NV-L12-006",
            "title": "Obsessive-Compulsive Disorder: Understanding and Care"
          }
        ]
      },
      {
        "id": "mood",
        "title": "3 · Mood Disorders & Suicide Safety",
        "titleAr": "اضطرابات المزاج وأمان الانتحار",
        "goal": "Depression, bipolar care and suicide risk prevention.",
        "goalAr": "الاكتئاب وثنائي القطب والوقاية من خطر الانتحار.",
        "lessons": [
          {
            "id": "mh-02",
            "title": "Suicide Risk Assessment and Safety Planning"
          },
          {
            "id": "NV-L12-007",
            "title": "Depression: Assessment, Care and Suicide Awareness"
          },
          {
            "id": "NV-L12-008",
            "title": "Bipolar Disorder: Manic and Depressive Episodes"
          },
          {
            "id": "NV-L12-011",
            "title": "Suicide Risk Assessment and Prevention"
          },
          {
            "id": "NV-L12-038",
            "title": "Relapse Prevention and Community Mental Health Support"
          }
        ]
      },
      {
        "id": "psychosis",
        "title": "4 · Psychosis Care",
        "titleAr": "رعاية الذهان",
        "goal": "Schizophrenia, hallucinations and delusions.",
        "goalAr": "الفصام والهلاوس والضلالات.",
        "lessons": [
          {
            "id": "NV-L12-009",
            "title": "Schizophrenia: Understanding Psychosis"
          },
          {
            "id": "NV-L12-010",
            "title": "Caring for the Patient Experiencing Hallucinations and Delusions"
          }
        ]
      },
      {
        "id": "crisis",
        "title": "5 · Crisis & De-escalation",
        "titleAr": "الأزمات وتهدئة التصعيد",
        "goal": "Crisis intervention and safe de-escalation.",
        "goalAr": "التدخل في الأزمات والتهدئة الآمنة.",
        "lessons": [
          {
            "id": "NV-L12-012",
            "title": "Crisis Intervention: Principles and Nursing Actions"
          },
          {
            "id": "NV-L12-013",
            "title": "De-escalation Techniques for the Agitated Patient"
          }
        ]
      },
      {
        "id": "substance",
        "title": "6 · Substance Use & Eating Disorders",
        "titleAr": "تعاطي المواد واضطرابات الأكل",
        "goal": "Withdrawal care, alcohol, eating and personality disorders.",
        "goalAr": "رعاية الانسحاب والكحول واضطرابات الأكل والشخصية.",
        "lessons": [
          {
            "id": "NV-L12-014",
            "title": "Substance Use Disorders: Assessment and Withdrawal Care"
          },
          {
            "id": "NV-L12-015",
            "title": "Alcohol Use Disorder: Withdrawal, Delirium Tremens and Care"
          },
          {
            "id": "NV-L12-016",
            "title": "Eating Disorders: Anorexia Nervosa and Bulimia Nervosa"
          },
          {
            "id": "NV-L12-017",
            "title": "Personality Disorders: Understanding and Therapeutic Boundaries"
          }
        ]
      },
      {
        "id": "cognitive",
        "title": "7 · Dementia, Delirium & Neurodiversity",
        "titleAr": "الخرف والهذيان والتنوع العصبي",
        "goal": "Dementia, delirium, ADHD and autism approaches.",
        "goalAr": "الخرف والهذيان وفرط الحركة والتوحد.",
        "lessons": [
          {
            "id": "NV-L12-018",
            "title": "Dementia: Assessment and Nursing Care"
          },
          {
            "id": "NV-L12-019",
            "title": "Delirium: Recognition, Causes and Management"
          },
          {
            "id": "NV-L12-029",
            "title": "Post-Traumatic Stress Disorder: Recognition and Care"
          },
          {
            "id": "NV-L12-030",
            "title": "Attention Deficit Hyperactivity Disorder in Children and Adults"
          }
        ]
      },
      {
        "id": "meds",
        "title": "8 · Psychotropic Medicines & Therapies",
        "titleAr": "الأدوية النفسية والعلاجات",
        "goal": "Antidepressants, antipsychotics, lithium, ECT and CBT.",
        "goalAr": "مضادات الاكتئاب والذهان والليثيوم والعلاج بالصدمات والمعرفي السلوكي.",
        "lessons": [
          {
            "id": "NV-L12-020",
            "title": "Antidepressants: Mechanisms, Side Effects and Nursing Care"
          },
          {
            "id": "NV-L12-021",
            "title": "Antipsychotic Medications: Benefits, Risks and Monitoring"
          },
          {
            "id": "NV-L12-022",
            "title": "Mood Stabilisers and Lithium: Monitoring and Patient Safety"
          },
          {
            "id": "NV-L12-023",
            "title": "Anxiolytics and Sedative-Hypnotics: Safe Use and Risks"
          },
          {
            "id": "NV-L12-024",
            "title": "Electroconvulsive Therapy: Principles, Procedure and Nursing Care"
          },
          {
            "id": "NV-L12-025",
            "title": "Cognitive Behavioural Therapy: Principles for Nursing Practice"
          }
        ]
      },
      {
        "id": "mastery",
        "title": "9 · Recovery, Law & Mastery",
        "titleAr": "التعافي والقانون والإتقان",
        "goal": "Trauma-informed recovery, self-harm, PTSD, law and synthesis.",
        "goalAr": "التعافي الواعي بالصدمة وإيذاء النفس واضطراب ما بعد الصدمة والقانون والتكامل.",
        "lessons": [
          {
            "id": "NV-L12-026",
            "title": "Trauma-Informed Care in Mental Health Settings"
          },
          {
            "id": "NV-L12-027",
            "title": "Stigma and Recovery-Oriented Mental Health Care"
          },
          {
            "id": "NV-L12-028",
            "title": "Caring for Patients Who Self-Harm"
          },
          {
            "id": "NV-L12-031",
            "title": "Autism Spectrum Disorder: Communication and Care Approaches"
          },
          {
            "id": "NV-L12-032",
            "title": "Somatic Symptom and Dissociative Disorders: An Overview"
          },
          {
            "id": "NV-L12-033",
            "title": "Legal and Ethical Issues in Mental Health Nursing"
          },
          {
            "id": "NV-L12-034",
            "title": "Involuntary Admission and Restraint: Law, Ethics and Safety"
          },
          {
            "id": "NV-L12-035",
            "title": "The Therapeutic Milieu: Creating a Safe Ward Environment"
          },
          {
            "id": "NV-L12-036",
            "title": "Caring for the Older Adult with Mental Illness"
          },
          {
            "id": "NV-L12-039",
            "title": "Clinical Integration and Case Synthesis in Mental Health Nursing"
          },
          {
            "id": "NV-L12-040",
            "title": "Mental Health Review, Exam Preparation and Safety Synthesis"
          }
        ]
      }
    ]
  },
  "comm": {
    "trackId": "comm",
    "name": "Community Health Pathway",
    "nameAr": "مسار صحة المجتمع",
    "stages": [
      {
        "id": "pop",
        "title": "1 · Population Health Foundations",
        "titleAr": "أساسيات صحة السكان",
        "goal": "Determinants, epidemiology, outbreaks and surveillance.",
        "goalAr": "المحددات والوبائيات والتفشيات والترصد.",
        "lessons": [
          {
            "id": "NV-L13-001",
            "title": "Social Determinants of Health: The Foundations of Population Health"
          },
          {
            "id": "NV-L13-002",
            "title": "Epidemiology Basics: Incidence, Prevalence and Disease Burden"
          },
          {
            "id": "NV-L13-003",
            "title": "Outbreak Investigation: From Case Definition to Control"
          },
          {
            "id": "NV-L13-004",
            "title": "Surveillance Systems and the Epidemiological Triangle"
          }
        ]
      },
      {
        "id": "promote",
        "title": "2 · Screening & Health Promotion",
        "titleAr": "الفحص وتعزيز الصحة",
        "goal": "Screening principles, promotion models and the Ottawa Charter.",
        "goalAr": "مبادئ الفحص ونماذج التعزيز وميثاق أوتاوا.",
        "lessons": [
          {
            "id": "NV-L13-005",
            "title": "Screening Programmes: Principles, Validity and Ethical Issues"
          },
          {
            "id": "NV-L13-006",
            "title": "Health Promotion Models: Health Belief Model and Beyond"
          },
          {
            "id": "NV-L13-007",
            "title": "The Ottawa Charter: Five Strategies for Health Promotion"
          }
        ]
      },
      {
        "id": "assess",
        "title": "3 · Community & Family Assessment",
        "titleAr": "تقييم المجتمع والأسرة",
        "goal": "Windshield survey, diagnosis, genograms and home visiting.",
        "goalAr": "مسح المجتمع والتشخيص وشجرة الأسرة والزيارة المنزلية.",
        "lessons": [
          {
            "id": "comm-02",
            "title": "Home Visiting and Health Promotion"
          },
          {
            "id": "NV-L13-008",
            "title": "Community Assessment: The Windshield Survey"
          },
          {
            "id": "NV-L13-009",
            "title": "Community Diagnosis and Priority Setting"
          },
          {
            "id": "NV-L13-010",
            "title": "Family Assessment: Genograms and Ecomaps"
          },
          {
            "id": "NV-L13-011",
            "title": "Home Visiting: Assessment, Safety and Therapeutic Relationships"
          }
        ]
      },
      {
        "id": "settings",
        "title": "4 · Settings & Vulnerable Groups",
        "titleAr": "الأماكن والفئات الضعيفة",
        "goal": "School, occupational, homeless, refugee and older-adult health.",
        "goalAr": "صحة المدارس والمهن والمشردين واللاجئين وكبار السن.",
        "lessons": [
          {
            "id": "NV-L13-012",
            "title": "School Nursing: Health Promotion for Children and Adolescents"
          },
          {
            "id": "NV-L13-013",
            "title": "Occupational Health Nursing: Workplace Hazards and Prevention"
          },
          {
            "id": "NV-L13-014",
            "title": "Vulnerable Populations: Caring for People Experiencing Homelessness"
          },
          {
            "id": "NV-L13-015",
            "title": "Refugee and Migrant Health: Access, Trauma and Cultural Safety"
          },
          {
            "id": "NV-L13-016",
            "title": "Healthy Ageing in the Community: Older Adults at Home"
          }
        ]
      },
      {
        "id": "disaster",
        "title": "5 · Disaster & Environmental Health",
        "titleAr": "الكوارث وصحة البيئة",
        "goal": "Disaster cycle, pandemics, environment and global health.",
        "goalAr": "دورة الكوارث والأوبئة والبيئة والصحة العالمية.",
        "lessons": [
          {
            "id": "NV-L13-017",
            "title": "Disaster Nursing: The Disaster Management Cycle"
          },
          {
            "id": "NV-L13-018",
            "title": "Public Health Emergencies: Pandemics and Mass Casualty Response"
          },
          {
            "id": "NV-L13-019",
            "title": "Environmental Health: Air, Water, Housing and Health"
          },
          {
            "id": "NV-L13-020",
            "title": "Global Health Challenges: Burden, Equity and the Sustainable Development Goals"
          }
        ]
      },
      {
        "id": "prevent",
        "title": "6 · Prevention Programmes",
        "titleAr": "برامج الوقاية",
        "goal": "Health education, chronic disease, immunisation and communicable control.",
        "goalAr": "التثقيف الصحي والأمراض المزمنة والتطعيم ومكافحة العدوى.",
        "lessons": [
          {
            "id": "comm-01",
            "title": "Immunisation: The Nurse’s Role"
          },
          {
            "id": "NV-L13-021",
            "title": "Health Education in the Community: Planning and Delivery"
          },
          {
            "id": "NV-L13-022",
            "title": "Chronic Disease Prevention in the Community"
          },
          {
            "id": "NV-L13-023",
            "title": "Immunisation in the Community: Programmes, Hesitancy and Herd Protection"
          },
          {
            "id": "NV-L13-024",
            "title": "Communicable Disease Control: Contact Tracing and Isolation"
          },
          {
            "id": "NV-L13-037",
            "title": "Health Literacy: Assessing and Supporting Understanding"
          }
        ]
      },
      {
        "id": "groups",
        "title": "7 · Maternal, Adolescent & Mental Health",
        "titleAr": "صحة الأم والمراهق والنفسية",
        "goal": "Community maternal-child, adolescent, substance and mental health.",
        "goalAr": "صحة الأم والطفل والمراهق والمواد والصحة النفسية بالمجتمع.",
        "lessons": [
          {
            "id": "NV-L13-025",
            "title": "Maternal and Child Health in the Community"
          },
          {
            "id": "NV-L13-026",
            "title": "Adolescent Health: Risk Behaviours and Protective Factors"
          },
          {
            "id": "NV-L13-027",
            "title": "Substance Use in the Community: Harm Reduction Approaches"
          },
          {
            "id": "NV-L13-028",
            "title": "Mental Health in the Community: Recovery and Social Inclusion"
          }
        ]
      },
      {
        "id": "mastery",
        "title": "8 · Systems, Policy & Mastery",
        "titleAr": "الأنظمة والسياسات والإتقان",
        "goal": "Nutrition security, culture, telehealth, policy, rural and primary care.",
        "goalAr": "الأمن الغذائي والثقافة والصحة عن بعد والسياسات والريف والرعاية الأولية.",
        "lessons": [
          {
            "id": "NV-L13-029",
            "title": "Nutrition and Food Security in Population Health"
          },
          {
            "id": "NV-L13-030",
            "title": "Cultural Competence in Community Care"
          },
          {
            "id": "NV-L13-031",
            "title": "Telehealth in Community Nursing: Remote Assessment and Follow-Up"
          },
          {
            "id": "NV-L13-032",
            "title": "Community-Based Participatory Approaches and Partnerships"
          },
          {
            "id": "NV-L13-033",
            "title": "Health Policy and Advocacy for Population Health"
          },
          {
            "id": "NV-L13-034",
            "title": "Rural and Remote Community Nursing"
          },
          {
            "id": "NV-L13-035",
            "title": "Primary Health Care: Principles and the Nurse Role"
          },
          {
            "id": "NV-L13-036",
            "title": "Case Management and Care Coordination in the Community"
          },
          {
            "id": "NV-L13-038",
            "title": "Evaluating Community Health Programmes: Outcomes and Quality"
          },
          {
            "id": "NV-L13-039",
            "title": "Clinical Integration and Case Synthesis in Community and Public Health Nursing"
          },
          {
            "id": "NV-L13-040",
            "title": "Community Health Review, Exam Preparation and Safety Synthesis"
          }
        ]
      }
    ]
  },
  "surg": {
    "trackId": "surg",
    "name": "Perioperative Pathway",
    "nameAr": "مسار الجراحة حول العملية",
    "stages": [
      {
        "id": "preop",
        "title": "1 · Preoperative Care",
        "titleAr": "رعاية ما قبل الجراحة",
        "goal": "Assessment, consent, fasting and preparation.",
        "goalAr": "التقييم والموافقة والصيام والتحضير.",
        "lessons": [
          {
            "id": "surg-01",
            "title": "Pre-Operative Assessment and Preparation"
          },
          {
            "id": "NV-L15-001",
            "title": "Preoperative Assessment: History, Risk Stratification and Optimisation"
          },
          {
            "id": "NV-L15-002",
            "title": "Informed Consent for Surgery: Principles and Nursing Responsibilities"
          },
          {
            "id": "NV-L15-003",
            "title": "Preoperative Preparation: Fasting, Medication Review and Skin Preparation"
          }
        ]
      },
      {
        "id": "anaes",
        "title": "2 · Anaesthesia & Airway",
        "titleAr": "التخدير ومجرى الهواء",
        "goal": "Anaesthesia types and difficult-airway planning.",
        "goalAr": "أنواع التخدير وتخطيط مجرى الهواء الصعب.",
        "lessons": [
          {
            "id": "NV-L15-004",
            "title": "Anaesthesia Basics: General, Regional and Local Techniques"
          },
          {
            "id": "NV-L15-005",
            "title": "The Airway in Anaesthesia: Assessment and Difficult Airway Planning"
          }
        ]
      },
      {
        "id": "intraop",
        "title": "3 · Intraoperative Roles & Safety",
        "titleAr": "الأدوار داخل العملية والسلامة",
        "goal": "Scrub and circulating roles, asepsis and the safety checklist.",
        "goalAr": "دورا التعقيم والتداول والتعقيم وقائمة السلامة.",
        "lessons": [
          {
            "id": "NV-L15-006",
            "title": "Intraoperative Roles: The Scrub Nurse"
          },
          {
            "id": "NV-L15-007",
            "title": "Intraoperative Roles: The Circulating Nurse"
          },
          {
            "id": "NV-L15-008",
            "title": "Surgical Site Infection Prevention: Asepsis and the Surgical Safety Checklist"
          }
        ]
      },
      {
        "id": "recovery",
        "title": "4 · Recovery & Postoperative Care",
        "titleAr": "الإفاقة ورعاية ما بعد الجراحة",
        "goal": "PACU criteria, wounds, fluids and pain control.",
        "goalAr": "معايير الإفاقة والجروح والسوائل والتحكم بالألم.",
        "lessons": [
          {
            "id": "surg-02",
            "title": "Post-Operative Monitoring and Wound Care"
          },
          {
            "id": "NV-L15-009",
            "title": "The Post-Anaesthesia Care Unit: Assessment and Recovery Criteria"
          },
          {
            "id": "NV-L15-010",
            "title": "Postoperative Assessment: Vital Signs, Wounds and Fluid Balance"
          },
          {
            "id": "NV-L15-013",
            "title": "Pain Management After Surgery: Multimodal Strategies"
          }
        ]
      },
      {
        "id": "complications",
        "title": "5 · Postoperative Complications",
        "titleAr": "مضاعفات ما بعد الجراحة",
        "goal": "Atelectasis, pneumonia, DVT, embolism and dehiscence.",
        "goalAr": "الانخماص والالتهاب الرئوي والجلطات والانصمام وانفتاح الجرح.",
        "lessons": [
          {
            "id": "NV-L15-011",
            "title": "Postoperative Complications: Atelectasis and Pneumonia Prevention"
          },
          {
            "id": "NV-L15-012",
            "title": "Postoperative Complications: DVT, Pulmonary Embolism and Wound Dehiscence"
          }
        ]
      },
      {
        "id": "cases",
        "title": "6 · Surgical Cases in Adult Health",
        "titleAr": "حالات جراحية في صحة البالغين",
        "goal": "GI bleeding, obstruction, appendicitis, hernia and joint replacement.",
        "goalAr": "نزيف الجهاز الهضمي والانسداد والزائدة والفتق واستبدال المفاصل.",
        "lessons": [
          {
            "id": "NV-L09-002",
            "title": "Upper Gastrointestinal Bleeding: Recognition and Emergency Care"
          },
          {
            "id": "NV-L09-007",
            "title": "Bowel Obstruction: Recognition and Nursing Care"
          },
          {
            "id": "NV-L09-008",
            "title": "Appendicitis: Assessment and Postoperative Care"
          },
          {
            "id": "NV-L09-011",
            "title": "Peritonitis: Recognition and Emergency Nursing Care"
          },
          {
            "id": "NV-L09-012",
            "title": "Hernia: Assessment and Postoperative Care"
          },
          {
            "id": "NV-L09-024",
            "title": "Hip Fracture: Assessment and Postoperative Care"
          },
          {
            "id": "NV-L09-031",
            "title": "Joint Replacement: Hip Replacement Nursing Care"
          },
          {
            "id": "NV-L09-032",
            "title": "Joint Replacement: Knee Replacement Nursing Care"
          }
        ]
      },
      {
        "id": "mastery",
        "title": "7 · Rehabilitation & Mastery",
        "titleAr": "التأهيل والإتقان",
        "goal": "Rehabilitation after orthopaedic surgery and synthesis.",
        "goalAr": "التأهيل بعد جراحة العظام والتكامل.",
        "lessons": [
          {
            "id": "NV-L15-033",
            "title": "Rehabilitation After Orthopaedic Surgery and Joint Replacement"
          },
          {
            "id": "NV-L15-039",
            "title": "Clinical Integration and Case Synthesis in Perioperative and Oncology Care"
          },
          {
            "id": "NV-L15-040",
            "title": "Perioperative and Palliative Review, Exam Preparation and Safety Synthesis"
          }
        ]
      }
    ]
  },
  "onc": {
    "trackId": "onc",
    "name": "Oncology Pathway",
    "nameAr": "مسار الأورام",
    "stages": [
      {
        "id": "biology",
        "title": "1 · Cancer Biology & Staging",
        "titleAr": "بيولوجيا السرطان ومراحله",
        "goal": "Carcinogenesis, TNM staging and prognostic factors.",
        "goalAr": "نشأة السرطان ومراحل TNM وعوامل التنبؤ.",
        "lessons": [
          {
            "id": "NV-L15-014",
            "title": "Cancer Pathophysiology: Carcinogenesis and Tumour Biology"
          },
          {
            "id": "NV-L15-015",
            "title": "Cancer Staging and Grading: TNM and Prognostic Factors"
          }
        ]
      },
      {
        "id": "chemo",
        "title": "2 · Chemotherapy Safety",
        "titleAr": "أمان العلاج الكيميائي",
        "goal": "Principles, administration, side effects and monitoring.",
        "goalAr": "المبادئ والإعطاء والآثار الجانبية والمتابعة.",
        "lessons": [
          {
            "id": "onc-01",
            "title": "Chemotherapy Safety and Side Effects"
          },
          {
            "id": "NV-L15-016",
            "title": "Chemotherapy: Principles, Administration and Safety"
          },
          {
            "id": "NV-L15-017",
            "title": "Chemotherapy Side Effects: Nausea, Myelosuppression and Mucositis"
          },
          {
            "id": "NV-L15-038",
            "title": "Discharge Planning and Community Reintegration After Rehabilitation"
          }
        ]
      },
      {
        "id": "radio",
        "title": "3 · Radiation & Targeted Therapy",
        "titleAr": "الإشعاع والعلاج الموجه",
        "goal": "Radiation care, immunotherapy and targeted therapy.",
        "goalAr": "رعاية الإشعاع والعلاج المناعي والموجه.",
        "lessons": [
          {
            "id": "NV-L15-018",
            "title": "Radiation Therapy Nursing: Care Before, During and After Treatment"
          },
          {
            "id": "NV-L15-021",
            "title": "Immunotherapy and Targeted Therapy: Nursing Considerations"
          }
        ]
      },
      {
        "id": "emerg",
        "title": "4 · Oncological Emergencies",
        "titleAr": "طوارئ الأورام",
        "goal": "Febrile neutropenia and tumour lysis syndrome.",
        "goalAr": "حمى نقص العدلات ومتلازمة تحلل الورم.",
        "lessons": [
          {
            "id": "NV-L15-019",
            "title": "Oncological Emergencies: Febrile Neutropenia"
          },
          {
            "id": "NV-L15-020",
            "title": "Oncological Emergencies: Tumour Lysis Syndrome"
          }
        ]
      },
      {
        "id": "cancers",
        "title": "5 · Common Cancers in Adult Health",
        "titleAr": "سرطانات شائعة في صحة البالغين",
        "goal": "Colorectal, pancreatic, leukaemia and lymphoma care.",
        "goalAr": "رعاية القولون والبنكرياس واللوكيميا والليمفوما.",
        "lessons": [
          {
            "id": "NV-L09-009",
            "title": "Colorectal Cancer: Assessment and Nursing Care"
          },
          {
            "id": "NV-L09-021",
            "title": "Chronic Pancreatitis and Pancreatic Cancer Basics"
          },
          {
            "id": "NV-L09-039",
            "title": "Leukemia: Assessment and Nursing Care"
          },
          {
            "id": "NV-L09-040",
            "title": "Lymphoma: Assessment and Nursing Care"
          }
        ]
      },
      {
        "id": "palliative",
        "title": "6 · Palliative & Family Care",
        "titleAr": "الرعاية التلطيفية والأسرة",
        "goal": "Symptom control, breaking bad news, grief and advance planning.",
        "goalAr": "التحكم بالأعراض وإبلاغ الأخبار الصعبة والحزن والتخطيط المسبق.",
        "lessons": [
          {
            "id": "onc-02",
            "title": "Palliative Symptom Control and Family Support"
          },
          {
            "id": "NV-L15-022",
            "title": "Palliative Care Principles: Goals, Assessment and Team Roles"
          },
          {
            "id": "NV-L15-023",
            "title": "Symptom Control at End of Life: Pain, Dyspnoea and Secretions"
          },
          {
            "id": "NV-L15-024",
            "title": "Breaking Bad News: Communication Frameworks and Support"
          },
          {
            "id": "NV-L15-025",
            "title": "Grief and Bereavement Support for Patients and Families"
          },
          {
            "id": "NV-L15-026",
            "title": "Advance Care Planning and End-of-Life Decision Making"
          }
        ]
      },
      {
        "id": "mastery",
        "title": "7 · Synthesis & Mastery",
        "titleAr": "التكامل والإتقان",
        "goal": "Case synthesis, exam preparation and safety review.",
        "goalAr": "تكامل الحالات والتحضير للامتحان ومراجعة السلامة.",
        "lessons": [
          {
            "id": "NV-L15-039",
            "title": "Clinical Integration and Case Synthesis in Perioperative and Oncology Care"
          },
          {
            "id": "NV-L15-040",
            "title": "Perioperative and Palliative Review, Exam Preparation and Safety Synthesis"
          }
        ]
      }
    ]
  },
  "neph": {
    "trackId": "neph",
    "name": "Dialysis & Nephrology Pathway",
    "nameAr": "مسار الغسيل والكلى",
    "stages": [
      {
        "id": "found",
        "title": "1 · Kidney, Fluids & Electrolytes",
        "titleAr": "الكلى والسوائل والأملاح",
        "goal": "Kidney function, fluid balance and electrolyte imbalances.",
        "goalAr": "وظيفة الكلى وتوازن السوائل واضطرابات الأملاح.",
        "lessons": [
          {
            "id": "neph-01",
            "title": "Kidney Function, Fluids and Electrolytes"
          },
          {
            "id": "NV-L11-037",
            "title": "Allergic Reactions and Anaphylaxis in Children"
          },
          {
            "id": "NV-L07-025",
            "title": "Fluid Balance: Intake, Output and Daily Weights"
          },
          {
            "id": "NV-L07-026",
            "title": "Dehydration: Causes, Assessment and Nursing Management"
          },
          {
            "id": "NV-L07-027",
            "title": "Overhydration and Fluid Overload: Assessment and Care"
          }
        ]
      },
      {
        "id": "electrolytes",
        "title": "2 · Electrolyte Disorders",
        "titleAr": "اضطرابات الأملاح",
        "goal": "Sodium, potassium, calcium, magnesium and phosphate care.",
        "goalAr": "رعاية الصوديوم والبوتاسيوم والكالسيوم والمغنيسيوم والفوسفات.",
        "lessons": [
          {
            "id": "NV-L07-028",
            "title": "Hyponatremia: Causes, Signs and Nursing Care"
          },
          {
            "id": "NV-L07-029",
            "title": "Hypernatremia: Causes, Signs and Nursing Care"
          },
          {
            "id": "NV-L07-030",
            "title": "Hypokalemia: Causes, Signs and Nursing Care"
          },
          {
            "id": "NV-L07-031",
            "title": "Hyperkalemia: Causes, Signs and Nursing Care"
          },
          {
            "id": "NV-L07-032",
            "title": "Calcium Imbalances: Hypocalcemia and Hypercalcemia"
          },
          {
            "id": "NV-L07-033",
            "title": "Magnesium and Phosphate Imbalances"
          }
        ]
      },
      {
        "id": "aki",
        "title": "3 · Acute Kidney Injury",
        "titleAr": "إصابة الكلى الحادة",
        "goal": "Causes, staging, critical-care AKI and nursing care.",
        "goalAr": "الأسباب والمراحل وإصابة الكلى بالعناية والرعاية التمريضية.",
        "lessons": [
          {
            "id": "NV-L08-030",
            "title": "Acute Kidney Injury: Causes, Staging and Nursing Care"
          },
          {
            "id": "NV-L14-036",
            "title": "Acute Kidney Injury in Critical Care"
          }
        ]
      },
      {
        "id": "ckd",
        "title": "4 · Chronic Kidney Disease & Diet",
        "titleAr": "مرض الكلى المزمن والغذاء",
        "goal": "Long-term CKD care, renal diet and sodium restriction.",
        "goalAr": "رعاية الكلى المزمنة وغذاء الكلى وتقليل الصوديوم.",
        "lessons": [
          {
            "id": "NV-L08-031",
            "title": "Chronic Kidney Disease: Assessment and Long-Term Care"
          },
          {
            "id": "NV-L07-008",
            "title": "Low-Sodium Diet for Cardiac and Renal Patients"
          },
          {
            "id": "NV-L07-009",
            "title": "Renal Diet: Potassium, Phosphate and Fluid Restriction"
          }
        ]
      },
      {
        "id": "dialysis",
        "title": "5 · Dialysis & Vascular Access",
        "titleAr": "الغسيل والوصول الوعائي",
        "goal": "Haemodialysis, peritoneal dialysis and access safety.",
        "goalAr": "الغسيل الدموي والبريتوني وأمان الوصول الوعائي.",
        "lessons": [
          {
            "id": "neph-02",
            "title": "Dialysis Principles and Vascular Access Care"
          },
          {
            "id": "NV-L08-032",
            "title": "Hemodialysis: Principles and Nursing Care"
          },
          {
            "id": "NV-L08-033",
            "title": "Peritoneal Dialysis: Principles and Nursing Care"
          }
        ]
      },
      {
        "id": "urinary",
        "title": "6 · Urinary Elimination & Catheters",
        "titleAr": "الإخراج البولي والقساطر",
        "goal": "Retention, catheter care and UTI prevention.",
        "goalAr": "الاحتباس ورعاية القسطرة والوقاية من عدوى البول.",
        "lessons": [
          {
            "id": "NV-L07-034",
            "title": "Urinary Elimination: Normal Patterns and Assessment"
          },
          {
            "id": "NV-L07-035",
            "title": "Urinary Retention: Causes, Assessment and Management"
          },
          {
            "id": "NV-L07-036",
            "title": "Urinary Catheter Care and Catheter-Associated UTI Prevention"
          }
        ]
      },
      {
        "id": "mastery",
        "title": "7 · Synthesis & Mastery",
        "titleAr": "التكامل والإتقان",
        "goal": "Fluid, electrolyte and elimination case synthesis.",
        "goalAr": "تكامل حالات السوائل والأملاح والإخراج.",
        "lessons": [
          {
            "id": "NV-L07-041",
            "title": "Clinical Integration and Case Synthesis in Nutrition, Hydration and Elimination"
          },
          {
            "id": "NV-L07-042",
            "title": "Nutrition and Elimination Review, Exam Preparation and Safety Synthesis"
          }
        ]
      }
    ]
  },
  "home": {
    "trackId": "home",
    "name": "Home Care Pathway",
    "nameAr": "مسار الرعاية المنزلية",
    "stages": [
      {
        "id": "visit",
        "title": "1 · Safe Home Visiting",
        "titleAr": "الزيارة المنزلية الآمنة",
        "goal": "Assessment, safety, medicines and deterioration recognition.",
        "goalAr": "التقييم والسلامة والأدوية والتعرّف على التدهور.",
        "lessons": [
          {
            "id": "home-01",
            "title": "The Safe Home Visit and Medicines Management"
          },
          {
            "id": "home-02",
            "title": "Family Carers and Recognising Deterioration"
          },
          {
            "id": "NV-L13-011",
            "title": "Home Visiting: Assessment, Safety and Therapeutic Relationships"
          },
          {
            "id": "NV-L13-038",
            "title": "Evaluating Community Health Programmes: Outcomes and Quality"
          }
        ]
      },
      {
        "id": "family",
        "title": "2 · Family & Carers",
        "titleAr": "الأسرة ومقدمو الرعاية",
        "goal": "Family assessment, ageing at home and carer support.",
        "goalAr": "تقييم الأسرة والشيخوخة بالمنزل ودعم مقدمي الرعاية.",
        "lessons": [
          {
            "id": "NV-L13-010",
            "title": "Family Assessment: Genograms and Ecomaps"
          },
          {
            "id": "NV-L13-016",
            "title": "Healthy Ageing in the Community: Older Adults at Home"
          }
        ]
      },
      {
        "id": "chronic",
        "title": "3 · Chronic Disease Self-Management",
        "titleAr": "الإدارة الذاتية للأمراض المزمنة",
        "goal": "Education, empowerment and diabetes self-management.",
        "goalAr": "التثقيف والتمكين والإدارة الذاتية للسكر.",
        "lessons": [
          {
            "id": "NV-L13-022",
            "title": "Chronic Disease Prevention in the Community"
          },
          {
            "id": "NV-L15-031",
            "title": "Chronic Disease Self-Management: Education and Empowerment"
          },
          {
            "id": "NV-L15-032",
            "title": "Diabetes Self-Management in Long-Term Care"
          }
        ]
      },
      {
        "id": "rehab",
        "title": "4 · Rehabilitation at Home",
        "titleAr": "التأهيل في المنزل",
        "goal": "Stroke, cardiac, pulmonary and orthopaedic rehabilitation.",
        "goalAr": "تأهيل السكتة والقلب والرئة والعظام.",
        "lessons": [
          {
            "id": "NV-L15-027",
            "title": "Rehabilitation Principles: Goals, Teams and the Recovery Journey"
          },
          {
            "id": "NV-L15-028",
            "title": "Stroke Rehabilitation: Mobility, Communication and Swallowing"
          },
          {
            "id": "NV-L15-029",
            "title": "Cardiac Rehabilitation: Exercise, Risk Reduction and Recovery"
          },
          {
            "id": "NV-L15-030",
            "title": "Pulmonary Rehabilitation: Breathing, Exercise and Self-Management"
          },
          {
            "id": "NV-L15-033",
            "title": "Rehabilitation After Orthopaedic Surgery and Joint Replacement"
          },
          {
            "id": "NV-L15-034",
            "title": "Spinal Cord Injury Rehabilitation: Care and Adaptation"
          }
        ]
      },
      {
        "id": "frailty",
        "title": "5 · Frailty, Falls & Equipment",
        "titleAr": "الهشاشة والسقوط والمعدات",
        "goal": "Falls prevention, chronic pain and assistive technology.",
        "goalAr": "الوقاية من السقوط والألم المزمن والتقنية المساعدة.",
        "lessons": [
          {
            "id": "NV-L15-035",
            "title": "Chronic Pain Management in Rehabilitation"
          },
          {
            "id": "NV-L15-036",
            "title": "Frailty and Falls Prevention in Rehabilitation and Long-Term Care"
          },
          {
            "id": "NV-L15-037",
            "title": "Assistive Technology and Adaptive Equipment in Rehabilitation"
          }
        ]
      },
      {
        "id": "palliative",
        "title": "6 · Palliative Home Care",
        "titleAr": "الرعاية التلطيفية المنزلية",
        "goal": "Symptom control, family support and advance planning.",
        "goalAr": "التحكم بالأعراض ودعم الأسرة والتخطيط المسبق.",
        "lessons": [
          {
            "id": "onc-02",
            "title": "Palliative Symptom Control and Family Support"
          },
          {
            "id": "NV-L15-022",
            "title": "Palliative Care Principles: Goals, Assessment and Team Roles"
          },
          {
            "id": "NV-L15-023",
            "title": "Symptom Control at End of Life: Pain, Dyspnoea and Secretions"
          },
          {
            "id": "NV-L15-024",
            "title": "Breaking Bad News: Communication Frameworks and Support"
          },
          {
            "id": "NV-L15-025",
            "title": "Grief and Bereavement Support for Patients and Families"
          },
          {
            "id": "NV-L15-026",
            "title": "Advance Care Planning and End-of-Life Decision Making"
          }
        ]
      },
      {
        "id": "systems",
        "title": "7 · Telehealth, Coordination & Discharge",
        "titleAr": "الصحة عن بعد والتنسيق والخروج",
        "goal": "Telehealth, case management, literacy and community reintegration.",
        "goalAr": "الصحة عن بعد وإدارة الحالة ومحو الأمية الصحية وإعادة الدمج.",
        "lessons": [
          {
            "id": "NV-L13-031",
            "title": "Telehealth in Community Nursing: Remote Assessment and Follow-Up"
          },
          {
            "id": "NV-L13-035",
            "title": "Primary Health Care: Principles and the Nurse Role"
          },
          {
            "id": "NV-L13-036",
            "title": "Case Management and Care Coordination in the Community"
          },
          {
            "id": "NV-L15-038",
            "title": "Discharge Planning and Community Reintegration After Rehabilitation"
          }
        ]
      },
      {
        "id": "mastery",
        "title": "8 · Synthesis & Mastery",
        "titleAr": "التكامل والإتقان",
        "goal": "Community case synthesis and safety review.",
        "goalAr": "تكامل حالات المجتمع ومراجعة السلامة.",
        "lessons": [
          {
            "id": "NV-L13-039",
            "title": "Clinical Integration and Case Synthesis in Community and Public Health Nursing"
          },
          {
            "id": "NV-L13-040",
            "title": "Community Health Review, Exam Preparation and Safety Synthesis"
          }
        ]
      }
    ]
  }
};

export function getSpecialtyPathway(trackId: string): SpecialtyPathway | undefined {
  return SPECIALTY_PATHWAYS[trackId];
}

export function pathwayLessonIds(pathway: SpecialtyPathway): string[] {
  return pathway.stages.flatMap((stage) => stage.lessons.map((lesson) => lesson.id));
}

export function nextPathwayLesson(
  pathway: SpecialtyPathway,
  isComplete: (lessonId: string) => boolean,
): SpecialtyPathwayLesson | undefined {
  for (const stage of pathway.stages) {
    for (const lesson of stage.lessons) {
      if (!isComplete(lesson.id)) return lesson;
    }
  }
  return undefined;
}
