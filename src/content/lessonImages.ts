// Pictures at the top of a lesson.
//
// Every image is illustrative: it shows the situation the lesson is about, not a
// clinical reference. None of them carries readable text, a logo or a flag,
// because generated text is unreliable and a wrong label on a clinical picture
// is worse than no picture. The credit line says plainly what the image is.
export interface LessonImage {
  src: number;
  alt: string;
  credit: string;
}

const AI_CREDIT = 'Illustration: AI-generated for NurseVerse. Illustrative only, not a clinical reference.';

export const LESSON_IMAGES: Record<string, LessonImage> = {
  'NV-L05-001': {
    src: require('../../assets/lesson-illustrations/lesson-bed-bath.jpg'),
    alt: 'A nurse in gloves helps an older woman with a bed bath in a hospital bed, privacy curtain drawn.',
    credit: AI_CREDIT,
  },
  'NV-L05-002': {
    src: require('../../assets/lesson-illustrations/lesson-oral-care.jpg'),
    alt: 'A nurse in gloves gives mouth care with a soft toothbrush to an older man sitting up in bed.',
    credit: AI_CREDIT,
  },
  'NV-L05-003': {
    src: require('../../assets/lesson-illustrations/lesson-pressure-prevention.jpg'),
    alt: 'Two nurses turn a patient onto their side in bed, with a pillow supporting the legs and a pressure-relieving mattress.',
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
