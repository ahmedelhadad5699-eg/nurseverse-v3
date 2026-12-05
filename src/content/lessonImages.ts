// Pictures at the top of a lesson.
//
// Every image is illustrative: it shows the situation the lesson is about, not a
// clinical reference. None of them carries readable text, a logo or a flag,
// because generated lettering is unreliable and a wrong label on a clinical
// picture is worse than no picture. The credit line says plainly what it is.
export interface LessonImage {
  src: number;
  alt: string;
  credit: string;
}

const AI_CREDIT = 'Illustration: AI-generated for NurseVerse. Illustrative only, not a clinical reference.';

export const LESSON_IMAGES: Record<string, LessonImage> = {
  'NV-L05-001': {
    src: require('../../assets/lesson-illustrations/NV-L05-001.jpg'),
    alt: "A nurse in gloves helps an older woman with a bed bath in a hospital bed, privacy curtain drawn.",
    credit: AI_CREDIT,
  },
  'NV-L05-002': {
    src: require('../../assets/lesson-illustrations/NV-L05-002.jpg'),
    alt: "A nurse in gloves gives mouth care with a soft toothbrush to an older man sitting up in bed.",
    credit: AI_CREDIT,
  },
  'NV-L05-003': {
    src: require('../../assets/lesson-illustrations/NV-L05-003.jpg'),
    alt: "Two nurses turn a patient onto their side in bed, with a pillow supporting the legs and a pressure-relieving mattress.",
    credit: AI_CREDIT,
  },
  'NV-L05-004': {
    src: require('../../assets/lesson-illustrations/NV-L05-004.jpg'),
    alt: "Illustration for the lesson \"Repositioning and Turning Patients Safely\".",
    credit: AI_CREDIT,
  },
  'NV-L05-005': {
    src: require('../../assets/lesson-illustrations/NV-L05-005.jpg'),
    alt: "Illustration for the lesson \"Safe Patient Handling and Mobility\".",
    credit: AI_CREDIT,
  },
  'NV-L05-006': {
    src: require('../../assets/lesson-illustrations/NV-L05-006.jpg'),
    alt: "Illustration for the lesson \"Assisting with Ambulation\".",
    credit: AI_CREDIT,
  },
  'NV-L05-007': {
    src: require('../../assets/lesson-illustrations/NV-L05-007.jpg'),
    alt: "Illustration for the lesson \"Bed-to-Chair Transfers\".",
    credit: AI_CREDIT,
  },
  'NV-L05-008': {
    src: require('../../assets/lesson-illustrations/NV-L05-008.jpg'),
    alt: "Illustration for the lesson \"Range-of-Motion Exercises\".",
    credit: AI_CREDIT,
  },
  'NV-L05-009': {
    src: require('../../assets/lesson-illustrations/NV-L05-009.jpg'),
    alt: "Illustration for the lesson \"Comfort Measures and Promoting Sleep\".",
    credit: AI_CREDIT,
  },
  'NV-L05-010': {
    src: require('../../assets/lesson-illustrations/NV-L05-010.jpg'),
    alt: "Illustration for the lesson \"Making an Occupied Bed\".",
    credit: AI_CREDIT,
  },
  'NV-L05-011': {
    src: require('../../assets/lesson-illustrations/NV-L05-011.jpg'),
    alt: "Illustration for the lesson \"Hair, Nail and Foot Care\".",
    credit: AI_CREDIT,
  },
  'NV-L05-012': {
    src: require('../../assets/lesson-illustrations/NV-L05-012.jpg'),
    alt: "Illustration for the lesson \"Feeding and Swallowing Assistance\".",
    credit: AI_CREDIT,
  },
  'NV-L05-013': {
    src: require('../../assets/lesson-illustrations/NV-L05-013.jpg'),
    alt: "Illustration for the lesson \"Elimination Care: Bedpan, Urinal and Bowel Care\".",
    credit: AI_CREDIT,
  },
  'NV-L05-014': {
    src: require('../../assets/lesson-illustrations/NV-L05-014.jpg'),
    alt: "Illustration for the lesson \"Medical Asepsis in Daily Care\".",
    credit: AI_CREDIT,
  },
  'NV-L05-015': {
    src: require('../../assets/lesson-illustrations/NV-L05-015.jpg'),
    alt: "Illustration for the lesson \"Personal Protective Equipment in Practice\".",
    credit: AI_CREDIT,
  },
  'NV-L05-016': {
    src: require('../../assets/lesson-illustrations/NV-L05-016.jpg'),
    alt: "Illustration for the lesson \"Isolation Precautions in Practice\".",
    credit: AI_CREDIT,
  },
  'NV-L05-017': {
    src: require('../../assets/lesson-illustrations/NV-L05-017.jpg'),
    alt: "Illustration for the lesson \"Measuring Intake and Output\".",
    credit: AI_CREDIT,
  },
  'NV-L05-018': {
    src: require('../../assets/lesson-illustrations/NV-L05-018.jpg'),
    alt: "Illustration for the lesson \"Assisting with Toileting and Continence Care\".",
    credit: AI_CREDIT,
  },
  'NV-L05-019': {
    src: require('../../assets/lesson-illustrations/NV-L05-019.jpg'),
    alt: "Illustration for the lesson \"Positioning for Breathing and Drainage\".",
    credit: AI_CREDIT,
  },
  'NV-L05-020': {
    src: require('../../assets/lesson-illustrations/NV-L05-020.jpg'),
    alt: "Illustration for the lesson \"Preventing Falls During Daily Care\".",
    credit: AI_CREDIT,
  },
  'NV-L05-021': {
    src: require('../../assets/lesson-illustrations/NV-L05-021.jpg'),
    alt: "Illustration for the lesson \"Applying Heat and Cold Therapy\".",
    credit: AI_CREDIT,
  },
  'NV-L05-022': {
    src: require('../../assets/lesson-illustrations/NV-L05-022.jpg'),
    alt: "Illustration for the lesson \"Wound Assessment and Classification\".",
    credit: AI_CREDIT,
  },
  'NV-L05-023': {
    src: require('../../assets/lesson-illustrations/NV-L05-023.jpg'),
    alt: "Illustration for the lesson \"Performing a Sterile Dressing Change\".",
    credit: AI_CREDIT,
  },
  'NV-L05-024': {
    src: require('../../assets/lesson-illustrations/NV-L05-024.jpg'),
    alt: "Illustration for the lesson \"Suture and Staple Care and Removal\".",
    credit: AI_CREDIT,
  },
  'NV-L05-025': {
    src: require('../../assets/lesson-illustrations/NV-L05-025.jpg'),
    alt: "Illustration for the lesson \"Collecting a Urine Specimen\".",
    credit: AI_CREDIT,
  },
  'NV-L05-026': {
    src: require('../../assets/lesson-illustrations/NV-L05-026.jpg'),
    alt: "Illustration for the lesson \"Collecting Stool and Sputum Specimens\".",
    credit: AI_CREDIT,
  },
  'NV-L05-027': {
    src: require('../../assets/lesson-illustrations/NV-L05-027.jpg'),
    alt: "Illustration for the lesson \"Venous Blood Sampling Basics\".",
    credit: AI_CREDIT,
  },
  'NV-L05-028': {
    src: require('../../assets/lesson-illustrations/NV-L05-028.jpg'),
    alt: "Illustration for the lesson \"Urinary Catheterisation Care\".",
    credit: AI_CREDIT,
  },
  'NV-L05-029': {
    src: require('../../assets/lesson-illustrations/NV-L05-029.jpg'),
    alt: "Illustration for the lesson \"Bladder Scanning and Intermittent Catheterisation\".",
    credit: AI_CREDIT,
  },
  'NV-L05-030': {
    src: require('../../assets/lesson-illustrations/NV-L05-030.jpg'),
    alt: "Illustration for the lesson \"IV Cannula Care and Site Assessment\".",
    credit: AI_CREDIT,
  },
  'NV-L05-031': {
    src: require('../../assets/lesson-illustrations/NV-L05-031.jpg'),
    alt: "Illustration for the lesson \"IV Fluids Basics and Infusion Monitoring\".",
    credit: AI_CREDIT,
  },
  'NV-L05-032': {
    src: require('../../assets/lesson-illustrations/NV-L05-032.jpg'),
    alt: "Illustration for the lesson \"Oxygen Therapy Basics\".",
    credit: AI_CREDIT,
  },
  'NV-L05-033': {
    src: require('../../assets/lesson-illustrations/NV-L05-033.jpg'),
    alt: "Illustration for the lesson \"Suctioning the Airway\".",
    credit: AI_CREDIT,
  },
  'NV-L05-034': {
    src: require('../../assets/lesson-illustrations/NV-L05-034.jpg'),
    alt: "Illustration for the lesson \"Nasogastric Tube Care and Feeding\".",
    credit: AI_CREDIT,
  },
  'NV-L05-035': {
    src: require('../../assets/lesson-illustrations/NV-L05-035.jpg'),
    alt: "Illustration for the lesson \"Chest Drain Care Basics\".",
    credit: AI_CREDIT,
  },
  'NV-L05-036': {
    src: require('../../assets/lesson-illustrations/NV-L05-036.jpg'),
    alt: "Illustration for the lesson \"Tracheostomy Care Basics\".",
    credit: AI_CREDIT,
  },
  'NV-L05-037': {
    src: require('../../assets/lesson-illustrations/NV-L05-037.jpg'),
    alt: "Illustration for the lesson \"Administering Enemas and Bowel Care\".",
    credit: AI_CREDIT,
  },
  'NV-L05-038': {
    src: require('../../assets/lesson-illustrations/NV-L05-038.jpg'),
    alt: "Illustration for the lesson \"Stoma Care Basics\".",
    credit: AI_CREDIT,
  },
  'NV-L05-039': {
    src: require('../../assets/lesson-illustrations/NV-L05-039.jpg'),
    alt: "Illustration for the lesson \"Pre-Operative and Post-Operative Basic Care\".",
    credit: AI_CREDIT,
  },
  'NV-L05-040': {
    src: require('../../assets/lesson-illustrations/NV-L05-040.jpg'),
    alt: "Illustration for the lesson \"Care of the Dying Patient\".",
    credit: AI_CREDIT,
  },
  'NV-L05-041': {
    src: require('../../assets/lesson-illustrations/NV-L05-041.jpg'),
    alt: "Illustration for the lesson \"Infection Control During Invasive Procedures\".",
    credit: AI_CREDIT,
  },
  'NV-L05-042': {
    src: require('../../assets/lesson-illustrations/NV-L05-042.jpg'),
    alt: "Illustration for the lesson \"Documentation of Nursing Procedures\".",
    credit: AI_CREDIT,
  },
  'NV-L05-043': {
    src: require('../../assets/lesson-illustrations/NV-L05-043.jpg'),
    alt: "Illustration for the lesson \"Clinical Integration and Case Synthesis in Fundamental Nursing Practice\".",
    credit: AI_CREDIT,
  },
  'NV-L05-044': {
    src: require('../../assets/lesson-illustrations/NV-L05-044.jpg'),
    alt: "Illustration for the lesson \"Fundamentals Review, Exam Preparation and Safety Synthesis\".",
    credit: AI_CREDIT,
  },
  'found-01': {
    src: require('../../assets/lesson-illustrations/found-01.jpg'),
    alt: "A senior nurse in teal scrubs hands a stethoscope to a newly graduated nurse in the hospital entrance at shift change.",
    credit: AI_CREDIT,
  },
  'found-02': {
    src: require('../../assets/lesson-illustrations/found-02.jpg'),
    alt: "A nurse wraps a blood pressure cuff around an older patient's arm in a clinic room, with a thermometer and pulse oximeter on the tray.",
    credit: AI_CREDIT,
  },
  'NV-L01-001': {
    src: require('../../assets/lesson-illustrations/NV-L01-001.jpg'),
    alt: "An ancient Egyptian caregiver supports a frail older person on a woven mat, while a modern nurse watches from the foreground.",
    credit: AI_CREDIT,
  },
  'NV-L01-002': {
    src: require('../../assets/lesson-illustrations/NV-L01-002.jpg'),
    alt: "A nurse in nineteenth-century dress carries a lamp between rows of hospital beds at night.",
    credit: AI_CREDIT,
  },
  'NV-L01-003': {
    src: require('../../assets/lesson-illustrations/NV-L01-003.jpg'),
    alt: "A nurse stands at the centre of a ward surrounded by soft echoes of herself as clinician, educator, advocate and leader.",
    credit: AI_CREDIT,
  },
  'NV-L01-004': {
    src: require('../../assets/lesson-illustrations/NV-L01-004.jpg'),
    alt: "Four nurses in one ward: checking a pulse, explaining care to a patient, supporting a patient beside a doctor, and leading a huddle.",
    credit: AI_CREDIT,
  },
  'NV-L01-005': {
    src: require('../../assets/lesson-illustrations/NV-L01-005.jpg'),
    alt: "Two nurses talk in a corridor doorway about what a nurse may and may not do, with a patient walking past.",
    credit: AI_CREDIT,
  },
  'NV-L01-006': {
    src: require('../../assets/lesson-illustrations/NV-L01-006.jpg'),
    alt: "A nurse in formal uniform receives a folder from an official across a desk in a bright office.",
    credit: AI_CREDIT,
  },
  'NV-L01-007': {
    src: require('../../assets/lesson-illustrations/NV-L01-007.jpg'),
    alt: "A nurse reviews a patient chart alone at a desk at night, thinking.",
    credit: AI_CREDIT,
  },
  'NV-L01-008': {
    src: require('../../assets/lesson-illustrations/NV-L01-008.jpg'),
    alt: "A nurse stands at a patient's bedside speaking up to a doctor who listens, with the patient looking relieved.",
    credit: AI_CREDIT,
  },
  'NV-L01-009': {
    src: require('../../assets/lesson-illustrations/NV-L01-009.jpg'),
    alt: "A nursing student in new scrubs adjusts a stethoscope in front of a locker-room mirror.",
    credit: AI_CREDIT,
  },
  'NV-L01-010': {
    src: require('../../assets/lesson-illustrations/NV-L01-010.jpg'),
    alt: "A nurse stands at a corridor junction where doorways lead to critical care, a delivery room, a children's ward and an operating theatre.",
    credit: AI_CREDIT,
  },
  'NV-L01-011': {
    src: require('../../assets/lesson-illustrations/NV-L01-011.jpg'),
    alt: "A nurse sits in a study nook sketching connected circles in a notebook.",
    credit: AI_CREDIT,
  },
  'NV-L01-012': {
    src: require('../../assets/lesson-illustrations/NV-L01-012.jpg'),
    alt: "A nurse opens the curtains and window of a patient's room, letting in fresh air and morning light.",
    credit: AI_CREDIT,
  },
  'NV-L01-013': {
    src: require('../../assets/lesson-illustrations/NV-L01-013.jpg'),
    alt: "A nurse crouches beside a patient's chair, supporting the patient's own hands as they lift a cup.",
    credit: AI_CREDIT,
  },
  'NV-L01-014': {
    src: require('../../assets/lesson-illustrations/NV-L01-014.jpg'),
    alt: "A patient walks down a bright corridor with a walking frame while a nurse steadies them.",
    credit: AI_CREDIT,
  },
  'NV-L01-015': {
    src: require('../../assets/lesson-illustrations/NV-L01-015.jpg'),
    alt: "A nurse sits close to an older patient and holds both of the patient's hands, eye to eye, in late-afternoon light.",
    credit: AI_CREDIT,
  },
  'NV-L01-016': {
    src: require('../../assets/lesson-illustrations/NV-L01-016.jpg'),
    alt: "Five nurses at different stages of confidence climb a wide sunlit staircase in a hospital atrium.",
    credit: AI_CREDIT,
  },
  'NV-L01-017': {
    src: require('../../assets/lesson-illustrations/NV-L01-017.jpg'),
    alt: "A nurse pauses at a patient's bedside, holding the patient's wrist and watching the patient's face closely.",
    credit: AI_CREDIT,
  },
  'NV-L01-018': {
    src: require('../../assets/lesson-illustrations/NV-L01-018.jpg'),
    alt: "A nursing student sits an exam at a desk in a bright hall, chin on hand, a laptop with a blank screen in front of her.",
    credit: AI_CREDIT,
  },
  'NV-L01-019': {
    src: require('../../assets/lesson-illustrations/NV-L01-019.jpg'),
    alt: "A nurse at a bedside makes a decision, one hand on an infusion line, eyes on a monitor, the patient watching her.",
    credit: AI_CREDIT,
  },
  'NV-L01-020': {
    src: require('../../assets/lesson-illustrations/NV-L01-020.jpg'),
    alt: "A large Egyptian hospital at dusk: lit windows, an ambulance bay, people walking in, a small pharmacy beside the entrance.",
    credit: AI_CREDIT,
  },
  'NV-L01-021': {
    src: require('../../assets/lesson-illustrations/NV-L01-021.jpg'),
    alt: "A community nurse with a shoulder bag knocks on an apartment door, a clinic and hospital visible down the street.",
    credit: AI_CREDIT,
  },
  'NV-L01-022': {
    src: require('../../assets/lesson-illustrations/NV-L01-022.jpg'),
    alt: "A patient's own hand rests on a blank consent form with a pen while a nurse leans in and listens.",
    credit: AI_CREDIT,
  },
  'NV-L01-023': {
    src: require('../../assets/lesson-illustrations/NV-L01-023.jpg'),
    alt: "A calm clinic waiting area with patients of different ages and backgrounds; a nurse at the doorway calls the next person forward.",
    credit: AI_CREDIT,
  },
  'NV-L01-024': {
    src: require('../../assets/lesson-illustrations/NV-L01-024.jpg'),
    alt: "Four clinicians sit around a table in discussion, blank papers and a blank board behind them.",
    credit: AI_CREDIT,
  },
  'NV-L01-025': {
    src: require('../../assets/lesson-illustrations/NV-L01-025.jpg'),
    alt: "A nurse knocks gently on a patient's door before entering; the patient sits up with a cup of tea.",
    credit: AI_CREDIT,
  },
  'NV-L01-026': {
    src: require('../../assets/lesson-illustrations/NV-L01-026.jpg'),
    alt: "A patient holds a pen over a blank form while a nurse explains beside the bed and a doctor stands at the foot of it.",
    credit: AI_CREDIT,
  },
  'NV-L01-027': {
    src: require('../../assets/lesson-illustrations/NV-L01-027.jpg'),
    alt: "A nurse draws a privacy curtain around a patient's bed while a colleague politely turns away.",
    credit: AI_CREDIT,
  },
  'NV-L01-028': {
    src: require('../../assets/lesson-illustrations/NV-L01-028.jpg'),
    alt: "A nurse writes carefully in a patient's chart at the nurses' station, a colleague waiting quietly beside her.",
    credit: AI_CREDIT,
  },
  'NV-L01-029': {
    src: require('../../assets/lesson-illustrations/NV-L01-029.jpg'),
    alt: "A nurse presents a patient case to a small team beside a blank board, the team leaning in.",
    credit: AI_CREDIT,
  },
  'NV-L01-030': {
    src: require('../../assets/lesson-illustrations/NV-L01-030.jpg'),
    alt: "Three nursing students study together at a library table in the evening, books open and a pot of tea between them.",
    credit: AI_CREDIT,
  },
  'NV-L04-010': {
    src: require('../../assets/preview-photos/p6129236.jpg'),
    alt: 'A nurse listening to a patient\'s chest with a stethoscope.',
    credit: 'Photo: Pexels (free licence), a nurse listening to a patient\'s chest. Illustrative.',
  },
  'NV-L04-012': {
    src: require('../../assets/preview-photos/p6129236.jpg'),
    alt: 'A nurse listening to a patient\'s chest with a stethoscope.',
    credit: 'Photo: Pexels (free licence), a nurse listening to a patient\'s chest. Illustrative.',
  },
};

export function lessonImage(id: string): LessonImage | undefined {
  return LESSON_IMAGES[id];
}
