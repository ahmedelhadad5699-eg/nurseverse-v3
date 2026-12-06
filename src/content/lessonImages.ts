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
    alt: "Two nurses turn a patient onto their side in bed, one supporting the shoulders and one the hips, a pillow ready between the knees.",
    credit: AI_CREDIT,
  },
  'NV-L05-005': {
    src: require('../../assets/lesson-illustrations/NV-L05-005.jpg'),
    alt: "Two staff use a ceiling hoist and sling to lift a patient from the bed, one guiding the sling, the other holding the control.",
    credit: AI_CREDIT,
  },
  'NV-L05-006': {
    src: require('../../assets/lesson-illustrations/NV-L05-006.jpg'),
    alt: "A nurse walks beside an older patient using a walking frame down a bright hospital corridor.",
    credit: AI_CREDIT,
  },
  'NV-L05-007': {
    src: require('../../assets/lesson-illustrations/NV-L05-007.jpg'),
    alt: "A nurse supports an older patient standing up from the edge of the bed for a transfer to the chair, a walking frame within reach.",
    credit: AI_CREDIT,
  },
  'NV-L05-008': {
    src: require('../../assets/lesson-illustrations/NV-L05-008.jpg'),
    alt: "A nurse supports a patient's raised arm through a range-of-motion exercise while the patient lies in bed.",
    credit: AI_CREDIT,
  },
  'NV-L05-009': {
    src: require('../../assets/lesson-illustrations/NV-L05-009.jpg'),
    alt: "At night a nurse adjusts a patient's blanket and speaks softly, a lamp glowing beside the bed.",
    credit: AI_CREDIT,
  },
  'NV-L05-010': {
    src: require('../../assets/lesson-illustrations/NV-L05-010.jpg'),
    alt: "Two staff change the linen of an occupied bed, one supporting the patient on their side while the other smooths the sheet.",
    credit: AI_CREDIT,
  },
  'NV-L05-011': {
    src: require('../../assets/lesson-illustrations/NV-L05-011.jpg'),
    alt: "A nurse washes an older patient's foot in a basin at the bedside, a towel across her knees.",
    credit: AI_CREDIT,
  },
  'NV-L05-012': {
    src: require('../../assets/lesson-illustrations/NV-L05-012.jpg'),
    alt: "A nurse feeds a patient in bed from a tray, offering a spoonful while the patient sits propped up.",
    credit: AI_CREDIT,
  },
  'NV-L05-013': {
    src: require('../../assets/lesson-illustrations/NV-L05-013.jpg'),
    alt: "A nurse helps an older patient with a commode behind a pulled privacy screen in a shared ward.",
    credit: AI_CREDIT,
  },
  'NV-L05-014': {
    src: require('../../assets/lesson-illustrations/NV-L05-014.jpg'),
    alt: "A nurse washes her hands at a ward sink with a wall dispenser, paper towels ready, a patient resting in the background.",
    credit: AI_CREDIT,
  },
  'NV-L05-015': {
    src: require('../../assets/lesson-illustrations/NV-L05-015.jpg'),
    alt: "Three nurses put on gowns, gloves and masks beside a trolley of protective equipment before entering a ward.",
    credit: AI_CREDIT,
  },
  'NV-L05-016': {
    src: require('../../assets/lesson-illustrations/NV-L05-016.jpg'),
    alt: "A nurse in mask and gloves stands at the doorway of an isolation room with a trolley of supplies, a patient inside.",
    credit: AI_CREDIT,
  },
  'NV-L05-017': {
    src: require('../../assets/lesson-illustrations/NV-L05-017.jpg'),
    alt: "A nurse records observations on a chart at a patient's bedside, an intravenous line running, the patient resting.",
    credit: AI_CREDIT,
  },
  'NV-L05-018': {
    src: require('../../assets/lesson-illustrations/NV-L05-018.jpg'),
    alt: "A nurse walks behind an older patient using a walking frame, guiding them toward the bathroom.",
    credit: AI_CREDIT,
  },
  'NV-L05-019': {
    src: require('../../assets/lesson-illustrations/NV-L05-019.jpg'),
    alt: "A nurse positions a patient on their side with a pillow supporting the chest and back, helping them breathe and drain secretions.",
    credit: AI_CREDIT,
  },
  'NV-L05-020': {
    src: require('../../assets/lesson-illustrations/NV-L05-020.jpg'),
    alt: "A nurse walks beside an older patient using a walking frame down a hospital corridor.",
    credit: AI_CREDIT,
  },
  'NV-L05-021': {
    src: require('../../assets/lesson-illustrations/NV-L05-021.jpg'),
    alt: "A nurse places a cold pack wrapped in cloth on a seated patient's shoulder.",
    credit: AI_CREDIT,
  },
  'NV-L05-022': {
    src: require('../../assets/lesson-illustrations/NV-L05-022.jpg'),
    alt: "A nurse examines a wound on a patient's side under a bedside lamp, a dressing trolley ready.",
    credit: AI_CREDIT,
  },
  'NV-L05-023': {
    src: require('../../assets/lesson-illustrations/NV-L05-023.jpg'),
    alt: "A nurse in sterile gloves works over a dressing trolley beside the patient's bed.",
    credit: AI_CREDIT,
  },
  'NV-L05-024': {
    src: require('../../assets/lesson-illustrations/NV-L05-024.jpg'),
    alt: "A nurse cleans a closed wound on a patient's abdomen with a dressing pack.",
    credit: AI_CREDIT,
  },
  'NV-L05-025': {
    src: require('../../assets/lesson-illustrations/NV-L05-025.jpg'),
    alt: "A nurse holds a specimen container while the patient in bed steadies the lid.",
    credit: AI_CREDIT,
  },
  'NV-L05-026': {
    src: require('../../assets/lesson-illustrations/NV-L05-026.jpg'),
    alt: "A nurse holds a specimen pot beside a patient lying in bed.",
    credit: AI_CREDIT,
  },
  'NV-L05-027': {
    src: require('../../assets/lesson-illustrations/NV-L05-027.jpg'),
    alt: "A nurse draws blood from a patient's arm, sample tubes on the tray beside them.",
    credit: AI_CREDIT,
  },
  'NV-L05-029': {
    src: require('../../assets/lesson-illustrations/NV-L05-029.jpg'),
    alt: "A nurse stands beside a bed with a small scanner trolley while the patient lies back.",
    credit: AI_CREDIT,
  },
  'NV-L05-030': {
    src: require('../../assets/lesson-illustrations/NV-L05-030.jpg'),
    alt: "A nurse checks the intravenous site on a patient's hand.",
    credit: AI_CREDIT,
  },
  'NV-L05-031': {
    src: require('../../assets/lesson-illustrations/NV-L05-031.jpg'),
    alt: "A nurse hangs a bag of fluid on an IV stand beside the patient's bed.",
    credit: AI_CREDIT,
  },
  'NV-L05-032': {
    src: require('../../assets/lesson-illustrations/NV-L05-032.jpg'),
    alt: "A nurse fits a nasal cannula on a patient sitting up in bed.",
    credit: AI_CREDIT,
  },
  'NV-L05-033': {
    src: require('../../assets/lesson-illustrations/NV-L05-033.jpg'),
    alt: "A nurse clears a patient's airway with a suction catheter connected to a machine at the bedside.",
    credit: AI_CREDIT,
  },
  'NV-L05-034': {
    src: require('../../assets/lesson-illustrations/NV-L05-034.jpg'),
    alt: "A nurse holds a feeding container beside a patient who has a nasogastric tube.",
    credit: AI_CREDIT,
  },
  'NV-L05-035': {
    src: require('../../assets/lesson-illustrations/NV-L05-035.jpg'),
    alt: "A nurse checks the equipment beside a patient's bed in a hospital ward.",
    credit: AI_CREDIT,
  },
  'NV-L05-036': {
    src: require('../../assets/lesson-illustrations/NV-L05-036.jpg'),
    alt: "A nurse cleans around a patient's tracheostomy tube while the patient sits up.",
    credit: AI_CREDIT,
  },
  'NV-L05-037': {
    src: require('../../assets/lesson-illustrations/NV-L05-037.jpg'),
    alt: "A nurse prepares equipment behind a privacy screen around a patient's bed.",
    credit: AI_CREDIT,
  },
  'NV-L05-038': {
    src: require('../../assets/lesson-illustrations/NV-L05-038.jpg'),
    alt: "A nurse in gloves cares for a stoma on a patient's abdomen.",
    credit: AI_CREDIT,
  },
  'NV-L05-039': {
    src: require('../../assets/lesson-illustrations/NV-L05-039.jpg'),
    alt: "A nurse reviews a chart with a patient sitting up in bed after surgery.",
    credit: AI_CREDIT,
  },
  'NV-L05-040': {
    src: require('../../assets/lesson-illustrations/NV-L05-040.jpg'),
    alt: "A nurse holds the hand of a dying patient while a family member sits close beside the bed.",
    credit: AI_CREDIT,
  },
  'NV-L05-041': {
    src: require('../../assets/lesson-illustrations/NV-L05-041.jpg'),
    alt: "A nurse in a sterile gown and gloves works at a procedure trolley in theatre.",
    credit: AI_CREDIT,
  },
  'NV-L05-042': {
    src: require('../../assets/lesson-illustrations/NV-L05-042.jpg'),
    alt: "A nurse writes at the nurses' station, the ward quiet behind her.",
    credit: AI_CREDIT,
  },
  'NV-L05-043': {
    src: require('../../assets/lesson-illustrations/NV-L05-043.jpg'),
    alt: "A nurse stands at a patient's bedside reviewing the chart with them.",
    credit: AI_CREDIT,
  },
  'NV-L05-044': {
    src: require('../../assets/lesson-illustrations/NV-L05-044.jpg'),
    alt: "Nursing students study together around a laptop and open books.",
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
  'anat-01': {
    src: require('../../assets/lesson-illustrations/anat-01.jpg'),
    alt: "Four nursing students in an anatomy lab around a standing skeleton and a torso model, one pointing at the collarbone, another taking notes.",
    credit: AI_CREDIT,
  },
  'anat-02': {
    src: require('../../assets/lesson-illustrations/anat-02.jpg'),
    alt: "A nurse listens to a seated older patient's back with a stethoscope while the patient breathes in deeply.",
    credit: AI_CREDIT,
  },
  'NV-L02-001': {
    src: require('../../assets/lesson-illustrations/NV-L02-001.jpg'),
    alt: "Two students peer into microscopes in a university lab, notebooks and slides on the bench.",
    credit: AI_CREDIT,
  },
  'NV-L02-002': {
    src: require('../../assets/lesson-illustrations/NV-L02-002.jpg'),
    alt: "A nurse in gloves changes the dressing on a patient's healing forearm wound, a clean trolley beside the bed.",
    credit: AI_CREDIT,
  },
  'NV-L02-003': {
    src: require('../../assets/lesson-illustrations/NV-L02-003.jpg'),
    alt: "A student holds a slide up to the window light while a lecturer in a lab coat explains, others at microscopes.",
    credit: AI_CREDIT,
  },
  'NV-L02-004': {
    src: require('../../assets/lesson-illustrations/NV-L02-004.jpg'),
    alt: "A nurse takes an older patient's temperature while the patient sits wrapped in a blanket, a glass of water and a fan nearby.",
    credit: AI_CREDIT,
  },
  'NV-L02-005': {
    src: require('../../assets/lesson-illustrations/NV-L02-005.jpg'),
    alt: "In a birthing room a midwife supports a labouring woman who grips her partner's hand.",
    credit: AI_CREDIT,
  },
  'NV-L02-006': {
    src: require('../../assets/lesson-illustrations/NV-L02-006.jpg'),
    alt: "A nurse gently inspects the skin of an older patient's back as the patient lies on their side.",
    credit: AI_CREDIT,
  },
  'NV-L02-007': {
    src: require('../../assets/lesson-illustrations/NV-L02-007.jpg'),
    alt: "A physiotherapist and a nurse help an older woman take a step between parallel bars in a rehabilitation gym.",
    credit: AI_CREDIT,
  },
  'NV-L02-008': {
    src: require('../../assets/lesson-illustrations/NV-L02-008.jpg'),
    alt: "A patient on the edge of a bed does a straight-leg exercise while a physiotherapist supports the ankle.",
    credit: AI_CREDIT,
  },
  'NV-L02-009': {
    src: require('../../assets/lesson-illustrations/NV-L02-009.jpg'),
    alt: "A nurse tests a seated patient's knee reflex with a reflex hammer in a clinic room.",
    credit: AI_CREDIT,
  },
  'NV-L02-010': {
    src: require('../../assets/lesson-illustrations/NV-L02-010.jpg'),
    alt: "A nursing student studies at night with abstract branching light patterns floating above the open book.",
    credit: AI_CREDIT,
  },
  'NV-L02-011': {
    src: require('../../assets/lesson-illustrations/NV-L02-011.jpg'),
    alt: "A nurse shines a penlight into a patient's eye to check the pupil in a dim room.",
    credit: AI_CREDIT,
  },
  'NV-L02-012': {
    src: require('../../assets/lesson-illustrations/NV-L02-012.jpg'),
    alt: "A nurse touches a patient's lower leg with a wisp of cotton to test sensation.",
    credit: AI_CREDIT,
  },
  'NV-L02-013': {
    src: require('../../assets/lesson-illustrations/NV-L02-013.jpg'),
    alt: "A nurse asks a patient to squeeze her two fingers to test grip strength.",
    credit: AI_CREDIT,
  },
  'NV-L02-014': {
    src: require('../../assets/lesson-illustrations/NV-L02-014.jpg'),
    alt: "A nurse sits beside an anxious patient and speaks calmly, a monitor behind them showing soft abstract lines.",
    credit: AI_CREDIT,
  },
  'NV-L02-015': {
    src: require('../../assets/lesson-illustrations/NV-L02-015.jpg'),
    alt: "A nurse stands behind a seated patient who covers one ear while the nurse whispers a test phrase.",
    credit: AI_CREDIT,
  },
  'NV-L02-016': {
    src: require('../../assets/lesson-illustrations/NV-L02-016.jpg'),
    alt: "A nurse presses a stethoscope to a patient's chest, eyes closed in concentration.",
    credit: AI_CREDIT,
  },
  'NV-L02-017': {
    src: require('../../assets/lesson-illustrations/NV-L02-017.jpg'),
    alt: "A nurse inflates a blood pressure cuff on a middle-aged man's arm in a community clinic.",
    credit: AI_CREDIT,
  },
  'NV-L02-018': {
    src: require('../../assets/lesson-illustrations/NV-L02-018.jpg'),
    alt: "A nurse presses a cotton ball to a patient's inner elbow after a blood draw.",
    credit: AI_CREDIT,
  },
  'NV-L02-019': {
    src: require('../../assets/lesson-illustrations/NV-L02-019.jpg'),
    alt: "A nurse coaches a patient breathing through an incentive spirometer.",
    credit: AI_CREDIT,
  },
  'NV-L02-020': {
    src: require('../../assets/lesson-illustrations/NV-L02-020.jpg'),
    alt: "A patient practices slow pursed-lip breathing while a nurse sits beside the bed, the window open.",
    credit: AI_CREDIT,
  },
  'NV-L02-021': {
    src: require('../../assets/lesson-illustrations/NV-L02-021.jpg'),
    alt: "A nurse holds a blood gas syringe and studies a monitor with abstract glowing waves, a doctor beside her at night.",
    credit: AI_CREDIT,
  },
  'NV-L02-022': {
    src: require('../../assets/lesson-illustrations/NV-L02-022.jpg'),
    alt: "A dialysis unit: a patient reclines in a chair with lines to a machine, a nurse checking the connection.",
    credit: AI_CREDIT,
  },
  'NV-L02-023': {
    src: require('../../assets/lesson-illustrations/NV-L02-023.jpg'),
    alt: "A nurse holds a plain measuring jug at a patient's bedside and records on a blank chart.",
    credit: AI_CREDIT,
  },
  'NV-L02-024': {
    src: require('../../assets/lesson-illustrations/NV-L02-024.jpg'),
    alt: "A nurse helps a patient in bed eat from a tray, guiding the spoon.",
    credit: AI_CREDIT,
  },
  'NV-L02-025': {
    src: require('../../assets/lesson-illustrations/NV-L02-025.jpg'),
    alt: "A nurse and a patient sit at a table with plates of vegetables, bread and fruit, talking about the food.",
    credit: AI_CREDIT,
  },
  'NV-L02-026': {
    src: require('../../assets/lesson-illustrations/NV-L02-026.jpg'),
    alt: "A nurse gently examines the front of a patient's neck while the patient swallows.",
    credit: AI_CREDIT,
  },
  'NV-L02-027': {
    src: require('../../assets/lesson-illustrations/NV-L02-027.jpg'),
    alt: "A patient pricks their fingertip and holds a small glucose meter while a nurse guides their hand.",
    credit: AI_CREDIT,
  },
  'NV-L02-028': {
    src: require('../../assets/lesson-illustrations/NV-L02-028.jpg'),
    alt: "A midwife and an expectant mother look together at an ultrasound screen showing only soft abstract shapes.",
    credit: AI_CREDIT,
  },
  'NV-L02-029': {
    src: require('../../assets/lesson-illustrations/NV-L02-029.jpg'),
    alt: "A nurse hangs a bag of clear fluid on an IV stand beside a patient's bed.",
    credit: AI_CREDIT,
  },
  'NV-L02-030': {
    src: require('../../assets/lesson-illustrations/NV-L02-030.jpg'),
    alt: "A nurse adjusts an IV line while watching a monitor, a patient asleep in the bed at night.",
    credit: AI_CREDIT,
  },
  'NV-L02-031': {
    src: require('../../assets/lesson-illustrations/NV-L02-031.jpg'),
    alt: "A doctor and two nurses discuss a case at a patient's bedside, one nurse pointing at the monitor.",
    credit: AI_CREDIT,
  },
  'NV-L02-032': {
    src: require('../../assets/lesson-illustrations/NV-L02-032.jpg'),
    alt: "Four nursing students revise together at a table of books and notes, one explaining with a pencil in the air.",
    credit: AI_CREDIT,
  },
  'micro-01': {
    src: require('../../assets/lesson-illustrations/micro-01.jpg'),
    alt: "A nurse in a corridor explains to two colleagues how an infection passes from one place to another, a soft trail of glowing dots behind her.",
    credit: AI_CREDIT,
  },
  'micro-02': {
    src: require('../../assets/lesson-illustrations/micro-02.jpg'),
    alt: "A nurse washes her hands at a ward sink with a foot-pedal tap, paper towels beside her, another nurse waiting.",
    credit: AI_CREDIT,
  },
  'NV-L03-001': {
    src: require('../../assets/lesson-illustrations/NV-L03-001.jpg'),
    alt: "Three nursing students look at closed petri dishes in a microbiology lab, one holding a dish to the light.",
    credit: AI_CREDIT,
  },
  'NV-L03-002': {
    src: require('../../assets/lesson-illustrations/NV-L03-002.jpg'),
    alt: "A lecturer in a lab coat points at a petri dish while two students lean in, another student at a microscope.",
    credit: AI_CREDIT,
  },
  'NV-L03-003': {
    src: require('../../assets/lesson-illustrations/NV-L03-003.jpg'),
    alt: "A laboratory technician in gloves holds a petri dish with bacterial colonies up to the light, racks of tubes behind her.",
    credit: AI_CREDIT,
  },
  'NV-L03-004': {
    src: require('../../assets/lesson-illustrations/NV-L03-004.jpg'),
    alt: "A nurse in full protective equipment leans over a very ill patient and adjusts an oxygen mask.",
    credit: AI_CREDIT,
  },
  'NV-L03-005': {
    src: require('../../assets/lesson-illustrations/NV-L03-005.jpg'),
    alt: "A researcher in a lab coat and gloves works at a biosafety cabinet with racks of sealed tubes.",
    credit: AI_CREDIT,
  },
  'NV-L03-006': {
    src: require('../../assets/lesson-illustrations/NV-L03-006.jpg'),
    alt: "A nurse kneels to examine an older patient's foot carefully with gloved hands, a towel beneath the foot.",
    credit: AI_CREDIT,
  },
  'NV-L03-007': {
    src: require('../../assets/lesson-illustrations/NV-L03-007.jpg'),
    alt: "A community nurse talks with a mother holding her small child in a village doorway, a covered water container beside them.",
    credit: AI_CREDIT,
  },
  'NV-L03-008': {
    src: require('../../assets/lesson-illustrations/NV-L03-008.jpg'),
    alt: "A mother breastfeeds her baby in a warm room while a nurse quietly arranges a blanket.",
    credit: AI_CREDIT,
  },
  'NV-L03-009': {
    src: require('../../assets/lesson-illustrations/NV-L03-009.jpg'),
    alt: "A nurse in clean gloves checks an intravenous site on a patient's hand, a dressing tray beside the bed.",
    credit: AI_CREDIT,
  },
  'NV-L03-010': {
    src: require('../../assets/lesson-illustrations/NV-L03-010.jpg'),
    alt: "A nurse examines a patient's lower leg where redness spreads around a small wound.",
    credit: AI_CREDIT,
  },
  'NV-L03-011': {
    src: require('../../assets/lesson-illustrations/NV-L03-011.jpg'),
    alt: "A nurse prepares an antibiotic infusion, holding a vial and syringe over a tray with a bag of fluid.",
    credit: AI_CREDIT,
  },
  'NV-L03-012': {
    src: require('../../assets/lesson-illustrations/NV-L03-012.jpg'),
    alt: "A nurse in gloves seals a specimen container with a blank label and places it in a rack.",
    credit: AI_CREDIT,
  },
  'NV-L03-013': {
    src: require('../../assets/lesson-illustrations/NV-L03-013.jpg'),
    alt: "A nurse in gloves wipes a patient's bedside table with a disinfectant cloth, a tray of used cups set aside.",
    credit: AI_CREDIT,
  },
  'NV-L03-014': {
    src: require('../../assets/lesson-illustrations/NV-L03-014.jpg'),
    alt: "A nurse wearing a mask stands in a shared ward where a patient coughs into a tissue, a window open.",
    credit: AI_CREDIT,
  },
  'NV-L03-015': {
    src: require('../../assets/lesson-illustrations/NV-L03-015.jpg'),
    alt: "A nurse pulls on clean gloves at a patient's bedside before touching the patient's arm.",
    credit: AI_CREDIT,
  },
  'NV-L03-016': {
    src: require('../../assets/lesson-illustrations/NV-L03-016.jpg'),
    alt: "A nurse in full protective equipment steps through the doorway of a single room with a blank notice on the door.",
    credit: AI_CREDIT,
  },
  'NV-L03-017': {
    src: require('../../assets/lesson-illustrations/NV-L03-017.jpg'),
    alt: "A nurse rubs alcohol gel into her hands at the foot of a patient's bed while the patient smiles.",
    credit: AI_CREDIT,
  },
  'NV-L03-018': {
    src: require('../../assets/lesson-illustrations/NV-L03-018.jpg'),
    alt: "A nurse peels off a protective gown and drops it into a bin while a colleague guides her.",
    credit: AI_CREDIT,
  },
  'NV-L03-019': {
    src: require('../../assets/lesson-illustrations/NV-L03-019.jpg'),
    alt: "A nurse in sterile gloves arranges instruments on a sterile drape over a trolley, an assistant standing back.",
    credit: AI_CREDIT,
  },
  'NV-L03-020': {
    src: require('../../assets/lesson-illustrations/NV-L03-020.jpg'),
    alt: "A nurse in sterile gloves performs a dressing change while an assistant holds open a sterile pack.",
    credit: AI_CREDIT,
  },
  'NV-L03-021': {
    src: require('../../assets/lesson-illustrations/NV-L03-021.jpg'),
    alt: "A technician in gloves loads trays of instruments into a large autoclave in a sterile services room.",
    credit: AI_CREDIT,
  },
  'NV-L03-022': {
    src: require('../../assets/lesson-illustrations/NV-L03-022.jpg'),
    alt: "A cleaner mops a ward floor while a nurse wipes a bed rail and a patient sits up smiling.",
    credit: AI_CREDIT,
  },
  'NV-L03-023': {
    src: require('../../assets/lesson-illustrations/NV-L03-023.jpg'),
    alt: "A doctor, a nurse and a pharmacist discuss a blank chart at the nurses' station, a computer beside them.",
    credit: AI_CREDIT,
  },
  'NV-L03-024': {
    src: require('../../assets/lesson-illustrations/NV-L03-024.jpg'),
    alt: "A nurse in protective equipment talks through the glass door of an isolation room to a patient inside, one hand raised in greeting.",
    credit: AI_CREDIT,
  },
  'NV-L03-025': {
    src: require('../../assets/lesson-illustrations/NV-L03-025.jpg'),
    alt: "A nurse gently cleans a child's scraped knee while the child sits on a parent's lap, a first aid tray beside them.",
    credit: AI_CREDIT,
  },
  'NV-L03-026': {
    src: require('../../assets/lesson-illustrations/NV-L03-026.jpg'),
    alt: "A nurse examines a patient's red, swollen knee with both hands, the patient lying on a couch.",
    credit: AI_CREDIT,
  },
  'NV-L03-027': {
    src: require('../../assets/lesson-illustrations/NV-L03-027.jpg'),
    alt: "A young researcher at a microscope with soft glowing abstract cell-like shapes floating around her.",
    credit: AI_CREDIT,
  },
  'NV-L03-028': {
    src: require('../../assets/lesson-illustrations/NV-L03-028.jpg'),
    alt: "A nurse draws blood into a small rack of tubes in a treatment room, a tourniquet on the patient's arm.",
    credit: AI_CREDIT,
  },
  'NV-L03-029': {
    src: require('../../assets/lesson-illustrations/NV-L03-029.jpg'),
    alt: "A laboratory technician holds a sealed test tube up to the light with a rack of tubes in front of her.",
    credit: AI_CREDIT,
  },
  'NV-L03-030': {
    src: require('../../assets/lesson-illustrations/NV-L03-030.jpg'),
    alt: "A lecturer beside a blank board explains to four students, abstract glowing circles drifting around them.",
    credit: AI_CREDIT,
  },
  'NV-L03-031': {
    src: require('../../assets/lesson-illustrations/NV-L03-031.jpg'),
    alt: "A nurse gives an injection into a young child's upper arm while the mother holds the child close.",
    credit: AI_CREDIT,
  },
  'NV-L03-032': {
    src: require('../../assets/lesson-illustrations/NV-L03-032.jpg'),
    alt: "A nurse opens a small vaccine fridge and checks a thermometer, trays of vials inside.",
    credit: AI_CREDIT,
  },
  'NV-L03-033': {
    src: require('../../assets/lesson-illustrations/NV-L03-033.jpg'),
    alt: "An emergency: a nurse and a doctor attend a patient who has collapsed in a chair with a rash on the arm, the nurse holding a syringe.",
    credit: AI_CREDIT,
  },
  'NV-L03-034': {
    src: require('../../assets/lesson-illustrations/NV-L03-034.jpg'),
    alt: "A nurse in protective equipment cares for a frail patient alone in a single room, adjusting a blanket.",
    credit: AI_CREDIT,
  },
  'NV-L03-035': {
    src: require('../../assets/lesson-illustrations/NV-L03-035.jpg'),
    alt: "A doctor, a ward nurse and an infection control nurse talk at a patient's bedside, the patient listening.",
    credit: AI_CREDIT,
  },
  'NV-L03-036': {
    src: require('../../assets/lesson-illustrations/NV-L03-036.jpg'),
    alt: "Four nursing students revise around a table of books and tea, one holding up a petri dish, all laughing.",
    credit: AI_CREDIT,
  },
  'NV-L04-001': {
    src: require('../../assets/lesson-illustrations/NV-L04-001.jpg'),
    alt: "A nurse sits at a small table with a seated patient, leaning forward and listening, a blank notepad in her hand.",
    credit: AI_CREDIT,
  },
  'NV-L04-002': {
    src: require('../../assets/lesson-illustrations/NV-L04-002.jpg'),
    alt: "A nurse with a clipboard asks a patient in bed about symptoms while the patient gestures toward their chest.",
    credit: AI_CREDIT,
  },
  'NV-L04-003': {
    src: require('../../assets/lesson-illustrations/NV-L04-003.jpg'),
    alt: "A nurse begins a physical assessment with her hands gently on a seated patient's shoulders, a stethoscope around her neck.",
    credit: AI_CREDIT,
  },
  'NV-L04-004': {
    src: require('../../assets/lesson-illustrations/NV-L04-004.jpg'),
    alt: "A nurse takes a patient's blood pressure while a second nurse records on a blank chart, a thermometer and pulse oximeter on the tray.",
    credit: AI_CREDIT,
  },
  'NV-L04-005': {
    src: require('../../assets/lesson-illustrations/NV-L04-005.jpg'),
    alt: "A nurse charts beside a monitor showing abstract glowing trend lines rising, her brow drawn, the patient resting behind her at night.",
    credit: AI_CREDIT,
  },
  'NV-L04-006': {
    src: require('../../assets/lesson-illustrations/NV-L04-006.jpg'),
    alt: "A nurse sits beside a patient who gestures toward their lower back while describing pain, the nurse listening with a pen over a blank page.",
    credit: AI_CREDIT,
  },
  'NV-L04-007': {
    src: require('../../assets/lesson-illustrations/NV-L04-007.jpg'),
    alt: "A nurse shows a patient a set of blank pain scale cards and the patient points at one.",
    credit: AI_CREDIT,
  },
  'NV-L04-008': {
    src: require('../../assets/lesson-illustrations/NV-L04-008.jpg'),
    alt: "A nurse performs a head-to-toe assessment on a patient standing beside a bed, hands gently at the patient's neck.",
    credit: AI_CREDIT,
  },
  'NV-L04-009': {
    src: require('../../assets/lesson-illustrations/NV-L04-009.jpg'),
    alt: "A nurse listens with a stethoscope to a patient's chest while her other hand rests on the patient's wrist counting a pulse.",
    credit: AI_CREDIT,
  },
  'NV-L04-010': {
    src: require('../../assets/lesson-illustrations/NV-L04-010.jpg'),
    alt: "A nurse listens to a patient's heart with a stethoscope, eyes closed in concentration, the patient lying still.",
    credit: AI_CREDIT,
  },
  'cardio-01': {
    src: require('../../assets/lesson-illustrations/cardio-01.jpg'),
    alt: "A nurse feels a patient's radial pulse while looking at a monitor with abstract glowing waves, the patient sitting up and smiling.",
    credit: AI_CREDIT,
  },
  'cardio-02': {
    src: require('../../assets/lesson-illustrations/cardio-02.jpg'),
    alt: "A nurse studies an ECG trace on a monitor while a doctor leans in beside her, urgent focus, dim ward at night.",
    credit: AI_CREDIT,
  },
  'NV-L04-011': {
    src: require('../../assets/lesson-illustrations/NV-L04-011.jpg'),
    alt: "A nurse watches a patient's breathing, one hand on the patient's shoulder, the patient sitting upright and working to breathe.",
    credit: AI_CREDIT,
  },
  'NV-L04-012': {
    src: require('../../assets/lesson-illustrations/NV-L04-012.jpg'),
    alt: "A nurse listens to a patient's back with a stethoscope while the patient breathes deeply.",
    credit: AI_CREDIT,
  },
  'NV-L04-013': {
    src: require('../../assets/lesson-illustrations/NV-L04-013.jpg'),
    alt: "A nurse holds a patient's hand and speaks to them to check responsiveness as the patient's eyes open, a penlight on the blanket.",
    credit: AI_CREDIT,
  },
  'NV-L04-014': {
    src: require('../../assets/lesson-illustrations/NV-L04-014.jpg'),
    alt: "A nurse asks a patient to follow her finger with their eyes, a small penlight in her hand.",
    credit: AI_CREDIT,
  },
  'NV-L05-028': {
    src: require('../../assets/lesson-illustrations/NV-L05-028.jpg'),
    alt: "A nurse settles a patient in bed after placing a urinary catheter and checks the drainage bag hanging on the frame.",
    credit: AI_CREDIT,
  },
  'NV-L04-015': {
    src: require('../../assets/lesson-illustrations/NV-L04-015.jpg'),
    alt: "A nurse palpates a patient's abdomen with warm hands while the patient lies relaxed on their back.",
    credit: AI_CREDIT,
  },
  'NV-L04-016': {
    src: require('../../assets/lesson-illustrations/NV-L04-016.jpg'),
    alt: "A nurse tests a patient's strength, asking them to raise both arms and then grip her hands.",
    credit: AI_CREDIT,
  },
  'NV-L04-017': {
    src: require('../../assets/lesson-illustrations/NV-L04-017.jpg'),
    alt: "A nurse inspects the skin of a patient's forearm with a pen torch, the arm resting on a pillow.",
    credit: AI_CREDIT,
  },
  'NV-L04-018': {
    src: require('../../assets/lesson-illustrations/NV-L04-018.jpg'),
    alt: "A nurse checks a pulse at the ankle and the swelling in a patient's foot, the leg propped on a cushion.",
    credit: AI_CREDIT,
  },
  'NV-L04-019': {
    src: require('../../assets/lesson-illustrations/NV-L04-019.jpg'),
    alt: "A nurse does a focused chest check at the bedside while a colleague with an assessment folder waits in the doorway.",
    credit: AI_CREDIT,
  },
  'NV-L04-020': {
    src: require('../../assets/lesson-illustrations/NV-L04-020.jpg'),
    alt: "A nurse kneels beside an older patient seated in a chair, steadying them by the shoulder, a walking frame close by.",
    credit: AI_CREDIT,
  },
  'NV-L04-021': {
    src: require('../../assets/lesson-illustrations/NV-L04-021.jpg'),
    alt: "A nurse draws the stages of a care cycle on a blank whiteboard for four colleagues.",
    credit: AI_CREDIT,
  },
  'NV-L04-022': {
    src: require('../../assets/lesson-illustrations/NV-L04-022.jpg'),
    alt: "A nurse works through a stack of folders at a desk with a laptop, a colleague leaning in to help.",
    credit: AI_CREDIT,
  },
  'NV-L04-023': {
    src: require('../../assets/lesson-illustrations/NV-L04-023.jpg'),
    alt: "A nurse and a patient plan goals together, the nurse writing three short lines on a blank sheet.",
    credit: AI_CREDIT,
  },
  'NV-L04-024': {
    src: require('../../assets/lesson-illustrations/NV-L04-024.jpg'),
    alt: "A nurse pins a care plan sheet to the wall beside a patient's bed while the patient watches.",
    credit: AI_CREDIT,
  },
  'NV-L04-025': {
    src: require('../../assets/lesson-illustrations/NV-L04-025.jpg'),
    alt: "A nurse assesses a patient slumped in a chair in a corridor, calling to a colleague hurrying towards them.",
    credit: AI_CREDIT,
  },
  'NV-L04-026': {
    src: require('../../assets/lesson-illustrations/NV-L04-026.jpg'),
    alt: "A nurse stacks three blocks on a table to show care priorities, a patient smiling across from her.",
    credit: AI_CREDIT,
  },
  'NV-L04-027': {
    src: require('../../assets/lesson-illustrations/NV-L04-027.jpg'),
    alt: "A nurse pauses at a bedside with a thoughtful expression, hand on the bed rail, noticing something about the patient.",
    credit: AI_CREDIT,
  },
  'NV-L04-028': {
    src: require('../../assets/lesson-illustrations/NV-L04-028.jpg'),
    alt: "A nurse weighs a clinical decision at the bedside with a folder, a monitor at the head of the bed and a colleague listening.",
    credit: AI_CREDIT,
  },
  'NV-L04-029': {
    src: require('../../assets/lesson-illustrations/NV-L04-029.jpg'),
    alt: "A nurse leans towards a pale, unwell patient with a hand on their wrist, alert to the change.",
    credit: AI_CREDIT,
  },
  'NV-L04-030': {
    src: require('../../assets/lesson-illustrations/NV-L04-030.jpg'),
    alt: "A nurse telephones for help from the ward desk while a colleague moves towards the patient's bed.",
    credit: AI_CREDIT,
  },
  'NV-L04-031': {
    src: require('../../assets/lesson-illustrations/NV-L04-031.jpg'),
    alt: "One nurse gives a spoken handover while another sits with a folder taking notes.",
    credit: AI_CREDIT,
  },
  'NV-L04-032': {
    src: require('../../assets/lesson-illustrations/NV-L04-032.jpg'),
    alt: "A nurse writes careful notes at a desk with a colleague reviewing the folder beside her.",
    credit: AI_CREDIT,
  },
  'NV-L04-033': {
    src: require('../../assets/lesson-illustrations/NV-L04-033.jpg'),
    alt: "A nurse listens and writes as a patient describes their pain and points to their shoulder.",
    credit: AI_CREDIT,
  },
  'NV-L04-034': {
    src: require('../../assets/lesson-illustrations/NV-L04-034.jpg'),
    alt: "A nurse groups coloured cards of findings on a table, talking the clusters through with a colleague.",
    credit: AI_CREDIT,
  },
  'NV-L04-035': {
    src: require('../../assets/lesson-illustrations/NV-L04-035.jpg'),
    alt: "A nurse and a patient review progress together, the nurse ticking a blank sheet as the patient gives a thumbs up.",
    credit: AI_CREDIT,
  },
  'NV-L04-036': {
    src: require('../../assets/lesson-illustrations/NV-L04-036.jpg'),
    alt: "A nurse stops in a busy corridor to think a decision through while colleagues pass behind her.",
    credit: AI_CREDIT,
  },
  'NV-L04-037': {
    src: require('../../assets/lesson-illustrations/NV-L04-037.jpg'),
    alt: "A nurse at the ward desk delegates, handing a folder to a junior colleague and pointing down the corridor.",
    credit: AI_CREDIT,
  },
  'NV-L04-038': {
    src: require('../../assets/lesson-illustrations/NV-L04-038.jpg'),
    alt: "A nurse reaches for the call bell beside a flushed, shivering patient, recognising a warning sign.",
    credit: AI_CREDIT,
  },
  'NV-L04-039': {
    src: require('../../assets/lesson-illustrations/NV-L04-039.jpg'),
    alt: "A nurse walks beside a patient using a walking stick, one hand ready at the patient's arm.",
    credit: AI_CREDIT,
  },
  'NV-L04-040': {
    src: require('../../assets/lesson-illustrations/NV-L04-040.jpg'),
    alt: "Two nurses hand over at the bedside with the patient facing them and included in the conversation.",
    credit: AI_CREDIT,
  },
  'NV-L04-041': {
    src: require('../../assets/lesson-illustrations/NV-L04-041.jpg'),
    alt: "A nurse brings the whole picture together at the bedside with a doctor and a colleague, the patient listening.",
    credit: AI_CREDIT,
  },
  'NV-L04-042': {
    src: require('../../assets/lesson-illustrations/NV-L04-042.jpg'),
    alt: "Four nursing students revise together at a table with books and tea, one explaining with a stethoscope in hand.",
    credit: AI_CREDIT,
  },
  'cardio-03': {
    src: require('../../assets/lesson-illustrations/cardio-03.jpg'),
    alt: "A nurse kneels beside a patient clutching their chest in a chair while a colleague hurries in with a portable monitor.",
    credit: AI_CREDIT,
  },
  'NV-L06-001': {
    src: require('../../assets/lesson-illustrations/NV-L06-001.jpg'),
    alt: "A nurse at a medication trolley holds two differently shaped medicine boxes and checks a blank label with a colleague.",
    credit: AI_CREDIT,
  },
  'NV-L06-002': {
    src: require('../../assets/lesson-illustrations/NV-L06-002.jpg'),
    alt: "A nurse hands a patient a tablet and a glass of water, an inhaler and a patch box on the bedside table.",
    credit: AI_CREDIT,
  },
  'NV-L06-003': {
    src: require('../../assets/lesson-illustrations/NV-L06-003.jpg'),
    alt: "A nurse draws medicine from a small vial into a syringe at the bedside while the patient watches.",
    credit: AI_CREDIT,
  },
  'NV-L06-004': {
    src: require('../../assets/lesson-illustrations/NV-L06-004.jpg'),
    alt: "A nurse explains a medicine to a patient with a hand on their shoulder, a doctor beside her with a folder.",
    credit: AI_CREDIT,
  },
  'NV-L06-005': {
    src: require('../../assets/lesson-illustrations/NV-L06-005.jpg'),
    alt: "A nurse checks an IV bag and the urine bag hanging by a patient's bed, glancing at the patient.",
    credit: AI_CREDIT,
  },
  'NV-L06-006': {
    src: require('../../assets/lesson-illustrations/NV-L06-006.jpg'),
    alt: "A nurse and a pharmacist with a folder discuss a vial at the bedside while the patient listens.",
    credit: AI_CREDIT,
  },
  'NV-L06-007': {
    src: require('../../assets/lesson-illustrations/NV-L06-007.jpg'),
    alt: "A nurse measures liquid medicine into a small cup at the trolley, focused and precise.",
    credit: AI_CREDIT,
  },
  'NV-L06-008': {
    src: require('../../assets/lesson-illustrations/NV-L06-008.jpg'),
    alt: "An older patient sits at a table with several medicine boxes while a nurse and a pharmacist review them.",
    credit: AI_CREDIT,
  },
  'NV-L06-009': {
    src: require('../../assets/lesson-illustrations/NV-L06-009.jpg'),
    alt: "A nurse hangs an IV antibiotic bag on the stand beside a patient's bed and checks the line.",
    credit: AI_CREDIT,
  },
  'NV-L06-010': {
    src: require('../../assets/lesson-illustrations/NV-L06-010.jpg'),
    alt: "A doctor and a nurse talk at a desk with a laptop and a patient folder, weighing whether an antibiotic is needed.",
    credit: AI_CREDIT,
  },
  'NV-L06-011': {
    src: require('../../assets/lesson-illustrations/NV-L06-011.jpg'),
    alt: "A nurse hands a patient two tablets and a glass of water in a warm ward bay.",
    credit: AI_CREDIT,
  },
  'NV-L06-012': {
    src: require('../../assets/lesson-illustrations/NV-L06-012.jpg'),
    alt: "A nurse sits beside a patient in bed, one hand on their arm, listening to how the pain is.",
    credit: AI_CREDIT,
  },
  'NV-L06-013': {
    src: require('../../assets/lesson-illustrations/NV-L06-013.jpg'),
    alt: "A nurse takes a patient's blood pressure with a cuff around the upper arm.",
    credit: AI_CREDIT,
  },
  'NV-L06-014': {
    src: require('../../assets/lesson-illustrations/NV-L06-014.jpg'),
    alt: "A nurse walks beside a patient holding an IV stand on the way to the bathroom.",
    credit: AI_CREDIT,
  },
  'NV-L06-015': {
    src: require('../../assets/lesson-illustrations/NV-L06-015.jpg'),
    alt: "A nurse presses cotton on a patient's arm after an injection and checks for bruising.",
    credit: AI_CREDIT,
  },
  'NV-L06-016': {
    src: require('../../assets/lesson-illustrations/NV-L06-016.jpg'),
    alt: "A nurse prepares an insulin pen at the bedside and shows it to the patient before use.",
    credit: AI_CREDIT,
  },
};

export function lessonImage(id: string): LessonImage | undefined {
  return LESSON_IMAGES[id];
}
