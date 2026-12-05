// NurseVerse V3 — Wave-2 specialty tracks: Dialysis & Nephrology,
// and Home Care. Same shape and bilingual rules as Wave 1.
import type { SpecialtyTrack } from './specialties';

export const WAVE2_TRACKS_B: SpecialtyTrack[] = [
  {
    id: 'neph',
    name: 'Dialysis & Nephrology',
    nameAr: 'غسيل الكلى وأمراض الكلى',
    tagline: 'Fluids, electrolytes and safe dialysis care',
    taglineAr: 'السوائل والكهارل ورعاية غسيل كلى آمنة',
    description:
      'Kidney nursing is balance: fluids, electrolytes, acid–base and the dialysis access that keeps the patient alive. This track covers kidney function basics, haemodialysis and peritoneal dialysis principles, and vascular access care.',
    descriptionAr:
      'تمريض الكلى هو علم التوازن: السوائل والكهارل والحموضة والقلوية، ووصلة الغسيل التي تبقي المريض حياً. يغطي هذا المسار أساسيات وظيفة الكلى، ومبادئ غسيل الكلى الدموي والبريتوني، والعناية بالوصلة الوعائية.',
    standards: ['NCLEX', 'QSEN', 'ICN', 'WHO'],
    lessons: [
      {
        id: 'neph-01',
        level: 11,
        levelName: 'Specialty',
        unit: 'Dialysis & Nephrology',
        title: 'Kidney Function, Fluids and Electrolytes',
        subtitle: 'GFR, potassium and the fluid balance that matters',
        subtitleAr: 'معدل الترشيح والبوتاسيوم وتوازن السوائل المهم',
        durationMin: 18,
        quizSetId: 'neph-quiz-01',
        sections: [
          {
            title: 'What the kidneys do and how we measure it',
            titleAr: 'ماذا تفعل الكلى وكيف نقيسها',
            bodyEn:
              'The kidneys filter blood, balance fluids and electrolytes, excrete acids and drugs, and make hormones (erythropoietin for red cells, active vitamin D, renin for blood pressure). Function is estimated by creatinine and the estimated glomerular filtration rate (eGFR): normal is around 90 or above, and chronic kidney disease is staged 1–5 by eGFR. Watch urine output: less than 0.5 mL/kg/hour for several hours is oliguria and a warning of acute kidney injury. Many drugs are renally cleared — doses change as eGFR falls.',
            bodyAr:
              'الكلى ترشّح الدم وتوازن السوائل والكهارل وتطرح الأحماض والأدوية، وتصنع هرمونات (الإريثروبويتين لخلايا الدم الحمراء، وفيتامين د النشط، والرينين لضغط الدم). تُقاس الوظيفة بالكرياتينين ومعدل الترشيح الكبيبي المقدر (eGFR): الطبيعي حوالي 90 فأكثر، ومرض الكلى المزمن يُصنّف من 1 إلى 5 حسب الـ eGFR. راقب إدرار البول: أقل من 0.5 مل/كغ/ساعة لعدة ساعات هو قلة بول وعلامة تحذير لإصابة كلوية حادة. كثير من الأدوية تُطرح كلوياً — فالجرعات تتغير مع انخفاض الـ eGFR.',
            keyPoints: [
              'eGFR stages chronic kidney disease 1–5; ~90+ is normal',
              'Urine output under 0.5 mL/kg/hour is oliguria — report it',
              'Renally cleared drugs need dose changes as eGFR falls',
            ],
            keyPointsAr: [
              'الـ eGFR يصنّف مرض الكلى المزمن من 1 إلى 5؛ وحوالي 90+ طبيعي',
              'إدرار بول أقل من 0.5 مل/كغ/ساعة هو قلة بول — بلّغ عنه',
              'الأدوية المطروحة كلوياً تحتاج تعديل جرعة مع انخفاض الـ eGFR',
            ],
          },
          {
            title: 'Potassium and fluid overload',
            titleAr: 'البوتاسيوم وزيادة السوائل',
            bodyEn:
              'The electrolyte that kills is potassium. Normal is about 3.5–5.0 mmol/L; above 6.0 is an emergency because it can stop the heart. Watch for ECG changes (peaked T waves, widening QRS), muscle weakness and arrhythmias — a high potassium with ECG changes needs immediate treatment: cardiac protection with calcium, insulin with glucose to shift potassium into cells, and removal strategies, all by protocol and order. Fluid overload shows as weight gain, rising blood pressure, oedema, crackles and breathlessness; strict fluid balance charts and daily weights are nursing work, not paperwork.',
            bodyAr:
              'الكهارل الذي يقتل هو البوتاسيوم. الطبيعي حوالي 3.5–5.0 مليمول/لتر؛ وفوق 6.0 حالة طارئة لأنه قد يوقف القلب. راقب تغيرات رسم القلب (موجات T مدببة وتوسع QRS) وضعف العضلات واضطراب النظم — فالبوتاسيوم المرتفع مع تغيرات رسم القلب يحتاج علاجاً فورياً: حماية القلب بالكالسيوم، وأنسولين مع جلوكوز لإدخال البوتاسيوم إلى الخلايا، واستراتيجيات الإزالة، وكلها بالبروتوكول والأمر الطبي. زيادة السوائل تظهر كزيادة وزن وارتفاع ضغط ووذمة وخراخر وضيق تنفس؛ وجداول توازن السوائل الدقيقة والوزن اليومي عمل تمريضي، وليست أوراقاً.',
            keyPoints: [
              'Potassium above 6.0 with ECG changes is an emergency',
              'Peaked T waves and widening QRS are the ECG warnings',
              'Daily weights and strict fluid balance are nursing work',
            ],
            keyPointsAr: [
              'بوتاسيوم فوق 6.0 مع تغيرات رسم قلب حالة طارئة',
              'موجات T المدببة وتوسع QRS علامات تحذير في رسم القلب',
              'الوزن اليومي وتوازن السوائل الدقيق عمل تمريضي',
            ],
          },
          {
            title: 'Key electrolytes and what imbalance looks like',
            titleAr: 'الشوارد الأساسية وكيف يبدو اختلالها',
            draft: true,
            bodyEn:
              'Four electrolytes dominate daily nursing decisions. Sodium (135-145 mmol/L) drives water balance and brain function: rapid shifts cause confusion and seizures. Potassium (3.5-5.0 mmol/L) drives the heart: high potassium can cause peaked T waves and fatal arrhythmia, low potassium causes weakness and flattened T waves. Calcium and magnesium matter for muscle, nerves and rhythm. Symptoms are often vague — weakness, cramps, palpitations, confusion — so the laboratory value and the ECG, not the complaint alone, guide urgency.',
            bodyAr:
              'أربع شوارد تهيمن على القرارات اليومية. الصوديوم (135-145 مليمول/لتر) يقود توازن الماء ووظيفة الدماغ، وتغيراته السريعة تسبب تشوشاً ونوبات. البوتاسيوم (3.5-5.0) يقود القلب: ارتفاعه قد يسبب موجات T مدببة وعدم انتظام قاتل، وانخفاضه ضعفاً وتسطح الموجات. الكالسيوم والمغنيسيوم مهمان للعضلات والأعصاب والنظم. الأعراض غالباً غامضة لذا القيمة المخبرية ورسم القلب هما ما يحددان الاستعجال لا الشكوى وحدها.',
            keyPoints: [
              'Sodium 135-145, potassium 3.5-5.0 mmol/L',
              'High potassium can be fatal — watch the ECG',
              'Symptoms are vague; labs and ECG guide urgency',
            ],
            keyPointsAr: [
              'الصوديوم 135-145 والبوتاسيوم 3.5-5.0 مليمول/لتر',
              'ارتفاع البوتاسيوم قد يكون قاتلاً — راقب رسم القلب',
              'الأعراض غامضة والمختبر ورسم القلب يحددان الاستعجال',
            ],
          },
          {
            title: 'Urine output as an early warning',
            titleAr: 'كمية البول كإنذار مبكر',
            draft: true,
            bodyEn:
              'The kidney reports trouble before most organs do. Oliguria — urine output below 0.5 mL per kilogram per hour — is an early sign of poor perfusion or acute kidney injury and should always trigger escalation, not just observation. Accurate intake and output charts, daily weights (a litre of fluid is a kilogram) and awareness of nephrotoxic drugs such as NSAIDs, aminoglycosides and contrast dye let nurses protect renal function. Compare everything with the patient\'s baseline: a creatinine that doubled from last week matters even inside the reference range.',
            bodyAr:
              'الكلى تعلن الخطر قبل معظم الأعضاء. قلة البول — أقل من 0.5 مل/كغ/ساعة — علامة مبكرة على ضعف التروية أو إصابة كلوية حادة ويجب أن تستدعي التصعيد لا المراقبة فقط. سجلات المدخول والمخرج الدقيقة والوزن اليومي (لتر السوائل يساوي كيلوغراماً) والوعي بالأدوات السامة للكلى كمضادات الالتهاب والأمينوجليكوزيدات وصبغة التباين تحمي الوظيفة الكلوية. قارن كل شيء بخط الأساس: كرياتينين تضاعف عن الأسبوع الماضي مهم حتى داخل النطاق المرجعي.',
            keyPoints: [
              'Oliguria is < 0.5 mL/kg/h — escalate it',
              'Daily weight: one kilogram is about one litre of fluid',
              'Know nephrotoxic drugs and compare with baseline',
            ],
            keyPointsAr: [
              'قلة البول أقل من 0.5 مل/كغ/ساعة وتحتاج تصعيداً',
              'الوزن اليومي: كل كيلوغرام يساوي لتراً من السوائل تقريباً',
              'اعرف الأدوية السامة للكلى وقارن بخط الأساس',
            ],
          },
        ],
      },
      {
        id: 'neph-02',
        level: 11,
        levelName: 'Specialty',
        unit: 'Dialysis & Nephrology',
        title: 'Dialysis Principles and Vascular Access Care',
        subtitle: 'Haemodialysis, peritoneal dialysis and protecting the lifeline',
        subtitleAr: 'الغسيل الدموي والبريتوني وحماية شريان الحياة',
        durationMin: 20,
        quizSetId: 'neph-quiz-01',
        sections: [
          {
            title: 'How the two dialyses differ',
            titleAr: 'الفرق بين الغسيلين',
            bodyEn:
              'Haemodialysis pumps blood through an external filter, usually three times a week for about four hours via a fistula, graft or central catheter; it removes fluid and waste quickly, so watch for hypotension, cramps and disequilibrium during and after sessions. Peritoneal dialysis uses the patient\'s peritoneum as the filter: dialysate fluid is instilled into the abdomen through a permanent catheter, dwells, then drains — done daily at home, either manually (CAPD) or by machine overnight (APD). Its great enemy is peritonitis, so exit-site care and sterile exchange technique decide outcomes.',
            bodyAr:
              'الغسيل الدموي يضخ الدم عبر مرشح خارجي، عادة ثلاث مرات أسبوعياً لحوالي أربع ساعات عبر ناسور أو طُعم أو قسطرة مركزية؛ ويزيل السوائل والفضلات بسرعة، لذا راقب هبوط الضغط والتقلصات واختلال التوازن أثناء الجلسات وبعدها. الغسيل البريتوني يستخدم بريتون المريض كمرشح: يُدخَل سائل الغسيل إلى البطن عبر قسطرة دائمة، ويبقى، ثم يُصرَّف — ويُجرى يومياً في المنزل إما يدوياً (CAPD) أو بجهاز ليلاً (APD). عدوه الأكبر هو التهاب البريتون، لذا العناية بموقع الخروج وتقنية التبادل المعقمة هما ما يحددان النتائج.',
            keyPoints: [
              'Haemodialysis: external filter, ~3 sessions a week',
              'Peritoneal dialysis: daily home exchanges via a catheter',
              'Watch hypotension in HD; peritonitis is the PD enemy',
            ],
            keyPointsAr: [
              'الغسيل الدموي: مرشح خارجي، حوالي 3 جلسات أسبوعياً',
              'الغسيل البريتوني: تبادلات يومية منزلية عبر قسطرة',
              'راقب هبوط الضغط في الدموي؛ والتهاب البريتون عدو البريتوني',
            ],
          },
          {
            title: 'The access is a lifeline',
            titleAr: 'الوصلة هي شريان الحياة',
            bodyEn:
              'An arteriovenous fistula takes weeks to mature and should last years — protect it. Check the thrill (a buzzing vibration) and bruit before and after sessions; their loss can mean clotting. Never take blood pressure, draw blood or place an IV line in the fistula arm. Teach the patient the same rules, to wash the site before sessions, and to report redness, swelling, pain or bleeding. Central catheters are for access only — never for routine blood draws or infusions outside dialysis protocol — and caps are handled with strict aseptic technique. After needle removal, press the site for the ordered minutes and recheck bleeding before the patient leaves.',
            bodyAr:
              'الناسور الشرياني الوريدي يحتاج أسابيع لينضج ويجب أن يعيش سنوات — فاحمِه. افحص الرعشة (اهتزاز طنّان) والنفخة قبل الجلسات وبعدها؛ ففقدانهما قد يعني تجلطاً. لا تقس الضغط ولا تسحب دماً ولا تضع خطاً وريدياً في ذراع الناسور أبداً. علّم المريض القواعد نفسها، وغسل الموقع قبل الجلسات، والإبلاغ عن احمرار أو تورم أو ألم أو نزيف. القساطر المركزية للوصول فقط — لا تُستخدم أبداً لسحب الدم الروتيني أو التسريبات خارج بروتوكول الغسيل — وأغطيتها تُعامل بتقنية معقمة صارمة. بعد إزالة الإبرة اضغط على الموقع للدقائق المطلوبة وأعد فحص النزيف قبل مغادرة المريض.',
            keyPoints: [
              'Check thrill and bruit; their loss can mean clotting',
              'No BP, blood draws or IVs in the fistula arm — ever',
              'Catheter lumens are for dialysis access only',
            ],
            keyPointsAr: [
              'افحص الرعشة والنفخة؛ ففقدانهما قد يعني تجلطاً',
              'لا ضغط ولا سحب دم ولا خطوط وريدية في ذراع الناسور — أبداً',
              'فتحات القسطرة للوصول للغسيل فقط',
            ],
          },
        ],
      },
    ],
    quizSets: [
      {
        id: 'neph-quiz-01',
        title: 'Dialysis & Nephrology Quiz',
        titleAr: 'اختبار غسيل الكلى وأمراض الكلى',
        description: '4 questions on kidney function, potassium, dialysis and access care.',
        descriptionAr: '4 أسئلة عن وظيفة الكلى والبوتاسيوم والغسيل والعناية بالوصلة.',
        category: 'Specialty Quiz',
        level: 11,
        questions: [
          {
            id: 'neph-q01',
            question: 'A kidney patient\'s ECG shows peaked T waves and the lab calls: potassium 6.8 mmol/L. What is the priority?',
            questionAr: 'رسم قلب مريض كلى يُظهر موجات T مدببة، والمعمل يتصل: بوتاسيوم 6.8 مليمول/لتر. ما الأولوية؟',
            options: [
              'Recheck the potassium tomorrow morning',
              'Give the patient a low-potassium diet sheet',
              'Urgent treatment — cardiac protection and shifting potassium into cells by protocol',
              'Hold the evening diuretic and document',
            ],
            optionsAr: [
              'إعادة فحص البوتاسيوم صباح الغد',
              'إعطاء المريض ورقة نظام قليل البوتاسيوم',
              'علاج عاجل — حماية القلب وإدخال البوتاسيوم للخلايا بالبروتوكول',
              'إيقاف مدر المساء والتوثيق',
            ],
            correctIndex: 2,
            explanation:
              'Potassium above 6.0 with ECG changes is a life-threatening emergency: cardiac membrane protection with calcium, then insulin with glucose to shift potassium into cells, then removal strategies — all by urgent protocol and medical order.',
            explanationAr:
              'البوتاسيوم فوق 6.0 مع تغيرات رسم القلب حالة طارئة تهدد الحياة: حماية غشاء القلب بالكالسيوم، ثم أنسولين مع جلوكوز لإدخال البوتاسيوم للخلايا، ثم استراتيجيات الإزالة — وكلها بروتوكول عاجل وأمر طبي.',
          },
          {
            id: 'neph-q02',
            question: 'Urine output has been 0.3 mL/kg/hour for the last 4 hours. What does this suggest and what should the nurse do?',
            questionAr: 'إدرار البول 0.3 مل/كغ/ساعة منذ 4 ساعات. ماذا يوحي هذا وماذا يفعل الممرض؟',
            options: [
              'Normal variation; continue routine care',
              'Oliguria suggesting acute kidney injury; assess and report',
              'Dehydration only; encourage oral fluids without reporting',
              'Catheter blockage; flush it without telling anyone',
            ],
            optionsAr: [
              'تفاوت طبيعي؛ أكمل الرعاية الروتينية',
              'قلة بول توحي بإصابة كلوية حادة؛ قيّم وبلّغ',
              'جفاف فقط؛ شجّع السوائل الفموية دون إبلاغ',
              'انسداد قسطرة؛ اغسلها دون إخبار أحد',
            ],
            correctIndex: 1,
            explanation:
              'Urine output under 0.5 mL/kg/hour for several hours is oliguria — an early warning of acute kidney injury. Assess volume status, blood pressure, medicines and obstruction, and report: kidneys whisper before they fail.',
            explanationAr:
              'إدرار بول أقل من 0.5 مل/كغ/ساعة لعدة ساعات هو قلة بول — علامة تحذير مبكرة لإصابة كلوية حادة. قيّم حالة السوائل والضغط والأدوية والانسداد، وبلّغ: فالكلى تهمس قبل أن تفشل.',
          },
          {
            id: 'neph-q03',
            question: 'Which action is never acceptable in the arm with an arteriovenous fistula?',
            questionAr: 'أي إجراء غير مقبول أبداً في الذراع التي بها ناسور شرياني وريدي؟',
            options: [
              'Gentle washing before dialysis',
              'Feeling for the thrill',
              'Measuring blood pressure or inserting an IV line',
              'Elevating the arm on a pillow',
            ],
            optionsAr: [
              'الغسل الرقيق قبل الغسيل',
              'جس الرعشة',
              'قياس الضغط أو تركيب خط وريدي',
              'رفع الذراع على وسادة',
            ],
            correctIndex: 2,
            explanation:
              'The fistula is a lifeline: no blood pressure cuffs, blood draws or IV lines in that arm, ever. Check thrill and bruit instead; teach the patient to refuse procedures on that arm.',
            explanationAr:
              'الناسور شريان حياة: لا أكمام ضغط ولا سحب دم ولا خطوط وريدية في تلك الذراع أبداً. افحص الرعشة والنفخة بدلاً من ذلك؛ وعلّم المريض أن يرفض الإجراءات على تلك الذراع.',
          },
          {
            id: 'neph-q04',
            question: 'A peritoneal dialysis patient reports cloudy drained fluid and abdominal pain. What is the likely problem?',
            questionAr: 'مريض غسيل بريتوني يشكو من سائل مصفّى عكر وألم في البطن. ما المشكلة المحتملة؟',
            options: [
              'Normal protein loss',
              'Peritonitis — a serious infection needing urgent contact with the dialysis unit',
              'Constipation',
              'Too much fluid in the exchange',
            ],
            optionsAr: [
              'فقدان بروتين طبيعي',
              'التهاب بريتون — عدوى خطيرة تحتاج اتصالاً عاجلاً بوحدة الغسيل',
              'إمساك',
              'كمية سائل زائدة في التبادل',
            ],
            correctIndex: 1,
            explanation:
              'Cloudy effluent with abdominal pain is peritonitis until proven otherwise — the major complication of peritoneal dialysis. The patient should contact the dialysis unit urgently; fluid is sent for culture and intraperitoneal antibiotics are usually given.',
            explanationAr:
              'السائل العكر مع ألم البطن هو التهاب بريتون حتى يثبت العكس — وهو المضاعفة الكبرى للغسيل البريتوني. يجب على المريض الاتصال بوحدة الغسيل عاجلاً؛ ويُرسل السائل للمزرعة ويُعطى عادة مضادات حيوية داخل البريتون.',
          },
        ],
      },
    ],
    decks: [
      {
        id: 'neph-deck-01',
        title: 'Dialysis & Kidney Essentials',
        titleAr: 'أساسيات غسيل الكلى',
        description: '6 cards: eGFR, potassium, oliguria, dialysis types and access rules.',
        descriptionAr: '6 بطاقات: الـ eGFR والبوتاسيوم وقلة البول وأنواع الغسيل وقواعد الوصلة.',
        cards: [
          {
            id: 'neph-c01',
            front: 'Normal eGFR and CKD staging',
            frontAr: 'الـ eGFR الطبيعي وتصنيف مرض الكلى المزمن',
            back: 'Normal ≈90+. Chronic kidney disease is staged 1–5 by eGFR.',
            backAr: 'الطبيعي ≈90 فأكثر. ومرض الكلى المزمن يُصنّف من 1 إلى 5 حسب الـ eGFR.',
          },
          {
            id: 'neph-c02',
            front: 'Danger potassium level',
            frontAr: 'مستوى البوتاسيوم الخطر',
            back: 'Normal 3.5–5.0 mmol/L; above 6.0 with ECG changes (peaked T, wide QRS) is an emergency.',
            backAr: 'الطبيعي 3.5–5.0 مليمول/لتر؛ وفوق 6.0 مع تغيرات رسم قلب (T مدببة وQRS واسع) حالة طارئة.',
          },
          {
            id: 'neph-c03',
            front: 'Define oliguria',
            frontAr: 'عرّف قلة البول',
            back: 'Urine output under 0.5 mL/kg/hour for several hours — an early sign of acute kidney injury.',
            backAr: 'إدرار بول أقل من 0.5 مل/كغ/ساعة لعدة ساعات — علامة مبكرة لإصابة كلوية حادة.',
          },
          {
            id: 'neph-c04',
            front: 'Haemodialysis vs peritoneal dialysis',
            frontAr: 'الغسيل الدموي مقابل البريتوني',
            back: 'HD: external filter ~3×/week via fistula/graft/catheter. PD: daily home exchanges through the peritoneum.',
            backAr: 'الدموي: مرشح خارجي ~3 مرات أسبوعياً عبر ناسور/طُعم/قسطرة. البريتوني: تبادلات يومية منزلية عبر البريتون.',
          },
          {
            id: 'neph-c05',
            front: 'Three things never done on the fistula arm',
            frontAr: 'ثلاثة أشياء لا تُفعل أبداً في ذراع الناسور',
            back: 'No blood pressure measurement, no blood draws, no IV lines.',
            backAr: 'لا قياس ضغط، ولا سحب دم، ولا خطوط وريدية.',
          },
          {
            id: 'neph-c06',
            front: 'Signs of PD peritonitis',
            frontAr: 'علامات التهاب البريتون في الغسيل البريتوني',
            back: 'Cloudy drained fluid, abdominal pain, sometimes fever — urgent contact with the dialysis unit.',
            backAr: 'سائل مصفّى عكر وألم بطن وأحياناً حمى — اتصال عاجل بوحدة الغسيل.',
          },
        ],
      },
    ],
  },
  {
    id: 'home',
    name: 'Home Care',
    nameAr: 'الرعاية المنزلية',
    tagline: 'Safe care where the patient actually lives',
    taglineAr: 'رعاية آمنة حيث يعيش المريض فعلاً',
    description:
      'Home care nursing brings clinical skill into the patient\'s own environment: assessing safety at home, managing medicines for older adults, supporting family carers, and recognising deterioration outside the hospital.',
    descriptionAr:
      'تمريض الرعاية المنزلية يأتي بالمهارة السريرية إلى بيئة المريض الحقيقية: تقييم الأمان في المنزل، وإدارة أدوية كبار السن، ودعم مقدمي الرعاية من الأهل، واكتشاف التدهور خارج المستشفى.',
    standards: ['WHO', 'ICN', 'QSEN', 'NCLEX'],
    lessons: [
      {
        id: 'home-01',
        level: 13,
        levelName: 'Specialty',
        unit: 'Home Care',
        title: 'The Safe Home Visit and Medicines Management',
        subtitle: 'Assess the environment, the person and the pillbox',
        subtitleAr: 'قيّم البيئة والشخص وعلبة الأدوية',
        durationMin: 18,
        quizSetId: 'home-quiz-01',
        sections: [
          {
            title: 'Assess the environment and the person',
            titleAr: 'قيّم البيئة والشخص',
            bodyEn:
              'The home is a clinical space you do not control. On every visit scan for fall hazards (loose rugs, wires, poor lighting, stairs without rails), fire and hygiene risks, and whether the patient can reach water, food, toilet and telephone. Assess the person with the same rigour as a ward round: vitals, skin, mobility, nutrition, cognition and mood. Plan your own safety too: tell the team where you are, park facing out, carry a charged phone, and leave if a situation feels unsafe — document and report concerns such as neglect or abuse through the safeguarding pathway.',
            bodyAr:
              'المنزل مساحة سريرية لا تتحكم فيها. في كل زيارة افحص مخاطر السقوط (سجاد غير مثبت وأسلاك وإضاءة ضعيفة وسلالم بلا درابزين) ومخاطر الحريق والنظافة، وهل يستطيع المريض الوصول للماء والطعام والحمام والهاتف. قيّم الشخص بنفس دقة جولة الجناح: العلامات الحيوية والجلد والحركة والتغذية والإدراك والمزاج. وخطط لسلامتك أنت أيضاً: أخبر الفريق بمكانك، وأوقف سيارتك متجهة للخارج، واحمل هاتفاً مشحوناً، وغادر إن شعرت بعدم أمان — وثّق وبلّغ عن ملاحظات كالإهمال أو سوء المعاملة عبر مسار الحماية.',
            keyPoints: [
              'Scan every home for falls, fire and hygiene risks',
              'Assess the person with ward-round rigour',
              'Plan your own safety; report neglect through safeguarding',
            ],
            keyPointsAr: [
              'افحص كل منزل لمخاطر السقوط والحريق والنظافة',
              'قيّم الشخص بدقة جولة الجناح',
              'خطط لسلامتك؛ وبلّغ عن الإهمال عبر مسار الحماية',
            ],
          },
          {
            title: 'Medicines for older adults at home',
            titleAr: 'أدوية كبار السن في المنزل',
            bodyEn:
              'Polypharmacy is the norm in older home-care patients, and every medicine is a risk to balance. Do a brown-bag review: ask for every medicine the patient actually takes, including over-the-counter products and herbal remedies, and compare it against the prescribed list — discrepancies are common and dangerous. Watch for high-alert medicines (anticoagulants, insulin, opioids, digoxin), duplicate therapies, expired stock and medicines stopped but still in the cupboard. Use pill organisers and large-print schedules, and teach one change at a time. Ask at every visit: any new medicine, any side effect, any fall or confusion since last time?',
            bodyAr:
              'تعدد الأدوية هو القاعدة في مرضى الرعاية المنزلية من كبار السن، وكل دواء خطر يجب موازنته. نفّذ مراجعة «الكيس البني»: اطلب كل دواء يتناوله المريض فعلاً، بما فيه ما يُصرف دون وصفة والأعشاب، وقارنه بالقائمة الموصوفة — فالتعارضات شائعة وخطيرة. راقب الأدوية عالية الخطورة (مضادات التجلط والأنسولين والأفيونات والديجوكسين) والأدوية المكررة والمخزون منتهي الصلاحية والأدوية الموقوفة لكنها ما زالت في الدولاب. استخدم منظمات الحبوب وجداول بخط كبير، وعلّم تغييراً واحداً في كل مرة. واسأل في كل زيارة: أي دواء جديد؟ أي أثر جانبي؟ أي سقوط أو تشوش منذ المرة الماضية؟',
            keyPoints: [
              'Brown-bag review: what they take vs what is prescribed',
              'Anticoagulants, insulin, opioids and digoxin are high-alert',
              'One teaching change per visit; ask about falls and confusion',
            ],
            keyPointsAr: [
              'مراجعة الكيس البني: ما يتناوله فعلاً مقابل الموصوف',
              'مضادات التجلط والأنسولين والأفيونات والديجوكسين عالية الخطورة',
              'تغيير تعليمي واحد لكل زيارة؛ واسأل عن السقوط والتشوش',
            ],
          },
        ],
      },
      {
        id: 'home-02',
        level: 13,
        levelName: 'Specialty',
        unit: 'Home Care',
        title: 'Family Carers and Recognising Deterioration',
        subtitle: 'Support the supporter, and spot the decline early',
        subtitleAr: 'ادعم من يدعم، ولاحظ التدهور مبكراً',
        durationMin: 18,
        quizSetId: 'home-quiz-01',
        sections: [
          {
            title: 'Supporting the family carer',
            titleAr: 'دعم مقدم الرعاية من الأهل',
            bodyEn:
              'Behind most home patients is a family member doing nursing work without training: lifting, washing, medicines, wound dressings and the worry that never clocks off. Assess the carer as well as the patient — exhaustion, back pain, low mood and social isolation are warning signs of carer breakdown, which usually ends with both people in hospital. Teach practical skills in short sessions (safe moving and handling, skin care, medicine routines), involve the carer in the care plan, and connect them with respite options and carer support services where they exist. Ask directly: how are YOU coping?',
            bodyAr:
              'خلف معظم مرضى المنزل فرد من الأهل يقوم بعمل تمريضي بلا تدريب: الرفع والغسل والأدوية وضمادات الجروح والقلق الذي لا ينتهي بانتهاء الوردية. قيّم مقدم الرعاية كما تقيّم المريض — فالإنهاك وآلام الظهر والمزاج المنخفض والعزلة الاجتماعية علامات تحذير لانهيار مقدم الرعاية، الذي ينتهي عادة بدخول الاثنين المستشفى. علّم المهارات العملية في جلسات قصيرة (النقل الآمن والعناية بالجلد وروتين الأدوية)، وأشرك مقدم الرعاية في خطة الرعاية، واربطه بخيارات الرعاية المؤقتة وخدمات دعم مقدمي الرعاية حيث توجد. واسأل مباشرة: كيف تتدبر أنت أمورك؟',
            keyPoints: [
              'Assess the carer: exhaustion, pain, mood, isolation',
              'Carer breakdown usually hospitalises two people',
              'Teach skills in short sessions; link to respite support',
            ],
            keyPointsAr: [
              'قيّم مقدم الرعاية: الإنهاك والألم والمزاج والعزلة',
              'انهيار مقدم الرعاية يُدخل شخصين المستشفى عادة',
              'علّم المهارات في جلسات قصيرة؛ واربطه بالدعم المؤقت',
            ],
          },
          {
            title: 'Deterioration outside hospital',
            titleAr: 'التدهور خارج المستشفى',
            bodyEn:
              'Without monitors and rounds, early deterioration shows as change from baseline: new confusion or drowsiness, reduced fluid intake, new falls, breathlessness at rest, or simply "he is not himself today". Families notice first — their worry is data. Use a structured check: vital signs if you have the kit, hydration signs, skin, breathing effort, and a clear comparison with the patient\'s normal. New confusion is not dementia until assessed: think infection (urinary and chest are the classics), hypoxia, low sugar, dehydration and medicine side effects. Know the escalation route before you need it: who to call, what counts as urgent, and when to call an ambulance.',
            bodyAr:
              'بدون أجهزة مراقبة وجولات، يظهر التدهور المبكر كتغيّر عن الأساس: تشوش أو نعاس جديد، وقلة تناول السوائل، وسقطات جديدة، وضيق تنفس عند الراحة، أو ببساطة «هو ليس هو اليوم». الأهل يلاحظون أولاً — فقلقهم بيانات. استخدم فحصاً منظماً: العلامات الحيوية إن توفرت الأدوات، وعلامات الترطيب، والجلد، وجهد التنفس، ومقارنة واضحة بما هو طبيعي للمريض. التشوش الجديد ليس خرفاً حتى يُقيَّم: فكّر في العدوى (البولية والصدرية هما الأشهر) ونقص الأكسجين وهبوط السكر والجفاف والآثار الجانبية للأدوية. واعرف مسار التصعيد قبل أن تحتاجه: من تتصل به، وما يعتبر عاجلاً، ومتى تطلب الإسعاف.',
            keyPoints: [
              'Deterioration shows as change from baseline — family worry is data',
              'New confusion: think infection, hypoxia, sugar, dehydration, drugs',
              'Know the escalation route before you need it',
            ],
            keyPointsAr: [
              'التدهور يظهر كتغيّر عن الأساس — وقلق الأهل بيانات',
              'التشوش الجديد: فكّر في العدوى ونقص الأكسجين والسكر والجفاف والأدوية',
              'اعرف مسار التصعيد قبل أن تحتاجه',
            ],
          },
        ],
      },
    ],
    quizSets: [
      {
        id: 'home-quiz-01',
        title: 'Home Care Nursing Quiz',
        titleAr: 'اختبار تمريض الرعاية المنزلية',
        description: '4 questions on home safety, medicines, carers and deterioration.',
        descriptionAr: '4 أسئلة عن أمان المنزل والأدوية ومقدمي الرعاية والتدهور.',
        category: 'Specialty Quiz',
        level: 13,
        questions: [
          {
            id: 'home-q01',
            question: 'On a first home visit to an older patient, which combination most urgently needs fixing for fall prevention?',
            questionAr: 'في أول زيارة منزلية لمريض مسن، أي مجموعة تحتاج إصلاحاً عاجلاً للوقاية من السقوط؟',
            options: [
              'Family photos on the stairs and a bright kitchen',
              'Loose rugs, wires across walkways and poor lighting',
              'A garden and a pet cat',
              'A television in the bedroom',
            ],
            optionsAr: [
              'صور عائلية على السلم ومطبخ مضيء',
              'سجاد غير مثبت وأسلاك في الممرات وإضاءة ضعيفة',
              'حديقة وقطة أليفة',
              'تلفاز في غرفة النوم',
            ],
            correctIndex: 1,
            explanation:
              'Loose rugs, trailing wires and poor lighting are the classic modifiable fall hazards at home. Fixing the environment prevents the fracture that ends independent living.',
            explanationAr:
              'السجاد غير المثبت والأسلاك الممتدة والإضاءة الضعيفة هي مخاطر السقوط التقليدية القابلة للتعديل في المنزل. إصلاح البيئة يمنع الكسر الذي ينهي الاستقلالية.',
          },
          {
            id: 'home-q02',
            question: 'A brown-bag medicine review means asking the patient to…',
            questionAr: 'مراجعة الكيس البني للأدوية تعني أن تطلب من المريض…',
            options: [
              'Show every medicine they actually take, including over-the-counter and herbal products',
              'Bring only the prescribed tablets',
              'List their allergies',
              'Show their hospital discharge letter only',
            ],
            optionsAr: [
              'إظهار كل دواء يتناوله فعلاً، بما فيه ما دون وصفة والأعشاب',
              'إحضار الأقراص الموصوفة فقط',
              'سرد حساسياته',
              'إظهار خطاب خروج المستشفى فقط',
            ],
            correctIndex: 0,
            explanation:
              'The brown-bag review compares everything the patient actually takes — prescribed, over-the-counter, herbal — against the prescribed list. Duplicates, interactions and stopped-but-kept medicines surface only when everything is on the table.',
            explanationAr:
              'مراجعة الكيس البني تقارن كل ما يتناوله المريض فعلاً — موصوفاً ودون وصفة وأعشاباً — بالقائمة الموصوفة. التكرار والتفاعلات والأدوية الموقوفة لكن المحتفظ بها لا تظهر إلا عندما يكون كل شيء على الطاولة.',
          },
          {
            id: 'home-q03',
            question: 'A daughter caring for her father says she has not slept properly in weeks and her back hurts constantly. This is…',
            questionAr: 'ابنة ترعى والدها تقول إنها لم تنم جيداً منذ أسابيع وظهرها يؤلمها باستمرار. هذا…',
            options: [
              'Not the nurse\'s concern — the patient is the focus',
              'A warning sign of carer breakdown needing support and respite options',
              'A reason to move the father to hospital immediately',
              'Normal and requires no action',
            ],
            optionsAr: [
              'ليس من شأن الممرض — التركيز هو المريض',
              'علامة تحذير لانهيار مقدمة الرعاية تحتاج دعماً وخيارات رعاية مؤقتة',
              'سبب لنقل الأب للمستشفى فوراً',
              'طبيعي ولا يتطلب إجراءً',
            ],
            correctIndex: 1,
            explanation:
              'Exhaustion and pain in a family carer warn of carer breakdown — which usually ends with two patients instead of one. Assess the carer, teach safe handling, and connect to respite and support services.',
            explanationAr:
              'الإنهاك والألم في مقدم رعاية من الأهل ينذران بانهياره — وهو ما ينتهي عادة بمريضين بدل مريض واحد. قيّم مقدم الرعاية، وعلّم النقل الآمن، واربطه بخدمات الرعاية المؤقتة والدعم.',
          },
          {
            id: 'home-q04',
            question: 'A family reports their older father is newly confused since yesterday. What should the nurse think first?',
            questionAr: 'تبلغ عائلة أن والدهم المسن أصبح مشوشاً حديثاً منذ الأمس. بماذا يجب أن يفكر الممرض أولاً؟',
            options: [
              'Dementia has started; no action needed',
              'Old age; reassure the family',
              'An acute cause — infection, hypoxia, low sugar, dehydration or medicine side effects — and assess',
              'Psychiatric illness; refer to a psychiatrist next month',
            ],
            optionsAr: [
              'بدأ الخرف؛ لا حاجة لإجراء',
              'الشيخوخة؛ طمأن العائلة',
              'سبب حاد — عدوى أو نقص أكسجين أو هبوط سكر أو جفاف أو أثر جانبي لدواء — وقيّم',
              'مرض نفسي؛ أحِله لطبيب نفسي الشهر القادم',
            ],
            correctIndex: 2,
            explanation:
              'New confusion is delirium until proven otherwise, not dementia. The classic causes at home are urinary and chest infections, hypoxia, hypoglycaemia, dehydration and medicines. Assess and escalate — delirium is a medical urgency.',
            explanationAr:
              'التشوش الجديد هو هذيان حتى يثبت العكس، وليس خرفاً. الأسباب التقليدية في المنزل هي العدوى البولية والصدرية ونقص الأكسجين وهبوط السكر والجفاف والأدوية. قيّم وصعّد — فالهذيان حالة طبية عاجلة.',
          },
        ],
      },
    ],
    decks: [
      {
        id: 'home-deck-01',
        title: 'Home Care Essentials',
        titleAr: 'أساسيات الرعاية المنزلية',
        description: '6 cards: home safety, medicines review, carer support and deterioration.',
        descriptionAr: '6 بطاقات: أمان المنزل ومراجعة الأدوية ودعم مقدم الرعاية والتدهور.',
        cards: [
          {
            id: 'home-c01',
            front: 'Classic fall hazards at home',
            frontAr: 'مخاطر السقوط التقليدية في المنزل',
            back: 'Loose rugs, trailing wires, poor lighting, stairs without rails.',
            backAr: 'سجاد غير مثبت، وأسلاك ممتدة، وإضاءة ضعيفة، وسلالم بلا درابزين.',
          },
          {
            id: 'home-c02',
            front: 'What is a brown-bag review?',
            frontAr: 'ما مراجعة الكيس البني؟',
            back: 'Compare every medicine the patient actually takes (incl. OTC and herbal) against the prescribed list.',
            backAr: 'مقارنة كل دواء يتناوله المريض فعلاً (بما فيه ما دون وصفة والأعشاب) بالقائمة الموصوفة.',
          },
          {
            id: 'home-c03',
            front: 'High-alert medicines at home',
            frontAr: 'الأدوية عالية الخطورة في المنزل',
            back: 'Anticoagulants, insulin, opioids, digoxin.',
            backAr: 'مضادات التجلط، والأنسولين، والأفيونات، والديجوكسين.',
          },
          {
            id: 'home-c04',
            front: 'Warning signs of carer breakdown',
            frontAr: 'علامات تحذير لانهيار مقدم الرعاية',
            back: 'Exhaustion, back pain, low mood, social isolation — support and respite before two people become patients.',
            backAr: 'الإنهاك وآلام الظهر والمزاج المنخفض والعزلة الاجتماعية — دعم ورعاية مؤقتة قبل أن يصبح شخصان مريضين.',
          },
          {
            id: 'home-c05',
            front: 'New confusion at home: think first of…',
            frontAr: 'التشوش الجديد في المنزل: فكّر أولاً في…',
            back: 'Infection (urinary, chest), hypoxia, low sugar, dehydration, medicine side effects — delirium, not dementia.',
            backAr: 'عدوى (بولية وصدرية)، ونقص أكسجين، وهبوط سكر، وجفاف، وآثار جانبية للأدوية — هذيان وليس خرفاً.',
          },
          {
            id: 'home-c06',
            front: 'Your own safety on a home visit',
            frontAr: 'سلامتك أنت في الزيارة المنزلية',
            back: 'Tell the team where you are, park facing out, charged phone, leave if unsafe and report.',
            backAr: 'أخبر الفريق بمكانك، وأوقف سيارتك متجهة للخارج، وهاتف مشحون، وغادر إن شعرت بعدم أمان وبلّغ.',
          },
        ],
      },
    ],
  },
];
