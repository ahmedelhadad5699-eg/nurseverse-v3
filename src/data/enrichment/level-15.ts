// Phase 13 enrichment, level 15: case studies authored from each
// lesson's own key points (EN first, Arabic underneath). Study material
// awaiting human clinical review; no question or answer changed.
import type { EnrichmentMap } from './types';

export const LEVEL_15_ENRICHMENT: EnrichmentMap = {
  "NV-L15-001": {
    "caseStudy": {
      "patient": "Mrs Haddad, 68, listed for elective bowel resection; preassessment finds new exertional breathlessness, pallor and untreated diabetes.",
      "patientAr": "السيدة حداد، 68 سنة، مقرر لها استئصال جزء من الأمعاء؛ وجد تقييم ما قبل الجراحة ضيق نفس جديدًا عند الجهد وشحوبًا وسكريًا غير معالَج.",
      "vitals": [
        {
          "label": "Blood pressure",
          "labelAr": "ضغط الدم",
          "value": "146/84 mmHg"
        },
        {
          "label": "Heart rate",
          "labelAr": "نبض القلب",
          "value": "96/min"
        },
        {
          "label": "Oxygen saturation",
          "labelAr": "تشبع الأكسجين",
          "value": "95% on air"
        }
      ],
      "reasoningEn": "Assessment exists to find what makes surgery dangerous before the day itself. Anaemia, diabetes, infection and airway problems each change the plan, and functional capacity and frailty reveal risk that a diagnosis list hides.",
      "reasoningAr": "التقييم موجود لاكتشاف ما يجعل الجراحة خطرة قبل يومها نفسه. فقر الدم والسكري والعدوى ومشكلات مجرى الهواء كلٌّ منها يغيّر الخطة، والقدرة الوظيفية والوهن يكشفان خطرًا تخفيه قائمة التشخيصات.",
      "steps": [
        {
          "en": "Take a full history: cardiac and respiratory symptoms, exercise tolerance in METs, frailty, medicines, allergies and previous anaesthetics.",
          "ar": "خذ تاريخًا كاملًا: أعراض القلب والتنفس، وتحمل الجهد بوحدات METs، والوهن، والأدوية، والحساسية، والتخدير السابق."
        },
        {
          "en": "Examine the airway and flag breathlessness, pallor and poor diabetic control to the anaesthetist now, not on the day of surgery.",
          "ar": "افحص مجرى الهواء وأبلغ طبيب التخدير الآن بضيق النفس والشحوب وضعف ضبط السكري، لا في يوم الجراحة."
        },
        {
          "en": "Arrange the investigations the team requests and record an ASA physical status grade with the cardiac risk factors found.",
          "ar": "رتّب الفحوص التي يطلبها الفريق وسجّل درجة الحالة البدنية ASA مع عوامل الخطر القلبية المكتشفة."
        },
        {
          "en": "Start optimisation early: treat anaemia and infection, improve glucose control, support smoking cessation and prehabilitation exercise.",
          "ar": "ابدأ التحسين مبكرًا: عالج فقر الدم والعدوى، وحسّن ضبط الجلوكوز، وادعم الإقلاع عن التدخين وتمارين التأهيل قبل الجراحة."
        },
        {
          "en": "Document everything and give the patient clear written instructions for the days before surgery.",
          "ar": "وثّق كل شيء وأعطِ المريضة تعليمات مكتوبة واضحة للأيام التي تسبق الجراحة."
        }
      ],
      "mistakes": [
        {
          "en": "Filing the breathlessness as 'probably anxiety' without telling the anaesthetist.",
          "ar": "تسجيل ضيق النفس على أنه «ربما قلق» دون إخبار طبيب التخدير."
        },
        {
          "en": "Recording diagnoses but never asking what the patient can actually do day to day.",
          "ar": "تسجيل التشخيصات دون السؤال عما تستطيع المريضة فعله فعليًا في يومها."
        },
        {
          "en": "Leaving optimisation until the morning of surgery, when nothing can be changed.",
          "ar": "ترك التحسين حتى صباح الجراحة، حين لا يمكن تغيير شيء."
        }
      ],
      "escalate": [
        {
          "en": "New chest pain, breathlessness at rest or signs of active infection.",
          "ar": "ألم صدر جديد، أو ضيق نفس عند الراحة، أو علامات عدوى نشطة."
        },
        {
          "en": "A difficult airway predicted on examination with no plan documented.",
          "ar": "توقّع صعوبة في مجرى الهواء عند الفحص دون خطة موثقة."
        },
        {
          "en": "Results showing severe anaemia or uncontrolled diabetes close to the date.",
          "ar": "نتائج تُظهر فقر دم شديدًا أو سكريًا غير مضبوط قرب الموعد."
        }
      ],
      "selfCheck": [
        {
          "q": "Why does functional capacity matter as much as the diagnosis list?",
          "qAr": "لماذا تهم القدرة الوظيفية بقدر قائمة التشخيصات؟",
          "a": "It reveals hidden cardiac and frailty risk that diagnoses alone miss.",
          "aAr": "لأنها تكشف خطر القلب والوهن الخفي الذي تفوته التشخيصات وحدها."
        },
        {
          "q": "When should concerns reach the anaesthetist?",
          "qAr": "متى يجب أن تصل المخاوف إلى طبيب التخدير؟",
          "a": "At preassessment, before the day of surgery, so the plan can change.",
          "aAr": "في تقييم ما قبل الجراحة، قبل يومها، حتى يمكن تغيير الخطة."
        }
      ]
    }
  },
  "NV-L15-002": {
    "caseStudy": {
      "patient": "Mr Osei, 54, has signed the consent form for a hernia repair but tells the nurse he thought it was 'just a scan' and his son urged him to sign.",
      "patientAr": "السيد أوسي، 54 سنة، وقّع نموذج الموافقة على إصلاح فتق، لكنه يقول للممرضة إنه ظنّها «مجرد أشعة» وأن ابنه حثّه على التوقيع.",
      "vitals": [
        {
          "label": "Blood pressure",
          "labelAr": "ضغط الدم",
          "value": "128/78 mmHg"
        },
        {
          "label": "Heart rate",
          "labelAr": "نبض القلب",
          "value": "78/min"
        },
        {
          "label": "Temperature",
          "labelAr": "درجة الحرارة",
          "value": "36.8 °C"
        }
      ],
      "reasoningEn": "A signature only records consent; it does not create it. Valid consent needs capacity, information, voluntariness and a specific decision, and this patient shows gaps in at least two of those.",
      "reasoningAr": "التوقيع يسجّل الموافقة فقط ولا يخلقها. الموافقة الصحيحة تحتاج الأهلية والمعلومات والطوعية وقرارًا محددًا، وهذا المريض لديه فجوات في اثنين منها على الأقل.",
      "steps": [
        {
          "en": "Stop the pathway politely and ask the patient to explain in his own words what operation he agreed to and why.",
          "ar": "أوقف المسار بلطف واطلب من المريض أن يشرح بكلماته ما العملية التي وافق عليها ولماذا."
        },
        {
          "en": "Check capacity, language needs and whether pressure from family is overriding his own wishes.",
          "ar": "تحقق من الأهلية واحتياجات اللغة وما إذا كان ضغط الأسرة يتغلب على رغباته هو."
        },
        {
          "en": "Inform the operating surgeon that understanding and voluntariness are in doubt; consent must be retaken by the operator.",
          "ar": "أبلغ الجراح المعالج بأن الفهم والطوعية موضع شك؛ يجب أن يعيد الجراح أخذ الموافقة."
        },
        {
          "en": "Offer an interpreter and written information covering material risks and alternatives, including no treatment.",
          "ar": "اعرض مترجمًا ومعلومات مكتوبة تشمل المخاطر الجوهرية والبدائل، بما فيها عدم العلاج."
        },
        {
          "en": "Document exactly what the patient said and what was done, without pressuring him either way.",
          "ar": "وثّق بدقة ما قاله المريض وما تم فعله، دون الضغط عليه في أي اتجاه."
        }
      ],
      "mistakes": [
        {
          "en": "Treating the signed form as proof and sending him to theatre.",
          "ar": "اعتبار النموذج الموقّع دليلًا وإرساله إلى غرفة العمليات."
        },
        {
          "en": "Explaining the operation yourself and consenting on the surgeon's behalf.",
          "ar": "شرح العملية بنفسك وأخذ الموافقة نيابة عن الجراح."
        },
        {
          "en": "Letting the son answer questions directed at the patient.",
          "ar": "ترك الابن يجيب عن الأسئلة الموجهة إلى المريض."
        }
      ],
      "escalate": [
        {
          "en": "The patient withdraws consent or remains unsure after re-explanation.",
          "ar": "سحب المريض موافقته أو بقاؤه غير متأكد بعد إعادة الشرح."
        },
        {
          "en": "Doubt about capacity that needs formal assessment.",
          "ar": "شك في الأهلية يحتاج تقييمًا رسميًا."
        },
        {
          "en": "Any sign of coercion by family or staff.",
          "ar": "أي علامة إكراه من الأسرة أو الطاقم."
        }
      ],
      "selfCheck": [
        {
          "q": "What four elements make consent valid?",
          "qAr": "ما العناصر الأربعة التي تجعل الموافقة صحيحة؟",
          "a": "Capacity, information, voluntariness and a specific decision.",
          "aAr": "الأهلية والمعلومات والطوعية وقرار محدد."
        },
        {
          "q": "Who obtains consent for the operation?",
          "qAr": "من يأخذ الموافقة على العملية؟",
          "a": "The operator; the nurse verifies understanding.",
          "aAr": "الجراح المنفّذ؛ والممرضة تتحقق من الفهم."
        }
      ]
    }
  },
  "NV-L15-003": {
    "caseStudy": {
      "patient": "Ms Novak, 47, for afternoon gallbladder surgery, has fasted since midnight, takes a beta-blocker and a herbal supplement, and is thirsty and anxious.",
      "patientAr": "السيدة نوفاك، 47 سنة، لجراحة مرارة بعد الظهر، صائمة منذ منتصف الليل، وتتناول حاصر بيتا ومكملًا عشبيًا، وهي عطشى وقلقة.",
      "vitals": [
        {
          "label": "Blood pressure",
          "labelAr": "ضغط الدم",
          "value": "122/74 mmHg"
        },
        {
          "label": "Heart rate",
          "labelAr": "نبض القلب",
          "value": "70/min"
        },
        {
          "label": "Blood glucose",
          "labelAr": "جلوكوز الدم",
          "value": "5.6 mmol/L"
        }
      ],
      "reasoningEn": "Fasting must be safe, not excessive: clear fluids up to 2 hours, breast milk 4 hours and a light meal 6 hours before induction. Prolonged fasting harms and is not safer, and medication decisions need a documented prescriber-led plan.",
      "reasoningAr": "الصيام يجب أن يكون آمنًا لا مفرطًا: السوائل الصافية حتى ساعتين، وحليب الأم 4 ساعات، والوجبة الخفيفة 6 ساعات قبل التخدير. الصيام المطوّل يضر ولا يزيد الأمان، وقرارات الأدوية تحتاج خطة موثقة بقيادة الواصف.",
      "steps": [
        {
          "en": "Confirm and document the exact time of last food and last drink, then check the theatre list timing.",
          "ar": "أكّد ووثّق الوقت الدقيق لآخر طعام وآخر شراب، ثم تحقق من توقيت قائمة العمليات."
        },
        {
          "en": "Ask the anaesthetist whether clear fluids can still be offered within the fasting window.",
          "ar": "اسأل طبيب التخدير عما إذا كان يمكن تقديم سوائل صافية ضمن نافذة الصيام."
        },
        {
          "en": "Continue the beta-blocker as prescribed; beta-blockers, antihypertensives and steroids are generally continued.",
          "ar": "استمر في حاصر البيتا كما هو موصوف؛ فحواصر البيتا وخافضات الضغط والستيرويدات تستمر عمومًا."
        },
        {
          "en": "Report the herbal supplement, which can increase bleeding, and confirm the diabetes and anticoagulant plan is documented.",
          "ar": "أبلغ عن المكمل العشبي الذي قد يزيد النزيف، وتأكد من توثيق خطة السكري ومضادات التخثر."
        },
        {
          "en": "Complete skin preparation as directed and teach what to expect, to reduce anxiety.",
          "ar": "أكمل تحضير الجلد كما هو موجّه وعلّمها ما تتوقعه لتقليل القلق."
        }
      ],
      "mistakes": [
        {
          "en": "Keeping every patient nil by mouth from midnight regardless of list time.",
          "ar": "إبقاء كل مريض صائمًا من منتصف الليل بصرف النظر عن وقت القائمة."
        },
        {
          "en": "Stopping the beta-blocker 'because she is fasting' without a prescriber decision.",
          "ar": "إيقاف حاصر البيتا «لأنها صائمة» دون قرار من الواصف."
        },
        {
          "en": "Recording 'fasted' without the exact time of last intake.",
          "ar": "تسجيل «صائمة» دون الوقت الدقيق لآخر تناول."
        }
      ],
      "escalate": [
        {
          "en": "She ate or drank inside the fasting window.",
          "ar": "تناولها طعامًا أو شرابًا داخل نافذة الصيام."
        },
        {
          "en": "No documented plan for diabetes medicines or anticoagulants.",
          "ar": "غياب خطة موثقة لأدوية السكري أو مضادات التخثر."
        },
        {
          "en": "Signs of dehydration or hypoglycaemia from over-long fasting.",
          "ar": "علامات جفاف أو انخفاض جلوكوز من الصيام المفرط."
        }
      ],
      "selfCheck": [
        {
          "q": "How long before induction may clear fluids be taken?",
          "qAr": "قبل التخدير بكم يمكن تناول السوائل الصافية؟",
          "a": "Up to 2 hours before induction.",
          "aAr": "حتى ساعتين قبل التخدير."
        },
        {
          "q": "Why mention the herbal supplement?",
          "qAr": "لماذا نذكر المكمل العشبي؟",
          "a": "Some supplements increase bleeding risk and change the plan.",
          "aAr": "بعض المكملات تزيد خطر النزيف وتغيّر الخطة."
        }
      ]
    }
  },
  "NV-L15-004": {
    "caseStudy": {
      "patient": "Mr Lindqvist, 72, is choosing between general anaesthesia and a spinal for hip replacement and asks what he will feel and what could go wrong.",
      "patientAr": "السيد ليندكفيست، 72 سنة، يختار بين التخدير العام والتخدير النصفي لاستبدال مفصل الورك ويسأل عما سيشعر به وما قد يحدث خطأ.",
      "vitals": [
        {
          "label": "Blood pressure",
          "labelAr": "ضغط الدم",
          "value": "134/80 mmHg"
        },
        {
          "label": "Heart rate",
          "labelAr": "نبض القلب",
          "value": "72/min"
        },
        {
          "label": "Oxygen saturation",
          "labelAr": "تشبع الأكسجين",
          "value": "97% on air"
        }
      ],
      "reasoningEn": "General anaesthesia combines unconsciousness with amnesia, analgesia and relaxation through induction, maintenance and emergence. Spinal is a single dose and epidural a catheter for a continuous block; both cause hypotension, so fluids and vasopressors must be ready.",
      "reasoningAr": "التخدير العام يجمع فقدان الوعي مع فقدان الذاكرة وتسكين الألم والارتخاء عبر البدء والاستمرار والإفاقة. التخدير النصفي جرعة واحدة وفوق الجافية قسطرة لحصار مستمر؛ وكلاهما يسبب انخفاض الضغط، لذا يجب تجهيز السوائل وقابضات الأوعية.",
      "steps": [
        {
          "en": "Explain both techniques in plain words and check what matters most to him.",
          "ar": "اشرح التقنيتين بكلمات بسيطة وتحقق مما يهمه أكثر."
        },
        {
          "en": "Confirm the anaesthetist has discussed risks: hypotension, urinary retention, headache and rare nerve injury with regional techniques.",
          "ar": "تأكد أن طبيب التخدير ناقش المخاطر: انخفاض الضغط واحتباس البول والصداع وإصابة العصب النادرة مع التقنيات الموضعية."
        },
        {
          "en": "Prepare monitoring, intravenous access and fluids, and know where vasopressors are kept.",
          "ar": "جهّز المراقبة والوصول الوريدي والسوائل، واعرف مكان قابضات الأوعية."
        },
        {
          "en": "During surgery, watch position, pressure points, eyes and temperature, whichever technique is chosen.",
          "ar": "أثناء الجراحة راقب الوضعية ونقاط الضغط والعينين ودرجة الحرارة، أيًا كانت التقنية المختارة."
        },
        {
          "en": "Plan recovery observation for block height, blood pressure and bladder function after a spinal.",
          "ar": "خطط لمراقبة الإفاقة من حيث ارتفاع الحصار وضغط الدم ووظيفة المثانة بعد التخدير النصفي."
        }
      ],
      "mistakes": [
        {
          "en": "Promising he will 'feel nothing at all' with a spinal, ignoring pressure and positioning sensations.",
          "ar": "وعده بأنه «لن يشعر بشيء إطلاقًا» مع التخدير النصفي، متجاهلًا إحساس الضغط والوضعية."
        },
        {
          "en": "Leaving pressure points and eyes unchecked once the patient is asleep.",
          "ar": "ترك نقاط الضغط والعينين دون فحص بعد نوم المريض."
        },
        {
          "en": "Being unprepared for hypotension after a regional block.",
          "ar": "عدم الاستعداد لانخفاض الضغط بعد الحصار الموضعي."
        }
      ],
      "escalate": [
        {
          "en": "Blood pressure falling after the block despite fluids.",
          "ar": "انخفاض ضغط الدم بعد الحصار رغم السوائل."
        },
        {
          "en": "A block rising too high, with breathing difficulty or weak hands.",
          "ar": "ارتفاع الحصار أكثر من اللازم مع صعوبة تنفس أو ضعف اليدين."
        },
        {
          "en": "Severe headache or new leg weakness after regional anaesthesia.",
          "ar": "صداع شديد أو ضعف جديد في الساق بعد التخدير الموضعي."
        }
      ],
      "selfCheck": [
        {
          "q": "What is the difference between spinal and epidural?",
          "qAr": "ما الفرق بين التخدير النصفي وفوق الجافية؟",
          "a": "Spinal is a single dose; epidural uses a catheter for a continuous block.",
          "aAr": "النصفي جرعة واحدة؛ وفوق الجافية يستخدم قسطرة لحصار مستمر."
        },
        {
          "q": "Name the three phases of general anaesthesia.",
          "qAr": "اذكر مراحل التخدير العام الثلاث.",
          "a": "Induction, maintenance and emergence.",
          "aAr": "البدء والاستمرار والإفاقة."
        }
      ]
    }
  },
  "NV-L15-005": {
    "caseStudy": {
      "patient": "Mrs Adeyemi, 59, with obesity and sleep apnoea, is listed for thyroid surgery; her mouth opening is small and neck movement limited.",
      "patientAr": "السيدة أدييمي، 59 سنة، لديها سمنة وانقطاع نفس أثناء النوم، مقرر لها جراحة غدة درقية؛ فتح فمها صغير وحركة رقبتها محدودة.",
      "vitals": [
        {
          "label": "Body mass index",
          "labelAr": "مؤشر كتلة الجسم",
          "value": "38 kg/m²"
        },
        {
          "label": "Oxygen saturation",
          "labelAr": "تشبع الأكسجين",
          "value": "94% on air"
        },
        {
          "label": "Neck circumference",
          "labelAr": "محيط الرقبة",
          "value": "increased"
        }
      ],
      "reasoningEn": "No single test predicts a difficult airway, so findings are combined: mouth opening, thyromental distance, Mallampati view, neck mobility and dentition, plus history of previous difficulty, apnoea and obesity. Preparation, not hope, keeps this patient safe.",
      "reasoningAr": "لا اختبار واحد يتنبأ بصعوبة مجرى الهواء، لذا تُجمع النتائج: فتح الفم والمسافة الدرقية الذقنية ودرجة مالامباتي وحركة الرقبة والأسنان، إضافة إلى تاريخ صعوبة سابقة وانقطاع النفس والسمنة. التحضير لا الأمل هو ما يحفظ سلامة هذه المريضة.",
      "steps": [
        {
          "en": "Complete and document the bedside airway assessment and ask about previous anaesthetic difficulty.",
          "ar": "أكمل ووثّق تقييم مجرى الهواء بجانب السرير واسأل عن صعوبة تخدير سابقة."
        },
        {
          "en": "Flag the predicted difficulty to a senior anaesthetist before the list starts.",
          "ar": "أبلغ طبيب تخدير أول بصعوبة متوقعة قبل بدء القائمة."
        },
        {
          "en": "Prepare the difficult-airway equipment: video laryngoscope, supraglottic airway, bougie and surgical airway kit, checked and in the room.",
          "ar": "جهّز معدات مجرى الهواء الصعب: منظار الحنجرة بالفيديو والمجرى فوق المزمار والبوجي وعدة المجرى الجراحي، مفحوصة وفي الغرفة."
        },
        {
          "en": "Preoxygenate carefully and position the patient optimally before induction.",
          "ar": "أعطِ الأكسجين مسبقًا بعناية وضع المريضة في الوضع الأمثل قبل التخدير."
        },
        {
          "en": "Agree the failed-intubation plan and whether an awake technique is safer, and brief the whole team.",
          "ar": "اتفق على خطة فشل التنبيب وما إذا كانت تقنية اليقظة أكثر أمانًا، وأطلع الفريق كله."
        }
      ],
      "mistakes": [
        {
          "en": "Relying on one reassuring test and skipping the rest of the assessment.",
          "ar": "الاعتماد على اختبار واحد مطمئن وتخطي بقية التقييم."
        },
        {
          "en": "Discovering the difficult-airway trolley is elsewhere after induction.",
          "ar": "اكتشاف أن عربة مجرى الهواء الصعب في مكان آخر بعد التخدير."
        },
        {
          "en": "Extubating a high-risk airway without a plan or senior present.",
          "ar": "نزع الأنبوب من مجرى هواء عالي الخطر دون خطة أو حضور طبيب أول."
        }
      ],
      "escalate": [
        {
          "en": "Cannot intubate and cannot oxygenate: call for help immediately and follow the failed-airway plan.",
          "ar": "تعذّر التنبيب وتعذّر الأكسجة: اطلب المساعدة فورًا واتبع خطة فشل مجرى الهواء."
        },
        {
          "en": "Falling oxygen saturation despite airway manoeuvres.",
          "ar": "انخفاض تشبع الأكسجين رغم مناورات مجرى الهواء."
        },
        {
          "en": "Stridor or obstruction after extubation in recovery.",
          "ar": "صرير أو انسداد بعد نزع الأنبوب في الإفاقة."
        }
      ],
      "selfCheck": [
        {
          "q": "Why combine several airway tests?",
          "qAr": "لماذا نجمع عدة اختبارات لمجرى الهواء؟",
          "a": "No single test predicts difficulty; combined findings do better.",
          "aAr": "لا اختبار واحد يتنبأ بالصعوبة؛ والنتائج المجمعة أفضل."
        },
        {
          "q": "When is an awake technique considered?",
          "qAr": "متى تُدرس تقنية اليقظة؟",
          "a": "When losing the airway after induction is a high risk.",
          "aAr": "عندما يكون فقدان مجرى الهواء بعد التخدير خطرًا عاليًا."
        }
      ]
    }
  },
  "NV-L15-006": {
    "caseStudy": {
      "patient": "During a bowel operation the scrub nurse notices a glove tear and a wet drape near the wound while the surgeon is asking for the next instrument.",
      "patientAr": "أثناء عملية أمعاء تلاحظ ممرضة التعقيم تمزقًا في القفاز وغطاءً مبللًا قرب الجرح بينما يطلب الجراح الأداة التالية.",
      "vitals": [
        {
          "label": "Sterile field",
          "labelAr": "المجال المعقم",
          "value": "breached: glove tear"
        },
        {
          "label": "Drapes",
          "labelAr": "الأغطية",
          "value": "wet near wound"
        },
        {
          "label": "Count status",
          "labelAr": "حالة العدّ",
          "value": "instruments accounted for"
        }
      ],
      "reasoningEn": "The scrub nurse works inside the sterile field and anticipates the surgeon's needs, but sterility comes first: below waist level, out of sight or unsterile contact means contaminated, and wet drapes wick bacteria and must be replaced.",
      "reasoningAr": "ممرضة التعقيم تعمل داخل المجال المعقم وتتوقع احتياجات الجراح، لكن التعقيم أولًا: ما دون مستوى الخصر أو خارج النظر أو لامس غير معقم يعني ملوثًا، والأغطية المبللة تنقل البكتيريا بالخاصية الشعرية ويجب استبدالها.",
      "steps": [
        {
          "en": "Declare the contamination out loud immediately so the whole team hears it.",
          "ar": "أعلن التلوث بصوت عالٍ فورًا حتى يسمعه الفريق كله."
        },
        {
          "en": "Step back, change gloves using sterile technique, and replace the wet drape before continuing.",
          "ar": "تراجع، وغيّر القفازات بتقنية معقمة، واستبدل الغطاء المبلل قبل الاستمرار."
        },
        {
          "en": "Check any instruments that may have contacted the contaminated area and replace them.",
          "ar": "افحص أي أدوات ربما لامست المنطقة الملوثة واستبدلها."
        },
        {
          "en": "Keep hands above waist level and in sight once sterile again.",
          "ar": "أبقِ اليدين فوق مستوى الخصر وفي مجال النظر بعد التعقيم مجددًا."
        },
        {
          "en": "Record the breach and the corrective action in the operation documentation.",
          "ar": "سجّل الخرق والإجراء التصحيحي في وثائق العملية."
        }
      ],
      "mistakes": [
        {
          "en": "Quietly changing the glove without telling anyone.",
          "ar": "تغيير القفاز بهدوء دون إخبار أحد."
        },
        {
          "en": "Covering a wet drape with another drape instead of replacing it.",
          "ar": "تغطية الغطاء المبلل بغطاء آخر بدل استبداله."
        },
        {
          "en": "Reaching below waist level or turning away from the sterile field.",
          "ar": "مد اليد دون مستوى الخصر أو الالتفات بعيدًا عن المجال المعقم."
        }
      ],
      "escalate": [
        {
          "en": "Contamination that cannot be corrected without re-draping or new sets.",
          "ar": "تلوث لا يمكن تصحيحه دون إعادة تغطية أو أطقم جديدة."
        },
        {
          "en": "A count discrepancy at any stage of the operation.",
          "ar": "اختلاف في العدّ في أي مرحلة من العملية."
        },
        {
          "en": "Sterility indicators or expiry failures found on opened sets.",
          "ar": "فشل مؤشرات التعقيم أو انتهاء الصلاحية في الأطقم المفتوحة."
        }
      ],
      "selfCheck": [
        {
          "q": "What must happen the moment contamination is noticed?",
          "qAr": "ما الذي يجب أن يحدث لحظة ملاحظة التلوث؟",
          "a": "Declare it out loud immediately and correct it before continuing.",
          "aAr": "إعلانه بصوت عالٍ فورًا وتصحيحه قبل الاستمرار."
        },
        {
          "q": "Why is a wet drape dangerous?",
          "qAr": "لماذا الغطاء المبلل خطر؟",
          "a": "It wicks bacteria through to the sterile field.",
          "aAr": "لأنه ينقل البكتيريا بالخاصية الشعرية إلى المجال المعقم."
        }
      ]
    }
  },
  "NV-L15-007": {
    "caseStudy": {
      "patient": "An elderly patient is positioned for a long prone operation; the circulating nurse must protect her while she cannot speak for herself.",
      "patientAr": "مريضة مسنة موضوعة لعملية طويلة على بطنها؛ يجب على الممرضة الدوّارة حمايتها وهي لا تستطيع التحدث عن نفسها.",
      "vitals": [
        {
          "label": "Position",
          "labelAr": "الوضعية",
          "value": "prone, long case"
        },
        {
          "label": "Arms",
          "labelAr": "الذراعان",
          "value": "to be kept within 90 degrees"
        },
        {
          "label": "Temperature",
          "labelAr": "درجة الحرارة",
          "value": "36.1 °C"
        }
      ],
      "reasoningEn": "The circulating nurse is the unsterile role managing the room: documentation, supplies, positioning, counts and specimens — and the patient's advocate while the patient cannot speak.",
      "reasoningAr": "الممرضة الدوّارة هي الدور غير المعقم الذي يدير الغرفة: التوثيق والمستلزمات والوضعية والعدّ والعينات — وهي المدافعة عن المريضة بينما لا تستطيع التحدث.",
      "steps": [
        {
          "en": "Position with the team, protecting pressure points and keeping arms within 90 degrees.",
          "ar": "ضع المريضة مع الفريق، مع حماية نقاط الضغط وإبقاء الذراعين ضمن 90 درجة."
        },
        {
          "en": "Close and pad the eyes; protect ears, heels and every bony prominence.",
          "ar": "أغلق العينين واحشُهما؛ واحمِ الأذنين والكعبين وكل بروز عظمي."
        },
        {
          "en": "Check nothing is trapped under the patient: leads, tubing or warming devices.",
          "ar": "تحقق أنه لا شيء محصور تحت المريضة: أسلاك أو أنابيب أو أجهزة تدفئة."
        },
        {
          "en": "Manage counts with the scrub nurse, label specimens correctly and complete documentation in real time.",
          "ar": "أدر العدّ مع ممرضة التعقيم، وضع ملصقات العينات بشكل صحيح، وأكمل التوثيق في وقته."
        },
        {
          "en": "Control room traffic and temperature, and speak up for the patient whenever safety is at stake.",
          "ar": "تحكم في حركة الغرفة ودرجة حرارتها، وتحدث دفاعًا عن المريضة كلما كانت السلامة على المحك."
        }
      ],
      "mistakes": [
        {
          "en": "Leaving the room repeatedly so counts and documentation fall behind.",
          "ar": "مغادرة الغرفة مرارًا فيتأخر العدّ والتوثيق."
        },
        {
          "en": "Assuming positioning is only the surgeon's or anaesthetist's job.",
          "ar": "افتراض أن الوضعية مهمة الجراح أو طبيب التخدير فقط."
        },
        {
          "en": "Labelling specimens from memory at the end of the case.",
          "ar": "وضع ملصقات العينات من الذاكرة في نهاية العملية."
        }
      ],
      "escalate": [
        {
          "en": "A count discrepancy or a missing specimen label.",
          "ar": "اختلاف في العدّ أو غياب ملصق عينة."
        },
        {
          "en": "Falling temperature or pressure-area risk during a long case.",
          "ar": "انخفاض درجة الحرارة أو خطر مناطق الضغط أثناء عملية طويلة."
        },
        {
          "en": "Equipment failure or anything trapped under the patient.",
          "ar": "عطل في المعدات أو أي شيء محصور تحت المريضة."
        }
      ],
      "selfCheck": [
        {
          "q": "Why is the circulating nurse called the patient's advocate?",
          "qAr": "لماذا تُسمى الممرضة الدوّارة المدافعة عن المريضة؟",
          "a": "She protects and speaks for a patient who cannot speak.",
          "aAr": "لأنها تحمي وتتحدث نيابة عن مريضة لا تستطيع التحدث."
        },
        {
          "q": "How far may the arms be abducted?",
          "qAr": "إلى أي مدى يمكن إبعاد الذراعين؟",
          "a": "Kept within 90 degrees to protect nerves and joints.",
          "aAr": "تُبقى ضمن 90 درجة لحماية الأعصاب والمفاصل."
        }
      ]
    }
  },
  "NV-L15-008": {
    "caseStudy": {
      "patient": "A diabetic patient who smokes is having colorectal surgery; the prophylactic antibiotic has not yet been given and incision is in twenty minutes.",
      "patientAr": "مريض سكري يدخن يجري جراحة قولون ومستقيم؛ لم يُعطَ المضاد الحيوي الوقائي بعد والشق بعد عشرين دقيقة.",
      "vitals": [
        {
          "label": "Blood glucose",
          "labelAr": "جلوكوز الدم",
          "value": "9.8 mmol/L"
        },
        {
          "label": "Temperature",
          "labelAr": "درجة الحرارة",
          "value": "36.4 °C"
        },
        {
          "label": "Antibiotic",
          "labelAr": "المضاد الحيوي",
          "value": "not yet given"
        }
      ],
      "reasoningEn": "Surgical site infection comes from the patient's skin flora, team hands, equipment and air, so prevention is layered: treat infection, control glucose, stop smoking, decolonise where indicated, time antibiotics correctly, keep the patient warm and oxygenated, and handle tissue gently.",
      "reasoningAr": "عدوى موضع الجراحة تأتي من فلورا جلد المريض وأيدي الفريق والمعدات والهواء، لذا الوقاية متعددة الطبقات: علاج العدوى وضبط الجلوكوز وإيقاف التدخين وإزالة الاستعمار عند الحاجة وتوقيت المضادات بشكل صحيح وإبقاء المريض دافئًا ومؤكسجًا والتعامل بلطف مع الأنسجة.",
      "steps": [
        {
          "en": "Give the prescribed prophylactic antibiotic within 60 minutes before incision (120 minutes for vancomycin) and document the time.",
          "ar": "أعطِ المضاد الوقائي الموصوف خلال 60 دقيقة قبل الشق (120 دقيقة للفانكومايسين) ووثّق الوقت."
        },
        {
          "en": "Confirm skin preparation, hair removal by clipping if needed, and sterile technique throughout.",
          "ar": "تأكد من تحضير الجلد وإزالة الشعر بالقص عند الحاجة وتقنية التعقيم طوال الوقت."
        },
        {
          "en": "Keep the patient warm and oxygenated and support glucose control with the team.",
          "ar": "أبقِ المريض دافئًا ومؤكسجًا وادعم ضبط الجلوكوز مع الفريق."
        },
        {
          "en": "Work through the WHO surgical safety checklist as a team, not as a tick-box.",
          "ar": "نفّذ قائمة منظمة الصحة العالمية لسلامة الجراحة كفريق، لا كمجرد وضع علامات."
        },
        {
          "en": "Plan re-dosing in long surgery or major blood loss, and stopping prophylaxis at 24 hours.",
          "ar": "خطط لإعادة الجرعة في الجراحة الطويلة أو فقدان الدم الكبير، وإيقاف الوقاية عند 24 ساعة."
        }
      ],
      "mistakes": [
        {
          "en": "Giving the antibiotic after incision because the list was rushed.",
          "ar": "إعطاء المضاد بعد الشق لأن القائمة كانت مستعجلة."
        },
        {
          "en": "Continuing prophylactic antibiotics for days 'just in case'.",
          "ar": "الاستمرار في المضادات الوقائية أيامًا «احتياطًا»."
        },
        {
          "en": "Shaving the site with a razor the night before, creating skin breaks.",
          "ar": "حلاقة الموضع بشفرة في الليلة السابقة، مما يحدث جروحًا جلدية."
        }
      ],
      "escalate": [
        {
          "en": "Antibiotic not given inside the timing window.",
          "ar": "عدم إعطاء المضاد داخل نافذة التوقيت."
        },
        {
          "en": "Break in asepsis or a checklist stage skipped.",
          "ar": "خرق في التعقيم أو تخطي مرحلة من القائمة."
        },
        {
          "en": "Hypothermia or uncontrolled glucose during surgery.",
          "ar": "انخفاض حرارة الجسم أو جلوكوز غير مضبوط أثناء الجراحة."
        }
      ],
      "selfCheck": [
        {
          "q": "When is prophylactic antibiotic given?",
          "qAr": "متى يُعطى المضاد الحيوي الوقائي؟",
          "a": "Within 60 minutes before incision, 120 for vancomycin.",
          "aAr": "خلال 60 دقيقة قبل الشق، و120 للفانكومايسين."
        },
        {
          "q": "When does prophylaxis stop?",
          "qAr": "متى تتوقف الوقاية؟",
          "a": "At 24 hours; longer courses do not add protection.",
          "aAr": "عند 24 ساعة؛ والدورات الأطول لا تضيف حماية."
        }
      ]
    }
  },
  "NV-L15-009": {
    "caseStudy": {
      "patient": "Ten minutes after arrival in recovery from abdominal surgery, Mr Costa is drowsy, snoring, with slow shallow breathing after opioid analgesia.",
      "patientAr": "بعد عشر دقائق من الوصول إلى الإفاقة من جراحة بطن، السيد كوستا نعسان ويشخر وتنفسه بطيء وسطحي بعد مسكن أفيوني.",
      "vitals": [
        {
          "label": "Respiratory rate",
          "labelAr": "معدل التنفس",
          "value": "8/min, shallow"
        },
        {
          "label": "Oxygen saturation",
          "labelAr": "تشبع الأكسجين",
          "value": "93% on oxygen"
        },
        {
          "label": "Consciousness",
          "labelAr": "الوعي",
          "value": "drowsy, rousable"
        }
      ],
      "reasoningEn": "Recovery assessment runs airway, breathing, circulation, consciousness, then surgical site, drains and pain, starting from a structured anaesthetic handover. Rising carbon dioxide precedes desaturation in opioid-induced hypoventilation, so a slow respiratory rate matters before the saturation falls.",
      "reasoningAr": "تقييم الإفاقة يسير: مجرى الهواء والتنفس والدورة الدموية والوعي، ثم موضع الجراحة والمصارف والألم، بدءًا من تسليم تخدير منظم. ارتفاع ثاني أكسيد الكربون يسبق انخفاض التشبع في نقص التهوية الناتج عن الأفيونات، لذا معدل التنفس البطيء مهم قبل هبوط التشبع.",
      "steps": [
        {
          "en": "Open the airway: reposition, chin lift or jaw thrust, and an airway adjunct if needed.",
          "ar": "افتح مجرى الهواء: أعد الوضعية، وارفع الذقن أو ادفع الفك، واستخدم مساعد مجرى هواء عند الحاجة."
        },
        {
          "en": "Stimulate, give oxygen, and assess breathing rate and depth continuously; never leave him alone until criteria are met.",
          "ar": "نبّهه، وأعطِ الأكسجين، وقيّم معدل التنفس وعمقه باستمرار؛ لا تتركه وحده أبدًا حتى تتحقق المعايير."
        },
        {
          "en": "Call the anaesthetist now: opioid-induced hypoventilation may need reversal and closer monitoring.",
          "ar": "اتصل بطبيب التخدير الآن: نقص التهوية بالأفيونات قد يحتاج عكسًا ومراقبة أقرب."
        },
        {
          "en": "Check circulation, wound, drains, pain and nausea once airway and breathing are supported.",
          "ar": "افحص الدورة الدموية والجرح والمصارف والألم والغثيان بعد دعم مجرى الهواء والتنفس."
        },
        {
          "en": "Discharge only when recovery criteria are met and documented, with a clear handover to the ward.",
          "ar": "لا تُخرجه إلا عند تحقق معايير الإفاقة وتوثيقها، مع تسليم واضح للجناح."
        }
      ],
      "mistakes": [
        {
          "en": "Watching the saturation monitor while ignoring a respiratory rate of 8.",
          "ar": "مراقبة جهاز التشبع مع تجاهل معدل تنفس 8."
        },
        {
          "en": "Leaving a drowsy patient alone to fetch equipment.",
          "ar": "ترك مريض نعسان وحده لجلب المعدات."
        },
        {
          "en": "Discharging to the ward because the bed is needed, criteria unmet.",
          "ar": "الإخراج إلى الجناح لأن السرير مطلوب، دون تحقق المعايير."
        }
      ],
      "escalate": [
        {
          "en": "Stridor suggesting laryngospasm: call for help, suction, positive pressure.",
          "ar": "صرير يوحي بتشنج الحنجرة: اطلب المساعدة، واشفط، وطبّق ضغطًا إيجابيًا."
        },
        {
          "en": "Unrousable, apnoeic or saturation falling despite airway opening.",
          "ar": "عدم الاستجابة أو انقطاع النفس أو هبوط التشبع رغم فتح مجرى الهواء."
        },
        {
          "en": "Bleeding from wound or drain, or severe uncontrolled pain or vomiting.",
          "ar": "نزيف من الجرح أو المصرف، أو ألم شديد غير مضبوط أو قيء."
        }
      ],
      "selfCheck": [
        {
          "q": "What order does recovery assessment follow?",
          "qAr": "ما ترتيب تقييم الإفاقة؟",
          "a": "Airway, breathing, circulation, consciousness, then site, drains and pain.",
          "aAr": "مجرى الهواء والتنفس والدورة الدموية والوعي، ثم الموضع والمصارف والألم."
        },
        {
          "q": "What changes first in opioid hypoventilation?",
          "qAr": "ما الذي يتغير أولًا في نقص التهوية بالأفيونات؟",
          "a": "Carbon dioxide rises before oxygen saturation falls.",
          "aAr": "يرتفع ثاني أكسيد الكربون قبل هبوط تشبع الأكسجين."
        }
      ]
    }
  },
  "NV-L15-010": {
    "caseStudy": {
      "patient": "On day two after surgery Mrs Ibrahim's pulse and respiratory rate are climbing, urine output is falling and her drain has suddenly stopped.",
      "patientAr": "في اليوم الثاني بعد الجراحة، نبض السيدة إبراهيم ومعدل تنفسها يتصاعدان، وإخراج البول ينخفض، ومصرفها توقف فجأة.",
      "vitals": [
        {
          "label": "Heart rate",
          "labelAr": "نبض القلب",
          "value": "118/min, rising trend"
        },
        {
          "label": "Respiratory rate",
          "labelAr": "معدل التنفس",
          "value": "24/min"
        },
        {
          "label": "Blood pressure",
          "labelAr": "ضغط الدم",
          "value": "104/62 mmHg"
        },
        {
          "label": "Urine output",
          "labelAr": "إخراج البول",
          "value": "falling"
        }
      ],
      "reasoningEn": "Tachycardia and tachypnoea precede hypotension, so trends matter more than isolated values. Fever under 48 hours suggests atelectasis and later suggests infection, and a stopped drain may be blocked rather than finished.",
      "reasoningAr": "تسارع النبض والتنفس يسبقان انخفاض الضغط، لذا الاتجاهات أهم من القيم المنفردة. الحمى قبل 48 ساعة توحي بانخماص الرئة وبعدها توحي بعدوى، والمصرف المتوقف قد يكون مسدودًا لا منتهيًا.",
      "steps": [
        {
          "en": "Repeat a full set of observations and compare with her baseline trend, not a single reading.",
          "ar": "كرر مجموعة ملاحظات كاملة وقارن باتجاه خط الأساس لديها، لا بقراءة واحدة."
        },
        {
          "en": "Inspect the dressing and surrounding skin; mark the edge of any redness to track spread.",
          "ar": "افحص الضمادة والجلد المحيط؛ وعلّم حافة أي احمرار لتتبع الانتشار."
        },
        {
          "en": "Note drain character and volume; check for kinking or blockage, and never remove a drain without an order.",
          "ar": "لاحظ طبيعة المصرف وحجمه؛ وتحقق من الانثناء أو الانسداد، ولا تنزع مصرفًا أبدًا دون أمر."
        },
        {
          "en": "Review fluid balance and electrolytes, encourage mobilisation, deep breathing and gut recovery.",
          "ar": "راجع توازن السوائل والشوارد، وشجع الحركة والتنفس العميق وتعافي الأمعاء."
        },
        {
          "en": "Report the trend early to the surgical team using a structured handover.",
          "ar": "أبلغ الفريق الجراحي بالاتجاه مبكرًا باستخدام تسليم منظم."
        }
      ],
      "mistakes": [
        {
          "en": "Reassuring yourself with one normal blood pressure while pulse and breathing climb.",
          "ar": "طمأنة نفسك بضغط دم طبيعي واحد بينما النبض والتنفس يتصاعدان."
        },
        {
          "en": "Removing a stopped drain because 'it has finished'.",
          "ar": "نزع مصرف متوقف لأنه «انتهى»."
        },
        {
          "en": "Charting observations without comparing them with previous sets.",
          "ar": "تسجيل الملاحظات دون مقارنتها بالمجموعات السابقة."
        }
      ],
      "escalate": [
        {
          "en": "Purulent or faecal drain content, or wound breakdown.",
          "ar": "محتوى مصرف قيحي أو برازي، أو تفكك الجرح."
        },
        {
          "en": "Falling urine output with rising pulse despite fluids.",
          "ar": "انخفاض إخراج البول مع تصاعد النبض رغم السوائل."
        },
        {
          "en": "Fever developing after 48 hours with wound redness spreading past the mark.",
          "ar": "حمى تظهر بعد 48 ساعة مع انتشار احمرار الجرح متجاوزًا العلامة."
        }
      ],
      "selfCheck": [
        {
          "q": "Which signs change before blood pressure falls?",
          "qAr": "ما العلامات التي تتغير قبل هبوط ضغط الدم؟",
          "a": "Heart rate and respiratory rate rise first.",
          "aAr": "يرتفع معدل النبض والتنفس أولًا."
        },
        {
          "q": "What might a suddenly stopped drain mean?",
          "qAr": "ماذا قد يعني مصرف توقف فجأة؟",
          "a": "It may be blocked; check it and do not remove without an order.",
          "aAr": "قد يكون مسدودًا؛ افحصه ولا تنزعه دون أمر."
        }
      ]
    }
  },
  "NV-L15-011": {
    "caseStudy": {
      "patient": "Mr Walsh, a smoker, is one day after upper abdominal surgery, splinting his wound, breathing shallowly and reluctant to cough.",
      "patientAr": "السيد والش، مدخن، في اليوم الأول بعد جراحة بطن علوية، يحمي جرحه ويتنفس بسطحية ويتردد في السعال.",
      "vitals": [
        {
          "label": "Respiratory rate",
          "labelAr": "معدل التنفس",
          "value": "22/min"
        },
        {
          "label": "Oxygen saturation",
          "labelAr": "تشبع الأكسجين",
          "value": "94% on air"
        },
        {
          "label": "Temperature",
          "labelAr": "درجة الحرارة",
          "value": "37.9 °C"
        }
      ],
      "reasoningEn": "Reduced diaphragm movement, thick secretions and a weak cough collapse alveoli within hours, causing fever, tachypnoea and desaturation. Prevention starts immediately after surgery, and adequate analgesia is what makes deep breathing possible.",
      "reasoningAr": "قلة حركة الحجاب الحاجز والإفرازات السميكة والسعال الضعيف تُخمص الحويصلات خلال ساعات، مسببة حمى وتسارع تنفس وانخفاض تشبع. الوقاية تبدأ فورًا بعد الجراحة، والتسكين الكافي هو ما يجعل التنفس العميق ممكنًا.",
      "steps": [
        {
          "en": "Sit him fully upright and reassess pain; give prescribed analgesia before breathing exercises.",
          "ar": "أجلسه منتصبًا تمامًا وأعد تقييم الألم؛ وأعطِ المسكن الموصوف قبل تمارين التنفس."
        },
        {
          "en": "Coach hourly deep breathing and supported coughing, with incentive spirometry if available.",
          "ar": "درّبه على التنفس العميق والسعال المدعوم كل ساعة، مع مقياس التنفس التحفيزي إن توفر."
        },
        {
          "en": "Mobilise early and often, with hydration and humidified oxygen as prescribed.",
          "ar": "حرّكه مبكرًا وباستمرار، مع الترطيب والأكسجين المرطب كما هو موصوف."
        },
        {
          "en": "Teach wound splinting with a pillow so coughing hurts less and works better.",
          "ar": "علّمه دعم الجرح بوسادة حتى يؤلم السعال أقل ويعمل أفضل."
        },
        {
          "en": "Watch for pneumonia: productive cough, rising fever, crackles and falling saturation.",
          "ar": "راقب الالتهاب الرئوي: سعال منتج وحمى متصاعدة وخرخرة وهبوط تشبع."
        }
      ],
      "mistakes": [
        {
          "en": "Telling him to rest flat in bed to 'protect the wound'.",
          "ar": "إخباره بالراحة مسطحًا في السرير «لحماية الجرح»."
        },
        {
          "en": "Withholding analgesia so he stays alert, then expecting deep breaths.",
          "ar": "حجب المسكن ليبقى يقظًا، ثم توقع أنفاس عميقة."
        },
        {
          "en": "Waiting for fever before starting breathing exercises.",
          "ar": "انتظار الحمى قبل بدء تمارين التنفس."
        }
      ],
      "escalate": [
        {
          "en": "Saturation falling or breathlessness increasing despite sitting up and oxygen.",
          "ar": "هبوط التشبع أو زيادة ضيق النفس رغم الجلوس والأكسجين."
        },
        {
          "en": "Purulent sputum with fever and pleuritic pain.",
          "ar": "بلغم قيحي مع حمى وألم جنبي."
        },
        {
          "en": "Unable to cough or clear secretions effectively.",
          "ar": "عدم القدرة على السعال أو إخراج الإفرازات بفعالية."
        }
      ],
      "selfCheck": [
        {
          "q": "When does atelectasis appear and with what signs?",
          "qAr": "متى يظهر انخماص الرئة وبأي علامات؟",
          "a": "Within hours, with fever, tachypnoea and desaturation.",
          "aAr": "خلال ساعات، مع حمى وتسارع تنفس وانخفاض تشبع."
        },
        {
          "q": "Why is analgesia part of pneumonia prevention?",
          "qAr": "لماذا التسكين جزء من الوقاية من الالتهاب الرئوي؟",
          "a": "It enables deep breathing, coughing and mobilisation.",
          "aAr": "لأنه يمكّن التنفس العميق والسعال والحركة."
        }
      ]
    }
  },
  "NV-L15-012": {
    "caseStudy": {
      "patient": "Four days after pelvic surgery, Mrs Doyle suddenly becomes breathless with pleuritic chest pain, a racing pulse and one swollen calf.",
      "patientAr": "بعد أربعة أيام من جراحة حوض، تصبح السيدة دويل فجأة ضيقة النفس مع ألم صدر جنبي ونبض متسارع وساق واحدة متورمة.",
      "vitals": [
        {
          "label": "Respiratory rate",
          "labelAr": "معدل التنفس",
          "value": "30/min"
        },
        {
          "label": "Heart rate",
          "labelAr": "نبض القلب",
          "value": "124/min"
        },
        {
          "label": "Oxygen saturation",
          "labelAr": "تشبع الأكسجين",
          "value": "89% on air"
        }
      ],
      "reasoningEn": "Virchow's triad — stasis, endothelial injury and hypercoagulability — is all present after pelvic surgery, and half of deep vein thromboses are silent until embolism. Sudden dyspnoea, pleuritic pain, tachycardia and hypoxaemia can progress to collapse within minutes.",
      "reasoningAr": "ثالوث فيرشو — الركود وإصابة البطانة وفرط التخثر — موجود كله بعد جراحة الحوض، ونصف خثار الأوردة العميقة صامت حتى الانصمام. ضيق النفس المفاجئ والألم الجنبي وتسارع النبض ونقص الأكسجة قد تتقدم إلى انهيار خلال دقائق.",
      "steps": [
        {
          "en": "Sit her up, give oxygen, call for urgent help and stay with her.",
          "ar": "أجلسها، وأعطِ الأكسجين، واطلب مساعدة عاجلة، وابقَ معها."
        },
        {
          "en": "Assess airway, breathing and circulation; attach monitoring and secure intravenous access.",
          "ar": "قيّم مجرى الهواء والتنفس والدورة الدموية؛ وصّل المراقبة وأمّن وصولًا وريديًا."
        },
        {
          "en": "Prepare for urgent investigation and anticoagulation as prescribed, checking bleeding risk and recent surgery.",
          "ar": "استعد لفحص عاجل ومضاد تخثر كما هو موصوف، مع التحقق من خطر النزيف والجراحة الحديثة."
        },
        {
          "en": "Examine both legs and the wound; report calf swelling and any wound separation.",
          "ar": "افحص الساقين والجرح؛ وأبلغ عن تورم الساق وأي انفصال في الجرح."
        },
        {
          "en": "After stabilisation, review prophylaxis for the remaining patients: mobilisation, stockings or devices, hydration and anticoagulant.",
          "ar": "بعد الاستقرار، راجع الوقاية لبقية المرضى: الحركة والجوارب أو الأجهزة والترطيب ومضاد التخثر."
        }
      ],
      "mistakes": [
        {
          "en": "Sending her for a walk to 'open the lungs' while she is hypoxaemic.",
          "ar": "إرسالها للمشي «لفتح الرئتين» وهي ناقصة الأكسجة."
        },
        {
          "en": "Attributing sudden breathlessness to anxiety without observations.",
          "ar": "نسبة ضيق النفس المفاجئ إلى القلق دون ملاحظات."
        },
        {
          "en": "Massaging the swollen calf to improve circulation.",
          "ar": "تدليك الساق المتورمة لتحسين الدورة الدموية."
        }
      ],
      "escalate": [
        {
          "en": "Collapse, chest pain worsening or saturation falling despite oxygen.",
          "ar": "انهيار أو تفاقم ألم الصدر أو هبوط التشبع رغم الأكسجين."
        },
        {
          "en": "Coughing blood or signs of shock.",
          "ar": "سعال دم أو علامات صدمة."
        },
        {
          "en": "Wound dehiscence: sudden discharge, visible tissue or the patient feeling something 'give'.",
          "ar": "تفكك الجرح: إفراز مفاجئ أو نسيج ظاهر أو شعور المريضة بأن شيئًا «انفتح»."
        }
      ],
      "selfCheck": [
        {
          "q": "Name Virchow's triad.",
          "qAr": "اذكر ثالوث فيرشو.",
          "a": "Stasis, endothelial injury and hypercoagulability.",
          "aAr": "الركود وإصابة البطانة وفرط التخثر."
        },
        {
          "q": "What are the first actions in suspected pulmonary embolism?",
          "qAr": "ما الإجراءات الأولى عند الاشتباه بانصمام رئوي؟",
          "a": "Sit up, oxygen, urgent help, prepare anticoagulation.",
          "aAr": "الجلوس والأكسجين ومساعدة عاجلة وتحضير مضاد التخثر."
        }
      ]
    }
  },
  "NV-L15-013": {
    "caseStudy": {
      "patient": "After knee replacement Mr Petrov rates pain 3/10 at rest but 9/10 on movement and is refusing physiotherapy; he is also drowsy after opioids.",
      "patientAr": "بعد استبدال الركبة يقيّم السيد بتروف الألم 3/10 عند الراحة لكن 9/10 عند الحركة ويرفض العلاج الطبيعي؛ وهو نعسان أيضًا بعد الأفيونات.",
      "vitals": [
        {
          "label": "Pain at rest",
          "labelAr": "الألم عند الراحة",
          "value": "3/10"
        },
        {
          "label": "Pain on movement",
          "labelAr": "الألم عند الحركة",
          "value": "9/10"
        },
        {
          "label": "Respiratory rate",
          "labelAr": "معدل التنفس",
          "value": "10/min"
        }
      ],
      "reasoningEn": "Multimodal analgesia combines different mechanisms — paracetamol, NSAIDs, opioids, local anaesthetic and adjuvants — so lower doses of each give better relief with fewer opioid side effects. Pain must be scored at rest and on movement, and always reassessed after treatment.",
      "reasoningAr": "التسكين متعدد الوسائط يجمع آليات مختلفة — باراسيتامول ومضادات التهاب غير ستيرويدية وأفيونات ومخدر موضعي ومساعدات — فتعطي جرعات أقل من كلٍّ راحة أفضل وآثارًا أفيونية أقل. يجب تقييم الألم عند الراحة والحركة، وإعادة تقييمه دائمًا بعد العلاج.",
      "steps": [
        {
          "en": "Assess pain fully: site, character, radiation, relieving factors, at rest and on movement.",
          "ar": "قيّم الألم كاملًا: الموضع والطبيعة والانتشار وعوامل التخفيف، عند الراحة والحركة."
        },
        {
          "en": "Check sedation and respiratory rate before any further opioid; drowsiness is a warning sign.",
          "ar": "افحص التخدير ومعدل التنفس قبل أي أفيوني إضافي؛ النعاس علامة تحذير."
        },
        {
          "en": "Give the prescribed non-opioid components on schedule and time analgesia before physiotherapy.",
          "ar": "أعطِ المكونات غير الأفيونية الموصوفة في موعدها ووقّت التسكين قبل العلاج الطبيعي."
        },
        {
          "en": "Add non-drug measures: ice, elevation, positioning and reassurance; check any nerve block or catheter.",
          "ar": "أضف وسائل غير دوائية: ثلج ورفع ووضعية وطمأنينة؛ وافحص أي حصار عصب أو قسطرة."
        },
        {
          "en": "Reassess and document the response, and renegotiate the physiotherapy goal with him.",
          "ar": "أعد التقييم ووثّق الاستجابة، وأعد التفاوض على هدف العلاج الطبيعي معه."
        }
      ],
      "mistakes": [
        {
          "en": "Recording only the resting score and calling pain controlled.",
          "ar": "تسجيل درجة الراحة فقط واعتبار الألم مضبوطًا."
        },
        {
          "en": "Giving more opioid to a drowsy patient with a slow respiratory rate.",
          "ar": "إعطاء مزيد من الأفيوني لمريض نعسان بمعدل تنفس بطيء."
        },
        {
          "en": "Waiting until pain is severe before giving scheduled analgesia.",
          "ar": "الانتظار حتى يشتد الألم قبل إعطاء المسكن المجدول."
        }
      ],
      "escalate": [
        {
          "en": "Increasing drowsiness, slow or shallow breathing after opioids.",
          "ar": "زيادة النعاس أو تنفس بطيء أو سطحي بعد الأفيونات."
        },
        {
          "en": "Pain suddenly worsening out of proportion, suggesting a complication.",
          "ar": "تفاقم الألم فجأة بشكل غير متناسب، مما يوحي بمضاعفة."
        },
        {
          "en": "A block or catheter site with redness, leakage or new weakness.",
          "ar": "موضع حصار أو قسطرة به احمرار أو تسرب أو ضعف جديد."
        }
      ],
      "selfCheck": [
        {
          "q": "Why combine several analgesic classes?",
          "qAr": "لماذا نجمع عدة فئات مسكنة؟",
          "a": "Different mechanisms allow lower doses and fewer opioid effects.",
          "aAr": "آليات مختلفة تسمح بجرعات أقل وآثار أفيونية أقل."
        },
        {
          "q": "How should postoperative pain be scored?",
          "qAr": "كيف يجب تقييم ألم ما بعد الجراحة؟",
          "a": "At rest and on movement, then reassessed after treatment.",
          "aAr": "عند الراحة والحركة، ثم إعادة التقييم بعد العلاج."
        }
      ]
    }
  },
  "NV-L15-014": {
    "caseStudy": {
      "patient": "Mrs Quinn asks why her breast lump, present for years, is now called malignant while her neighbour's similar lump was 'only benign'.",
      "patientAr": "تسأل السيدة كوين لماذا كتلة ثديها الموجودة منذ سنوات تُسمى الآن خبيثة بينما كتلة جارتها المشابهة كانت «حميدة فقط».",
      "vitals": [
        {
          "label": "Lump",
          "labelAr": "الكتلة",
          "value": "hard, fixed, irregular"
        },
        {
          "label": "Lymph nodes",
          "labelAr": "العقد اللمفية",
          "value": "palpable in axilla"
        },
        {
          "label": "General",
          "labelAr": "الحالة العامة",
          "value": "weight loss reported"
        }
      ],
      "reasoningEn": "Cancer begins with DNA damage in a single cell; initiators mutate and promoters encourage multiplication, and several mutations accumulate over years. The hallmarks — uncontrolled growth, resistance to death, angiogenesis and invasion — are what separate malignant from benign, and metastasis travels via lymphatics, blood and seeding.",
      "reasoningAr": "يبدأ السرطان بتلف الحمض النووي في خلية واحدة؛ البادئات تُحدث طفرات والمحفزات تشجع التكاثر، وتتراكم عدة طفرات عبر سنوات. السمات المميزة — النمو غير المضبوط ومقاومة الموت وتكوين الأوعية والغزو — هي ما يفرق الخبيث عن الحميد، والانتشار يسافر عبر اللمف والدم والبذر.",
      "steps": [
        {
          "en": "Explain in plain words the difference: benign growths stay local; malignant ones invade and can spread.",
          "ar": "اشرح بكلمات بسيطة الفرق: النمو الحميد يبقى موضعيًا؛ والخبيث يغزو وقد ينتشر."
        },
        {
          "en": "Connect her findings — fixation and nodes — to invasion and lymphatic spread without over-promising detail.",
          "ar": "اربط نتائجها — التثبيت والعقد — بالغزو والانتشار اللمفي دون وعود زائدة بالتفاصيل."
        },
        {
          "en": "Discuss risk factors and prevention honestly, avoiding blame for past exposures.",
          "ar": "ناقش عوامل الخطر والوقاية بصدق، متجنبًا اللوم على تعرضات سابقة."
        },
        {
          "en": "Explain that hallmarks explain targeted treatments, which the oncology team will discuss.",
          "ar": "اشرح أن السمات المميزة تفسر العلاجات الموجهة التي سيناقشها فريق الأورام."
        },
        {
          "en": "Check understanding with teach-back and offer written information and support contacts.",
          "ar": "تحقق من الفهم بإعادة الشرح واعرض معلومات مكتوبة وجهات دعم."
        }
      ],
      "mistakes": [
        {
          "en": "Telling her all lumps behave the same once removed.",
          "ar": "إخبارها أن كل الكتل تتصرف بالطريقة نفسها بعد الاستئصال."
        },
        {
          "en": "Using jargon like 'angiogenesis' without explaining it.",
          "ar": "استخدام مصطلحات مثل «تكوين الأوعية» دون شرحها."
        },
        {
          "en": "Blaming her lifestyle for the cancer.",
          "ar": "لوم نمط حياتها على السرطان."
        }
      ],
      "escalate": [
        {
          "en": "New symptoms suggesting spread: bone pain, breathlessness, jaundice.",
          "ar": "أعراض جديدة توحي بالانتشار: ألم عظام أو ضيق نفس أو يرقان."
        },
        {
          "en": "Distress or misunderstanding that blocks decisions about treatment.",
          "ar": "ضيق أو سوء فهم يعيق قرارات العلاج."
        },
        {
          "en": "Rapid change in the lump: ulceration, bleeding or severe pain.",
          "ar": "تغير سريع في الكتلة: تقرح أو نزيف أو ألم شديد."
        }
      ],
      "selfCheck": [
        {
          "q": "How does carcinogenesis start?",
          "qAr": "كيف يبدأ التسرطن؟",
          "a": "DNA damage in a single cell, with mutations accumulating over years.",
          "aAr": "تلف الحمض النووي في خلية واحدة، مع تراكم الطفرات عبر سنوات."
        },
        {
          "q": "By which routes does metastasis spread?",
          "qAr": "بأي طرق ينتشر النقائل؟",
          "a": "Lymphatics, blood and seeding.",
          "aAr": "اللمف والدم والبذر."
        }
      ]
    }
  },
  "NV-L15-015": {
    "caseStudy": {
      "patient": "Mr Farrell has just been told his colon cancer is 'T3 N1 M0, moderately differentiated' and asks whether that means it has spread everywhere.",
      "patientAr": "أُخبر السيد فاريل للتو أن سرطان القولون لديه «T3 N1 M0، متوسط التمايز» ويسأل عما إذا كان ذلك يعني أنه انتشر في كل مكان.",
      "vitals": [
        {
          "label": "Stage",
          "labelAr": "المرحلة",
          "value": "T3 N1 M0"
        },
        {
          "label": "Grade",
          "labelAr": "الدرجة",
          "value": "moderately differentiated"
        },
        {
          "label": "Imaging",
          "labelAr": "التصوير",
          "value": "no distant spread seen"
        }
      ],
      "reasoningEn": "T describes the tumour, N the nodes and M metastasis; the combination gives stage I to IV. Clinical stage is set before surgery and pathological stage after, grade runs from well to poorly differentiated, and receptors and mutations — not size alone — guide targeted therapy.",
      "reasoningAr": "حرف T يصف الورم وN العقد وM النقائل؛ والجمع بينها يعطي المرحلة من I إلى IV. المرحلة السريرية تُحدد قبل الجراحة والمرضية بعدها، والدرجة من جيد إلى ضعيف التمايز، والمستقبلات والطفرات — لا الحجم وحده — توجه العلاج الموجه.",
      "steps": [
        {
          "en": "Break the code down letter by letter in plain language and check what he heard.",
          "ar": "فكك الرمز حرفًا حرفًا بلغة بسيطة وتحقق مما سمعه."
        },
        {
          "en": "Explain M0 clearly: no distant metastasis found, while N1 means nearby nodes are involved.",
          "ar": "اشرح M0 بوضوح: لا نقائل بعيدة وُجدت، بينما N1 يعني إصابة عقد قريبة."
        },
        {
          "en": "Distinguish stage from grade, and clinical from pathological staging after surgery.",
          "ar": "ميّز المرحلة عن الدرجة، والمرحلة السريرية عن المرضية بعد الجراحة."
        },
        {
          "en": "Explain that tissue markers and mutations will help decide treatment, not size alone.",
          "ar": "اشرح أن علامات النسيج والطفرات ستساعد في قرار العلاج، لا الحجم وحده."
        },
        {
          "en": "Give written information, time for questions, and the specialist nurse contact.",
          "ar": "أعطِ معلومات مكتوبة ووقتًا للأسئلة وجهة اتصال الممرضة المتخصصة."
        }
      ],
      "mistakes": [
        {
          "en": "Translating T3 N1 M0 as 'stage three, so it is everywhere'.",
          "ar": "ترجمة T3 N1 M0 على أنها «مرحلة ثالثة، إذن في كل مكان»."
        },
        {
          "en": "Quoting survival figures you do not have for this individual.",
          "ar": "ذكر أرقام بقاء لا تملكها لهذا الفرد."
        },
        {
          "en": "Confusing grade with stage when explaining prognosis.",
          "ar": "الخلط بين الدرجة والمرحلة عند شرح المآل."
        }
      ],
      "escalate": [
        {
          "en": "Distress that prevents him absorbing the treatment plan.",
          "ar": "ضيق يمنعه من استيعاب خطة العلاج."
        },
        {
          "en": "New symptoms suggesting obstruction or bleeding from the tumour.",
          "ar": "أعراض جديدة توحي بانسداد أو نزيف من الورم."
        },
        {
          "en": "Pathology results that change the stage and plan after surgery.",
          "ar": "نتائج علم الأمراض التي تغيّر المرحلة والخطة بعد الجراحة."
        }
      ],
      "selfCheck": [
        {
          "q": "What do T, N and M stand for?",
          "qAr": "ماذا تعني T وN وM؟",
          "a": "Tumour, nodes and metastasis.",
          "aAr": "الورم والعقد والنقائل."
        },
        {
          "q": "What decides targeted therapy?",
          "qAr": "ما الذي يقرر العلاج الموجه؟",
          "a": "Receptors and mutations in the tissue, not size alone.",
          "aAr": "المستقبلات والطفرات في النسيج، لا الحجم وحده."
        }
      ]
    }
  },
  "NV-L15-016": {
    "caseStudy": {
      "patient": "A nurse is preparing to give intravenous chemotherapy on a busy unit; the prescription, blood results and identity band all need checking first.",
      "patientAr": "ممرضة تستعد لإعطاء علاج كيميائي وريدي في وحدة مزدحمة؛ الوصفة ونتائج الدم وسوار الهوية كلها تحتاج فحصًا أولًا.",
      "vitals": [
        {
          "label": "Blood counts",
          "labelAr": "تعداد الدم",
          "value": "checked, within limits"
        },
        {
          "label": "Intent",
          "labelAr": "الهدف",
          "value": "adjuvant"
        },
        {
          "label": "Access",
          "labelAr": "الوصول",
          "value": "peripheral cannula, patent"
        }
      ],
      "reasoningEn": "Chemotherapy kills rapidly dividing cells, including normal marrow, hair and gut, which explains the side-effect pattern. Intent may be curative, adjuvant, neoadjuvant or palliative, and safe handling — biological safety cabinet, full protective equipment, closed systems and luer-lock connections — protects staff and patient alike.",
      "reasoningAr": "العلاج الكيميائي يقتل الخلايا سريعة الانقسام، بما فيها النخاع والشعر والأمعاء الطبيعية، مما يفسر نمط الآثار الجانبية. الهدف قد يكون شافيًا أو مساعدًا أو قبل الجراحة أو تلطيفيًا، والتعامل الآمن — كابينة السلامة البيولوجية ومعدات الحماية الكاملة والأنظمة المغلقة ووصلات لوير-لوك — يحمي الطاقم والمريض معًا.",
      "steps": [
        {
          "en": "Verify patient identity with two identifiers, the drug, dose, route and current blood counts against the prescription.",
          "ar": "تحقق من هوية المريض بمعرّفين، والدواء والجرعة والطريق وتعداد الدم الحالي مقابل الوصفة."
        },
        {
          "en": "Confirm the treatment intent and consent, and that pre-medication and antiemetics are prescribed.",
          "ar": "تأكد من هدف العلاج والموافقة، وأن الأدوية التمهيدية ومضادات القيء موصوفة."
        },
        {
          "en": "Use full protective equipment and closed-system, luer-lock connections; no eating or cosmetics in the area.",
          "ar": "استخدم معدات الحماية الكاملة ووصلات النظام المغلق لوير-لوك؛ لا أكل ولا مستحضرات تجميل في المنطقة."
        },
        {
          "en": "Check cannula patency and watch the site throughout for pain, swelling or leakage.",
          "ar": "افحص سالكية القنية وراقب الموضع طوال الوقت بحثًا عن ألم أو تورم أو تسرب."
        },
        {
          "en": "Teach the patient expected effects and exactly when and how to seek help at home.",
          "ar": "علّم المريض الآثار المتوقعة ومتى وكيف يطلب المساعدة في المنزل بالضبط."
        }
      ],
      "mistakes": [
        {
          "en": "Preparing or giving cytotoxics without protective equipment because it is 'only a small dose'.",
          "ar": "تحضير أو إعطاء السامة للخلايا دون معدات حماية لأنها «جرعة صغيرة فقط»."
        },
        {
          "en": "Skipping the blood-count check to keep the unit on schedule.",
          "ar": "تخطي فحص تعداد الدم للحفاظ على جدول الوحدة."
        },
        {
          "en": "Allowing pregnant or breastfeeding staff to handle cytotoxics.",
          "ar": "السماح لموظفات حوامل أو مرضعات بالتعامل مع السامة للخلايا."
        }
      ],
      "escalate": [
        {
          "en": "Pain, swelling or leakage at the site suggesting extravasation.",
          "ar": "ألم أو تورم أو تسرب في الموضع يوحي بالتسرب خارج الوعاء."
        },
        {
          "en": "Any sign of hypersensitivity during the infusion.",
          "ar": "أي علامة فرط حساسية أثناء التسريب."
        },
        {
          "en": "Blood counts below the treatment threshold or fever before starting.",
          "ar": "تعداد دم دون حد العلاج أو حمى قبل البدء."
        }
      ],
      "selfCheck": [
        {
          "q": "Why does chemotherapy cause hair loss and mouth sores?",
          "qAr": "لماذا يسبب العلاج الكيميائي تساقط الشعر وتقرحات الفم؟",
          "a": "It kills rapidly dividing normal cells in hair and gut too.",
          "aAr": "لأنه يقتل الخلايا الطبيعية سريعة الانقسام في الشعر والأمعاء أيضًا."
        },
        {
          "q": "Who must not handle cytotoxics?",
          "qAr": "من يجب ألا يتعامل مع السامة للخلايا؟",
          "a": "Pregnant and breastfeeding staff.",
          "aAr": "الموظفات الحوامل والمرضعات."
        }
      ]
    }
  },
  "NV-L15-017": {
    "caseStudy": {
      "patient": "Nine days after chemotherapy Mrs Grant has mouth ulcers, nausea that returned after initial control, and a temperature at home.",
      "patientAr": "بعد تسعة أيام من العلاج الكيميائي، لدى السيدة غرانت تقرحات فم وغثيان عاد بعد ضبط أولي وحرارة في المنزل.",
      "vitals": [
        {
          "label": "Temperature",
          "labelAr": "درجة الحرارة",
          "value": "38.2 °C"
        },
        {
          "label": "Day of cycle",
          "labelAr": "يوم الدورة",
          "value": "day 9"
        },
        {
          "label": "Mouth",
          "labelAr": "الفم",
          "value": "ulcerated, painful"
        }
      ],
      "reasoningEn": "Nausea follows acute, delayed and anticipatory patterns and is prevented on schedule by combining antiemetic classes according to emetogenic risk. Neutrophils fall first around day 7–14, then platelets, then red cells, so fever of 38 °C or more with neutropenia is an emergency within the hour.",
      "reasoningAr": "الغثيان يتبع أنماطًا حادة ومتأخرة وتوقعية ويُمنع في موعده بجمع فئات مضادات القيء حسب خطر التقيؤ. العدلات تنخفض أولًا حول اليوم 7–14، ثم الصفائح، ثم خلايا الدم الحمراء، لذا الحمى 38° أو أكثر مع قلة العدلات طارئة خلال ساعة.",
      "steps": [
        {
          "en": "Treat the fever as possible febrile neutropenia: urgent assessment and the emergency pathway now.",
          "ar": "عامل الحمى كقلة عدلات حمّوية محتملة: تقييم عاجل ومسار الطوارئ الآن."
        },
        {
          "en": "Assess mouth, hydration, nausea pattern and any bleeding signs; avoid rectal temperatures.",
          "ar": "قيّم الفم والترطيب ونمط الغثيان وأي علامات نزيف؛ وتجنب قياس الحرارة شرجيًا."
        },
        {
          "en": "Review antiemetic timing: prevention on schedule works better than rescue after vomiting starts.",
          "ar": "راجع توقيت مضادات القيء: الوقاية في موعدها أفضل من الإنقاذ بعد بدء القيء."
        },
        {
          "en": "Start gentle mouth care and small, low-odour meals; relaxation techniques help anticipatory nausea.",
          "ar": "ابدأ عناية لطيفة بالفم ووجبات صغيرة قليلة الرائحة؛ وتقنيات الاسترخاء تساعد الغثيان التوقعي."
        },
        {
          "en": "Reinforce home teaching: thermometer use, the fever threshold, and the 24-hour contact number.",
          "ar": "عزّز تعليم المنزل: استخدام مقياس الحرارة وحد الحمى ورقم الاتصال على مدار الساعة."
        }
      ],
      "mistakes": [
        {
          "en": "Advising her to wait until morning to see if the fever settles.",
          "ar": "نصحها بالانتظار حتى الصباح لترى إن هدأت الحمى."
        },
        {
          "en": "Taking a rectal temperature in a neutropenic patient.",
          "ar": "قياس الحرارة شرجيًا لمريضة قليلة العدلات."
        },
        {
          "en": "Stopping antiemetics once the first day passes, ignoring delayed nausea.",
          "ar": "إيقاف مضادات القيء بعد مرور اليوم الأول، متجاهلًا الغثيان المتأخر."
        }
      ],
      "escalate": [
        {
          "en": "Fever 38 °C or more during the expected neutrophil nadir.",
          "ar": "حمى 38° أو أكثر أثناء أدنى نقطة متوقعة للعدلات."
        },
        {
          "en": "Bleeding gums, bruising or blood in urine suggesting low platelets.",
          "ar": "نزيف لثة أو كدمات أو دم في البول يوحي بانخفاض الصفائح."
        },
        {
          "en": "Unable to swallow fluids because of mucositis.",
          "ar": "عدم القدرة على بلع السوائل بسبب التهاب الغشاء المخاطي."
        }
      ],
      "selfCheck": [
        {
          "q": "Which blood cells fall first after chemotherapy?",
          "qAr": "أي خلايا دم تنخفض أولًا بعد العلاج الكيميائي؟",
          "a": "Neutrophils, around day 7–14, then platelets, then red cells.",
          "aAr": "العدلات، حول اليوم 7–14، ثم الصفائح، ثم خلايا الدم الحمراء."
        },
        {
          "q": "How is chemotherapy nausea best controlled?",
          "qAr": "كيف يُضبط غثيان العلاج الكيميائي على أفضل وجه؟",
          "a": "Prevented on schedule, combining classes by emetogenic risk.",
          "aAr": "بالوقاية في موعدها، وجمع الفئات حسب خطر التقيؤ."
        }
      ]
    }
  },
  "NV-L15-018": {
    "caseStudy": {
      "patient": "Mr Novak is midway through radiotherapy to the neck; the skin in the field is red and sore and he wants to apply his own scented cream and a heat pack.",
      "patientAr": "السيد نوفاك في منتصف علاج إشعاعي للرقبة؛ الجلد في المجال أحمر ومؤلم ويريد وضع كريمه المعطر وكمادة ساخنة.",
      "vitals": [
        {
          "label": "Skin in field",
          "labelAr": "الجلد في المجال",
          "value": "red, dry, sore"
        },
        {
          "label": "Swallowing",
          "labelAr": "البلع",
          "value": "painful"
        },
        {
          "label": "Weight",
          "labelAr": "الوزن",
          "value": "falling slowly"
        }
      ],
      "reasoningEn": "Radiotherapy damages DNA so cells cannot divide and acts locally, so side effects appear in the treated area. Fractionation spares normal tissue, external-beam patients are not radioactive, and skin in the field needs gentle washing, patting dry and only prescribed products.",
      "reasoningAr": "العلاج الإشعاعي يتلف الحمض النووي فلا تستطيع الخلايا الانقسام ويعمل موضعيًا، لذا تظهر الآثار في المنطقة المعالجة. التجزئة تحمي النسيج الطبيعي، ومرضى الحزمة الخارجية ليسوا مشعين، والجلد في المجال يحتاج غسلًا لطيفًا وتجفيفًا بالتربيت ومنتجات موصوفة فقط.",
      "steps": [
        {
          "en": "Assess the skin reaction and ask exactly what he has been applying.",
          "ar": "قيّم تفاعل الجلد واسأل عما يضعه بالضبط."
        },
        {
          "en": "Teach gentle washing, patting dry, never rubbing, and only prescribed products in the field.",
          "ar": "علّمه الغسل اللطيف والتجفيف بالتربيت وعدم الفرك أبدًا، والمنتجات الموصوفة فقط في المجال."
        },
        {
          "en": "Advise avoiding sun, heat, cold, tight clothing and tape on the treated skin.",
          "ar": "انصحه بتجنب الشمس والحرارة والبرودة والملابس الضيقة والشريط اللاصق على الجلد المعالج."
        },
        {
          "en": "Assess swallowing, nutrition and weight; involve dietetics and speech therapy early.",
          "ar": "قيّم البلع والتغذية والوزن؛ وأشرك أخصائيي التغذية والنطق مبكرًا."
        },
        {
          "en": "Reassure him he is not radioactive to family, and keep skin markers only as approved.",
          "ar": "طمئنه أنه ليس مشعًا لأسرته، وأبقِ علامات الجلد كما هي معتمدة فقط."
        }
      ],
      "mistakes": [
        {
          "en": "Letting him use scented cream and heat because they comfort him.",
          "ar": "تركه يستخدم كريمًا معطرًا وحرارة لأنها تريحه."
        },
        {
          "en": "Scrubbing the field clean or removing approved skin markers.",
          "ar": "فرك المجال لتنظيفه أو إزالة علامات الجلد المعتمدة."
        },
        {
          "en": "Applying adhesive tape dressings inside the treatment field.",
          "ar": "وضع ضمادات بشريط لاصق داخل مجال العلاج."
        }
      ],
      "escalate": [
        {
          "en": "Moist skin breakdown, weeping or signs of infection in the field.",
          "ar": "تفكك جلد رطب أو نضح أو علامات عدوى في المجال."
        },
        {
          "en": "Unable to swallow enough to stay hydrated.",
          "ar": "عدم القدرة على البلع بما يكفي للبقاء مرطبًا."
        },
        {
          "en": "Rapid weight loss or uncontrolled pain in the field.",
          "ar": "فقدان وزن سريع أو ألم غير مضبوط في المجال."
        }
      ],
      "selfCheck": [
        {
          "q": "Why do side effects stay in the treated area?",
          "qAr": "لماذا تبقى الآثار الجانبية في المنطقة المعالجة؟",
          "a": "Radiotherapy acts locally, damaging DNA where the beam is aimed.",
          "aAr": "العلاج الإشعاعي يعمل موضعيًا، ويدمر الحمض النووي حيث تُوجّه الحزمة."
        },
        {
          "q": "Is an external-beam patient radioactive?",
          "qAr": "هل مريض الحزمة الخارجية مشع؟",
          "a": "No; he can be close to family safely.",
          "aAr": "لا؛ يمكنه الاقتراب من الأسرة بأمان."
        }
      ]
    }
  },
  "NV-L15-019": {
    "caseStudy": {
      "patient": "A patient on chemotherapy phones the unit: temperature 38.4 °C once, feeling 'not too bad', neutrophils known to be very low.",
      "patientAr": "مريض على علاج كيميائي يتصل بالوحدة: الحرارة 38.4° مرة واحدة، ويشعر أنه «ليس سيئًا جدًا»، والعدلات معروفة بأنها منخفضة جدًا.",
      "vitals": [
        {
          "label": "Temperature",
          "labelAr": "درجة الحرارة",
          "value": "38.4 °C once"
        },
        {
          "label": "Neutrophils",
          "labelAr": "العدلات",
          "value": "below 0.5 ×10⁹/L"
        },
        {
          "label": "Appearance",
          "labelAr": "المظهر",
          "value": "looks deceptively well"
        }
      ],
      "reasoningEn": "Febrile neutropenia is fever of 38 °C sustained or 38.3 °C once with neutrophils under 0.5. With no inflammatory reserve a septic patient can look well, classic signs may be absent, and mortality rises with every hour of delay.",
      "reasoningAr": "قلة العدلات الحمّوية هي حمى 38° مستمرة أو 38.3° مرة واحدة مع عدلات دون 0.5. دون احتياطي التهابي قد يبدو مريض الإنتان بحالة جيدة، وقد تغيب العلامات الكلاسيكية، وترتفع الوفيات مع كل ساعة تأخير.",
      "steps": [
        {
          "en": "Tell him to come in immediately; do not advise waiting or taking antipyretics at home first.",
          "ar": "قل له أن يأتي فورًا؛ لا تنصحه بالانتظار أو أخذ خافضات حرارة في المنزل أولًا."
        },
        {
          "en": "On arrival: full observations including lactate, and search all sites for infection.",
          "ar": "عند الوصول: ملاحظات كاملة تشمل اللاكتات، وابحث في كل المواضع عن عدوى."
        },
        {
          "en": "Take blood cultures, then give empirical broad-spectrum antibiotics within one hour as prescribed.",
          "ar": "خذ مزارع دم، ثم أعطِ مضادات واسعة الطيف تجريبية خلال ساعة كما هو موصوف."
        },
        {
          "en": "Do not wait for results before treating; support fluids and oxygen as needed.",
          "ar": "لا تنتظر النتائج قبل العلاج؛ وادعم بالسوائل والأكسجين حسب الحاجة."
        },
        {
          "en": "Apply protective care: hand hygiene, isolation precautions per policy, and no rectal temperatures or suppositories.",
          "ar": "طبّق الرعاية الوقائية: نظافة اليدين واحتياطات العزل حسب السياسة، ولا حرارة شرجية ولا تحاميل."
        }
      ],
      "mistakes": [
        {
          "en": "Reassuring him because he sounds well on the phone.",
          "ar": "طمأنته لأنه يبدو بحالة جيدة على الهاتف."
        },
        {
          "en": "Waiting for culture results before the first antibiotic dose.",
          "ar": "انتظار نتائج المزرعة قبل جرعة المضاد الأولى."
        },
        {
          "en": "Masking the fever with antipyretics and reviewing tomorrow.",
          "ar": "إخفاء الحمى بخافضات ومراجعة الغد."
        }
      ],
      "escalate": [
        {
          "en": "Hypotension, rising lactate or confusion suggesting sepsis.",
          "ar": "انخفاض ضغط أو ارتفاع لاكتات أو تشوش يوحي بإنتان."
        },
        {
          "en": "Fever persisting or new rigors after antibiotics started.",
          "ar": "استمرار الحمى أو رعشات جديدة بعد بدء المضادات."
        },
        {
          "en": "A source found that needs urgent action, such as a line infection.",
          "ar": "مصدر وُجد يحتاج إجراء عاجلًا، مثل عدوى قسطرة."
        }
      ],
      "selfCheck": [
        {
          "q": "What defines febrile neutropenia?",
          "qAr": "ما تعريف قلة العدلات الحمّوية؟",
          "a": "Fever 38 °C sustained or 38.3 °C once, neutrophils under 0.5.",
          "aAr": "حمى 38° مستمرة أو 38.3° مرة واحدة، وعدلات دون 0.5."
        },
        {
          "q": "What is the one-hour rule?",
          "qAr": "ما قاعدة الساعة الواحدة؟",
          "a": "Cultures taken, then broad-spectrum antibiotics within one hour.",
          "aAr": "أخذ المزارع، ثم مضادات واسعة الطيف خلال ساعة."
        }
      ]
    }
  },
  "NV-L15-020": {
    "caseStudy": {
      "patient": "A young man starts treatment for a fast-growing lymphoma; by the next morning urine output has halved and bloods show rising potassium.",
      "patientAr": "شاب يبدأ علاج لمفوما سريعة النمو؛ بحلول صباح اليوم التالي انخفض إخراج البول إلى النصف وأظهرت التحاليل ارتفاع البوتاسيوم.",
      "vitals": [
        {
          "label": "Urine output",
          "labelAr": "إخراج البول",
          "value": "halved overnight"
        },
        {
          "label": "Potassium",
          "labelAr": "البوتاسيوم",
          "value": "rising"
        },
        {
          "label": "Calcium",
          "labelAr": "الكالسيوم",
          "value": "falling"
        }
      ],
      "reasoningEn": "Massive cell death after starting treatment for fast-growing tumours releases potassium, phosphate and uric acid while calcium falls, causing hyperkalaemia, hypocalcaemia and urate nephropathy. Urine output is the earliest warning, and prevention rests on hydration, allopurinol or rasburicase and strict monitoring.",
      "reasoningAr": "موت الخلايا الهائل بعد بدء علاج أورام سريعة النمو يطلق البوتاسيوم والفوسفات وحمض اليوريك بينما ينخفض الكالسيوم، مسببًا فرط بوتاسيوم ونقص كالسيوم واعتلال كلية باليورات. إخراج البول هو التحذير الأبكر، والوقاية تقوم على الترطيب والألوبيورينول أو الراسبوريكاز والمراقبة الصارمة.",
      "steps": [
        {
          "en": "Escalate immediately and start continuous cardiac monitoring for hyperkalaemia.",
          "ar": "صعّد فورًا وابدأ مراقبة قلب مستمرة لفرط البوتاسيوم."
        },
        {
          "en": "Maintain prescribed hydration and strict hourly urine-output measurement.",
          "ar": "حافظ على الترطيب الموصوف وقياس صارم لإخراج البول كل ساعة."
        },
        {
          "en": "Send repeat bloods as directed: potassium, phosphate, uric acid, calcium and renal function.",
          "ar": "أرسل تحاليل مكررة كما هو موجّه: بوتاسيوم وفوسفات وحمض يوريك وكالسيوم ووظائف كلى."
        },
        {
          "en": "Check whether rasburicase is prescribed and confirm no G6PD deficiency, where it is contraindicated.",
          "ar": "تحقق مما إذا كان الراسبوريكاز موصوفًا وأكّد غياب نقص G6PD، حيث يُمنع."
        },
        {
          "en": "Watch for muscle weakness, cramps, confusion or ECG changes and report at once.",
          "ar": "راقب ضعف العضلات والتشنجات والتشوش أو تغيرات تخطيط القلب وأبلغ فورًا."
        }
      ],
      "mistakes": [
        {
          "en": "Treating falling urine output as a fluid-chart error.",
          "ar": "معاملة انخفاض إخراج البول كخطأ في مخطط السوائل."
        },
        {
          "en": "Giving rasburicase without checking G6PD status.",
          "ar": "إعطاء الراسبوريكاز دون فحص حالة G6PD."
        },
        {
          "en": "Waiting for the next routine blood round while potassium climbs.",
          "ar": "انتظار جولة التحاليل الروتينية التالية بينما البوتاسيوم يتصاعد."
        }
      ],
      "escalate": [
        {
          "en": "ECG changes, arrhythmia or severe hyperkalaemia.",
          "ar": "تغيرات تخطيط قلب أو اضطراب نظم أو فرط بوتاسيوم شديد."
        },
        {
          "en": "Urine output continuing to fall despite hydration.",
          "ar": "استمرار انخفاض إخراج البول رغم الترطيب."
        },
        {
          "en": "Symptomatic hypocalcaemia: tetany, seizures or prolonged QT.",
          "ar": "نقص كالسيوم مصحوب بأعراض: تكزز أو نوبات أو إطالة QT."
        }
      ],
      "selfCheck": [
        {
          "q": "Which electrolytes rise and which falls in tumour lysis?",
          "qAr": "أي الشوارد ترتفع وأيها ينخفض في تحلل الورم؟",
          "a": "Potassium, phosphate and uric acid rise; calcium falls.",
          "aAr": "البوتاسيوم والفوسفات وحمض اليوريك ترتفع؛ والكالسيوم ينخفض."
        },
        {
          "q": "What is the earliest warning sign?",
          "qAr": "ما علامة التحذير الأبكر؟",
          "a": "Falling urine output.",
          "aAr": "انخفاض إخراج البول."
        }
      ]
    }
  },
  "NV-L15-021": {
    "caseStudy": {
      "patient": "Three weeks after her last immunotherapy infusion, Mrs Silva develops diarrhoea, a rash and new breathlessness.",
      "patientAr": "بعد ثلاثة أسابيع من آخر تسريب علاج مناعي، تصاب السيدة سيلفا بإسهال وطفح وضيق نفس جديد.",
      "vitals": [
        {
          "label": "Stools",
          "labelAr": "البراز",
          "value": "frequent, watery"
        },
        {
          "label": "Skin",
          "labelAr": "الجلد",
          "value": "widespread rash"
        },
        {
          "label": "Oxygen saturation",
          "labelAr": "تشبع الأكسجين",
          "value": "93% on air"
        }
      ],
      "reasoningEn": "Targeted therapy needs a matching molecular marker, while immunotherapy releases immune brakes rather than attacking the tumour directly. Immune-related inflammation can affect any organ — rash, colitis, hepatitis, thyroiditis, hypophysitis, pneumonitis — and can start weeks to months later, even after treatment stops.",
      "reasoningAr": "العلاج الموجه يحتاج علامة جزيئية مطابقة، بينما العلاج المناعي يحرر مكابح المناعة بدل مهاجمة الورم مباشرة. الالتهاب المرتبط بالمناعة قد يصيب أي عضو — طفح والتهاب قولون والتهاب كبد والتهاب درقية والتهاب نخامية والتهاب رئة — وقد يبدأ بعد أسابيع إلى أشهر، حتى بعد توقف العلاج.",
      "steps": [
        {
          "en": "Treat this as a possible immune-related adverse event and contact the oncology team the same day.",
          "ar": "عامل هذا كحدث ضار محتمل مرتبط بالمناعة واتصل بفريق الأورام في اليوم نفسه."
        },
        {
          "en": "Assess hydration, stool frequency and blood, skin extent, breathing and saturation.",
          "ar": "قيّم الترطيب وتكرار البراز والدم ومدى الجلد والتنفس والتشبع."
        },
        {
          "en": "Check her immunotherapy alert card and document the drug and last infusion date.",
          "ar": "افحص بطاقة تنبيه العلاج المناعي ووثّق الدواء وتاريخ آخر تسريب."
        },
        {
          "en": "Prepare for bloods and prescribed steroids; early recognition prevents permanent harm.",
          "ar": "استعد لتحاليل وستيرويدات موصوفة؛ التعرف المبكر يمنع ضررًا دائمًا."
        },
        {
          "en": "Teach her that new symptoms months later still need reporting, even off treatment.",
          "ar": "علّمها أن الأعراض الجديدة بعد أشهر ما تزال تحتاج إبلاغًا، حتى بعد توقف العلاج."
        }
      ],
      "mistakes": [
        {
          "en": "Dismissing symptoms because treatment finished weeks ago.",
          "ar": "تجاهل الأعراض لأن العلاج انتهى قبل أسابيع."
        },
        {
          "en": "Treating diarrhoea as simple gastroenteritis without telling oncology.",
          "ar": "معاملة الإسهال كالتهاب معدة بسيط دون إخبار الأورام."
        },
        {
          "en": "Stopping steroids abruptly once she feels better.",
          "ar": "إيقاف الستيرويدات فجأة بمجرد شعورها بالتحسن."
        }
      ],
      "escalate": [
        {
          "en": "Bloody diarrhoea, severe abdominal pain or dehydration.",
          "ar": "إسهال دموي أو ألم بطن شديد أو جفاف."
        },
        {
          "en": "Breathlessness worsening or saturation falling: possible pneumonitis.",
          "ar": "تفاقم ضيق النفس أو هبوط التشبع: التهاب رئة محتمل."
        },
        {
          "en": "Severe headache, visual change or collapse suggesting hypophysitis.",
          "ar": "صداع شديد أو تغير رؤية أو انهيار يوحي بالتهاب نخامية."
        }
      ],
      "selfCheck": [
        {
          "q": "How does immunotherapy differ from chemotherapy?",
          "qAr": "كيف يختلف العلاج المناعي عن الكيميائي؟",
          "a": "It releases immune brakes rather than attacking the tumour directly.",
          "aAr": "يحرر مكابح المناعة بدل مهاجمة الورم مباشرة."
        },
        {
          "q": "When can immune-related events appear?",
          "qAr": "متى قد تظهر الأحداث المرتبطة بالمناعة؟",
          "a": "Weeks to months later, even after treatment stops.",
          "aAr": "بعد أسابيع إلى أشهر، حتى بعد توقف العلاج."
        }
      ]
    }
  },
  "NV-L15-022": {
    "caseStudy": {
      "patient": "Mr Ahmed, newly diagnosed with advanced heart failure, is referred to palliative care and fears it means 'giving up' on treatment.",
      "patientAr": "السيد أحمد، شُخّص حديثًا بفشل قلب متقدم، أُحيل إلى الرعاية التلطيفية ويخشى أن يعني ذلك «الاستسلام» عن العلاج.",
      "vitals": [
        {
          "label": "Breathlessness",
          "labelAr": "ضيق النفس",
          "value": "on minimal exertion"
        },
        {
          "label": "Sleep",
          "labelAr": "النوم",
          "value": "poor, anxious"
        },
        {
          "label": "Function",
          "labelAr": "الوظيفة",
          "value": "needs help washing"
        }
      ],
      "reasoningEn": "Palliative care improves quality of life through symptom control and support; it is not the same as end-of-life care, can start at diagnosis, and is compatible with curative treatment. Assessment is physical, functional, psychological, social and spiritual, starting from what matters most to the patient.",
      "reasoningAr": "الرعاية التلطيفية تحسّن جودة الحياة عبر ضبط الأعراض والدعم؛ وهي ليست رعاية نهاية الحياة، ويمكن أن تبدأ عند التشخيص، وتتوافق مع العلاج الشافي. التقييم جسدي ووظيفي ونفسي واجتماعي وروحي، بدءًا مما يهم المريض أكثر.",
      "steps": [
        {
          "en": "Correct the misconception gently: palliative care runs alongside his heart-failure treatment.",
          "ar": "صحّح سوء الفهم بلطف: الرعاية التلطيفية تسير جنبًا إلى جنب مع علاج فشل القلب."
        },
        {
          "en": "Assess symptoms, function, mood, social support and spiritual concerns, not pain alone.",
          "ar": "قيّم الأعراض والوظيفة والمزاج والدعم الاجتماعي والمخاوف الروحية، لا الألم وحده."
        },
        {
          "en": "Ask what matters most to him and set goals around that answer.",
          "ar": "اسأله عما يهمه أكثر وضع أهدافًا حول تلك الإجابة."
        },
        {
          "en": "Introduce the team roles — medical, nursing, therapy, social work, chaplaincy — and who to contact.",
          "ar": "عرّف بأدوار الفريق — الطبي والتمريضي والعلاجي والاجتماعي والروحي — وبمن يتصل."
        },
        {
          "en": "Reassess regularly, because priorities change as illness progresses.",
          "ar": "أعد التقييم بانتظام، لأن الأولويات تتغير مع تقدم المرض."
        }
      ],
      "mistakes": [
        {
          "en": "Presenting palliative care as what happens when 'nothing more can be done'.",
          "ar": "تقديم الرعاية التلطيفية كما يحدث عندما «لا شيء آخر يمكن فعله»."
        },
        {
          "en": "Assessing pain only and missing breathlessness, fear and family strain.",
          "ar": "تقييم الألم فقط وتفويت ضيق النفس والخوف وضغط الأسرة."
        },
        {
          "en": "Setting goals for him instead of with him.",
          "ar": "وضع أهداف له بدلًا من معه."
        }
      ],
      "escalate": [
        {
          "en": "Uncontrolled symptoms despite first-line measures.",
          "ar": "أعراض غير مضبوطة رغم إجراءات الخط الأول."
        },
        {
          "en": "Rapid functional decline or repeated admissions.",
          "ar": "تدهور وظيفي سريع أو دخول متكرر."
        },
        {
          "en": "Existential distress or family conflict about goals of care.",
          "ar": "ضيق وجودي أو خلاف أسري حول أهداف الرعاية."
        }
      ],
      "selfCheck": [
        {
          "q": "When can palliative care start?",
          "qAr": "متى يمكن أن تبدأ الرعاية التلطيفية؟",
          "a": "At diagnosis, alongside curative treatment.",
          "aAr": "عند التشخيص، جنبًا إلى جنب مع العلاج الشافي."
        },
        {
          "q": "What does palliative assessment cover?",
          "qAr": "ماذا يشمل التقييم التلطيفي؟",
          "a": "Physical, functional, psychological, social and spiritual domains.",
          "aAr": "المجالات الجسدية والوظيفية والنفسية والاجتماعية والروحية."
        }
      ]
    }
  },
  "NV-L15-023": {
    "caseStudy": {
      "patient": "In her last days, Mrs Byrne is breathless and restless, cannot swallow tablets, and her family is distressed by noisy secretions.",
      "patientAr": "في أيامها الأخيرة، السيدة بيرن ضيقة النفس وقلقة، لا تستطيع بلع الأقراص، وأسرتها منزعجة من إفرازات صاخبة.",
      "vitals": [
        {
          "label": "Breathing",
          "labelAr": "التنفس",
          "value": "laboured, anxious"
        },
        {
          "label": "Swallowing",
          "labelAr": "البلع",
          "value": "unable to take tablets"
        },
        {
          "label": "Secretions",
          "labelAr": "الإفرازات",
          "value": "audible rattling"
        }
      ],
      "reasoningEn": "At the end of life the route must match what the patient can use, medicines are given regularly and reassessed with behavioural scales, and the intention is comfort, not hastening death — the double effect. Low-dose opioids reduce air hunger, a fan and upright position help, and oxygen is only for hypoxia.",
      "reasoningAr": "في نهاية الحياة يجب أن يناسب الطريق ما تستطيع المريضة استخدامه، وتُعطى الأدوية بانتظام ويُعاد تقييمها بمقاييس سلوكية، والنية هي الراحة لا تعجيل الموت — الأثر المزدوج. الأفيونات منخفضة الجرعة تقلل جوع الهواء، والمروحة والوضع المنتصب يساعدان، والأكسجين لنقص الأكسجة فقط.",
      "steps": [
        {
          "en": "Assess pain and breathlessness with behavioural cues, since she cannot self-report reliably.",
          "ar": "قيّم الألم وضيق النفس بعلامات سلوكية، إذ لا تستطيع الإبلاغ بنفسها بموثوقية."
        },
        {
          "en": "Switch prescribed symptom medicines to a route she can use, given regularly, not only when distress peaks.",
          "ar": "حوّل أدوية الأعراض الموصوفة إلى طريق تستطيع استخدامه، تُعطى بانتظام لا عند ذروة الضيق فقط."
        },
        {
          "en": "Use a fan, cool air, upright positioning and calm presence for breathlessness; oxygen only if hypoxic.",
          "ar": "استخدم مروحة وهواءً باردًا ووضعًا منتصبًا وحضورًا هادئًا لضيق النفس؛ والأكسجين عند نقص الأكسجة فقط."
        },
        {
          "en": "Explain the death rattle to the family: she is unlikely to be distressed by it, and repositioning helps.",
          "ar": "اشرح حشرجة الموت للأسرة: من غير المرجح أن تنزعج منها، وإعادة الوضعية تساعد."
        },
        {
          "en": "Reassess after each intervention and keep the family informed and present.",
          "ar": "أعد التقييم بعد كل تدخل وأبقِ الأسرة على اطلاع وحاضرة."
        }
      ],
      "mistakes": [
        {
          "en": "Continuing oral tablets she cannot swallow because the chart says oral.",
          "ar": "الاستمرار في أقراص فموية لا تستطيع بلعها لأن المخطط يقول فموي."
        },
        {
          "en": "Deep suctioning for secretions, which distresses without helping.",
          "ar": "الشفط العميق للإفرازات، الذي يزعج دون أن يساعد."
        },
        {
          "en": "Withholding opioids from fear of hastening death while she suffers air hunger.",
          "ar": "حجب الأفيونات خوفًا من تعجيل الموت بينما تعاني جوع الهواء."
        }
      ],
      "escalate": [
        {
          "en": "Restlessness or pain uncontrolled by prescribed measures.",
          "ar": "قلق أو ألم غير مضبوط بالإجراءات الموصوفة."
        },
        {
          "en": "Family distress or disagreement about the plan.",
          "ar": "ضيق الأسرة أو خلاف حول الخطة."
        },
        {
          "en": "New reversible cause suspected, such as urinary retention causing agitation.",
          "ar": "سبب قابل للعكس مشتبه جديد، مثل احتباس بول يسبب هياجًا."
        }
      ],
      "selfCheck": [
        {
          "q": "What is the double effect?",
          "qAr": "ما الأثر المزدوج؟",
          "a": "Intention is comfort, not hastening death, even if life might shorten.",
          "aAr": "النية هي الراحة لا تعجيل الموت، حتى لو قصرت الحياة."
        },
        {
          "q": "When is oxygen used for end-of-life breathlessness?",
          "qAr": "متى يُستخدم الأكسجين لضيق نفس نهاية الحياة؟",
          "a": "Only if the patient is hypoxic; fan and position help otherwise.",
          "aAr": "فقط إذا كانت المريضة ناقصة الأكسجة؛ وإلا تساعد المروحة والوضعية."
        }
      ]
    }
  },
  "NV-L15-024": {
    "caseStudy": {
      "patient": "A scan shows metastatic disease; the nurse is preparing the room and family before the doctor breaks the news to Mr Okafor.",
      "patientAr": "تُظهر أشعة مرضًا منتشرًا؛ الممرضة تجهّز الغرفة والأسرة قبل أن يبلغ الطبيب السيد أوكافور بالخبر.",
      "vitals": [
        {
          "label": "Setting",
          "labelAr": "المكان",
          "value": "private room booked"
        },
        {
          "label": "Family",
          "labelAr": "الأسرة",
          "value": "wife present"
        },
        {
          "label": "Patient knowledge",
          "labelAr": "معرفة المريض",
          "value": "expects 'a blockage'"
        }
      ],
      "reasoningEn": "Breaking bad news starts with finding out what the patient knows and wants to know, in privacy, sitting down, without interruptions and with time. A warning shot, then plain words, then a pause: do not fill silence or rush to reassurance.",
      "reasoningAr": "إبلاغ الأخبار السيئة يبدأ بمعرفة ما يعرفه المريض وما يريد معرفته، في خصوصية، جالسًا، دون مقاطعات ومع وقت كافٍ. طلقة تحذير، ثم كلمات بسيطة، ثم توقف: لا تملأ الصمت ولا تتسرع في الطمأنينة.",
      "steps": [
        {
          "en": "Prepare privacy, seating at the same level, tissues, water and no interruptions; invite who he wants present.",
          "ar": "جهّز الخصوصية ومقاعد على المستوى نفسه ومناديل وماء ودون مقاطعات؛ وادعُ من يريده حاضرًا."
        },
        {
          "en": "Find out what he already knows and how much detail he wants before the headline.",
          "ar": "اعرف ما يعرفه أصلًا وكم التفاصيل التي يريدها قبل العنوان الرئيسي."
        },
        {
          "en": "Support the warning shot and plain words, then pause and allow the reaction.",
          "ar": "ادعم طلقة التحذير والكلمات البسيطة، ثم توقف واسمح برد الفعل."
        },
        {
          "en": "Respond to emotion with empathy statements, not premature reassurance or statistics.",
          "ar": "استجب للعاطفة بعبارات تعاطف، لا بطمأنينة سابقة لأوانها أو إحصاءات."
        },
        {
          "en": "Summarise, agree next steps, give written information and a contact, and document the conversation.",
          "ar": "لخّص، واتفق على الخطوات التالية، وأعطِ معلومات مكتوبة وجهة اتصال، ووثّق المحادثة."
        }
      ],
      "mistakes": [
        {
          "en": "Giving the news in a corridor or standing over the patient.",
          "ar": "إعطاء الخبر في ممر أو واقفًا فوق المريض."
        },
        {
          "en": "Filling every silence with talk so emotion has no room.",
          "ar": "ملء كل صمت بالكلام فلا يبقى مكان للعاطفة."
        },
        {
          "en": "Saying 'everything will be fine' before he has reacted.",
          "ar": "قول «كل شيء سيكون بخير» قبل أن يتفاعل."
        }
      ],
      "escalate": [
        {
          "en": "The patient asks a direct question the team is avoiding.",
          "ar": "سؤال المريض سؤالًا مباشرًا يتجنبه الفريق."
        },
        {
          "en": "Family asking that the patient not be told, against his wishes.",
          "ar": "طلب الأسرة عدم إخبار المريض، ضد رغباته."
        },
        {
          "en": "Distress escalating to panic or a wish to leave against advice.",
          "ar": "تصاعد الضيق إلى ذعر أو رغبة في المغادرة ضد النصيحة."
        }
      ],
      "selfCheck": [
        {
          "q": "What comes before delivering the news?",
          "qAr": "ما الذي يسبق إبلاغ الخبر؟",
          "a": "Finding out what the patient knows and wants to know.",
          "aAr": "معرفة ما يعرفه المريض وما يريد معرفته."
        },
        {
          "q": "Why pause after the headline?",
          "qAr": "لماذا نتوقف بعد العنوان الرئيسي؟",
          "a": "To allow the reaction; silence is part of the conversation.",
          "aAr": "للسماح برد الفعل؛ الصمت جزء من المحادثة."
        }
      ]
    }
  },
  "NV-L15-025": {
    "caseStudy": {
      "patient": "Two weeks after her husband's death on the unit, Mrs Farrell returns to collect belongings, tearful and apologising for 'not coping'.",
      "patientAr": "بعد أسبوعين من وفاة زوجها في الوحدة، تعود السيدة فاريل لجمع الأغراض، دامعة وتعتذر عن «عدم التحمل».",
      "vitals": [
        {
          "label": "Time since death",
          "labelAr": "الوقت منذ الوفاة",
          "value": "two weeks"
        },
        {
          "label": "Sleep",
          "labelAr": "النوم",
          "value": "broken"
        },
        {
          "label": "Support",
          "labelAr": "الدعم",
          "value": "daughter nearby"
        }
      ],
      "reasoningEn": "Grief is a normal response, not an illness; anticipatory grief can be as intense as after death, and there are no fixed stages and no correct timetable. Presence matters more than words: say the name, acknowledge the loss, offer specific practical help and give written next steps.",
      "reasoningAr": "الحزن استجابة طبيعية لا مرض؛ والحزن الاستباقي قد يكون بشدة ما بعد الموت، ولا مراحل ثابتة ولا جدول صحيح. الحضور أهم من الكلمات: اذكر الاسم، واعترف بالفقد، واعرض مساعدة عملية محددة، وأعطِ خطوات تالية مكتوبة.",
      "steps": [
        {
          "en": "Sit with her privately, use her husband's name and acknowledge the loss directly.",
          "ar": "اجلس معها بخصوصية، واستخدم اسم زوجها واعترف بالفقد مباشرة."
        },
        {
          "en": "Normalise grief without a timetable and ask about cultural or faith practices that matter.",
          "ar": "طبّع الحزن دون جدول زمني واسأل عن الممارسات الثقافية أو الدينية المهمة."
        },
        {
          "en": "Offer specific practical help — belongings, paperwork, who to call — not vague offers.",
          "ar": "اعرض مساعدة عملية محددة — الأغراض والأوراق ومن تتصل به — لا عروضًا غامضة."
        },
        {
          "en": "Give written next steps and bereavement support contacts to take home.",
          "ar": "أعطِ خطوات تالية مكتوبة وجهات دعم الحداد لتأخذها للمنزل."
        },
        {
          "en": "Ask about sleep, appetite, support at home and any thoughts of harming herself.",
          "ar": "اسأل عن النوم والشهية والدعم في المنزل وأي أفكار لإيذاء نفسها."
        }
      ],
      "mistakes": [
        {
          "en": "Telling her she should be 'over the worst' by now.",
          "ar": "إخبارها أنها يجب أن تكون «تجاوزت الأسوأ» الآن."
        },
        {
          "en": "Avoiding his name for fear of upsetting her.",
          "ar": "تجنب اسمه خوفًا من إزعاجها."
        },
        {
          "en": "Saying 'let me know if you need anything' and leaving it there.",
          "ar": "قول «أخبريني إن احتجت شيئًا» وترك الأمر عند ذلك."
        }
      ],
      "escalate": [
        {
          "en": "Persistent inability to function, intense yearning or avoidance suggesting complicated grief.",
          "ar": "عجز مستمر عن الأداء أو شوق شديد أو تجنب يوحي بحزن معقد."
        },
        {
          "en": "Thoughts of self-harm or joining the deceased.",
          "ar": "أفكار إيذاء النفس أو اللحاق بالمتوفى."
        },
        {
          "en": "Children in the family showing distress that needs support.",
          "ar": "أطفال في الأسرة يُظهرون ضيقًا يحتاج دعمًا."
        }
      ],
      "selfCheck": [
        {
          "q": "Is grief an illness with fixed stages?",
          "qAr": "هل الحزن مرض بمراحل ثابتة؟",
          "a": "No; it is normal, with no fixed stages or timetable.",
          "aAr": "لا؛ إنه طبيعي، بلا مراحل ثابتة ولا جدول."
        },
        {
          "q": "What helps more than words?",
          "qAr": "ما الذي يساعد أكثر من الكلمات؟",
          "a": "Presence, saying the name, and specific practical help.",
          "aAr": "الحضور وذكر الاسم والمساعدة العملية المحددة."
        }
      ]
    }
  },
  "NV-L15-026": {
    "caseStudy": {
      "patient": "Mr Doyle, with advancing motor neurone disease, wants to record his wishes about ventilation and who should decide if he cannot.",
      "patientAr": "السيد دويل، المصاب بمرض عصبون حركي متقدم، يريد تسجيل رغباته حول التهوية ومن يقرر إذا لم يستطع.",
      "vitals": [
        {
          "label": "Capacity",
          "labelAr": "الأهلية",
          "value": "present, assessed"
        },
        {
          "label": "Speech",
          "labelAr": "النطق",
          "value": "slowing, still clear"
        },
        {
          "label": "Family",
          "labelAr": "الأسرة",
          "value": "wife and son involved"
        }
      ],
      "reasoningEn": "Advance care planning is a conversation about values, acceptable treatments and a substitute decision maker, applying when the person can no longer decide. It starts early and is revisited; capacity decides, family disagreement does not override it, and the substitute follows known wishes, then best interests.",
      "reasoningAr": "تخطيط الرعاية المسبق محادثة حول القيم والعلاجات المقبولة وصانع قرار بديل، تنطبق عندما لا يعود الشخص قادرًا على القرار. يبدأ مبكرًا ويُراجع؛ الأهلية تقرر، وخلاف الأسرة لا يتغلب عليها، والبديل يتبع الرغبات المعروفة ثم المصلحة الفضلى.",
      "steps": [
        {
          "en": "Start the conversation now while capacity and speech are clear; explore his values first.",
          "ar": "ابدأ المحادثة الآن بينما الأهلية والنطق واضحان؛ واستكشف قيمه أولًا."
        },
        {
          "en": "Discuss specific treatments — ventilation, resuscitation, hospital admission — in plain language.",
          "ar": "ناقش علاجات محددة — التهوية والإنعاش والدخول للمستشفى — بلغة بسيطة."
        },
        {
          "en": "Identify and document the substitute decision maker and the local legal form required.",
          "ar": "حدد ووثّق صانع القرار البديل والنموذج القانوني المحلي المطلوب."
        },
        {
          "en": "Share the plan, with his consent, with family and every team likely to be involved.",
          "ar": "شارك الخطة، بموافقته، مع الأسرة وكل فريق يحتمل إشراكه."
        },
        {
          "en": "Revisit the plan as health changes; wishes recorded once are not frozen forever.",
          "ar": "راجع الخطة مع تغير الصحة؛ الرغبات المسجلة مرة ليست مجمدة للأبد."
        }
      ],
      "mistakes": [
        {
          "en": "Waiting until he cannot communicate to ask his wishes.",
          "ar": "الانتظار حتى لا يستطيع التواصل لسؤاله عن رغباته."
        },
        {
          "en": "Letting family disagreement override his capacitous decision.",
          "ar": "ترك خلاف الأسرة يتغلب على قراره وهو ذو أهلية."
        },
        {
          "en": "Recording 'not for resuscitation' with no conversation about values.",
          "ar": "تسجيل «لا إنعاش» دون محادثة حول القيم."
        }
      ],
      "escalate": [
        {
          "en": "Capacity becoming doubtful and needing formal assessment.",
          "ar": "أصبحت الأهلية مشكوكًا فيها وتحتاج تقييمًا رسميًا."
        },
        {
          "en": "A crisis admission where the plan cannot be found.",
          "ar": "دخول طارئ حيث لا يمكن العثور على الخطة."
        },
        {
          "en": "Substitute decision maker and team disagreeing about his known wishes.",
          "ar": "خلاف صانع القرار البديل والفريق حول رغباته المعروفة."
        }
      ],
      "selfCheck": [
        {
          "q": "When does an advance care plan apply?",
          "qAr": "متى تنطبق خطة الرعاية المسبقة؟",
          "a": "When the person can no longer decide for themselves.",
          "aAr": "عندما لا يعود الشخص قادرًا على القرار لنفسه."
        },
        {
          "q": "How does a substitute decide?",
          "qAr": "كيف يقرر البديل؟",
          "a": "By the person's known wishes first, then best interests.",
          "aAr": "برغبات الشخص المعروفة أولًا، ثم المصلحة الفضلى."
        }
      ]
    }
  },
  "NV-L15-027": {
    "caseStudy": {
      "patient": "After a hip fracture, Mrs Costa's goal is to walk to her garden again; the team must turn therapy into all-day practice.",
      "patientAr": "بعد كسر ورك، هدف السيدة كوستا المشي إلى حديقتها مجددًا؛ يجب على الفريق تحويل العلاج إلى ممارسة طوال اليوم.",
      "vitals": [
        {
          "label": "Mobility",
          "labelAr": "الحركة",
          "value": "frame, short distances"
        },
        {
          "label": "Pain",
          "labelAr": "الألم",
          "value": "controlled on movement"
        },
        {
          "label": "Mood",
          "labelAr": "المزاج",
          "value": "low, frustrated"
        }
      ],
      "reasoningEn": "Rehabilitation aims for the best possible function in body, activity and participation — not rest and not only exercise. Goals are set with the patient and measurable, the multidisciplinary team shares the work, and the nurse reinforces therapy all day while detecting complications that block progress.",
      "reasoningAr": "التأهيل يهدف لأفضل وظيفة ممكنة في الجسم والنشاط والمشاركة — لا الراحة ولا التمرين فقط. الأهداف توضع مع المريضة وقابلة للقياس، والفريق متعدد التخصصات يتقاسم العمل، والممرضة تعزز العلاج طوال اليوم مع اكتشاف المضاعفات التي تعيق التقدم.",
      "steps": [
        {
          "en": "Agree a measurable goal with her — distance, aid, timeframe — tied to the garden.",
          "ar": "اتفق معها على هدف قابل للقياس — مسافة ووسيلة وإطار زمني — مرتبط بالحديقة."
        },
        {
          "en": "Build therapy into daily care: sitting out of bed, washing, dressing and walking to the toilet.",
          "ar": "ادمج العلاج في الرعاية اليومية: الجلوس خارج السرير والغسل واللبس والمشي إلى الحمام."
        },
        {
          "en": "Coordinate physiotherapy, occupational therapy, dietetics and medical review around one plan.",
          "ar": "نسّق العلاج الطبيعي والوظيفي والتغذية والمراجعة الطبية حول خطة واحدة."
        },
        {
          "en": "Watch mood and motivation; small wins recorded visibly sustain effort.",
          "ar": "راقب المزاج والدافعية؛ الانتصارات الصغيرة المسجلة بشكل ظاهر تدعم الجهد."
        },
        {
          "en": "Detect blockers early: pain, anaemia, infection, delirium or poor nutrition.",
          "ar": "اكتشف العوائق مبكرًا: الألم وفقر الدم والعدوى والهذيان أو سوء التغذية."
        }
      ],
      "mistakes": [
        {
          "en": "Keeping her in bed between therapy sessions 'to rest'.",
          "ar": "إبقاؤها في السرير بين جلسات العلاج «للراحة»."
        },
        {
          "en": "Setting goals about her without asking what matters to her.",
          "ar": "وضع أهداف عنها دون سؤالها عما يهمها."
        },
        {
          "en": "Doing everything for her because it is faster.",
          "ar": "فعل كل شيء لها لأنه أسرع."
        }
      ],
      "escalate": [
        {
          "en": "New confusion, fever or wound problems blocking progress.",
          "ar": "تشوش جديد أو حمى أو مشكلات جرح تعيق التقدم."
        },
        {
          "en": "Mood dropping to hopelessness or refusal to participate.",
          "ar": "هبوط المزاج إلى اليأس أو رفض المشاركة."
        },
        {
          "en": "Pain uncontrolled enough to stop mobilisation.",
          "ar": "ألم غير مضبوط بما يكفي لإيقاف الحركة."
        }
      ],
      "selfCheck": [
        {
          "q": "What is rehabilitation aiming for?",
          "qAr": "ما هدف التأهيل؟",
          "a": "Best possible function in body, activity and participation.",
          "aAr": "أفضل وظيفة ممكنة في الجسم والنشاط والمشاركة."
        },
        {
          "q": "What is the nurse's rehabilitation role?",
          "qAr": "ما دور الممرضة في التأهيل؟",
          "a": "Turning therapy into daily practice, all day.",
          "aAr": "تحويل العلاج إلى ممارسة يومية، طوال اليوم."
        }
      ]
    }
  },
  "NV-L15-028": {
    "caseStudy": {
      "patient": "Mr Walsh is two days post-stroke with a weak right arm, slurred speech and coughing when he sips water.",
      "patientAr": "السيد والش بعد يومين من سكتة دماغية بذراع يمنى ضعيفة وكلام متلعثم وسعال عندما يرتشف الماء.",
      "vitals": [
        {
          "label": "Swallowing",
          "labelAr": "البلع",
          "value": "coughing on sips"
        },
        {
          "label": "Right arm",
          "labelAr": "الذراع اليمنى",
          "value": "weak, unsupported"
        },
        {
          "label": "Speech",
          "labelAr": "الكلام",
          "value": "slurred but present"
        }
      ],
      "reasoningEn": "After stroke, support the affected arm and never pull it, encourage use of the affected side to prevent learned non-use, and mobilise early when safe. Swallowing is screened before oral intake — nil by mouth until assessed — with upright position, chin tuck and small spoonfuls, watching for coughing, wet voice or fever after eating.",
      "reasoningAr": "بعد السكتة، ادعم الذراع المصابة ولا تشدها أبدًا، وشجع استخدام الجانب المصاب لمنع عدم الاستخدام المتعلم، وحرّك مبكرًا عندما يكون آمنًا. يُفحص البلع قبل التناول الفموي — لا شيء بالفم حتى التقييم — مع وضع منتصب وثني الذقن وملاعق صغيرة، ومراقبة السعال والصوت الرطب أو الحمى بعد الأكل.",
      "steps": [
        {
          "en": "Stop oral intake and keep him nil by mouth until swallowing is screened and assessed.",
          "ar": "أوقف التناول الفموي وأبقِه صائمًا عن الفم حتى يُفحص البلع ويُقيّم."
        },
        {
          "en": "Support the weak arm on a pillow or trough; never pull it during transfers.",
          "ar": "ادعم الذراع الضعيفة على وسادة أو مجرى؛ ولا تشدها أبدًا أثناء النقل."
        },
        {
          "en": "Sit him upright and mobilise early when the team judges it safe.",
          "ar": "أجلسه منتصبًا وحرّكه مبكرًا عندما يرى الفريق ذلك آمنًا."
        },
        {
          "en": "When cleared, supervise meals: upright, chin tuck, small spoonfuls, unhurried.",
          "ar": "عند السماح، أشرف على الوجبات: منتصب وثني ذقن وملاعق صغيرة ودون عجلة."
        },
        {
          "en": "Use communication aids, involve speech therapy, and support mood and the carer.",
          "ar": "استخدم وسائل تواصل، وأشرك علاج النطق، وادعم المزاج ومقدم الرعاية."
        }
      ],
      "mistakes": [
        {
          "en": "Giving sips of water to 'test' swallowing before screening.",
          "ar": "إعطاء رشفات ماء «لاختبار» البلع قبل الفحص."
        },
        {
          "en": "Pulling the weak arm to help him stand.",
          "ar": "شد الذراع الضعيفة لمساعدته على الوقوف."
        },
        {
          "en": "Doing tasks with his strong side only, teaching learned non-use.",
          "ar": "أداء المهام بجانبه القوي فقط، مما يعلم عدم الاستخدام المتعلم."
        }
      ],
      "escalate": [
        {
          "en": "Coughing, wet voice or fever after eating: possible aspiration.",
          "ar": "سعال أو صوت رطب أو حمى بعد الأكل: شفط محتمل."
        },
        {
          "en": "Shoulder pain or swelling in the unsupported weak arm.",
          "ar": "ألم كتف أو تورم في الذراع الضعيفة غير المدعومة."
        },
        {
          "en": "Deteriorating consciousness or new weakness.",
          "ar": "تدهور الوعي أو ضعف جديد."
        }
      ],
      "selfCheck": [
        {
          "q": "What comes before any oral intake after stroke?",
          "qAr": "ما الذي يسبق أي تناول فموي بعد السكتة؟",
          "a": "Swallowing screening; nil by mouth until assessed.",
          "aAr": "فحص البلع؛ لا شيء بالفم حتى التقييم."
        },
        {
          "q": "Why encourage the affected side?",
          "qAr": "لماذا نشجع الجانب المصاب؟",
          "a": "To prevent learned non-use and rebuild function.",
          "aAr": "لمنع عدم الاستخدام المتعلم وإعادة بناء الوظيفة."
        }
      ]
    }
  },
  "NV-L15-029": {
    "caseStudy": {
      "patient": "Mrs Grant, recovering from a heart attack, is frightened to exercise and has not been referred to cardiac rehabilitation.",
      "patientAr": "السيدة غرانت، تتعافى من نوبة قلبية، خائفة من التمرين ولم تُحل إلى التأهيل القلبي.",
      "vitals": [
        {
          "label": "Exercise tolerance",
          "labelAr": "تحمل التمرين",
          "value": "low, fearful"
        },
        {
          "label": "Blood pressure",
          "labelAr": "ضغط الدم",
          "value": "138/82 mmHg"
        },
        {
          "label": "Mood",
          "labelAr": "المزاج",
          "value": "anxious, low"
        }
      ],
      "reasoningEn": "Cardiac rehabilitation combines supervised exercise with risk-factor management, education and psychological support, and reduces cardiovascular death and readmission. It is underused in women, older patients, remote dwellers and those with depression — exactly the patients who need referral most.",
      "reasoningAr": "التأهيل القلبي يجمع تمرينًا مشرفًا مع إدارة عوامل الخطر والتعليم والدعم النفسي، ويقلل الوفاة القلبية وإعادة الدخول. وهو قليل الاستخدام لدى النساء والمسنين وسكان المناطق النائية والمصابين بالاكتئاب — وهم بالضبط المرضى الأكثر حاجة للإحالة.",
      "steps": [
        {
          "en": "Refer her and explain what the programme includes, not exercise alone.",
          "ar": "أحِلها واشرح ما يشمله البرنامج، لا التمرين وحده."
        },
        {
          "en": "Prescribe exercise by frequency, intensity, time and type, with warm-up and cool-down.",
          "ar": "اصف التمرين بالتردد والشدة والوقت والنوع، مع إحماء وتهدئة."
        },
        {
          "en": "Set intensity from exercise testing or target heart rate and a Borg rating of 11–13.",
          "ar": "حدد الشدة من اختبار الجهد أو نبض القلب المستهدف وتقييم بورغ 11–13."
        },
        {
          "en": "Address risk factors, medicines understanding, mood, and questions about sex and work.",
          "ar": "عالج عوامل الخطر وفهم الأدوية والمزاج وأسئلة الجنس والعمل."
        },
        {
          "en": "Teach stop rules: chest pain, severe breathlessness, dizziness or abnormal blood-pressure fall.",
          "ar": "علّم قواعد التوقف: ألم صدر أو ضيق نفس شديد أو دوخة أو هبوط غير طبيعي لضغط الدم."
        }
      ],
      "mistakes": [
        {
          "en": "Advising complete rest at home to protect the heart.",
          "ar": "نصحها براحة تامة في المنزل لحماية القلب."
        },
        {
          "en": "Skipping referral because she is older and anxious.",
          "ar": "تخطي الإحالة لأنها أكبر سنًا وقلقة."
        },
        {
          "en": "Exercising without warm-up, cool-down or stop rules.",
          "ar": "التمرين دون إحماء أو تهدئة أو قواعد توقف."
        }
      ],
      "escalate": [
        {
          "en": "Chest pain or severe breathlessness during exercise.",
          "ar": "ألم صدر أو ضيق نفس شديد أثناء التمرين."
        },
        {
          "en": "Dizziness, palpitations or abnormal blood-pressure response.",
          "ar": "دوخة أو خفقان أو استجابة غير طبيعية لضغط الدم."
        },
        {
          "en": "Depression deepening or refusal to attend.",
          "ar": "تعمق الاكتئاب أو رفض الحضور."
        }
      ],
      "selfCheck": [
        {
          "q": "What does cardiac rehabilitation include besides exercise?",
          "qAr": "ماذا يشمل التأهيل القلبي غير التمرين؟",
          "a": "Risk-factor management, education and psychological support.",
          "aAr": "إدارة عوامل الخطر والتعليم والدعم النفسي."
        },
        {
          "q": "What Borg range guides intensity?",
          "qAr": "ما نطاق بورغ الذي يوجه الشدة؟",
          "a": "11–13, fairly light to somewhat hard.",
          "aAr": "11–13، خفيف إلى حد ما إلى صعب بعض الشيء."
        }
      ]
    }
  },
  "NV-L15-030": {
    "caseStudy": {
      "patient": "Mr Petrov with COPD avoids walking because breathlessness frightens him, and has never been offered pulmonary rehabilitation.",
      "patientAr": "السيد بتروف المصاب بمرض انسداد رئوي مزمن يتجنب المشي لأن ضيق النفس يخيفه، ولم يُعرض عليه التأهيل الرئوي أبدًا.",
      "vitals": [
        {
          "label": "Breathlessness",
          "labelAr": "ضيق النفس",
          "value": "on dressing"
        },
        {
          "label": "Oxygen saturation",
          "labelAr": "تشبع الأكسجين",
          "value": "92% on air"
        },
        {
          "label": "Activity",
          "labelAr": "النشاط",
          "value": "mostly seated"
        }
      ],
      "reasoningEn": "Pulmonary rehabilitation helps COPD, interstitial disease, bronchiectasis and perioperative lung surgery patients, improving breathlessness and capacity even without change in lung function. Under-referral is the main barrier, and pacing replaces avoidance.",
      "reasoningAr": "التأهيل الرئوي يساعد مرضى الانسداد الرئوي المزمن والمرض الخلالي وتوسع القصبات وجراحة الرئة حول العملية، ويحسّن ضيق النفس والقدرة حتى دون تغير وظائف الرئة. قلة الإحالة هي العائق الرئيسي، وتنظيم الجهد يحل محل التجنب.",
      "steps": [
        {
          "en": "Refer him and explain benefits honestly: less breathlessness, more capacity, same lungs.",
          "ar": "أحِله واشرح الفوائد بصدق: ضيق نفس أقل وقدرة أكثر ورئتان كما هما."
        },
        {
          "en": "Teach pursed-lip breathing, which slows expiration and reduces air trapping.",
          "ar": "علّمه التنفس بشفاه مضمومة، الذي يبطئ الزفير ويقلل احتباس الهواء."
        },
        {
          "en": "Practise positions of ease and diaphragmatic breathing for episodes of breathlessness.",
          "ar": "درّبه على أوضاع الراحة والتنفس الحجابي لنوبات ضيق النفس."
        },
        {
          "en": "Build graded exercise with pacing and airway clearance instead of avoidance.",
          "ar": "ابنِ تمرينًا متدرجًا مع تنظيم الجهد وتنظيف مجرى الهواء بدل التجنب."
        },
        {
          "en": "Agree a self-management plan for exacerbations, inhalers and when to seek help.",
          "ar": "اتفق على خطة إدارة ذاتية للنوبات التفاقمية والبخاخات ومتى يطلب المساعدة."
        }
      ],
      "mistakes": [
        {
          "en": "Advising him to avoid exertion so he never gets breathless.",
          "ar": "نصحه بتجنب الجهد حتى لا يضيق نفسه أبدًا."
        },
        {
          "en": "Promising rehabilitation will restore normal lung function.",
          "ar": "الوعد بأن التأهيل سيعيد وظائف الرئة طبيعية."
        },
        {
          "en": "Never referring because his lung function is 'too bad to benefit'.",
          "ar": "عدم الإحالة أبدًا لأن وظائف رئته «سيئة جدًا للاستفادة»."
        }
      ],
      "escalate": [
        {
          "en": "Breathlessness suddenly worse with fever or purulent sputum: exacerbation.",
          "ar": "تفاقم ضيق النفس فجأة مع حمى أو بلغم قيحي: نوبة تفاقمية."
        },
        {
          "en": "Saturation falling or drowsiness suggesting carbon dioxide retention.",
          "ar": "هبوط التشبع أو نعاس يوحي باحتباس ثاني أكسيد الكربون."
        },
        {
          "en": "Chest pain or coughing blood during exercise.",
          "ar": "ألم صدر أو سعال دم أثناء التمرين."
        }
      ],
      "selfCheck": [
        {
          "q": "Does pulmonary rehabilitation improve lung function?",
          "qAr": "هل يحسّن التأهيل الرئوي وظائف الرئة؟",
          "a": "It improves breathlessness and capacity even without changing lung function.",
          "aAr": "يحسّن ضيق النفس والقدرة حتى دون تغيير وظائف الرئة."
        },
        {
          "q": "What does pursed-lip breathing do?",
          "qAr": "ماذا يفعل التنفس بشفاه مضمومة؟",
          "a": "Slows expiration and reduces air trapping.",
          "aAr": "يبّطئ الزفير ويقلل احتباس الهواء."
        }
      ]
    }
  },
  "NV-L15-031": {
    "caseStudy": {
      "patient": "Mrs Silva with heart failure and diabetes says she 'just does what the doctor says' but cannot explain her daily weights or sick-day plan.",
      "patientAr": "السيدة سيلفا المصابة بفشل قلب وسكري تقول إنها «تفعل ما يقوله الطبيب فقط» لكنها لا تستطيع شرح أوزانها اليومية أو خطة أيام المرض.",
      "vitals": [
        {
          "label": "Daily weights",
          "labelAr": "الأوزان اليومية",
          "value": "not recorded"
        },
        {
          "label": "Understanding",
          "labelAr": "الفهم",
          "value": "cannot teach back"
        },
        {
          "label": "Confidence",
          "labelAr": "الثقة",
          "value": "low"
        }
      ],
      "reasoningEn": "Self-management is the daily decisions between appointments, not just compliance; it needs knowledge, skills, confidence and a written plan. Coaching beats instructing: motivational interviewing explores the patient's own reasons, one specific goal at a time, with teach-back and a contact number.",
      "reasoningAr": "الإدارة الذاتية هي القرارات اليومية بين المواعيد، لا الامتثال فقط؛ وتحتاج معرفة ومهارات وثقة وخطة مكتوبة. التدريب يتفوق على التعليمات: المقابلة التحفيزية تستكشف أسباب المريضة نفسها، وهدف محدد واحد في كل مرة، مع إعادة الشرح ورقم اتصال.",
      "steps": [
        {
          "en": "Explore her own reasons for staying well and what gets in the way, without lecturing.",
          "ar": "استكشف أسبابها هي للبقاء بصحة جيدة وما يعيقها، دون محاضرة."
        },
        {
          "en": "Agree one specific goal — daily weights each morning — with a plan and rehearsal.",
          "ar": "اتفق على هدف محدد واحد — أوزان يومية كل صباح — مع خطة وتدريب."
        },
        {
          "en": "Use teach-back for the sick-day plan and correct gaps kindly.",
          "ar": "استخدم إعادة الشرح لخطة أيام المرض وصحّح الفجوات بلطف."
        },
        {
          "en": "Give a written plan with thresholds for action and a contact number, in her language.",
          "ar": "أعطِ خطة مكتوبة بحدود للإجراء ورقم اتصال، بلغتها."
        },
        {
          "en": "Check health-literacy and access barriers: scales, cost, transport, reading.",
          "ar": "افحص عوائق الثقافة الصحية والوصول: الميزان والتكلفة والنقل والقراءة."
        }
      ],
      "mistakes": [
        {
          "en": "Handing over leaflets and calling it self-management education.",
          "ar": "تسليم منشورات وتسمية ذلك تعليم إدارة ذاتية."
        },
        {
          "en": "Setting five goals at once so none is achieved.",
          "ar": "وضع خمسة أهداف دفعة واحدة فلا يتحقق أي منها."
        },
        {
          "en": "Blaming 'non-compliance' without checking understanding or access.",
          "ar": "لوم «عدم الامتثال» دون فحص الفهم أو الوصول."
        }
      ],
      "escalate": [
        {
          "en": "Weight gain, breathlessness or swelling suggesting decompensation.",
          "ar": "زيادة وزن أو ضيق نفس أو تورم يوحي بتدهور التعويض."
        },
        {
          "en": "Unable to follow the plan because of cost, cognition or no support.",
          "ar": "عدم القدرة على اتباع الخطة بسبب التكلفة أو الإدراك أو غياب الدعم."
        },
        {
          "en": "Repeated admissions showing the plan is not working.",
          "ar": "دخول متكرر يُظهر أن الخطة لا تعمل."
        }
      ],
      "selfCheck": [
        {
          "q": "What is self-management, beyond compliance?",
          "qAr": "ما الإدارة الذاتية، بما يتجاوز الامتثال؟",
          "a": "Daily decisions between appointments, with knowledge, skills, confidence and a plan.",
          "aAr": "قرارات يومية بين المواعيد، بمعرفة ومهارات وثقة وخطة."
        },
        {
          "q": "Why one goal at a time?",
          "qAr": "لماذا هدف واحد في كل مرة؟",
          "a": "Specific, rehearsed goals build confidence and success.",
          "aAr": "الأهداف المحددة المتدرب عليها تبني الثقة والنجاح."
        }
      ]
    }
  },
  "NV-L15-032": {
    "caseStudy": {
      "patient": "Mr Osei, 78 and frail with diabetes, is found sweaty, trembling and confused; his glucose meter reads below 4 mmol/L.",
      "patientAr": "السيد أوسي، 78 سنة وواهن ومصاب بالسكري، وُجد متعرقًا ومرتجفًا ومشوشًا؛ جهاز الجلوكوز لديه يقرأ دون 4 مليمول/لتر.",
      "vitals": [
        {
          "label": "Blood glucose",
          "labelAr": "جلوكوز الدم",
          "value": "below 4 mmol/L"
        },
        {
          "label": "Signs",
          "labelAr": "العلامات",
          "value": "sweating, tremor, confusion"
        },
        {
          "label": "Swallowing",
          "labelAr": "البلع",
          "value": "able to swallow"
        }
      ],
      "reasoningEn": "Diabetes self-management covers medicines, monitoring, food, activity, foot checks and sick-day rules, with targets individualised and higher in frail older people. Hypoglycaemia below 4 mmol/L causes sweating, tremor, confusion and seizures, and technique is checked by observation, not by asking.",
      "reasoningAr": "إدارة السكري الذاتية تشمل الأدوية والمراقبة والطعام والنشاط وفحص القدمين وقواعد أيام المرض، بأهداف فردية وأعلى لدى المسنين الواهنين. انخفاض الجلوكوز دون 4 مليمول/لتر يسبب تعرقًا وارتجافًا وتشوشًا ونوبات، وتُفحص التقنية بالملاحظة لا بالسؤال.",
      "steps": [
        {
          "en": "Give 15–20 g fast-acting carbohydrate now, since he can swallow safely.",
          "ar": "أعطِ 15–20 غرام كربوهيدرات سريعة الآن، إذ يستطيع البلع بأمان."
        },
        {
          "en": "Recheck glucose at 15 minutes and repeat fast carbohydrate if still below 4.",
          "ar": "أعد فحص الجلوكوز بعد 15 دقيقة وكرر الكربوهيدرات السريعة إن بقي دون 4."
        },
        {
          "en": "Once recovered, give longer-acting carbohydrate and review why it happened.",
          "ar": "بعد التعافي، أعطِ كربوهيدرات أطول مفعولًا وراجع سبب حدوثه."
        },
        {
          "en": "Observe his meter and injection technique directly rather than asking if it is fine.",
          "ar": "لاحظ تقنية جهازه وحقنه مباشرة بدل سؤاله إن كانت جيدة."
        },
        {
          "en": "Review targets, foot checks and sick-day rules with him and his carer.",
          "ar": "راجع الأهداف وفحص القدمين وقواعد أيام المرض معه ومع مقدم رعايته."
        }
      ],
      "mistakes": [
        {
          "en": "Giving insulin because his reading 'must be wrong'.",
          "ar": "إعطاء إنسولين لأن قراءته «لا بد خاطئة»."
        },
        {
          "en": "Treating with a chocolate bar alone and not rechecking.",
          "ar": "العلاج بلوح شوكولاتة وحده وعدم إعادة الفحص."
        },
        {
          "en": "Tight glucose targets in a frail older man, inviting recurrent hypoglycaemia.",
          "ar": "أهداف جلوكوز صارمة لدى مسن واهن، مما يدعو لانخفاض متكرر."
        }
      ],
      "escalate": [
        {
          "en": "Unable to swallow, unconscious or fitting: glucagon or intravenous glucose and urgent help.",
          "ar": "عدم القدرة على البلع أو فقدان الوعي أو نوبة: غلوكاغون أو جلوكوز وريدي ومساعدة عاجلة."
        },
        {
          "en": "Glucose not recovering after two treatment cycles.",
          "ar": "عدم تعافي الجلوكوز بعد دورتَي علاج."
        },
        {
          "en": "Foot ulcer, redness or new numbness needing prompt review.",
          "ar": "قرحة قدم أو احمرار أو خدر جديد يحتاج مراجعة سريعة."
        }
      ],
      "selfCheck": [
        {
          "q": "What is the hypoglycaemia treatment sequence?",
          "qAr": "ما تسلسل علاج انخفاض الجلوكوز؟",
          "a": "15–20 g fast carbohydrate, recheck at 15 minutes, then longer-acting carbohydrate.",
          "aAr": "15–20 غرام كربوهيدرات سريعة، إعادة فحص بعد 15 دقيقة، ثم كربوهيدرات أطول مفعولًا."
        },
        {
          "q": "Why are targets higher in frail older people?",
          "qAr": "لماذا الأهداف أعلى لدى المسنين الواهنين؟",
          "a": "To avoid hypoglycaemia harm, which outweighs tight control.",
          "aAr": "لتجنب ضرر انخفاض الجلوكوز، الذي يفوق الضبط الصارم."
        }
      ]
    }
  },
  "NV-L15-033": {
    "caseStudy": {
      "patient": "The morning after total hip replacement, Mrs Doyle is reluctant to move; her pain is moderate and the leg is swollen.",
      "patientAr": "صباح اليوم التالي لاستبدال الورك الكلي، السيدة دويل مترددة في الحركة؛ ألمها متوسط والساق متورمة.",
      "vitals": [
        {
          "label": "Pain",
          "labelAr": "الألم",
          "value": "moderate on movement"
        },
        {
          "label": "Leg",
          "labelAr": "الساق",
          "value": "swollen, wound dry"
        },
        {
          "label": "Mobility",
          "labelAr": "الحركة",
          "value": "not yet mobilised"
        }
      ],
      "reasoningEn": "Rehabilitation after joint replacement rests on mobility, analgesia, wound care and clot prevention, mobilising on day one with the right aid and technique and following precautions for the surgical approach used. Stiffness is harder to reverse than pain is to treat.",
      "reasoningAr": "التأهيل بعد استبدال المفصل يقوم على الحركة والتسكين والعناية بالجرح والوقاية من الجلطات، مع الحركة في اليوم الأول بالوسيلة والتقنية الصحيحة واتباع احتياطات المدخل الجراحي المستخدم. التيبس أصعب عكسًا من علاج الألم.",
      "steps": [
        {
          "en": "Give prescribed analgesia in time for mobilisation, not after she refuses.",
          "ar": "أعطِ المسكن الموصوف في وقت يسمح بالحركة، لا بعد رفضها."
        },
        {
          "en": "Mobilise today with the correct aid and technique, following approach-specific precautions.",
          "ar": "حرّكها اليوم بالوسيلة والتقنية الصحيحة، مع اتباع احتياطات المدخل المحدد."
        },
        {
          "en": "Control swelling with ice, elevation and compression as directed; check the wound.",
          "ar": "اضبط التورم بالثلج والرفع والضغط كما هو موجّه؛ وافحص الجرح."
        },
        {
          "en": "Start prescribed exercises several times daily and progress walking distance gradually.",
          "ar": "ابدأ التمارين الموصوفة عدة مرات يوميًا وزد مسافة المشي تدريجيًا."
        },
        {
          "en": "Ensure clot prevention is prescribed and given, and teach leg symptoms to report.",
          "ar": "تأكد من وصف وإعطاء الوقاية من الجلطات، وعلّمها أعراض الساق للإبلاغ."
        }
      ],
      "mistakes": [
        {
          "en": "Keeping her in bed for days to 'let the hip settle'.",
          "ar": "إبقاؤها في السرير أيامًا «ليستقر الورك»."
        },
        {
          "en": "Ignoring approach precautions when sitting or turning her.",
          "ar": "تجاهل احتياطات المدخل عند إجلاسها أو قلبها."
        },
        {
          "en": "Skipping exercises because movement hurts a little.",
          "ar": "تخطي التمارين لأن الحركة تؤلم قليلًا."
        }
      ],
      "escalate": [
        {
          "en": "Sudden severe pain, leg shortening or rotation suggesting dislocation.",
          "ar": "ألم شديد مفاجئ أو قصر ساق أو دوران يوحي بخلع."
        },
        {
          "en": "Calf pain and swelling, or breathlessness suggesting clot.",
          "ar": "ألم وتورم ساق، أو ضيق نفس يوحي بجلطة."
        },
        {
          "en": "Wound leaking, spreading redness or fever.",
          "ar": "تسرب جرح أو انتشار احمرار أو حمى."
        }
      ],
      "selfCheck": [
        {
          "q": "When should mobilisation start after joint replacement?",
          "qAr": "متى يجب أن تبدأ الحركة بعد استبدال المفصل؟",
          "a": "Day one, with the right aid, technique and precautions.",
          "aAr": "اليوم الأول، بالوسيلة والتقنية والاحتياطات الصحيحة."
        },
        {
          "q": "Why exercise despite some pain?",
          "qAr": "لماذا التمرين رغم بعض الألم؟",
          "a": "Stiffness is harder to reverse than pain is to treat.",
          "aAr": "التيبس أصعب عكسًا من علاج الألم."
        }
      ]
    }
  },
  "NV-L15-034": {
    "caseStudy": {
      "patient": "A man with a T4 spinal cord injury suddenly develops a pounding headache, flushing and sweating above the lesion, with very high blood pressure.",
      "patientAr": "رجل مصاب بإصابة حبل شوكي عند T4 يصاب فجأة بصداع نابض واحمرار وتعرق فوق الآفة، مع ضغط دم مرتفع جدًا.",
      "vitals": [
        {
          "label": "Blood pressure",
          "labelAr": "ضغط الدم",
          "value": "severely raised"
        },
        {
          "label": "Heart rate",
          "labelAr": "نبض القلب",
          "value": "slow"
        },
        {
          "label": "Lesion level",
          "labelAr": "مستوى الآفة",
          "value": "T4, complete"
        }
      ],
      "reasoningEn": "Level and completeness determine functional loss, and injury above T6 risks autonomic dysreflexia: severe hypertension, headache, flushing, sweating and bradycardia. The response is to sit the patient up, find and remove the stimulus — bladder, bowel, skin or nails — and call for help.",
      "reasoningAr": "المستوى والاكتمال يحددان فقدان الوظيفة، والإصابة فوق T6 تخاطر بخلل المنعكسات الذاتي: ارتفاع ضغط شديد وصداع واحمرار وتعرق وبطء نبض. الاستجابة هي إجلاس المريض، وإيجاد وإزالة المنبه — المثانة أو الأمعاء أو الجلد أو الأظافر — وطلب المساعدة.",
      "steps": [
        {
          "en": "Sit him up immediately and loosen clothing; do not lay him flat.",
          "ar": "أجلسه فورًا وفك الملابس؛ لا تضعه مسطحًا."
        },
        {
          "en": "Call for help and monitor blood pressure and pulse closely.",
          "ar": "اطلب المساعدة وراقب ضغط الدم والنبض عن قرب."
        },
        {
          "en": "Search for the stimulus: blocked catheter or full bladder first, then bowel, skin pressure and ingrown nails.",
          "ar": "ابحث عن المنبه: قسطرة مسدودة أو مثانة ممتلئة أولًا، ثم الأمعاء وضغط الجلد والأظافر الناشبة."
        },
        {
          "en": "Remove the stimulus gently — drain the bladder, relieve pressure — and reassess.",
          "ar": "أزل المنبه بلطف — فرّغ المثانة وخفف الضغط — وأعد التقييم."
        },
        {
          "en": "If unresolved, treat as a hypertensive emergency with prescribed medication and senior help.",
          "ar": "إن لم يُحل، عامله كطارئة ارتفاع ضغط بدواء موصوف ومساعدة أولى."
        }
      ],
      "mistakes": [
        {
          "en": "Laying him flat to 'rest' during the headache.",
          "ar": "وضعه مسطحًا «للراحة» أثناء الصداع."
        },
        {
          "en": "Giving headache tablets and waiting without checking the bladder.",
          "ar": "إعطاء أقراص صداع والانتظار دون فحص المثانة."
        },
        {
          "en": "Treating blood pressure first while the stimulus remains.",
          "ar": "علاج ضغط الدم أولًا بينما المنبه باقٍ."
        }
      ],
      "escalate": [
        {
          "en": "Blood pressure staying severely raised after removing the stimulus.",
          "ar": "بقاء ضغط الدم مرتفعًا بشدة بعد إزالة المنبه."
        },
        {
          "en": "Chest pain, breathlessness, seizure or reduced consciousness.",
          "ar": "ألم صدر أو ضيق نفس أو نوبة أو انخفاض وعي."
        },
        {
          "en": "No stimulus found and symptoms persisting.",
          "ar": "عدم إيجاد منبه واستمرار الأعراض."
        }
      ],
      "selfCheck": [
        {
          "q": "Above which level is autonomic dysreflexia a risk?",
          "qAr": "فوق أي مستوى يكون خلل المنعكسات الذاتي خطرًا؟",
          "a": "Above T6.",
          "aAr": "فوق T6."
        },
        {
          "q": "What are the first two actions?",
          "qAr": "ما أول إجراءين؟",
          "a": "Sit the patient up, then find and remove the stimulus.",
          "aAr": "إجلاس المريض، ثم إيجاد وإزالة المنبه."
        }
      ]
    }
  },
  "NV-L15-035": {
    "caseStudy": {
      "patient": "Mrs Quinn has had back pain for two years with normal imaging; she has stopped activity, sleeps badly and asks for stronger opioids.",
      "patientAr": "السيدة كوين لديها ألم ظهر منذ سنتين مع تصوير طبيعي؛ توقفت عن النشاط وتنام بشكل سيئ وتطلب أفيونات أقوى.",
      "vitals": [
        {
          "label": "Pain duration",
          "labelAr": "مدة الألم",
          "value": "two years"
        },
        {
          "label": "Imaging",
          "labelAr": "التصوير",
          "value": "normal"
        },
        {
          "label": "Function",
          "labelAr": "الوظيفة",
          "value": "activity avoided"
        }
      ],
      "reasoningEn": "Chronic pain lasts beyond healing, usually over three months, and central sensitisation spreads and maintains it; it is real even with normal imaging. Treatment is multimodal — education, graded activity, exercise, sleep and mood treatment — with gabapentinoids or tricyclics for neuropathic pain and only a limited role for opioids.",
      "reasoningAr": "الألم المزمن يستمر بعد الشفاء، عادة أكثر من ثلاثة أشهر، والتحسس المركزي ينشره ويبقيه؛ وهو حقيقي حتى مع تصوير طبيعي. العلاج متعدد الوسائط — تعليم ونشاط متدرج وتمرين وعلاج نوم ومزاج — مع غابابنتينويدات أو ثلاثية الحلقات لألم الأعصاب ودور محدود فقط للأفيونات.",
      "steps": [
        {
          "en": "Validate the pain as real and explain central sensitisation in plain words.",
          "ar": "صدّق الألم كحقيقي واشرح التحسس المركزي بكلمات بسيطة."
        },
        {
          "en": "Agree graded activity and pacing: small, regular increases rather than boom-and-bust.",
          "ar": "اتفق على نشاط متدرج وتنظيم جهد: زيادات صغيرة منتظمة بدل الازدهار والانهيار."
        },
        {
          "en": "Add exercise, physiotherapy, heat or cold, relaxation and sleep and mood treatment.",
          "ar": "أضف التمرين والعلاج الطبيعي والحرارة أو البرودة والاسترخاء وعلاج النوم والمزاج."
        },
        {
          "en": "Review medicines with the prescriber: neuropathic agents where suitable, opioid safety and tapering.",
          "ar": "راجع الأدوية مع الواصف: أدوية ألم الأعصاب عند المناسبة وسلامة الأفيونات وتخفيضها."
        },
        {
          "en": "Set function-based goals — walking distance, sitting time — not pain-zero goals.",
          "ar": "ضع أهدافًا قائمة على الوظيفة — مسافة مشي ووقت جلوس — لا أهداف صفر ألم."
        }
      ],
      "mistakes": [
        {
          "en": "Telling her normal imaging means nothing is wrong.",
          "ar": "إخبارها أن التصوير الطبيعي يعني لا شيء خطأ."
        },
        {
          "en": "Escalating opioids as the only plan for chronic pain.",
          "ar": "تصعيد الأفيونات كخطة وحيدة للألم المزمن."
        },
        {
          "en": "Advising complete rest until pain disappears.",
          "ar": "نصحها براحة تامة حتى يختفي الألم."
        }
      ],
      "escalate": [
        {
          "en": "New leg weakness, saddle numbness or bladder change: red flags.",
          "ar": "ضعف ساق جديد أو خدر سرجي أو تغير مثانة: علامات خطر."
        },
        {
          "en": "Sedation, constipation or misuse signs with opioids.",
          "ar": "تخدير أو إمساك أو علامات إساءة استخدام مع الأفيونات."
        },
        {
          "en": "Depression or suicidal thoughts linked to pain.",
          "ar": "اكتئاب أو أفكار انتحارية مرتبطة بالألم."
        }
      ],
      "selfCheck": [
        {
          "q": "Why can pain persist with normal imaging?",
          "qAr": "لماذا قد يستمر الألم مع تصوير طبيعي؟",
          "a": "Central sensitisation spreads and maintains pain beyond healing.",
          "aAr": "التحسس المركزي ينشر الألم ويبقيه بعد الشفاء."
        },
        {
          "q": "What role do opioids have in chronic pain?",
          "qAr": "ما دور الأفيونات في الألم المزمن؟",
          "a": "Limited; multimodal and non-drug treatment lead.",
          "aAr": "محدود؛ العلاج متعدد الوسائط وغير الدوائي يقود."
        }
      ]
    }
  },
  "NV-L15-036": {
    "caseStudy": {
      "patient": "Mr Farrell, 84, has lost weight, walks slowly with weak grip, and fell twice last month; he takes a sedative and two blood-pressure medicines.",
      "patientAr": "السيد فاريل، 84 سنة، فقد وزنًا ويمشي ببطء بقبضة ضعيفة وسقط مرتين الشهر الماضي؛ يتناول مهدئًا ودواءَي ضغط دم.",
      "vitals": [
        {
          "label": "Gait",
          "labelAr": "المشية",
          "value": "slow, unsteady"
        },
        {
          "label": "Grip",
          "labelAr": "القبضة",
          "value": "weak"
        },
        {
          "label": "Falls",
          "labelAr": "السقوط",
          "value": "two last month"
        }
      ],
      "reasoningEn": "Frailty is reduced reserve — a small stressor causing large decline — shown by weight loss, exhaustion, slow gait, weak grip and low activity; it is distinct from age and potentially reversible. Falls are multifactorial, sedatives, antihypertensives, diuretics and opioids raise risk, and a previous fall is the strongest predictor.",
      "reasoningAr": "الوهن هو احتياطي منخفض — منبه صغير يسبب تدهورًا كبيرًا — يظهر بفقدان وزن وإرهاق ومشية بطيئة وقبضة ضعيفة ونشاط منخفض؛ وهو متميز عن العمر وقابل للعكس محتملًا. السقوط متعدد العوامل، والمهدئات وخافضات الضغط والمدرات والأفيونات تزيد الخطر، والسقوط السابق هو أقوى متنبئ.",
      "steps": [
        {
          "en": "Assess frailty and falls together: strength, balance, vision, feet, cognition, environment and medicines.",
          "ar": "قيّم الوهن والسقوط معًا: القوة والتوازن والرؤية والقدمين والإدراك والبيئة والأدوية."
        },
        {
          "en": "Ask the prescriber to review the sedative and blood-pressure medicines for fall risk.",
          "ar": "اطلب من الواصف مراجعة المهدئ وأدوية ضغط الدم لخطر السقوط."
        },
        {
          "en": "Start strength and balance exercise, nutrition support and vitamin review as directed.",
          "ar": "ابدأ تمارين قوة وتوازن ودعم تغذية ومراجعة فيتامينات كما هو موجّه."
        },
        {
          "en": "Fix the environment: lighting, rails, trip hazards, footwear and walking aid check.",
          "ar": "أصلح البيئة: الإضاءة والدرابزين ومخاطر التعثر والأحذية وفحص وسيلة المشي."
        },
        {
          "en": "After any fall: full assessment, injury check, lying and standing blood pressure, and plan review.",
          "ar": "بعد أي سقوط: تقييم كامل وفحص إصابة وضغط دم مستلقيًا وواقفًا ومراجعة خطة."
        }
      ],
      "mistakes": [
        {
          "en": "Calling falls 'just his age' and changing nothing.",
          "ar": "تسمية السقوط «مجرد عمره» وعدم تغيير شيء."
        },
        {
          "en": "Restricting his walking to prevent falls, accelerating frailty.",
          "ar": "تقييد مشيه لمنع السقوط، مما يسرّع الوهن."
        },
        {
          "en": "Reviewing medicines without checking postural blood pressure.",
          "ar": "مراجعة الأدوية دون فحص ضغط الدم الوضعي."
        }
      ],
      "escalate": [
        {
          "en": "Fall with head injury, especially on anticoagulants.",
          "ar": "سقوط بإصابة رأس، خاصة مع مضادات التخثر."
        },
        {
          "en": "New confusion, fever or rapid functional decline from a small illness.",
          "ar": "تشوش جديد أو حمى أو تدهور وظيفي سريع من مرض صغير."
        },
        {
          "en": "Syncope, chest pain or palpitations causing falls.",
          "ar": "إغماء أو ألم صدر أو خفقان يسبب سقوطًا."
        }
      ],
      "selfCheck": [
        {
          "q": "What is frailty?",
          "qAr": "ما الوهن؟",
          "a": "Reduced reserve: a small stressor causes large decline.",
          "aAr": "احتياطي منخفض: منبه صغير يسبب تدهورًا كبيرًا."
        },
        {
          "q": "What is the strongest predictor of a fall?",
          "qAr": "ما أقوى متنبئ بالسقوط؟",
          "a": "A previous fall.",
          "aAr": "سقوط سابق."
        }
      ]
    }
  },
  "NV-L15-037": {
    "caseStudy": {
      "patient": "Mrs Adeyemi is offered a wheelchair and a shower chair after stroke, but her bathroom door is narrow and she lives alone up steps.",
      "patientAr": "عُرض على السيدة أدييمي كرسي متحرك وكرسي دش بعد سكتة، لكن باب حمامها ضيق وتعيش وحدها فوق درجات.",
      "vitals": [
        {
          "label": "Home",
          "labelAr": "المنزل",
          "value": "steps, narrow doors"
        },
        {
          "label": "Strength",
          "labelAr": "القوة",
          "value": "one-sided weakness"
        },
        {
          "label": "Cognition",
          "labelAr": "الإدراك",
          "value": "intact, motivated"
        }
      ],
      "reasoningEn": "Assistive technology is any device that maintains or improves function, compensating for impairment and reducing carer burden — but only when person, task and environment match. A device that does not fit will be abandoned, so assessment comes before prescribing.",
      "reasoningAr": "التقنية المساعدة هي أي جهاز يحافظ على الوظيفة أو يحسّنها، ويعوّض الضعف ويقلل عبء مقدم الرعاية — لكن فقط عندما يتطابق الشخص والمهمة والبيئة. الجهاز الذي لا يناسب سيُهجر، لذا التقييم يسبق الوصف.",
      "steps": [
        {
          "en": "Assess strength, balance, cognition, senses and the exact tasks she must do.",
          "ar": "قيّم القوة والتوازن والإدراك والحواس والمهام الدقيقة التي يجب أن تفعلها."
        },
        {
          "en": "Measure doors, stairs and surfaces at home, or arrange a home visit with therapists.",
          "ar": "قس الأبواب والدرجات والأسطح في المنزل، أو رتّب زيارة منزلية مع المعالجين."
        },
        {
          "en": "Trial equipment before committing; teach safe use and check she can manage alone.",
          "ar": "جرّب المعدات قبل الالتزام؛ وعلّم الاستخدام الآمن وتحقق أنها تستطيع التدبر وحدها."
        },
        {
          "en": "Agree funding, delivery, maintenance and who to call if something breaks.",
          "ar": "اتفق على التمويل والتسليم والصيانة ومن تتصل به إن انكسر شيء."
        },
        {
          "en": "Review after discharge: is it used, does it fit, has her function changed?",
          "ar": "راجع بعد الخروج: هل يُستخدم، هل يناسب، هل تغيرت وظيفتها؟"
        }
      ],
      "mistakes": [
        {
          "en": "Ordering standard equipment from a catalogue without measuring the home.",
          "ar": "طلب معدات قياسية من كتالوج دون قياس المنزل."
        },
        {
          "en": "Delivering devices with no teaching or safety check.",
          "ar": "تسليم أجهزة دون تعليم أو فحص سلامة."
        },
        {
          "en": "Assuming family will manage maintenance she cannot do.",
          "ar": "افتراض أن الأسرة ستدير صيانة لا تستطيعها."
        }
      ],
      "escalate": [
        {
          "en": "Equipment causing pressure damage, falls or near-misses.",
          "ar": "معدات تسبب تلف ضغط أو سقوطًا أو حوادث وشيكة."
        },
        {
          "en": "Device abandoned because it does not fit the home or task.",
          "ar": "هجر الجهاز لأنه لا يناسب المنزل أو المهمة."
        },
        {
          "en": "Function declining so current equipment is unsafe.",
          "ar": "تدهور الوظيفة بحيث تصبح المعدات الحالية غير آمنة."
        }
      ],
      "selfCheck": [
        {
          "q": "What must match for assistive technology to work?",
          "qAr": "ما الذي يجب أن يتطابق لتعمل التقنية المساعدة؟",
          "a": "Person, task and environment.",
          "aAr": "الشخص والمهمة والبيئة."
        },
        {
          "q": "What happens to a device that does not fit?",
          "qAr": "ماذا يحدث لجهاز لا يناسب؟",
          "a": "It will be abandoned.",
          "aAr": "سيُهجر."
        }
      ]
    }
  },
  "NV-L15-038": {
    "caseStudy": {
      "patient": "Mr Lindqvist is ready for discharge after rehabilitation, but his medicines changed twice, he lives alone and equipment has not arrived.",
      "patientAr": "السيد ليندكفيست جاهز للخروج بعد التأهيل، لكن أدويته تغيرت مرتين ويعيش وحده والمعدات لم تصل.",
      "vitals": [
        {
          "label": "Medicines",
          "labelAr": "الأدوية",
          "value": "changed twice"
        },
        {
          "label": "Home",
          "labelAr": "المنزل",
          "value": "lives alone, stairs"
        },
        {
          "label": "Equipment",
          "labelAr": "المعدات",
          "value": "not yet delivered"
        }
      ],
      "reasoningEn": "Discharge planning begins at admission, not when the bed is needed: ask about home, stairs, money, work and caring duties, and start referrals and equipment early. A safe discharge means a stable condition, a written plan, correct medicines, equipment in place and follow-up arranged.",
      "reasoningAr": "تخطيط الخروج يبدأ عند الدخول، لا عندما يُحتاج السرير: اسأل عن المنزل والدرجات والمال والعمل وواجبات الرعاية، وابدأ الإحالات والمعدات مبكرًا. الخروج الآمن يعني حالة مستقرة وخطة مكتوبة وأدوية صحيحة ومعدات في مكانها ومتابعة مرتبة.",
      "steps": [
        {
          "en": "Reconcile medicines: stop what is no longer needed and check containers and labels are usable.",
          "ar": "طابق الأدوية: أوقف ما لم يعد لازمًا وتحقق أن العبوات والملصقات قابلة للاستخدام."
        },
        {
          "en": "Confirm equipment is delivered and fitted before he goes home, not promised after.",
          "ar": "تأكد من تسليم المعدات وتركيبها قبل ذهابه للمنزل، لا وعد بعد."
        },
        {
          "en": "Give a written plan to him and his carer: medicines, exercises, follow-up and who to call.",
          "ar": "أعطِ خطة مكتوبة له ولمقدم رعايته: أدوية وتمارين ومتابعة ومن يتصل به."
        },
        {
          "en": "Send referrals and the discharge summary to community services and his doctor promptly.",
          "ar": "أرسل الإحالات وملخص الخروج لخدمات المجتمع وطبيبه بسرعة."
        },
        {
          "en": "Plan community reintegration: transport, shopping, social contact and return to roles.",
          "ar": "خطط لإعادة الاندماج المجتمعي: النقل والتسوق والتواصل الاجتماعي والعودة للأدوار."
        }
      ],
      "mistakes": [
        {
          "en": "Discharging on a Friday evening with no equipment or follow-up.",
          "ar": "الخروج مساء جمعة دون معدات أو متابعة."
        },
        {
          "en": "Sending old and new medicine lists home together.",
          "ar": "إرسال قوائم أدوية قديمة وجديدة للمنزل معًا."
        },
        {
          "en": "Assuming 'family will sort it out' without asking them.",
          "ar": "افتراض «الأسرة سترتب الأمر» دون سؤالهم."
        }
      ],
      "escalate": [
        {
          "en": "Medicines he cannot open, read or organise safely.",
          "ar": "أدوية لا يستطيع فتحها أو قراءتها أو تنظيمها بأمان."
        },
        {
          "en": "Home situation changed: carer ill, heating or food unavailable.",
          "ar": "تغير وضع المنزل: مقدم رعاية مريض أو تدفئة أو طعام غير متوفر."
        },
        {
          "en": "New instability on the day of discharge.",
          "ar": "عدم استقرار جديد في يوم الخروج."
        }
      ],
      "selfCheck": [
        {
          "q": "When does discharge planning start?",
          "qAr": "متى يبدأ تخطيط الخروج؟",
          "a": "At admission, not when the bed is needed.",
          "aAr": "عند الدخول، لا عندما يُحتاج السرير."
        },
        {
          "q": "What does a safe discharge include?",
          "qAr": "ماذا يشمل الخروج الآمن؟",
          "a": "Stable condition, written plan, correct medicines, equipment and follow-up.",
          "aAr": "حالة مستقرة وخطة مكتوبة وأدوية صحيحة ومعدات ومتابعة."
        }
      ]
    }
  },
  "onc-01": {
    "caseStudy": {
      "patient": "During a chemotherapy infusion the patient reports burning at the cannula site, and swelling is visible around it.",
      "patientAr": "أثناء تسريب علاج كيميائي يبلغ المريض عن حرقان في موضع القنية، وتورم ظاهر حولها.",
      "vitals": [
        {
          "label": "Site",
          "labelAr": "الموضع",
          "value": "burning, swelling"
        },
        {
          "label": "Infusion",
          "labelAr": "التسريب",
          "value": "running"
        },
        {
          "label": "Blood counts",
          "labelAr": "تعداد الدم",
          "value": "checked before starting"
        }
      ],
      "reasoningEn": "Safe chemotherapy rests on two identifiers, the right drug and dose, and current blood counts, with protective equipment for anyone preparing or giving it and body fluids hazardous for about 48 hours. Extravasation and febrile neutropenia are the two emergencies every nurse must act on without delay.",
      "reasoningAr": "العلاج الكيميائي الآمن يقوم على معرّفين والدواء والجرعة الصحيحة وتعداد دم حالي، مع معدات حماية لأي شخص يحضّره أو يعطيه وسوائل جسم خطرة لنحو 48 ساعة. التسرب خارج الوعاء وقلة العدلات الحمّوية هما الطارئتان اللتان يجب على كل ممرضة التصرف فيهما دون تأخير.",
      "steps": [
        {
          "en": "Stop the infusion immediately, keep the cannula in place and aspirate as the protocol directs.",
          "ar": "أوقف التسريب فورًا، وأبقِ القنية في مكانها واشفط كما يوجه البروتوكول."
        },
        {
          "en": "Do not remove the cannula or apply pressure until the extravasation protocol says so.",
          "ar": "لا تنزع القنية ولا تطبق ضغطًا حتى يقول بروتوكول التسرب ذلك."
        },
        {
          "en": "Inform the prescriber and pharmacy, mark and photograph the area per policy, and document.",
          "ar": "أبلغ الواصف والصيدلية، وعلّم وصوّر المنطقة حسب السياسة، ووثّق."
        },
        {
          "en": "Apply the drug-specific measures in the protocol — compress and antidote only as directed.",
          "ar": "طبّق الإجراءات الخاصة بالدواء في البروتوكول — كمادة وترياق كما هو موجّه فقط."
        },
        {
          "en": "Teach the patient to report pain at the site immediately in future cycles and fever at home.",
          "ar": "علّم المريض الإبلاغ عن ألم الموضع فورًا في الدورات المقبلة وعن الحمى في المنزل."
        }
      ],
      "mistakes": [
        {
          "en": "Slowing the infusion and watching instead of stopping it.",
          "ar": "إبطاء التسريب والمراقبة بدل إيقافه."
        },
        {
          "en": "Removing the cannula first, losing the route for aspiration or antidote.",
          "ar": "نزع القنية أولًا، وفقدان طريق الشفط أو الترياق."
        },
        {
          "en": "Handling body fluids without protection in the first 48 hours.",
          "ar": "التعامل مع سوائل الجسم دون حماية في أول 48 ساعة."
        }
      ],
      "escalate": [
        {
          "en": "Fever 38.3 °C with low neutrophils: antibiotics within one hour.",
          "ar": "حمى 38.3° مع عدلات منخفضة: مضادات خلال ساعة."
        },
        {
          "en": "Spreading pain, blistering or skin breakdown at the extravasation site.",
          "ar": "انتشار ألم أو تقرح أو تفكك جلد في موضع التسرب."
        },
        {
          "en": "Any hypersensitivity reaction during infusion.",
          "ar": "أي تفاعل فرط حساسية أثناء التسريب."
        }
      ],
      "selfCheck": [
        {
          "q": "What are the first extravasation actions?",
          "qAr": "ما أول إجراءات التسرب خارج الوعاء؟",
          "a": "Stop the infusion, keep the cannula, aspirate, follow protocol.",
          "aAr": "إيقاف التسريب وإبقاء القنية والشفط واتباع البروتوكول."
        },
        {
          "q": "How long do body fluids stay hazardous?",
          "qAr": "كم تبقى سوائل الجسم خطرة؟",
          "a": "About 48 hours after chemotherapy.",
          "aAr": "نحو 48 ساعة بعد العلاج الكيميائي."
        }
      ]
    },
    "learningObjectives": [
      "Verify chemotherapy safely: two identifiers, right drug and dose, current blood counts.",
      "Apply protective equipment and safe handling for preparation, administration and body fluids.",
      "Act on extravasation and febrile neutropenia without delay.",
      "Teach patients the side effects to watch for and when to seek help."
    ],
    "summary": "This lesson covers safe chemotherapy administration, from identity, drug and blood-count checks to protective equipment and handling of hazardous body fluids for about 48 hours. It prepares the nurse to act immediately on extravasation and febrile neutropenia and to teach patients which side effects need urgent help.",
    "references": [
      "Brunner & Suddarth's Textbook of Medical-Surgical Nursing",
      "Cancer nursing and chemotherapy administration textbooks",
      "Oncology nursing society safe-handling guidance"
    ]
  },
  "onc-02": {
    "caseStudy": {
      "patient": "A woman with advanced cancer has pain controlled only briefly after each dose, constipation, and a family asking what happens next.",
      "patientAr": "امرأة بسرطان متقدم ألمها مضبوط لفترة قصيرة فقط بعد كل جرعة، ولديها إمساك، وأسرة تسأل عما يحدث تاليًا.",
      "vitals": [
        {
          "label": "Pain",
          "labelAr": "الألم",
          "value": "returns before next dose"
        },
        {
          "label": "Bowels",
          "labelAr": "الأمعاء",
          "value": "no stool for days"
        },
        {
          "label": "Family",
          "labelAr": "الأسرة",
          "value": "anxious, uninformed"
        }
      ],
      "reasoningEn": "Comfort is a treatment goal at every stage: analgesia by the WHO ladder, given by the clock, with a laxative started with the opioid — not days later. Honest conversations start by asking what the patient understands and wants to know, SPIKES structures breaking bad news, and wishes are documented and respected.",
      "reasoningAr": "الراحة هدف علاجي في كل مرحلة: تسكين بسلم منظمة الصحة العالمية، يُعطى بالساعة، مع ملين يبدأ مع الأفيوني — لا بعد أيام. المحادثات الصادقة تبدأ بسؤال ما تفهمه المريضة وما تريد معرفته، وبروتوكول SPIKES ينظم إبلاغ الأخبار السيئة، والرغبات توثق وتُحترم.",
      "steps": [
        {
          "en": "Assess pain pattern: end-of-dose failure means regular dosing by the clock needs review.",
          "ar": "قيّم نمط الألم: فشل نهاية الجرعة يعني أن الجرعات المنتظمة بالساعة تحتاج مراجعة."
        },
        {
          "en": "Start or escalate the laxative now alongside the opioid, and assess bowels daily.",
          "ar": "ابدأ أو صعّد الملين الآن جنبًا إلى جنب مع الأفيوني، وقيّم الأمعاء يوميًا."
        },
        {
          "en": "Ask what she understands and wants to know before explaining what happens next.",
          "ar": "اسألها عما تفهمه وتريد معرفته قبل شرح ما يحدث تاليًا."
        },
        {
          "en": "Use SPIKES structure for the family conversation, with privacy and time.",
          "ar": "استخدم بنية SPIKES لمحادثة الأسرة، بخصوصية ووقت."
        },
        {
          "en": "Document her wishes and advance care plan where every team can find them.",
          "ar": "وثّق رغباتها وخطة رعايتها المسبقة حيث يستطيع كل فريق إيجادها."
        }
      ],
      "mistakes": [
        {
          "en": "Giving analgesia only when pain is severe, chasing it all day.",
          "ar": "إعطاء المسكن فقط عندما يشتد الألم، ومطاردته طوال اليوم."
        },
        {
          "en": "Starting the opioid and adding a laxative days later.",
          "ar": "بدء الأفيوني وإضافة ملين بعد أيام."
        },
        {
          "en": "Explaining prognosis to family before asking the patient what she wants shared.",
          "ar": "شرح المآل للأسرة قبل سؤال المريضة عما تريد مشاركته."
        }
      ],
      "escalate": [
        {
          "en": "Pain uncontrolled despite ladder escalation and regular dosing.",
          "ar": "ألم غير مضبوط رغم تصعيد السلم والجرعات المنتظمة."
        },
        {
          "en": "Vomiting, distension or no flatus suggesting obstruction.",
          "ar": "قيء أو انتفاخ أو غياب غازات يوحي بانسداد."
        },
        {
          "en": "Family conflict or wishes not documented as condition changes.",
          "ar": "خلاف أسري أو رغبات غير موثقة مع تغير الحالة."
        }
      ],
      "selfCheck": [
        {
          "q": "When is the laxative started with an opioid?",
          "qAr": "متى يبدأ الملين مع الأفيوني؟",
          "a": "At the same time, not days later.",
          "aAr": "في الوقت نفسه، لا بعد أيام."
        },
        {
          "q": "What structures breaking bad news here?",
          "qAr": "ما الذي ينظم إبلاغ الأخبار السيئة هنا؟",
          "a": "SPIKES, starting from what the patient understands and wants to know.",
          "aAr": "SPIKES، بدءًا مما تفهمه المريضة وتريد معرفته."
        }
      ]
    },
    "learningObjectives": [
      "Control common palliative symptoms with comfort as a treatment goal at every stage.",
      "Apply WHO-ladder analgesia by the clock, starting a laxative with any opioid.",
      "Structure honest conversations and breaking bad news with SPIKES.",
      "Document and respect the patient's wishes through advance care planning."
    ],
    "summary": "This lesson covers palliative symptom control and family support, with comfort as a goal at every stage of illness. It applies WHO-ladder analgesia given by the clock with a laxative from the first opioid dose, honest SPIKES-structured conversations, and documented advance care planning that respects the patient's wishes.",
    "references": [
      "Oxford Textbook of Palliative Medicine",
      "Palliative care nursing textbooks",
      "WHO analgesic ladder guidance"
    ]
  },
  "NV-L15-039": {
    "caseStudy": {
      "patient": "Mrs Ibrahim moves from bowel surgery to adjuvant chemotherapy to rehabilitation; each phase's risk begins in the one before.",
      "patientAr": "تنتقل السيدة إبراهيم من جراحة أمعاء إلى علاج كيميائي مساعد إلى تأهيل؛ خطر كل مرحلة يبدأ في التي قبلها.",
      "vitals": [
        {
          "label": "Phase",
          "labelAr": "المرحلة",
          "value": "postoperative day 3"
        },
        {
          "label": "Temperature",
          "labelAr": "درجة الحرارة",
          "value": "38.1 °C"
        },
        {
          "label": "Pain",
          "labelAr": "الألم",
          "value": "moderate, anxious"
        }
      ],
      "reasoningEn": "Care follows one journey — assessment, preparation, operation, recovery, adjuvant treatment, rehabilitation — and risks in one phase begin in the one before. Prioritising means asking what will cause harm first: fever outranks anxiety, circulation outranks analgesia in shock, and every action is followed by reassessment.",
      "reasoningAr": "الرعاية تتبع رحلة واحدة — تقييم وتحضير وعملية وإفاقة وعلاج مساعد وتأهيل — ومخاطر مرحلة تبدأ في التي قبلها. تحديد الأولويات يعني السؤال عما سيسبب الضرر أولًا: الحمى تتقدم على القلق، والدورة الدموية تتقدم على التسكين في الصدمة، وكل إجراء تتبعه إعادة تقييم.",
      "steps": [
        {
          "en": "Map her journey and carry forward risks: nutrition, anaemia and infection affect chemotherapy tolerance.",
          "ar": "ارسم رحلتها واحمل المخاطر للأمام: التغذية وفقر الدم والعدوى تؤثر في تحمل العلاج الكيميائي."
        },
        {
          "en": "Investigate today's fever before treating anxiety; ask what will cause harm first.",
          "ar": "حقّق في حمى اليوم قبل علاج القلق؛ واسأل عما سيسبب الضرر أولًا."
        },
        {
          "en": "Keep comfort and dignity central while escalating clinical concerns.",
          "ar": "أبقِ الراحة والكرامة محوريتين أثناء تصعيد المخاوف السريرية."
        },
        {
          "en": "Communicate across surgical, oncology and rehabilitation teams with one shared plan.",
          "ar": "تواصل عبر فرق الجراحة والأورام والتأهيل بخطة واحدة مشتركة."
        },
        {
          "en": "Reassess after every action and think two steps ahead at each handover.",
          "ar": "أعد التقييم بعد كل إجراء وفكّر خطوتين للأمام عند كل تسليم."
        }
      ],
      "mistakes": [
        {
          "en": "Treating each phase as a fresh start with no carried-forward risks.",
          "ar": "معاملة كل مرحلة كبداية جديدة دون مخاطر محمولة للأمام."
        },
        {
          "en": "Sedating anxiety while fever goes uninvestigated.",
          "ar": "تهدئة القلق بينما الحمى دون تحقيق."
        },
        {
          "en": "Handing over tasks without the reasoning behind them.",
          "ar": "تسليم مهام دون المنطق خلفها."
        }
      ],
      "escalate": [
        {
          "en": "Fever with tachycardia or falling urine output: possible sepsis.",
          "ar": "حمى مع تسارع نبض أو انخفاض إخراج بول: إنتان محتمل."
        },
        {
          "en": "Circulation failing while analgesia is prioritised.",
          "ar": "فشل الدورة الدموية بينما يُقدّم التسكين."
        },
        {
          "en": "Teams working to conflicting plans for the same patient.",
          "ar": "فرق تعمل بخطط متضاربة للمريضة نفسها."
        }
      ],
      "selfCheck": [
        {
          "q": "What question sets priorities across problems?",
          "qAr": "ما السؤال الذي يحدد الأولويات عبر المشكلات؟",
          "a": "What will cause harm first?",
          "aAr": "ما الذي سيسبب الضرر أولًا؟"
        },
        {
          "q": "Where do risks in one phase begin?",
          "qAr": "أين تبدأ مخاطر مرحلة ما؟",
          "a": "In the phase before it.",
          "aAr": "في المرحلة التي قبلها."
        }
      ]
    }
  },
  "NV-L15-040": {
    "caseStudy": {
      "patient": "In a mock exam, a stem describes fever on day 9 after chemotherapy and asks for the FIRST action; a student chooses paracetamol and reassessment in four hours.",
      "patientAr": "في امتحان تجريبي، يصف سؤال حمى في اليوم 9 بعد العلاج الكيميائي ويسأل عن الإجراء الأول؛ يختار طالب باراسيتامول وإعادة تقييم بعد أربع ساعات.",
      "vitals": [
        {
          "label": "Stem cue",
          "labelAr": "إشارة السؤال",
          "value": "FIRST action"
        },
        {
          "label": "Pattern",
          "labelAr": "النمط",
          "value": "neutropenic fever"
        },
        {
          "label": "Chosen option",
          "labelAr": "الخيار المختار",
          "value": "delay and reassess"
        }
      ],
      "reasoningEn": "Examiners test patterns: fasting times, antibiotic timing, checklist stages, PACU criteria, neutropenic fever, tumour lysis pattern and dysreflexia. Read the stem for first, initial, priority and most likely; unstable patients need action and assessment together, stable patients assessment first, and unsafe, delegating or delaying options are eliminated.",
      "reasoningAr": "الممتحنون يختبرون الأنماط: أوقات الصيام وتوقيت المضادات ومراحل القائمة ومعايير الإفاقة وحمى قلة العدلات ونمط تحلل الورم وخلل المنعكسات. اقرأ السؤال بحثًا عن الأول والمبدئي والأولوية والأرجح؛ المرضى غير المستقرين يحتاجون إجراءً وتقييمًا معًا، والمستقرون التقييم أولًا، وتُستبعد الخيارات غير الآمنة أو المفوّضة أو المؤجلة.",
      "steps": [
        {
          "en": "Name the pattern first: day 9 fever after chemotherapy is neutropenic fever until proven otherwise.",
          "ar": "سمِّ النمط أولًا: حمى اليوم 9 بعد العلاج الكيميائي هي حمى قلة عدلات حتى يثبت العكس."
        },
        {
          "en": "Apply the one-hour rule: cultures, then broad-spectrum antibiotics; eliminate delaying options.",
          "ar": "طبّق قاعدة الساعة: مزارع ثم مضادات واسعة الطيف؛ واستبعد خيارات التأجيل."
        },
        {
          "en": "Check stem words — first, initial, priority — before choosing between two good actions.",
          "ar": "افحص كلمات السؤال — الأول والمبدئي والأولوية — قبل الاختيار بين إجراءين جيدين."
        },
        {
          "en": "Decide stability: unstable means act and assess together; stable means assess first.",
          "ar": "قرر الاستقرار: غير المستقر يعني إجراءً وتقييمًا معًا؛ والمستقر يعني التقييم أولًا."
        },
        {
          "en": "Review wrong answers by pattern, not by isolated fact, and hold the whole patient in view.",
          "ar": "راجع الإجابات الخاطئة بالنمط لا بالحقيقة المنفردة، وأبقِ المريض كاملًا في النظر."
        }
      ],
      "mistakes": [
        {
          "en": "Memorising lists without recognising the pattern in the stem.",
          "ar": "حفظ قوائم دون التعرف على النمط في السؤال."
        },
        {
          "en": "Choosing the delegating or delaying option for an unstable patient.",
          "ar": "اختيار خيار التفويض أو التأجيل لمريض غير مستقر."
        },
        {
          "en": "Ignoring the words first and priority in the question.",
          "ar": "تجاهل كلمتي الأول والأولوية في السؤال."
        }
      ],
      "escalate": [
        {
          "en": "A stem pattern you cannot name: stop and reason from physiology.",
          "ar": "نمط سؤال لا تستطيع تسميته: توقف واستنتج من الفسيولوجيا."
        },
        {
          "en": "Two options both safe: choose the one that acts on the harm first.",
          "ar": "خياران آمنان: اختر الذي يتصرف في الضرر أولًا."
        },
        {
          "en": "Real patient deteriorating while you finish documentation.",
          "ar": "مريض حقيقي يتدهور بينما تنهي التوثيق."
        }
      ],
      "selfCheck": [
        {
          "q": "Which words in a stem change the answer?",
          "qAr": "أي كلمات في السؤال تغيّر الإجابة؟",
          "a": "First, initial, priority and most likely.",
          "aAr": "الأول والمبدئي والأولوية والأرجح."
        },
        {
          "q": "What options are eliminated first?",
          "qAr": "ما الخيارات التي تُستبعد أولًا؟",
          "a": "Unsafe, delegating or delaying options.",
          "aAr": "الخيارات غير الآمنة أو المفوّضة أو المؤجلة."
        }
      ]
    }
  }
};
