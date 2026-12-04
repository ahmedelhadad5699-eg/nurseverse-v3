// NurseVerse V3 - German for nursing, level A1 (absolute beginner).
// Every noun's article and plural was checked against de.wiktionary.org
// (der Patient, der Arzt, das Krankenhaus, die Krankenschwester, der
// Krankenpfleger, das Medikament, das Bett, das Zimmer, die Tablette,
// die Spritze, das Fieber, der Schmerz, der Blutdruck, der Termin,
// die Apotheke, die Hilfe). The Arabic-letter line is an approximation
// of the pronunciation, not a replacement for hearing the word.
import type { FlashcardDeck } from './types';

export const GERMAN_DECKS: FlashcardDeck[] = [
  {
    "id": "deck-de-hospital",
    "title": "German A1: Hospital words",
    "titleAr": "ألماني A1: كلمات المستشفى",
    "description": "Front: German with its article. Arabic line under it: how to say it, in Arabic letters (approximate). Back: meaning and plural.",
    "descriptionAr": "الوجه: الكلمة الألماني بالأداة بتاعتها. تحتها النطق بحروف عربي (تقريبي). الظهر: المعنى والجمع.",
    "cards": [
      {
        "id": "de-hosp-01",
        "front": "der Patient",
        "frontAr": "دير باتسيِينت",
        "back": "patient (male). Plural: die Patienten",
        "backAr": "المريض. الجمع: die Patienten"
      },
      {
        "id": "de-hosp-02",
        "front": "der Arzt",
        "frontAr": "دير آرتست",
        "back": "doctor (male). Plural: die Ärzte",
        "backAr": "الدكتور. الجمع: die Ärzte"
      },
      {
        "id": "de-hosp-03",
        "front": "das Krankenhaus",
        "frontAr": "داس كرانكنهاوس",
        "back": "hospital. Plural: die Krankenhäuser",
        "backAr": "المستشفى. الجمع: die Krankenhäuser"
      },
      {
        "id": "de-hosp-04",
        "front": "die Krankenschwester",
        "frontAr": "دي كرانكنشفيستر",
        "back": "nurse (female). Plural: die Krankenschwestern",
        "backAr": "الممرضة. الجمع: die Krankenschwestern"
      },
      {
        "id": "de-hosp-05",
        "front": "das Medikament",
        "frontAr": "داس ميديكامنت",
        "back": "medication. Plural: die Medikamente",
        "backAr": "الدوا. الجمع: die Medikamente"
      },
      {
        "id": "de-hosp-06",
        "front": "das Bett",
        "frontAr": "داس بيت",
        "back": "bed. Plural: die Betten",
        "backAr": "السرير. الجمع: die Betten"
      },
      {
        "id": "de-hosp-07",
        "front": "das Zimmer",
        "frontAr": "داس تسيمر",
        "back": "room. Plural: die Zimmer",
        "backAr": "الأوضة. الجمع: die Zimmer"
      },
      {
        "id": "de-hosp-08",
        "front": "die Tablette",
        "frontAr": "دي تابليته",
        "back": "tablet, pill. Plural: die Tabletten",
        "backAr": "القرص / الحبّاية. الجمع: die Tabletten"
      },
      {
        "id": "de-hosp-09",
        "front": "die Spritze",
        "frontAr": "دي شبريتسه",
        "back": "syringe, injection. Plural: die Spritzen",
        "backAr": "السرنجة / الحقنة. الجمع: die Spritzen"
      },
      {
        "id": "de-hosp-10",
        "front": "das Fieber",
        "frontAr": "داس فيبر",
        "back": "fever",
        "backAr": "السخونية / الحمّى"
      },
      {
        "id": "de-hosp-11",
        "front": "der Schmerz",
        "frontAr": "دير شميرتس",
        "back": "pain. Plural: die Schmerzen",
        "backAr": "الألم. الجمع: die Schmerzen"
      },
      {
        "id": "de-hosp-12",
        "front": "der Blutdruck",
        "frontAr": "دير بلوتدروك",
        "back": "blood pressure",
        "backAr": "ضغط الدم"
      },
      {
        "id": "de-hosp-13",
        "front": "der Termin",
        "frontAr": "دير تيرمين",
        "back": "appointment. Plural: die Termine",
        "backAr": "الميعاد. الجمع: die Termine"
      },
      {
        "id": "de-hosp-14",
        "front": "die Apotheke",
        "frontAr": "دي آبوتيكه",
        "back": "pharmacy. Plural: die Apotheken",
        "backAr": "الصيدلية. الجمع: die Apotheken"
      },
      {
        "id": "de-hosp-15",
        "front": "die Hilfe",
        "frontAr": "دي هيلفه",
        "back": "help",
        "backAr": "المساعدة"
      },
      {
        "id": "de-hosp-16",
        "front": "der Krankenpfleger",
        "frontAr": "دير كرانكنبفليجر",
        "back": "nurse (male). Plural: die Krankenpfleger",
        "backAr": "الممرض. الجمع: die Krankenpfleger"
      }
    ]
  },
  {
    "id": "deck-de-greetings",
    "title": "German A1: Greetings and first sentences",
    "titleAr": "ألماني A1: التحيات وأول جمل",
    "description": "Greetings, politeness and the sentences you need on day one.",
    "descriptionAr": "التحيات والمجاملات والجمل اللي محتاجها من أول يوم.",
    "cards": [
      {
        "id": "de-greet-01",
        "front": "Hallo",
        "frontAr": "هالّو",
        "back": "Hello",
        "backAr": "أهلاً"
      },
      {
        "id": "de-greet-02",
        "front": "Guten Morgen",
        "frontAr": "جوتن مورجن",
        "back": "Good morning",
        "backAr": "صباح الخير"
      },
      {
        "id": "de-greet-03",
        "front": "Guten Tag",
        "frontAr": "جوتن تاك",
        "back": "Good day (hello, daytime)",
        "backAr": "نهارك سعيد / مساء الخير في النهار"
      },
      {
        "id": "de-greet-04",
        "front": "Guten Abend",
        "frontAr": "جوتن آبنت",
        "back": "Good evening",
        "backAr": "مساء الخير"
      },
      {
        "id": "de-greet-05",
        "front": "Gute Nacht",
        "frontAr": "جوته ناخت",
        "back": "Good night",
        "backAr": "تصبح على خير"
      },
      {
        "id": "de-greet-06",
        "front": "Auf Wiedersehen",
        "frontAr": "آوف فيدرزين",
        "back": "Goodbye",
        "backAr": "مع السلامة"
      },
      {
        "id": "de-greet-07",
        "front": "Bitte",
        "frontAr": "بيته",
        "back": "Please / You're welcome",
        "backAr": "من فضلك / العفو"
      },
      {
        "id": "de-greet-08",
        "front": "Danke",
        "frontAr": "دانكه",
        "back": "Thank you",
        "backAr": "شكراً"
      },
      {
        "id": "de-greet-09",
        "front": "Entschuldigung",
        "frontAr": "إنتشولديجونج",
        "back": "Excuse me / Sorry",
        "backAr": "عن إذنك / آسف"
      },
      {
        "id": "de-greet-10",
        "front": "Ja",
        "frontAr": "يا",
        "back": "Yes",
        "backAr": "أيوه"
      },
      {
        "id": "de-greet-11",
        "front": "Nein",
        "frontAr": "ناين",
        "back": "No",
        "backAr": "لأ"
      },
      {
        "id": "de-greet-12",
        "front": "Ich bin Krankenpfleger.",
        "frontAr": "إيش بين كرانكنبفليجر",
        "back": "I am a nurse (male).",
        "backAr": "أنا ممرض."
      },
      {
        "id": "de-greet-13",
        "front": "Ich heiße Ahmed.",
        "frontAr": "إيش هايسه أحمد",
        "back": "My name is Ahmed.",
        "backAr": "اسمي أحمد."
      },
      {
        "id": "de-greet-14",
        "front": "Ich verstehe nicht.",
        "frontAr": "إيش فرشتيهه نيشت",
        "back": "I don't understand.",
        "backAr": "أنا مش فاهم."
      },
      {
        "id": "de-greet-15",
        "front": "Noch einmal, bitte.",
        "frontAr": "نوخ آينمال، بيته",
        "back": "Once more, please.",
        "backAr": "مرة تانية من فضلك."
      },
      {
        "id": "de-greet-16",
        "front": "Wie geht es Ihnen?",
        "frontAr": "في جيت إس إينن",
        "back": "How are you? (formal)",
        "backAr": "إزيك؟ (بشكل رسمي)"
      }
    ]
  },
  {
    "id": "deck-de-numbers",
    "title": "German A1: Numbers 1 to 10",
    "titleAr": "ألماني A1: الأرقام من 1 لـ 10",
    "description": "Count from eins to zehn.",
    "descriptionAr": "عدّ من eins لحد zehn.",
    "cards": [
      {
        "id": "de-num-01",
        "front": "eins",
        "frontAr": "آينس",
        "back": "1",
        "backAr": "واحد"
      },
      {
        "id": "de-num-02",
        "front": "zwei",
        "frontAr": "تسفاي",
        "back": "2",
        "backAr": "اتنين"
      },
      {
        "id": "de-num-03",
        "front": "drei",
        "frontAr": "درآي",
        "back": "3",
        "backAr": "تلاتة"
      },
      {
        "id": "de-num-04",
        "front": "vier",
        "frontAr": "فير",
        "back": "4",
        "backAr": "أربعة"
      },
      {
        "id": "de-num-05",
        "front": "fünf",
        "frontAr": "فونف",
        "back": "5",
        "backAr": "خمسة"
      },
      {
        "id": "de-num-06",
        "front": "sechs",
        "frontAr": "زيكس",
        "back": "6",
        "backAr": "ستة"
      },
      {
        "id": "de-num-07",
        "front": "sieben",
        "frontAr": "زيبن",
        "back": "7",
        "backAr": "سبعة"
      },
      {
        "id": "de-num-08",
        "front": "acht",
        "frontAr": "آخت",
        "back": "8",
        "backAr": "تمانية"
      },
      {
        "id": "de-num-09",
        "front": "neun",
        "frontAr": "نوين",
        "back": "9",
        "backAr": "تسعة"
      },
      {
        "id": "de-num-10",
        "front": "zehn",
        "frontAr": "تسين",
        "back": "10",
        "backAr": "عشرة"
      }
    ]
  },
  {
    "id": "deck-de-ward",
    "title": "German A1: On the ward",
    "titleAr": "ألماني A1: في القسم",
    "description": "Short sentences you will hear and say at the bedside.",
    "descriptionAr": "جمل قصيرة هتسمعها وتقولها جنب السرير.",
    "cards": [
      {
        "id": "de-ward-01",
        "front": "Haben Sie Schmerzen?",
        "frontAr": "هابن زي شميرتسن",
        "back": "Do you have pain?",
        "backAr": "عندك ألم؟"
      },
      {
        "id": "de-ward-02",
        "front": "Haben Sie Fieber?",
        "frontAr": "هابن زي فيبر",
        "back": "Do you have a fever?",
        "backAr": "عندك سخونية؟"
      },
      {
        "id": "de-ward-03",
        "front": "Ich messe Ihren Blutdruck.",
        "frontAr": "إيش ميسه إيرن بلوتدروك",
        "back": "I am measuring your blood pressure.",
        "backAr": "هقيس لحضرتك الضغط."
      },
      {
        "id": "de-ward-04",
        "front": "Nehmen Sie diese Tablette.",
        "frontAr": "نيمن زي دييزه تابليته",
        "back": "Take this tablet.",
        "backAr": "خد القرص دا."
      },
      {
        "id": "de-ward-05",
        "front": "Ich brauche Hilfe.",
        "frontAr": "إيش براوخه هيلفه",
        "back": "I need help.",
        "backAr": "محتاج مساعدة."
      },
      {
        "id": "de-ward-06",
        "front": "Sie haben einen Termin.",
        "frontAr": "زي هابن آينن تيرمين",
        "back": "You have an appointment.",
        "backAr": "عندك ميعاد."
      }
    ]
  }
];
