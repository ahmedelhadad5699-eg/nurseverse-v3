// Phase 13 content completion — level 13 enrichment overlay.
// Case studies apply each lesson's own key points; English first, Arabic underneath.
// Study material awaiting human clinical review; no question or answer is touched.
import type { EnrichmentMap } from './types';

export const LEVEL_13_ENRICHMENT: EnrichmentMap = {
 "NV-L13-001": {
  "caseStudy": {
   "patient": "A 58-year-old with diabetes who works night shifts, rents one damp room and often skips meals near payday, attending clinic with poor glucose control.",
   "patientAr": "مريض عمره 58 سنة مصاب بالسكري، يعمل نوبات ليلية ويسكن غرفة رطبة ويتخطى وجبات قرب نهاية الشهر، وجاء العيادة وضبط السكر لديه ضعيف.",
   "vitals": [
    {
     "label": "Setting",
     "labelAr": "المكان",
     "value": "Crowded housing, damp walls"
    },
    {
     "label": "Support",
     "labelAr": "الدعم",
     "value": "Lives alone, family far away"
    },
    {
     "label": "Access",
     "labelAr": "الوصول للخدمة",
     "value": "No regular transport to clinic"
    }
   ],
   "reasoningEn": "Same diagnosis, different outcome: income, housing, food and shift work shape his control as much as his prescription. The nurse maps material, psychosocial and behavioural pathways before judging adherence.",
   "reasoningAr": "التشخيص نفسه ونتيجة مختلفة: الدخل والسكن والغذاء والعمل الليلي تؤثر في ضبطه بقدر الدواء. ترسم الممرضة المسارات المادية والنفسية والسلوكية قبل الحكم على الالتزام.",
   "steps": [
    {
     "en": "Ask about income timing, food access, housing and shift pattern",
     "ar": "اسأل عن توقيت الدخل والوصول للغذاء والسكن ونمط النوبات"
    },
    {
     "en": "Link each barrier to a concrete support or referral",
     "ar": "اربط كل عائق بدعم أو إحالة محددة"
    },
    {
     "en": "Agree a meal and medicine routine that fits night work",
     "ar": "اتفق على روتين أكل ودواء يناسب العمل الليلي"
    },
    {
     "en": "Record determinants in the plan so the team sees them",
     "ar": "سجّل المحددات في الخطة ليراها الفريق"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: unable to afford medicines or food",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: عدم القدرة على شراء الدواء أو الغذاء"
    },
    {
     "en": "Giving standard advice without asking what makes it hard to follow",
     "ar": "تقديم نصيحة جاهزة دون سؤال المريض عمّا يصعّب اتباعها"
    },
    {
     "en": "Ending the contact without an agreed follow-up, referral route or safety-net",
     "ar": "إنهاء التواصل دون اتفاق على متابعة أو طريق إحالة أو شبكة أمان"
    }
   ],
   "escalate": [
    {
     "en": "Unable to afford medicines or food",
     "ar": "عدم القدرة على شراء الدواء أو الغذاء"
    },
    {
     "en": "Unsafe or unheated housing",
     "ar": "سكن غير آمن أو بلا تدفئة"
    },
    {
     "en": "New foot wound or visual change",
     "ar": "جرح جديد بالقدم أو تغيّر في النظر"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Ask about income timing, food access, housing and shift pattern.",
     "aAr": "اسأل عن توقيت الدخل والوصول للغذاء والسكن ونمط النوبات."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Unable to afford medicines or food.",
     "aAr": "عدم القدرة على شراء الدواء أو الغذاء."
    }
   ]
  }
 },
 "NV-L13-002": {
  "caseStudy": {
   "patient": "A district nurse reviewing a year of clinic data: new diabetes diagnoses are falling, yet the total number of patients needing follow-up keeps rising.",
   "patientAr": "ممرضة منطقة تراجع بيانات سنة: تشخيصات السكري الجديدة تنخفض، لكن العدد الكلي للمرضى المحتاجين للمتابعة يزداد.",
   "vitals": [
    {
     "label": "Setting",
     "labelAr": "المكان",
     "value": "School / workplace visit"
    },
    {
     "label": "Support",
     "labelAr": "الدعم",
     "value": "Family involved and willing"
    },
    {
     "label": "Access",
     "labelAr": "الوصول للخدمة",
     "value": "Clinic reachable on foot"
    }
   ],
   "reasoningEn": "Falling incidence shows prevention is working; rising prevalence, helped by longer survival, shows planning must grow. Confusing the two leads to cutting the very services that produced the improvement.",
   "reasoningAr": "انخفاض الحدوث يعني أن الوقاية تنجح؛ وارتفاع الانتشار مع طول البقاء يعني أن التخطيط يجب أن يتسع. الخلط بينهما يؤدي لقطع الخدمات التي صنعت التحسن.",
   "steps": [
    {
     "en": "Separate new cases from all existing cases in the report",
     "ar": "افصل الحالات الجديدة عن كل الحالات الموجودة في التقرير"
    },
    {
     "en": "State the population and period for every rate",
     "ar": "اذكر السكان والفترة لكل معدل"
    },
    {
     "en": "Use incidence to judge prevention, prevalence to plan staffing",
     "ar": "استخدم الحدوث للحكم على الوقاية والانتشار لتخطيط العمالة"
    },
    {
     "en": "Explain both trends to managers in one page",
     "ar": "اشرح الاتجاهين للإدارة في صفحة واحدة"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: rates quoted without a denominator or period",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: معدلات بلا مقام أو فترة"
    },
    {
     "en": "Giving standard advice without asking what makes it hard to follow",
     "ar": "تقديم نصيحة جاهزة دون سؤال المريض عمّا يصعّب اتباعها"
    },
    {
     "en": "Ending the contact without an agreed follow-up, referral route or safety-net",
     "ar": "إنهاء التواصل دون اتفاق على متابعة أو طريق إحالة أو شبكة أمان"
    }
   ],
   "escalate": [
    {
     "en": "Rates quoted without a denominator or period",
     "ar": "معدلات بلا مقام أو فترة"
    },
    {
     "en": "A sudden rise in new cases in one neighbourhood",
     "ar": "ارتفاع مفاجئ في الحالات الجديدة بحي واحد"
    },
    {
     "en": "Waiting lists growing faster than prevalence",
     "ar": "قوائم انتظار تنمو أسرع من الانتشار"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Separate new cases from all existing cases in the report.",
     "aAr": "افصل الحالات الجديدة عن كل الحالات الموجودة في التقرير."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Rates quoted without a denominator or period.",
     "aAr": "معدلات بلا مقام أو فترة."
    }
   ]
  }
 },
 "NV-L13-003": {
  "caseStudy": {
   "patient": "Several children from one nursery arrive over two days with vomiting and diarrhoea, and two staff members report the same symptoms.",
   "patientAr": "عدة أطفال من حضانة واحدة يصلون خلال يومين بقيء وإسهال، واثنان من العاملين لديهما الأعراض نفسها.",
   "vitals": [
    {
     "label": "Temperature",
     "labelAr": "الحرارة",
     "value": "37.8 °C"
    },
    {
     "label": "Respiratory rate",
     "labelAr": "معدل التنفس",
     "value": "24/min"
    },
    {
     "label": "Oxygen saturation",
     "labelAr": "تشبع الأكسجين",
     "value": "97% on room air"
    }
   ],
   "reasoningEn": "More cases than expected in one place and time is an outbreak until proven otherwise. A clear case definition and description by time, place and person come before guessing the source.",
   "reasoningAr": "حالات أكثر من المتوقع في مكان وزمان واحد تعني تفشياً حتى يثبت العكس. تعريف الحالة والوصف بالزمان والمكان والشخص يسبق تخمين المصدر.",
   "steps": [
    {
     "en": "Report immediately to public health and confirm diagnoses",
     "ar": "بلّغ الصحة العامة فوراً وأكّد التشخيصات"
    },
    {
     "en": "Write a case definition and find cases actively",
     "ar": "اكتب تعريفاً للحالة وابحث عن الحالات بنشاط"
    },
    {
     "en": "Describe cases by time, place and person; plot the curve",
     "ar": "صِف الحالات بالزمان والمكان والشخص وارسم المنحنى"
    },
    {
     "en": "Start hygiene and exclusion control while investigating",
     "ar": "ابدأ ضبط النظافة والاستبعاد أثناء التحقيق"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: a dehydrated or drowsy child",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: طفل مصاب بالجفاف أو النعاس"
    },
    {
     "en": "Giving standard advice without asking what makes it hard to follow",
     "ar": "تقديم نصيحة جاهزة دون سؤال المريض عمّا يصعّب اتباعها"
    },
    {
     "en": "Ending the contact without an agreed follow-up, referral route or safety-net",
     "ar": "إنهاء التواصل دون اتفاق على متابعة أو طريق إحالة أو شبكة أمان"
    }
   ],
   "escalate": [
    {
     "en": "A dehydrated or drowsy child",
     "ar": "طفل مصاب بالجفاف أو النعاس"
    },
    {
     "en": "Cases spreading to another setting",
     "ar": "انتشار الحالات لمكان آخر"
    },
    {
     "en": "Bloody diarrhoea or a suspected food source still serving",
     "ar": "إسهال دموي أو مصدر غذائي مشتبه ما زال يعمل"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Report immediately to public health and confirm diagnoses.",
     "aAr": "بلّغ الصحة العامة فوراً وأكّد التشخيصات."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "A dehydrated or drowsy child.",
     "aAr": "طفل مصاب بالجفاف أو النعاس."
    }
   ]
  }
 },
 "NV-L13-004": {
  "caseStudy": {
   "patient": "A clinic nurse notices three patients in one week with fever and rash from the same street, before any laboratory confirmation arrives.",
   "patientAr": "ممرضة عيادة تلاحظ ثلاثة مرضى في أسبوع بحمى وطفح من الشارع نفسه، قبل وصول أي تأكيد مخبري.",
   "vitals": [
    {
     "label": "Blood pressure",
     "labelAr": "ضغط الدم",
     "value": "128/82 mmHg"
    },
    {
     "label": "Heart rate",
     "labelAr": "نبض القلب",
     "value": "78/min"
    },
    {
     "label": "Oxygen saturation",
     "labelAr": "تشبع الأكسجين",
     "value": "98% on room air"
    }
   ],
   "reasoningEn": "Syndromic signals arrive before diagnoses; passive reports alone would miss this cluster. Thinking in agent, host and environment shows where to interrupt transmission.",
   "reasoningAr": "الإشارات المتلازمية تصل قبل التشخيص؛ والتقارير السلبية وحدها ستفوت هذا التجمع. التفكير في العامل والمضيف والبيئة يوضح أين نقطع الانتقال.",
   "steps": [
    {
     "en": "Report the cluster the same day, do not wait for lab results",
     "ar": "بلّغ عن التجمع في اليوم نفسه ولا تنتظر المختبر"
    },
    {
     "en": "List cases with age, immunity and chronic disease (host)",
     "ar": "سجّل الحالات مع العمر والمناعة والأمراض المزمنة (المضيف)"
    },
    {
     "en": "Ask about shared water, food, vectors and crowding (environment)",
     "ar": "اسأل عن الماء والغذاء والنواقل والازدحام المشترك (البيئة)"
    },
    {
     "en": "Follow up actively until surveillance closes the signal",
     "ar": "تابع بنشاط حتى تغلق المراقبة الإشارة"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: a pregnant or immunocompromised contact",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: مخالط حامل أو ضعيف المناعة"
    },
    {
     "en": "Giving standard advice without asking what makes it hard to follow",
     "ar": "تقديم نصيحة جاهزة دون سؤال المريض عمّا يصعّب اتباعها"
    },
    {
     "en": "Ending the contact without an agreed follow-up, referral route or safety-net",
     "ar": "إنهاء التواصل دون اتفاق على متابعة أو طريق إحالة أو شبكة أمان"
    }
   ],
   "escalate": [
    {
     "en": "A pregnant or immunocompromised contact",
     "ar": "مخالط حامل أو ضعيف المناعة"
    },
    {
     "en": "Rapidly increasing case count",
     "ar": "عدد حالات يزداد بسرعة"
    },
    {
     "en": "Severe symptoms in any case",
     "ar": "أعراض شديدة في أي حالة"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Report the cluster the same day, do not wait for lab results.",
     "aAr": "بلّغ عن التجمع في اليوم نفسه ولا تنتظر المختبر."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "A pregnant or immunocompromised contact.",
     "aAr": "مخالط حامل أو ضعيف المناعة."
    }
   ]
  }
 },
 "NV-L13-005": {
  "caseStudy": {
   "patient": "A healthy 45-year-old receives a positive screening result and arrives frightened, convinced she already has the disease.",
   "patientAr": "سيدة سليمة عمرها 45 سنة تتلقى نتيجة فحص إيجابية وتصل خائفة مقتنعة أنها مصابة بالمرض فعلاً.",
   "vitals": [
    {
     "label": "Blood pressure",
     "labelAr": "ضغط الدم",
     "value": "128/82 mmHg"
    },
    {
     "label": "Heart rate",
     "labelAr": "نبض القلب",
     "value": "78/min"
    },
    {
     "label": "Oxygen saturation",
     "labelAr": "تشبع الأكسجين",
     "value": "98% on room air"
    }
   ],
   "reasoningEn": "Screening sorts apparently healthy people for further testing; it is not diagnosis. Predictive value depends on prevalence, so a positive result needs calm explanation and a real diagnostic pathway.",
   "reasoningAr": "الفحص يفرز الأصحاء ظاهرياً لمزيد من الاختبار؛ وليس تشخيصاً. القيمة التنبؤية تعتمد على الانتشار، لذا تحتاج النتيجة الإيجابية شرحاً هادئاً ومساراً تشخيصياً حقيقياً.",
   "steps": [
    {
     "en": "Explain screening versus diagnosis in plain language",
     "ar": "اشرح الفرق بين الفحص والتشخيص بلغة بسيطة"
    },
    {
     "en": "Book the confirmatory test and give a date before she leaves",
     "ar": "احجز الاختبار التأكيدي وأعطها موعداً قبل المغادرة"
    },
    {
     "en": "Ask about symptoms that would change urgency",
     "ar": "اسأل عن أعراض تغيّر درجة الاستعجال"
    },
    {
     "en": "Document consent, result given and follow-up arranged",
     "ar": "وثّق الموافقة وتسليم النتيجة وترتيب المتابعة"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: red-flag symptoms present now",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: أعراض إنذار موجودة الآن"
    },
    {
     "en": "Giving standard advice without asking what makes it hard to follow",
     "ar": "تقديم نصيحة جاهزة دون سؤال المريض عمّا يصعّب اتباعها"
    },
    {
     "en": "Ending the contact without an agreed follow-up, referral route or safety-net",
     "ar": "إنهاء التواصل دون اتفاق على متابعة أو طريق إحالة أو شبكة أمان"
    }
   ],
   "escalate": [
    {
     "en": "Red-flag symptoms present now",
     "ar": "أعراض إنذار موجودة الآن"
    },
    {
     "en": "No diagnostic pathway available",
     "ar": "عدم توفر مسار تشخيصي"
    },
    {
     "en": "Severe distress or misunderstanding of the result",
     "ar": "ضيق شديد أو سوء فهم للنتيجة"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Explain screening versus diagnosis in plain language.",
     "aAr": "اشرح الفرق بين الفحص والتشخيص بلغة بسيطة."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Red-flag symptoms present now.",
     "aAr": "أعراض إنذار موجودة الآن."
    }
   ]
  }
 },
 "NV-L13-006": {
  "caseStudy": {
   "patient": "A man with hypertension who smokes says he knows the risks but works outdoors with smokers and has failed to quit twice.",
   "patientAr": "رجل مصاب بارتفاع الضغط ويدخن يقول إنه يعرف المخاطر لكنه يعمل بالخارج مع مدخنين وفشل في الإقلاع مرتين.",
   "vitals": [
    {
     "label": "Blood pressure",
     "labelAr": "ضغط الدم",
     "value": "142/88 mmHg"
    },
    {
     "label": "Heart rate",
     "labelAr": "نبض القلب",
     "value": "84/min"
    },
    {
     "label": "Respiratory rate",
     "labelAr": "معدل التنفس",
     "value": "16/min"
    }
   ],
   "reasoningEn": "The Health Belief Model separates susceptibility and severity from benefits and barriers; his barriers and low self-efficacy, not ignorance, are the problem. Cues to action and small wins rebuild confidence.",
   "reasoningAr": "نموذج المعتقد الصحي يفصل القابلية والشدة عن الفوائد والعوائق؛ مشكلته العوائق وضعف الثقة بالنفس لا الجهل. منبهات الفعل والانتصارات الصغيرة تعيد بناء الثقة.",
   "steps": [
    {
     "en": "Ask what he believes about his own risk and the benefits of quitting",
     "ar": "اسأل عمّا يعتقده عن خطره الشخصي وفوائد الإقلاع"
    },
    {
     "en": "Name his barriers and plan around the work break routine",
     "ar": "حدّد عوائقه وخطط حول روتين استراحة العمل"
    },
    {
     "en": "Agree one small step and a cue to action",
     "ar": "اتفق على خطوة صغيرة واحدة ومنبّه للفعل"
    },
    {
     "en": "Offer referral to cessation support and review date",
     "ar": "اعرض الإحالة لدعم الإقلاع وموعد مراجعة"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: chest pain or breathlessness",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: ألم صدر أو ضيق نفس"
    },
    {
     "en": "Giving standard advice without asking what makes it hard to follow",
     "ar": "تقديم نصيحة جاهزة دون سؤال المريض عمّا يصعّب اتباعها"
    },
    {
     "en": "Ending the contact without an agreed follow-up, referral route or safety-net",
     "ar": "إنهاء التواصل دون اتفاق على متابعة أو طريق إحالة أو شبكة أمان"
    }
   ],
   "escalate": [
    {
     "en": "Chest pain or breathlessness",
     "ar": "ألم صدر أو ضيق نفس"
    },
    {
     "en": "Very high readings with symptoms",
     "ar": "قراءات مرتفعة جداً مع أعراض"
    },
    {
     "en": "Signs of depression undermining change",
     "ar": "علامات اكتئاب تقوّض التغيير"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Ask what he believes about his own risk and the benefits of quitting.",
     "aAr": "اسأل عمّا يعتقده عن خطره الشخصي وفوائد الإقلاع."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Chest pain or breathlessness.",
     "aAr": "ألم صدر أو ضيق نفس."
    }
   ]
  }
 },
 "NV-L13-007": {
  "caseStudy": {
   "patient": "A community nurse wants to reduce childhood asthma admissions in a neighbourhood with damp housing and heavy traffic.",
   "patientAr": "ممرضة مجتمع تريد تقليل دخول الأطفال بالربو في حي سكنه رطب ومروره كثيف.",
   "vitals": [
    {
     "label": "Setting",
     "labelAr": "المكان",
     "value": "Crowded housing, damp walls"
    },
    {
     "label": "Support",
     "labelAr": "الدعم",
     "value": "Lives alone, family far away"
    },
    {
     "label": "Access",
     "labelAr": "الوصول للخدمة",
     "value": "No regular transport to clinic"
    }
   ],
   "reasoningEn": "Advice alone cannot fix damp homes or traffic air. The Ottawa Charter's five areas — policy, environments, community action, personal skills, reoriented services — reinforce each other.",
   "reasoningAr": "النصيحة وحدها لا تصلح السكن الرطب أو هواء المرور. مجالات ميثاق أوتاوا الخمسة — السياسة والبيئات وعمل المجتمع والمهارات الشخصية وإعادة توجيه الخدمات — يعزز بعضها بعضاً.",
   "steps": [
    {
     "en": "Map actions across all five charter areas, not education only",
     "ar": "وزّع الإجراءات على مجالات الميثاق الخمسة لا التثقيف فقط"
    },
    {
     "en": "Work with housing and schools as partners",
     "ar": "اعمل مع الإسكان والمدارس كشركاء"
    },
    {
     "en": "Build parents' inhaler and action-plan skills",
     "ar": "ابنِ مهارات الأهل في البخاخ وخطة العمل"
    },
    {
     "en": "Reorient clinic hours so working parents can attend",
     "ar": "أعد توجيه مواعيد العيادة لتناسب الأهل العاملين"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: a child with frequent severe attacks",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: طفل بنوبات شديدة متكررة"
    },
    {
     "en": "Giving standard advice without asking what makes it hard to follow",
     "ar": "تقديم نصيحة جاهزة دون سؤال المريض عمّا يصعّب اتباعها"
    },
    {
     "en": "Ending the contact without an agreed follow-up, referral route or safety-net",
     "ar": "إنهاء التواصل دون اتفاق على متابعة أو طريق إحالة أو شبكة أمان"
    }
   ],
   "escalate": [
    {
     "en": "A child with frequent severe attacks",
     "ar": "طفل بنوبات شديدة متكررة"
    },
    {
     "en": "Housing conditions endangering health now",
     "ar": "ظروف سكن تهدد الصحة الآن"
    },
    {
     "en": "No access to reliever inhalers",
     "ar": "عدم الوصول لبخاخات الإسعاف"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Map actions across all five charter areas, not education only.",
     "aAr": "وزّع الإجراءات على مجالات الميثاق الخمسة لا التثقيف فقط."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "A child with frequent severe attacks.",
     "aAr": "طفل بنوبات شديدة متكررة."
    }
   ]
  }
 },
 "NV-L13-008": {
  "caseStudy": {
   "patient": "A new community nurse walks an unfamiliar estate before planning a health post, noting closed shops, a busy playground and no pharmacy.",
   "patientAr": "ممرضة مجتمع جديدة تتجول في حي غير مألوف قبل تخطيط نقطة صحية، وتلاحظ محال مغلقة وملعباً مزدحماً ولا صيدلية.",
   "vitals": [
    {
     "label": "Setting",
     "labelAr": "المكان",
     "value": "Crowded housing, damp walls"
    },
    {
     "label": "Support",
     "labelAr": "الدعم",
     "value": "Lives alone, family far away"
    },
    {
     "label": "Access",
     "labelAr": "الوصول للخدمة",
     "value": "No regular transport to clinic"
    }
   ],
   "reasoningEn": "A windshield survey is systematic observation that points to the data still needed. Boundaries, housing, who is present and which services exist turn impressions into questions.",
   "reasoningAr": "المسح الميداني ملاحظة منهجية تشير إلى البيانات المطلوبة بعد. الحدود والسكن ومن الحاضر وأي خدمات موجودة تحوّل الانطباعات إلى أسئلة.",
   "steps": [
    {
     "en": "Use a fixed checklist and cover the whole boundary",
     "ar": "استخدم قائمة ثابتة وغطِّ الحدود كاملة"
    },
    {
     "en": "Note housing condition, crowding, hazards and gathering places",
     "ar": "سجّل حالة السكن والازدحام والمخاطر وأماكن التجمع"
    },
    {
     "en": "Record who is present and which services are missing",
     "ar": "سجّل من الحاضر وأي خدمات مفقودة"
    },
    {
     "en": "Turn observations into data questions for the assessment",
     "ar": "حوّل الملاحظات إلى أسئلة بيانات للتقييم"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: an immediate hazard such as exposed wiring or sewage",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: خطر فوري كأسلاك مكشوفة أو صرف مكشوف"
    },
    {
     "en": "Giving standard advice without asking what makes it hard to follow",
     "ar": "تقديم نصيحة جاهزة دون سؤال المريض عمّا يصعّب اتباعها"
    },
    {
     "en": "Ending the contact without an agreed follow-up, referral route or safety-net",
     "ar": "إنهاء التواصل دون اتفاق على متابعة أو طريق إحالة أو شبكة أمان"
    }
   ],
   "escalate": [
    {
     "en": "An immediate hazard such as exposed wiring or sewage",
     "ar": "خطر فوري كأسلاك مكشوفة أو صرف مكشوف"
    },
    {
     "en": "Feeling unsafe during the survey",
     "ar": "الشعور بعدم الأمان أثناء المسح"
    },
    {
     "en": "A child or elder apparently without care",
     "ar": "طفل أو مسنّ يبدو بلا رعاية"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Use a fixed checklist and cover the whole boundary.",
     "aAr": "استخدم قائمة ثابتة وغطِّ الحدود كاملة."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "An immediate hazard such as exposed wiring or sewage.",
     "aAr": "خطر فوري كأسلاك مكشوفة أو صرف مكشوف."
    }
   ]
  }
 },
 "NV-L13-009": {
  "caseStudy": {
   "patient": "A team must choose between funding a falls programme, a diabetes group or youth mental-health outreach with one small budget.",
   "patientAr": "فريق يجب أن يختار بين تمويل برنامج سقوط أو مجموعة سكري أو توعية صحة نفسية للشباب بميزانية صغيرة واحدة.",
   "vitals": [
    {
     "label": "Setting",
     "labelAr": "المكان",
     "value": "School / workplace visit"
    },
    {
     "label": "Support",
     "labelAr": "الدعم",
     "value": "Family involved and willing"
    },
    {
     "label": "Access",
     "labelAr": "الوصول للخدمة",
     "value": "Clinic reachable on foot"
    }
   ],
   "reasoningEn": "A community diagnosis states population, problem, evidence and contributing factors. Priorities are ranked by agreed criteria — magnitude, severity, trend, preventability, feasibility and community concern — before scoring begins.",
   "reasoningAr": "تشخيص المجتمع يذكر السكان والمشكلة والدليل والعوامل المساهمة. تُرتّب الأولويات بمعايير متفق عليها — الحجم والشدة والاتجاه وقابلية الوقاية والجدوى واهتمام المجتمع — قبل بدء التقييم.",
   "steps": [
    {
     "en": "Write each option as population, problem, evidence, factors",
     "ar": "اكتب كل خيار كسكان ومشكلة ودليل وعوامل"
    },
    {
     "en": "Agree ranking criteria before scoring any option",
     "ar": "اتفق على معايير الترتيب قبل تقييم أي خيار"
    },
    {
     "en": "Score transparently with community representatives present",
     "ar": "قيّم بشفافية وبحضور ممثلي المجتمع"
    },
    {
     "en": "Record the decision, owner and review date",
     "ar": "سجّل القرار والمسؤول وموعد المراجعة"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: data too weak to rank honestly",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: بيانات أضعف من أن تُرتّب بصدق"
    },
    {
     "en": "Giving standard advice without asking what makes it hard to follow",
     "ar": "تقديم نصيحة جاهزة دون سؤال المريض عمّا يصعّب اتباعها"
    },
    {
     "en": "Ending the contact without an agreed follow-up, referral route or safety-net",
     "ar": "إنهاء التواصل دون اتفاق على متابعة أو طريق إحالة أو شبكة أمان"
    }
   ],
   "escalate": [
    {
     "en": "Data too weak to rank honestly",
     "ar": "بيانات أضعف من أن تُرتّب بصدق"
    },
    {
     "en": "A group at immediate risk excluded",
     "ar": "استبعاد مجموعة في خطر فوري"
    },
    {
     "en": "Political pressure to skip the criteria",
     "ar": "ضغط سياسي لتخطي المعايير"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Write each option as population, problem, evidence, factors.",
     "aAr": "اكتب كل خيار كسكان ومشكلة ودليل وعوامل."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Data too weak to rank honestly.",
     "aAr": "بيانات أضعف من أن تُرتّب بصدق."
    }
   ]
  }
 },
 "NV-L13-010": {
  "caseStudy": {
   "patient": "A mother with depression, a grandmother with diabetes and a father working abroad; their child has repeated school absence.",
   "patientAr": "أم مصابة بالاكتئاب وجدة مصابة بالسكري وأب يعمل بالخارج؛ وطفلهما يتغيب عن المدرسة مراراً.",
   "vitals": [
    {
     "label": "Setting",
     "labelAr": "المكان",
     "value": "School / workplace visit"
    },
    {
     "label": "Support",
     "labelAr": "الدعم",
     "value": "Family involved and willing"
    },
    {
     "label": "Access",
     "labelAr": "الوصول للخدمة",
     "value": "Clinic reachable on foot"
    }
   ],
   "reasoningEn": "A three-generation genogram shows patterns of chronic disease and mental health; an ecomap shows which external links support or drain the family. Drawn with the family, both reveal strengths, not only risk.",
   "reasoningAr": "مخطط العائلة لثلاثة أجيال يُظهر أنماط المرض المزمن والصحة النفسية؛ وخريطة البيئة تُظهر أي روابط خارجية تدعم الأسرة أو تستنزفها. وبرسمهما مع الأسرة يظهران نقاط القوة لا الخطر فقط.",
   "steps": [
    {
     "en": "Draw three generations with disease, mental health and deaths",
     "ar": "ارسم ثلاثة أجيال مع المرض والصحة النفسية والوفيات"
    },
    {
     "en": "Add partnerships, separations and who lives at home",
     "ar": "أضف الشراكات والانفصالات ومن يسكن بالبيت"
    },
    {
     "en": "Map school, clinic, work and faith links as strong, weak or stressful",
     "ar": "ارسم روابط المدرسة والعيادة والعمل والعبادة قوية أو ضعيفة أو مجهدة"
    },
    {
     "en": "Ask the family what the drawing shows them",
     "ar": "اسأل الأسرة عمّا يُظهره الرسم لها"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: disclosure of harm or neglect",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: إفصاح عن أذى أو إهمال"
    },
    {
     "en": "Giving standard advice without asking what makes it hard to follow",
     "ar": "تقديم نصيحة جاهزة دون سؤال المريض عمّا يصعّب اتباعها"
    },
    {
     "en": "Ending the contact without an agreed follow-up, referral route or safety-net",
     "ar": "إنهاء التواصل دون اتفاق على متابعة أو طريق إحالة أو شبكة أمان"
    }
   ],
   "escalate": [
    {
     "en": "Disclosure of harm or neglect",
     "ar": "إفصاح عن أذى أو إهمال"
    },
    {
     "en": "Suicidal thoughts in any member",
     "ar": "أفكار انتحارية عند أي فرد"
    },
    {
     "en": "No support link at all on the ecomap",
     "ar": "غياب أي رابط دعم في خريطة البيئة"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Draw three generations with disease, mental health and deaths.",
     "aAr": "ارسم ثلاثة أجيال مع المرض والصحة النفسية والوفيات."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Disclosure of harm or neglect.",
     "aAr": "إفصاح عن أذى أو إهمال."
    }
   ]
  }
 },
 "NV-L13-011": {
  "caseStudy": {
   "patient": "A nurse visits an older man after discharge; the flat is cold, medicines are scattered and a large dog blocks the doorway.",
   "patientAr": "ممرضة تزور رجلاً مسناً بعد الخروج من المستشفى؛ الشقة باردة والأدوية مبعثرة وكلب كبير يسد المدخل.",
   "vitals": [
    {
     "label": "Blood pressure",
     "labelAr": "ضغط الدم",
     "value": "150/84 mmHg"
    },
    {
     "label": "Heart rate",
     "labelAr": "نبض القلب",
     "value": "72/min"
    },
    {
     "label": "Temperature",
     "labelAr": "الحرارة",
     "value": "36.6 °C"
    }
   ],
   "reasoningEn": "Home visiting reaches people clinics miss and shows the real environment, but safety comes before care: location shared, check-in agreed, and leaving is always allowed.",
   "reasoningAr": "الزيارة المنزلية تصل لمن تفوتهم العيادات وتُظهر البيئة الحقيقية، لكن السلامة قبل الرعاية: مشاركة الموقع والاتفاق على اتصال اطمئنان، والمغادرة مسموحة دائماً.",
   "steps": [
    {
     "en": "Share location and check-in time before entering",
     "ar": "شارك موقعك وموعد اتصال الاطمئنان قبل الدخول"
    },
    {
     "en": "Ask for the dog to be moved; assess heating, trips and food",
     "ar": "اطلب إبعاد الكلب؛ وقيّم التدفئة ومخاطر التعثر والغذاء"
    },
    {
     "en": "Reconcile scattered medicines against the discharge list",
     "ar": "طابق الأدوية المبعثرة مع قائمة الخروج"
    },
    {
     "en": "Agree the next visit and how to get help between visits",
     "ar": "اتفق على الزيارة التالية وكيفية طلب المساعدة بين الزيارات"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: feeling threatened or unable to leave safely",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: الشعور بالتهديد أو عدم القدرة على المغادرة بأمان"
    },
    {
     "en": "Giving standard advice without asking what makes it hard to follow",
     "ar": "تقديم نصيحة جاهزة دون سؤال المريض عمّا يصعّب اتباعها"
    },
    {
     "en": "Ending the contact without an agreed follow-up, referral route or safety-net",
     "ar": "إنهاء التواصل دون اتفاق على متابعة أو طريق إحالة أو شبكة أمان"
    }
   ],
   "escalate": [
    {
     "en": "Feeling threatened or unable to leave safely",
     "ar": "الشعور بالتهديد أو عدم القدرة على المغادرة بأمان"
    },
    {
     "en": "No heating or food in severe weather",
     "ar": "لا تدفئة أو غذاء في طقس قاسٍ"
    },
    {
     "en": "New confusion, fall or breathlessness",
     "ar": "تشوش جديد أو سقوط أو ضيق نفس"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Share location and check-in time before entering.",
     "aAr": "شارك موقعك وموعد اتصال الاطمئنان قبل الدخول."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Feeling threatened or unable to leave safely.",
     "aAr": "الشعور بالتهديد أو عدم القدرة على المغادرة بأمان."
    }
   ]
  }
 },
 "NV-L13-012": {
  "caseStudy": {
   "patient": "A school nurse finds a pupil with asthma whose inhaler is expired and whose teachers have never practised the emergency plan.",
   "patientAr": "ممرضة مدرسة تجد تلميذاً مصاباً بالربو بخاخه منتهي الصلاحية ومعلموه لم يتدربوا قط على خطة الطوارئ.",
   "vitals": [
    {
     "label": "Temperature",
     "labelAr": "الحرارة",
     "value": "37.8 °C"
    },
    {
     "label": "Respiratory rate",
     "labelAr": "معدل التنفس",
     "value": "24/min"
    },
    {
     "label": "Oxygen saturation",
     "labelAr": "تشبع الأكسجين",
     "value": "97% on room air"
    }
   ],
   "reasoningEn": "School nursing serves the whole population: individual plans, staff who have practised hands-on, expiry checks each term and policy protect more children than one-to-one care alone.",
   "reasoningAr": "تمريض المدرسة يخدم كل السكان: الخطط الفردية وتدريب العاملين عملياً وفحص الصلاحية كل فصل والسياسات تحمي أطفالاً أكثر من الرعاية الفردية وحدها.",
   "steps": [
    {
     "en": "Replace the expired inhaler and update the individual plan",
     "ar": "استبدل البخاخ المنتهي وحدّث الخطة الفردية"
    },
    {
     "en": "Run hands-on practice with the teachers who supervise him",
     "ar": "درّب عملياً المعلمين المشرفين عليه"
    },
    {
     "en": "Check expiry dates for all emergency medicines this term",
     "ar": "افحص صلاحية كل أدوية الطوارئ هذا الفصل"
    },
    {
     "en": "Agree exclusion and immunisation reminders with the school",
     "ar": "اتفق مع المدرسة على تذكيرات الاستبعاد والتطعيم"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: a severe attack not responding to reliever",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: نوبة شديدة لا تستجيب لبخاخ الإسعاف"
    },
    {
     "en": "Giving standard advice without asking what makes it hard to follow",
     "ar": "تقديم نصيحة جاهزة دون سؤال المريض عمّا يصعّب اتباعها"
    },
    {
     "en": "Ending the contact without an agreed follow-up, referral route or safety-net",
     "ar": "إنهاء التواصل دون اتفاق على متابعة أو طريق إحالة أو شبكة أمان"
    }
   ],
   "escalate": [
    {
     "en": "A severe attack not responding to reliever",
     "ar": "نوبة شديدة لا تستجيب لبخاخ الإسعاف"
    },
    {
     "en": "No trained adult present at school",
     "ar": "غياب بالغ مدرب بالمدرسة"
    },
    {
     "en": "Safeguarding concern disclosed by a pupil",
     "ar": "قلق حماية يفصح عنه تلميذ"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Replace the expired inhaler and update the individual plan.",
     "aAr": "استبدل البخاخ المنتهي وحدّث الخطة الفردية."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "A severe attack not responding to reliever.",
     "aAr": "نوبة شديدة لا تستجيب لبخاخ الإسعاف."
    }
   ]
  }
 },
 "NV-L13-013": {
  "caseStudy": {
   "patient": "Warehouse staff report back pain and two near-miss forklift incidents; management proposes only new gloves and a poster.",
   "patientAr": "عاملو مخزن يبلغون عن ألم ظهر وحادثي رافعة كادا يقعان؛ والإدارة تقترح قفازات جديدة وملصقاً فقط.",
   "vitals": [
    {
     "label": "Blood pressure",
     "labelAr": "ضغط الدم",
     "value": "142/88 mmHg"
    },
    {
     "label": "Heart rate",
     "labelAr": "نبض القلب",
     "value": "84/min"
    },
    {
     "label": "Respiratory rate",
     "labelAr": "معدل التنفس",
     "value": "16/min"
    }
   ],
   "reasoningEn": "The hierarchy of control puts elimination, substitution and engineering above administration and PPE. Gloves and posters are the weakest layer; layout, lifting aids and traffic separation work even when people are tired.",
   "reasoningAr": "تسلسل الضبط يضع الإلغاء والاستبدال والهندسة فوق الإدارة ومعدات الوقاية. القفازات والملصقات أضعف طبقة؛ التخطيط ووسائل الرفع وفصل المرور تعمل حتى عند التعب.",
   "steps": [
    {
     "en": "Assess physical, ergonomic and psychosocial hazards on site",
     "ar": "قيّم المخاطر الفيزيائية والمريحة والنفسية بالموقع"
    },
    {
     "en": "Propose engineering controls before PPE",
     "ar": "اقترح ضوابط هندسية قبل معدات الوقاية"
    },
    {
     "en": "Set health surveillance for exposed staff",
     "ar": "ضع مراقبة صحية للعاملين المعرضين"
    },
    {
     "en": "Plan graded return to work for injured staff",
     "ar": "خطط لعودة تدريجية للعمل للمصابين"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: imminent danger from vehicles or machinery",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: خطر وشيك من المركبات أو الآلات"
    },
    {
     "en": "Giving standard advice without asking what makes it hard to follow",
     "ar": "تقديم نصيحة جاهزة دون سؤال المريض عمّا يصعّب اتباعها"
    },
    {
     "en": "Ending the contact without an agreed follow-up, referral route or safety-net",
     "ar": "إنهاء التواصل دون اتفاق على متابعة أو طريق إحالة أو شبكة أمان"
    }
   ],
   "escalate": [
    {
     "en": "Imminent danger from vehicles or machinery",
     "ar": "خطر وشيك من المركبات أو الآلات"
    },
    {
     "en": "Symptoms suggesting occupational disease",
     "ar": "أعراض توحي بمرض مهني"
    },
    {
     "en": "Pressure to certify unsafe work as fit",
     "ar": "ضغط لاعتماد عمل غير آمن كصالح"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Assess physical, ergonomic and psychosocial hazards on site.",
     "aAr": "قيّم المخاطر الفيزيائية والمريحة والنفسية بالموقع."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Imminent danger from vehicles or machinery.",
     "aAr": "خطر وشيك من المركبات أو الآلات."
    }
   ]
  }
 },
 "NV-L13-014": {
  "caseStudy": {
   "patient": "A man sleeping rough attends a drop-in with a foot ulcer, no identification, untreated hypertension and deep distrust of hospitals.",
   "patientAr": "رجل ينام في الشارع يحضر مركزاً مفتوحاً بقرحة قدم وبلا هوية وضغط غير معالج وعدم ثقة عميق بالمستشفيات.",
   "vitals": [
    {
     "label": "Setting",
     "labelAr": "المكان",
     "value": "Crowded housing, damp walls"
    },
    {
     "label": "Support",
     "labelAr": "الدعم",
     "value": "Lives alone, family far away"
    },
    {
     "label": "Access",
     "labelAr": "الوصول للخدمة",
     "value": "No regular transport to clinic"
    }
   ],
   "reasoningEn": "Vulnerability is produced by conditions, not character; services designed for people with address, money and ID exclude him. Foot checks and low-threshold engagement prevent osteomyelitis and amputation.",
   "reasoningAr": "الهشاشة تصنعها الظروف لا الشخصية؛ والخدمات المصممة لمن لديهم عنوان ومال وهوية تستبعده. فحص القدم والانخراط منخفض العتبة يمنعان التهاب العظم والبتر.",
   "steps": [
    {
     "en": "Offer care without demanding identification first",
     "ar": "اعرض الرعاية دون طلب الهوية أولاً"
    },
    {
     "en": "Examine both feet, clean and dress the ulcer",
     "ar": "افحص القدمين ونظّف القرحة وضمّدها"
    },
    {
     "en": "Check blood pressure and ask about medicines access",
     "ar": "قس الضغط واسأل عن الوصول للأدوية"
    },
    {
     "en": "Link to housing and outreach with his consent",
     "ar": "اربطه بالإسكان وفريق الشارع بموافقته"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: spreading infection, fever or exposed bone",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: عدوى منتشرة أو حمى أو عظم مكشوف"
    },
    {
     "en": "Giving standard advice without asking what makes it hard to follow",
     "ar": "تقديم نصيحة جاهزة دون سؤال المريض عمّا يصعّب اتباعها"
    },
    {
     "en": "Ending the contact without an agreed follow-up, referral route or safety-net",
     "ar": "إنهاء التواصل دون اتفاق على متابعة أو طريق إحالة أو شبكة أمان"
    }
   ],
   "escalate": [
    {
     "en": "Spreading infection, fever or exposed bone",
     "ar": "عدوى منتشرة أو حمى أو عظم مكشوف"
    },
    {
     "en": "Chest pain or severe breathlessness",
     "ar": "ألم صدر أو ضيق نفس شديد"
    },
    {
     "en": "Risk of harm to self or others",
     "ar": "خطر أذى للنفس أو الآخرين"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Offer care without demanding identification first.",
     "aAr": "اعرض الرعاية دون طلب الهوية أولاً."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Spreading infection, fever or exposed bone.",
     "aAr": "عدوى منتشرة أو حمى أو عظم مكشوف."
    }
   ]
  }
 },
 "NV-L13-015": {
  "caseStudy": {
   "patient": "A newly arrived refugee mother brings a coughing child; she has no records, speaks little of the local language and fears authorities.",
   "patientAr": "أم لاجئة وصلت حديثاً تحضر طفلاً يسعل؛ بلا سجلات وتتحدث قليلاً من اللغة المحلية وتخاف السلطات.",
   "vitals": [
    {
     "label": "Temperature",
     "labelAr": "الحرارة",
     "value": "37.8 °C"
    },
    {
     "label": "Respiratory rate",
     "labelAr": "معدل التنفس",
     "value": "24/min"
    },
    {
     "label": "Oxygen saturation",
     "labelAr": "تشبع الأكسجين",
     "value": "97% on room air"
    }
   ],
   "reasoningEn": "Status categories carry different entitlements, and pre-departure, journey and arrival each add risk. Trauma-informed care with a professional interpreter, never the child, makes assessment possible.",
   "reasoningAr": "فئات الوضع تحمل استحقاقات مختلفة، وما قبل المغادرة والرحلة والوصول يضيف كلٌّ منها خطراً. الرعاية المراعية للصدمة مع مترجم مهني، لا الطفل أبداً، تجعل التقييم ممكناً.",
   "steps": [
    {
     "en": "Book a professional interpreter and explain confidentiality",
     "ar": "احجز مترجماً مهنياً واشرح السرية"
    },
    {
     "en": "Assess the child and ask about immunisation history",
     "ar": "قيّم الطفل واسأل عن تاريخ التطعيم"
    },
    {
     "en": "Screen per local guidance for TB and other infections",
     "ar": "افحص حسب الإرشادات المحلية للسل وعدوى أخرى"
    },
    {
     "en": "Connect the family to registration and entitlements advice",
     "ar": "اربط الأسرة بالتسجيل ونصائح الاستحقاقات"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: child with danger signs or dehydration",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: طفل بعلامات خطر أو جفاف"
    },
    {
     "en": "Giving standard advice without asking what makes it hard to follow",
     "ar": "تقديم نصيحة جاهزة دون سؤال المريض عمّا يصعّب اتباعها"
    },
    {
     "en": "Ending the contact without an agreed follow-up, referral route or safety-net",
     "ar": "إنهاء التواصل دون اتفاق على متابعة أو طريق إحالة أو شبكة أمان"
    }
   ],
   "escalate": [
    {
     "en": "Child with danger signs or dehydration",
     "ar": "طفل بعلامات خطر أو جفاف"
    },
    {
     "en": "Disclosure of violence or trafficking",
     "ar": "إفصاح عن عنف أو اتجار"
    },
    {
     "en": "No interpreter for a consent-critical decision",
     "ar": "غياب مترجم لقرار يحتاج موافقة"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Book a professional interpreter and explain confidentiality.",
     "aAr": "احجز مترجماً مهنياً واشرح السرية."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Child with danger signs or dehydration.",
     "aAr": "طفل بعلامات خطر أو جفاف."
    }
   ]
  }
 },
 "NV-L13-016": {
  "caseStudy": {
   "patient": "An 84-year-old living alone wants to keep gardening but has fallen twice, eats little and takes many medicines.",
   "patientAr": "سيدة عمرها 84 سنة تعيش وحدها وتريد الاستمرار في الزراعة لكنها سقطت مرتين وتأكل قليلاً وتأخذ أدوية كثيرة.",
   "vitals": [
    {
     "label": "Blood pressure",
     "labelAr": "ضغط الدم",
     "value": "150/84 mmHg"
    },
    {
     "label": "Heart rate",
     "labelAr": "نبض القلب",
     "value": "72/min"
    },
    {
     "label": "Temperature",
     "labelAr": "الحرارة",
     "value": "36.6 °C"
    }
   ],
   "reasoningEn": "Healthy ageing is functional ability, not absence of disease: start from what she wants to keep doing, then assess ADLs, mobility, cognition, mood, nutrition and polypharmacy.",
   "reasoningAr": "الشيخوخة الصحية قدرة وظيفية لا غياب مرض: ابدأ بما تريد الاستمرار فيه، ثم قيّم الأنشطة اليومية والحركة والإدراك والمزاج والتغذية وتعدد الأدوية.",
   "steps": [
    {
     "en": "Ask what she wants to keep doing and what stops her",
     "ar": "اسأل عمّا تريد الاستمرار فيه وما يمنعها"
    },
    {
     "en": "Assess falls, mobility, cognition, mood and continence",
     "ar": "قيّم السقوط والحركة والإدراك والمزاج والتحكم"
    },
    {
     "en": "Review medicines and home hazards together",
     "ar": "راجع الأدوية ومخاطر البيت معاً"
    },
    {
     "en": "Arrange carer support and plan ahead with her",
     "ar": "رتّب دعم مقدم رعاية وخطط للمستقبل معها"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: injury or long lie after a fall",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: إصابة أو بقاء طويل على الأرض بعد سقوط"
    },
    {
     "en": "Giving standard advice without asking what makes it hard to follow",
     "ar": "تقديم نصيحة جاهزة دون سؤال المريض عمّا يصعّب اتباعها"
    },
    {
     "en": "Ending the contact without an agreed follow-up, referral route or safety-net",
     "ar": "إنهاء التواصل دون اتفاق على متابعة أو طريق إحالة أو شبكة أمان"
    }
   ],
   "escalate": [
    {
     "en": "Injury or long lie after a fall",
     "ar": "إصابة أو بقاء طويل على الأرض بعد سقوط"
    },
    {
     "en": "Rapid weight loss or new confusion",
     "ar": "فقدان وزن سريع أو تشوش جديد"
    },
    {
     "en": "Carer breakdown or self-neglect",
     "ar": "انهيار مقدم الرعاية أو إهمال الذات"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Ask what she wants to keep doing and what stops her.",
     "aAr": "اسأل عمّا تريد الاستمرار فيه وما يمنعها."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Injury or long lie after a fall.",
     "aAr": "إصابة أو بقاء طويل على الأرض بعد سقوط."
    }
   ]
  }
 },
 "NV-L13-017": {
  "caseStudy": {
   "patient": "Flooding displaces families from one district; the clinic becomes a shelter point while chronic patients lose their medicines.",
   "patientAr": "فيضان يشرّد أسراً من حي واحد؛ وتصبح العيادة نقطة إيواء بينما يفقد مرضى مزمنون أدويتهم.",
   "vitals": [
    {
     "label": "Setting",
     "labelAr": "المكان",
     "value": "Crowded housing, damp walls"
    },
    {
     "label": "Support",
     "labelAr": "الدعم",
     "value": "Lives alone, family far away"
    },
    {
     "label": "Access",
     "labelAr": "الوصول للخدمة",
     "value": "No regular transport to clinic"
    }
   ],
   "reasoningEn": "Mitigation, preparedness, response and recovery all need nursing; recovery carries the long tail of mental health, housing and chronic disease. The same event harms unequally.",
   "reasoningAr": "التخفيف والاستعداد والاستجابة والتعافي كلها تحتاج التمريض؛ والتعافي يحمل الذيل الطويل للصحة النفسية والسكن والمرض المزمن. الحدث نفسه يؤذي بشكل غير متساوٍ.",
   "steps": [
    {
     "en": "Triage arrivals and identify medicine-dependent patients first",
     "ar": "فرز الواصلين وحدّد المعتمدين على الأدوية أولاً"
    },
    {
     "en": "Secure water, sanitation, shelter and basic supplies",
     "ar": "أمّن الماء والصرف والمأوى والإمدادات الأساسية"
    },
    {
     "en": "Register displaced families and reunite records",
     "ar": "سجّل الأسر المشردة واجمع السجلات"
    },
    {
     "en": "Plan recovery follow-up for chronic and mental health needs",
     "ar": "خطط لمتابعة التعافي لاحتياجات المزمن والصحة النفسية"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: casualties exceeding local capacity",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: إصابات تتجاوز قدرة المكان"
    },
    {
     "en": "Giving standard advice without asking what makes it hard to follow",
     "ar": "تقديم نصيحة جاهزة دون سؤال المريض عمّا يصعّب اتباعها"
    },
    {
     "en": "Ending the contact without an agreed follow-up, referral route or safety-net",
     "ar": "إنهاء التواصل دون اتفاق على متابعة أو طريق إحالة أو شبكة أمان"
    }
   ],
   "escalate": [
    {
     "en": "Casualties exceeding local capacity",
     "ar": "إصابات تتجاوز قدرة المكان"
    },
    {
     "en": "Contaminated water or disease outbreak in shelter",
     "ar": "ماء ملوث أو تفشي مرض بالمأوى"
    },
    {
     "en": "Vulnerable people unaccounted for",
     "ar": "أشخاص هشّون مفقودون"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Triage arrivals and identify medicine-dependent patients first.",
     "aAr": "فرز الواصلين وحدّد المعتمدين على الأدوية أولاً."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Casualties exceeding local capacity.",
     "aAr": "إصابات تتجاوز قدرة المكان."
    }
   ]
  }
 },
 "NV-L13-018": {
  "caseStudy": {
   "patient": "During a respiratory pandemic wave, guidance changes twice in a month and staff sickness rises while the public loses trust.",
   "patientAr": "أثناء موجة جائحة تنفسية تتغير الإرشادات مرتين في شهر وتزداد إجازات العاملين بينما يفقد الجمهور الثقة.",
   "vitals": [
    {
     "label": "Setting",
     "labelAr": "المكان",
     "value": "School / workplace visit"
    },
    {
     "label": "Support",
     "labelAr": "الدعم",
     "value": "Family involved and willing"
    },
    {
     "label": "Access",
     "labelAr": "الوصول للخدمة",
     "value": "Clinic reachable on foot"
    }
   ],
   "reasoningEn": "Pandemics are widespread, long, in waves and attack the workforce. Explaining why advice changes, and using hygiene, masks, ventilation and isolation fairly, preserves trust and compliance.",
   "reasoningAr": "الجوائح واسعة وطويلة وتأتي بموجات وتهاجم العاملين. شرح سبب تغيّر النصيحة واستخدام النظافة والكمامات والتهوية والعزل بعدالة يحفظ الثقة والامتثال.",
   "steps": [
    {
     "en": "Explain what changed in guidance and why, in plain language",
     "ar": "اشرح ما تغيّر في الإرشادات ولماذا بلغة بسيطة"
    },
    {
     "en": "Apply non-pharmaceutical measures consistently",
     "ar": "طبّق التدابير غير الدوائية بثبات"
    },
    {
     "en": "Plan surge staffing and protect the workforce",
     "ar": "خطط لعمالة الطوارئ واحمِ العاملين"
    },
    {
     "en": "Watch equity: who cannot isolate or afford to stay home",
     "ar": "راقب العدالة: من لا يستطيع العزل أو تحمّل البقاء بالبيت"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: services unable to staff safe care",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: خدمات عاجزة عن توفير رعاية آمنة"
    },
    {
     "en": "Giving standard advice without asking what makes it hard to follow",
     "ar": "تقديم نصيحة جاهزة دون سؤال المريض عمّا يصعّب اتباعها"
    },
    {
     "en": "Ending the contact without an agreed follow-up, referral route or safety-net",
     "ar": "إنهاء التواصل دون اتفاق على متابعة أو طريق إحالة أو شبكة أمان"
    }
   ],
   "escalate": [
    {
     "en": "Services unable to staff safe care",
     "ar": "خدمات عاجزة عن توفير رعاية آمنة"
    },
    {
     "en": "Oxygen or essential supplies running out",
     "ar": "نفاد الأكسجين أو إمدادات أساسية"
    },
    {
     "en": "Misinformation causing dangerous behaviour",
     "ar": "معلومات مضللة تسبب سلوكاً خطيراً"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Explain what changed in guidance and why, in plain language.",
     "aAr": "اشرح ما تغيّر في الإرشادات ولماذا بلغة بسيطة."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Services unable to staff safe care.",
     "aAr": "خدمات عاجزة عن توفير رعاية آمنة."
    }
   ]
  }
 },
 "NV-L13-019": {
  "caseStudy": {
   "patient": "A family cooks over an open fire indoors; their toddler has repeated chest infections and the well water is stored uncovered.",
   "patientAr": "أسرة تطبخ على نار مكشوفة داخل البيت؛ وطفلها الصغير بعدوى صدر متكررة وماء البئر يُخزّن مكشوفاً.",
   "vitals": [
    {
     "label": "Temperature",
     "labelAr": "الحرارة",
     "value": "37.8 °C"
    },
    {
     "label": "Respiratory rate",
     "labelAr": "معدل التنفس",
     "value": "24/min"
    },
    {
     "label": "Oxygen saturation",
     "labelAr": "تشبع الأكسجين",
     "value": "97% on room air"
    }
   ],
   "reasoningEn": "Indoor air often matters more than outdoor air, and water, sanitation and hygiene prevent diarrhoeal disease. Asking source, treatment and storage turns environment into a nursing assessment.",
   "reasoningAr": "هواء الداخل غالباً أهم من هواء الخارج، والماء والصرف والنظافة تمنع الإسهال. السؤال عن المصدر والمعالجة والتخزين يحوّل البيئة إلى تقييم تمريضي.",
   "steps": [
    {
     "en": "Assess cooking smoke, ventilation and sleeping arrangements",
     "ar": "قيّم دخان الطبخ والتهوية وترتيب النوم"
    },
    {
     "en": "Ask water source, treatment, storage and recurrent diarrhoea",
     "ar": "اسأل عن مصدر الماء ومعالجته وتخزينه والإسهال المتكرر"
    },
    {
     "en": "Agree feasible clean-cooking and covered-storage changes",
     "ar": "اتفق على تغييرات ممكنة لطبخ نظيف وتخزين مغطى"
    },
    {
     "en": "Refer to housing and water services where available",
     "ar": "أحل لخدمات الإسكان والماء حيث تتوفر"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: child with fast breathing or chest indrawing",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: طفل بتنفس سريع أو انكماش صدر"
    },
    {
     "en": "Giving standard advice without asking what makes it hard to follow",
     "ar": "تقديم نصيحة جاهزة دون سؤال المريض عمّا يصعّب اتباعها"
    },
    {
     "en": "Ending the contact without an agreed follow-up, referral route or safety-net",
     "ar": "إنهاء التواصل دون اتفاق على متابعة أو طريق إحالة أو شبكة أمان"
    }
   ],
   "escalate": [
    {
     "en": "Child with fast breathing or chest indrawing",
     "ar": "طفل بتنفس سريع أو انكماش صدر"
    },
    {
     "en": "Suspected lead or chemical exposure",
     "ar": "اشتباه تعرض للرصاص أو كيماويات"
    },
    {
     "en": "No safe water at all",
     "ar": "غياب ماء آمن تماماً"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Assess cooking smoke, ventilation and sleeping arrangements.",
     "aAr": "قيّم دخان الطبخ والتهوية وترتيب النوم."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Child with fast breathing or chest indrawing.",
     "aAr": "طفل بتنفس سريع أو انكماش صدر."
    }
   ]
  }
 },
 "NV-L13-020": {
  "caseStudy": {
   "patient": "A nurse preparing a talk compares two districts: one struggles with infections and maternal deaths, the other with diabetes and heart disease.",
   "patientAr": "ممرضة تجهّز محاضرة تقارن حيين: أحدهما يعاني العدوى ووفيات الأمهات، والآخر السكري وأمراض القلب.",
   "vitals": [
    {
     "label": "Setting",
     "labelAr": "المكان",
     "value": "School / workplace visit"
    },
    {
     "label": "Support",
     "labelAr": "الدعم",
     "value": "Family involved and willing"
    },
    {
     "label": "Access",
     "labelAr": "الوصول للخدمة",
     "value": "Clinic reachable on foot"
    }
   ],
   "reasoningEn": "Non-communicable disease dominates globally while low-income settings carry a double burden. Health, Goal 3, depends on poverty, education, water and equality — averages hide inequity.",
   "reasoningAr": "الأمراض غير المعدية تهيمن عالمياً بينما تحمل البيئات منخفضة الدخل عبئاً مزدوجاً. الصحة، الهدف 3، تعتمد على الفقر والتعليم والماء والمساواة — والمتوسطات تخفي عدم العدالة.",
   "steps": [
    {
     "en": "Present burden disaggregated, not only averages",
     "ar": "اعرض العبء مفصّلاً لا المتوسطات فقط"
    },
    {
     "en": "Link health goals to poverty, education and water goals",
     "ar": "اربط أهداف الصحة بأهداف الفقر والتعليم والماء"
    },
    {
     "en": "Choose one local action the clinic can actually do",
     "ar": "اختر إجراءً محلياً واحداً تستطيع العيادة فعله"
    },
    {
     "en": "State honestly what a nurse can and cannot change",
     "ar": "اذكر بصدق ما تستطيع الممرضة تغييره وما لا تستطيع"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: data presented in a way that stigmatises a group",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: بيانات تُعرض بشكل يوصم مجموعة"
    },
    {
     "en": "Giving standard advice without asking what makes it hard to follow",
     "ar": "تقديم نصيحة جاهزة دون سؤال المريض عمّا يصعّب اتباعها"
    },
    {
     "en": "Ending the contact without an agreed follow-up, referral route or safety-net",
     "ar": "إنهاء التواصل دون اتفاق على متابعة أو طريق إحالة أو شبكة أمان"
    }
   ],
   "escalate": [
    {
     "en": "Data presented in a way that stigmatises a group",
     "ar": "بيانات تُعرض بشكل يوصم مجموعة"
    },
    {
     "en": "Targets set with no resources behind them",
     "ar": "أهداف بلا موارد خلفها"
    },
    {
     "en": "A widening gap hidden by improving averages",
     "ar": "فجوة تتسع تخفيها متوسطات متحسنة"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Present burden disaggregated, not only averages.",
     "aAr": "اعرض العبء مفصّلاً لا المتوسطات فقط."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Data presented in a way that stigmatises a group.",
     "aAr": "بيانات تُعرض بشكل يوصم مجموعة."
    }
   ]
  }
 },
 "NV-L13-021": {
  "caseStudy": {
   "patient": "A nurse must teach inhaler technique to parents with low literacy whose children keep returning with wheeze.",
   "patientAr": "ممرضة يجب أن تعلّم تقنية البخاخ لأهل تعليمهم محدود وأطفالهم يعودون بالصفير مراراً.",
   "vitals": [
    {
     "label": "Temperature",
     "labelAr": "الحرارة",
     "value": "37.8 °C"
    },
    {
     "label": "Respiratory rate",
     "labelAr": "معدل التنفس",
     "value": "24/min"
    },
    {
     "label": "Oxygen saturation",
     "labelAr": "تشبع الأكسجين",
     "value": "97% on room air"
    }
   ],
   "reasoningEn": "Start from the learner: existing knowledge, beliefs, cost and access. Two or three behavioural objectives, demonstration and teach-back beat a long lecture with dense leaflets.",
   "reasoningAr": "ابدأ من المتعلم: المعرفة الموجودة والمعتقدات والتكلفة والوصول. هدفان أو ثلاثة سلوكية والعرض العملي وإعادة الشرح تتفوق على محاضرة طويلة ونشرات كثيفة.",
   "steps": [
    {
     "en": "Assess what parents already do and believe",
     "ar": "قيّم ما يفعله الأهل ويعتقدونه أصلاً"
    },
    {
     "en": "Set two or three specific behavioural objectives",
     "ar": "ضع هدفين أو ثلاثة سلوكية محددة"
    },
    {
     "en": "Demonstrate, then use teach-back and practice",
     "ar": "اعرض عملياً ثم استخدم إعادة الشرح والتدريب"
    },
    {
     "en": "Use pictures and three steps; arrange follow-up",
     "ar": "استخدم صوراً وثلاث خطوات؛ ورتّب متابعة"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: child wheezing severely today",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: طفل يصفّر بشدة اليوم"
    },
    {
     "en": "Giving standard advice without asking what makes it hard to follow",
     "ar": "تقديم نصيحة جاهزة دون سؤال المريض عمّا يصعّب اتباعها"
    },
    {
     "en": "Ending the contact without an agreed follow-up, referral route or safety-net",
     "ar": "إنهاء التواصل دون اتفاق على متابعة أو طريق إحالة أو شبكة أمان"
    }
   ],
   "escalate": [
    {
     "en": "Child wheezing severely today",
     "ar": "طفل يصفّر بشدة اليوم"
    },
    {
     "en": "No inhaler or spacer at home",
     "ar": "لا بخاخ أو فاصل بالبيت"
    },
    {
     "en": "Parents unable to attend any follow-up",
     "ar": "عجز الأهل عن حضور أي متابعة"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Assess what parents already do and believe.",
     "aAr": "قيّم ما يفعله الأهل ويعتقدونه أصلاً."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Child wheezing severely today.",
     "aAr": "طفل يصفّر بشدة اليوم."
    }
   ]
  }
 },
 "NV-L13-022": {
  "caseStudy": {
   "patient": "A town has many residents at moderate risk of heart disease and a small high-risk clinic that is always full.",
   "patientAr": "بلدة فيها سكان كثيرون بخطر متوسط لأمراض القلب وعيادة صغيرة لعالي الخطر ممتلئة دائماً.",
   "vitals": [
    {
     "label": "Blood pressure",
     "labelAr": "ضغط الدم",
     "value": "142/88 mmHg"
    },
    {
     "label": "Heart rate",
     "labelAr": "نبض القلب",
     "value": "84/min"
    },
    {
     "label": "Respiratory rate",
     "labelAr": "معدل التنفس",
     "value": "16/min"
    }
   ],
   "reasoningEn": "The prevention paradox: most cases arise in the moderate-risk majority, so population strategies shift the whole distribution while high-risk care continues. Tobacco, diet, inactivity and alcohol cluster together.",
   "reasoningAr": "مفارقة الوقاية: أغلب الحالات تنشأ في أغلبية الخطر المتوسط، لذا تحرك استراتيجيات السكان التوزيع كله مع استمرار رعاية عالي الخطر. التبغ والغذاء والخمول والكحول تتجمع معاً.",
   "steps": [
    {
     "en": "Pair population measures with high-risk clinic care",
     "ar": "زاوج تدابير السكان مع رعاية عيادة عالي الخطر"
    },
    {
     "en": "Address shared risk factors together, not one by one",
     "ar": "عالج عوامل الخطر المشتركة معاً لا واحداً واحداً"
    },
    {
     "en": "Tackle determinants such as food access and safe walking",
     "ar": "واجه المحددات كالوصول للغذاء والمشي الآمن"
    },
    {
     "en": "Measure both distribution shift and clinic outcomes",
     "ar": "قس تحوّل التوزيع ونتائج العيادة معاً"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: high-risk patients waiting dangerously long",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: مرضى عالي الخطر ينتظرون مدة خطيرة"
    },
    {
     "en": "Giving standard advice without asking what makes it hard to follow",
     "ar": "تقديم نصيحة جاهزة دون سؤال المريض عمّا يصعّب اتباعها"
    },
    {
     "en": "Ending the contact without an agreed follow-up, referral route or safety-net",
     "ar": "إنهاء التواصل دون اتفاق على متابعة أو طريق إحالة أو شبكة أمان"
    }
   ],
   "escalate": [
    {
     "en": "High-risk patients waiting dangerously long",
     "ar": "مرضى عالي الخطر ينتظرون مدة خطيرة"
    },
    {
     "en": "Programmes blaming individuals for environment",
     "ar": "برامج تلوم الأفراد على البيئة"
    },
    {
     "en": "Screening without treatment capacity",
     "ar": "فحص بلا قدرة علاج"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Pair population measures with high-risk clinic care.",
     "aAr": "زاوج تدابير السكان مع رعاية عيادة عالي الخطر."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "High-risk patients waiting dangerously long.",
     "aAr": "مرضى عالي الخطر ينتظرون مدة خطيرة."
    }
   ]
  }
 },
 "NV-L13-023": {
  "caseStudy": {
   "patient": "Coverage in one neighbourhood has slipped; several toddlers missed doses and a parent asks whether vaccines are really needed now.",
   "patientAr": "التغطية في حي واحد انخفضت؛ وعدة أطفال فاتتهم جرعات ووالد يسأل إن كانت اللقاحات لازمة فعلاً الآن.",
   "vitals": [
    {
     "label": "Temperature",
     "labelAr": "الحرارة",
     "value": "37.8 °C"
    },
    {
     "label": "Respiratory rate",
     "labelAr": "معدل التنفس",
     "value": "24/min"
    },
    {
     "label": "Oxygen saturation",
     "labelAr": "تشبع الأكسجين",
     "value": "97% on room air"
    }
   ],
   "reasoningEn": "Programmes need schedule, register, cold chain, trained staff and defaulter tracing; small coverage drops cause large outbreaks. Hesitancy is handled honestly, listening first.",
   "reasoningAr": "البرامج تحتاج جدولاً وسجلاً وسلسلة تبريد وعاملين مدربين وتتبع المتخلفين؛ وانخفاضات صغيرة في التغطية تسبب تفشيات كبيرة. التردد يُعالج بصدق وبالإصغاء أولاً.",
   "steps": [
    {
     "en": "Trace defaulters from the register and invite them personally",
     "ar": "تتبع المتخلفين من السجل وادعهم شخصياً"
    },
    {
     "en": "Listen to the parent concern before giving facts",
     "ar": "اصغِ لقلق الوالد قبل إعطاء الحقائق"
    },
    {
     "en": "Check cold chain and stock before the session",
     "ar": "افحص سلسلة التبريد والمخزون قبل الجلسة"
    },
    {
     "en": "Record coverage per antigen and per age",
     "ar": "سجّل التغطية لكل لقاح ولكل عمر"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: a suspected measles case in the area",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: حالة حصبة مشتبهة بالمنطقة"
    },
    {
     "en": "Giving standard advice without asking what makes it hard to follow",
     "ar": "تقديم نصيحة جاهزة دون سؤال المريض عمّا يصعّب اتباعها"
    },
    {
     "en": "Ending the contact without an agreed follow-up, referral route or safety-net",
     "ar": "إنهاء التواصل دون اتفاق على متابعة أو طريق إحالة أو شبكة أمان"
    }
   ],
   "escalate": [
    {
     "en": "A suspected measles case in the area",
     "ar": "حالة حصبة مشتبهة بالمنطقة"
    },
    {
     "en": "Cold-chain failure with vaccines used",
     "ar": "فشل سلسلة تبريد واستخدام لقاحات"
    },
    {
     "en": "Cluster of refusals after a rumour",
     "ar": "تجمع رفض بعد شائعة"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Trace defaulters from the register and invite them personally.",
     "aAr": "تتبع المتخلفين من السجل وادعهم شخصياً."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "A suspected measles case in the area.",
     "aAr": "حالة حصبة مشتبهة بالمنطقة."
    }
   ]
  }
 },
 "NV-L13-024": {
  "caseStudy": {
   "patient": "A patient with infectious tuberculosis lives in a crowded house; contacts include a baby and an older man with diabetes.",
   "patientAr": "مريض سل معدٍ يعيش في بيت مزدحم؛ والمخالطون رضيع ورجل مسن مصاب بالسكري.",
   "vitals": [
    {
     "label": "Setting",
     "labelAr": "المكان",
     "value": "Crowded housing, damp walls"
    },
    {
     "label": "Support",
     "labelAr": "الدعم",
     "value": "Lives alone, family far away"
    },
    {
     "label": "Access",
     "labelAr": "الوصول للخدمة",
     "value": "No regular transport to clinic"
    }
   ],
   "reasoningEn": "Contact tracing finds, informs, tests and treats exposed people early, with confidentiality and no blame. Isolation is for the infected, quarantine for the exposed, and both need practical support.",
   "reasoningAr": "تتبع المخالطين يجد المعرضين ويعلمهم ويفحصهم ويعالجهم مبكراً بسرية وبلا لوم. العزل للمصاب والحجر للمعرض، وكلاهما يحتاج دعماً عملياً.",
   "steps": [
    {
     "en": "Interview the patient confidentially to list contacts",
     "ar": "قابل المريض بسرية لسرد المخالطين"
    },
    {
     "en": "Prioritise the baby and the man with diabetes for testing",
     "ar": "قدّم الرضيع والرجل المصاب بالسكري للفحص"
    },
    {
     "en": "Arrange isolation support: food, income, dependants",
     "ar": "رتّب دعم العزل: غذاء ودخل ومعالين"
    },
    {
     "en": "Follow adherence and symptoms at agreed intervals",
     "ar": "تابع الالتزام والأعراض بفواصل متفق عليها"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: a contact with cough, fever or weight loss",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: مخالط بسعال أو حمى أو فقدان وزن"
    },
    {
     "en": "Giving standard advice without asking what makes it hard to follow",
     "ar": "تقديم نصيحة جاهزة دون سؤال المريض عمّا يصعّب اتباعها"
    },
    {
     "en": "Ending the contact without an agreed follow-up, referral route or safety-net",
     "ar": "إنهاء التواصل دون اتفاق على متابعة أو طريق إحالة أو شبكة أمان"
    }
   ],
   "escalate": [
    {
     "en": "A contact with cough, fever or weight loss",
     "ar": "مخالط بسعال أو حمى أو فقدان وزن"
    },
    {
     "en": "Patient unable to isolate safely",
     "ar": "عجز المريض عن العزل بأمان"
    },
    {
     "en": "Treatment interrupted or side effects severe",
     "ar": "انقطاع العلاج أو آثار جانبية شديدة"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Interview the patient confidentially to list contacts.",
     "aAr": "قابل المريض بسرية لسرد المخالطين."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "A contact with cough, fever or weight loss.",
     "aAr": "مخالط بسعال أو حمى أو فقدان وزن."
    }
   ]
  }
 },
 "NV-L13-025": {
  "caseStudy": {
   "patient": "A woman at 36 weeks has not attended antenatal care because of transport cost; her neighbour brings her to the community clinic.",
   "patientAr": "سيدة في الأسبوع 36 لم تحضر رعاية الحمل بسبب تكلفة المواصلات؛ وجارتها تحضرها لعيادة المجتمع.",
   "vitals": [
    {
     "label": "Blood pressure",
     "labelAr": "ضغط الدم",
     "value": "118/72 mmHg"
    },
    {
     "label": "Heart rate",
     "labelAr": "نبض القلب",
     "value": "88/min"
    },
    {
     "label": "Temperature",
     "labelAr": "الحرارة",
     "value": "36.8 °C"
    }
   ],
   "reasoningEn": "Birth and the first days carry the highest risk, and what is done matters more than visit count: blood pressure, anaemia, blood group, infection screening, growth and explicit danger-sign advice.",
   "reasoningAr": "الولادة والأيام الأولى تحمل أعلى خطر، وما يُفعل أهم من عدد الزيارات: الضغط والأنيميا وفصيلة الدم وفحص العدوى والنمو ونصيحة صريحة بعلامات الخطر.",
   "steps": [
    {
     "en": "Measure blood pressure and assess growth and fetal movement",
     "ar": "قس الضغط وقيّم النمو وحركة الجنين"
    },
    {
     "en": "Check anaemia, blood group and infection screening per guidance",
     "ar": "افحص الأنيميا وفصيلة الدم والعدوى حسب الإرشادات"
    },
    {
     "en": "Agree a birth and transport plan she can afford",
     "ar": "اتفق على خطة ولادة ومواصلات تستطيع تحملها"
    },
    {
     "en": "Teach danger signs and arrange early postnatal contact",
     "ar": "علّم علامات الخطر ورتّب اتصالاً مبكراً بعد الولادة"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: bleeding, severe headache or reduced fetal movement",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: نزيف أو صداع شديد أو قلة حركة الجنين"
    },
    {
     "en": "Giving standard advice without asking what makes it hard to follow",
     "ar": "تقديم نصيحة جاهزة دون سؤال المريض عمّا يصعّب اتباعها"
    },
    {
     "en": "Ending the contact without an agreed follow-up, referral route or safety-net",
     "ar": "إنهاء التواصل دون اتفاق على متابعة أو طريق إحالة أو شبكة أمان"
    }
   ],
   "escalate": [
    {
     "en": "Bleeding, severe headache or reduced fetal movement",
     "ar": "نزيف أو صداع شديد أو قلة حركة الجنين"
    },
    {
     "en": "Raised blood pressure with symptoms",
     "ar": "ارتفاع ضغط مع أعراض"
    },
    {
     "en": "Labour starting with no transport plan",
     "ar": "بدء مخاض بلا خطة مواصلات"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Measure blood pressure and assess growth and fetal movement.",
     "aAr": "قس الضغط وقيّم النمو وحركة الجنين."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Bleeding, severe headache or reduced fetal movement.",
     "aAr": "نزيف أو صداع شديد أو قلة حركة الجنين."
    }
   ]
  }
 },
 "NV-L13-026": {
  "caseStudy": {
   "patient": "A 15-year-old is vaping, skipping school and fighting; he has one trusted coach and asks the nurse not to tell his parents everything.",
   "patientAr": "مراهق عمره 15 سنة يدخن إلكترونياً ويتغيب عن المدرسة ويتشاجر؛ لديه مدرب واحد يثق به ويطلب من الممرضة ألا تخبر والديه بكل شيء.",
   "vitals": [
    {
     "label": "Blood pressure",
     "labelAr": "ضغط الدم",
     "value": "128/82 mmHg"
    },
    {
     "label": "Heart rate",
     "labelAr": "نبض القلب",
     "value": "78/min"
    },
    {
     "label": "Oxygen saturation",
     "labelAr": "تشبع الأكسجين",
     "value": "98% on room air"
    }
   ],
   "reasoningEn": "Risk-taking is normal in adolescence but environment supplies the hazards. Assess risk and protective factors together, explain confidentiality limits, and build on one trusted adult.",
   "reasoningAr": "المخاطرة طبيعية في المراهقة لكن البيئة توفر الأخطار. قيّم عوامل الخطر والحماية معاً، واشرح حدود السرية، وابنِ على بالغ واحد موثوق.",
   "steps": [
    {
     "en": "Explain confidentiality and its safety limits first",
     "ar": "اشرح السرية وحدودها الآمنة أولاً"
    },
    {
     "en": "Assess family, school, bullying, trauma and access",
     "ar": "قيّم الأسرة والمدرسة والتنمر والصدمة والوصول"
    },
    {
     "en": "Strengthen protective factors: coach, activity, belonging",
     "ar": "قوِّ عوامل الحماية: المدرب والنشاط والانتماء"
    },
    {
     "en": "Agree a plan and what will be shared, with whom",
     "ar": "اتفق على خطة وما سيُشارك ومع من"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: disclosure of abuse or exploitation",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: إفصاح عن إساءة أو استغلال"
    },
    {
     "en": "Giving standard advice without asking what makes it hard to follow",
     "ar": "تقديم نصيحة جاهزة دون سؤال المريض عمّا يصعّب اتباعها"
    },
    {
     "en": "Ending the contact without an agreed follow-up, referral route or safety-net",
     "ar": "إنهاء التواصل دون اتفاق على متابعة أو طريق إحالة أو شبكة أمان"
    }
   ],
   "escalate": [
    {
     "en": "Disclosure of abuse or exploitation",
     "ar": "إفصاح عن إساءة أو استغلال"
    },
    {
     "en": "Suicidal intent or self-harm",
     "ar": "نية انتحارية أو إيذاء نفس"
    },
    {
     "en": "Intoxication or unsafe sexual activity",
     "ar": "سكر أو نشاط جنسي غير آمن"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Explain confidentiality and its safety limits first.",
     "aAr": "اشرح السرية وحدودها الآمنة أولاً."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Disclosure of abuse or exploitation.",
     "aAr": "إفصاح عن إساءة أو استغلال."
    }
   ]
  }
 },
 "NV-L13-027": {
  "caseStudy": {
   "patient": "A man who injects drugs attends for a leg abscess; he refuses hospital and asks only for dressings and clean equipment.",
   "patientAr": "رجل يحقن المخدرات يحضر لخراج بالساق؛ يرفض المستشفى ويطلب ضمادات ومعدات نظيفة فقط.",
   "vitals": [
    {
     "label": "Blood pressure",
     "labelAr": "ضغط الدم",
     "value": "128/82 mmHg"
    },
    {
     "label": "Heart rate",
     "labelAr": "نبض القلب",
     "value": "78/min"
    },
    {
     "label": "Oxygen saturation",
     "labelAr": "تشبع الأكسجين",
     "value": "98% on room air"
    }
   ],
   "reasoningEn": "Harm reduction does not make abstinence a precondition: clean needles, naloxone, wound care and treatment on demand reduce HIV, hepatitis and overdose deaths. Stigma is the main clinical obstacle.",
   "reasoningAr": "تقليل الضرر لا يجعل الامتناع شرطاً: إبر نظيفة ونالوكسون وعناية بالجروح وعلاج عند الطلب تقلل الإيدز والالتهاب الكبدي ووفيات الجرعة الزائدة. الوصمة هي العائق السريري الرئيسي.",
   "steps": [
    {
     "en": "Treat the abscess and assess for spreading infection",
     "ar": "عالج الخراج وقيّم انتشار العدوى"
    },
    {
     "en": "Provide clean equipment and safe disposal advice",
     "ar": "وفّر معدات نظيفة ونصيحة تخلص آمن"
    },
    {
     "en": "Offer naloxone and teach overdose recognition",
     "ar": "اعرض النالوكسون وعلّم التعرف على الجرعة الزائدة"
    },
    {
     "en": "Offer treatment referral without making it a condition",
     "ar": "اعرض إحالة علاج دون جعلها شرطاً"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: pinpoint pupils, slow breathing, unresponsive",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: حدقتان ضيقتان وتنفس بطيء وعدم استجابة"
    },
    {
     "en": "Giving standard advice without asking what makes it hard to follow",
     "ar": "تقديم نصيحة جاهزة دون سؤال المريض عمّا يصعّب اتباعها"
    },
    {
     "en": "Ending the contact without an agreed follow-up, referral route or safety-net",
     "ar": "إنهاء التواصل دون اتفاق على متابعة أو طريق إحالة أو شبكة أمان"
    }
   ],
   "escalate": [
    {
     "en": "Pinpoint pupils, slow breathing, unresponsive",
     "ar": "حدقتان ضيقتان وتنفس بطيء وعدم استجابة"
    },
    {
     "en": "Fever with spreading redness or severe pain",
     "ar": "حمى مع احمرار منتشر أو ألم شديد"
    },
    {
     "en": "Suicidal thoughts or unsafe withdrawal",
     "ar": "أفكار انتحارية أو انسحاب غير آمن"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Treat the abscess and assess for spreading infection.",
     "aAr": "عالج الخراج وقيّم انتشار العدوى."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Pinpoint pupils, slow breathing, unresponsive.",
     "aAr": "حدقتان ضيقتان وتنفس بطيء وعدم استجابة."
    }
   ]
  }
 },
 "NV-L13-028": {
  "caseStudy": {
   "patient": "A woman with schizophrenia, stable for a year, wants a part-time job and her own flat; her family fears relapse if services step back.",
   "patientAr": "سيدة مصابة بالفصام مستقرة منذ سنة تريد عملاً جزئياً وشقة خاصة؛ وأسرتها تخشى الانتكاس إن تراجعت الخدمات.",
   "vitals": [
    {
     "label": "Blood pressure",
     "labelAr": "ضغط الدم",
     "value": "128/82 mmHg"
    },
    {
     "label": "Heart rate",
     "labelAr": "نبض القلب",
     "value": "78/min"
    },
    {
     "label": "Oxygen saturation",
     "labelAr": "تشبع الأكسجين",
     "value": "98% on room air"
    }
   ],
   "reasoningEn": "Recovery is a personal process, not a cure: choice, strengths and life goals such as work and housing, with the person as expert on her own life. Monitor symptoms, side effects and physical health alongside inclusion.",
   "reasoningAr": "التعافي عملية شخصية لا شفاء تام: اختيار ونقاط قوة وأهداف حياة كالعمل والسكن، والشخص خبير بحياته. راقب الأعراض والآثار الجانبية والصحة الجسدية مع الإدماج.",
   "steps": [
    {
     "en": "Start from her goals for work and housing",
     "ar": "ابدأ من أهدافها للعمل والسكن"
    },
    {
     "en": "Agree early-warning signs and a crisis plan with family",
     "ar": "اتفق على علامات إنذار مبكر وخطة أزمة مع الأسرة"
    },
    {
     "en": "Monitor physical health and medicine side effects",
     "ar": "راقب الصحة الجسدية وآثار الأدوية الجانبية"
    },
    {
     "en": "Coordinate housing, benefits and employment support",
     "ar": "نسّق دعم السكن والمزايا والتوظيف"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: early relapse signs or stopping medicines",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: علامات انتكاس مبكر أو إيقاف الأدوية"
    },
    {
     "en": "Giving standard advice without asking what makes it hard to follow",
     "ar": "تقديم نصيحة جاهزة دون سؤال المريض عمّا يصعّب اتباعها"
    },
    {
     "en": "Ending the contact without an agreed follow-up, referral route or safety-net",
     "ar": "إنهاء التواصل دون اتفاق على متابعة أو طريق إحالة أو شبكة أمان"
    }
   ],
   "escalate": [
    {
     "en": "Early relapse signs or stopping medicines",
     "ar": "علامات انتكاس مبكر أو إيقاف الأدوية"
    },
    {
     "en": "Risk to self or others",
     "ar": "خطر على النفس أو الآخرين"
    },
    {
     "en": "Loss of housing or exploitation",
     "ar": "فقدان السكن أو استغلال"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Start from her goals for work and housing.",
     "aAr": "ابدأ من أهدافها للعمل والسكن."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Early relapse signs or stopping medicines.",
     "aAr": "علامات انتكاس مبكر أو إيقاف الأدوية."
    }
   ]
  }
 },
 "NV-L13-029": {
  "caseStudy": {
   "patient": "A mother with obesity and anaemia says food runs out before month end; her children eat mostly cheap processed food.",
   "patientAr": "أم مصابة بالسمنة والأنيميا تقول إن الغذاء ينفد قبل نهاية الشهر؛ وأطفالها يأكلون غالباً طعاماً مصنّعاً رخيصاً.",
   "vitals": [
    {
     "label": "Blood pressure",
     "labelAr": "ضغط الدم",
     "value": "142/88 mmHg"
    },
    {
     "label": "Heart rate",
     "labelAr": "نبض القلب",
     "value": "84/min"
    },
    {
     "label": "Respiratory rate",
     "labelAr": "معدل التنفس",
     "value": "16/min"
    }
   ],
   "reasoningEn": "Food insecurity drives obesity and anaemia simultaneously because the cheapest calories are energy-dense and processed. Ask directly with a validated question and respond practically, not with blame.",
   "reasoningAr": "انعدام الأمن الغذائي يدفع السمنة والأنيميا معاً لأن أرخص السعرات كثيفة الطاقة ومصنّعة. اسأل مباشرة بسؤال معتمد واستجب عملياً لا باللوم.",
   "steps": [
    {
     "en": "Ask directly about running out of food",
     "ar": "اسأل مباشرة عن نفاد الغذاء"
    },
    {
     "en": "Assess anaemia symptoms and children growth",
     "ar": "قيّم أعراض الأنيميا ونمو الأطفال"
    },
    {
     "en": "Link to food support and benefits advice",
     "ar": "اربطها بدعم الغذاء ونصائح المزايا"
    },
    {
     "en": "Agree affordable, realistic food changes together",
     "ar": "اتفقا على تغييرات غذائية ميسورة وواقعية"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: severe anaemia symptoms or fainting",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: أعراض أنيميا شديدة أو إغماء"
    },
    {
     "en": "Giving standard advice without asking what makes it hard to follow",
     "ar": "تقديم نصيحة جاهزة دون سؤال المريض عمّا يصعّب اتباعها"
    },
    {
     "en": "Ending the contact without an agreed follow-up, referral route or safety-net",
     "ar": "إنهاء التواصل دون اتفاق على متابعة أو طريق إحالة أو شبكة أمان"
    }
   ],
   "escalate": [
    {
     "en": "Severe anaemia symptoms or fainting",
     "ar": "أعراض أنيميا شديدة أو إغماء"
    },
    {
     "en": "Child growth faltering",
     "ar": "تعثر نمو طفل"
    },
    {
     "en": "No food in the house today",
     "ar": "غياب الغذاء بالبيت اليوم"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Ask directly about running out of food.",
     "aAr": "اسأل مباشرة عن نفاد الغذاء."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Severe anaemia symptoms or fainting.",
     "aAr": "أعراض أنيميا شديدة أو إغماء."
    }
   ]
  }
 },
 "NV-L13-030": {
  "caseStudy": {
   "patient": "An older patient refuses insulin, explaining his illness as a test of faith; his son interprets and answers every question for him.",
   "patientAr": "مريض مسن يرفض الإنسولين مفسّراً مرضه كاختبار إيمان؛ وابنه يترجم ويجيب عن كل سؤال بدلاً عنه.",
   "vitals": [
    {
     "label": "Blood pressure",
     "labelAr": "ضغط الدم",
     "value": "150/84 mmHg"
    },
    {
     "label": "Heart rate",
     "labelAr": "نبض القلب",
     "value": "72/min"
    },
    {
     "label": "Temperature",
     "labelAr": "الحرارة",
     "value": "36.6 °C"
    }
   ],
   "reasoningEn": "Cultural competence is self-awareness, humility and asking the person's own explanatory model, not a list of ethnic facts. A plan contradicting that explanation will not be followed; negotiate a safe compromise.",
   "reasoningAr": "الكفاءة الثقافية وعي ذاتي وتواضع وسؤال الشخص عن تفسيره الخاص، لا قائمة حقائق عرقية. خطة تناقض ذلك التفسير لن تُتبع؛ فاوض على حل وسط آمن.",
   "steps": [
    {
     "en": "Use a professional interpreter, not the son",
     "ar": "استخدم مترجماً مهنياً لا الابن"
    },
    {
     "en": "Ask how he explains the illness and what treatment fits his faith",
     "ar": "اسأل كيف يفسر المرض وأي علاج يناسب إيمانه"
    },
    {
     "en": "Negotiate a safe compromise, involving faith support if he wishes",
     "ar": "فاوض على حل وسط آمن بمشاركة دعم ديني إن رغب"
    },
    {
     "en": "Check understanding with teach-back through the interpreter",
     "ar": "تحقق من الفهم بإعادة الشرح عبر المترجم"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: symptoms of dangerous hyperglycaemia",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: أعراض ارتفاع سكر خطير"
    },
    {
     "en": "Giving standard advice without asking what makes it hard to follow",
     "ar": "تقديم نصيحة جاهزة دون سؤال المريض عمّا يصعّب اتباعها"
    },
    {
     "en": "Ending the contact without an agreed follow-up, referral route or safety-net",
     "ar": "إنهاء التواصل دون اتفاق على متابعة أو طريق إحالة أو شبكة أمان"
    }
   ],
   "escalate": [
    {
     "en": "Symptoms of dangerous hyperglycaemia",
     "ar": "أعراض ارتفاع سكر خطير"
    },
    {
     "en": "Family pressure overriding his own voice",
     "ar": "ضغط أسري يلغي صوته الخاص"
    },
    {
     "en": "Consent unclear because of language",
     "ar": "موافقة غير واضحة بسبب اللغة"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Use a professional interpreter, not the son.",
     "aAr": "استخدم مترجماً مهنياً لا الابن."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Symptoms of dangerous hyperglycaemia.",
     "aAr": "أعراض ارتفاع سكر خطير."
    }
   ]
  }
 },
 "NV-L13-031": {
  "caseStudy": {
   "patient": "A rural patient with heart failure has a video review; he is breathless but the camera shows only his face and his wife answers for him.",
   "patientAr": "مريض ريفي بقصور القلب لديه مراجعة بالفيديو؛ وهو ضيق النفس لكن الكاميرا تُظهر وجهه فقط وزوجته تجيب بدلاً عنه.",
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
   "reasoningEn": "Telehealth extends reach for review and chronic monitoring, not undifferentiated acute problems. Confirm identity, location, call-back number and privacy, and assess systematically despite the screen.",
   "reasoningAr": "الصحة عن بعد توسع الوصول للمراجعة ومتابعة المزمن، لا للمشاكل الحادة غير المميزة. أكّد الهوية والموقع ورقم المعاودة والخصوصية، وقيّم منهجياً رغم الشاشة.",
   "steps": [
    {
     "en": "Confirm identity, location, call-back number and who is present",
     "ar": "أكّد الهوية والموقع ورقم المعاودة ومن الحاضر"
    },
    {
     "en": "Ask him directly about breathlessness, sleep and swelling",
     "ar": "اسأله مباشرة عن ضيق النفس والنوم والتورم"
    },
    {
     "en": "Agree what cannot be assessed remotely and the dropped-call plan",
     "ar": "اتفق على ما لا يمكن تقييمه عن بعد وخطة انقطاع المكالمة"
    },
    {
     "en": "Convert to in-person or emergency care if red flags appear",
     "ar": "حوّل لحضور شخصي أو طوارئ إن ظهرت علامات خطر"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: breathlessness at rest or chest pain",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: ضيق نفس عند الراحة أو ألم صدر"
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
     "en": "Breathlessness at rest or chest pain",
     "ar": "ضيق نفس عند الراحة أو ألم صدر"
    },
    {
     "en": "Unable to speak in sentences",
     "ar": "عجز عن الكلام بجمل"
    },
    {
     "en": "No privacy or another person controlling answers",
     "ar": "غياب الخصوصية أو سيطرة شخص آخر على الإجابات"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Confirm identity, location, call-back number and who is present.",
     "aAr": "أكّد الهوية والموقع ورقم المعاودة ومن الحاضر."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Breathlessness at rest or chest pain.",
     "aAr": "ضيق نفس عند الراحة أو ألم صدر."
    }
   ]
  }
 },
 "NV-L13-032": {
  "caseStudy": {
   "patient": "Residents distrust a proposed diabetes programme designed without them; attendance at past clinic talks was almost zero.",
   "patientAr": "السكان لا يثقون ببرنامج سكري مقترح صُمم دونهم؛ وحضور محاضرات العيادة السابقة كان شبه صفر.",
   "vitals": [
    {
     "label": "Setting",
     "labelAr": "المكان",
     "value": "School / workplace visit"
    },
    {
     "label": "Support",
     "labelAr": "الدعم",
     "value": "Family involved and willing"
    },
    {
     "label": "Access",
     "labelAr": "الوصول للخدمة",
     "value": "Clinic reachable on foot"
    }
   ],
   "reasoningEn": "Participatory approaches make residents partners in defining, measuring and acting; without participation programmes solve the wrong problem and die when funding ends.",
   "reasoningAr": "المقاربات التشاركية تجعل السكان شركاء في التعريف والقياس والفعل؛ وبدون مشاركة تحل البرامج المشكلة الخاطئة وتموت بانتهاء التمويل.",
   "steps": [
    {
     "en": "Meet where people are, in their language, and pay for time",
     "ar": "قابل الناس حيث هم وبلغتهم وادفع مقابل الوقت"
    },
    {
     "en": "Co-define the problem and what success looks like",
     "ar": "عرّفوا المشكلة معاً وشكل النجاح"
    },
    {
     "en": "Share decisions and return findings to residents first",
     "ar": "شارك القرارات وأعد النتائج للسكان أولاً"
    },
    {
     "en": "Plan sustainability beyond the funding period together",
     "ar": "خططوا للاستدامة بعد فترة التمويل معاً"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: token consultation with decisions already made",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: تشاور شكلي وقرارات محسومة سلفاً"
    },
    {
     "en": "Giving standard advice without asking what makes it hard to follow",
     "ar": "تقديم نصيحة جاهزة دون سؤال المريض عمّا يصعّب اتباعها"
    },
    {
     "en": "Ending the contact without an agreed follow-up, referral route or safety-net",
     "ar": "إنهاء التواصل دون اتفاق على متابعة أو طريق إحالة أو شبكة أمان"
    }
   ],
   "escalate": [
    {
     "en": "Token consultation with decisions already made",
     "ar": "تشاور شكلي وقرارات محسومة سلفاً"
    },
    {
     "en": "One group dominating and excluding others",
     "ar": "هيمنة مجموعة واستبعاد آخرين"
    },
    {
     "en": "Findings published before residents see them",
     "ar": "نشر النتائج قبل أن يراها السكان"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Meet where people are, in their language, and pay for time.",
     "aAr": "قابل الناس حيث هم وبلغتهم وادفع مقابل الوقت."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Token consultation with decisions already made.",
     "aAr": "تشاور شكلي وقرارات محسومة سلفاً."
    }
   ]
  }
 },
 "NV-L13-033": {
  "caseStudy": {
   "patient": "A nurse sees repeated asthma admissions from one housing block and wants the council to act on damp and heating.",
   "patientAr": "ممرضة ترى دخولات ربو متكررة من مبنى سكني واحد وتريد من المجلس التحرك بشأن الرطوبة والتدفئة.",
   "vitals": [
    {
     "label": "Setting",
     "labelAr": "المكان",
     "value": "Crowded housing, damp walls"
    },
    {
     "label": "Support",
     "labelAr": "الدعم",
     "value": "Lives alone, family far away"
    },
    {
     "label": "Access",
     "labelAr": "الوصول للخدمة",
     "value": "No regular transport to clinic"
    }
   ],
   "reasoningEn": "Most determinants are decided outside the clinic, so policy is a population-scale clinical intervention. The case needs local data, human cost, a specific ask and the cost of inaction, on one page.",
   "reasoningAr": "أغلب المحددات تُقرر خارج العيادة، لذا السياسة تدخل سريري على مستوى السكان. القضية تحتاج بيانات محلية وتكلفة إنسانية وطلباً محدداً وتكلفة التقاعس، في صفحة واحدة.",
   "steps": [
    {
     "en": "Collect local admission and housing data with consent",
     "ar": "اجمع بيانات الدخول والسكن المحلية بموافقة"
    },
    {
     "en": "Write one page: problem, human cost, specific ask, cost of inaction",
     "ar": "اكتب صفحة واحدة: المشكلة والتكلفة الإنسانية والطلب المحدد وتكلفة التقاعس"
    },
    {
     "en": "Partner with affected residents, not only officials",
     "ar": "شارك السكان المتأثرين لا المسؤولين فقط"
    },
    {
     "en": "Know who decides and when; follow up in writing",
     "ar": "اعرف من يقرر ومتى؛ وتابع كتابة"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: identifiable patient data used without consent",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: استخدام بيانات مريض قابلة للتعريف بلا موافقة"
    },
    {
     "en": "Giving standard advice without asking what makes it hard to follow",
     "ar": "تقديم نصيحة جاهزة دون سؤال المريض عمّا يصعّب اتباعها"
    },
    {
     "en": "Ending the contact without an agreed follow-up, referral route or safety-net",
     "ar": "إنهاء التواصل دون اتفاق على متابعة أو طريق إحالة أو شبكة أمان"
    }
   ],
   "escalate": [
    {
     "en": "Identifiable patient data used without consent",
     "ar": "استخدام بيانات مريض قابلة للتعريف بلا موافقة"
    },
    {
     "en": "Advocacy crossing into party politics at work",
     "ar": "تحول المناصرة لسياسة حزبية بالعمل"
    },
    {
     "en": "A family in immediate housing danger",
     "ar": "أسرة في خطر سكن فوري"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Collect local admission and housing data with consent.",
     "aAr": "اجمع بيانات الدخول والسكن المحلية بموافقة."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Identifiable patient data used without consent.",
     "aAr": "استخدام بيانات مريض قابلة للتعريف بلا موافقة."
    }
   ]
  }
 },
 "NV-L13-034": {
  "caseStudy": {
   "patient": "The only nurse for a remote village must decide whether a febrile child can wait for tomorrow's boat or needs evacuation today.",
   "patientAr": "الممرضة الوحيدة لقرية نائية يجب أن تقرر إن كان طفل محموم يستطيع انتظار قارب الغد أو يحتاج إخلاء اليوم.",
   "vitals": [
    {
     "label": "Temperature",
     "labelAr": "الحرارة",
     "value": "37.8 °C"
    },
    {
     "label": "Respiratory rate",
     "labelAr": "معدل التنفس",
     "value": "24/min"
    },
    {
     "label": "Oxygen saturation",
     "labelAr": "تشبع الأكسجين",
     "value": "97% on room air"
    }
   ],
   "reasoningEn": "Rural practice means more autonomy, wider scope and less backup; travel time is a clinical variable. Plan around weather, roads and the community calendar, and protect confidentiality where everyone knows everyone.",
   "reasoningAr": "الممارسة الريفية تعني استقلالية أكبر ونطاقاً أوسع ودعماً أقل؛ ووقت السفر متغير سريري. خطط حول الطقس والطرق وتقويم المجتمع، واحمِ السرية حيث يعرف الجميع بعضهم.",
   "steps": [
    {
     "en": "Assess the child fully and check danger signs",
     "ar": "قيّم الطفل كاملاً وافحص علامات الخطر"
    },
    {
     "en": "Factor weather, boat timing and deterioration risk",
     "ar": "احسب الطقس وتوقيت القارب وخطر التدهور"
    },
    {
     "en": "Use telehealth to consult while preparing evacuation",
     "ar": "استخدم الصحة عن بعد للاستشارة أثناء تجهيز الإخلاء"
    },
    {
     "en": "Document the decision and safety-net with the family",
     "ar": "وثّق القرار وشبكة الأمان مع الأسرة"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: any danger sign or worsening during the wait",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: أي علامة خطر أو تدهور أثناء الانتظار"
    },
    {
     "en": "Giving standard advice without asking what makes it hard to follow",
     "ar": "تقديم نصيحة جاهزة دون سؤال المريض عمّا يصعّب اتباعها"
    },
    {
     "en": "Ending the contact without an agreed follow-up, referral route or safety-net",
     "ar": "إنهاء التواصل دون اتفاق على متابعة أو طريق إحالة أو شبكة أمان"
    }
   ],
   "escalate": [
    {
     "en": "Any danger sign or worsening during the wait",
     "ar": "أي علامة خطر أو تدهور أثناء الانتظار"
    },
    {
     "en": "Weather closing the evacuation route",
     "ar": "طقس يغلق طريق الإخلاء"
    },
    {
     "en": "Nurse working beyond safe scope without backup",
     "ar": "عمل الممرضة خارج نطاق آمن بلا دعم"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Assess the child fully and check danger signs.",
     "aAr": "قيّم الطفل كاملاً وافحص علامات الخطر."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Any danger sign or worsening during the wait.",
     "aAr": "أي علامة خطر أو تدهور أثناء الانتظار."
    }
   ]
  }
 },
 "NV-L13-035": {
  "caseStudy": {
   "patient": "A man attends primary care for back pain; he also smokes, has untreated hypertension and recently lost his job.",
   "patientAr": "رجل يحضر الرعاية الأولية لألم ظهر؛ ويدخن أيضاً ولديه ضغط غير معالج وفقد عمله حديثاً.",
   "vitals": [
    {
     "label": "Blood pressure",
     "labelAr": "ضغط الدم",
     "value": "142/88 mmHg"
    },
    {
     "label": "Heart rate",
     "labelAr": "نبض القلب",
     "value": "84/min"
    },
    {
     "label": "Respiratory rate",
     "labelAr": "معدل التنفس",
     "value": "16/min"
    }
   ],
   "reasoningEn": "Primary health care is first contact close to home and the coordinating level, not a cheap clinic. A good contact handles the presenting problem plus prevention, chronic review and social context, with safety-netting.",
   "reasoningAr": "الرعاية الصحية الأولية أول اتصال قرب البيت ومستوى التنسيق، لا عيادة رخيصة. الاتصال الجيد يعالج المشكلة الحالية مع الوقاية ومراجعة المزمن والسياق الاجتماعي وشبكة أمان.",
   "steps": [
    {
     "en": "Treat the back pain and screen for red flags",
     "ar": "عالج ألم الظهر وافحص علامات الخطر"
    },
    {
     "en": "Measure blood pressure and review smoking and mood",
     "ar": "قس الضغط وراجع التدخين والمزاج"
    },
    {
     "en": "Ask about work, income and support; link to services",
     "ar": "اسأل عن العمل والدخل والدعم؛ واربط بالخدمات"
    },
    {
     "en": "Safety-net clearly and arrange continuity follow-up",
     "ar": "ضع شبكة أمان واضحة ورتّب متابعة مستمرة"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: neurological signs with back pain",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: علامات عصبية مع ألم الظهر"
    },
    {
     "en": "Giving standard advice without asking what makes it hard to follow",
     "ar": "تقديم نصيحة جاهزة دون سؤال المريض عمّا يصعّب اتباعها"
    },
    {
     "en": "Ending the contact without an agreed follow-up, referral route or safety-net",
     "ar": "إنهاء التواصل دون اتفاق على متابعة أو طريق إحالة أو شبكة أمان"
    }
   ],
   "escalate": [
    {
     "en": "Neurological signs with back pain",
     "ar": "علامات عصبية مع ألم الظهر"
    },
    {
     "en": "Chest pain or very high pressure with symptoms",
     "ar": "ألم صدر أو ضغط مرتفع جداً مع أعراض"
    },
    {
     "en": "Suicidal thoughts after job loss",
     "ar": "أفكار انتحارية بعد فقدان العمل"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Treat the back pain and screen for red flags.",
     "aAr": "عالج ألم الظهر وافحص علامات الخطر."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Neurological signs with back pain.",
     "aAr": "علامات عصبية مع ألم الظهر."
    }
   ]
  }
 },
 "NV-L13-036": {
  "caseStudy": {
   "patient": "A woman with heart failure, diabetes and early dementia cycles through hospital, clinic and home care with no one coordinating.",
   "patientAr": "سيدة بقصور القلب والسكري وخرف مبكر تدور بين المستشفى والعيادة والرعاية المنزلية بلا منسق.",
   "vitals": [
    {
     "label": "Blood pressure",
     "labelAr": "ضغط الدم",
     "value": "150/84 mmHg"
    },
    {
     "label": "Heart rate",
     "labelAr": "نبض القلب",
     "value": "72/min"
    },
    {
     "label": "Temperature",
     "labelAr": "الحرارة",
     "value": "36.6 °C"
    }
   ],
   "reasoningEn": "Case management gives one named coordinator, comprehensive assessment and an agreed one-page plan with an escalation route. Transitions are where care breaks, so navigation and monitoring matter most there.",
   "reasoningAr": "إدارة الحالة تعطي منسقاً واحداً مسمى وتقييماً شاملاً وخطة متفقاً عليها من صفحة واحدة مع طريق تصعيد. الانتقالات حيث تنكسر الرعاية، لذا الملاحة والمتابعة أهم هناك.",
   "steps": [
    {
     "en": "Name one coordinator and assess medical, functional, cognitive and social needs",
     "ar": "سمِّ منسقاً واحداً وقيّم الاحتياجات الطبية والوظيفية والإدراكية والاجتماعية"
    },
    {
     "en": "Write goals in her words with named responsibilities",
     "ar": "اكتب الأهداف بكلماتها مع مسؤوليات مسماة"
    },
    {
     "en": "Share the one-page plan across all services",
     "ar": "شارك خطة الصفحة الواحدة عبر كل الخدمات"
    },
    {
     "en": "Monitor transitions and review after every discharge",
     "ar": "راقب الانتقالات وراجع بعد كل خروج"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: rapid deterioration between services",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: تدهور سريع بين الخدمات"
    },
    {
     "en": "Giving standard advice without asking what makes it hard to follow",
     "ar": "تقديم نصيحة جاهزة دون سؤال المريض عمّا يصعّب اتباعها"
    },
    {
     "en": "Ending the contact without an agreed follow-up, referral route or safety-net",
     "ar": "إنهاء التواصل دون اتفاق على متابعة أو طريق إحالة أو شبكة أمان"
    }
   ],
   "escalate": [
    {
     "en": "Rapid deterioration between services",
     "ar": "تدهور سريع بين الخدمات"
    },
    {
     "en": "Medicines conflict across prescribers",
     "ar": "تعارض أدوية بين واصفين"
    },
    {
     "en": "Family unable to cope at home",
     "ar": "عجز الأسرة عن التحمل بالبيت"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Name one coordinator and assess medical, functional, cognitive and social needs.",
     "aAr": "سمِّ منسقاً واحداً وقيّم الاحتياجات الطبية والوظيفية والإدراكية والاجتماعية."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Rapid deterioration between services.",
     "aAr": "تدهور سريع بين الخدمات."
    }
   ]
  }
 },
 "NV-L13-037": {
  "caseStudy": {
   "patient": "A patient nods through discharge teaching, then returns having taken his medicines wrongly and missed every appointment.",
   "patientAr": "مريض يهز رأسه أثناء تعليم الخروج، ثم يعود وقد أخذ أدويته خطأ وفاتته كل المواعيد.",
   "vitals": [
    {
     "label": "Blood pressure",
     "labelAr": "ضغط الدم",
     "value": "128/82 mmHg"
    },
    {
     "label": "Heart rate",
     "labelAr": "نبض القلب",
     "value": "78/min"
    },
    {
     "label": "Oxygen saturation",
     "labelAr": "تشبع الأكسجين",
     "value": "98% on room air"
    }
   ],
   "reasoningEn": "Health literacy is finding, understanding, judging and using information, and it is also system demand. Never ask do you understand; use plain language and teach-back with everyone.",
   "reasoningAr": "الثقافة الصحية إيجاد المعلومات وفهمها والحكم عليها واستخدامها، وهي أيضاً عبء النظام. لا تسأل أبداً هل فهمت؛ استخدم لغة بسيطة وإعادة شرح مع الجميع.",
   "steps": [
    {
     "en": "Use plain language and three key points only",
     "ar": "استخدم لغة بسيطة وثلاث نقاط رئيسية فقط"
    },
    {
     "en": "Check with teach-back, framed as testing your explanation",
     "ar": "تحقق بإعادة الشرح كاختبار لشرحك أنت"
    },
    {
     "en": "Give a pictorial medicine schedule he can follow",
     "ar": "أعطه جدول أدوية مصوراً يستطيع اتباعه"
    },
    {
     "en": "Simplify appointments and confirm transport",
     "ar": "بسّط المواعيد وأكّد المواصلات"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: medicine error causing harm now",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: خطأ دواء يسبب ضرراً الآن"
    },
    {
     "en": "Giving standard advice without asking what makes it hard to follow",
     "ar": "تقديم نصيحة جاهزة دون سؤال المريض عمّا يصعّب اتباعها"
    },
    {
     "en": "Ending the contact without an agreed follow-up, referral route or safety-net",
     "ar": "إنهاء التواصل دون اتفاق على متابعة أو طريق إحالة أو شبكة أمان"
    }
   ],
   "escalate": [
    {
     "en": "Medicine error causing harm now",
     "ar": "خطأ دواء يسبب ضرراً الآن"
    },
    {
     "en": "Inability to read safety-critical instructions",
     "ar": "عجز عن قراءة تعليمات سلامة حرجة"
    },
    {
     "en": "Shame stopping him asking questions",
     "ar": "خجل يمنعه من طرح الأسئلة"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Use plain language and three key points only.",
     "aAr": "استخدم لغة بسيطة وثلاث نقاط رئيسية فقط."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Medicine error causing harm now.",
     "aAr": "خطأ دواء يسبب ضرراً الآن."
    }
   ]
  }
 },
 "NV-L13-038": {
  "caseStudy": {
   "patient": "A walking programme reports hundreds of attendees, but blood pressure and diabetes outcomes in the district are unchanged.",
   "patientAr": "برنامج مشي يبلغ عن مئات الحضور، لكن نتائج الضغط والسكري بالمنطقة لم تتغير.",
   "vitals": [
    {
     "label": "Setting",
     "labelAr": "المكان",
     "value": "School / workplace visit"
    },
    {
     "label": "Support",
     "labelAr": "الدعم",
     "value": "Family involved and willing"
    },
    {
     "label": "Access",
     "labelAr": "الوصول للخدمة",
     "value": "Clinic reachable on foot"
    }
   ],
   "reasoningEn": "Activity description is not evaluation of effect. Structure, process and outcome are different claims; choose an outcome that matters to the population and a balancing measure for harm elsewhere.",
   "reasoningAr": "وصف النشاط ليس تقييماً للأثر. البنية والعملية والنتيجة ادعاءات مختلفة؛ اختر نتيجة تهم السكان ومقياس موازنة لضرر في مكان آخر.",
   "steps": [
    {
     "en": "State the evaluation question written before the programme",
     "ar": "اذكر سؤال التقييم المكتوب قبل البرنامج"
    },
    {
     "en": "Separate structure, process and outcome indicators",
     "ar": "افصل مؤشرات البنية والعملية والنتيجة"
    },
    {
     "en": "Add a balancing measure, such as who stopped attending",
     "ar": "Add مقياس موازنة كمن توقف عن الحضور"
    },
    {
     "en": "Report findings and change the programme accordingly",
     "ar": "أبلغ النتائج وغيّر البرنامج بناء عليها"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: attendance counted as health improvement",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: اعتبار الحضور تحسناً صحياً"
    },
    {
     "en": "Giving standard advice without asking what makes it hard to follow",
     "ar": "تقديم نصيحة جاهزة دون سؤال المريض عمّا يصعّب اتباعها"
    },
    {
     "en": "Ending the contact without an agreed follow-up, referral route or safety-net",
     "ar": "إنهاء التواصل دون اتفاق على متابعة أو طريق إحالة أو شبكة أمان"
    }
   ],
   "escalate": [
    {
     "en": "Attendance counted as health improvement",
     "ar": "اعتبار الحضور تحسناً صحياً"
    },
    {
     "en": "Inequity widening while averages improve",
     "ar": "اتساع عدم العدالة بينما تتحسن المتوسطات"
    },
    {
     "en": "Harm elsewhere unmeasured",
     "ar": "ضرر في مكان آخر غير مقاس"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "State the evaluation question written before the programme.",
     "aAr": "اذكر سؤال التقييم المكتوب قبل البرنامج."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Attendance counted as health improvement.",
     "aAr": "اعتبار الحضور تحسناً صحياً."
    }
   ]
  }
 },
 "comm-01": {
  "caseStudy": {
   "patient": "A mother brings her baby for vaccination, worried about fever afterwards; the fridge temperature log has a gap from the weekend.",
   "patientAr": "أم تحضر رضيعها للتطعيم قلقة من الحمى بعده؛ وسجل حرارة الثلاجة فيه فجوة من عطلة نهاية الأسبوع.",
   "vitals": [
    {
     "label": "Temperature",
     "labelAr": "الحرارة",
     "value": "37.8 °C"
    },
    {
     "label": "Respiratory rate",
     "labelAr": "معدل التنفس",
     "value": "24/min"
    },
    {
     "label": "Oxygen saturation",
     "labelAr": "تشبع الأكسجين",
     "value": "97% on room air"
    }
   ],
   "reasoningEn": "Vaccines train immunity without causing the disease, and herd immunity protects those who cannot be vaccinated. The cold chain and five rights come before the injection; an out-of-range vaccine is never used.",
   "reasoningAr": "اللقاحات تدرب المناعة دون إحداث المرض، ومناعة القطيع تحمي من لا يمكن تطعيمهم. سلسلة التبريد والحقوق الخمسة قبل الحقن؛ ولقاح خارج النطاق لا يُستخدم أبداً.",
   "steps": [
    {
     "en": "Check the cold-chain log and quarantine doubtful stock",
     "ar": "افحص سجل سلسلة التبريد واعزل المخزون المشكوك"
    },
    {
     "en": "Verify five rights: person, vaccine, dose, route and site, time",
     "ar": "تحقق من الحقوق الخمسة: الشخص واللقاح والجرعة والطريق والمكان والوقت"
    },
    {
     "en": "Explain benefits and side effects, check allergies, gain consent",
     "ar": "اشرح الفوائد والآثار وافحص الحساسية وخذ الموافقة"
    },
    {
     "en": "Observe after vaccinating and record vaccine, batch, site and date",
     "ar": "راقب بعد التطعيم وسجّل اللقاح والدفعة والمكان والتاريخ"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: signs of severe allergic reaction after vaccination",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: علامات حساسية شديدة بعد التطعيم"
    },
    {
     "en": "Giving standard advice without asking what makes it hard to follow",
     "ar": "تقديم نصيحة جاهزة دون سؤال المريض عمّا يصعّب اتباعها"
    },
    {
     "en": "Ending the contact without an agreed follow-up, referral route or safety-net",
     "ar": "إنهاء التواصل دون اتفاق على متابعة أو طريق إحالة أو شبكة أمان"
    }
   ],
   "escalate": [
    {
     "en": "Signs of severe allergic reaction after vaccination",
     "ar": "علامات حساسية شديدة بعد التطعيم"
    },
    {
     "en": "Fridge failure affecting stock already used",
     "ar": "عطل ثلاجة أثر في مخزون استُخدم فعلاً"
    },
    {
     "en": "Baby unwell with danger signs today",
     "ar": "رضيع مريض بعلامات خطر اليوم"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Check the cold-chain log and quarantine doubtful stock.",
     "aAr": "افحص سجل سلسلة التبريد واعزل المخزون المشكوك."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Signs of severe allergic reaction after vaccination.",
     "aAr": "علامات حساسية شديدة بعد التطعيم."
    }
   ]
  },
  "learningObjectives": [
   "Explain how vaccines train immunity and how herd immunity protects people who cannot be vaccinated",
   "Apply the five rights and cold-chain checks before every vaccination",
   "Gain informed consent, observe after vaccination and record vaccine, batch, site and date"
  ],
  "summary": "Immunisation protects the individual by training immunity without causing disease, and protects the community through herd immunity. Safe practice rests on the cold chain, the five rights, informed consent, brief observation afterwards and complete recording.",
  "references": [
   "Standard community and public health nursing textbooks",
   "World Health Organization guidance on primary health care and health promotion"
  ],
  "extraSection": {
   "title": "When the cold chain or the record is in doubt",
   "titleAr": "عند الشك في سلسلة التبريد أو السجل",
   "bodyEn": "Most vaccine harm in community practice comes not from the vaccine itself but from process failures: a fridge that warmed over a weekend, a batch recorded wrongly, or a child vaccinated twice because the first dose was never written down. Treat doubt as a safety signal. Quarantine stock whose temperature history is unknown, label it clearly so nobody uses it in a busy session, and seek pharmacy or programme advice before discarding or using it. If a dose may already have been given, check every available record and ask the caregiver directly rather than repeating automatically. After vaccination, observation protects against the rare severe allergic reaction, and clear aftercare advice about expected fever and local soreness prevents frightened families from losing trust in the programme. Complete recording of vaccine, batch, site and date closes the loop for recalls, coverage data and the child's own future care.",
   "bodyAr": "أغلب ضرر اللقاحات في ممارسة المجتمع لا يأتي من اللقاح نفسه بل من فشل العمليات: ثلاجة ارتفعت حرارتها في عطلة، أو دفعة سُجلت خطأ، أو طفل طُعّم مرتين لأن الجرعة الأولى لم تُكتب. عامل الشك كإشارة سلامة. اعزل المخزون مجهول تاريخ الحرارة وعلّمه بوضوح حتى لا يستخدمه أحد في جلسة مزدحمة، واطلب نصيحة الصيدلة أو البرنامج قبل الإتلاف أو الاستخدام. وإن احتُمل إعطاء جرعة سابقاً افحص كل سجل متاح واسأل مقدم الرعاية مباشرة بدل التكرار التلقائي. وبعد التطعيم تحمي المراقبة من الحساسية الشديدة النادرة، ونصيحة العناية الواضحة عن الحمى المتوقعة وألم الموضع تمنع فقدان الأسر ثقتها بالبرنامج. والتسجيل الكامل للقاح والدفعة والمكان والتاريخ يغلق الحلقة للاستدعاءات وبيانات التغطية ورعاية الطفل مستقبلاً.",
   "keyPoints": [
    "Quarantine and label stock with an unknown temperature history; never guess",
    "Check records and ask the caregiver before repeating a possibly given dose",
    "Observe after vaccination and give clear aftercare advice about expected reactions"
   ],
   "keyPointsAr": [
    "اعزل وعلّم المخزون مجهول تاريخ الحرارة؛ ولا تخمّن أبداً",
    "افحص السجلات واسأل مقدم الرعاية قبل تكرار جرعة ربما أُعطيت",
    "راقب بعد التطعيم وأعطِ نصيحة عناية واضحة عن التفاعلات المتوقعة"
   ]
  }
 },
 "comm-02": {
  "caseStudy": {
   "patient": "A nurse visits a man with diabetes at home; sugary drinks fill the fridge and his wife does all the cooking.",
   "patientAr": "ممرضة تزور رجلاً مصاباً بالسكري بالبيت؛ ومشروبات سكرية تملأ الثلاجة وزوجته تطبخ كل شيء.",
   "vitals": [
    {
     "label": "Blood pressure",
     "labelAr": "ضغط الدم",
     "value": "142/88 mmHg"
    },
    {
     "label": "Heart rate",
     "labelAr": "نبض القلب",
     "value": "84/min"
    },
    {
     "label": "Respiratory rate",
     "labelAr": "معدل التنفس",
     "value": "16/min"
    }
   ],
   "reasoningEn": "A home visit shows how the person really lives, eats, moves and manages medicines. Health promotion means plain teaching, small keepable changes and linking to services, checked with teach-back.",
   "reasoningAr": "الزيارة المنزلية تُظهر كيف يعيش الشخص فعلاً ويأكل ويتحرك ويدير أدويته. تعزيز الصحة تعليم بسيط وتغييرات صغيرة قابلة للاستمرار وربط بالخدمات، يُتحقق منه بإعادة الشرح.",
   "steps": [
    {
     "en": "Introduce yourself, explain the visit and ask permission",
     "ar": "عرّف بنفسك واشرح الزيارة واطلب الإذن"
    },
    {
     "en": "Assess person, home and support without judging the home",
     "ar": "قيّم الشخص والبيت والدعم دون حكم على البيت"
    },
    {
     "en": "Agree one small keepable change with both spouses",
     "ar": "اتفق على تغيير صغير واحد قابل للاستمرار مع الزوجين"
    },
    {
     "en": "Teach-back, refer as needed and agree next contact",
     "ar": "إعادة شرح وإحالة عند الحاجة واتفاق على اتصال تالٍ"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: foot wound or signs of infection",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: جرح قدم أو علامات عدوى"
    },
    {
     "en": "Giving standard advice without asking what makes it hard to follow",
     "ar": "تقديم نصيحة جاهزة دون سؤال المريض عمّا يصعّب اتباعها"
    },
    {
     "en": "Ending the contact without an agreed follow-up, referral route or safety-net",
     "ar": "إنهاء التواصل دون اتفاق على متابعة أو طريق إحالة أو شبكة أمان"
    }
   ],
   "escalate": [
    {
     "en": "Foot wound or signs of infection",
     "ar": "جرح قدم أو علامات عدوى"
    },
    {
     "en": "Unsafe home conditions",
     "ar": "ظروف بيت غير آمنة"
    },
    {
     "en": "Needs beyond nursing role with no referral route",
     "ar": "احتياجات خارج دور التمريض بلا طريق إحالة"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Introduce yourself, explain the visit and ask permission.",
     "aAr": "عرّف بنفسك واشرح الزيارة واطلب الإذن."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Foot wound or signs of infection.",
     "aAr": "جرح قدم أو علامات عدوى."
    }
   ]
  },
  "learningObjectives": [
   "Plan and conduct a home visit that assesses the person, the home and the support without judging",
   "Use plain teaching, small keepable changes and teach-back for health promotion",
   "Refer beyond the nursing role and agree the next contact before leaving"
  ],
  "summary": "Home visiting shows how a person really lives, eats, moves and manages medicines, which clinic visits cannot. Effective visits combine respectful assessment with small, keepable health-promotion changes, teach-back, referral and an agreed next contact.",
  "references": [
   "Standard community and public health nursing textbooks",
   "World Health Organization guidance on primary health care and health promotion"
  ],
  "extraSection": {
   "title": "Turning what you see at home into a workable plan",
   "titleAr": "تحويل ما تراه بالبيت إلى خطة قابلة للتنفيذ",
   "bodyEn": "The value of a home visit is the gap it reveals between the clinic plan and real life: medicines stored where children reach them, a diet sheet that ignores who cooks, or exercises prescribed for a flat with no safe floor space. Record observations as facts, not judgements, and share them with the person before writing a plan around them. Choose one change the household itself rates as keepable, because a small change sustained beats an ideal plan abandoned within a week. Involve whoever cooks, shops or prompts medicines, since they are part of the treatment whether services recognise them or not. Use teach-back to confirm understanding without shaming, link the family to community services that reduce the barriers you found, and always agree the next contact and what should trigger an earlier call before you leave the home.",
   "bodyAr": "قيمة الزيارة المنزلية هي الفجوة التي تكشفها بين خطة العيادة والحياة الحقيقية: أدوية مخزنة حيث يصل الأطفال، أو ورقة غذاء تتجاهل من يطبخ، أو تمارين موصوفة لشقة بلا مساحة أرض آمنة. سجّل الملاحظات كحقائق لا أحكام وشاركها مع الشخص قبل كتابة خطة حولها. اختر تغييراً واحداً تراه الأسرة نفسها قابلاً للاستمرار، لأن تغييراً صغيراً مستمراً يتفوق على خطة مثالية تُهجر خلال أسبوع. أشرك من يطبخ أو يتسوق أو يذكّر بالأدوية فهم جزء من العلاج سواء اعترفت الخدمات أم لا. واستخدم إعادة الشرح لتأكيد الفهم دون إخجال، واربط الأسرة بخدمات مجتمع تقلل العوائق التي وجدتها، واتفق دائماً على الاتصال التالي وما يستدعي اتصالاً أبكر قبل مغادرة البيت.",
   "keyPoints": [
    "Record home observations as facts, not judgements, and share them with the person",
    "Choose one keepable change and involve whoever cooks, shops or prompts medicines",
    "Agree the next contact and earlier-call triggers before leaving"
   ],
   "keyPointsAr": [
    "سجّل ملاحظات البيت كحقائق لا أحكام وشاركها مع الشخص",
    "اختر تغييراً واحداً قابلاً للاستمرار وأشرك من يطبخ أو يتسوق أو يذكّر بالأدوية",
    "اتفق على الاتصال التالي ومحفزات الاتصال الأبكر قبل المغادرة"
   ]
  }
 },
 "home-01": {
  "caseStudy": {
   "patient": "An older woman at home has duplicate medicine boxes from two prescribers, a loose rug and no smoke alarm.",
   "patientAr": "سيدة مسنة بالبيت لديها علب أدوية مكررة من واصفين وسجادة منزلقة ولا كاشف دخان.",
   "vitals": [
    {
     "label": "Blood pressure",
     "labelAr": "ضغط الدم",
     "value": "150/84 mmHg"
    },
    {
     "label": "Heart rate",
     "labelAr": "نبض القلب",
     "value": "72/min"
    },
    {
     "label": "Temperature",
     "labelAr": "الحرارة",
     "value": "36.6 °C"
    }
   ],
   "reasoningEn": "Scan every home for falls, fire and hygiene risks and assess the person with ward-round rigour. A brown-bag review compares what she takes with what is prescribed; anticoagulants, insulin, opioids and digoxin are high-alert.",
   "reasoningAr": "افحص كل بيت لمخاطر السقوط والحريق والنظافة وقيّم الشخص بدقة جولة المستشفى. مراجعة كيس الأدوية تقارن ما تأخذه بما هو موصوف؛ ومضادات التجلط والإنسولين والأفيونات والديجوكسين عالية الخطورة.",
   "steps": [
    {
     "en": "Scan for falls, fire and hygiene risks with her permission",
     "ar": "افحص مخاطر السقوط والحريق والنظافة بإذنها"
    },
    {
     "en": "Do a brown-bag review against the prescription list",
     "ar": "راجع كيس الأدوية مقابل قائمة الوصفات"
    },
    {
     "en": "Flag duplicates and high-alert medicines to the prescriber",
     "ar": "نبّه الواصف للتكرار والأدوية عالية الخطورة"
    },
    {
     "en": "Teach one change this visit; ask about falls and confusion",
     "ar": "علّم تغييراً واحداً هذه الزيارة؛ واسأل عن السقوط والتشوش"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: signs of neglect or unsafe care",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: علامات إهمال أو رعاية غير آمنة"
    },
    {
     "en": "Giving standard advice without asking what makes it hard to follow",
     "ar": "تقديم نصيحة جاهزة دون سؤال المريض عمّا يصعّب اتباعها"
    },
    {
     "en": "Ending the contact without an agreed follow-up, referral route or safety-net",
     "ar": "إنهاء التواصل دون اتفاق على متابعة أو طريق إحالة أو شبكة أمان"
    }
   ],
   "escalate": [
    {
     "en": "Signs of neglect or unsafe care",
     "ar": "علامات إهمال أو رعاية غير آمنة"
    },
    {
     "en": "Bleeding, confusion or fall with injury",
     "ar": "نزيف أو تشوش أو سقوط بإصابة"
    },
    {
     "en": "High-alert medicine taken wrongly today",
     "ar": "دواء عالي الخطورة أُخذ خطأ اليوم"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Scan for falls, fire and hygiene risks with her permission.",
     "aAr": "افحص مخاطر السقوط والحريق والنظافة بإذنها."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Signs of neglect or unsafe care.",
     "aAr": "علامات إهمال أو رعاية غير آمنة."
    }
   ]
  },
  "learningObjectives": [
   "Scan a home for falls, fire and hygiene risks while assessing the person with ward-round rigour",
   "Carry out a brown-bag medicines review and flag high-alert medicines",
   "Plan personal safety and report neglect through safeguarding routes"
  ],
  "summary": "Safe home visiting combines environmental scanning with rigorous assessment of the person. A brown-bag review exposes duplication and high-alert medicine risks, while one teaching change per visit and safeguarding awareness keep the person and the nurse safe.",
  "references": [
   "Standard community and home care nursing textbooks",
   "World Health Organization guidance on healthy ageing and integrated care for older people"
  ],
  "extraSection": {
   "title": "The brown-bag review, done properly",
   "titleAr": "مراجعة كيس الأدوية كما يجب",
   "bodyEn": "Ask the person to bring every medicine in the house to one table: prescribed, bought, borrowed, herbal and leftover. Compare each item against the current prescription list and look for duplicates under different names, expired stock, doses that no longer match, and high-alert medicines such as anticoagulants, insulin, opioids and digoxin being taken in ways nobody prescribed. Ask how each medicine is actually taken, who prompts it, and what happens when a dose is missed, because the gap between prescribed and taken is where harm lives. Do not simply remove medicines yourself; agree what will be queried with the prescriber or pharmacist, document it, and confirm who will follow up and by when. Finish by asking about falls and confusion since the last visit, since both are often medicine effects presenting as ageing.",
   "bodyAr": "اطلب من الشخص إحضار كل دواء بالبيت لطاولة واحدة: الموصوف والمشترى والمستعار والعشبي والمتبقي. قارن كل صنف بقائمة الوصفات الحالية وابحث عن تكرار بأسماء مختلفة ومخزون منتهٍ وجرعات لم تعد تطابق وأدوية عالية الخطورة كمضادات التجلط والإنسولين والأفيونات والديجوكسين تؤخذ بطرق لم يصفها أحد. اسأل كيف يؤخذ كل دواء فعلاً ومن يذكّر به وماذا يحدث عند فوات جرعة، لأن الفجوة بين الموصوف والمأخوذ حيث يعيش الضرر. لا تزِل الأدوية بنفسك ببساطة؛ اتفق على ما سيُستفسر عنه لدى الواصف أو الصيدلي ووثّقه وأكّد من سيتابع ومتى. واختم بالسؤال عن السقوط والتشوش منذ الزيارة الماضية فكلاهما غالباً أثر دواء يظهر كشيخوخة.",
   "keyPoints": [
    "Gather every medicine in the house and compare it with the prescription list",
    "Flag duplicates, expired stock and high-alert medicines to prescriber or pharmacist",
    "Ask about falls and confusion, which are often medicine effects"
   ],
   "keyPointsAr": [
    "اجمع كل دواء بالبيت وقارنه بقائمة الوصفات",
    "نبّه الواصف أو الصيدلي للتكرار والمنتهي والأدوية عالية الخطورة",
    "اسأل عن السقوط والتشوش فهما غالباً أثر أدوية"
   ]
  }
 },
 "home-02": {
  "caseStudy": {
   "patient": "A wife caring for her husband with dementia is exhausted and tearful; he is newly confused and eating less since yesterday.",
   "patientAr": "زوجة ترعى زوجها المصاب بالخرف منهكة وباكية؛ وهو مشوش حديثاً ويأكل أقل منذ أمس.",
   "vitals": [
    {
     "label": "Blood pressure",
     "labelAr": "ضغط الدم",
     "value": "150/84 mmHg"
    },
    {
     "label": "Heart rate",
     "labelAr": "نبض القلب",
     "value": "72/min"
    },
    {
     "label": "Temperature",
     "labelAr": "الحرارة",
     "value": "36.6 °C"
    }
   ],
   "reasoningEn": "Assess the carer as well as the patient: carer breakdown usually hospitalises two people. Deterioration is change from baseline, family worry is data, and new confusion means infection, hypoxia, sugar, dehydration or drugs until proven otherwise.",
   "reasoningAr": "قيّم مقدمة الرعاية كما المريض: انهيارها يدخل شخصين المستشفى عادة. التدهور تغيّر عن الأساس وقلق الأسرة بيانات، والتشوش الجديد يعني عدوى أو نقص أكسجين أو سكر أو جفاف أو أدوية حتى يثبت العكس.",
   "steps": [
    {
     "en": "Assess carer exhaustion, pain, mood and isolation",
     "ar": "قيّم إنهاك مقدمة الرعاية وألمها ومزاجها وعزلتها"
    },
    {
     "en": "Compare his state with his usual baseline",
     "ar": "قارن حالته بأساسه المعتاد"
    },
    {
     "en": "Check temperature, hydration, glucose and recent medicine changes",
     "ar": "افحص الحرارة والترطيب والسكر وتغييرات الأدوية الحديثة"
    },
    {
     "en": "Use the known escalation route and link carer to respite",
     "ar": "استخدم طريق التصعيد المعروف واربطها براحة مؤقتة"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: new confusion with fever or breathlessness",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: تشوش جديد مع حمى أو ضيق نفس"
    },
    {
     "en": "Giving standard advice without asking what makes it hard to follow",
     "ar": "تقديم نصيحة جاهزة دون سؤال المريض عمّا يصعّب اتباعها"
    },
    {
     "en": "Ending the contact without an agreed follow-up, referral route or safety-net",
     "ar": "إنهاء التواصل دون اتفاق على متابعة أو طريق إحالة أو شبكة أمان"
    }
   ],
   "escalate": [
    {
     "en": "New confusion with fever or breathlessness",
     "ar": "تشوش جديد مع حمى أو ضيق نفس"
    },
    {
     "en": "Carer unable to continue safely tonight",
     "ar": "عجز مقدمة الرعاية عن الاستمرار بأمان الليلة"
    },
    {
     "en": "Fall, dehydration or not passing urine",
     "ar": "سقوط أو جفاف أو عدم تبول"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Assess carer exhaustion, pain, mood and isolation.",
     "aAr": "قيّم إنهاك مقدمة الرعاية وألمها ومزاجها وعزلتها."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "New confusion with fever or breathlessness.",
     "aAr": "تشوش جديد مع حمى أو ضيق نفس."
    }
   ]
  },
  "learningObjectives": [
   "Assess the family carer for exhaustion, pain, mood and isolation alongside the patient",
   "Recognise deterioration as change from baseline and treat family worry as data",
   "Respond to new confusion by checking infection, hypoxia, sugar, dehydration and drugs"
  ],
  "summary": "Supporting the carer protects two patients, because carer breakdown usually hospitalises both. Deterioration at home shows as change from the person's baseline, family worry is clinical data, and new confusion demands a systematic search for reversible causes.",
  "references": [
   "Standard community and home care nursing textbooks",
   "World Health Organization guidance on healthy ageing and integrated care for older people"
  ],
  "extraSection": {
   "title": "Knowing the baseline so change is visible",
   "titleAr": "معرفة الأساس ليظهر التغيّر",
   "bodyEn": "Outside hospital there are no charts on the wall, so the baseline lives in the family's knowledge: how he usually walks, eats, sleeps, speaks and passes urine. Record that baseline explicitly at early visits, in the family's own words, and revisit it whenever they say he is not himself. Family worry is data, not anxiety to be reassured away, because relatives detect change before observations move. When new confusion appears, work through infection, hypoxia, blood sugar, dehydration, pain, retention, constipation and recent medicine changes before attributing it to dementia progressing. Teach carers skills in short sessions they can practise, link them to respite before exhaustion becomes breakdown, and make sure every carer knows the escalation route, including out of hours, before the night they need it.",
   "bodyAr": "خارج المستشفى لا توجد جداول على الحائط، لذا يعيش الأساس في معرفة الأسرة: كيف يمشي عادة ويأكل وينام ويتكلم ويتبول. سجّل ذلك الأساس صراحة في الزيارات المبكرة بكلمات الأسرة نفسها وارجع إليه كلما قالوا إنه ليس على طبيعته. قلق الأسرة بيانات لا قلق يُطمأن بعيداً، لأن الأقارب يكتشفون التغيّر قبل تحرك العلامات. وعند ظهور تشوش جديد راجع العدوى ونقص الأكسجين وسكر الدم والجفاف والألم والاحتباس والإمساك وتغييرات الأدوية الحديثة قبل نسبته لتقدم الخرف. علّم مقدمي الرعاية مهارات بجلسات قصيرة يتدربون عليها واربطهم براحة مؤقتة قبل أن يصبح الإنهاك انهياراً، وتأكد أن كل مقدم رعاية يعرف طريق التصعيد بما فيه خارج الساعات قبل الليلة التي يحتاجه فيها.",
   "keyPoints": [
    "Record the person's baseline in the family's own words at early visits",
    "Treat family worry as clinical data, not anxiety to reassure away",
    "Search reversible causes of new confusion before blaming dementia"
   ],
   "keyPointsAr": [
    "سجّل أساس الشخص بكلمات الأسرة في الزيارات المبكرة",
    "عامل قلق الأسرة كبيانات سريرية لا قلقاً يُطمأن بعيداً",
    "ابحث أسباب التشوش الجديد القابلة للعكس قبل لوم الخرف"
   ]
  }
 },
 "NV-L13-039": {
  "caseStudy": {
   "patient": "A patient with uncontrolled asthma is also a night cleaner exposed to chemicals, living in damp housing with two children.",
   "patientAr": "مريض ربو غير مضبوط يعمل أيضاً منظفاً ليلياً معرضاً لكيماويات ويسكن سكناً رطباً مع طفلين.",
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
   "reasoningEn": "Read one case with two lenses: individual treatment and population pattern. Ask what produced this presentation — housing, income, work, transport, stigma, access — because a clinical fix alone fails when the determinant is untouched.",
   "reasoningAr": "اقرأ حالة واحدة بعدستين: علاج فردي ونمط سكاني. اسأل ما أنتج هذا العرض — سكن ودخل وعمل ومواصلات ووصمة ووصول — لأن الإصلاح السريري وحده يفشل إن بقي المحدد دون مساس.",
   "steps": [
    {
     "en": "Treat the asthma and check inhaler technique",
     "ar": "عالج الربو وافحص تقنية البخاخ"
    },
    {
     "en": "Map work exposure, housing and access barriers",
     "ar": "ارسم تعرض العمل والسكن وعوائق الوصول"
    },
    {
     "en": "Coordinate clinic, housing and occupational referrals",
     "ar": "نسّق إحالات العيادة والإسكان والصحة المهنية"
    },
    {
     "en": "Look for the pattern: others in the block or workplace",
     "ar": "ابحث عن النمط: آخرون بالمبنى أو مكان العمل"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: severe attack or poor response to reliever",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: نوبة شديدة أو استجابة ضعيفة لبخاخ الإسعاف"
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
     "en": "Severe attack or poor response to reliever",
     "ar": "نوبة شديدة أو استجابة ضعيفة لبخاخ الإسعاف"
    },
    {
     "en": "Workplace exposure endangering others",
     "ar": "تعرض عمل يهدد آخرين"
    },
    {
     "en": "Children in the home also symptomatic",
     "ar": "أطفال بالبيت لديهم أعراض أيضاً"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Treat the asthma and check inhaler technique.",
     "aAr": "عالج الربو وافحص تقنية البخاخ."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Severe attack or poor response to reliever.",
     "aAr": "نوبة شديدة أو استجابة ضعيفة لبخاخ الإسعاف."
    }
   ]
  }
 },
 "NV-L13-040": {
  "caseStudy": {
   "patient": "In an exam station, a candidate must plan care for a homeless man with a leg ulcer, diabetes and no phone.",
   "patientAr": "في محطة امتحان يجب على مرشح تخطيط رعاية لرجل بلا مأوى بقرحة ساق وسكري وبلا هاتف.",
   "vitals": [
    {
     "label": "Setting",
     "labelAr": "المكان",
     "value": "Crowded housing, damp walls"
    },
    {
     "label": "Support",
     "labelAr": "الدعم",
     "value": "Lives alone, family far away"
    },
    {
     "label": "Access",
     "labelAr": "الوصول للخدمة",
     "value": "No regular transport to clinic"
    }
   ],
   "reasoningEn": "The level in one frame: who is this population, what harms them, what can be done now. Assessment before planning, evaluation closes the loop, and safety habits — identity, allergies, medicines, escalation, documentation — never change.",
   "reasoningAr": "المستوى في إطار واحد: من هؤلاء السكان وما يؤذيهم وما يمكن فعله الآن. التقييم قبل التخطيط والتقييم الختامي يغلق الحلقة، وعادات السلامة — الهوية والحساسية والأدوية والتصعيد والتوثيق — لا تتغير أبداً.",
   "steps": [
    {
     "en": "Assess the man, ulcer, diabetes control and living conditions",
     "ar": "قيّم الرجل والقرحة وضبط السكري وظروف المعيشة"
    },
    {
     "en": "Prioritise infection, foot risk and medicine access",
     "ar": "قدّم العدوى وخطر القدم والوصول للدواء"
    },
    {
     "en": "Plan follow-up that does not depend on a phone",
     "ar": "خطط متابعة لا تعتمد على هاتف"
    },
    {
     "en": "Document, safety-net and state escalation triggers",
     "ar": "وثّق وضع شبكة أمان واذكر محفزات التصعيد"
    }
   ],
   "mistakes": [
    {
     "en": "Missing or normalising this warning sign: spreading infection or fever",
     "ar": "تجاهل أو تطبيع علامة التحذير هذه: عدوى منتشرة أو حمى"
    },
    {
     "en": "Giving standard advice without asking what makes it hard to follow",
     "ar": "تقديم نصيحة جاهزة دون سؤال المريض عمّا يصعّب اتباعها"
    },
    {
     "en": "Ending the contact without an agreed follow-up, referral route or safety-net",
     "ar": "إنهاء التواصل دون اتفاق على متابعة أو طريق إحالة أو شبكة أمان"
    }
   ],
   "escalate": [
    {
     "en": "Spreading infection or fever",
     "ar": "عدوى منتشرة أو حمى"
    },
    {
     "en": "Unsafe lone-working situation",
     "ar": "وضع عمل منفرد غير آمن"
    },
    {
     "en": "No route to follow-up or medicines",
     "ar": "غياب طريق متابعة أو أدوية"
    }
   ],
   "selfCheck": [
    {
     "q": "What is your first action in this case?",
     "qAr": "ما إجراءك الأول في هذه الحالة؟",
     "a": "Assess the man, ulcer, diabetes control and living conditions.",
     "aAr": "قيّم الرجل والقرحة وضبط السكري وظروف المعيشة."
    },
    {
     "q": "Which finding means you escalate immediately?",
     "qAr": "أي نتيجة تعني التصعيد فوراً؟",
     "a": "Spreading infection or fever.",
     "aAr": "عدوى منتشرة أو حمى."
    }
   ]
  }
 }
};
