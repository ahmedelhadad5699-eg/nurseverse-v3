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
