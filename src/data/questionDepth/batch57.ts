/**
 * Phase 57 question depth, batch 57 — quiz-NV-L17-032 (Teaching in the
 * Community and Group Education), quiz-NV-L17-033 (Reflective Practice
 * and Learning from Experience), quiz-NV-L17-034 (Continuing Professional
 * Development for Nurses), quiz-NV-L17-035 (Clinical Integration and Case
 * Synthesis in Evidence-Based Practice and Informatics), quiz-NV-L17-036
 * (Evidence, Research and Informatics Review, Exam Preparation and Safety
 * Synthesis) and quiz-NV-L18-001 (Advanced Practice Roles).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH57_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L17-032 — Teaching in the Community and Group Education
  'q-L17-032-01': {
    vignette: { en: 'A village asks for help with diarrhoea in young children.', ar: 'قرية تطلب مساعدة بشأن إسهال أطفال صغار.' },
    optionRationales: [
      { en: 'Hospital promotion topics ignore what community actually worries about.', ar: 'مواضيع ترويج مستشفى تتجاهل ما يقلق مجتمعاً فعلاً.' },
      { en: 'Correct — community priorities and concerns anchor relevant education design.', ar: 'صحيح — أولويات ومخاوف مجتمع ترسخ تصميم تعليم ذي صلة.' },
      { en: 'Leaflet stock should never dictate community health priorities.', ar: 'مخزون نشرات لا يجب أن يملي أولويات صحة مجتمع أبداً.' },
      { en: 'Teacher preference matters less than audience felt needs.', ar: 'تفضيل معلمة يهم أقل من احتياجات جمهور محسوسة.' },
    ],
  },
  'q-L17-032-02': {
    vignette: { en: 'Attendance is low despite posters all over the neighbourhood.', ar: 'حضور منخفض رغم ملصقات في كل الحي.' },
    optionRationales: [
      { en: 'Unfamiliar private clinics carry no local trust or relationships.', ar: 'عيادات خاصة غير مألوفة لا تحمل ثقة أو علاقات محلية.' },
      { en: 'Correct — trusted local leaders lend credibility and bring people.', ar: 'صحيح — قادة محليون موثوقون يمنحون مصداقية ويجلبون ناساً.' },
      { en: 'Distant billboards build no relationship with this community.', ar: 'لوحات بعيدة لا تبني علاقة بهذا المجتمع.' },
      { en: 'National advertisements cannot substitute for local trusted voices.', ar: 'إعلانات وطنية لا تستبدل أصواتاً محلية موثوقة.' },
    ],
  },
  'q-L17-032-03': {
    vignette: { en: 'Mothers leave a session chatting about what they heard.', ar: 'أمهات يغادرن جلسة يتحدثن عما سمعنه.' },
    optionRationales: [
      { en: 'Maximum messages guarantee almost none are remembered afterwards.', ar: 'رسائل قصوى تضمن نسيان معظمها بعدها تقريباً.' },
      { en: 'Correct — few simple messages survive retelling to other people.', ar: 'صحيح — رسائل بسيطة قليلة تنجو بإعادة رواية لآخرين.' },
      { en: 'Fifteen messages overwhelm any community audience completely today.', ar: 'خمس عشرة رسالة ترهق أي جمهور مجتمع تماماً اليوم.' },
      { en: 'Per family messages fragment the shared core content.', ar: 'رسائل لكل عائلة تجزئ محتوى أساسياً مشتركاً.' },
    ],
  },
  'q-L17-032-04': {
    vignette: { en: 'Young mothers listen closely to a neighbour educator today.', ar: 'أمهات شابات يصغين باهتمام لمعلمة جارة اليوم.' },
    optionRationales: [
      { en: 'Cheapness alone is not why peer educators work.', ar: 'رخص وحده ليس سبب نجاح معلمي أقران.' },
      { en: 'Correct — shared language, experience and credibility open doors nurses cannot.', ar: 'صحيح — لغة وخبرة ومصداقية مشتركة تفتح أبواباً لا تستطيعها ممرضات.' },
      { en: 'Peers usually have less, not more, clinical training.', ar: 'أقران عادة لديهم تدريب سريري أقل، لا أكثر.' },
      { en: 'Prescribing sits outside peer educator role and training.', ar: 'وصف أدوية خارج دور وتدريب معلم أقران.' },
    ],
  },
  'q-L17-032-05': {
    vignette: { en: 'A group nods along to handwashing steps being explained.', ar: 'مجموعة تومئ لخطوات غسل يدين تُشرح.' },
    optionRationales: [
      { en: 'Group yes answers hide individual misunderstanding very reliably.', ar: 'إجابات نعم جماعية تخفي سوء فهم فردي بموثوقية كبيرة.' },
      { en: 'Correct — demonstration or explaining back proves understanding visibly.', ar: 'صحيح — عرض أو شرح عائد يثبت فهماً بشكل ظاهر.' },
      { en: 'Rereading aloud repeats exposure without checking comprehension gained.', ar: 'إعادة قراءة بصوت تكرر تعرضاً دون فحص فهم مكتسب.' },
      { en: 'Leaflets taken measure distribution, never understanding achieved afterwards.', ar: 'نشرات مأخوذة تقيس توزيعاً، لا فهماً محققاً بعدها أبداً.' },
    ],
  },
  'q-L17-032-06': {
    vignette: { en: 'Silence falls whenever contraception is mentioned in mixed company.', ar: 'صمت يسقط كلما ذُكر منع حمل بصحبة مختلطة.' },
    optionRationales: [
      { en: 'Forcing discussion shames participants and empties future sessions.', ar: 'فرض نقاش يخزي مشاركين ويفرغ جلسات مستقبلية.' },
      { en: 'Correct — separate sessions or anonymous questions enable free speaking.', ar: 'صحيح — جلسات منفصلة أو أسئلة مجهولة تمكّن كلاماً حراً.' },
      { en: 'Cancelling abandons a health need community still has.', ar: 'إلغاء يهجر حاجة صحية ما زال مجتمع يملكها.' },
      { en: 'Men only discussion excludes those most affected directly.', ar: 'نقاش رجال فقط يستبعد الأكثر تأثراً مباشرة.' },
    ],
  },
  'q-L17-032-07': {
    vignette: { en: 'A programme report claims excellent reach this quarter already.', ar: 'تقرير برنامج يدعي وصولاً ممتازاً هذا الربع أصلاً.' },
    optionRationales: [
      { en: 'Printed leaflets may never reach a single person.', ar: 'نشرات مطبوعة قد لا تصل شخصاً واحداً أبداً.' },
      { en: 'Correct — who came, first timers and unreached groups define reach.', ar: 'صحيح — من جاء وقادمون أولاً ومجموعات غير موصولة تعرّف وصولاً.' },
      { en: 'Satisfaction among attendees says nothing about absent groups.', ar: 'رضا حاضرين لا يقول شيئاً عن مجموعات غائبة.' },
      { en: 'Slide counts measure presentation length, not population reached.', ar: 'أعداد شرائح تقيس طول عرض، لا سكاناً موصولين.' },
    ],
  },
  'q-L17-032-08': {
    vignette: { en: 'Parents whisper that vaccines made a neighbour child ill.', ar: 'آباء يهمسون أن لقاحات أمرضت طفل جار.' },
    optionRationales: [
      { en: 'Ignoring rumours lets fear spread completely unchallenged locally.', ar: 'تجاهل شائعات يدع خوفاً ينتشر دون تحدٍ محلياً تماماً.' },
      { en: 'Correct — acknowledge concern, share trusted facts, involve local leaders.', ar: 'صحيح — اعترف بقلق وشارك حقائق موثوقة وأشرك قادة محليين.' },
      { en: 'Calling people ignorant destroys trust and hardens refusal.', ar: 'وصف ناس بجهل يدمر ثقة ويصلب رفضاً.' },
      { en: 'Stopping vaccination surrenders children to preventable disease risk.', ar: 'إيقاف تطعيم يسلم أطفالاً لخطر مرض قابل منع.' },
    ],
  },
  'q-L17-032-09': {
    vignette: { en: 'Funding ends next year; the nurse asks what survives.', ar: 'تمويل ينتهي العام القادم؛ ممرضة تسأل ما ينجو.' },
    optionRationales: [
      { en: 'Visiting delivery collapses the moment visits stop coming.', ar: 'تقديم زائر ينهار لحظة توقف زيارات عن المجيء.' },
      { en: 'Correct — trained supported local people continue activity without outsiders.', ar: 'صحيح — محليون مدربون مدعومون يستمرون نشاطاً دون غرباء.' },
      { en: 'Donated leaflets run out and teach nobody interactively.', ar: 'نشرات متبرع بها تنفد ولا تعلّم أحداً تفاعلياً.' },
      { en: 'No partnerships means no local ownership or continuity.', ar: 'لا شراكات تعني لا ملكية محلية أو استمرارية.' },
    ],
  },
  'q-L17-032-10': {
    vignette: { en: 'A month later, new habits from the session fade.', ar: 'بعد شهر، عادات جديدة من جلسة تبهت.' },
    optionRationales: [
      { en: 'Budget justification is administration, not health purpose here.', ar: 'تبرير ميزانية إدارة، لا غرض صحي هنا.' },
      { en: 'Correct — behaviour change needs reinforcement and accessible service links.', ar: 'صحيح — تغير سلوك يحتاج تعزيزاً وروابط خدمة متاحة.' },
      { en: 'Report photographs help nobody change behaviour at home.', ar: 'صور تقرير لا تساعد أحداً تغيير سلوك بمنزل.' },
      { en: 'Staff assessment is separate from community follow-up purpose.', ar: 'تقييم طاقم منفصل عن غرض متابعة مجتمع.' },
    ],
  },
  'q-L17-032-11': {
    vignette: { en: 'Women gather daily at the water point every morning.', ar: 'نساء يتجمعن يومياً عند نقطة ماء كل صباح.' },
    optionRationales: [
      { en: 'Distant hospital rooms impose travel, cost and unfamiliarity barriers.', ar: 'غرف مستشفى بعيدة تفرض عوائق سفر وتكلفة وغرابة.' },
      { en: 'Correct — trusted familiar places at fitting times maximise attendance.', ar: 'صحيح — أماكن مألوفة موثوقة بأوقات مناسبة تعظم حضوراً.' },
      { en: 'Expensive hotels intimidate and exclude ordinary community members.', ar: 'فنادق غالية ترهب وتستبعد أعضاء مجتمع عاديين.' },
      { en: 'Restricted private entry signals session is not for everyone.', ar: 'دخول خاص مقيد يشير جلسة ليست للجميع.' },
    ],
  },
  'q-L17-032-12': {
    vignette: { en: 'After the session, the nurse completes programme documentation carefully.', ar: 'بعد جلسة، ممرضة تكمل توثيق برنامج بعناية.' },
    optionRationales: [
      { en: 'Headcount alone cannot guide improvement or follow-up planning.', ar: 'عدد وحده لا يوجه تحسيناً أو تخطيط متابعة.' },
      { en: 'Correct — topic, audience, messages, concerns and follow-up all recorded.', ar: 'صحيح — موضوع وجمهور ورسائل ومخاوف ومتابعة كلها مسجلة.' },
      { en: 'Naming dissenters punishes honesty and breaches session trust.', ar: 'تسمية مخالفين تعاقب صدقاً وتنتهك ثقة جلسة.' },
      { en: 'Absent staff lists are irrelevant to session record.', ar: 'قوائم طاقم غائب لا صلة لها بسجل جلسة.' },
    ],
  },
  // quiz-NV-L17-033 — Reflective Practice and Learning from Experience
  'q-L17-033-01': {
    vignette: { en: 'A nurse replays a difficult conversation on her commute home.', ar: 'ممرضة تعيد محادثة صعبة بطريق عودتها منزلاً.' },
    optionRationales: [
      { en: 'Listing events is description without analysis or learning.', ar: 'سرد أحداث وصف دون تحليل أو تعلم.' },
      { en: 'Correct — deliberate examination extracting learning that changes future action.', ar: 'صحيح — فحص متعمد يستخرج تعلماً يغير فعلاً مستقبلياً.' },
      { en: 'Self criticism alone produces shame, not necessarily learning.', ar: 'نقد ذات وحده ينتج خزياً، لا تعلماً بالضرورة.' },
      { en: 'Manager reports serve accountability, not personal reflective learning.', ar: 'تقارير مديرة تخدم مساءلة، لا تعلماً تأملياً شخصياً.' },
    ],
  },
  'q-L17-033-02': {
    vignette: { en: 'A student structures reflection using Driscoll three questions tonight.', ar: 'طالبة تنظم تأملاً بأسئلة دريسكول الثلاثة الليلة.' },
    optionRationales: [
      { en: 'Who when where gathers facts, not Driscoll structure.', ar: 'من متى أين يجمع حقائق، لا بنية دريسكول.' },
      { en: 'Correct — what, so what, now what drives Driscoll reflection.', ar: 'صحيح — ماذا فماذا والآن ماذا يقود تأمل دريسكول.' },
      { en: 'Why because therefore is argument structure, not Driscoll.', ar: 'لماذا لأن لذلك بنية حجة، لا دريسكول.' },
      { en: 'Plan do review belongs to improvement cycles instead.', ar: 'خطط نفذ راجع ينتمي لدورات تحسين بدلاً.' },
    ],
  },
  'q-L17-033-03': {
    vignette: { en: 'A reflection ends vaguely after a medication near miss.', ar: 'تأمل ينتهي بغموض بعد خطأ دواء قريب.' },
    optionRationales: [
      { en: 'Length is irrelevant; vagueness is the actual weakness.', ar: 'طول لا صلة له؛ غموض هو الضعف الفعلي.' },
      { en: 'Correct — no specific testable behaviour change is named anywhere.', ar: 'صحيح — لا تغير سلوك محدد قابل اختبار مسمى إطلاقاً.' },
      { en: 'Feelings belong in reflection and strengthen it usually.', ar: 'مشاعر تنتمي لتأمل وتقويه عادة.' },
      { en: 'Solo reflection is legitimate and often very valuable.', ar: 'تأمل منفرد مشروع وغالباً قيم جداً.' },
    ],
  },
  'q-L17-033-04': {
    vignette: { en: 'Colleagues hear a reflection and question its comfortable conclusion.', ar: 'زملاء يسمعون تأملاً ويشككون باستنتاجه المريح.' },
    optionRationales: [
      { en: 'Group reflection is usually slower, deliberately so often.', ar: 'تأمل جماعي أبطأ عادة، عمداً غالباً.' },
      { en: 'Correct — others reveal blind spots and challenge comfortable explanations.', ar: 'صحيح — آخرون يكشفون نقاطاً عمياء ويتحدون تفسيرات مريحة.' },
      { en: 'Documentation needs remain regardless of reflection format chosen.', ar: 'احتياجات توثيق تبقى بغض نظر عن صيغة تأمل مختارة.' },
      { en: 'Personal responsibility stays with the reflecting nurse always.', ar: 'مسؤولية شخصية تبقى مع ممرضة متأملة دائماً.' },
    ],
  },
  'q-L17-033-05': {
    vignette: { en: 'A reflective group agrees rules before sharing difficult stories.', ar: 'مجموعة تأمل تتفق قواعد قبل مشاركة قصص صعبة.' },
    optionRationales: [
      { en: 'Recording for managers destroys honesty and psychological safety.', ar: 'تسجيل لمديرين يدمر صدقاً وأماناً نفسياً.' },
      { en: 'Correct — confidentiality and non-punitive tone protect honest sharing.', ar: 'صحيح — سرية ونبرة غير عقابية تحميان مشاركة صادقة.' },
      { en: 'Forced confession shames members and silences future disclosure.', ar: 'اعتراف قسري يخزي أعضاء ويسكت إفصاحاً مستقبلياً.' },
      { en: 'Ranking insight turns reflection into competition, not learning.', ar: 'ترتيب بصيرة يحول تأملاً لمنافسة، لا تعلماً.' },
    ],
  },
  'q-L17-033-06': {
    vignette: { en: 'Mid-dressing, a nurse notices her approach is hurting patient.', ar: 'منتصف ضماد، ممرضة تلاحظ منهجها يؤلم مريضاً.' },
    optionRationales: [
      { en: 'Thinking afterwards is reflection on action, not in.', ar: 'تفكير بعدها تأمل على فعل، لا فيه.' },
      { en: 'Correct — noticing and adjusting while still doing task defines it.', ar: 'صحيح — ملاحظة وتعديل أثناء فعل مهمة يعرّفه.' },
      { en: 'Writing beforehand is planning, impossible as reflection in action.', ar: 'كتابة مسبقاً تخطيط، مستحيل كتأمل بفعل.' },
      { en: 'Asking afterwards is retrospective, not in the moment.', ar: 'سؤال بعدها استرجاعي، لا بلحظة.' },
    ],
  },
  'q-L17-033-07': {
    vignette: { en: 'Four reflections sit in a portfolio awaiting review today.', ar: 'أربعة تأملات تجلس بحافظة تنتظر مراجعة اليوم.' },
    optionRationales: [
      { en: 'Tired feelings alone name no change to make.', ar: 'مشاعر تعب وحدها لا تسمي تغييراً لفعله.' },
      { en: 'Correct — cause identified plus specific different escalation behaviour planned.', ar: 'صحيح — سبب محدد مع سلوك تصعيد مختلف محدد مخطط.' },
      { en: 'Blaming staffing alone leaves personal action unchanged entirely.', ar: 'لوم توظيف وحده يترك فعلاً شخصياً دون تغيير تماماً.' },
      { en: 'Global self labels offer no testable improvement step.', ar: 'أوصاف ذات شاملة لا تقدم خطوة تحسين قابلة اختبار.' },
    ],
  },
  'q-L17-033-08': {
    vignette: { en: 'A nurse finds last month reflection in her notebook.', ar: 'ممرضة تجد تأمل الشهر الماضي بدفترها.' },
    optionRationales: [
      { en: 'Filing permanently wastes the chance to verify change.', ar: 'حفظ دائم يهدر فرصة تحقق من تغيير.' },
      { en: 'Correct — brief writing revisited checks whether change actually happened.', ar: 'صحيح — كتابة قصيرة يعاد النظر بها تفحص حدوث تغيير فعلاً.' },
      { en: 'Public sharing without consent breaches trust and confidentiality.', ar: 'مشاركة علنية دون موافقة تنتهك ثقة وسرية.' },
      { en: 'Weaponising reflections against colleagues destroys reflective culture completely.', ar: 'تسليح تأملات ضد زملاء يدمر ثقافة تأمل تماماً.' },
    ],
  },
  'q-L17-033-09': {
    vignette: { en: 'Several reflections mention the same uncomfortable moment repeatedly again.', ar: 'تأملات عدة تذكر لحظة غير مريحة نفسها مراراً مجدداً.' },
    optionRationales: [
      { en: 'Hunger on nights is physiology, not learning need.', ar: 'جوع بليالي فيزيولوجيا، لا حاجة تعلم.' },
      { en: 'Correct — repeated hesitation challenging seniors signals assertiveness learning need.', ar: 'صحيح — تردد متكرر بتحدي كبار يشير حاجة تعلم حزم.' },
      { en: 'Enjoying teaching is strength, not deficit needing remedy.', ar: 'استمتاع تعليم قوة، لا عجز يحتاج علاجاً.' },
      { en: 'Shift preference is scheduling taste, not competence gap.', ar: 'تفضيل وردية ذوق جدولة، لا فجوة كفاءة.' },
    ],
  },
  'q-L17-033-10': {
    vignette: { en: 'After an incident, staff describe workarounds everyone quietly uses.', ar: 'بعد حادثة، طاقم يصف حلولاً التفافية يستخدمها الجميع بهدوء.' },
    optionRationales: [
      { en: 'Guilt hunting hides system pressures reflection could surface.', ar: 'صيد ذنب يخفي ضغوط نظام قد يكشفها تأمل.' },
      { en: 'Correct — recurring pressures and workarounds surface for system redesign.', ar: 'صحيح — ضغوط وحلول التفافية متكررة تظهر لإعادة تصميم نظام.' },
      { en: 'Incident reports remain mandatory alongside any reflection done.', ar: 'تقارير حوادث تبقى إلزامية بجانب أي تأمل منجز.' },
      { en: 'Training needs often emerge from reflection, not vanish.', ar: 'احتياجات تدريب تظهر غالباً من تأمل، لا تختفي.' },
    ],
  },
  'q-L17-033-11': {
    vignette: { en: 'A portfolio fills with event descriptions month after month.', ar: 'حافظة تمتلئ بوصف أحداث شهراً بعد شهر.' },
    optionRationales: [
      { en: 'Specific plans are exactly what make reflection useful.', ar: 'خطط محددة هي بالضبط ما يجعل تأملاً مفيداً.' },
      { en: 'Correct — ritual description without analysis or change teaches nothing.', ar: 'صحيح — وصف طقوسي دون تحليل أو تغيير لا يعلّم شيئاً.' },
      { en: 'Trusted peer sharing usually deepens reflective learning considerably.', ar: 'مشاركة قرين موثوق تعمق تعلماً تأملياً غالباً كثيراً.' },
      { en: 'Revisiting later verifies whether planned change actually stuck.', ar: 'إعادة نظر لاحقاً تتحقق إن ثبت تغيير مخطط فعلاً.' },
    ],
  },
  'q-L17-033-12': {
    vignette: { en: 'An appraiser opens a portfolio looking for reflective evidence.', ar: 'مقيّمة تفتح حافظة تبحث دليلاً تأملياً.' },
    optionRationales: [
      { en: 'Complaint lists show grievance, not reflective professional learning.', ar: 'قوائم شكاوى تظهر تظلماً، لا تعلماً مهنياً تأملياً.' },
      { en: 'Correct — experience, decision analysis and documented practice change together.', ar: 'صحيح — خبرة وتحليل قرار وتغير ممارسة موثق معاً.' },
      { en: 'Copied policy proves access, not personal learning gained.', ar: 'سياسة منسوخة تثبت وصولاً، لا تعلماً شخصياً مكتسباً.' },
      { en: 'Team photographs evidence attendance, never reflective insight gained.', ar: 'صور فريق تدل حضوراً، لا بصيرة تأملية مكتسبة أبداً.' },
    ],
  },
  // quiz-NV-L17-034 — Continuing Professional Development for Nurses
  'q-L17-034-01': {
    vignette: { en: 'A nurse reaches required hours and stops learning entirely.', ar: 'ممرضة تبلغ ساعات مطلوبة وتتوقف تعلماً تماماً.' },
    optionRationales: [
      { en: 'Hours minimum never captures whole professional development scope.', ar: 'حد ساعات أدنى لا يلتقط نطاق تطور مهني كاملاً أبداً.' },
      { en: 'Correct — required hours are floor, not development purpose itself.', ar: 'صحيح — ساعات مطلوبة أرضية، لا غرض تطور نفسه.' },
      { en: 'Regulators accept varied evidence beyond hours alone today.', ar: 'منظمون يقبلون أدلة متنوعة تتجاوز الساعات وحدها اليوم.' },
      { en: 'No maximum prevents learning beyond required hours yearly.', ar: 'لا حد أقصى يمنع تعلماً يتجاوز الساعات المطلوبة سنوياً.' },
    ],
  },
  'q-L17-034-02': {
    vignette: { en: 'A nurse maps development before choosing any courses this year.', ar: 'ممرضة ترسم تطوراً قبل اختيار أي دورات هذا العام.' },
    optionRationales: [
      { en: 'Course lists first produce random, role-irrelevant learning choices.', ar: 'قوائم دورات أولاً تنتج خيارات تعلم عشوائية غير ذات صلة بدور.' },
      { en: 'Correct — compare current competence against current or target role requirements.', ar: 'صحيح — قارن كفاءة حالية بمتطلبات دور حالي أو مستهدف.' },
      { en: 'Cheapest options rarely match actual competence gaps identified.', ar: 'خيارات أرخص نادراً ما تطابق فجوات كفاءة محددة فعلية.' },
      { en: 'Colleagues paths may not fit your role needs.', ar: 'مسارات زملاء قد لا تناسب احتياجات دورك.' },
    ],
  },
  'q-L17-034-03': {
    vignette: { en: 'A portfolio reviewer weighs four kinds of evidence submitted.', ar: 'مراجعة حافظة تزن أربعة أنواع أدلة مقدمة.' },
    optionRationales: [
      { en: 'Attendance certificates prove presence, not learning or change.', ar: 'شهادات حضور تثبت وجوداً، لا تعلماً أو تغييراً.' },
      { en: 'Correct — documented practice change and effect following learning activity.', ar: 'صحيح — تغير ممارسة موثق وأثره بعد نشاط تعلم.' },
      { en: 'Website lists show browsing, not applied professional learning.', ar: 'قوائم مواقع تظهر تصفحاً، لا تعلماً مهنياً مطبقاً.' },
      { en: 'Quiz screenshots show recall moment, not practice change.', ar: 'لقطات اختبار تظهر لحظة استدعاء، لا تغير ممارسة.' },
    ],
  },
  'q-L17-034-04': {
    vignette: { en: 'Slides click past unread while a completion record generates.', ar: 'شرائح تمر دون قراءة بينما يولد سجل إكمال.' },
    optionRationales: [
      { en: 'Accreditation status is not weakness described here today.', ar: 'حالة اعتماد ليست ضعفاً موصوفاً هنا اليوم.' },
      { en: 'Correct — completion record without learning or changed practice evidence.', ar: 'صحيح — سجل إكمال دون دليل تعلم أو ممارسة متغيرة.' },
      { en: 'Online modules are usually cheap, not excessively expensive.', ar: 'وحدات إلكترونية رخيصة عادة، لا غالية بإفراط.' },
      { en: 'Clicking through is fast; speed enables the gaming.', ar: 'نقر عبرها سريع؛ سرعة تمكّن تلاعباً.' },
    ],
  },
  'q-L17-034-05': {
    vignette: { en: 'A nurse logs development activities for revalidation this month.', ar: 'ممرضة تسجل أنشطة تطور لإعادة اعتماد هذا الشهر.' },
    optionRationales: [
      { en: 'Correct — leading audit and acting on findings develops practice.', ar: 'صحيح — قيادة تدقيق وعمل بنتائج يطور ممارسة.' },
      { en: 'Casual magazine reading lacks structure, application or reflection.', ar: 'قراءة مجلة عابرة تفتقر بنية أو تطبيقاً أو تأملاً.' },
      { en: 'Social events build friendships, not professional competence development.', ar: 'فعاليات اجتماعية تبني صداقات، لا تطور كفاءة مهنية.' },
      { en: 'Buying books without reading develops nothing at all.', ar: 'شراء كتب دون قراءة لا يطور شيئاً إطلاقاً.' },
    ],
  },
  'q-L17-034-06': {
    vignette: { en: 'Course notes sit untouched a month after training ended.', ar: 'ملاحظات دورة تجلس دون مساس بعد شهر من انتهاء تدريب.' },
    optionRationales: [
      { en: 'Drawered notes decay; unused learning fades very quickly.', ar: 'ملاحظات بأدراج تتحلل؛ تعلم غير مستخدم يبهت سريعاً جداً.' },
      { en: 'Correct — applying soon and teaching colleagues consolidates learning durably.', ar: 'صحيح — تطبيق قريب وتعليم زملاء يرسخ تعلماً بثبات.' },
      { en: 'Repeating courses substitutes attendance for workplace application again.', ar: 'تكرار دورات يستبدل حضوراً بتطبيق عمل مجدداً.' },
      { en: 'Rereading without practice produces familiarity, not usable competence.', ar: 'إعادة قراءة دون تدريب تنتج ألفة، لا كفاءة قابلة استخدام.' },
    ],
  },
  'q-L17-034-07': {
    vignette: { en: 'Rotating nights leave a nurse exhausted every single week.', ar: 'ليالي متناوبة تترك ممرضة مرهقة كل أسبوع.' },
    optionRationales: [
      { en: 'Spontaneous free time rarely appears on rotating rosters.', ar: 'وقت حر عفوي نادراً ما يظهر بجداول متناوبة.' },
      { en: 'Correct — protected time plus short work based learning fits shifts.', ar: 'صحيح — وقت محمي مع تعلم قصير قائم عمل يناسب ورديات.' },
      { en: 'Annual leave is rest, not study catch-up time.', ar: 'إجازة سنوية راحة، لا وقت لحاق دراسة.' },
      { en: 'Skipping development stalls competence and future promotion readiness.', ar: 'تخطي تطور يعطل كفاءة وجاهزية ترقية مستقبلية.' },
    ],
  },
  'q-L17-034-08': {
    vignette: { en: 'A portfolio claims skills its owner cannot demonstrate.', ar: 'حافظة تدعي مهارات لا يستطيع صاحبها إظهارها.' },
    optionRationales: [
      { en: 'Untidiness is trivial beside dishonest competence claims made.', ar: 'عدم ترتيب تافه بجانب ادعاءات كفاءة غير صادقة.' },
      { en: 'Correct — claimed skills collapse when tested at review or interview.', ar: 'صحيح — مهارات مدعاة تنهار عند اختبارها بمراجعة أو مقابلة.' },
      { en: 'Signatures count is irrelevant to overstated development risk.', ar: 'عدد توقيعات لا صلة له بخطر تطور مبالغ.' },
      { en: 'Submission format never causes overstated portfolios to fail.', ar: 'صيغة تقديم لا تسبب فشل حافظات مبالغة أبداً.' },
    ],
  },
  'q-L17-034-09': {
    vignette: { en: 'A ward nurse transfers to critical care next month.', ar: 'ممرضة جناح تنتقل لعناية حرجة الشهر القادم.' },
    optionRationales: [
      { en: 'Catering standards do not prepare anyone for critical care.', ar: 'معايير تقديم طعام لا تجهز أحداً لعناية حرجة.' },
      { en: 'Correct — advanced assessment, ventilator basics and deterioration recognition prioritised.', ar: 'صحيح — تقييم متقدم وأساسيات جهاز تنفس وتعرف تدهور بأولوية.' },
      { en: 'Tourism language does not support ventilated patient safety.', ar: 'لغة سياحة لا تدعم سلامة مريض منفس.' },
      { en: 'Car park management is irrelevant to critical care competence.', ar: 'إدارة مواقف لا صلة لها بكفاءة عناية حرجة.' },
    ],
  },
  'q-L17-034-10': {
    vignette: { en: 'A nurse teaches colleagues what her course covered yesterday.', ar: 'ممرضة تعلّم زملاء ما غطته دورتها أمس.' },
    optionRationales: [
      { en: 'Sharing learning increases, not reduces, documentation expectations usually.', ar: 'مشاركة تعلم تزيد توقعات توثيق عادة، لا تقللها.' },
      { en: 'Correct — teaching consolidates understanding and spreads patient care benefit.', ar: 'صحيح — تعليم يرسخ فهماً وينشر فائدة رعاية مرضى.' },
      { en: 'Formal development requirements remain despite informal team sharing.', ar: 'متطلبات تطور رسمية تبقى رغم مشاركة فريق غير رسمية.' },
      { en: 'No activity guarantees promotion in any fair system.', ar: 'لا نشاط يضمن ترقية بأي نظام عادل.' },
    ],
  },
  'q-L17-034-11': {
    vignette: { en: 'Reflective notes accompany each development activity logged this year.', ar: 'ملاحظات تأملية ترافق كل نشاط تطور مسجل هذا العام.' },
    optionRationales: [
      { en: 'Description alone shows activity, not learning applied afterwards.', ar: 'وصف وحده يظهر نشاطاً، لا تعلماً مطبقاً بعدها.' },
      { en: 'Correct — linking activity to practice change and outcome matters.', ar: 'صحيح — ربط نشاط بتغير ممارسة ونتيجة يهم.' },
      { en: 'Copied reflections are dishonest and evidence nothing personal.', ar: 'تأملات منسوخة غير صادقة ولا تدل شيئاً شخصياً.' },
      { en: 'Length never substitutes for specific change and outcome.', ar: 'طول لا يستبدل تغييراً محدداً ونتيجة أبداً.' },
    ],
  },
  'q-L17-034-12': {
    vignette: { en: 'Fire training completion flashes green on the dashboard.', ar: 'إكمال تدريب حريق يومض أخضر بلوحة متابعة.' },
    optionRationales: [
      { en: 'Completion records attendance, never demonstrated competence under pressure.', ar: 'إكمال يسجل حضوراً، لا كفاءة مظهرة تحت ضغط أبداً.' },
      { en: 'Correct — requirement satisfied; competence still needs assessment and practice.', ar: 'صحيح — متطلب مستوفى؛ كفاءة ما زالت تحتاج تقييماً وتدريباً.' },
      { en: 'Supervision supports practice in ways modules cannot replace.', ar: 'إشراف يدعم ممارسة بطرق لا تستبدلها وحدات.' },
      { en: 'Mandatory training applies regardless of experience level held.', ar: 'تدريب إلزامي ينطبق بغض نظر عن مستوى خبرة.' },
    ],
  },
  // quiz-NV-L17-035 — Clinical Integration and Case Synthesis
  'q-L17-035-01': {
    vignette: { en: 'A nurse frames a searchable question about line dressings.', ar: 'ممرضة تصوغ سؤالاً قابل بحث عن ضمادات خطوط.' },
    optionRationales: [
      { en: 'Best dressing names no population, comparison or outcome.', ar: 'أفضل ضماد لا يسمي سكاناً أو مقارنة أو نتيجة.' },
      { en: 'Correct — population, intervention, comparison, outcome and timeframe all specified.', ar: 'صحيح — سكان وتدخل ومقارنة ونتيجة وإطار زمني كلها محددة.' },
      { en: 'Importance questions cannot be searched or answered empirically.', ar: 'أسئلة أهمية لا يمكن بحثها أو إجابتها تجريبياً.' },
      { en: 'General line care is topic, not searchable question.', ar: 'عناية خط عامة موضوع، لا سؤال قابل بحث.' },
    ],
  },
  'q-L17-035-02': {
    vignette: { en: 'Evidence, expertise and a patient preference pull different directions.', ar: 'دليل وخبرة وتفضيل مريض تسحب اتجاهات مختلفة.' },
    optionRationales: [
      { en: 'Policy and budget constrain, but do not define, evidence-based practice.', ar: 'سياسة وميزانية تقيدان، لكن لا تعرّفان، ممارسة قائمة دليل.' },
      { en: 'Correct — best evidence plus expertise plus patient values together.', ar: 'صحيح — أفضل دليل مع خبرة مع قيم مريض معاً.' },
      { en: 'Senior opinion alone is hierarchy, not evidence-based practice.', ar: 'رأي كبير وحده تسلسل هرمي، لا ممارسة قائمة دليل.' },
      { en: 'Recency alone never guarantees quality or applicability locally.', ar: 'حداثة وحدها لا تضمن جودة أو قابلية تطبيق محلياً أبداً.' },
    ],
  },
  'q-L17-035-03': {
    vignette: { en: 'Trial patients were younger and healthier than ward patients.', ar: 'مرضى تجربة أصغر وأصح من مرضى جناح.' },
    optionRationales: [
      { en: 'Ignoring entirely wastes potentially useful evidence without appraisal.', ar: 'تجاهل تماماً يهدر دليلاً مفيداً محتملاً دون تقييم.' },
      { en: 'Correct — apply cautiously, judging whether differences change expected benefit.', ar: 'صحيح — طبّق بحذر، حاكماً إن غيرت اختلافات فائدة متوقعة.' },
      { en: 'Exact application ignores obvious population differences affecting outcomes.', ar: 'تطبيق دقيق يتجاهل اختلافات سكان واضحة تؤثر نتائج.' },
      { en: 'Reporting authors punishes transparent eligibility criteria reporting itself.', ar: 'إبلاغ مؤلفين يعاقب إبلاغ معايير أهلية شفاف نفسه.' },
    ],
  },
  'q-L17-035-04': {
    vignette: { en: 'A trial reports laboratory values instead of patient symptoms.', ar: 'تجربة تبلغ قيم مختبر بدلاً من أعراض مرضى.' },
    optionRationales: [
      { en: 'Correct — surrogate measures stand in for outcomes patients care about.', ar: 'صحيح — مقاييس بديلة تحل محل نتائج يهتم بها مرضى.' },
      { en: 'Main outcomes are patient important, not laboratory stand-ins.', ar: 'نتائج رئيسية مهمة لمرضى، لا بدائل مختبر.' },
      { en: 'Surrogates are design choices, not statistical calculation errors.', ar: 'بدائل خيارات تصميم، لا أخطاء حساب إحصائي.' },
      { en: 'Patient reported symptoms are direct, not surrogate, outcomes.', ar: 'أعراض مبلغة مرضى نتائج مباشرة، لا بديلة.' },
    ],
  },
  'q-L17-035-05': {
    vignette: { en: 'Alerts pop up constantly during every medication round today.', ar: 'تنبيهات تظهر باستمرار أثناء كل جولة دواء اليوم.' },
    optionRationales: [
      { en: 'Rare high risk alerts retain attention and credibility well.', ar: 'تنبيهات نادرة عالية خطورة تحتفظ انتباهاً ومصداقية جيداً.' },
      { en: 'Correct — frequent low risk alerts breed alert fatigue and ignoring.', ar: 'صحيح — تنبيهات متكررة منخفضة خطورة تولد إجهاد تنبيه وتجاهلاً.' },
      { en: 'Explained warnings help clinicians judge relevance and act.', ar: 'تحذيرات مشروحة تساعد سريريين حكم صلة وفعل.' },
      { en: 'Suggested alternatives make alerts actionable, increasing appropriate response.', ar: 'بدائل مقترحة تجعل تنبيهات قابلة فعل، تزيد استجابة مناسبة.' },
    ],
  },
  'q-L17-035-06': {
    vignette: { en: 'A workaround skips the allergy check in electronic prescribing.', ar: 'حل التفافي يتخطى فحص حساسية بوصف إلكتروني.' },
    optionRationales: [
      { en: 'Quiet bypassing leaves lethal allergy risk for everyone.', ar: 'تجاوز هادئ يترك خطر حساسية قاتلاً للجميع.' },
      { en: 'Correct — report workflow problem so tool or process redesigned.', ar: 'صحيح — أبلغ مشكلة سير عمل ليعاد تصميم أداة أو عملية.' },
      { en: 'Teaching shortcuts spreads unsafe practice across whole team.', ar: 'تعليم اختصارات ينشر ممارسة غير آمنة عبر فريق كامل.' },
      { en: 'Stopping documentation creates new dangers, solves nothing here.', ar: 'إيقاف توثيق يخلق مخاطر جديدة، لا يحل شيئاً هنا.' },
    ],
  },
  'q-L17-035-07': {
    vignette: { en: 'A case synthesis presentation reaches its final slide today.', ar: 'عرض تركيب حالة يصل شريحته الأخيرة اليوم.' },
    optionRationales: [
      { en: 'Literature summaries inform decisions but never complete synthesis alone.', ar: 'ملخصات أدبيات تعلم قرارات لكن لا تكمل تركيباً وحدها أبداً.' },
      { en: 'Correct — stated change, target group and review measure conclude synthesis.', ar: 'صحيح — تغيير مذكور ومجموعة مستهدفة ومقياس مراجعة تختم تركيباً.' },
      { en: 'Study lists show searching, not a clinical decision.', ar: 'قوائم دراسات تظهر بحثاً، لا قراراً سريرياً.' },
      { en: 'More research recommendations defer action patients need now.', ar: 'توصيات بحث أكثر تؤجل فعلاً يحتاجه مرضى الآن.' },
    ],
  },
  'q-L17-035-08': {
    vignette: { en: 'A sound guideline gathers dust six months after launch.', ar: 'دليل سليم يجمع غباراً بعد ستة أشهر من إطلاق.' },
    optionRationales: [
      { en: 'Evidence was sound; implementation around it was absent.', ar: 'دليل كان سليماً؛ تنفيذ حوله كان غائباً.' },
      { en: 'Correct — weak implementation without education, reminders or feedback fails changes.', ar: 'صحيح — تنفيذ ضعيف دون تعليم أو تذكيرات أو تغذية يفشل تغييرات.' },
      { en: 'Broad staff involvement usually strengthens, not sinks, implementation.', ar: 'مشاركة طاقم واسعة تقوي تنفيذاً عادة، لا تغرقه.' },
      { en: 'Excess funding rarely explains failed practice change adoption.', ar: 'تمويل زائد نادراً ما يفسر فشل تبني تغير ممارسة.' },
    ],
  },
  'q-L17-035-09': {
    vignette: { en: 'A capacitous patient declines the evidence based treatment option.', ar: 'مريض ذو أهلية يرفض خيار علاج قائم دليل.' },
    optionRationales: [
      { en: 'Proceeding overrides autonomy; evidence never compels capacitous patients.', ar: 'استمرار يتجاوز استقلالية؛ دليل لا يجبر مرضى ذوي أهلية أبداً.' },
      { en: 'Correct — respect informed refusal, explore reasons and alternatives together.', ar: 'صحيح — احترم رفضاً مستنيراً واستكشف أسباباً وبدائل معاً.' },
      { en: 'Non-compliant labels blame patients for exercising legal rights.', ar: 'أوصاف غير ملتزم تلوم مرضى لممارسة حقوق قانونية.' },
      { en: 'Families cannot overrule capacitous adult treatment refusals legally.', ar: 'عائلات لا تستطيع نقض رفض علاج بالغ ذي أهلية قانونياً.' },
    ],
  },
  'q-L17-035-10': {
    vignette: { en: 'A new sepsis screening tool launches in emergency department.', ar: 'أداة فحص إنتان جديدة تنطلق بقسم طوارئ.' },
    optionRationales: [
      { en: 'Training counts show exposure, not faster sepsis treatment.', ar: 'أعداد تدريب تظهر تعرضاً، لا علاج إنتان أسرع.' },
      { en: 'Correct — arrival to antibiotic time and early screening proportion measure impact.', ar: 'صحيح — وقت وصول لمضاد حيوي ونسبة فحص مبكر يقيسان أثراً.' },
      { en: 'Posters displayed measure printing, not patient outcomes improved.', ar: 'ملصقات معروضة تقيس طباعة، لا نتائج مرضى محسنة.' },
      { en: 'Meetings held measure activity, never clinical effectiveness shown.', ar: 'اجتماعات معقودة تقيس نشاطاً، لا فعالية سريرية مظهرة أبداً.' },
    ],
  },
  'q-L17-035-11': {
    vignette: { en: 'A nurse searches therapy evidence for a guideline update.', ar: 'ممرضة تبحث دليل علاج لتحديث دليل إرشادي.' },
    optionRationales: [
      { en: 'Single case reports sit near evidence hierarchy bottom.', ar: 'تقارير حالة واحدة تجلس قرب قاع هرم دليل.' },
      { en: 'Correct — systematic reviews of randomised trials top therapy evidence hierarchy.', ar: 'صحيح — مراجعات منهجية لتجارب عشوائية قمة هرم دليل علاج.' },
      { en: 'Expert editorials are opinion, however eminent the author.', ar: 'افتتاحيات خبراء رأي، مهما علت مكانة مؤلف.' },
      { en: 'Textbooks lag evidence and summarise selectively at best.', ar: 'كتب تتأخر دليلاً وتلخص انتقائياً بأفضل حال.' },
    ],
  },
  'q-L17-035-12': {
    vignette: { en: 'No dashboard exists to track a proposed practice change.', ar: 'لا لوحة متابعة توجد لتتبع تغير ممارسة مقترح.' },
    optionRationales: [
      { en: 'Abandoning change wastes improvement over measurement inconvenience alone.', ar: 'هجر تغيير يهدر تحسيناً بسبب إزعاج قياس وحده.' },
      { en: 'Correct — simple hand collected measure, like small weekly audit, starts measurement.', ar: 'صحيح — مقياس بسيط مجمع يدوياً، كتدقيق أسبوعي صغير، يبدأ قياساً.' },
      { en: 'Waiting for systems delays benefit indefinitely for patients.', ar: 'انتظار أنظمة يؤخر فائدة لأجل غير مسمى لمرضى.' },
      { en: 'Impressions alone cannot show whether change actually worked.', ar: 'انطباعات وحدها لا تظهر إن نجح تغيير فعلاً.' },
    ],
  },
  // quiz-NV-L17-036 — Evidence, Research and Informatics Review
  'q-L17-036-01': {
    vignette: { en: 'A student claims a dressing causes faster wound healing.', ar: 'طالبة تدعي ضماداً يسبب شفاء جرح أسرع.' },
    optionRationales: [
      { en: 'Cross sectional surveys capture association at one moment only.', ar: 'مسوح مقطعية تلتقط ارتباطاً بلحظة واحدة فقط.' },
      { en: 'Correct — randomised trials best support causal treatment claims made.', ar: 'صحيح — تجارب عشوائية تدعم ادعاءات علاج سببية بأفضل شكل.' },
      { en: 'Case reports describe individuals, never prove causation generally.', ar: 'تقارير حالة تصف أفراداً، لا تثبت سببية عموماً أبداً.' },
      { en: 'Expert opinion is weakest causal evidence available here.', ar: 'رأي خبير أضعف دليل سببي متاح هنا.' },
    ],
  },
  'q-L17-036-02': {
    vignette: { en: 'Researchers investigate a very rare drug reaction occurring yearly.', ar: 'باحثون يحققون تفاعل دواء نادراً جداً يحدث سنوياً.' },
    optionRationales: [
      { en: 'Common short outcomes suit cohort designs far better.', ar: 'نتائج شائعة قصيرة تناسب تصاميم أتراب أفضل بكثير.' },
      { en: 'Correct — case control starts from rare cases, looks back exposures.', ar: 'صحيح — حالة شاهد يبدأ حالات نادرة وينظر تعرضات خلفاً.' },
      { en: 'Incidence needs following populations forward over time instead.', ar: 'حدوث يحتاج متابعة سكان أماماً عبر وقت بدلاً.' },
      { en: 'Drug testing requires trials, not retrospective case control.', ar: 'اختبار دواء يتطلب تجارب، لا حالة شاهد استرجاعية.' },
    ],
  },
  'q-L17-036-03': {
    vignette: { en: 'A trial abstract highlights a statistically significant result prominently.', ar: 'ملخص تجربة يبرز نتيجة دالة إحصائياً بشكل بارز.' },
    optionRationales: [
      { en: 'Clinical importance depends effect size, not p value.', ar: 'أهمية سريرية تعتمد حجم أثر، لا قيمة احتمالية.' },
      { en: 'Correct — extreme results unlikely under no real effect assumption.', ar: 'صحيح — نتائج متطرفة غير مرجحة بافتراض لا أثر حقيقي.' },
      { en: 'Design quality needs appraisal beyond any p value.', ar: 'جودة تصميم تحتاج تقييماً يتجاوز أي قيمة احتمالية.' },
      { en: 'Tiny effects can reach significance in huge samples.', ar: 'آثار ضئيلة قد تبلغ دلالة بعينات ضخمة.' },
    ],
  },
  'q-L17-036-04': {
    vignette: { en: 'Headlines celebrate halving risk with a new preventive treatment.', ar: 'عناوين تحتفل بتنصيف خطر بعلاج وقائي جديد.' },
    optionRationales: [
      { en: 'Relative halving of tiny risk remains tiny absolutely.', ar: 'تنصيف نسبي لخطر ضئيل يبقى ضئيلاً مطلقاً.' },
      { en: 'Correct — small absolute benefit means many treated per beneficiary.', ar: 'صحيح — فائدة مطلقة صغيرة تعني كثيرين معالجين لكل مستفيد.' },
      { en: 'Small absolute effects do not invalidate study findings.', ar: 'آثار مطلقة صغيرة لا تبطل نتائج دراسة.' },
      { en: 'Significance is separate from absolute benefit size shown.', ar: 'دلالة منفصلة عن حجم فائدة مطلقة مظهر.' },
    ],
  },
  'q-L17-036-05': {
    vignette: { en: 'An effect estimate spans from trivial to very large.', ar: 'تقدير أثر يمتد من تافه لكبير جداً.' },
    optionRationales: [
      { en: 'Wide intervals mean low, not high, precision estimates.', ar: 'فترات واسعة تعني تقديرات دقة منخفضة، لا عالية.' },
      { en: 'Correct — wide interval signals considerable uncertainty about true effect size.', ar: 'صحيح — فترة واسعة تشير عدم يقين كبير حول حجم أثر حقيقي.' },
      { en: 'Uncertainty does not itself prove treatment causes harm.', ar: 'عدم يقين لا يثبت بنفسه علاجاً يسبب ضرراً.' },
      { en: 'Large samples narrow intervals, they never widen them.', ar: 'عينات كبيرة تضيق فترات، لا توسعها أبداً.' },
    ],
  },
  'q-L17-036-06': {
    vignette: { en: 'A screening programme must miss as few cases as possible.', ar: 'برنامج فحص يجب أن يفوت حالات أقل ما يمكن.' },
    optionRationales: [
      { en: 'Confirming disease describes specificity role, not sensitivity strength.', ar: 'تأكيد مرض يصف دور نوعية، لا قوة حساسية.' },
      { en: 'Correct — high sensitivity detects disease with few false negatives.', ar: 'صحيح — حساسية عالية تكشف مرضاً بسلبيات كاذبة قليلة.' },
      { en: 'Excluding disease in healthy people reflects specificity mainly.', ar: 'استبعاد مرض بأصحاء يعكس نوعية أساساً.' },
      { en: 'Sensitivity says nothing about testing costs incurred overall.', ar: 'حساسية لا تقول شيئاً عن تكاليف اختبار متكبدة عموماً.' },
    ],
  },
  'q-L17-036-07': {
    vignette: { en: 'A nurse considers photographing a wound for quick advice.', ar: 'ممرضة تفكر تصوير جرح لنصيحة سريعة.' },
    optionRationales: [
      { en: 'Logging out protects records and breaches nothing whatsoever.', ar: 'تسجيل خروج يحمي سجلات ولا ينتهك شيئاً إطلاقاً.' },
      { en: 'Correct — identifiable photo via personal app breaches data protection.', ar: 'صحيح — صورة معرفة عبر تطبيق شخصي تنتهك حماية بيانات.' },
      { en: 'Approved clinical systems are correct place recording care.', ar: 'أنظمة سريرية معتمدة مكان صحيح تسجيل رعاية.' },
      { en: 'Treating team sharing is legitimate care communication always.', ar: 'مشاركة فريق معالج تواصل رعاية مشروع دائماً.' },
    ],
  },
  'q-L17-036-08': {
    vignette: { en: 'Notes appear in the wrong patient record this morning.', ar: 'ملاحظات تظهر بسجل مريض خاطئ هذا الصباح.' },
    optionRationales: [
      { en: 'Quiet deletion falsifies audit trail and hides error.', ar: 'حذف هادئ يزور مسار تدقيق ويخفي خطأ.' },
      { en: 'Correct — report immediately, follow correction process, both records accurate.', ar: 'صحيح — أبلغ فوراً واتبع عملية تصحيح، سجلان دقيقان.' },
      { en: 'Wrong record entries endanger both patients future care.', ar: 'إدخالات سجل خاطئ تعرض رعاية مريضين مستقبلية.' },
      { en: 'Delegating edits delays correction and muddies accountability trail.', ar: 'تفويض تعديلات يؤخر تصحيحاً ويعكر مسار مساءلة.' },
    ],
  },
  'q-L17-036-09': {
    vignette: { en: 'An exam stem describes a suddenly unresponsive patient collapsing.', ar: 'جذع امتحان يصف مريضاً غير مستجيب فجأة ينهار.' },
    optionRationales: [
      { en: 'Complete assessment delays life saving immediate actions needed.', ar: 'تقييم كامل يؤخر أفعالاً فورية منقذة حياة لازمة.' },
      { en: 'Correct — immediate threat first: help, airway and breathing support.', ar: 'صحيح — تهديد فوري أولاً: مساعدة ومجرى هواء ودعم تنفس.' },
      { en: 'Documentation follows resuscitation, never precedes it in priority.', ar: 'توثيق يتبع إنعاشاً، لا يسبقه بأولوية أبداً.' },
      { en: 'Family notification waits until patient stabilised or help arrived.', ar: 'إشعار عائلة ينتظر استقرار مريض أو وصول مساعدة.' },
    ],
  },
  'q-L17-036-10': {
    vignette: { en: 'A priority question offers four plausible sounding nursing actions.', ar: 'سؤال أولوية يقدم أربعة أفعال تمريض معقولة الصوت.' },
    optionRationales: [
      { en: 'Assessing before acting is usually correct nursing priority.', ar: 'تقييم قبل فعل أولوية تمريض صحيحة عادة.' },
      { en: 'Correct — judgment tasks cannot delegate to unlicensed assistants safely.', ar: 'صحيح — مهام حكم لا تفوض لمساعدين غير مرخصين بأمان.' },
      { en: 'Objective provider notification is appropriate escalation practice generally.', ar: 'إشعار مقدم موضوعي ممارسة تصعيد مناسبة عموماً.' },
      { en: 'Reassessment after intervention closes evaluation loop properly always.', ar: 'إعادة تقييم بعد تدخل تغلق حلقة تقويم سليماً دائماً.' },
    ],
  },
  'q-L17-036-11': {
    vignette: { en: 'Two exam options both look defensible to the candidate.', ar: 'خيارا امتحان يبدوان قابلين دفاع للمرشحة معاً.' },
    optionRationales: [
      { en: 'Comprehensiveness loses to immediate safety in priority questions.', ar: 'شمولية تخسر أمام سلامة فورية بأسئلة أولوية.' },
      { en: 'Correct — greatest immediate patient risk decides between correct options.', ar: 'صحيح — أكبر خطر مريض فوري يقرر بين خيارات صحيحة.' },
      { en: 'Resource saving never outranks preventing imminent patient harm.', ar: 'توفير موارد لا يتفوق منع ضرر مريض وشيك أبداً.' },
      { en: 'Documentation speed is irrelevant beside immediate clinical danger.', ar: 'سرعة توثيق لا صلة لها بجانب خطر سريري فوري.' },
    ],
  },
  'q-L17-036-12': {
    vignette: { en: 'A cohort links heavier workload with more medication errors.', ar: 'أتراب تربط عبء أثقل بأخطاء دواء أكثر.' },
    optionRationales: [
      { en: 'Observational cohorts cannot prove causation without controlling confounding fully.', ar: 'أتراب ملاحظة لا تثبت سببية دون ضبط إرباك كاملاً.' },
      { en: 'Correct — association shown; other factors may explain part.', ar: 'صحيح — ارتباط مظهر؛ عوامل أخرى قد تفسر جزءاً.' },
      { en: 'Association evidence is meaningful, just not causal proof.', ar: 'دليل ارتباط ذو معنى، فقط ليس إثباتاً سببياً.' },
      { en: 'Inevitability excuses systems that could prevent errors occurring.', ar: 'حتمية تعذر أنظمة قد تمنع حدوث أخطاء.' },
    ],
  },
  // quiz-NV-L18-001 — Advanced Practice Roles
  'q-L18-001-01': {
    vignette: { en: 'A nurse plans preparation for nurse practitioner practice ahead.', ar: 'ممرضة تخطط إعداداً لممارسة ممارس تمريض مقدماً.' },
    optionRationales: [
      { en: 'Short certificates cannot prepare autonomous advanced diagnostic practice safely.', ar: 'شهادات قصيرة لا تجهز ممارسة تشخيصية متقدمة مستقلة بأمان.' },
      { en: 'Medical degrees prepare physicians, not nurse practitioner role.', ar: 'درجات طبية تجهز أطباء، لا دور ممارس تمريض.' },
      { en: 'Correct — graduate nursing education, usually master level, is core preparation.', ar: 'صحيح — تعليم تمريض دراسات عليا، ماجستير عادة، إعداد أساسي.' },
      { en: 'In-service training alone lacks depth advanced practice demands.', ar: 'تدريب أثناء خدمة وحده يفتقر عمقاً تتطلبه ممارسة متقدمة.' },
    ],
  },
  'q-L18-001-02': {
    vignette: { en: 'A jurisdiction grants nurse practitioners full practice authority legally.', ar: 'ولاية قضائية تمنح ممارسي تمريض سلطة ممارسة كاملة قانونياً.' },
    optionRationales: [
      { en: 'Regulation, licensure and accountability still apply fully always.', ar: 'تنظيم وترخيص ومساءلة ما زالت تنطبق كاملاً دائماً.' },
      { en: 'Correct — practise and prescribe without physician supervision, as law defines.', ar: 'صحيح — ممارسة ووصف دون إشراف طبيب، كما يعرّف قانون.' },
      { en: 'Surgery remains outside nurse practitioner scope and preparation.', ar: 'جراحة تبقى خارج نطاق وإعداد ممارس تمريض.' },
      { en: 'Continuing education obligations continue under full practice authority.', ar: 'التزامات تعليم مستمر تستمر تحت سلطة ممارسة كاملة.' },
    ],
  },
  'q-L18-001-03': {
    vignette: { en: 'Required collaborative agreement lapsed, yet orders were written anyway.', ar: 'اتفاق تعاوني مطلوب انتهى، ومع ذلك كُتبت أوامر.' },
    optionRationales: [
      { en: 'Patient consent cannot legalise practice outside statutory scope.', ar: 'موافقة مريض لا تشرعن ممارسة خارج نطاق قانوني.' },
      { en: 'Emergency exceptions never blanket authorise missing agreements always.', ar: 'استثناءات طوارئ لا تأذن غياب اتفاقات شاملاً دائماً أبداً.' },
      { en: 'Experience does not substitute for legally required agreement.', ar: 'خبرة لا تستبدل اتفاقاً مطلوباً قانونياً.' },
      { en: 'Correct — outside legal scope, risking patient and clinician both.', ar: 'صحيح — خارج نطاق قانوني، يعرض مريضاً وسرياً معاً.' },
    ],
  },
  'q-L18-001-04': {
    vignette: { en: 'A practitioner weighs ordering another investigation for vague symptoms.', ar: 'ممارسة تزن طلب فحص آخر لأعراض غامضة.' },
    optionRationales: [
      { en: 'Routine ordering generates false positives and wasted resources.', ar: 'طلب روتيني يولد إيجابيات كاذبة وموارد مهدرة.' },
      { en: 'Cheap tests still harm through cascades and anxiety.', ar: 'فحوص رخيصة ما زالت تضر عبر تسلسلات وقلق.' },
      { en: 'Patient expectation alone never justifies unhelpful investigation ordering.', ar: 'توقع مريض وحده لا يبرر طلب فحص غير مفيد أبداً.' },
      { en: 'Correct — results changing diagnosis or management justify ordering tests.', ar: 'صحيح — نتائج تغير تشخيصاً أو إدارة تبرر طلب فحوص.' },
    ],
  },
  'q-L18-001-05': {
    vignette: { en: 'An older adult arrives sweating with jaw radiating chest pain.', ar: 'بالغ أكبر يصل متعرقاً بألم صدر مشع لفك.' },
    optionRationales: [
      { en: 'Musculoskeletal labels miss lethal cardiac causes presenting similarly.', ar: 'أوصاف عضلية هيكلية تفوت أسباباً قلبية قاتلة تظهر مشابهاً.' },
      { en: 'Anxiety attribution delays time critical cardiac assessment dangerously.', ar: 'نسب قلق يؤخر تقييماً قلبياً حساس وقت بخطورة.' },
      { en: 'Correct — treat as possible acute coronary syndrome, assess urgently.', ar: 'صحيح — عامل كمتلازمة تاجية حادة محتملة وقيّم عاجلاً.' },
      { en: 'Reflux assumption reverses safe rule-out order completely here.', ar: 'افتراض ارتجاع يعكس ترتيب استبعاد آمن تماماً هنا.' },
    ],
  },
  'q-L18-001-06': {
    vignette: { en: 'A patient leaves clinic with undifferentiated abdominal pain today.', ar: 'مريض يغادر عيادة بألم بطن غير متمايز اليوم.' },
    optionRationales: [
      { en: 'Insurance arrangement is finance, not clinical safety netting.', ar: 'ترتيب تأمين تمويل، لا شبكة أمان سريرية.' },
      { en: 'Correct — warning symptoms, urgent return triggers and destination explained clearly.', ar: 'صحيح — أعراض تحذير ومحفزات عودة عاجلة ووجهة مشروحة بوضوح.' },
      { en: 'Yearly routine follow-up ignores deterioration risk between visits.', ar: 'متابعة روتينية سنوية تتجاهل خطر تدهور بين زيارات.' },
      { en: 'Undiscussed leaflets cannot confirm patient understood return advice.', ar: 'نشرات غير مناقشة لا تؤكد فهم مريض نصيحة عودة.' },
    ],
  },
  'q-L18-001-07': {
    vignette: { en: 'A complex presentation exceeds practitioner competence and legal scope.', ar: 'عرض معقد يتجاوز كفاءة ونطاقاً قانونياً لممارسة.' },
    optionRationales: [
      { en: 'Knowing limits demonstrates, not betrays, advanced practice maturity.', ar: 'معرفة حدود تظهر نضج ممارسة متقدمة، لا تخونه.' },
      { en: 'Correct — appropriate referral is core safe advanced practice behaviour.', ar: 'صحيح — إحالة مناسبة سلوك ممارسة متقدمة آمن أساسي.' },
      { en: 'Confidence never expands competence or legal scope boundaries.', ar: 'ثقة لا توسع كفاءة أو حدود نطاق قانوني أبداً.' },
      { en: 'Referral rights depend jurisdiction, not blanket physician permission.', ar: 'حقوق إحالة تعتمد ولاية قضائية، لا إذن طبيب شاملاً.' },
    ],
  },
  'q-L18-001-08': {
    vignette: { en: 'A practitioner reviews diabetes alongside caring responsibilities at home.', ar: 'ممارسة تراجع سكري بجانب مسؤوليات رعاية بمنزل.' },
    optionRationales: [
      { en: 'Prescribing speed is not nursing perspective distinctive contribution.', ar: 'سرعة وصف ليست مساهمة منظور تمريض المميزة.' },
      { en: 'Correct — function, family, social context and prevention alongside diagnosis.', ar: 'صحيح — وظيفة وعائلة وسياق اجتماعي ووقاية بجانب تشخيص.' },
      { en: 'Cost reduction alone undersells advanced nursing clinical value.', ar: 'خفض تكلفة وحده يقلل قيمة تمريض متقدم سريرية.' },
      { en: 'Advanced practice complements, never simply replaces, medical assessment.', ar: 'ممارسة متقدمة تكمل تقييماً طبياً، لا تستبدله ببساطة أبداً.' },
    ],
  },
  'q-L18-001-09': {
    vignette: { en: 'Two identical blood requests appear on one patient chart.', ar: 'طلبا دم متطابقان يظهران بمخطط مريض واحد.' },
    optionRationales: [
      { en: 'Correct — same test ordered twice same day is duplication.', ar: 'صحيح — فحص نفسه مطلوب مرتين بيوم واحد تكرار.' },
      { en: 'Escalating observations is communication, not duplicated work.', ar: 'تصعيد ملاحظات تواصل، لا عمل مكرر.' },
      { en: 'Specialist referral adds expertise, not duplicate testing waste.', ar: 'إحالة أخصائي تضيف خبرة، لا هدر فحص مكرر.' },
      { en: 'Medicine teaching complements prescribing, distinct nursing contribution here.', ar: 'تعليم دواء يكمل وصفاً، مساهمة تمريض مميزة هنا.' },
    ],
  },
  'q-L18-001-10': {
    vignette: { en: 'A needed controlled drug sits outside local formulary permissions.', ar: 'دواء مراقب لازم يجلس خارج أذونات قائمة محلية.' },
    optionRationales: [
      { en: 'Correct — follow legal policy route, prescriber review or alternative arranged.', ar: 'صحيح — اتبع مساراً قانونياً سياسياً، مراجعة واصف أو بديل مرتب.' },
      { en: 'Patient need never authorises unlawful prescribing by practitioner.', ar: 'حاجة مريض لا تأذن وصفاً غير قانوني بممارسة أبداً.' },
      { en: 'Signature without review falsifies accountability and endangers patient.', ar: 'توقيع دون مراجعة يزور مساءلة ويعرض مريضاً.' },
      { en: 'Private purchase advice bypasses controlled drug safeguards entirely.', ar: 'نصيحة شراء خاص تتجاوز ضمانات دواء مراقب تماماً.' },
    ],
  },
  'q-L18-001-11': {
    vignette: { en: 'A clinic triages patients between practitioner and emergency teams.', ar: 'عيادة تفرز مرضى بين ممارسة وفرق طوارئ.' },
    optionRationales: [
      { en: 'Refractory shock needs critical care physician led resuscitation.', ar: 'صدمة مقاومة تحتاج إنعاشاً بقيادة طبيب عناية حرجة.' },
      { en: 'Emergency laparotomy belongs surgical teams, not practitioner clinics.', ar: 'فتح بطن طارئ ينتمي فرق جراحية، لا عيادات ممارسة.' },
      { en: 'Correct — stable chronic disease review and prevention suits practitioner led care.', ar: 'صحيح — مراجعة مرض مزمن مستقر ووقاية تناسب رعاية بقيادة ممارسة.' },
      { en: 'Acute infarction needs emergency reperfusion pathways immediately now.', ar: 'احتشاء حاد يحتاج مسارات إعادة تروية طارئة فوراً الآن.' },
    ],
  },
  'q-L18-001-12': {
    vignette: { en: 'Students trace why nurse practitioner role first emerged historically.', ar: 'طلاب يتتبعون لماذا ظهر دور ممارس تمريض أولاً تاريخياً.' },
    optionRationales: [
      { en: 'Salary reduction was never founding purpose of role.', ar: 'خفض رواتب لم يكن غرض تأسيس دور أبداً.' },
      { en: 'Surgical capacity belongs different advanced roles and training.', ar: 'قدرة جراحية تنتمي أدواراً متقدمة وتدريباً مختلفين.' },
      { en: 'Hospital nurses remained essential; replacement was not aim.', ar: 'ممرضات مستشفى بقين أساسيات؛ استبدال لم يكن هدفاً.' },
      { en: 'Correct — improving primary care access in underserved areas drove creation.', ar: 'صحيح — تحسين وصول رعاية أولية بمناطق محرومة قاد إنشاء.' },
    ],
  },
};
