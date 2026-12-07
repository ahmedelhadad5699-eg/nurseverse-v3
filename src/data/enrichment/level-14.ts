// Phase 13 content completion — level 14 enrichment overlay.
// Case studies apply each lesson's own key points; English first, Arabic underneath.
// Study material awaiting human clinical review; no question or answer is touched.
import type { EnrichmentMap } from './types';

export const LEVEL_14_ENRICHMENT: EnrichmentMap = {
 "NV-L14-001": {
  "caseStudy": {
   "patient": "A quiet man with central chest pain arrives after a noisy patient with a sprained ankle; the waiting room is full.",
   "patientAr": "رجل هادئ بألم صدر مركزي يصل بعد مريض صاخب بالتواء كاحل؛ وغرفة الانتظار ممتلئة.",
   "vitals": [
    {
     "label": "Blood pressure",
     "labelAr": "ضغط الدم",
     "value": "104/68 mmHg"
    },
    {
     "label": "Heart rate",
     "labelAr": "نبض القلب",
     "value": "112/min"
    },
    {
     "label": "Respiratory rate",
     "labelAr": "معدل التنفس",
     "value": "22/min"
    },
    {
     "label": "Oxygen saturation",
     "labelAr": "تشبع الأكسجين",
     "value": "95% on room air"
    }
   ],
   "reasoningEn": "Manchester triage sorts by urgency, not arrival order or diagnosis: flow chart first, then discriminators, and the output is a maximum time to be seen. Colour is a waiting-time promise reflecting the clinical picture, not the queue.",
   "reasoningAr": "فرز مانشستر يرتب حسب الاستعجال لا ترتيب الوصول أو التشخيص: مخطط التدفق أولاً ثم المميزات، والمخرج أقصى وقت للرؤية. اللون وعد بوقت الانتظار يعكس الصورة السريرية لا الطابور.",
   "steps": [
    {
     "en": "Choose the chest-pain flow chart and apply discriminators",
     "ar": "اختر مخطط ألم الصدر وطبّق المميزات"
    },
    {
     "en": "Assign the priority the discriminators dictate, not queue position",
     "ar": "امنح الأولوية التي تمليها المميزات لا موضع الطابور"
    },
    {
     "en": "Start ECG and monitoring pathway for chest pain",
     "ar": "ابدأ مسار تخطيط القلب والمراقبة لألم الصدر"
    },
    {
     "en": "Re-triage waiting patients and document times",
     "ar": "أعد فرز المنتظرين ووثّق الأوقات"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: chest pain with sweating, vomiting or breathlessness",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: ألم صدر مع تعرق أو قيء أو ضيق نفس"
    },
    {
     "en": "Treating the monitor or a single number instead of reassessing the patient",
     "ar": "علاج الشاشة أو رقم واحد بدل إعادة تقييم المريض"
    },
    {
     "en": "Not rechecking after an intervention, or not telling the team what changed",
     "ar": "عدم إعادة الفحص بعد التدخل أو عدم إبلاغ الفريق بما تغيّر"
    }
   ],
   "escalate": [
    {
     "en": "Chest pain with sweating, vomiting or breathlessness",
     "ar": "ألم صدر مع تعرق أو قيء أو ضيق نفس"
    },
    {
     "en": "Any waiting patient deteriorating",
     "ar": "تدهور أي مريض منتظر"
    },
    {
     "en": "Priority downgraded to manage the queue",
     "ar": "تخفيض الأولوية لإدارة الطابور"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Choose the chest-pain flow chart and apply discriminators.",
     "aAr": "اختر مخطط ألم الصدر وطبّق المميزات."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Chest pain with sweating, vomiting or breathlessness.",
     "aAr": "ألم صدر مع تعرق أو قيء أو ضيق نفس."
    }
   ]
  }
 },
 "NV-L14-002": {
  "caseStudy": {
   "patient": "A woman with severe abdominal pain, pale and restless, will clearly need blood tests, imaging and IV treatment.",
   "patientAr": "سيدة بألم بطن شديد شاحبة وقلقة ستحتاج بوضوح تحاليل وتصويراً وعلاجاً وريدياً.",
   "vitals": [
    {
     "label": "Blood pressure",
     "labelAr": "ضغط الدم",
     "value": "88/54 mmHg"
    },
    {
     "label": "Heart rate",
     "labelAr": "نبض القلب",
     "value": "122/min"
    },
    {
     "label": "Respiratory rate",
     "labelAr": "معدل التنفس",
     "value": "26/min"
    },
    {
     "label": "Capillary refill",
     "labelAr": "امتلاء الشعيرات",
     "value": "Delayed, cool peripheries"
    }
   ],
   "reasoningEn": "ESI 1 needs immediate life-saving intervention; ESI 2 should not wait — high risk, new confusion or severe pain. Levels 3 to 5 are decided by expected resources, applied consistently.",
   "reasoningAr": "المستوى 1 يحتاج تدخلاً منقذاً فورياً؛ والمستوى 2 لا يجب أن ينتظر — خطر عالٍ أو تشوش جديد أو ألم شديد. المستويات 3 إلى 5 تقررها الموارد المتوقعة بثبات.",
   "steps": [
    {
     "en": "Ask first: does she need immediate life-saving intervention",
     "ar": "اسأل أولاً: هل تحتاج تدخلاً منقذاً فورياً"
    },
    {
     "en": "Decide if she is high risk and should not wait",
     "ar": "قرر إن كانت عالية الخطر ولا يجب أن تنتظر"
    },
    {
     "en": "Count expected resources only if she can safely wait",
     "ar": "عدّ الموارد المتوقعة فقط إن أمكنها الانتظار بأمان"
    },
    {
     "en": "Reassess and upgrade if pain or observations worsen",
     "ar": "أعد التقييم وارفع المستوى إن ساء الألم أو العلامات"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: signs of shock or rigid abdomen",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: علامات صدمة أو بطن متصلب"
    },
    {
     "en": "Treating the monitor or a single number instead of reassessing the patient",
     "ar": "علاج الشاشة أو رقم واحد بدل إعادة تقييم المريض"
    },
    {
     "en": "Not rechecking after an intervention, or not telling the team what changed",
     "ar": "عدم إعادة الفحص بعد التدخل أو عدم إبلاغ الفريق بما تغيّر"
    }
   ],
   "escalate": [
    {
     "en": "Signs of shock or rigid abdomen",
     "ar": "علامات صدمة أو بطن متصلب"
    },
    {
     "en": "New confusion or severe uncontrolled pain",
     "ar": "تشوش جديد أو ألم شديد غير مضبوط"
    },
    {
     "en": "Vaginal bleeding with possible pregnancy",
     "ar": "نزيف مهبلي مع احتمال حمل"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Ask first: does she need immediate life-saving intervention.",
     "aAr": "اسأل أولاً: هل تحتاج تدخلاً منقذاً فورياً."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Signs of shock or rigid abdomen.",
     "aAr": "علامات صدمة أو بطن متصلب."
    }
   ]
  }
 },
 "NV-L14-003": {
  "caseStudy": {
   "patient": "After a bus crash, twenty casualties arrive at once; several are walking, one is not breathing after airway repositioning.",
   "patientAr": "بعد حادث حافلة يصل عشرون مصاباً دفعة واحدة؛ عدة يمشون وواحد لا يتنفس بعد إعادة وضع مجرى الهواء.",
   "vitals": [
    {
     "label": "Blood pressure",
     "labelAr": "ضغط الدم",
     "value": "92/60 mmHg"
    },
    {
     "label": "Heart rate",
     "labelAr": "نبض القلب",
     "value": "124/min"
    },
    {
     "label": "Respiratory rate",
     "labelAr": "معدل التنفس",
     "value": "24/min"
    },
    {
     "label": "Oxygen saturation",
     "labelAr": "تشبع الأكسجين",
     "value": "93% on oxygen"
    }
   ],
   "reasoningEn": "Mass casualty triage does the most for the most patients: seconds per casualty, minimal treatment, transport priority before definitive care. Walking means green; the START sequence sorts the rest.",
   "reasoningAr": "فرز الإصابات الجماعية يفعل الأكثر لأكبر عدد: ثوانٍ لكل مصاب وعلاج أدنى وأولوية نقل قبل الرعاية النهائية. المشي يعني أخضر؛ وتسلسل START يفرز الباقين.",
   "steps": [
    {
     "en": "Direct everyone who can walk to the green area",
     "ar": "وجّه كل من يستطيع المشي لمنطقة الأخضر"
    },
    {
     "en": "Check breathing after airway repositioning, then rate",
     "ar": "افحص التنفس بعد إعادة وضع مجرى الهواء ثم المعدل"
    },
    {
     "en": "Check perfusion, then ability to follow commands",
     "ar": "افحص التروية ثم القدرة على اتباع الأوامر"
    },
    {
     "en": "Tag, report numbers by colour and start transport order",
     "ar": "ضع العلامات وأبلغ الأعداد بالألوان وابدأ ترتيب النقل"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: casualty count exceeding transport capacity",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: عدد مصابين يتجاوز قدرة النقل"
    },
    {
     "en": "Treating the monitor or a single number instead of reassessing the patient",
     "ar": "علاج الشاشة أو رقم واحد بدل إعادة تقييم المريض"
    },
    {
     "en": "Not rechecking after an intervention, or not telling the team what changed",
     "ar": "عدم إعادة الفحص بعد التدخل أو عدم إبلاغ الفريق بما تغيّر"
    }
   ],
   "escalate": [
    {
     "en": "Casualty count exceeding transport capacity",
     "ar": "عدد مصابين يتجاوز قدرة النقل"
    },
    {
     "en": "Uncontrolled bleeding in a red-tagged patient",
     "ar": "نزيف غير مضبوط بمريض أحمر"
    },
    {
     "en": "Children separated from carers in the chaos",
     "ar": "أطفال منفصلون عن مقدمي الرعاية في الفوضى"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Direct everyone who can walk to the green area.",
     "aAr": "وجّه كل من يستطيع المشي لمنطقة الأخضر."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Casualty count exceeding transport capacity.",
     "aAr": "عدد مصابين يتجاوز قدرة النقل."
    }
   ]
  }
 },
 "NV-L14-004": {
  "caseStudy": {
   "patient": "A breathless, drowsy patient arrives by ambulance; the team starts discussing diagnosis before checking the airway.",
   "patientAr": "مريض ضيق النفس ونعسان يصل بالإسعاف؛ والفريق يبدأ مناقشة التشخيص قبل فحص مجرى الهواء.",
   "vitals": [
    {
     "label": "Respiratory rate",
     "labelAr": "معدل التنفس",
     "value": "32/min"
    },
    {
     "label": "Oxygen saturation",
     "labelAr": "تشبع الأكسجين",
     "value": "89% on room air"
    },
    {
     "label": "Heart rate",
     "labelAr": "نبض القلب",
     "value": "116/min"
    },
    {
     "label": "Speech",
     "labelAr": "الكلام",
     "value": "Short phrases only"
    }
   ],
   "reasoningEn": "ABCDE is a fixed order because threats kill in a predictable order. Find a threat, treat it, then continue; in trauma catastrophic haemorrhage comes before airway.",
   "reasoningAr": "ABCDE ترتيب ثابت لأن التهديدات تقتل بترتيب متوقع. جد التهديد وعالجه ثم تابع؛ وفي الإصابات النزيف الكارثي قبل مجرى الهواء.",
   "steps": [
    {
     "en": "Assess airway, then breathing, treating threats as found",
     "ar": "قيّم مجرى الهواء ثم التنفس وعالج التهديدات عند وجودها"
    },
    {
     "en": "Continue circulation, disability and exposure in order",
     "ar": "تابع الدورة والوعي والكشف بالترتيب"
    },
    {
     "en": "Reassess after each intervention, not only at the end",
     "ar": "أعد التقييم بعد كل تدخل لا في النهاية فقط"
    },
    {
     "en": "Hand over findings, actions and response in ABCDE order",
     "ar": "سلّم النتائج والإجراءات والاستجابة بترتيب ABCDE"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: airway obstruction or silent chest",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: انسداد مجرى الهواء أو صدر صامت"
    },
    {
     "en": "Treating the monitor or a single number instead of reassessing the patient",
     "ar": "علاج الشاشة أو رقم واحد بدل إعادة تقييم المريض"
    },
    {
     "en": "Not rechecking after an intervention, or not telling the team what changed",
     "ar": "عدم إعادة الفحص بعد التدخل أو عدم إبلاغ الفريق بما تغيّر"
    }
   ],
   "escalate": [
    {
     "en": "Airway obstruction or silent chest",
     "ar": "انسداد مجرى الهواء أو صدر صامت"
    },
    {
     "en": "Falling consciousness or saturation",
     "ar": "انخفاض الوعي أو التشبع"
    },
    {
     "en": "Catastrophic external bleeding",
     "ar": "نزيف خارجي كارثي"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Assess airway, then breathing, treating threats as found.",
     "aAr": "قيّم مجرى الهواء ثم التنفس وعالج التهديدات عند وجودها."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Airway obstruction or silent chest.",
     "aAr": "انسداد مجرى الهواء أو صدر صامت."
    }
   ]
  }
 },
 "NV-L14-005": {
  "caseStudy": {
   "patient": "A man with facial swelling after a sting is drooling, hoarse and sitting forward, unable to finish sentences.",
   "patientAr": "رجل بتورم وجه بعد لدغة يسيل لعابه وصوته أجش ويجلس منحنياً للأمام عاجزاً عن إكمال الجمل.",
   "vitals": [
    {
     "label": "Respiratory rate",
     "labelAr": "معدل التنفس",
     "value": "32/min"
    },
    {
     "label": "Oxygen saturation",
     "labelAr": "تشبع الأكسجين",
     "value": "89% on room air"
    },
    {
     "label": "Heart rate",
     "labelAr": "نبض القلب",
     "value": "116/min"
    },
    {
     "label": "Speech",
     "labelAr": "الكلام",
     "value": "Short phrases only"
    }
   ],
   "reasoningEn": "Stridor, hoarseness, drooling and sitting forward mean a threatened airway; saturation stays normal until obstruction is nearly complete. Position and simple manoeuvres buy time while help comes.",
   "reasoningAr": "الصرير والبحة وسيلان اللعاب والانحناء للأمام تعني مجرى هواء مهدداً؛ والتشبع يبقى طبيعياً حتى يكاد الانسداد يكتمل. الوضع والمناورات البسيطة تكسب وقتاً حتى تأتي المساعدة.",
   "steps": [
    {
     "en": "Call for airway help immediately and sit him upright",
     "ar": "اطلب مساعدة مجرى الهواء فوراً وأجلسه منتصباً"
    },
    {
     "en": "Keep him calm; do not inspect the throat blindly",
     "ar": "حافظ على هدوئه؛ ولا تفحص الحلق عشوائياً"
    },
    {
     "en": "Give oxygen and prepare adjuncts and suction",
     "ar": "أعطِ الأكسجين وجهّز المساعدات والشفط"
    },
    {
     "en": "Monitor voice, drooling and work of breathing continuously",
     "ar": "راقب الصوت وسيلان اللعاب وجهد التنفس باستمرار"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: stridor worsening or unable to swallow saliva",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: تفاقم الصرير أو عجز عن بلع اللعاب"
    },
    {
     "en": "Treating the monitor or a single number instead of reassessing the patient",
     "ar": "علاج الشاشة أو رقم واحد بدل إعادة تقييم المريض"
    },
    {
     "en": "Not rechecking after an intervention, or not telling the team what changed",
     "ar": "عدم إعادة الفحص بعد التدخل أو عدم إبلاغ الفريق بما تغيّر"
    }
   ],
   "escalate": [
    {
     "en": "Stridor worsening or unable to swallow saliva",
     "ar": "تفاقم الصرير أو عجز عن بلع اللعاب"
    },
    {
     "en": "Falling saturation or exhaustion",
     "ar": "انخفاض التشبع أو إجهاد"
    },
    {
     "en": "Reduced consciousness",
     "ar": "انخفاض الوعي"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Call for airway help immediately and sit him upright.",
     "aAr": "اطلب مساعدة مجرى الهواء فوراً وأجلسه منتصباً."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Stridor worsening or unable to swallow saliva.",
     "aAr": "تفاقم الصرير أو عجز عن بلع اللعاب."
    }
   ]
  }
 },
 "NV-L14-006": {
  "caseStudy": {
   "patient": "A ventilated patient has coarse sounds, visible secretions and falling saturation; a colleague suggests routine hourly suctioning.",
   "patientAr": "مريض على جهاز تنفس لديه أصوات خشنة وإفرازات ظاهرة وتشبع منخفض؛ وزميل يقترح شفطاً روتينياً كل ساعة.",
   "vitals": [
    {
     "label": "Oxygen saturation",
     "labelAr": "تشبع الأكسجين",
     "value": "91% on ventilator"
    },
    {
     "label": "Airway",
     "labelAr": "مجرى الهواء",
     "value": "Endotracheal tube in place"
    },
    {
     "label": "Chest movement",
     "labelAr": "حركة الصدر",
     "value": "Unequal, reduced on one side"
    }
   ],
   "reasoningEn": "Suctioning is on indication, not schedule: visible secretions, coarse sounds, ineffective cough, high pressure or desaturation. Assess, suction on evidence, then reassess, respecting time and pass limits.",
   "reasoningAr": "الشفط عند الحاجة لا بجدول: إفرازات ظاهرة أو أصوات خشنة أو سعال غير فعال أو ضغط عالٍ أو انخفاض تشبع. قيّم واشفط بناء على دليل ثم أعد التقييم مع احترام حدود الوقت والمحاولات.",
   "steps": [
    {
     "en": "Assess indication and pre-oxygenate if hypoxic",
     "ar": "قيّم الحاجة وأعطِ أكسجيناً مسبقاً إن نقص"
    },
    {
     "en": "Use sterile technique, suction on withdrawal only",
     "ar": "استخدم تقنية معقمة واشفط عند السحب فقط"
    },
    {
     "en": "Keep passes brief and limited; watch saturation and rhythm",
     "ar": "اجعل المحاولات قصيرة ومحدودة؛ وراقب التشبع والإيقاع"
    },
    {
     "en": "Reassess sounds, saturation and comfort afterwards",
     "ar": "أعد تقييم الأصوات والتشبع والراحة بعدها"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: desaturation or bradycardia during suctioning",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: انخفاض تشبع أو بطء نبض أثناء الشفط"
    },
    {
     "en": "Treating the monitor or a single number instead of reassessing the patient",
     "ar": "علاج الشاشة أو رقم واحد بدل إعادة تقييم المريض"
    },
    {
     "en": "Not rechecking after an intervention, or not telling the team what changed",
     "ar": "عدم إعادة الفحص بعد التدخل أو عدم إبلاغ الفريق بما تغيّر"
    }
   ],
   "escalate": [
    {
     "en": "Desaturation or bradycardia during suctioning",
     "ar": "انخفاض تشبع أو بطء نبض أثناء الشفط"
    },
    {
     "en": "Blood-stained secretions or airway trauma",
     "ar": "إفرازات دموية أو إصابة مجرى الهواء"
    },
    {
     "en": "Secretions too thick to clear",
     "ar": "إفرازات أسمك من أن تُزال"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Assess indication and pre-oxygenate if hypoxic.",
     "aAr": "قيّم الحاجة وأعطِ أكسجيناً مسبقاً إن نقص."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Desaturation or bradycardia during suctioning.",
     "aAr": "انخفاض تشبع أو بطء نبض أثناء الشفط."
    }
   ]
  }
 },
 "NV-L14-007": {
  "caseStudy": {
   "patient": "A visitor collapses in the waiting area, unresponsive and not breathing normally; an AED is on the wall nearby.",
   "patientAr": "زائر ينهار في منطقة الانتظار غير مستجيب ولا يتنفس طبيعياً؛ وجهاز صدمات آلي على الحائط قريباً.",
   "vitals": [
    {
     "label": "Pulse",
     "labelAr": "النبض",
     "value": "Absent"
    },
    {
     "label": "Breathing",
     "labelAr": "التنفس",
     "value": "Absent / occasional gasps"
    },
    {
     "label": "Responsiveness",
     "labelAr": "الاستجابة",
     "value": "Unresponsive"
    }
   ],
   "reasoningEn": "The chain of survival is recognition, CPR, defibrillation, advanced care and post-arrest care. High-quality compressions and early defibrillation are the nurse's immediate contribution.",
   "reasoningAr": "سلسلة النجاة: التعرف والإنعاش القلبي والصدمة والرعاية المتقدمة ورعاية ما بعد التوقف. الضغطات عالية الجودة والصدمة المبكرة مساهمة الممرضة الفورية.",
   "steps": [
    {
     "en": "Shout for help, confirm unresponsiveness and abnormal breathing",
     "ar": "اصرخ طلباً للمساعدة وأكّد عدم الاستجابة والتنفس غير الطبيعي"
    },
    {
     "en": "Start compressions in the centre of the chest, full recoil",
     "ar": "ابدأ الضغطات بمنتصف الصدر مع ارتداد كامل"
    },
    {
     "en": "Send for and apply the AED, follow its prompts",
     "ar": "أحضر جهاز الصدمات الآلي وطبّقه واتبع تعليماته"
    },
    {
     "en": "Change compressor regularly and minimise pauses",
     "ar": "بدّل الضاغط بانتظام وقلّل التوقفات"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: no defibrillator available or pads failing",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: غياب جهاز صدمات أو فشل الوسادات"
    },
    {
     "en": "Treating the monitor or a single number instead of reassessing the patient",
     "ar": "علاج الشاشة أو رقم واحد بدل إعادة تقييم المريض"
    },
    {
     "en": "Not rechecking after an intervention, or not telling the team what changed",
     "ar": "عدم إعادة الفحص بعد التدخل أو عدم إبلاغ الفريق بما تغيّر"
    }
   ],
   "escalate": [
    {
     "en": "No defibrillator available or pads failing",
     "ar": "غياب جهاز صدمات أو فشل الوسادات"
    },
    {
     "en": "Compressions shallow or interrupted",
     "ar": "ضغطات سطحية أو متقطعة"
    },
    {
     "en": "Return of pulse needing post-arrest care",
     "ar": "عودة نبض تحتاج رعاية ما بعد التوقف"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Shout for help, confirm unresponsiveness and abnormal breathing.",
     "aAr": "اصرخ طلباً للمساعدة وأكّد عدم الاستجابة والتنفس غير الطبيعي."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "No defibrillator available or pads failing.",
     "aAr": "غياب جهاز صدمات أو فشل الوسادات."
    }
   ]
  }
 },
 "NV-L14-008": {
  "caseStudy": {
   "patient": "A monitored patient arrests in VF; the team is present but roles and reversible causes have not been named aloud.",
   "patientAr": "مريض مراقب يتوقف قلبه برجفان بطيني؛ والفريق حاضر لكن الأدوار والأسباب القابلة للعكس لم تُسمَّ بصوت عالٍ.",
   "vitals": [
    {
     "label": "Pulse",
     "labelAr": "النبض",
     "value": "Absent"
    },
    {
     "label": "Breathing",
     "labelAr": "التنفس",
     "value": "Absent / occasional gasps"
    },
    {
     "label": "Responsiveness",
     "labelAr": "الاستجابة",
     "value": "Unresponsive"
    }
   ],
   "reasoningEn": "ALS runs on rhythm checks, shocks for VF or pulseless VT, and a named hunt through the 4 Hs and 4 Ts. A non-responding arrest usually has a reversible cause.",
   "reasoningAr": "الإنعاش المتقدم يعمل بفحص الإيقاع والصدمات للرجفان أو التسارع البطيني بلا نبض وبحث مسمى في الأسباب القابلة للعكس. التوقف غير المستجيب غالباً له سبب قابل للعكس.",
   "steps": [
    {
     "en": "Continue compressions and shock shockable rhythms promptly",
     "ar": "تابع الضغطات واصدم الإيقاعات القابلة للصدمة بسرعة"
    },
    {
     "en": "Assign leader, compressor, airway, drugs and scribe by name",
     "ar": "عيّن القائد والضاغط ومجرى الهواء والأدوية والكاتب بالاسم"
    },
    {
     "en": "Work through reversible causes aloud, one by one",
     "ar": "راجع الأسباب القابلة للعكس بصوت عالٍ واحداً واحداً"
    },
    {
     "en": "Give prescribed arrest drugs at the right point in the cycle",
     "ar": "أعطِ أدوية التوقف الموصوفة في النقطة الصحيحة من الدورة"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: rhythm change to non-shockable",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: تغيّر الإيقاع لغير قابل للصدمة"
    },
    {
     "en": "Treating the monitor or a single number instead of reassessing the patient",
     "ar": "علاج الشاشة أو رقم واحد بدل إعادة تقييم المريض"
    },
    {
     "en": "Not rechecking after an intervention, or not telling the team what changed",
     "ar": "عدم إعادة الفحص بعد التدخل أو عدم إبلاغ الفريق بما تغيّر"
    }
   ],
   "escalate": [
    {
     "en": "Rhythm change to non-shockable",
     "ar": "تغيّر الإيقاع لغير قابل للصدمة"
    },
    {
     "en": "Suspected cause needing immediate procedure",
     "ar": "سبب مشتبه يحتاج إجراءً فورياً"
    },
    {
     "en": "Team fatigue or unclear leadership",
     "ar": "إجهاد الفريق أو قيادة غير واضحة"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Continue compressions and shock shockable rhythms promptly.",
     "aAr": "تابع الضغطات واصدم الإيقاعات القابلة للصدمة بسرعة."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Rhythm change to non-shockable.",
     "aAr": "تغيّر الإيقاع لغير قابل للصدمة."
    }
   ]
  }
 },
 "NV-L14-009": {
  "caseStudy": {
   "patient": "During an arrest the defibrillator is charged; oxygen is flowing near the chest and a colleague still touches the bed.",
   "patientAr": "أثناء توقف قلب جهاز الصدمات مشحون؛ والأكسجين يتدفق قرب الصدر وزميل ما زال يلمس السرير.",
   "vitals": [
    {
     "label": "Pulse",
     "labelAr": "النبض",
     "value": "Absent"
    },
    {
     "label": "Breathing",
     "labelAr": "التنفس",
     "value": "Absent / occasional gasps"
    },
    {
     "label": "Responsiveness",
     "labelAr": "الاستجابة",
     "value": "Unresponsive"
    }
   ],
   "reasoningEn": "Defibrillation depolarises a critical mass of myocardium and is only for shockable rhythms. Pad position, contact and chest preparation matter as much as energy; safety checks protect the team.",
   "reasoningAr": "الصدمة تزيل استقطاب كتلة حرجة من عضلة القلب وهي فقط للإيقاعات القابلة للصدمة. موضع الوسادات والتلامس وتجهيز الصدر بأهمية الطاقة؛ وفحوص السلامة تحمي الفريق.",
   "steps": [
    {
     "en": "Confirm shockable rhythm and correct pad position",
     "ar": "أكّد إيقاعاً قابلاً للصدمة وموضع وسادات صحيحاً"
    },
    {
     "en": "Announce charging, move oxygen away, check everyone clear",
     "ar": "أعلن الشحن وأبعد الأكسجين وتحقق أن الجميع بعيد"
    },
    {
     "en": "Deliver the shock and resume compressions immediately",
     "ar": "أعطِ الصدمة واستأنف الضغطات فوراً"
    },
    {
     "en": "Reassess rhythm and pulse at the planned pause",
     "ar": "أعد تقييم الإيقاع والنبض عند التوقف المخطط"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: anyone touching the patient at shock delivery",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: لمس أي شخص المريض عند الصدمة"
    },
    {
     "en": "Treating the monitor or a single number instead of reassessing the patient",
     "ar": "علاج الشاشة أو رقم واحد بدل إعادة تقييم المريض"
    },
    {
     "en": "Not rechecking after an intervention, or not telling the team what changed",
     "ar": "عدم إعادة الفحص بعد التدخل أو عدم إبلاغ الفريق بما تغيّر"
    }
   ],
   "escalate": [
    {
     "en": "Anyone touching the patient at shock delivery",
     "ar": "لمس أي شخص المريض عند الصدمة"
    },
    {
     "en": "Wet chest or poor pad contact",
     "ar": "صدر مبلل أو تلامس وسادات ضعيف"
    },
    {
     "en": "Pulse present or rhythm non-shockable",
     "ar": "وجود نبض أو إيقاع غير قابل للصدمة"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Confirm shockable rhythm and correct pad position.",
     "aAr": "أكّد إيقاعاً قابلاً للصدمة وموضع وسادات صحيحاً."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Anyone touching the patient at shock delivery.",
     "aAr": "لمس أي شخص المريض عند الصدمة."
    }
   ]
  }
 },
 "NV-L14-010": {
  "caseStudy": {
   "patient": "A patient with palpitations has an irregular narrow-complex rhythm on the monitor and feels dizzy.",
   "patientAr": "مريض بخفقان لديه إيقاع ضيق المركب غير منتظم على الشاشة ويشعر بدوار.",
   "vitals": [
    {
     "label": "Blood pressure",
     "labelAr": "ضغط الدم",
     "value": "104/68 mmHg"
    },
    {
     "label": "Heart rate",
     "labelAr": "نبض القلب",
     "value": "112/min"
    },
    {
     "label": "Respiratory rate",
     "labelAr": "معدل التنفس",
     "value": "22/min"
    },
    {
     "label": "Oxygen saturation",
     "labelAr": "تشبع الأكسجين",
     "value": "95% on room air"
    }
   ],
   "reasoningEn": "Read every ECG the same way — rate, rhythm, axis, intervals, waveforms, ST segments — but ask first whether the patient is stable. Treatment of instability comes before full interpretation.",
   "reasoningAr": "اقرأ كل تخطيط بالطريقة نفسها — المعدل والإيقاع والمحور والفواصل والموجات ومقاطع ST — لكن اسأل أولاً إن كان المريض مستقراً. علاج عدم الاستقرار قبل التفسير الكامل.",
   "steps": [
    {
     "en": "Assess stability: airway, breathing, circulation, consciousness",
     "ar": "قيّم الاستقرار: مجرى الهواء والتنفس والدورة والوعي"
    },
    {
     "en": "Record a 12-lead ECG and continuous monitoring",
     "ar": "سجّل تخطيطاً من 12 اتجاهاً ومراقبة مستمرة"
    },
    {
     "en": "Read systematically and compare with old tracings",
     "ar": "اقرأ منهجياً وقارن بتخطيطات قديمة"
    },
    {
     "en": "Escalate instability immediately, do not finish the reading first",
     "ar": "صعّد عدم الاستقرار فوراً ولا تكمل القراءة أولاً"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: hypotension, chest pain or reduced consciousness",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: انخفاض ضغط أو ألم صدر أو انخفاض وعي"
    },
    {
     "en": "Treating the monitor or a single number instead of reassessing the patient",
     "ar": "علاج الشاشة أو رقم واحد بدل إعادة تقييم المريض"
    },
    {
     "en": "Not rechecking after an intervention, or not telling the team what changed",
     "ar": "عدم إعادة الفحص بعد التدخل أو عدم إبلاغ الفريق بما تغيّر"
    }
   ],
   "escalate": [
    {
     "en": "Hypotension, chest pain or reduced consciousness",
     "ar": "انخفاض ضغط أو ألم صدر أو انخفاض وعي"
    },
    {
     "en": "Broad-complex or very fast rhythm",
     "ar": "إيقاع واسع المركب أو سريع جداً"
    },
    {
     "en": "ST changes suggesting ischaemia",
     "ar": "تغيرات ST توحي بنقص تروية"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Assess stability: airway, breathing, circulation, consciousness.",
     "aAr": "قيّم الاستقرار: مجرى الهواء والتنفس والدورة والوعي."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Hypotension, chest pain or reduced consciousness.",
     "aAr": "انخفاض ضغط أو ألم صدر أو انخفاض وعي."
    }
   ]
  }
 },
 "NV-L14-011": {
  "caseStudy": {
   "patient": "Two arrests side by side: one monitor shows chaotic VF, the other an organised rhythm with no pulse.",
   "patientAr": "توقفا قلب متجاوران: شاشة تُظهر رجفاناً فوضوياً وأخرى إيقاعاً منظماً بلا نبض.",
   "vitals": [
    {
     "label": "Pulse",
     "labelAr": "النبض",
     "value": "Absent"
    },
    {
     "label": "Breathing",
     "labelAr": "التنفس",
     "value": "Absent / occasional gasps"
    },
    {
     "label": "Responsiveness",
     "labelAr": "الاستجابة",
     "value": "Unresponsive"
    }
   ],
   "reasoningEn": "VF and pulseless VT are shockable; PEA and asystole are not. Both need high-quality CPR, but in PEA the cause hunt matters most.",
   "reasoningAr": "الرجفان والتسارع البطيني بلا نبض قابلان للصدمة؛ والنشاط الكهربائي بلا نبض والتوقف الانقباضي ليسا كذلك. كلاهما يحتاج إنعاشاً عالي الجودة، لكن في النشاط بلا نبض بحث السبب الأهم.",
   "steps": [
    {
     "en": "Shock VF promptly and resume compressions",
     "ar": "اصدم الرجفان بسرعة واستأنف الضغطات"
    },
    {
     "en": "In PEA, do not shock; hunt reversible causes",
     "ar": "في النشاط بلا نبض لا تصدم؛ وابحث الأسباب القابلة للعكس"
    },
    {
     "en": "Confirm asystole in another lead and check connections",
     "ar": "أكّد التوقف الانقباضي باتجاه آخر وافحص التوصيلات"
    },
    {
     "en": "Keep compressions continuous in both bays",
     "ar": "حافظ على ضغطات مستمرة في المكانين"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: fine vf mistaken for asystole",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: رجفان دقيق يُظن توقفاً انقباضياً"
    },
    {
     "en": "Treating the monitor or a single number instead of reassessing the patient",
     "ar": "علاج الشاشة أو رقم واحد بدل إعادة تقييم المريض"
    },
    {
     "en": "Not rechecking after an intervention, or not telling the team what changed",
     "ar": "عدم إعادة الفحص بعد التدخل أو عدم إبلاغ الفريق بما تغيّر"
    }
   ],
   "escalate": [
    {
     "en": "Fine VF mistaken for asystole",
     "ar": "رجفان دقيق يُظن توقفاً انقباضياً"
    },
    {
     "en": "Organised rhythm assumed to mean a pulse",
     "ar": "افتراض أن الإيقاع المنظم يعني نبضاً"
    },
    {
     "en": "Cause such as tamponade or tension pneumothorax suspected",
     "ar": "اشتباه سبب كالدكاك أو استرواح الصدر التوتري"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Shock VF promptly and resume compressions.",
     "aAr": "اصدم الرجفان بسرعة واستأنف الضغطات."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Fine VF mistaken for asystole.",
     "aAr": "رجفان دقيق يُظن توقفاً انقباضياً."
    }
   ]
  }
 },
 "NV-L14-012": {
  "caseStudy": {
   "patient": "A post-operative patient is anxious, tachycardic and cool with delayed refill, though blood pressure is still near normal.",
   "patientAr": "مريض بعد عملية قلق وسريع النبض وبارد مع امتلاء شعيرات متأخر، رغم أن الضغط ما زال قرب الطبيعي.",
   "vitals": [
    {
     "label": "Blood pressure",
     "labelAr": "ضغط الدم",
     "value": "88/54 mmHg"
    },
    {
     "label": "Heart rate",
     "labelAr": "نبض القلب",
     "value": "122/min"
    },
    {
     "label": "Respiratory rate",
     "labelAr": "معدل التنفس",
     "value": "26/min"
    },
    {
     "label": "Capillary refill",
     "labelAr": "امتلاء الشعيرات",
     "value": "Delayed, cool peripheries"
    }
   ],
   "reasoningEn": "Shock is inadequate perfusion, not the same as hypotension. Early signs — tachycardia, cool peripheries, delayed refill, tachypnoea, anxiety — appear before pressure falls, and the four categories guide the search.",
   "reasoningAr": "الصدمة نقص تروية، ليست مرادفاً لانخفاض الضغط. العلامات المبكرة — سرعة نبض وبرودة أطراف وتأخر امتلاء وسرعة تنفس وقلق — تظهر قبل سقوط الضغط، والفئات الأربع توجه البحث.",
   "steps": [
    {
     "en": "Recognise early shock despite near-normal pressure",
     "ar": "تعرّف على الصدمة المبكرة رغم ضغط قرب طبيعي"
    },
    {
     "en": "Assess ABCDE, bleeding, urine output and lactate if ordered",
     "ar": "قيّم ABCDE والنزيف وإخراج البول واللاكتات إن طُلب"
    },
    {
     "en": "Classify: hypovolaemic, cardiogenic, distributive or obstructive",
     "ar": "صنّف: نقص حجم أو قلبية أو توزيعية أو انسدادية"
    },
    {
     "en": "Call for help early and monitor trends, not single values",
     "ar": "اطلب المساعدة مبكراً وراقب الاتجاهات لا قيماً مفردة"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: falling blood pressure or confusion",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: انخفاض الضغط أو تشوش"
    },
    {
     "en": "Treating the monitor or a single number instead of reassessing the patient",
     "ar": "علاج الشاشة أو رقم واحد بدل إعادة تقييم المريض"
    },
    {
     "en": "Not rechecking after an intervention, or not telling the team what changed",
     "ar": "عدم إعادة الفحص بعد التدخل أو عدم إبلاغ الفريق بما تغيّر"
    }
   ],
   "escalate": [
    {
     "en": "Falling blood pressure or confusion",
     "ar": "انخفاض الضغط أو تشوش"
    },
    {
     "en": "No urine output or rising lactate",
     "ar": "غياب البول أو ارتفاع اللاكتات"
    },
    {
     "en": "Cause unclear and patient worsening",
     "ar": "سبب غير واضح ومريض يتدهور"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Recognise early shock despite near-normal pressure.",
     "aAr": "تعرّف على الصدمة المبكرة رغم ضغط قرب طبيعي."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Falling blood pressure or confusion.",
     "aAr": "انخفاض الضغط أو تشوش."
    }
   ]
  }
 },
 "NV-L14-013": {
  "caseStudy": {
   "patient": "A man with a bleeding leg wound is pale, thirsty and confused; the dressing is soaked and pressure has slipped.",
   "patientAr": "رجل بجرح ساق نازف شاحب وعطشان ومشوش؛ والضمادة مشبعة والضغط انزلق.",
   "vitals": [
    {
     "label": "Blood pressure",
     "labelAr": "ضغط الدم",
     "value": "88/54 mmHg"
    },
    {
     "label": "Heart rate",
     "labelAr": "نبض القلب",
     "value": "122/min"
    },
    {
     "label": "Respiratory rate",
     "labelAr": "معدل التنفس",
     "value": "26/min"
    },
    {
     "label": "Capillary refill",
     "labelAr": "امتلاء الشعيرات",
     "value": "Delayed, cool peripheries"
    }
   ],
   "reasoningEn": "Haemorrhage stages progress from anxiety and mild tachycardia to hypotension and confusion. Two large lines, warmed products and treating the cause are the principles; response is monitored, not assumed.",
   "reasoningAr": "مراحل النزيف تتقدم من قلق وسرعة نبض خفيفة إلى انخفاض ضغط وتشوش. خطان كبيران ومنتجات مدفأة وعلاج السبب هي المبادئ؛ والاستجابة تُراقب لا تُفترض.",
   "steps": [
    {
     "en": "Apply direct pressure and call for help",
     "ar": "طبّق ضغطاً مباشراً واطلب المساعدة"
    },
    {
     "en": "Gain two large-bore IV lines and take bloods",
     "ar": "ركّب خطين وريديين كبيرين واسحب تحاليل"
    },
    {
     "en": "Give prescribed warmed fluids or blood products",
     "ar": "أعطِ سوائل أو منتجات دم مدفأة موصوفة"
    },
    {
     "en": "Reassess pulse, pressure, refill and consciousness repeatedly",
     "ar": "أعد تقييم النبض والضغط والامتلاء والوعي مراراً"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: bleeding uncontrolled by pressure",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: نزيف لا يضبطه الضغط"
    },
    {
     "en": "Treating the monitor or a single number instead of reassessing the patient",
     "ar": "علاج الشاشة أو رقم واحد بدل إعادة تقييم المريض"
    },
    {
     "en": "Not rechecking after an intervention, or not telling the team what changed",
     "ar": "عدم إعادة الفحص بعد التدخل أو عدم إبلاغ الفريق بما تغيّر"
    }
   ],
   "escalate": [
    {
     "en": "Bleeding uncontrolled by pressure",
     "ar": "نزيف لا يضبطه الضغط"
    },
    {
     "en": "Falling consciousness or pressure despite fluids",
     "ar": "انخفاض الوعي أو الضغط رغم السوائل"
    },
    {
     "en": "Suspected internal bleeding",
     "ar": "اشتباه نزيف داخلي"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Apply direct pressure and call for help.",
     "aAr": "طبّق ضغطاً مباشراً واطلب المساعدة."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Bleeding uncontrolled by pressure.",
     "aAr": "نزيف لا يضبطه الضغط."
    }
   ]
  }
 },
 "NV-L14-014": {
  "caseStudy": {
   "patient": "After a large heart attack a patient is cold, clammy and breathless with crackles, raised neck veins and low pressure.",
   "patientAr": "بعد جلطة قلب كبيرة مريض بارد ورطب وضيق النفس مع خرخرة وأوردة رقبة منتفخة وضغط منخفض.",
   "vitals": [
    {
     "label": "Blood pressure",
     "labelAr": "ضغط الدم",
     "value": "88/54 mmHg"
    },
    {
     "label": "Heart rate",
     "labelAr": "نبض القلب",
     "value": "122/min"
    },
    {
     "label": "Respiratory rate",
     "labelAr": "معدل التنفس",
     "value": "26/min"
    },
    {
     "label": "Capillary refill",
     "labelAr": "امتلاء الشعيرات",
     "value": "Delayed, cool peripheries"
    }
   ],
   "reasoningEn": "Cardiogenic shock is inadequate output despite adequate filling: hypotension, cold clammy skin, raised JVP, crackles and a gallop. Large fluid boluses harm; early cardiology involvement is essential.",
   "reasoningAr": "الصدمة القلبية نتاج غير كافٍ رغم امتلاء كافٍ: انخفاض ضغط وجلد بارد رطب وانتفاخ أوردة الرقبة وخرخرة وصوت عدو. دفعات السوائل الكبيرة تضر؛ وإشراك القلب المبكر أساسي.",
   "steps": [
    {
     "en": "Sit him up if breathless and give oxygen if hypoxic",
     "ar": "أجلسه إن كان ضيق النفس وأعطِ أكسجيناً إن نقص"
    },
    {
     "en": "Avoid large fluid boluses; give only prescribed cautious amounts",
     "ar": "تجنب دفعات سوائل كبيرة؛ وأعطِ كميات حذرة موصوفة فقط"
    },
    {
     "en": "Monitor rhythm, pressure, urine and lung sounds",
     "ar": "راقب الإيقاع والضغط والبول وأصوات الرئة"
    },
    {
     "en": "Escalate to cardiology and critical care early",
     "ar": "صعّد للقلب والعناية الحرجة مبكراً"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: worsening breathlessness or pink frothy sputum",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: تفاقم ضيق النفس أو بلغم وردي رغوي"
    },
    {
     "en": "Treating the monitor or a single number instead of reassessing the patient",
     "ar": "علاج الشاشة أو رقم واحد بدل إعادة تقييم المريض"
    },
    {
     "en": "Not rechecking after an intervention, or not telling the team what changed",
     "ar": "عدم إعادة الفحص بعد التدخل أو عدم إبلاغ الفريق بما تغيّر"
    }
   ],
   "escalate": [
    {
     "en": "Worsening breathlessness or pink frothy sputum",
     "ar": "تفاقم ضيق النفس أو بلغم وردي رغوي"
    },
    {
     "en": "Dangerous rhythm or chest pain returning",
     "ar": "إيقاع خطير أو عودة ألم الصدر"
    },
    {
     "en": "No urine output or rising lactate",
     "ar": "غياب البول أو ارتفاع اللاكتات"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Sit him up if breathless and give oxygen if hypoxic.",
     "aAr": "أجلسه إن كان ضيق النفس وأعطِ أكسجيناً إن نقص."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Worsening breathlessness or pink frothy sputum.",
     "aAr": "تفاقم ضيق النفس أو بلغم وردي رغوي."
    }
   ]
  }
 },
 "NV-L14-015": {
  "caseStudy": {
   "patient": "An older woman with a urinary infection is newly confused, mottled and breathing fast; her temperature is normal.",
   "patientAr": "سيدة مسنة بعدوى بول مشوشة حديثاً ومبقعة الجلد وتتنفس بسرعة؛ وحرارتها طبيعية.",
   "vitals": [
    {
     "label": "Temperature",
     "labelAr": "الحرارة",
     "value": "38.9 °C"
    },
    {
     "label": "Heart rate",
     "labelAr": "نبض القلب",
     "value": "118/min"
    },
    {
     "label": "Respiratory rate",
     "labelAr": "معدل التنفس",
     "value": "28/min"
    },
    {
     "label": "Blood pressure",
     "labelAr": "ضغط الدم",
     "value": "96/58 mmHg"
    }
   ],
   "reasoningEn": "Sepsis is infection plus organ dysfunction; normal temperature does not exclude it. New confusion, fast breathing, low pressure and mottling demand the bundle within the first hour.",
   "reasoningAr": "الإنتان عدوى مع خلل أعضاء؛ والحرارة الطبيعية لا تستبعده. التشوش الجديد والتنفس السريع والضغط المنخفض والتبقع تتطلب الحزمة في الساعة الأولى.",
   "steps": [
    {
     "en": "Suspect sepsis and call for help immediately",
     "ar": "اشتبه بالإنتان واطلب المساعدة فوراً"
    },
    {
     "en": "Take cultures and lactate without delaying antibiotics",
     "ar": "خذ مزارع ولاكتات دون تأخير المضادات"
    },
    {
     "en": "Give prescribed antibiotics and fluids promptly",
     "ar": "أعطِ مضادات وسوائل موصوفة بسرعة"
    },
    {
     "en": "Reassess pressure, urine, breathing and mental state",
     "ar": "أعد تقييم الضغط والبول والتنفس والحالة العقلية"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: pressure staying low after fluids",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: بقاء الضغط منخفضاً بعد السوائل"
    },
    {
     "en": "Treating the monitor or a single number instead of reassessing the patient",
     "ar": "علاج الشاشة أو رقم واحد بدل إعادة تقييم المريض"
    },
    {
     "en": "Not rechecking after an intervention, or not telling the team what changed",
     "ar": "عدم إعادة الفحص بعد التدخل أو عدم إبلاغ الفريق بما تغيّر"
    }
   ],
   "escalate": [
    {
     "en": "Pressure staying low after fluids",
     "ar": "بقاء الضغط منخفضاً بعد السوائل"
    },
    {
     "en": "Falling urine output or worsening confusion",
     "ar": "انخفاض البول أو تفاقم التشوش"
    },
    {
     "en": "Source needing urgent drainage or surgery",
     "ar": "مصدر يحتاج تصريفاً أو جراحة عاجلة"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Suspect sepsis and call for help immediately.",
     "aAr": "اشتبه بالإنتان واطلب المساعدة فوراً."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Pressure staying low after fluids.",
     "aAr": "بقاء الضغط منخفضاً بعد السوائل."
    }
   ]
  }
 },
 "NV-L14-016": {
  "caseStudy": {
   "patient": "Minutes after a new antibiotic, a patient develops lip swelling, wheeze and a widespread rash with falling pressure.",
   "patientAr": "بعد دقائق من مضاد جديد يصاب مريض بتورم شفاه وصفير وطفح واسع مع انخفاض ضغط.",
   "vitals": [
    {
     "label": "Respiratory rate",
     "labelAr": "معدل التنفس",
     "value": "32/min"
    },
    {
     "label": "Oxygen saturation",
     "labelAr": "تشبع الأكسجين",
     "value": "89% on room air"
    },
    {
     "label": "Heart rate",
     "labelAr": "نبض القلب",
     "value": "116/min"
    },
    {
     "label": "Speech",
     "labelAr": "الكلام",
     "value": "Short phrases only"
    }
   ],
   "reasoningEn": "Anaphylaxis is rapid systemic hypersensitivity: skin or mucosal change plus respiratory compromise or hypotension, though skin signs may be absent. Adrenaline is the treatment; antihistamines and steroids are adjuncts only.",
   "reasoningAr": "الحساسية المفرطة فرط حساسية جهازي سريع: تغيّر جلد أو مخاط مع ضيق تنفس أو انخفاض ضغط، وإن غابت علامات الجلد أحياناً. الأدرينالين هو العلاج؛ ومضادات الهيستامين والستيرويدات مساعدة فقط.",
   "steps": [
    {
     "en": "Stop the trigger and call for help immediately",
     "ar": "أوقف المحفز واطلب المساعدة فوراً"
    },
    {
     "en": "Give prescribed intramuscular adrenaline into the thigh without delay",
     "ar": "أعطِ أدرينالين عضلياً موصوفاً في الفخذ دون تأخير"
    },
    {
     "en": "Position to protect airway and breathing; give oxygen",
     "ar": "ضع المريض لحماية مجرى الهواء والتنفس؛ وأعطِ أكسجيناً"
    },
    {
     "en": "Repeat adrenaline as prescribed if no improvement; monitor closely",
     "ar": "كرر الأدرينالين كما وُصف إن لم يتحسن؛ وراقب عن قرب"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: airway swelling progressing or stridor",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: تقدم تورم مجرى الهواء أو صرير"
    },
    {
     "en": "Treating the monitor or a single number instead of reassessing the patient",
     "ar": "علاج الشاشة أو رقم واحد بدل إعادة تقييم المريض"
    },
    {
     "en": "Not rechecking after an intervention, or not telling the team what changed",
     "ar": "عدم إعادة الفحص بعد التدخل أو عدم إبلاغ الفريق بما تغيّر"
    }
   ],
   "escalate": [
    {
     "en": "Airway swelling progressing or stridor",
     "ar": "تقدم تورم مجرى الهواء أو صرير"
    },
    {
     "en": "Pressure not recovering after adrenaline",
     "ar": "عدم تعافي الضغط بعد الأدرينالين"
    },
    {
     "en": "Symptoms returning after initial improvement",
     "ar": "عودة الأعراض بعد تحسن أولي"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Stop the trigger and call for help immediately.",
     "aAr": "أوقف المحفز واطلب المساعدة فوراً."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Airway swelling progressing or stridor.",
     "aAr": "تقدم تورم مجرى الهواء أو صرير."
    }
   ]
  }
 },
 "NV-L14-017": {
  "caseStudy": {
   "patient": "A patient in septic shock has received the bundle; the team now tracks whether resuscitation endpoints are being met.",
   "patientAr": "مريض بصدمة إنتانية تلقى الحزمة؛ والفريق يتابع الآن إن كانت نقاط نهاية الإنعاش تتحقق.",
   "vitals": [
    {
     "label": "Temperature",
     "labelAr": "الحرارة",
     "value": "38.9 °C"
    },
    {
     "label": "Heart rate",
     "labelAr": "نبض القلب",
     "value": "118/min"
    },
    {
     "label": "Respiratory rate",
     "labelAr": "معدل التنفس",
     "value": "28/min"
    },
    {
     "label": "Blood pressure",
     "labelAr": "ضغط الدم",
     "value": "96/58 mmHg"
    }
   ],
   "reasoningEn": "Bundles group actions in a defined time; endpoints — pressure, urine output, falling lactate, mental state and skin — make resuscitation a monitored process. Trends are documented, not single readings.",
   "reasoningAr": "الحزم تجمع إجراءات في وقت محدد؛ ونقاط النهاية — الضغط والبول وانخفاض اللاكتات والحالة العقلية والجلد — تجعل الإنعاش عملية مراقبة. تُوثق الاتجاهات لا قراءات مفردة.",
   "steps": [
    {
     "en": "Monitor pressure continuously and urine hourly",
     "ar": "راقب الضغط باستمرار والبول كل ساعة"
    },
    {
     "en": "Repeat lactate and assess refill, mottling and mentation",
     "ar": "كرر اللاكتات وقيّم الامتلاء والتبقع والوعي"
    },
    {
     "en": "Report endpoints not met, with the trend",
     "ar": "أبلغ عن نقاط نهاية لم تتحقق مع الاتجاه"
    },
    {
     "en": "Document times, actions and responses for the team",
     "ar": "وثّق الأوقات والإجراءات والاستجابات للفريق"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: pressure below target despite fluids and vasopressors",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: ضغط دون الهدف رغم السوائل وقابضات الأوعية"
    },
    {
     "en": "Treating the monitor or a single number instead of reassessing the patient",
     "ar": "علاج الشاشة أو رقم واحد بدل إعادة تقييم المريض"
    },
    {
     "en": "Not rechecking after an intervention, or not telling the team what changed",
     "ar": "عدم إعادة الفحص بعد التدخل أو عدم إبلاغ الفريق بما تغيّر"
    }
   ],
   "escalate": [
    {
     "en": "Pressure below target despite fluids and vasopressors",
     "ar": "ضغط دون الهدف رغم السوائل وقابضات الأوعية"
    },
    {
     "en": "Lactate rising or urine absent",
     "ar": "ارتفاع اللاكتات أو غياب البول"
    },
    {
     "en": "New organ dysfunction appearing",
     "ar": "ظهور خلل أعضاء جديد"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Monitor pressure continuously and urine hourly.",
     "aAr": "راقب الضغط باستمرار والبول كل ساعة."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Pressure below target despite fluids and vasopressors.",
     "aAr": "ضغط دون الهدف رغم السوائل وقابضات الأوعية."
    }
   ]
  }
 },
 "NV-L14-018": {
  "caseStudy": {
   "patient": "A motorcyclist arrives after a high-speed crash; the trauma team was pre-alerted and works around him in parallel.",
   "patientAr": "سائق دراجة يصل بعد حادث سرعة عالية؛ وفريق الإصابات أُنذر مسبقاً ويعمل حوله بالتوازي.",
   "vitals": [
    {
     "label": "Blood pressure",
     "labelAr": "ضغط الدم",
     "value": "92/60 mmHg"
    },
    {
     "label": "Heart rate",
     "labelAr": "نبض القلب",
     "value": "124/min"
    },
    {
     "label": "Respiratory rate",
     "labelAr": "معدل التنفس",
     "value": "24/min"
    },
    {
     "label": "Oxygen saturation",
     "labelAr": "تشبع الأكسجين",
     "value": "93% on oxygen"
    }
   ],
   "reasoningEn": "Mechanism predicts likely injuries and pre-alert buys preparation. The primary survey with resuscitation treats as it finds; deterioration means repeating it, and the secondary survey follows only when stable.",
   "reasoningAr": "آلية الحادث تتنبأ بالإصابات المرجحة والإنذار المسبق يكسب تجهيزاً. المسح الأولي مع الإنعاش يعالج عند الوجود؛ والتدهور يعني تكراره، والمسح الثانوي يتبع فقط عند الاستقرار.",
   "steps": [
    {
     "en": "Control catastrophic haemorrhage, then ABCDE in order",
     "ar": "اضبط النزيف الكارثي ثم ABCDE بالترتيب"
    },
    {
     "en": "Work in parallel with named roles and a team leader",
     "ar": "اعمل بالتوازي بأدوار مسماة وقائد فريق"
    },
    {
     "en": "Reassess after each intervention and on any deterioration",
     "ar": "أعد التقييم بعد كل تدخل وعند أي تدهور"
    },
    {
     "en": "Complete secondary survey and prevent hypothermia and second hits",
     "ar": "أكمل المسح الثانوي وامنع انخفاض الحرارة والضربات الثانية"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: falling pressure or consciousness during survey",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: انخفاض الضغط أو الوعي أثناء المسح"
    },
    {
     "en": "Treating the monitor or a single number instead of reassessing the patient",
     "ar": "علاج الشاشة أو رقم واحد بدل إعادة تقييم المريض"
    },
    {
     "en": "Not rechecking after an intervention, or not telling the team what changed",
     "ar": "عدم إعادة الفحص بعد التدخل أو عدم إبلاغ الفريق بما تغيّر"
    }
   ],
   "escalate": [
    {
     "en": "Falling pressure or consciousness during survey",
     "ar": "انخفاض الضغط أو الوعي أثناء المسح"
    },
    {
     "en": "Missed injury suspected on reassessment",
     "ar": "اشتباه إصابة فائتة عند إعادة التقييم"
    },
    {
     "en": "Temperature dropping despite warming",
     "ar": "انخفاض الحرارة رغم التدفئة"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Control catastrophic haemorrhage, then ABCDE in order.",
     "aAr": "اضبط النزيف الكارثي ثم ABCDE بالترتيب."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Falling pressure or consciousness during survey.",
     "aAr": "انخفاض الضغط أو الوعي أثناء المسح."
    }
   ]
  }
 },
 "NV-L14-019": {
  "caseStudy": {
   "patient": "A deep thigh wound pumps blood; direct pressure slows but does not stop it and the patient is becoming pale and restless.",
   "patientAr": "جرح فخذ عميق يضخ دماً؛ والضغط المباشر يبطئه ولا يوقفه والمريض يشحب ويقلق.",
   "vitals": [
    {
     "label": "Blood pressure",
     "labelAr": "ضغط الدم",
     "value": "88/54 mmHg"
    },
    {
     "label": "Heart rate",
     "labelAr": "نبض القلب",
     "value": "122/min"
    },
    {
     "label": "Respiratory rate",
     "labelAr": "معدل التنفس",
     "value": "26/min"
    },
    {
     "label": "Capillary refill",
     "labelAr": "امتلاء الشعيرات",
     "value": "Delayed, cool peripheries"
    }
   ],
   "reasoningEn": "Direct pressure controls most external bleeding, with deep packing for deep wounds. Uncontrolled limb bleeding needs a tourniquet above the wound, time recorded, and never loosened in the field.",
   "reasoningAr": "الضغط المباشر يضبط أغلب النزيف الخارجي مع حشو عميق للجروح العميقة. نزيف طرف غير مضبوط يحتاج عاصبة فوق الجرح مع تسجيل الوقت وعدم فكها بالميدان أبداً.",
   "steps": [
    {
     "en": "Maintain firm direct pressure and pack the wound deeply",
     "ar": "حافظ على ضغط مباشر قوي واحشُ الجرح بعمق"
    },
    {
     "en": "Apply a tourniquet above the wound if bleeding continues",
     "ar": "طبّق عاصبة فوق الجرح إن استمر النزيف"
    },
    {
     "en": "Record the time and tell every receiving clinician",
     "ar": "سجّل الوقت وأخبر كل طبيب مستلم"
    },
    {
     "en": "Activate massive transfusion pathway as prescribed",
     "ar": "فعّل مسار نقل الدم الجماعي كما وُصف"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: bleeding through packing and tourniquet",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: نزيف عبر الحشو والعاصبة"
    },
    {
     "en": "Treating the monitor or a single number instead of reassessing the patient",
     "ar": "علاج الشاشة أو رقم واحد بدل إعادة تقييم المريض"
    },
    {
     "en": "Not rechecking after an intervention, or not telling the team what changed",
     "ar": "عدم إعادة الفحص بعد التدخل أو عدم إبلاغ الفريق بما تغيّر"
    }
   ],
   "escalate": [
    {
     "en": "Bleeding through packing and tourniquet",
     "ar": "نزيف عبر الحشو والعاصبة"
    },
    {
     "en": "Signs of shock progressing",
     "ar": "تقدم علامات الصدمة"
    },
    {
     "en": "Tourniquet time prolonged without surgical plan",
     "ar": "طول وقت العاصبة بلا خطة جراحية"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Maintain firm direct pressure and pack the wound deeply.",
     "aAr": "حافظ على ضغط مباشر قوي واحشُ الجرح بعمق."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Bleeding through packing and tourniquet.",
     "aAr": "نزيف عبر الحشو والعاصبة."
    }
   ]
  }
 },
 "NV-L14-020": {
  "caseStudy": {
   "patient": "A young man after a head injury is drowsier than an hour ago; his GCS motor response has dropped and he vomits once.",
   "patientAr": "شاب بعد إصابة رأس أنعس مما كان قبل ساعة؛ واستجابته الحركية انخفضت وتقيأ مرة.",
   "vitals": [
    {
     "label": "Consciousness",
     "labelAr": "الوعي",
     "value": "Drowsy, responds to voice"
    },
    {
     "label": "Pupils",
     "labelAr": "حدقتا العين",
     "value": "Equal, reacting"
    },
    {
     "label": "Blood glucose",
     "labelAr": "سكر الدم",
     "value": "Checked at bedside, not low"
    }
   ],
   "reasoningEn": "Record GCS components separately; a drop of two or more, or any motor drop, is significant. Escalate before pupils change — unequal pupils and Cushing response are late signs.",
   "reasoningAr": "سجّل مكونات مقياس غلاسكو منفصلة؛ وانخفاض نقطتين أو أكثر أو أي انخفاض حركي مهم. صعّد قبل تغيّر الحدقتين — فعدم تساويهما واستجابة كوشينغ علامات متأخرة.",
   "steps": [
    {
     "en": "Repeat GCS components, pupils and blood glucose",
     "ar": "كرر مكونات غلاسكو والحدقتين وسكر الدم"
    },
    {
     "en": "Protect airway and position to aid cerebral perfusion",
     "ar": "احمِ مجرى الهواء وضع المريض لمساعدة تروية الدماغ"
    },
    {
     "en": "Escalate the motor drop immediately for imaging review",
     "ar": "صعّد الانخفاض الحركي فوراً لمراجعة التصوير"
    },
    {
     "en": "Ask about anticoagulants and document the trend",
     "ar": "اسأل عن مضادات التجلط ووثّق الاتجاه"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: unequal pupils or posturing",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: عدم تساوي الحدقتين أو وضعيات غير طبيعية"
    },
    {
     "en": "Treating the monitor or a single number instead of reassessing the patient",
     "ar": "علاج الشاشة أو رقم واحد بدل إعادة تقييم المريض"
    },
    {
     "en": "Not rechecking after an intervention, or not telling the team what changed",
     "ar": "عدم إعادة الفحص بعد التدخل أو عدم إبلاغ الفريق بما تغيّر"
    }
   ],
   "escalate": [
    {
     "en": "Unequal pupils or posturing",
     "ar": "عدم تساوي الحدقتين أو وضعيات غير طبيعية"
    },
    {
     "en": "Repeated vomiting or seizure",
     "ar": "قيء متكرر أو نوبة"
    },
    {
     "en": "Falling consciousness or irregular breathing",
     "ar": "انخفاض الوعي أو تنفس غير منتظم"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Repeat GCS components, pupils and blood glucose.",
     "aAr": "كرر مكونات غلاسكو والحدقتين وسكر الدم."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Unequal pupils or posturing.",
     "aAr": "عدم تساوي الحدقتين أو وضعيات غير طبيعية."
    }
   ]
  }
 },
 "NV-L14-021": {
  "caseStudy": {
   "patient": "After a stab wound to the chest, a patient becomes severely breathless with absent breath sounds and distended neck veins on one side.",
   "patientAr": "بعد طعنة بالصدر يصاب مريض بضيق نفس شديد وغياب أصوات تنفس وانتفاخ أوردة رقبة بجانب واحد.",
   "vitals": [
    {
     "label": "Respiratory rate",
     "labelAr": "معدل التنفس",
     "value": "32/min"
    },
    {
     "label": "Oxygen saturation",
     "labelAr": "تشبع الأكسجين",
     "value": "89% on room air"
    },
    {
     "label": "Heart rate",
     "labelAr": "نبض القلب",
     "value": "116/min"
    },
    {
     "label": "Speech",
     "labelAr": "الكلام",
     "value": "Short phrases only"
    }
   ],
   "reasoningEn": "Tension pneumothorax traps air, collapses lung, shifts mediastinum and obstructs venous return. Decompress immediately; imaging must not delay it. Haemothorax instead gives dullness and shock from blood loss.",
   "reasoningAr": "استرواح الصدر التوتري يحبس الهواء ويهبط الرئة ويزيح المنصف ويعوق العود الوريدي. فرّغ فوراً؛ ويجب ألا يؤخر التصوير ذلك. أما النزيف الصدري فيعطي أصمية وصدمة من فقدان الدم.",
   "steps": [
    {
     "en": "Call for help and give high-flow oxygen",
     "ar": "اطلب المساعدة وأعطِ أكسجيناً عالي التدفق"
    },
    {
     "en": "Prepare for immediate decompression and chest drain",
     "ar": "جهّز لتفريغ فوري وأنبوب صدر"
    },
    {
     "en": "Monitor pressure, saturation and breath sounds continuously",
     "ar": "راقب الضغط والتشبع وأصوات التنفس باستمرار"
    },
    {
     "en": "Reassess after decompression and document response",
     "ar": "أعد التقييم بعد التفريغ ووثّق الاستجابة"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: falling pressure or saturation despite oxygen",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: انخفاض الضغط أو التشبع رغم الأكسجين"
    },
    {
     "en": "Treating the monitor or a single number instead of reassessing the patient",
     "ar": "علاج الشاشة أو رقم واحد بدل إعادة تقييم المريض"
    },
    {
     "en": "Not rechecking after an intervention, or not telling the team what changed",
     "ar": "عدم إعادة الفحص بعد التدخل أو عدم إبلاغ الفريق بما تغيّر"
    }
   ],
   "escalate": [
    {
     "en": "Falling pressure or saturation despite oxygen",
     "ar": "انخفاض الضغط أو التشبع رغم الأكسجين"
    },
    {
     "en": "Tracheal deviation or worsening distress",
     "ar": "انحراف القصبة أو تفاقم الضيق"
    },
    {
     "en": "Large or ongoing blood loss from drain",
     "ar": "فقدان دم كبير أو مستمر من الأنبوب"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Call for help and give high-flow oxygen.",
     "aAr": "اطلب المساعدة وأعطِ أكسجيناً عالي التدفق."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Falling pressure or saturation despite oxygen.",
     "aAr": "انخفاض الضغط أو التشبع رغم الأكسجين."
    }
   ]
  }
 },
 "NV-L14-022": {
  "caseStudy": {
   "patient": "A chest drain bubbles continuously on day two; a junior nurse reaches for a clamp to stop the bubbling.",
   "patientAr": "أنبوب صدر يفقع باستمرار في اليوم الثاني؛ وممرضة مبتدئة تمد يدها لملقط لإيقاف الفقاعات.",
   "vitals": [
    {
     "label": "Respiratory rate",
     "labelAr": "معدل التنفس",
     "value": "32/min"
    },
    {
     "label": "Oxygen saturation",
     "labelAr": "تشبع الأكسجين",
     "value": "89% on room air"
    },
    {
     "label": "Heart rate",
     "labelAr": "نبض القلب",
     "value": "116/min"
    },
    {
     "label": "Speech",
     "labelAr": "الكلام",
     "value": "Short phrases only"
    }
   ],
   "reasoningEn": "The underwater seal is a one-way valve: keep the unit upright and below the chest. Bubbling means air escaping, swing shows patency, and a bubbling drain must never be clamped.",
   "reasoningAr": "الختم تحت الماء صمام أحادي الاتجاه: أبقِ الوحدة منتصبة وأسفل الصدر. الفقاعات تعني خروج هواء والتأرجح يدل على الانفتاح، وأنبوب يفقع لا يُغلق بملقط أبداً.",
   "steps": [
    {
     "en": "Stop the clamping and explain why",
     "ar": "أوقف الإغلاق بالملقط واشرح السبب"
    },
    {
     "en": "Check unit upright, below chest, connections secure",
     "ar": "تحقق أن الوحدة منتصبة وأسفل الصدر والتوصيلات محكمة"
    },
    {
     "en": "Record volume, colour, bubbling and swing hourly",
     "ar": "سجّل الحجم واللون والفقاعات والتأرجح كل ساعة"
    },
    {
     "en": "Encourage deep breathing, sitting up and mobilisation",
     "ar": "شجع التنفس العميق والجلوس والحركة"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: drain dislodged or disconnected",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: خروج الأنبوب أو انفصاله"
    },
    {
     "en": "Treating the monitor or a single number instead of reassessing the patient",
     "ar": "علاج الشاشة أو رقم واحد بدل إعادة تقييم المريض"
    },
    {
     "en": "Not rechecking after an intervention, or not telling the team what changed",
     "ar": "عدم إعادة الفحص بعد التدخل أو عدم إبلاغ الفريق بما تغيّر"
    }
   ],
   "escalate": [
    {
     "en": "Drain dislodged or disconnected",
     "ar": "خروج الأنبوب أو انفصاله"
    },
    {
     "en": "Sudden breathlessness or surgical emphysema spreading",
     "ar": "ضيق نفس مفاجئ أو انتفاخ هوائي منتشر"
    },
    {
     "en": "Drainage suddenly large or bright red",
     "ar": "تصريف كبير مفاجئ أو أحمر فاتح"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Stop the clamping and explain why.",
     "aAr": "أوقف الإغلاق بالملقط واشرح السبب."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Drain dislodged or disconnected.",
     "aAr": "خروج الأنبوب أو انفصاله."
    }
   ]
  }
 },
 "NV-L14-023": {
  "caseStudy": {
   "patient": "A man rescued from a house fire has facial burns, soot around the mouth and a hoarse voice; his trunk and one arm are burned.",
   "patientAr": "رجل أُنقذ من حريق بيت لديه حروق وجه وسخام حول الفم وصوت أجش؛ وجذعه وذراعه محروقان.",
   "vitals": [
    {
     "label": "Heart rate",
     "labelAr": "نبض القلب",
     "value": "118/min"
    },
    {
     "label": "Respiratory rate",
     "labelAr": "معدل التنفس",
     "value": "24/min"
    },
    {
     "label": "Blood pressure",
     "labelAr": "ضغط الدم",
     "value": "110/70 mmHg"
    },
    {
     "label": "Pain",
     "labelAr": "الألم",
     "value": "Severe"
    }
   ],
   "reasoningEn": "Facial burns, soot, hoarseness and stridor mean inhalation injury; the airway can close within hours, so intubation is early. Depth and extent by rule of nines guide fluids calculated from time of injury.",
   "reasoningAr": "حروق الوجه والسخام والبحة والصرير تعني إصابة استنشاق؛ ومجرى الهواء قد ينغلق خلال ساعات فالتنبيب مبكر. العمق والامتداد بقاعدة التسعات يوجهان سوائل تُحسب من وقت الإصابة.",
   "steps": [
    {
     "en": "Call airway help early; give high-flow humidified oxygen",
     "ar": "اطلب مساعدة مجرى الهواء مبكراً؛ وأعطِ أكسجيناً مرطباً عالي التدفق"
    },
    {
     "en": "Estimate depth and extent; note time of injury",
     "ar": "قدّر العمق والامتداد؛ وسجّل وقت الإصابة"
    },
    {
     "en": "Gain IV access and start prescribed fluid resuscitation",
     "ar": "ركّب خطاً وريدياً وابدأ إنعاش سوائل موصوفاً"
    },
    {
     "en": "Cover burns, control pain and monitor urine output",
     "ar": "غطِّ الحروق واضبط الألم وراقب إخراج البول"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: stridor or worsening hoarseness",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: صرير أو تفاقم بحة"
    },
    {
     "en": "Treating the monitor or a single number instead of reassessing the patient",
     "ar": "علاج الشاشة أو رقم واحد بدل إعادة تقييم المريض"
    },
    {
     "en": "Not rechecking after an intervention, or not telling the team what changed",
     "ar": "عدم إعادة الفحص بعد التدخل أو عدم إبلاغ الفريق بما تغيّر"
    }
   ],
   "escalate": [
    {
     "en": "Stridor or worsening hoarseness",
     "ar": "صرير أو تفاقم بحة"
    },
    {
     "en": "Falling urine output despite fluids",
     "ar": "انخفاض البول رغم السوائل"
    },
    {
     "en": "Circumferential burn tightening a limb or chest",
     "ar": "حرق محيطي يضيّق طرفاً أو صدراً"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Call airway help early; give high-flow humidified oxygen.",
     "aAr": "اطلب مساعدة مجرى الهواء مبكراً؛ وأعطِ أكسجيناً مرطباً عالي التدفق."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Stridor or worsening hoarseness.",
     "aAr": "صرير أو تفاقم بحة."
    }
   ]
  }
 },
 "NV-L14-024": {
  "caseStudy": {
   "patient": "A drowsy teenager is brought in after taking unknown tablets with alcohol; friends disagree about what and when.",
   "patientAr": "مراهق نعسان يُحضر بعد تناول أقراص مجهولة مع كحول؛ والأصدقاء مختلفون عمّا ومتى.",
   "vitals": [
    {
     "label": "Respiratory rate",
     "labelAr": "معدل التنفس",
     "value": "8/min, shallow"
    },
    {
     "label": "Oxygen saturation",
     "labelAr": "تشبع الأكسجين",
     "value": "90% on room air"
    },
    {
     "label": "Consciousness",
     "labelAr": "الوعي",
     "value": "Reduced, pinpoint pupils"
    }
   ],
   "reasoningEn": "Stabilise first: ABCDE, glucose and temperature, correcting hypoxia and hypoglycaemia before interpreting the picture. History is what, how much, when, with what else and why; contact poison information early.",
   "reasoningAr": "ثبّت أولاً: ABCDE والسكر والحرارة مع تصحيح نقص الأكسجين والسكر قبل تفسير الصورة. التاريخ: ماذا وكم ومتى ومع ماذا ولماذا؛ واتصل بمعلومات السموم مبكراً.",
   "steps": [
    {
     "en": "Assess and support ABCDE; check glucose and temperature",
     "ar": "قيّم وادعم ABCDE؛ وافحص السكر والحرارة"
    },
    {
     "en": "Take a focused history from patient, friends and packets",
     "ar": "خذ تاريخاً مركزاً من المريض والأصدقاء والعلب"
    },
    {
     "en": "Contact poison information early for guidance",
     "ar": "اتصل بمعلومات السموم مبكراً للإرشاد"
    },
    {
     "en": "Monitor rhythm, consciousness and breathing; plan observation",
     "ar": "راقب الإيقاع والوعي والتنفس؛ وخطط للملاحظة"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: airway at risk or breathing slowing",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: مجرى هواء في خطر أو تباطؤ تنفس"
    },
    {
     "en": "Treating the monitor or a single number instead of reassessing the patient",
     "ar": "علاج الشاشة أو رقم واحد بدل إعادة تقييم المريض"
    },
    {
     "en": "Not rechecking after an intervention, or not telling the team what changed",
     "ar": "عدم إعادة الفحص بعد التدخل أو عدم إبلاغ الفريق بما تغيّر"
    }
   ],
   "escalate": [
    {
     "en": "Airway at risk or breathing slowing",
     "ar": "مجرى هواء في خطر أو تباطؤ تنفس"
    },
    {
     "en": "Dangerous rhythm or seizure",
     "ar": "إيقاع خطير أو نوبة"
    },
    {
     "en": "Suicidal intent disclosed",
     "ar": "إفصاح عن نية انتحارية"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Assess and support ABCDE; check glucose and temperature.",
     "aAr": "قيّم وادعم ABCDE؛ وافحص السكر والحرارة."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Airway at risk or breathing slowing.",
     "aAr": "مجرى هواء في خطر أو تباطؤ تنفس."
    }
   ]
  }
 },
 "NV-L14-025": {
  "caseStudy": {
   "patient": "A man is found unresponsive with pinpoint pupils and slow, shallow breathing after using opioids.",
   "patientAr": "رجل يُوجد غير مستجيب بحدقتين ضيقتين وتنفس بطيء سطحي بعد تعاطي أفيونات.",
   "vitals": [
    {
     "label": "Respiratory rate",
     "labelAr": "معدل التنفس",
     "value": "8/min, shallow"
    },
    {
     "label": "Oxygen saturation",
     "labelAr": "تشبع الأكسجين",
     "value": "90% on room air"
    },
    {
     "label": "Consciousness",
     "labelAr": "الوعي",
     "value": "Reduced, pinpoint pupils"
    }
   ],
   "reasoningEn": "Pinpoint pupils, respiratory depression and reduced consciousness define opioid toxicity. Ventilate first — ventilation saves the patient — then titrate naloxone to adequate breathing, not full wakefulness.",
   "reasoningAr": "حدقتان ضيقتان وكبت تنفس وانخفاض وعي تعرّف سمية الأفيونات. هوِّ أولاً — التهوية تنقذ المريض — ثم عاير النالوكسون لتنفس كافٍ لا يقظة كاملة.",
   "steps": [
    {
     "en": "Open airway and ventilate with oxygen; call for help",
     "ar": "افتح مجرى الهواء وهوِّ بالأكسجين؛ واطلب المساعدة"
    },
    {
     "en": "Give prescribed naloxone and reassess breathing",
     "ar": "أعطِ نالوكسون موصوفاً وأعد تقييم التنفس"
    },
    {
     "en": "Repeat as prescribed if breathing remains inadequate",
     "ar": "كرر كما وُصف إن بقي التنفس غير كافٍ"
    },
    {
     "en": "Observe for re-sedation as naloxone wears off",
     "ar": "راقب عودة التخدير مع زوال النالوكسون"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: breathing not improving despite ventilation and naloxone",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: عدم تحسن التنفس رغم التهوية والنالوكسون"
    },
    {
     "en": "Treating the monitor or a single number instead of reassessing the patient",
     "ar": "علاج الشاشة أو رقم واحد بدل إعادة تقييم المريض"
    },
    {
     "en": "Not rechecking after an intervention, or not telling the team what changed",
     "ar": "عدم إعادة الفحص بعد التدخل أو عدم إبلاغ الفريق بما تغيّر"
    }
   ],
   "escalate": [
    {
     "en": "Breathing not improving despite ventilation and naloxone",
     "ar": "عدم تحسن التنفس رغم التهوية والنالوكسون"
    },
    {
     "en": "Re-sedation after initial recovery",
     "ar": "عودة التخدير بعد تعافٍ أولي"
    },
    {
     "en": "Mixed overdose suspected",
     "ar": "اشتباه جرعة مختلطة"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Open airway and ventilate with oxygen; call for help.",
     "aAr": "افتح مجرى الهواء وهوِّ بالأكسجين؛ واطلب المساعدة."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Breathing not improving despite ventilation and naloxone.",
     "aAr": "عدم تحسن التنفس رغم التهوية والنالوكسون."
    }
   ]
  }
 },
 "NV-L14-026": {
  "caseStudy": {
   "patient": "A woman with COPD is breathless and drowsy; a colleague turns oxygen to maximum because saturation looks low.",
   "patientAr": "سيدة بانسداد رئوي مزمن ضيقة النفس ونعسانة؛ وزميل يرفع الأكسجين للحد الأقصى لأن التشبع يبدو منخفضاً.",
   "vitals": [
    {
     "label": "Respiratory rate",
     "labelAr": "معدل التنفس",
     "value": "32/min"
    },
    {
     "label": "Oxygen saturation",
     "labelAr": "تشبع الأكسجين",
     "value": "89% on room air"
    },
    {
     "label": "Heart rate",
     "labelAr": "نبض القلب",
     "value": "116/min"
    },
    {
     "label": "Speech",
     "labelAr": "الكلام",
     "value": "Short phrases only"
    }
   ],
   "reasoningEn": "Assess rate, work of breathing, speech, saturation, chest and mental state; a silent chest is more dangerous than a loud wheeze. Oxygen has targets, lower when hypercapnia is a risk, because too much oxygen harms.",
   "reasoningAr": "قيّم المعدل وجهد التنفس والكلام والتشبع والصدر والحالة العقلية؛ والصدر الصامت أخطر من صفير عالٍ. للأكسجين أهداف أقل عند خطر ارتفاع ثاني أكسيد الكربون لأن زيادته تضر.",
   "steps": [
    {
     "en": "Assess breathing and consciousness before adjusting oxygen",
     "ar": "قيّم التنفس والوعي قبل تعديل الأكسجين"
    },
    {
     "en": "Titrate oxygen to the prescribed target range",
     "ar": "عاير الأكسجين لنطاق الهدف الموصوف"
    },
    {
     "en": "Sit her up and treat the cause, not only the oximeter",
     "ar": "أجلسها وعالج السبب لا مقياس التشبع فقط"
    },
    {
     "en": "Escalate drowsiness and monitor gases as ordered",
     "ar": "صعّد النعاس وراقب الغازات كما طُلب"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: silent chest or exhaustion",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: صدر صامت أو إجهاد"
    },
    {
     "en": "Treating the monitor or a single number instead of reassessing the patient",
     "ar": "علاج الشاشة أو رقم واحد بدل إعادة تقييم المريض"
    },
    {
     "en": "Not rechecking after an intervention, or not telling the team what changed",
     "ar": "عدم إعادة الفحص بعد التدخل أو عدم إبلاغ الفريق بما تغيّر"
    }
   ],
   "escalate": [
    {
     "en": "Silent chest or exhaustion",
     "ar": "صدر صامت أو إجهاد"
    },
    {
     "en": "Increasing drowsiness on oxygen",
     "ar": "زيادة النعاس على الأكسجين"
    },
    {
     "en": "Saturation falling despite treatment",
     "ar": "انخفاض التشبع رغم العلاج"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Assess breathing and consciousness before adjusting oxygen.",
     "aAr": "قيّم التنفس والوعي قبل تعديل الأكسجين."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Silent chest or exhaustion.",
     "aAr": "صدر صامت أو إجهاد."
    }
   ]
  }
 },
 "NV-L14-027": {
  "caseStudy": {
   "patient": "A man with COPD and acidosis remains breathless on oxygen; he is cooperative and protecting his airway.",
   "patientAr": "رجل بانسداد رئوي وحموضة يبقى ضيق النفس على الأكسجين؛ وهو متعاون ويحمي مجرى هوائه.",
   "vitals": [
    {
     "label": "Respiratory rate",
     "labelAr": "معدل التنفس",
     "value": "32/min"
    },
    {
     "label": "Oxygen saturation",
     "labelAr": "تشبع الأكسجين",
     "value": "89% on room air"
    },
    {
     "label": "Heart rate",
     "labelAr": "نبض القلب",
     "value": "116/min"
    },
    {
     "label": "Speech",
     "labelAr": "الكلام",
     "value": "Short phrases only"
    }
   ],
   "reasoningEn": "CPAP gives constant pressure and improves oxygenation; BiPAP also clears carbon dioxide. It needs a cooperative patient who protects the airway, and no improvement within an hour means escalate, not delay intubation.",
   "reasoningAr": "الضغط المستمر يعطي ضغطاً ثابتاً ويحسن الأكسجة؛ وثنائي المستوى يزيل ثاني أكسيد الكربون أيضاً. يحتاج مريضاً متعاوناً يحمي مجرى الهواء، وعدم التحسن خلال ساعة يعني التصعيد لا تأخير التنبيب.",
   "steps": [
    {
     "en": "Check indications and contraindications before starting",
     "ar": "افحص الدواعي والموانع قبل البدء"
    },
    {
     "en": "Fit mask carefully and explain the sensation",
     "ar": "ركّب القناع بعناية واشرح الإحساس"
    },
    {
     "en": "Monitor saturation, breathing, consciousness and mask leak",
     "ar": "راقب التشبع والتنفس والوعي وتسرب القناع"
    },
    {
     "en": "Reassess within the hour and escalate if not improving",
     "ar": "أعد التقييم خلال ساعة وصعّد إن لم يتحسن"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: vomiting or inability to protect airway",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: قيء أو عجز عن حماية مجرى الهواء"
    },
    {
     "en": "Treating the monitor or a single number instead of reassessing the patient",
     "ar": "علاج الشاشة أو رقم واحد بدل إعادة تقييم المريض"
    },
    {
     "en": "Not rechecking after an intervention, or not telling the team what changed",
     "ar": "عدم إعادة الفحص بعد التدخل أو عدم إبلاغ الفريق بما تغيّر"
    }
   ],
   "escalate": [
    {
     "en": "Vomiting or inability to protect airway",
     "ar": "قيء أو عجز عن حماية مجرى الهواء"
    },
    {
     "en": "Falling consciousness or worsening acidosis",
     "ar": "انخفاض الوعي أو تفاقم الحموضة"
    },
    {
     "en": "Mask intolerance with deteriorating gases",
     "ar": "عدم تحمل القناع مع تدهور الغازات"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Check indications and contraindications before starting.",
     "aAr": "افحص الدواعي والموانع قبل البدء."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Vomiting or inability to protect airway.",
     "aAr": "قيء أو عجز عن حماية مجرى الهواء."
    }
   ]
  }
 },
 "NV-L14-028": {
  "caseStudy": {
   "patient": "A ventilated patient's high-pressure alarm sounds; saturation is falling and one side of the chest moves less.",
   "patientAr": "إنذار ضغط عالٍ لمريض على جهاز تنفس يرن؛ والتشبع ينخفض وجانب من الصدر يتحرك أقل.",
   "vitals": [
    {
     "label": "Oxygen saturation",
     "labelAr": "تشبع الأكسجين",
     "value": "91% on ventilator"
    },
    {
     "label": "Airway",
     "labelAr": "مجرى الهواء",
     "value": "Endotracheal tube in place"
    },
    {
     "label": "Chest movement",
     "labelAr": "حركة الصدر",
     "value": "Unequal, reduced on one side"
    }
   ],
   "reasoningEn": "Assess the patient before the numbers. Rising peak pressure with normal plateau suggests resistance; rising plateau suggests stiff lung or pneumothorax. Alarms are information, not noise to silence.",
   "reasoningAr": "قيّم المريض قبل الأرقام. ارتفاع ضغط الذروة مع هضبة طبيعية يوحي بمقاومة؛ وارتفاع الهضبة يوحي برئة متصلبة أو استرواح صدر. الإنذارات معلومات لا ضجيج يُسكّت.",
   "steps": [
    {
     "en": "Assess patient, airway and chest movement first",
     "ar": "قيّم المريض ومجرى الهواء وحركة الصدر أولاً"
    },
    {
     "en": "Check tube position, secretions, circuit and connections",
     "ar": "افحص موضع الأنبوب والإفرازات والدائرة والتوصيلات"
    },
    {
     "en": "Hand-ventilate with oxygen if saturation keeps falling",
     "ar": "هوِّ يدوياً بالأكسجين إن استمر انخفاض التشبع"
    },
    {
     "en": "Call for help and prepare for pneumothorax management",
     "ar": "اطلب المساعدة وجهّز لتدبير استرواح الصدر"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: saturation falling despite hand ventilation",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: انخفاض التشبع رغم التهوية اليدوية"
    },
    {
     "en": "Treating the monitor or a single number instead of reassessing the patient",
     "ar": "علاج الشاشة أو رقم واحد بدل إعادة تقييم المريض"
    },
    {
     "en": "Not rechecking after an intervention, or not telling the team what changed",
     "ar": "عدم إعادة الفحص بعد التدخل أو عدم إبلاغ الفريق بما تغيّر"
    }
   ],
   "escalate": [
    {
     "en": "Saturation falling despite hand ventilation",
     "ar": "انخفاض التشبع رغم التهوية اليدوية"
    },
    {
     "en": "Absent breath sounds with hypotension",
     "ar": "غياب أصوات تنفس مع انخفاض ضغط"
    },
    {
     "en": "Tube displaced or blocked",
     "ar": "انزياح الأنبوب أو انسداده"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Assess patient, airway and chest movement first.",
     "aAr": "قيّم المريض ومجرى الهواء وحركة الصدر أولاً."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Saturation falling despite hand ventilation.",
     "aAr": "انخفاض التشبع رغم التهوية اليدوية."
    }
   ]
  }
 },
 "NV-L14-029": {
  "caseStudy": {
   "patient": "A patient in septic shock remains hypotensive after fluids; noradrenaline is prescribed through a peripheral line.",
   "patientAr": "مريض بصدمة إنتانية يبقى منخفض الضغط بعد السوائل؛ والنورأدرينالين موصوف عبر خط طرفي.",
   "vitals": [
    {
     "label": "Temperature",
     "labelAr": "الحرارة",
     "value": "38.9 °C"
    },
    {
     "label": "Heart rate",
     "labelAr": "نبض القلب",
     "value": "118/min"
    },
    {
     "label": "Respiratory rate",
     "labelAr": "معدل التنفس",
     "value": "28/min"
    },
    {
     "label": "Blood pressure",
     "labelAr": "ضغط الدم",
     "value": "96/58 mmHg"
    }
   ],
   "reasoningEn": "Vasopressors treat vasodilation, inotropes pump failure; noradrenaline is first line in septic shock. Central access is preferred because extravasation causes necrosis, and titration follows perfusion, not pressure alone.",
   "reasoningAr": "قابضات الأوعية تعالج توسع الأوعية ومنشطات القلب فشل المضخة؛ والنورأدرينالين خط أول بالصدمة الإنتانية. الوصول المركزي مفضل لأن التسرب يسبب نخراً، والمعايرة تتبع التروية لا الضغط وحده.",
   "steps": [
    {
     "en": "Use a dedicated pump and labelled line; never bolus",
     "ar": "استخدم مضخة مخصصة وخطاً معلّماً؛ ولا تعطِ دفعة أبداً"
    },
    {
     "en": "Check the insertion site frequently for extravasation",
     "ar": "افحص موضع الإدخال كثيراً للتسرب"
    },
    {
     "en": "Titrate as prescribed and reassess perfusion endpoints",
     "ar": "عاير كما وُصف وأعد تقييم نقاط التروية"
    },
    {
     "en": "Arrange central access and question the plan if not responding",
     "ar": "رتّب وصولاً مركزياً وراجع الخطة إن لم يستجب"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: extravasation, blanching or pain at the site",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: تسرب أو ابيضاض أو ألم بالموضع"
    },
    {
     "en": "Treating the monitor or a single number instead of reassessing the patient",
     "ar": "علاج الشاشة أو رقم واحد بدل إعادة تقييم المريض"
    },
    {
     "en": "Not rechecking after an intervention, or not telling the team what changed",
     "ar": "عدم إعادة الفحص بعد التدخل أو عدم إبلاغ الفريق بما تغيّر"
    }
   ],
   "escalate": [
    {
     "en": "Extravasation, blanching or pain at the site",
     "ar": "تسرب أو ابيضاض أو ألم بالموضع"
    },
    {
     "en": "Dangerous rhythm or chest pain",
     "ar": "إيقاع خطير أو ألم صدر"
    },
    {
     "en": "Pressure target met but perfusion still poor",
     "ar": "تحقق هدف الضغط مع بقاء تروية ضعيفة"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Use a dedicated pump and labelled line; never bolus.",
     "aAr": "استخدم مضخة مخصصة وخطاً معلّماً؛ ولا تعطِ دفعة أبداً."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Extravasation, blanching or pain at the site.",
     "aAr": "تسرب أو ابيضاض أو ألم بالموضع."
    }
   ]
  }
 },
 "NV-L14-030": {
  "caseStudy": {
   "patient": "An arterial line reading suddenly drops after the bed is raised; the patient looks unchanged and the waveform is damped.",
   "patientAr": "قراءة خط شرياني تنخفض فجأة بعد رفع السرير؛ والمريض يبدو دون تغيير والموجة مخمدة.",
   "vitals": [
    {
     "label": "Blood pressure",
     "labelAr": "ضغط الدم",
     "value": "88/54 mmHg"
    },
    {
     "label": "Heart rate",
     "labelAr": "نبض القلب",
     "value": "122/min"
    },
    {
     "label": "Respiratory rate",
     "labelAr": "معدل التنفس",
     "value": "26/min"
    },
    {
     "label": "Capillary refill",
     "labelAr": "امتلاء الشعيرات",
     "value": "Delayed, cool peripheries"
    }
   ],
   "reasoningEn": "Arterial lines give beat-to-beat pressure and easy sampling, but accuracy depends on levelling at the phlebostatic axis and zeroing to atmosphere. Re-level with position changes and check damping before treating numbers.",
   "reasoningAr": "الخطوط الشريانية تعطي ضغطاً نبضة بنبضة وسحباً سهلاً، لكن الدقة تعتمد على التسوية عند محور القلب والتصفير للهواء. أعد التسوية مع تغيير الوضع وافحص التخميد قبل علاج الأرقام.",
   "steps": [
    {
     "en": "Assess the patient before believing the number",
     "ar": "قيّم المريض قبل تصديق الرقم"
    },
    {
     "en": "Re-level the transducer and re-zero to atmosphere",
     "ar": "أعد تسوية المحول وتصفيره للهواء"
    },
    {
     "en": "Check for damping, kinks, clots and loose connections",
     "ar": "افحص التخميد والالتواء والجلطات والتوصيلات الرخوة"
    },
    {
     "en": "Compare with cuff pressure and clinical perfusion",
     "ar": "قارن بضغط الكفة والتروية السريرية"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: hand becoming pale, cold or painful",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: يد تشحب أو تبرد أو تؤلم"
    },
    {
     "en": "Treating the monitor or a single number instead of reassessing the patient",
     "ar": "علاج الشاشة أو رقم واحد بدل إعادة تقييم المريض"
    },
    {
     "en": "Not rechecking after an intervention, or not telling the team what changed",
     "ar": "عدم إعادة الفحص بعد التدخل أو عدم إبلاغ الفريق بما تغيّر"
    }
   ],
   "escalate": [
    {
     "en": "Hand becoming pale, cold or painful",
     "ar": "يد تشحب أو تبرد أو تؤلم"
    },
    {
     "en": "Bleeding or disconnection at the line",
     "ar": "نزيف أو انفصال بالخط"
    },
    {
     "en": "True hypotension confirmed clinically",
     "ar": "انخفاض ضغط حقيقي مؤكد سريرياً"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Assess the patient before believing the number.",
     "aAr": "قيّم المريض قبل تصديق الرقم."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Hand becoming pale, cold or painful.",
     "aAr": "يد تشحب أو تبرد أو تؤلم."
    }
   ]
  }
 },
 "NV-L14-031": {
  "caseStudy": {
   "patient": "A central line dressing is lifted and damp on day three; the patient spikes a fever and the line is used for vasopressors.",
   "patientAr": "ضمادة خط مركزي مرفوعة ورطبة في اليوم الثالث؛ والمريض ترتفع حرارته والخط يُستخدم لقابضات الأوعية.",
   "vitals": [
    {
     "label": "Temperature",
     "labelAr": "الحرارة",
     "value": "38.9 °C"
    },
    {
     "label": "Heart rate",
     "labelAr": "نبض القلب",
     "value": "118/min"
    },
    {
     "label": "Respiratory rate",
     "labelAr": "معدل التنفس",
     "value": "28/min"
    },
    {
     "label": "Blood pressure",
     "labelAr": "ضغط الدم",
     "value": "96/58 mmHg"
    }
   ],
   "reasoningEn": "Central access serves vasopressors, irritants and poor peripheral access, but infection prevention is daily work: intact sterile dressing, hub care, labelled lumens and reviewing necessity.",
   "reasoningAr": "الوصول المركزي يخدم قابضات الأوعية والمهيجات وضعف الوصول الطرفي، لكن منع العدوى عمل يومي: ضمادة معقمة سليمة وعناية بالمحاور وتسمية القنوات ومراجعة الضرورة.",
   "steps": [
    {
     "en": "Assess insertion site and change dressing with sterile technique",
     "ar": "قيّم موضع الإدخال وغيّر الضمادة بتقنية معقمة"
    },
    {
     "en": "Take cultures as ordered before antibiotics if no delay",
     "ar": "خذ مزارع كما طُلب قبل المضادات إن لم تتأخر"
    },
    {
     "en": "Label lumens and scrub hubs before every access",
     "ar": "سمِّ القنوات وافرك المحاور قبل كل وصول"
    },
    {
     "en": "Review daily whether the line is still needed",
     "ar": "راجع يومياً إن كان الخط ما زال لازماً"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: rigors when the line is flushed",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: رعشة عند غسل الخط"
    },
    {
     "en": "Treating the monitor or a single number instead of reassessing the patient",
     "ar": "علاج الشاشة أو رقم واحد بدل إعادة تقييم المريض"
    },
    {
     "en": "Not rechecking after an intervention, or not telling the team what changed",
     "ar": "عدم إعادة الفحص بعد التدخل أو عدم إبلاغ الفريق بما تغيّر"
    }
   ],
   "escalate": [
    {
     "en": "Rigors when the line is flushed",
     "ar": "رعشة عند غسل الخط"
    },
    {
     "en": "Redness, pus or swelling at the site",
     "ar": "احمرار أو صديد أو تورم بالموضع"
    },
    {
     "en": "Line damaged, leaking or displaced",
     "ar": "خط تالف أو مسرب أو منزاح"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Assess insertion site and change dressing with sterile technique.",
     "aAr": "قيّم موضع الإدخال وغيّر الضمادة بتقنية معقمة."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Rigors when the line is flushed.",
     "aAr": "رعشة عند غسل الخط."
    }
   ]
  }
 },
 "NV-L14-032": {
  "caseStudy": {
   "patient": "A diabetic woman presents with nausea, sweating and breathlessness but no chest pain; the ECG shows ST elevation.",
   "patientAr": "سيدة مصابة بالسكري تحضر بغثيان وتعرق وضيق نفس بلا ألم صدر؛ والتخطيط يُظهر ارتفاع ST.",
   "vitals": [
    {
     "label": "Blood pressure",
     "labelAr": "ضغط الدم",
     "value": "104/68 mmHg"
    },
    {
     "label": "Heart rate",
     "labelAr": "نبض القلب",
     "value": "112/min"
    },
    {
     "label": "Respiratory rate",
     "labelAr": "معدل التنفس",
     "value": "22/min"
    },
    {
     "label": "Oxygen saturation",
     "labelAr": "تشبع الأكسجين",
     "value": "95% on room air"
    }
   ],
   "reasoningEn": "Atypical presentations occur in women, older people and diabetes. A 12-lead ECG within minutes, monitoring, aspirin as prescribed and rapid reperfusion pathway decide outcome; oxygen only if hypoxic.",
   "reasoningAr": "العروض غير النمطية تحدث عند النساء والمسنين والسكري. تخطيط خلال دقائق ومراقبة وأسبرين موصوف ومسار إعادة تروية سريع تقرر النتيجة؛ والأكسجين فقط عند نقصه.",
   "steps": [
    {
     "en": "Record ECG immediately and start continuous monitoring",
     "ar": "سجّل التخطيط فوراً وابدأ مراقبة مستمرة"
    },
    {
     "en": "Give prescribed aspirin and analgesia; oxygen only if hypoxic",
     "ar": "أعطِ أسبرين ومسكناً موصوفين؛ وأكسجيناً فقط عند نقصه"
    },
    {
     "en": "Activate the reperfusion pathway and prepare transfer",
     "ar": "فعّل مسار إعادة التروية وجهّز النقل"
    },
    {
     "en": "Watch for arrhythmia, heart failure and shock",
     "ar": "راقب اضطراب الإيقاع وقصور القلب والصدمة"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: dangerous rhythm or cardiac arrest",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: إيقاع خطير أو توقف قلب"
    },
    {
     "en": "Treating the monitor or a single number instead of reassessing the patient",
     "ar": "علاج الشاشة أو رقم واحد بدل إعادة تقييم المريض"
    },
    {
     "en": "Not rechecking after an intervention, or not telling the team what changed",
     "ar": "عدم إعادة الفحص بعد التدخل أو عدم إبلاغ الفريق بما تغيّر"
    }
   ],
   "escalate": [
    {
     "en": "Dangerous rhythm or cardiac arrest",
     "ar": "إيقاع خطير أو توقف قلب"
    },
    {
     "en": "Falling pressure or worsening breathlessness",
     "ar": "انخفاض الضغط أو تفاقم ضيق النفس"
    },
    {
     "en": "Delay in reperfusion pathway",
     "ar": "تأخر مسار إعادة التروية"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Record ECG immediately and start continuous monitoring.",
     "aAr": "سجّل التخطيط فوراً وابدأ مراقبة مستمرة."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Dangerous rhythm or cardiac arrest.",
     "aAr": "إيقاع خطير أو توقف قلب."
    }
   ]
  }
 },
 "NV-L14-033": {
  "caseStudy": {
   "patient": "A man is found with facial droop and arm weakness; his wife last saw him normal two hours ago and glucose is normal.",
   "patientAr": "رجل يُوجد بتدلّي وجه وضعف ذراع؛ وزوجته رأته طبيعياً آخر مرة قبل ساعتين والسكر طبيعي.",
   "vitals": [
    {
     "label": "Consciousness",
     "labelAr": "الوعي",
     "value": "Drowsy, responds to voice"
    },
    {
     "label": "Pupils",
     "labelAr": "حدقتا العين",
     "value": "Equal, reacting"
    },
    {
     "label": "Blood glucose",
     "labelAr": "سكر الدم",
     "value": "Checked at bedside, not low"
    }
   ],
   "reasoningEn": "Face, arm, speech, time: last known well decides thrombolysis eligibility, and glucose excludes a mimic. Imaging first excludes haemorrhage; do not lower blood pressure aggressively.",
   "reasoningAr": "وجه وذراع وكلام ووقت: آخر وقت طبيعي يقرر أهلية إذابة الجلطة، والسكر يستبعد المحاكي. التصوير أولاً يستبعد النزيف؛ ولا تخفض الضغط بقوة.",
   "steps": [
    {
     "en": "Record last known well and neurological deficits precisely",
     "ar": "سجّل آخر وقت طبيعي والعجز العصبي بدقة"
    },
    {
     "en": "Check glucose, airway, breathing and circulation",
     "ar": "افحص السكر ومجرى الهواء والتنفس والدورة"
    },
    {
     "en": "Activate stroke pathway and prepare for urgent imaging",
     "ar": "فعّل مسار السكتة وجهّز لتصوير عاجل"
    },
    {
     "en": "Keep nil by mouth until swallow is assessed",
     "ar": "أبقِه صائماً حتى يُقيّم البلع"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: deteriorating consciousness or airway risk",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: تدهور الوعي أو خطر مجرى الهواء"
    },
    {
     "en": "Treating the monitor or a single number instead of reassessing the patient",
     "ar": "علاج الشاشة أو رقم واحد بدل إعادة تقييم المريض"
    },
    {
     "en": "Not rechecking after an intervention, or not telling the team what changed",
     "ar": "عدم إعادة الفحص بعد التدخل أو عدم إبلاغ الفريق بما تغيّر"
    }
   ],
   "escalate": [
    {
     "en": "Deteriorating consciousness or airway risk",
     "ar": "تدهور الوعي أو خطر مجرى الهواء"
    },
    {
     "en": "Bleeding after thrombolysis",
     "ar": "نزيف بعد إذابة الجلطة"
    },
    {
     "en": "Symptoms resolving then returning",
     "ar": "زوال الأعراض ثم عودتها"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Record last known well and neurological deficits precisely.",
     "aAr": "سجّل آخر وقت طبيعي والعجز العصبي بدقة."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Deteriorating consciousness or airway risk.",
     "aAr": "تدهور الوعي أو خطر مجرى الهواء."
    }
   ]
  }
 },
 "NV-L14-034": {
  "caseStudy": {
   "patient": "A young man with type 1 diabetes, ill for two days, is vomiting with deep rapid breathing and abdominal pain.",
   "patientAr": "شاب بسكري نوع أول مريض منذ يومين يتقيأ بتنفس عميق سريع وألم بطن.",
   "vitals": [
    {
     "label": "Respiratory rate",
     "labelAr": "معدل التنفس",
     "value": "28/min, deep"
    },
    {
     "label": "Heart rate",
     "labelAr": "نبض القلب",
     "value": "118/min"
    },
    {
     "label": "Blood pressure",
     "labelAr": "ضغط الدم",
     "value": "100/62 mmHg"
    },
    {
     "label": "Consciousness",
     "labelAr": "الوعي",
     "value": "Drowsy but rousable"
    }
   ],
   "reasoningEn": "DKA is hyperglycaemia, ketosis and metabolic acidosis, triggered by infection or missed insulin. Fluids first, then fixed-rate insulin, potassium replacement and treating the trigger, with close monitoring.",
   "reasoningAr": "الحماض الكيتوني ارتفاع سكر وكيتونات وحموضة أيضية يحفزه عدوى أو إغفال إنسولين. السوائل أولاً ثم إنسولين ثابت المعدل وتعويض بوتاسيوم وعلاج المحفز مع مراقبة قريبة.",
   "steps": [
    {
     "en": "Assess ABCDE, glucose, ketones and hydration",
     "ar": "قيّم ABCDE والسكر والكيتونات والترطيب"
    },
    {
     "en": "Start prescribed fluids and fixed-rate insulin pathway",
     "ar": "ابدأ سوائل موصوفة ومسار إنسولين ثابت المعدل"
    },
    {
     "en": "Monitor potassium, gases, urine and consciousness closely",
     "ar": "راقب البوتاسيوم والغازات والبول والوعي عن قرب"
    },
    {
     "en": "Add dextrose as prescribed so insulin can continue safely",
     "ar": "أضف جلوكوزاً كما وُصف ليستمر الإنسولين بأمان"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: potassium dangerously high or low",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: بوتاسيوم مرتفع أو منخفض خطيراً"
    },
    {
     "en": "Treating the monitor or a single number instead of reassessing the patient",
     "ar": "علاج الشاشة أو رقم واحد بدل إعادة تقييم المريض"
    },
    {
     "en": "Not rechecking after an intervention, or not telling the team what changed",
     "ar": "عدم إعادة الفحص بعد التدخل أو عدم إبلاغ الفريق بما تغيّر"
    }
   ],
   "escalate": [
    {
     "en": "Potassium dangerously high or low",
     "ar": "بوتاسيوم مرتفع أو منخفض خطيراً"
    },
    {
     "en": "Falling consciousness or worsening acidosis",
     "ar": "انخفاض الوعي أو تفاقم الحموضة"
    },
    {
     "en": "Hypoglycaemia during treatment",
     "ar": "انخفاض سكر أثناء العلاج"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Assess ABCDE, glucose, ketones and hydration.",
     "aAr": "قيّم ABCDE والسكر والكيتونات والترطيب."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Potassium dangerously high or low.",
     "aAr": "بوتاسيوم مرتفع أو منخفض خطيراً."
    }
   ]
  }
 },
 "NV-L14-035": {
  "caseStudy": {
   "patient": "A woman has been convulsing for six minutes despite a first prescribed benzodiazepine dose; her saturation is falling.",
   "patientAr": "سيدة تتشنج منذ ست دقائق رغم جرعة أولى موصوفة من مهدئ؛ وتشبعها ينخفض.",
   "vitals": [
    {
     "label": "Respiratory rate",
     "labelAr": "معدل التنفس",
     "value": "32/min"
    },
    {
     "label": "Oxygen saturation",
     "labelAr": "تشبع الأكسجين",
     "value": "89% on room air"
    },
    {
     "label": "Heart rate",
     "labelAr": "نبض القلب",
     "value": "116/min"
    },
    {
     "label": "Speech",
     "labelAr": "الكلام",
     "value": "Short phrases only"
    }
   ],
   "reasoningEn": "Status epilepticus is five minutes of continuous seizure or repeated seizures without recovery, causing hypoxia, hyperthermia and neuronal injury. Treat at five minutes, protect airway and follow the ladder without delay.",
   "reasoningAr": "حالة الصرع المستمرة خمس دقائق تشنج متواصل أو نوبات متكررة بلا تعافٍ تسبب نقص أكسجين وحرارة وإصابة عصبية. عالج عند خمس دقائق واحمِ مجرى الهواء واتبع السلم دون تأخير.",
   "steps": [
    {
     "en": "Time the seizure, protect from injury, call for help",
     "ar": "وقّت النوبة واحمِ من الإصابة واطلب المساعدة"
    },
    {
     "en": "Support airway and oxygen; check glucose",
     "ar": "ادعم مجرى الهواء والأكسجين؛ وافحص السكر"
    },
    {
     "en": "Give prescribed second-line treatment pathway promptly",
     "ar": "أعطِ مسار علاج الخط الثاني الموصوف بسرعة"
    },
    {
     "en": "Prepare for anaesthesia and intubation if seizures continue",
     "ar": "جهّز للتخدير والتنبيب إن استمرت النوبات"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: seizure continuing after second-line treatment",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: استمرار النوبة بعد علاج الخط الثاني"
    },
    {
     "en": "Treating the monitor or a single number instead of reassessing the patient",
     "ar": "علاج الشاشة أو رقم واحد بدل إعادة تقييم المريض"
    },
    {
     "en": "Not rechecking after an intervention, or not telling the team what changed",
     "ar": "عدم إعادة الفحص بعد التدخل أو عدم إبلاغ الفريق بما تغيّر"
    }
   ],
   "escalate": [
    {
     "en": "Seizure continuing after second-line treatment",
     "ar": "استمرار النوبة بعد علاج الخط الثاني"
    },
    {
     "en": "Airway obstruction or severe desaturation",
     "ar": "انسداد مجرى الهواء أو انخفاض تشبع شديد"
    },
    {
     "en": "Cause such as hypoglycaemia or eclampsia suspected",
     "ar": "اشتباه سبب كانخفاض السكر أو تسمم الحمل"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Time the seizure, protect from injury, call for help.",
     "aAr": "وقّت النوبة واحمِ من الإصابة واطلب المساعدة."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Seizure continuing after second-line treatment.",
     "aAr": "استمرار النوبة بعد علاج الخط الثاني."
    }
   ]
  }
 },
 "NV-L14-036": {
  "caseStudy": {
   "patient": "A septic patient's urine output has fallen hour by hour and creatinine is rising; the catheter bag is nearly empty.",
   "patientAr": "إخراج بول مريض إنتاني انخفض ساعة بعد ساعة والكرياتينين يرتفع؛ وكيس القسطرة شبه فارغ.",
   "vitals": [
    {
     "label": "Temperature",
     "labelAr": "الحرارة",
     "value": "38.9 °C"
    },
    {
     "label": "Heart rate",
     "labelAr": "نبض القلب",
     "value": "118/min"
    },
    {
     "label": "Respiratory rate",
     "labelAr": "معدل التنفس",
     "value": "28/min"
    },
    {
     "label": "Blood pressure",
     "labelAr": "ضغط الدم",
     "value": "96/58 mmHg"
    }
   ],
   "reasoningEn": "AKI is rising creatinine or falling urine over hours to days; hourly urine is the key bedside observation. Prerenal, intrinsic and postrenal causes are separated, and the catheter is checked first.",
   "reasoningAr": "إصابة الكلى الحادة ارتفاع كرياتينين أو انخفاض بول خلال ساعات لأيام؛ والبول كل ساعة الملاحظة الأساسية. تُفصل الأسباب قبل الكلوية والداخلية وبعد الكلوية، وتُفحص القسطرة أولاً.",
   "steps": [
    {
     "en": "Check catheter patency, position and drainage first",
     "ar": "افحص انفتاح القسطرة وموضعها وتصريفها أولاً"
    },
    {
     "en": "Review perfusion, fluids, medicines and obstruction signs",
     "ar": "راجع التروية والسوائل والأدوية وعلامات الانسداد"
    },
    {
     "en": "Record hourly urine and daily weights and balance",
     "ar": "سجّل البول كل ساعة والوزن اليومي والتوازن"
    },
    {
     "en": "Escalate rising potassium, acidosis or fluid overload",
     "ar": "صعّد ارتفاع البوتاسيوم أو الحموضة أو زيادة السوائل"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: no urine despite patent catheter",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: غياب البول رغم قسطرة مفتوحة"
    },
    {
     "en": "Treating the monitor or a single number instead of reassessing the patient",
     "ar": "علاج الشاشة أو رقم واحد بدل إعادة تقييم المريض"
    },
    {
     "en": "Not rechecking after an intervention, or not telling the team what changed",
     "ar": "عدم إعادة الفحص بعد التدخل أو عدم إبلاغ الفريق بما تغيّر"
    }
   ],
   "escalate": [
    {
     "en": "No urine despite patent catheter",
     "ar": "غياب البول رغم قسطرة مفتوحة"
    },
    {
     "en": "Breathlessness from fluid overload",
     "ar": "ضيق نفس من زيادة السوائل"
    },
    {
     "en": "Dangerous potassium or acidosis",
     "ar": "بوتاسيوم أو حموضة خطيرة"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Check catheter patency, position and drainage first.",
     "aAr": "افحص انفتاح القسطرة وموضعها وتصريفها أولاً."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "No urine despite patent catheter.",
     "aAr": "غياب البول رغم قسطرة مفتوحة."
    }
   ]
  }
 },
 "NV-L14-037": {
  "caseStudy": {
   "patient": "A quiet ICU patient who never complains is inattentive, disoriented and pulling at lines at night.",
   "patientAr": "مريض عناية مركزة هادئ لا يشتكي أبداً غير منتبه ومشوش ويشد الخطوط ليلاً.",
   "vitals": [
    {
     "label": "Consciousness",
     "labelAr": "الوعي",
     "value": "Drowsy, responds to voice"
    },
    {
     "label": "Pupils",
     "labelAr": "حدقتا العين",
     "value": "Equal, reacting"
    },
    {
     "label": "Blood glucose",
     "labelAr": "سكر الدم",
     "value": "Checked at bedside, not low"
    }
   ],
   "reasoningEn": "Delirium is acute fluctuating inattention; hypoactive delirium is quieter, more common and more often missed. Treat causes — pain, sepsis, hypoxia, retention, constipation, sleep, drugs — not only behaviour.",
   "reasoningAr": "الهذيان عدم انتباه حاد متقلب؛ والهذيان الخامل أهدأ وأشيع وأكثر فواتاً. عالج الأسباب — ألم وإنتان ونقص أكسجين واحتباس وإمساك ونوم وأدوية — لا السلوك فقط.",
   "steps": [
    {
     "en": "Assess attention and fluctuation with a validated tool",
     "ar": "قيّم الانتباه والتقلب بأداة معتمدة"
    },
    {
     "en": "Search causes: pain, infection, hypoxia, retention, constipation, drugs",
     "ar": "ابحث الأسباب: ألم وعدوى ونقص أكسجين واحتباس وإمساك وأدوية"
    },
    {
     "en": "Restore orientation, glasses, hearing aids, daylight and sleep",
     "ar": "أعد التوجيه والنظارة والسماعات وضوء النهار والنوم"
    },
    {
     "en": "Involve family and protect lines without unnecessary restraint",
     "ar": "أشرك الأسرة واحمِ الخطوط دون تقييد غير لازم"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: agitation endangering airway or lines",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: هياج يهدد مجرى الهواء أو الخطوط"
    },
    {
     "en": "Treating the monitor or a single number instead of reassessing the patient",
     "ar": "علاج الشاشة أو رقم واحد بدل إعادة تقييم المريض"
    },
    {
     "en": "Not rechecking after an intervention, or not telling the team what changed",
     "ar": "عدم إعادة الفحص بعد التدخل أو عدم إبلاغ الفريق بما تغيّر"
    }
   ],
   "escalate": [
    {
     "en": "Agitation endangering airway or lines",
     "ar": "هياج يهدد مجرى الهواء أو الخطوط"
    },
    {
     "en": "New focal neurology or seizure",
     "ar": "علامات عصبية بؤرية جديدة أو نوبة"
    },
    {
     "en": "Delirium with fever or falling saturation",
     "ar": "هذيان مع حمى أو انخفاض تشبع"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Assess attention and fluctuation with a validated tool.",
     "aAr": "قيّم الانتباه والتقلب بأداة معتمدة."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Agitation endangering airway or lines.",
     "aAr": "هياج يهدد مجرى الهواء أو الخطوط."
    }
   ]
  }
 },
 "NV-L14-038": {
  "caseStudy": {
   "patient": "A ventilated patient is agitated and fighting the ventilator; the prescription is reviewed for more sedation.",
   "patientAr": "مريض على جهاز تنفس هائج ويقاوم الجهاز؛ والوصفة تُراجع لمزيد من التهدئة.",
   "vitals": [
    {
     "label": "Oxygen saturation",
     "labelAr": "تشبع الأكسجين",
     "value": "91% on ventilator"
    },
    {
     "label": "Airway",
     "labelAr": "مجرى الهواء",
     "value": "Endotracheal tube in place"
    },
    {
     "label": "Chest movement",
     "labelAr": "حركة الصدر",
     "value": "Unequal, reduced on one side"
    }
   ],
   "reasoningEn": "Pain is the commonest cause of agitation; sedation for unrelieved pain is chemical restraint. Target calm, comfortable, rousable and interactive, using RASS plus a pain tool, because deep sedation prolongs ventilation and delirium.",
   "reasoningAr": "الألم أشيع سبب للهياج؛ والتهدئة لألم غير معالج تقييد كيميائي. الهدف هادئ ومرتاح وقابل للإيقاظ ومتفاعل باستخدام مقياس تهدئة وأداة ألم، لأن التهدئة العميقة تطيل التهوية والهذيان.",
   "steps": [
    {
     "en": "Assess pain first with an appropriate tool",
     "ar": "قيّم الألم أولاً بأداة مناسبة"
    },
    {
     "en": "Treat pain with multimodal analgesia and reassess",
     "ar": "عالج الألم بمسكنات متعددة وأعد التقييم"
    },
    {
     "en": "Check ventilator synchrony, hypoxia, retention and delirium",
     "ar": "افحص تزامن الجهاز ونقص الأكسجين والاحتباس والهذيان"
    },
    {
     "en": "Titrate sedation to the prescribed light target",
     "ar": "عاير التهدئة للهدف الخفيف الموصوف"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: agitation with desaturation or line removal risk",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: هياج مع انخفاض تشبع أو خطر نزع خطوط"
    },
    {
     "en": "Treating the monitor or a single number instead of reassessing the patient",
     "ar": "علاج الشاشة أو رقم واحد بدل إعادة تقييم المريض"
    },
    {
     "en": "Not rechecking after an intervention, or not telling the team what changed",
     "ar": "عدم إعادة الفحص بعد التدخل أو عدم إبلاغ الفريق بما تغيّر"
    }
   ],
   "escalate": [
    {
     "en": "Agitation with desaturation or line removal risk",
     "ar": "هياج مع انخفاض تشبع أو خطر نزع خطوط"
    },
    {
     "en": "Oversedation with hypotension",
     "ar": "تهدئة زائدة مع انخفاض ضغط"
    },
    {
     "en": "Pain uncontrolled despite treatment",
     "ar": "ألم غير مضبوط رغم العلاج"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Assess pain first with an appropriate tool.",
     "aAr": "قيّم الألم أولاً بأداة مناسبة."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Agitation with desaturation or line removal risk.",
     "aAr": "هياج مع انخفاض تشبع أو خطر نزع خطوط."
    }
   ]
  }
 },
 "NV-L14-039": {
  "caseStudy": {
   "patient": "A hypotensive patient has received repeated fluid boluses with brief improvement each time; crackles are now audible.",
   "patientAr": "مريض منخفض الضغط تلقى دفعات سوائل متكررة بتحسن قصير كل مرة؛ والخرخرة مسموعة الآن.",
   "vitals": [
    {
     "label": "Blood pressure",
     "labelAr": "ضغط الدم",
     "value": "88/54 mmHg"
    },
    {
     "label": "Heart rate",
     "labelAr": "نبض القلب",
     "value": "122/min"
    },
    {
     "label": "Respiratory rate",
     "labelAr": "معدل التنفس",
     "value": "26/min"
    },
    {
     "label": "Capillary refill",
     "labelAr": "امتلاء الشعيرات",
     "value": "Delayed, cool peripheries"
    }
   ],
   "reasoningEn": "Balanced crystalloids sit closer to plasma than saline; large saline volumes cause hyperchloraemic acidosis. Bolus then reassess perfusion endpoints, using the smallest volume that restores perfusion and watching for harm.",
   "reasoningAr": "البلوريات المتوازنة أقرب للبلازما من الملحي؛ وكميات ملحي كبيرة تسبب حموضة. أعطِ دفعة ثم أعد تقييم نقاط التروية بأصغر حجم يعيدها مع مراقبة الضرر.",
   "steps": [
    {
     "en": "Reassess perfusion, lungs and urine after each bolus",
     "ar": "أعد تقييم التروية والرئة والبول بعد كل دفعة"
    },
    {
     "en": "Stop and escalate when responsiveness is lost",
     "ar": "توقف وصعّد عند فقدان الاستجابة"
    },
    {
     "en": "Review fluid type and total volume given",
     "ar": "راجع نوع السوائل والحجم الكلي المعطى"
    },
    {
     "en": "Monitor for overload: breathlessness, crackles, oedema",
     "ar": "راقب الزيادة: ضيق نفس وخرخرة وتورم"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: breathlessness or crackles worsening",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: تفاقم ضيق النفس أو الخرخرة"
    },
    {
     "en": "Treating the monitor or a single number instead of reassessing the patient",
     "ar": "علاج الشاشة أو رقم واحد بدل إعادة تقييم المريض"
    },
    {
     "en": "Not rechecking after an intervention, or not telling the team what changed",
     "ar": "عدم إعادة الفحص بعد التدخل أو عدم إبلاغ الفريق بما تغيّر"
    }
   ],
   "escalate": [
    {
     "en": "Breathlessness or crackles worsening",
     "ar": "تفاقم ضيق النفس أو الخرخرة"
    },
    {
     "en": "Pressure unresponsive to fluids",
     "ar": "ضغط لا يستجيب للسوائل"
    },
    {
     "en": "Falling urine or rising lactate despite volume",
     "ar": "انخفاض البول أو ارتفاع اللاكتات رغم الحجم"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Reassess perfusion, lungs and urine after each bolus.",
     "aAr": "أعد تقييم التروية والرئة والبول بعد كل دفعة."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Breathlessness or crackles worsening.",
     "aAr": "تفاقم ضيق النفس أو الخرخرة."
    }
   ]
  }
 },
 "NV-L14-040": {
  "caseStudy": {
   "patient": "Blood arrives for a bleeding patient; the wristband name differs by one letter from the unit label.",
   "patientAr": "يصل دم لمريض نازف؛ واسم سوار المعصم يختلف بحرف واحد عن ملصق الوحدة.",
   "vitals": [
    {
     "label": "Blood pressure",
     "labelAr": "ضغط الدم",
     "value": "88/54 mmHg"
    },
    {
     "label": "Heart rate",
     "labelAr": "نبض القلب",
     "value": "122/min"
    },
    {
     "label": "Respiratory rate",
     "labelAr": "معدل التنفس",
     "value": "26/min"
    },
    {
     "label": "Capillary refill",
     "labelAr": "امتلاء الشعيرات",
     "value": "Delayed, cool peripheries"
    }
   ],
   "reasoningEn": "Transfuse the patient, not the number, but bedside checks are absolute: two-person independent check against the wristband, both sign. Stay for the first minutes and watch for reactions.",
   "reasoningAr": "انقل الدم للمريض لا للرقم، لكن فحوص السرير مطلقة: فحص مستقل بشخصين مقابل السوار وتوقيع كليهما. ابقَ الدقائق الأولى وراقب التفاعلات.",
   "steps": [
    {
     "en": "Stop: do not transfuse until identity is resolved",
     "ar": "توقف: لا تنقل حتى تُحل الهوية"
    },
    {
     "en": "Repeat the two-person independent check against the wristband",
     "ar": "كرر الفحص المستقل بشخصين مقابل السوار"
    },
    {
     "en": "Use a filtered set; add no drugs to the bag",
     "ar": "استخدم طقماً بمرشح؛ ولا تضف أدوية للكيس"
    },
    {
     "en": "Stay with the patient initially and monitor for reaction",
     "ar": "ابقَ مع المريض أولاً وراقب التفاعل"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: fever, rash, breathlessness or hypotension during transfusion",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: حمى أو طفح أو ضيق نفس أو انخفاض ضغط أثناء النقل"
    },
    {
     "en": "Treating the monitor or a single number instead of reassessing the patient",
     "ar": "علاج الشاشة أو رقم واحد بدل إعادة تقييم المريض"
    },
    {
     "en": "Not rechecking after an intervention, or not telling the team what changed",
     "ar": "عدم إعادة الفحص بعد التدخل أو عدم إبلاغ الفريق بما تغيّر"
    }
   ],
   "escalate": [
    {
     "en": "Fever, rash, breathlessness or hypotension during transfusion",
     "ar": "حمى أو طفح أو ضيق نفس أو انخفاض ضغط أثناء النقل"
    },
    {
     "en": "Any identity or compatibility mismatch",
     "ar": "أي عدم تطابق هوية أو توافق"
    },
    {
     "en": "Dark urine or flank pain after transfusion",
     "ar": "بول داكن أو ألم خاصرة بعد النقل"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Stop: do not transfuse until identity is resolved.",
     "aAr": "توقف: لا تنقل حتى تُحل الهوية."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Fever, rash, breathlessness or hypotension during transfusion.",
     "aAr": "حمى أو طفح أو ضيق نفس أو انخفاض ضغط أثناء النقل."
    }
   ]
  }
 },
 "NV-L14-041": {
  "caseStudy": {
   "patient": "An older man found outdoors in winter is cold, bradycardic and barely responsive; shivering has stopped.",
   "patientAr": "رجل مسن وُجد بالخارج شتاءً بارد وبطيء النبض وباستجابة ضعيفة؛ والارتجاف توقف.",
   "vitals": [
    {
     "label": "Temperature",
     "labelAr": "الحرارة",
     "value": "33.8 °C"
    },
    {
     "label": "Heart rate",
     "labelAr": "نبض القلب",
     "value": "48/min"
    },
    {
     "label": "Respiratory rate",
     "labelAr": "معدل التنفس",
     "value": "10/min"
    },
    {
     "label": "Blood pressure",
     "labelAr": "ضغط الدم",
     "value": "96/60 mmHg"
    }
   ],
   "reasoningEn": "Below normal core temperature, loss of shivering, bradycardia and coma mark worsening hypothermia. Handle gently because the cold myocardium is irritable, rewarm actively and do not declare death until rewarmed.",
   "reasoningAr": "دون حرارة الجسم الطبيعية يدل فقدان الارتجاف وبطء النبض والغيبوبة على تفاقم انخفاض الحرارة. تعامل بلطف لأن عضلة القلب الباردة متهيجة، ودفّئ بنشاط ولا تعلن الوفاة قبل إعادة التدفئة.",
   "steps": [
    {
     "en": "Remove wet clothing and start active warming",
     "ar": "انزع الملابس المبللة وابدأ تدفئة نشطة"
    },
    {
     "en": "Handle gently and monitor rhythm continuously",
     "ar": "تعامل بلطف وراقب الإيقاع باستمرار"
    },
    {
     "en": "Give warmed fluids as prescribed; check glucose",
     "ar": "أعطِ سوائل مدفأة موصوفة؛ وافحص السكر"
    },
    {
     "en": "Prolong resuscitation decisions until rewarmed",
     "ar": "أطِل قرارات الإنعاش حتى إعادة التدفئة"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: dangerous rhythm or cardiac arrest",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: إيقاع خطير أو توقف قلب"
    },
    {
     "en": "Treating the monitor or a single number instead of reassessing the patient",
     "ar": "علاج الشاشة أو رقم واحد بدل إعادة تقييم المريض"
    },
    {
     "en": "Not rechecking after an intervention, or not telling the team what changed",
     "ar": "عدم إعادة الفحص بعد التدخل أو عدم إبلاغ الفريق بما تغيّر"
    }
   ],
   "escalate": [
    {
     "en": "Dangerous rhythm or cardiac arrest",
     "ar": "إيقاع خطير أو توقف قلب"
    },
    {
     "en": "Temperature not rising with warming",
     "ar": "عدم ارتفاع الحرارة مع التدفئة"
    },
    {
     "en": "Hypoglycaemia or associated injury found",
     "ar": "انخفاض سكر أو إصابة مصاحبة"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Remove wet clothing and start active warming.",
     "aAr": "انزع الملابس المبللة وابدأ تدفئة نشطة."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Dangerous rhythm or cardiac arrest.",
     "aAr": "إيقاع خطير أو توقف قلب."
    }
   ]
  }
 },
 "NV-L14-042": {
  "caseStudy": {
   "patient": "A child pulled from a pool is coughing, breathless and cold; a bystander wants to hang him upside down to drain water.",
   "patientAr": "طفل أُخرج من مسبح يسعل وضيق النفس وبارد؛ ومتفرج يريد قلبه رأساً على عقب لتصريف الماء.",
   "vitals": [
    {
     "label": "Respiratory rate",
     "labelAr": "معدل التنفس",
     "value": "32/min"
    },
    {
     "label": "Oxygen saturation",
     "labelAr": "تشبع الأكسجين",
     "value": "89% on room air"
    },
    {
     "label": "Heart rate",
     "labelAr": "نبض القلب",
     "value": "116/min"
    },
    {
     "label": "Speech",
     "labelAr": "الكلام",
     "value": "Short phrases only"
    }
   ],
   "reasoningEn": "Drowning is respiratory impairment from submersion; hypoxia is the killer and water is not drained from lungs. Rescuer safety first, rescue breaths and oxygen early, suspecting hypothermia and cervical injury.",
   "reasoningAr": "الغرق ضعف تنفس من الغمر؛ ونقص الأكسجين هو القاتل والماء لا يُصرّف من الرئة. سلامة المنقذ أولاً وأنفاس إنقاذ وأكسجين مبكراً مع اشتباه انخفاض حرارة وإصابة رقبة.",
   "steps": [
    {
     "en": "Stop the upside-down manoeuvre and protect the airway",
     "ar": "أوقف مناورة القلب واحمِ مجرى الهواء"
    },
    {
     "en": "Give oxygen and assess breathing and circulation",
     "ar": "أعطِ أكسجيناً وقيّم التنفس والدورة"
    },
    {
     "en": "Start resuscitation with rescue breaths if not breathing normally",
     "ar": "ابدأ الإنعاش بأنفاس إنقاذ إن لم يتنفس طبيعياً"
    },
    {
     "en": "Warm the child and monitor for delayed deterioration",
     "ar": "دفّئ الطفل وراقب تدهوراً متأخراً"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: breathing worsening after initial recovery",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: تفاقم التنفس بعد تعافٍ أولي"
    },
    {
     "en": "Treating the monitor or a single number instead of reassessing the patient",
     "ar": "علاج الشاشة أو رقم واحد بدل إعادة تقييم المريض"
    },
    {
     "en": "Not rechecking after an intervention, or not telling the team what changed",
     "ar": "عدم إعادة الفحص بعد التدخل أو عدم إبلاغ الفريق بما تغيّر"
    }
   ],
   "escalate": [
    {
     "en": "Breathing worsening after initial recovery",
     "ar": "تفاقم التنفس بعد تعافٍ أولي"
    },
    {
     "en": "Reduced consciousness or seizure",
     "ar": "انخفاض الوعي أو نوبة"
    },
    {
     "en": "Signs of neck injury",
     "ar": "علامات إصابة رقبة"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Stop the upside-down manoeuvre and protect the airway.",
     "aAr": "أوقف مناورة القلب واحمِ مجرى الهواء."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Breathing worsening after initial recovery.",
     "aAr": "تفاقم التنفس بعد تعافٍ أولي."
    }
   ]
  }
 },
 "NV-L14-043": {
  "caseStudy": {
   "patient": "A patient with unresponsive multi-organ failure is dying despite full support; his family asks if stopping treatment means giving up.",
   "patientAr": "مريض بفشل أعضاء متعدد غير مستجيب يموت رغم دعم كامل؛ وأسرته تسأل إن كان إيقاف العلاج يعني الاستسلام.",
   "vitals": [
    {
     "label": "Blood pressure",
     "labelAr": "ضغط الدم",
     "value": "122/78 mmHg"
    },
    {
     "label": "Heart rate",
     "labelAr": "نبض القلب",
     "value": "86/min"
    },
    {
     "label": "Respiratory rate",
     "labelAr": "معدل التنفس",
     "value": "16/min"
    },
    {
     "label": "Oxygen saturation",
     "labelAr": "تشبع الأكسجين",
     "value": "98% on room air"
    }
   ],
   "reasoningEn": "Shifting the goal from cure to comfort is not giving up. Stop investigations that no longer serve comfort; continue analgesia, mouth care, positioning and warmth, titrating opioids to air hunger.",
   "reasoningAr": "تحويل الهدف من الشفاء للراحة ليس استسلاماً. أوقف فحوصاً لم تعد تخدم الراحة؛ وتابع المسكنات وعناية الفم والوضع والتدفئة مع معايرة الأفيونات لجوع الهواء.",
   "steps": [
    {
     "en": "Explain the transition honestly with the family present",
     "ar": "اشرح التحول بصدق وبحضور الأسرة"
    },
    {
     "en": "Stop non-comfort investigations and treatments as agreed",
     "ar": "أوقف فحوصاً وعلاجات غير مريحة كما اتُفق"
    },
    {
     "en": "Continue analgesia, sedation, mouth care and positioning",
     "ar": "تابع المسكنات والتهدئة وعناية الفم والوضع"
    },
    {
     "en": "Support family presence and prepare them for changes",
     "ar": "ادعم حضور الأسرة وجهّزهم للتغيرات"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: uncontrolled pain, agitation or air hunger",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: ألم أو هياج أو جوع هواء غير مضبوط"
    },
    {
     "en": "Treating the monitor or a single number instead of reassessing the patient",
     "ar": "علاج الشاشة أو رقم واحد بدل إعادة تقييم المريض"
    },
    {
     "en": "Not rechecking after an intervention, or not telling the team what changed",
     "ar": "عدم إعادة الفحص بعد التدخل أو عدم إبلاغ الفريق بما تغيّر"
    }
   ],
   "escalate": [
    {
     "en": "Uncontrolled pain, agitation or air hunger",
     "ar": "ألم أو هياج أو جوع هواء غير مضبوط"
    },
    {
     "en": "Family disagreement about the plan",
     "ar": "خلاف الأسرة حول الخطة"
    },
    {
     "en": "Patient wishes unclear or undocumented",
     "ar": "رغبات المريض غير واضحة أو غير موثقة"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Explain the transition honestly with the family present.",
     "aAr": "اشرح التحول بصدق وبحضور الأسرة."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Uncontrolled pain, agitation or air hunger.",
     "aAr": "ألم أو هياج أو جوع هواء غير مضبوط."
    }
   ]
  }
 },
 "NV-L14-044": {
  "caseStudy": {
   "patient": "At shift change a deteriorating sepsis patient is handed over in a noisy corridor; pending cultures and escalation plan are omitted.",
   "patientAr": "عند تبديل النوبة يُسلّم مريض إنتان متدهور في ممر صاخب؛ وتُحذف المزارع المعلقة وخطة التصعيد.",
   "vitals": [
    {
     "label": "Temperature",
     "labelAr": "الحرارة",
     "value": "38.9 °C"
    },
    {
     "label": "Heart rate",
     "labelAr": "نبض القلب",
     "value": "118/min"
    },
    {
     "label": "Respiratory rate",
     "labelAr": "معدل التنفس",
     "value": "28/min"
    },
    {
     "label": "Blood pressure",
     "labelAr": "ضغط الدم",
     "value": "96/58 mmHg"
    }
   ],
   "reasoningEn": "Most handover failures are omissions, worsened by interruptions and corridor handovers. A structured tool in a quiet place with notes open, read-back of critical items and named responsibilities prevents them.",
   "reasoningAr": "أغلب فشل التسليم حذوفات تزيدها المقاطعات وتسليم الممرات. أداة منظمة بمكان هادئ مع ملاحظات مفتوحة وإعادة قراءة العناصر الحرجة ومسؤوليات مسماة تمنعها.",
   "steps": [
    {
     "en": "Move to a quiet place with notes open",
     "ar": "انتقل لمكان هادئ مع ملاحظات مفتوحة"
    },
    {
     "en": "Use SBAR for escalation and full structure for handover",
     "ar": "استخدم SBAR للتصعيد وبنية كاملة للتسليم"
    },
    {
     "en": "State trends, done, pending, escalation route and family position",
     "ar": "اذكر الاتجاهات والمنجز والمعلق وطريق التصعيد وموقف الأسرة"
    },
    {
     "en": "Read back critical items and name who owns each task",
     "ar": "أعد قراءة العناصر الحرجة وسمِّ مسؤول كل مهمة"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: deterioration during handover itself",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: تدهور أثناء التسليم نفسه"
    },
    {
     "en": "Treating the monitor or a single number instead of reassessing the patient",
     "ar": "علاج الشاشة أو رقم واحد بدل إعادة تقييم المريض"
    },
    {
     "en": "Not rechecking after an intervention, or not telling the team what changed",
     "ar": "عدم إعادة الفحص بعد التدخل أو عدم إبلاغ الفريق بما تغيّر"
    }
   ],
   "escalate": [
    {
     "en": "Deterioration during handover itself",
     "ar": "تدهور أثناء التسليم نفسه"
    },
    {
     "en": "Critical result with no named owner",
     "ar": "نتيجة حرجة بلا مسؤول مسمى"
    },
    {
     "en": "Receiver unclear about escalation triggers",
     "ar": "عدم وضوح محفزات التصعيد للمستلم"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Move to a quiet place with notes open.",
     "aAr": "انتقل لمكان هادئ مع ملاحظات مفتوحة."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Deterioration during handover itself.",
     "aAr": "تدهور أثناء التسليم نفسه."
    }
   ]
  }
 },
 "NV-L14-046": {
  "caseStudy": {
   "patient": "A major incident is declared after an explosion; casualties self-present while the department is already full.",
   "patientAr": "يُعلن حادث كبير بعد انفجار؛ والمصابون يحضرون بأنفسهم بينما القسم ممتلئ أصلاً.",
   "vitals": [
    {
     "label": "Blood pressure",
     "labelAr": "ضغط الدم",
     "value": "92/60 mmHg"
    },
    {
     "label": "Heart rate",
     "labelAr": "نبض القلب",
     "value": "124/min"
    },
    {
     "label": "Respiratory rate",
     "labelAr": "معدل التنفس",
     "value": "24/min"
    },
    {
     "label": "Oxygen saturation",
     "labelAr": "تشبع الأكسجين",
     "value": "93% on oxygen"
    }
   ],
   "reasoningEn": "Incident command assigns clear roles: one person sets objectives, one speaks for the incident. Surge expands in steps — conventional, contingency, crisis — substituting before abandoning standards.",
   "reasoningAr": "قيادة الحادث تعيّن أدواراً واضحة: شخص يضع الأهداف وآخر يتحدث باسم الحادث. التوسع بخطوات — تقليدي وطارئ وأزمة — مع الاستبدال قبل ترك المعايير.",
   "steps": [
    {
     "en": "Take your assigned role and report to the area lead",
     "ar": "خذ دورك المعين وأبلغ قائد المنطقة"
    },
    {
     "en": "Triage at the door and direct walking casualties separately",
     "ar": "فرز عند الباب ووجّه المصابين الماشين منفصلاً"
    },
    {
     "en": "Expand capacity in steps and track every patient",
     "ar": "وسّع القدرة بخطوات وتتبع كل مريض"
    },
    {
     "en": "Communicate numbers and needs through command only",
     "ar": "تواصل بالأعداد والاحتياجات عبر القيادة فقط"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: casualties exceeding crisis capacity",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: مصابون يتجاوزون قدرة الأزمة"
    },
    {
     "en": "Treating the monitor or a single number instead of reassessing the patient",
     "ar": "علاج الشاشة أو رقم واحد بدل إعادة تقييم المريض"
    },
    {
     "en": "Not rechecking after an intervention, or not telling the team what changed",
     "ar": "عدم إعادة الفحص بعد التدخل أو عدم إبلاغ الفريق بما تغيّر"
    }
   ],
   "escalate": [
    {
     "en": "Casualties exceeding crisis capacity",
     "ar": "مصابون يتجاوزون قدرة الأزمة"
    },
    {
     "en": "Unidentified patients lost in the system",
     "ar": "مرضى مجهولون ضائعون بالنظام"
    },
    {
     "en": "Staff working without assigned roles",
     "ar": "عاملون بلا أدوار معينة"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Take your assigned role and report to the area lead.",
     "aAr": "خذ دورك المعين وأبلغ قائد المنطقة."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Casualties exceeding crisis capacity.",
     "aAr": "مصابون يتجاوزون قدرة الأزمة."
    }
   ]
  }
 },
 "NV-L14-047": {
  "caseStudy": {
   "patient": "A patient achieves return of circulation after VF arrest but remains comatose; his family asks when he will wake up.",
   "patientAr": "مريض تعود دورته بعد توقف برجفان لكنه يبقى بغيبوبة؛ وأسرته تسأل متى سيستيقظ.",
   "vitals": [
    {
     "label": "Blood pressure",
     "labelAr": "ضغط الدم",
     "value": "104/68 mmHg"
    },
    {
     "label": "Heart rate",
     "labelAr": "نبض القلب",
     "value": "112/min"
    },
    {
     "label": "Respiratory rate",
     "labelAr": "معدل التنفس",
     "value": "22/min"
    },
    {
     "label": "Oxygen saturation",
     "labelAr": "تشبع الأكسجين",
     "value": "95% on room air"
    }
   ],
   "reasoningEn": "Post-resuscitation care controls temperature, prevents fever and keeps oxygen and carbon dioxide normal while watching for hypotension, arrhythmia, seizures and re-arrest. Prognostication is delayed and honest.",
   "reasoningAr": "رعاية ما بعد الإنعاش تضبط الحرارة وتمنع الحمى وتبقي الأكسجين وثاني أكسيد الكربون طبيعيين مع مراقبة انخفاض الضغط واضطراب الإيقاع والنوبات وإعادة التوقف. التنبؤ مؤجل وصادق.",
   "steps": [
    {
     "en": "Maintain temperature control and treat fever as prescribed",
     "ar": "حافظ على ضبط الحرارة وعالج الحمى كما وُصف"
    },
    {
     "en": "Keep oxygen and ventilation in target ranges",
     "ar": "أبقِ الأكسجين والتهوية بنطاقات الهدف"
    },
    {
     "en": "Monitor pressure, rhythm and seizures; keep pads on",
     "ar": "راقب الضغط والإيقاع والنوبات؛ وأبقِ الوسادات"
    },
    {
     "en": "Explain uncertainty and delayed prognostication to family",
     "ar": "اشرح عدم اليقين وتأجيل التنبؤ للأسرة"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: re-arrest or dangerous rhythm",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: إعادة توقف أو إيقاع خطير"
    },
    {
     "en": "Treating the monitor or a single number instead of reassessing the patient",
     "ar": "علاج الشاشة أو رقم واحد بدل إعادة تقييم المريض"
    },
    {
     "en": "Not rechecking after an intervention, or not telling the team what changed",
     "ar": "عدم إعادة الفحص بعد التدخل أو عدم إبلاغ الفريق بما تغيّر"
    }
   ],
   "escalate": [
    {
     "en": "Re-arrest or dangerous rhythm",
     "ar": "إعادة توقف أو إيقاع خطير"
    },
    {
     "en": "Seizures or falling pressure",
     "ar": "نوبات أو انخفاض ضغط"
    },
    {
     "en": "Fever uncontrolled despite measures",
     "ar": "حمى غير مضبوطة رغم التدابير"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Maintain temperature control and treat fever as prescribed.",
     "aAr": "حافظ على ضبط الحرارة وعالج الحمى كما وُصف."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Re-arrest or dangerous rhythm.",
     "aAr": "إعادة توقف أو إيقاع خطير."
    }
   ]
  }
 },
 "emerg-01": {
  "caseStudy": {
   "patient": "Three patients arrive together: chest pain, a fractured wrist and a child with fever; one nurse must sort them.",
   "patientAr": "ثلاثة مرضى يصلون معاً: ألم صدر وكسر معصم وطفل بحمى؛ وممرضة واحدة يجب أن تفرزهم.",
   "vitals": [
    {
     "label": "Blood pressure",
     "labelAr": "ضغط الدم",
     "value": "104/68 mmHg"
    },
    {
     "label": "Heart rate",
     "labelAr": "نبض القلب",
     "value": "112/min"
    },
    {
     "label": "Respiratory rate",
     "labelAr": "معدل التنفس",
     "value": "22/min"
    },
    {
     "label": "Oxygen saturation",
     "labelAr": "تشبع الأكسجين",
     "value": "95% on room air"
    }
   ],
   "reasoningEn": "Triage sorts by urgency, not arrival order, across five levels from resuscitation to non-urgent. It is brief — complaint, vitals, ABC and priority-changing history — and waiting patients are re-triaged.",
   "reasoningAr": "الفرز يرتب حسب الاستعجال لا ترتيب الوصول عبر خمسة مستويات من الإنعاش لغير العاجل. وهو موجز — شكوى وعلامات وABC وتاريخ يغيّر الأولوية — والمنتظرون يُعاد فرزهم.",
   "steps": [
    {
     "en": "Assess each briefly: complaint, vitals, ABC, key history",
     "ar": "قيّم كلاً بإيجاز: شكوى وعلامات وABC وتاريخ رئيسي"
    },
    {
     "en": "Assign levels and see chest pain first",
     "ar": "عيّن المستويات وابدأ بألم الصدر"
    },
    {
     "en": "Tell waiting patients when and how to call for help",
     "ar": "أخبر المنتظرين متى وكيف يطلبون المساعدة"
    },
    {
     "en": "Re-triage waiting patients and document level, time, reason",
     "ar": "أعد فرز المنتظرين ووثّق المستوى والوقت والسبب"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: chest pain with instability or ecg changes",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: ألم صدر مع عدم استقرار أو تغيرات تخطيط"
    },
    {
     "en": "Treating the monitor or a single number instead of reassessing the patient",
     "ar": "علاج الشاشة أو رقم واحد بدل إعادة تقييم المريض"
    },
    {
     "en": "Not rechecking after an intervention, or not telling the team what changed",
     "ar": "عدم إعادة الفحص بعد التدخل أو عدم إبلاغ الفريق بما تغيّر"
    }
   ],
   "escalate": [
    {
     "en": "Chest pain with instability or ECG changes",
     "ar": "ألم صدر مع عدم استقرار أو تغيرات تخطيط"
    },
    {
     "en": "Child with danger signs or dehydration",
     "ar": "طفل بعلامات خطر أو جفاف"
    },
    {
     "en": "Waiting patient deteriorating unnoticed",
     "ar": "تدهور مريض منتظر دون ملاحظة"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Assess each briefly: complaint, vitals, ABC, key history.",
     "aAr": "قيّم كلاً بإيجاز: شكوى وعلامات وABC وتاريخ رئيسي."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Chest pain with instability or ECG changes.",
     "aAr": "ألم صدر مع عدم استقرار أو تغيرات تخطيط."
    }
   ]
  },
  "learningObjectives": [
   "Sort patients by urgency across five triage levels rather than arrival order",
   "Recognise red-flag presentations that jump the queue",
   "Re-triage waiting patients and document level, time and reason"
  ],
  "summary": "Triage sorts patients by urgency, not arrival, using a brief assessment of complaint, vital signs, ABC and priority-changing history. Red flags jump the queue, waiting patients are re-triaged, and every decision is documented with level, time and reason.",
  "references": [
   "Standard emergency nursing textbooks",
   "Resuscitation Council guidance on emergency and critical care"
  ]
 },
 "crit-01": {
  "caseStudy": {
   "patient": "A post-operative patient is restless with rising heart rate, falling pressure, cool clammy skin and refill over two seconds.",
   "patientAr": "مريض بعد عملية قلق مع ارتفاع نبض وانخفاض ضغط وجلد بارد رطب وامتلاء فوق ثانيتين.",
   "vitals": [
    {
     "label": "Blood pressure",
     "labelAr": "ضغط الدم",
     "value": "88/54 mmHg"
    },
    {
     "label": "Heart rate",
     "labelAr": "نبض القلب",
     "value": "122/min"
    },
    {
     "label": "Respiratory rate",
     "labelAr": "معدل التنفس",
     "value": "26/min"
    },
    {
     "label": "Capillary refill",
     "labelAr": "امتلاء الشعيرات",
     "value": "Delayed, cool peripheries"
    }
   ],
   "reasoningEn": "Shock is inadequate tissue perfusion, not just low blood pressure; rising heart rate with falling pressure is an early warning. The four types — hypovolaemic, cardiogenic, distributive, obstructive — direct first response.",
   "reasoningAr": "الصدمة نقص تروية أنسجة لا مجرد انخفاض ضغط؛ وارتفاع النبض مع انخفاض الضغط إنذار مبكر. الأنواع الأربعة — نقص حجم وقلبية وتوزيعية وانسدادية — توجه الاستجابة الأولى.",
   "steps": [
    {
     "en": "Call for help and assess ABCs immediately",
     "ar": "اطلب المساعدة وقيّم ABC فوراً"
    },
    {
     "en": "Look for bleeding and other type-specific clues",
     "ar": "ابحث عن نزيف وأدلة نوع محددة"
    },
    {
     "en": "Gain IV access and give prescribed fluids if appropriate",
     "ar": "ركّب وصولاً وريدياً وأعطِ سوائل موصوفة إن ناسبت"
    },
    {
     "en": "Monitor trends: pulse, pressure, refill, urine, consciousness",
     "ar": "راقب الاتجاهات: نبض وضغط وامتلاء وبول ووعي"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: confusion or falling urine output",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: تشوش أو انخفاض بول"
    },
    {
     "en": "Treating the monitor or a single number instead of reassessing the patient",
     "ar": "علاج الشاشة أو رقم واحد بدل إعادة تقييم المريض"
    },
    {
     "en": "Not rechecking after an intervention, or not telling the team what changed",
     "ar": "عدم إعادة الفحص بعد التدخل أو عدم إبلاغ الفريق بما تغيّر"
    }
   ],
   "escalate": [
    {
     "en": "Confusion or falling urine output",
     "ar": "تشوش أو انخفاض بول"
    },
    {
     "en": "Chest pain and breathlessness suggesting pump failure",
     "ar": "ألم صدر وضيق نفس يوحيان بفشل مضخة"
    },
    {
     "en": "Warm flushed skin with fever suggesting sepsis",
     "ar": "جلد دافئ محمر مع حمى يوحي بإنتان"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Call for help and assess ABCs immediately.",
     "aAr": "اطلب المساعدة وقيّم ABC فوراً."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Confusion or falling urine output.",
     "aAr": "تشوش أو انخفاض بول."
    }
   ]
  },
  "learningObjectives": [
   "Define shock as inadequate tissue perfusion and recognise its earliest signs",
   "Distinguish hypovolaemic, cardiogenic, distributive and obstructive shock at the bedside",
   "Begin first response with ABCs, access, monitoring and early reporting"
  ],
  "summary": "Shock is inadequate tissue perfusion, not simply low blood pressure, and rising heart rate with falling pressure, confusion, cool clammy skin and falling urine output warn early. Recognising the type directs first response: ABCs, access, prescribed fluids where appropriate and immediate reporting.",
  "references": [
   "Standard critical care nursing textbooks",
   "Surviving Sepsis Campaign guidance on sepsis recognition and early management"
  ],
  "extraSection": {
   "title": "Reading shock type from the bedside picture",
   "titleAr": "قراءة نوع الصدمة من صورة السرير",
   "bodyEn": "The four types separate at the bedside if you look at skin, neck veins, lungs and history together. Hypovolaemic shock is cold, clammy and thready with flat neck veins and a story of bleeding, vomiting, diarrhoea or burns. Cardiogenic shock is also cold and clammy but the neck veins are raised, the lungs crackle and chest pain or breathlessness dominates. Distributive shock, septic or anaphylactic, often starts warm and flushed with a bounding pulse before pressure collapses, which is why warm skin must never reassure you in a febrile or newly exposed patient. Obstructive shock hides behind distended neck veins with clear lungs, as in tension pneumothorax, tamponade or massive pulmonary embolism. Naming the type aloud focuses the team on the treatment that matches the mechanism instead of fluids for everyone.",
   "bodyAr": "تنفصل الأنواع الأربعة عند السرير إن نظرت للجلد وأوردة الرقبة والرئة والتاريخ معاً. صدمة نقص الحجم باردة ورطبة ونبضها خيطي مع أوردة رقبة مسطحة وقصة نزيف أو قيء أو إسهال أو حروق. والصدمة القلبية باردة ورطبة أيضاً لكن أوردة الرقبة منتفخة والرئة تخرخر وألم الصدر أو ضيق النفس يهيمن. والصدمة التوزيعية إنتانية أو حساسية تبدأ غالباً دافئة محمرة بنبض قافز قبل انهيار الضغط، لذا لا يطمئنك الجلد الدافئ أبداً بمريض محموم أو تعرض حديثاً. والصدمة الانسدادية تختبئ خلف أوردة رقبة منتفخة مع رئة صافية كاسترواح الصدر التوتري والدكاك والانصمام الرئوي الضخم. تسمية النوع بصوت عالٍ تركز الفريق على علاج يناسب الآلية بدل سوائل للجميع.",
   "keyPoints": [
    "Cold and clammy with flat neck veins suggests hypovolaemia; raised veins and crackles suggest pump failure",
    "Warm flushed skin early in sepsis or anaphylaxis must never reassure",
    "Distended neck veins with clear lungs point to obstruction"
   ],
   "keyPointsAr": [
    "بارد ورطب مع أوردة رقبة مسطحة يوحي بنقص حجم؛ وانتفاخها مع خرخرة يوحي بفشل مضخة",
    "جلد دافئ محمر مبكراً بالإنتان أو الحساسية لا يطمئن أبداً",
    "أوردة رقبة منتفخة مع رئة صافية تشير لانسداد"
   ]
  }
 },
 "emerg-02": {
  "caseStudy": {
   "patient": "A man with severe diarrhoea is tachycardic, cool and confused, yet his blood pressure is still normal.",
   "patientAr": "رجل بإسهال شديد سريع النبض وبارد ومشوش، رغم أن ضغطه ما زال طبيعياً.",
   "vitals": [
    {
     "label": "Blood pressure",
     "labelAr": "ضغط الدم",
     "value": "88/54 mmHg"
    },
    {
     "label": "Heart rate",
     "labelAr": "نبض القلب",
     "value": "122/min"
    },
    {
     "label": "Respiratory rate",
     "labelAr": "معدل التنفس",
     "value": "26/min"
    },
    {
     "label": "Capillary refill",
     "labelAr": "امتلاء الشعيرات",
     "value": "Delayed, cool peripheries"
    }
   ],
   "reasoningEn": "Early shock hides behind normal blood pressure; hypotension is late. Tachycardia, cool clammy skin, delayed refill, confusion and low urine output demand action before pressure falls.",
   "reasoningAr": "الصدمة المبكرة تختبئ خلف ضغط طبيعي؛ وانخفاض الضغط متأخر. سرعة النبض والجلد البارد الرطب وتأخر الامتلاء والتشوش وقلة البول تتطلب فعلاً قبل سقوط الضغط.",
   "steps": [
    {
     "en": "Call for help, assess airway and breathing, give oxygen if needed",
     "ar": "اطلب المساعدة وقيّم مجرى الهواء والتنفس وأعطِ أكسجيناً إن لزم"
    },
    {
     "en": "Lie him flat, gain IV access and start monitoring",
     "ar": "أرقده وركّب وصولاً وريدياً وابدأ المراقبة"
    },
    {
     "en": "Give prescribed fluids and measure urine output",
     "ar": "أعطِ سوائل موصوفة وقس إخراج البول"
    },
    {
     "en": "Reassess signs of perfusion, not pressure alone",
     "ar": "أعد تقييم علامات التروية لا الضغط وحده"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: pressure beginning to fall",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: بدء انخفاض الضغط"
    },
    {
     "en": "Treating the monitor or a single number instead of reassessing the patient",
     "ar": "علاج الشاشة أو رقم واحد بدل إعادة تقييم المريض"
    },
    {
     "en": "Not rechecking after an intervention, or not telling the team what changed",
     "ar": "عدم إعادة الفحص بعد التدخل أو عدم إبلاغ الفريق بما تغيّر"
    }
   ],
   "escalate": [
    {
     "en": "Pressure beginning to fall",
     "ar": "بدء انخفاض الضغط"
    },
    {
     "en": "No urine output or worsening confusion",
     "ar": "غياب البول أو تفاقم التشوش"
    },
    {
     "en": "Blood in stool or severe abdominal pain",
     "ar": "دم بالبراز أو ألم بطن شديد"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Call for help, assess airway and breathing, give oxygen if needed.",
     "aAr": "اطلب المساعدة وقيّم مجرى الهواء والتنفس وأعطِ أكسجيناً إن لزم."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Pressure beginning to fall.",
     "aAr": "بدء انخفاض الضغط."
    }
   ]
  },
  "learningObjectives": [
   "Explain shock as blood flow failing tissue oxygen needs across its four types",
   "Recognise early shock signs before hypotension appears",
   "Act with call for help, airway, oxygen, positioning, bleeding control, IV access and monitoring"
  ],
  "summary": "Shock is blood flow failing to meet tissue oxygen needs, in hypovolaemic, cardiogenic, distributive and obstructive forms. Early signs precede hypotension, so recognition and first response — help, airway, oxygen, access, monitoring — must not wait for pressure to fall.",
  "references": [
   "Standard emergency nursing textbooks",
   "Resuscitation Council guidance on emergency and critical care"
  ],
  "extraSection": {
   "title": "Why normal blood pressure can hide shock",
   "titleAr": "لماذا قد يخفي ضغط طبيعي الصدمة",
   "bodyEn": "Blood pressure is defended by compensation long after perfusion begins to fail. Vessels constrict, heart rate rises and blood is diverted from skin, gut and kidneys to protect brain and heart, so the cuff reading can look reassuring while tissues are already under-perfused. That is why tachycardia, cool clammy skin, delayed capillary refill, new confusion and falling urine output matter more than a single pressure value, and why trends beat snapshots. Young and previously fit patients compensate longest and then crash fastest, while older patients and those on rate-limiting medicines may never mount tachycardia at all. Reassess the whole perfusion picture after every intervention, document the trend, and escalate on the pattern you see rather than waiting for the number that finally proves you right.",
   "bodyAr": "يُدافع عن ضغط الدم بالتعويض طويلاً بعد بدء فشل التروية. تنقبض الأوعية ويرتفع النبض ويُحوّل الدم من الجلد والأمعاء والكلى لحماية الدماغ والقلب، لذا قد تبدو قراءة الكفة مطمئنة بينما الأنسجة ناقصة التروية فعلاً. لهذا تهم سرعة النبض والجلد البارد الرطب وتأخر امتلاء الشعيرات والتشوش الجديد وانخفاض البول أكثر من قيمة ضغط مفردة، وتتفوق الاتجاهات على اللقطات. الشباب واللائقون سابقاً يعوضون أطول ثم ينهارون أسرع، بينما المسنون ومن يأخذون أدوية تحد النبض قد لا يظهرون سرعة نبض أصلاً. أعد تقييم صورة التروية كاملة بعد كل تدخل ووثّق الاتجاه وصعّد بناء على النمط الذي تراه بدل انتظار الرقم الذي يثبت صوابك أخيراً.",
   "keyPoints": [
    "Compensation defends blood pressure while skin, gut and kidneys lose perfusion",
    "Tachycardia, refill, confusion and urine output reveal shock before hypotension",
    "Young fit patients compensate longest and crash fastest; escalate on pattern and trend"
   ],
   "keyPointsAr": [
    "التعويض يدافع عن الضغط بينما يفقد الجلد والأمعاء والكلى التروية",
    "سرعة النبض والامتلاء والتشوش والبول تكشف الصدمة قبل انخفاض الضغط",
    "الشباب اللائقون يعوضون أطول وينهارون أسرع؛ صعّد بناء على النمط والاتجاه"
   ]
  }
 },
 "crit-03": {
  "caseStudy": {
   "patient": "A woman with pneumonia breathes fast, has low systolic pressure and is newly confused; lactate is raised.",
   "patientAr": "سيدة بالتهاب رئة تتنفس بسرعة وضغطها الانقباضي منخفض ومشوشة حديثاً؛ واللاكتات مرتفعة.",
   "vitals": [
    {
     "label": "Temperature",
     "labelAr": "الحرارة",
     "value": "38.9 °C"
    },
    {
     "label": "Heart rate",
     "labelAr": "نبض القلب",
     "value": "118/min"
    },
    {
     "label": "Respiratory rate",
     "labelAr": "معدل التنفس",
     "value": "28/min"
    },
    {
     "label": "Blood pressure",
     "labelAr": "ضغط الدم",
     "value": "96/58 mmHg"
    }
   ],
   "reasoningEn": "Sepsis is infection plus organ dysfunction and can progress to septic shock within hours. qSOFA signs — fast breathing, low systolic pressure, reduced consciousness — with two or more mean high risk and immediate escalation.",
   "reasoningAr": "الإنتان عدوى مع خلل أعضاء وقد يتقدم لصدمة إنتانية خلال ساعات. علامات qSOFA — تنفس سريع وضغط انقباضي منخفض وانخفاض وعي — واثنتان أو أكثر تعني خطراً عالياً وتصعيداً فورياً.",
   "steps": [
    {
     "en": "Escalate immediately as high-risk sepsis",
     "ar": "صعّد فوراً كإنتان عالي الخطر"
    },
    {
     "en": "Take cultures and lactate without delaying antibiotics",
     "ar": "خذ مزارع ولاكتات دون تأخير المضادات"
    },
    {
     "en": "Give prescribed antibiotics and fluids in the first hour",
     "ar": "أعطِ مضادات وسوائل موصوفة في الساعة الأولى"
    },
    {
     "en": "Reassess breathing, pressure, consciousness and urine",
     "ar": "أعد تقييم التنفس والضغط والوعي والبول"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: pressure staying low after fluids",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: بقاء الضغط منخفضاً بعد السوائل"
    },
    {
     "en": "Treating the monitor or a single number instead of reassessing the patient",
     "ar": "علاج الشاشة أو رقم واحد بدل إعادة تقييم المريض"
    },
    {
     "en": "Not rechecking after an intervention, or not telling the team what changed",
     "ar": "عدم إعادة الفحص بعد التدخل أو عدم إبلاغ الفريق بما تغيّر"
    }
   ],
   "escalate": [
    {
     "en": "Pressure staying low after fluids",
     "ar": "بقاء الضغط منخفضاً بعد السوائل"
    },
    {
     "en": "Lactate rising or urine falling",
     "ar": "ارتفاع اللاكتات أو انخفاض البول"
    },
    {
     "en": "Breathing worsening or oxygen need rising",
     "ar": "تفاقم التنفس أو زيادة حاجة الأكسجين"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Escalate immediately as high-risk sepsis.",
     "aAr": "صعّد فوراً كإنتان عالي الخطر."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Pressure staying low after fluids.",
     "aAr": "بقاء الضغط منخفضاً بعد السوائل."
    }
   ]
  },
  "learningObjectives": [
   "Define sepsis as infection plus organ dysfunction and name common sources",
   "Apply qSOFA signs to recognise high-risk sepsis and escalate immediately",
   "Deliver first-hour actions: cultures, lactate, prescribed antibiotics and fluids"
  ],
  "summary": "Sepsis is infection with organ dysfunction from a dysregulated response, arising commonly from lungs, urinary tract, abdomen and wounds, and it can reach septic shock within hours. qSOFA signs identify high risk, and first-hour cultures, lactate, antibiotics and fluids change outcomes.",
  "references": [
   "Standard critical care nursing textbooks",
   "Surviving Sepsis Campaign guidance on sepsis recognition and early management"
  ],
  "extraSection": {
   "title": "Finding the source while the bundle runs",
   "titleAr": "إيجاد المصدر أثناء تنفيذ الحزمة",
   "bodyEn": "Antibiotics and fluids buy time, but sepsis resolves when the source is found and controlled. While the first-hour bundle runs, examine the likely sources in order: chest for pneumonia, urine and flanks for urinary infection or obstruction, abdomen for peritonitis or abscess, skin and wounds including line sites, and joints or soft tissue for deep infection. Ask about recent procedures, catheters, travel, sick contacts and medicines that suppress immunity, and review every line and drain the patient carries. An obstructed infected kidney, an undrained abscess or a dead segment of bowel will defeat any antibiotic, so imaging and surgical or interventional referral belong to the first hours, not the next day. Reassess response against perfusion endpoints and keep asking, at every review, whether the source has truly been controlled.",
   "bodyAr": "المضادات والسوائل تكسب وقتاً، لكن الإنتان يزول عند إيجاد المصدر وضبطه. أثناء تنفيذ حزمة الساعة الأولى افحص المصادر المرجحة بالترتيب: الصدر للالتهاب الرئوي والبول والخواصر لعدوى بول أو انسداد والبطن لالتهاب الصفاق أو خراج والجلد والجروح بما فيها مواضع الخطوط والمفاصل أو الأنسجة الرخوة لعدوى عميقة. اسأل عن إجراءات حديثة وقسطرات وسفر ومخالطين مرضى وأدوية تثبط المناعة وراجع كل خط ومصرف يحمله المريض. كلية مصابة مسدودة أو خراج غير مصرف أو قطعة أمعاء ميتة ستهزم أي مضاد، لذا التصوير والإحالة الجراحية أو التداخلية تنتمي للساعات الأولى لا اليوم التالي. أعد تقييم الاستجابة مقابل نقاط التروية واستمر بالسؤال عند كل مراجعة إن كان المصدر ضُبط فعلاً.",
   "keyPoints": [
    "Examine chest, urine, abdomen, skin, wounds and line sites for the source",
    "Obstruction, undrained abscess or dead bowel defeats antibiotics until controlled",
    "Imaging and source-control referral belong to the first hours"
   ],
   "keyPointsAr": [
    "افحص الصدر والبول والبطن والجلد والجروح ومواضع الخطوط للمصدر",
    "الانسداد أو خراج غير مصرف أو أمعاء ميتة يهزم المضادات حتى يُضبط",
    "التصوير وإحالة ضبط المصدر تنتمي للساعات الأولى"
   ]
  }
 },
 "crit-02": {
  "caseStudy": {
   "patient": "A 24-year-old with type 1 diabetes stopped insulin while ill and now has Kussmaul breathing, vomiting and drowsiness.",
   "patientAr": "شاب عمره 24 سنة بسكري نوع أول أوقف الإنسولين أثناء مرضه والآن لديه تنفس كوسماول وقيء ونعاس.",
   "vitals": [
    {
     "label": "Respiratory rate",
     "labelAr": "معدل التنفس",
     "value": "28/min, deep"
    },
    {
     "label": "Heart rate",
     "labelAr": "نبض القلب",
     "value": "118/min"
    },
    {
     "label": "Blood pressure",
     "labelAr": "ضغط الدم",
     "value": "100/62 mmHg"
    },
    {
     "label": "Consciousness",
     "labelAr": "الوعي",
     "value": "Drowsy but rousable"
    }
   ],
   "reasoningEn": "The triad is hyperglycaemia, ketosis and metabolic acidosis from severe insulin deficiency. ABCDE assessment, fluids and insulin with the potassium safety rule, plus sick-day education, structure care.",
   "reasoningAr": "الثلاثية ارتفاع سكر وكيتونات وحموضة أيضية من نقص إنسولين شديد. تقييم ABCDE وسوائل وإنسولين مع قاعدة سلامة البوتاسيوم وتعليم أيام المرض تنظم الرعاية.",
   "steps": [
    {
     "en": "Assess ABCDE, glucose, ketones, gases and potassium",
     "ar": "قيّم ABCDE والسكر والكيتونات والغازات والبوتاسيوم"
    },
    {
     "en": "Start prescribed fluids, then insulin pathway with potassium checks",
     "ar": "ابدأ سوائل موصوفة ثم مسار إنسولين مع فحص بوتاسيوم"
    },
    {
     "en": "Monitor consciousness, urine, electrolytes and acid-base trend",
     "ar": "راقب الوعي والبول والشوارد واتجاه الحموضة"
    },
    {
     "en": "Teach sick-day rules before discharge",
     "ar": "علّم قواعد أيام المرض قبل الخروج"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: potassium unsafe for insulin pathway",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: بوتاسيوم غير آمن لمسار الإنسولين"
    },
    {
     "en": "Treating the monitor or a single number instead of reassessing the patient",
     "ar": "علاج الشاشة أو رقم واحد بدل إعادة تقييم المريض"
    },
    {
     "en": "Not rechecking after an intervention, or not telling the team what changed",
     "ar": "عدم إعادة الفحص بعد التدخل أو عدم إبلاغ الفريق بما تغيّر"
    }
   ],
   "escalate": [
    {
     "en": "Potassium unsafe for insulin pathway",
     "ar": "بوتاسيوم غير آمن لمسار الإنسولين"
    },
    {
     "en": "Falling consciousness or severe acidosis",
     "ar": "انخفاض الوعي أو حموضة شديدة"
    },
    {
     "en": "Hypoglycaemia or hypokalaemia during treatment",
     "ar": "انخفاض سكر أو بوتاسيوم أثناء العلاج"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Assess ABCDE, glucose, ketones, gases and potassium.",
     "aAr": "قيّم ABCDE والسكر والكيتونات والغازات والبوتاسيوم."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Potassium unsafe for insulin pathway.",
     "aAr": "بوتاسيوم غير آمن لمسار الإنسولين."
    }
   ]
  },
  "learningObjectives": [
   "Recognise DKA by its triad and the training-case presentation",
   "Explain the pathophysiology of insulin deficiency, ketone production and dehydration",
   "Apply ABCDE assessment, fluid and insulin management with the potassium safety rule, monitoring and sick-day rules"
  ],
  "summary": "DKA combines hyperglycaemia, ketosis and metabolic acidosis when severe insulin deficiency drives fat breakdown and osmotic diuresis. Care follows ABCDE, fluids and insulin guarded by potassium monitoring, close observation and sick-day education to prevent recurrence.",
  "references": [
   "Standard critical care and diabetes nursing textbooks",
   "Joint British Diabetes Societies guidance on diabetic ketoacidosis management"
  ]
 },
 "icu-01": {
  "caseStudy": {
   "patient": "An ICU patient looks different to his nurse — slightly more drowsy and breathing faster — though the early warning score is low.",
   "patientAr": "مريض عناية مركزة يبدو مختلفاً لممرضته — أنعس قليلاً ويتنفس أسرع — رغم أن درجة الإنذار المبكر منخفضة.",
   "vitals": [
    {
     "label": "Respiratory rate",
     "labelAr": "معدل التنفس",
     "value": "32/min"
    },
    {
     "label": "Oxygen saturation",
     "labelAr": "تشبع الأكسجين",
     "value": "89% on room air"
    },
    {
     "label": "Heart rate",
     "labelAr": "نبض القلب",
     "value": "116/min"
    },
    {
     "label": "Speech",
     "labelAr": "الكلام",
     "value": "Short phrases only"
    }
   ],
   "reasoningEn": "Work A to E in order and treat life threats as found; NEWS2 summarises vitals but a changed patient needs escalation even with a low score. Escalate with SBAR and document who was called and when.",
   "reasoningAr": "اعمل من A إلى E بالترتيب وعالج تهديدات الحياة عند وجودها؛ وNEWS2 يلخص العلامات لكن مريضاً تغيّر يحتاج تصعيداً حتى بدرجة منخفضة. صعّد بـSBAR ووثّق من اتُّصل به ومتى.",
   "steps": [
    {
     "en": "Complete ABCDE in order, treating threats as found",
     "ar": "أكمل ABCDE بالترتيب وعالج التهديدات عند وجودها"
    },
    {
     "en": "Compare with his baseline, not only the score",
     "ar": "قارن بأساسه لا بالدرجة فقط"
    },
    {
     "en": "Escalate with SBAR despite the low score",
     "ar": "صعّد بـSBAR رغم الدرجة المنخفضة"
    },
    {
     "en": "Document findings, who was called and response",
     "ar": "وثّق النتائج ومن اتُّصل به والاستجابة"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: airway noise or falling saturation",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: صوت مجرى هواء أو انخفاض تشبع"
    },
    {
     "en": "Treating the monitor or a single number instead of reassessing the patient",
     "ar": "علاج الشاشة أو رقم واحد بدل إعادة تقييم المريض"
    },
    {
     "en": "Not rechecking after an intervention, or not telling the team what changed",
     "ar": "عدم إعادة الفحص بعد التدخل أو عدم إبلاغ الفريق بما تغيّر"
    }
   ],
   "escalate": [
    {
     "en": "Airway noise or falling saturation",
     "ar": "صوت مجرى هواء أو انخفاض تشبع"
    },
    {
     "en": "New confusion or pupil change",
     "ar": "تشوش جديد أو تغيّر حدقة"
    },
    {
     "en": "Score rising on repeat observations",
     "ar": "ارتفاع الدرجة عند تكرار العلامات"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Complete ABCDE in order, treating threats as found.",
     "aAr": "أكمل ABCDE بالترتيب وعالج التهديدات عند وجودها."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Airway noise or falling saturation.",
     "aAr": "صوت مجرى هواء أو انخفاض تشبع."
    }
   ]
  },
  "learningObjectives": [
   "Work through ABCDE in order, treating life threats as they are found",
   "Use NEWS2 while escalating a changed patient even with a low score",
   "Escalate with SBAR and document who was called and when"
  ],
  "summary": "ABCDE assessment works A to E, treating threats as found, with disability covering consciousness, pupils and glucose. NEWS2 summarises vital signs, but clinical change overrides a low score, and SBAR escalation with documentation closes the loop.",
  "references": [
   "Standard critical care nursing textbooks",
   "Surviving Sepsis Campaign guidance on sepsis recognition and early management"
  ]
 },
 "icu-02": {
  "caseStudy": {
   "patient": "A ventilated patient's low-pressure alarm sounds and the chest is not rising; the circuit looks disconnected at the tube.",
   "patientAr": "إنذار ضغط منخفض لمريض على جهاز تنفس يرن والصدر لا يرتفع؛ والدائرة تبدو منفصلة عند الأنبوب.",
   "vitals": [
    {
     "label": "Oxygen saturation",
     "labelAr": "تشبع الأكسجين",
     "value": "91% on ventilator"
    },
    {
     "label": "Airway",
     "labelAr": "مجرى الهواء",
     "value": "Endotracheal tube in place"
    },
    {
     "label": "Chest movement",
     "labelAr": "حركة الصدر",
     "value": "Unequal, reduced on one side"
    }
   ],
   "reasoningEn": "Check the patient first, then the circuit, then the machine: high pressure means obstruction, low pressure leak or disconnection. PEEP keeps alveoli open, and the VAP bundle prevents pneumonia.",
   "reasoningAr": "افحص المريض أولاً ثم الدائرة ثم الجهاز: ضغط عالٍ يعني انسداداً ومنخفض تسرباً أو انفصالاً. الضغط الإيجابي النهائي يبقي الحويصلات مفتوحة وحزمة الوقاية تمنع الالتهاب الرئوي.",
   "steps": [
    {
     "en": "Assess patient and hand-ventilate with oxygen if needed",
     "ar": "قيّم المريض وهوِّ يدوياً بالأكسجين إن لزم"
    },
    {
     "en": "Reconnect or replace the circuit and confirm chest rise",
     "ar": "أعد توصيل الدائرة أو استبدلها وأكّد ارتفاع الصدر"
    },
    {
     "en": "Check tube position, saturation and alarms reset",
     "ar": "افحص موضع الأنبوب والتشبع وإعادة الإنذارات"
    },
    {
     "en": "Apply VAP bundle: head up, oral care, sedation review",
     "ar": "طبّق حزمة الوقاية: رأس مرتفع وعناية فم ومراجعة تهدئة"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: saturation not recovering after reconnection",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: عدم تعافي التشبع بعد إعادة التوصيل"
    },
    {
     "en": "Treating the monitor or a single number instead of reassessing the patient",
     "ar": "علاج الشاشة أو رقم واحد بدل إعادة تقييم المريض"
    },
    {
     "en": "Not rechecking after an intervention, or not telling the team what changed",
     "ar": "عدم إعادة الفحص بعد التدخل أو عدم إبلاغ الفريق بما تغيّر"
    }
   ],
   "escalate": [
    {
     "en": "Saturation not recovering after reconnection",
     "ar": "عدم تعافي التشبع بعد إعادة التوصيل"
    },
    {
     "en": "Tube displaced or blocked with secretions",
     "ar": "أنبوب منزاح أو مسدود بإفرازات"
    },
    {
     "en": "Patient fighting ventilator with desaturation",
     "ar": "مقاومة المريض الجهاز مع انخفاض تشبع"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Assess patient and hand-ventilate with oxygen if needed.",
     "aAr": "قيّم المريض وهوِّ يدوياً بالأكسجين إن لزم."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Saturation not recovering after reconnection.",
     "aAr": "عدم تعافي التشبع بعد إعادة التوصيل."
    }
   ]
  },
  "learningObjectives": [
   "Distinguish controlled from support ventilation modes and explain tidal volume and PEEP",
   "Troubleshoot alarms by checking patient, circuit, then machine",
   "Apply suction principles and the VAP prevention bundle"
  ],
  "summary": "Ventilator modes either deliver set breaths or assist the patient's own, with tidal volume set by predicted body weight and PEEP keeping alveoli open. Alarm response checks patient, circuit and machine in that order, alongside suction discipline and the VAP bundle.",
  "references": [
   "Standard critical care nursing textbooks",
   "Surviving Sepsis Campaign guidance on sepsis recognition and early management"
  ],
  "extraSection": {
   "title": "Alarms are a differential diagnosis, not a nuisance",
   "titleAr": "الإنذارات تشخيص تفريقي لا إزعاج",
   "bodyEn": "Every ventilator alarm narrows a differential if you let it. High pressure means the machine is pushing against resistance or stiffness: a blocked or kinked tube, secretions, biting, bronchospasm, pneumothorax or a patient fighting the ventilator. Low pressure or low volume means gas is escaping or not arriving: disconnection, cuff leak, circuit damage or tube displacement. The safe sequence never changes — look at the patient first, including chest movement, saturation and colour, hand-ventilate with oxygen if there is any doubt, then trace the circuit from tube to machine, and only then interrogate settings. Silencing an alarm without finding its cause converts a warning system into decoration. After any fix, confirm chest rise, saturation recovery and alarm reset, document what was found, and tell the team, because repeated alarms of one type are a pattern demanding review.",
   "bodyAr": "كل إنذار جهاز تنفس يضيّق تشخيصاً تفريقياً إن سمحت له. الضغط العالي يعني أن الجهاز يدفع ضد مقاومة أو تصلب: أنبوب مسدود أو ملتوي أو إفرازات أو عض أو تشنج قصبي أو استرواح صدر أو مريض يقاوم الجهاز. والضغط المنخفض أو الحجم المنخفض يعني غازاً يهرب أو لا يصل: انفصال أو تسرب بالون أو تلف دائرة أو انزياح أنبوب. التسلسل الآمن لا يتغير أبداً — انظر للمريض أولاً بما فيه حركة الصدر والتشبع واللون وهوِّ يدوياً بالأكسجين عند أي شك ثم تتبع الدائرة من الأنبوب للجهاز وبعدها فقط استجوب الإعدادات. إسكات إنذار دون إيجاد سببه يحوّل نظام تحذير لزينة. وبعد أي إصلاح أكّد ارتفاع الصدر وتعافي التشبع وإعادة الإنذار ووثّق ما وُجد وأخبر الفريق لأن إنذارات متكررة من نوع واحد نمط يتطلب مراجعة.",
   "keyPoints": [
    "High pressure: obstruction or stiffness; low pressure: leak or disconnection",
    "Patient first, hand-ventilate if in doubt, then circuit, then settings",
    "Never silence an alarm without finding and documenting its cause"
   ],
   "keyPointsAr": [
    "ضغط عالٍ: انسداد أو تصلب؛ ضغط منخفض: تسرب أو انفصال",
    "المريض أولاً وتهوية يدوية عند الشك ثم الدائرة ثم الإعدادات",
    "لا تسكت إنذاراً أبداً دون إيجاد سببه وتوثيقه"
   ]
  }
 },
 "NV-L14-045": {
  "caseStudy": {
   "patient": "A deteriorating patient has airway noise, falling pressure and a rising lactate; three tasks compete and the team is small.",
   "patientAr": "مريض متدهور لديه صوت مجرى هواء وضغط منخفض ولاكتات مرتفعة؛ وثلاث مهام تتنافس والفريق صغير.",
   "vitals": [
    {
     "label": "Blood pressure",
     "labelAr": "ضغط الدم",
     "value": "88/54 mmHg"
    },
    {
     "label": "Heart rate",
     "labelAr": "نبض القلب",
     "value": "122/min"
    },
    {
     "label": "Respiratory rate",
     "labelAr": "معدل التنفس",
     "value": "26/min"
    },
    {
     "label": "Capillary refill",
     "labelAr": "امتلاء الشعيرات",
     "value": "Delayed, cool peripheries"
    }
   ],
   "reasoningEn": "Chase what kills first, not the diagnosis: airway, perfusion, then trend. Sequence so interventions do not block each other, delegate by name with a recheck time and reassess after each step.",
   "reasoningAr": "طارد ما يقتل أولاً لا التشخيص: مجرى الهواء والتروية ثم الاتجاه. رتّب بحيث لا تعيق التدخلات بعضها وفوّض بالاسم مع وقت إعادة فحص وأعد التقييم بعد كل خطوة.",
   "steps": [
    {
     "en": "Sort threats: airway first, then perfusion, then trend",
     "ar": "رتّب التهديدات: مجرى الهواء أولاً ثم التروية ثم الاتجاه"
    },
    {
     "en": "Delegate named tasks with explicit recheck times",
     "ar": "فوّض مهام مسماة بأوقات إعادة فحص صريحة"
    },
    {
     "en": "Reassess after each intervention and document in real time",
     "ar": "أعد التقييم بعد كل تدخل ووثّق لحظياً"
    },
    {
     "en": "Communicate changes upward early, not at the end",
     "ar": "تواصل بالتغيرات للأعلى مبكراً لا في النهاية"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: rapidly deteriorating patient outranking stable ones",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: مريض يتدهور بسرعة يتقدم المستقرين"
    },
    {
     "en": "Treating the monitor or a single number instead of reassessing the patient",
     "ar": "علاج الشاشة أو رقم واحد بدل إعادة تقييم المريض"
    },
    {
     "en": "Not rechecking after an intervention, or not telling the team what changed",
     "ar": "عدم إعادة الفحص بعد التدخل أو عدم إبلاغ الفريق بما تغيّر"
    }
   ],
   "escalate": [
    {
     "en": "Rapidly deteriorating patient outranking stable ones",
     "ar": "مريض يتدهور بسرعة يتقدم المستقرين"
    },
    {
     "en": "Interventions blocking each other",
     "ar": "تدخلات تعيق بعضها"
    },
    {
     "en": "No reassessment after treatment",
     "ar": "غياب إعادة تقييم بعد العلاج"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Sort threats: airway first, then perfusion, then trend.",
     "aAr": "رتّب التهديدات: مجرى الهواء أولاً ثم التروية ثم الاتجاه."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Rapidly deteriorating patient outranking stable ones.",
     "aAr": "مريض يتدهور بسرعة يتقدم المستقرين."
    }
   ]
  }
 },
 "NV-L14-048": {
  "caseStudy": {
   "patient": "In a final exam station, a candidate faces a silent chest, then unequal pupils in the next scenario, under time pressure.",
   "patientAr": "في محطة امتحان أخيرة يواجه مرشح صدراً صامتاً ثم حدقتين غير متساويتين في السيناريو التالي تحت ضغط وقت.",
   "vitals": [
    {
     "label": "Respiratory rate",
     "labelAr": "معدل التنفس",
     "value": "32/min"
    },
    {
     "label": "Oxygen saturation",
     "labelAr": "تشبع الأكسجين",
     "value": "89% on room air"
    },
    {
     "label": "Heart rate",
     "labelAr": "نبض القلب",
     "value": "116/min"
    },
    {
     "label": "Speech",
     "labelAr": "الكلام",
     "value": "Short phrases only"
    }
   ],
   "reasoningEn": "Know algorithms cold and let red flags reorder priorities: silent chest, stridor, unequal pupils and rigid abdomen demand escalation. Safety checks under pressure — identity, allergies, reassessment — never drop.",
   "reasoningAr": "اعرف الخوارزميات عن ظهر قلب ودع علامات الخطر تعيد ترتيب الأولويات: صدر صامت وصرير وحدقتان غير متساويتين وبطن متصلب تتطلب تصعيداً. فحوص السلامة تحت الضغط — هوية وحساسية وإعادة تقييم — لا تسقط أبداً.",
   "steps": [
    {
     "en": "State the red flag and your first action aloud",
     "ar": "اذكر علامة الخطر وإجراءك الأول بصوت عالٍ"
    },
    {
     "en": "Follow the algorithm while reassessing the patient",
     "ar": "اتبع الخوارزمية مع إعادة تقييم المريض"
    },
    {
     "en": "Escalate early and name what you need",
     "ar": "صعّد مبكراً وسمِّ ما تحتاجه"
    },
    {
     "en": "Recheck identity, allergies and response before finishing",
     "ar": "أعد فحص الهوية والحساسية والاستجابة قبل الإنهاء"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: silent chest or stridor present",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: وجود صدر صامت أو صرير"
    },
    {
     "en": "Treating the monitor or a single number instead of reassessing the patient",
     "ar": "علاج الشاشة أو رقم واحد بدل إعادة تقييم المريض"
    },
    {
     "en": "Not rechecking after an intervention, or not telling the team what changed",
     "ar": "عدم إعادة الفحص بعد التدخل أو عدم إبلاغ الفريق بما تغيّر"
    }
   ],
   "escalate": [
    {
     "en": "Silent chest or stridor present",
     "ar": "وجود صدر صامت أو صرير"
    },
    {
     "en": "Unequal pupils or falling consciousness",
     "ar": "حدقتان غير متساويتين أو انخفاض وعي"
    },
    {
     "en": "Hypotension persisting after fluids in sepsis",
     "ar": "استمرار انخفاض الضغط بعد سوائل بالإنتان"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "State the red flag and your first action aloud.",
     "aAr": "اذكر علامة الخطر وإجراءك الأول بصوت عالٍ."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Silent chest or stridor present.",
     "aAr": "وجود صدر صامت أو صرير."
    }
   ]
  }
 }
};
