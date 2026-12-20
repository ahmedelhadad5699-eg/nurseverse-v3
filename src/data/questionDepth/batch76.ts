/**
 * Phase 76 question depth, batch 76 — quiz-NV-L09-006 (Inflammatory Bowel
 * Disease: Ulcerative Colitis Assessment and Care), quiz-NV-L09-007 (Bowel
 * Obstruction: Recognition and Nursing Care), quiz-NV-L09-008
 * (Appendicitis: Assessment and Postoperative Care), quiz-NV-L09-009
 * (Colorectal Cancer: Assessment and Nursing Care), quiz-NV-L09-010
 * (Diverticular Disease: Diverticulitis Assessment and Care) and
 * quiz-NV-L09-011 (Peritonitis: Recognition and Emergency Nursing Care).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH76_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L09-006 — Inflammatory Bowel Disease: Ulcerative Colitis Assessment and Care
  'q-L09-006-01': { vignette: { en: 'Inflammation spreads continuously upward from the lowest bowel segment examined.', ar: 'التهاب ينتشر باستمرار لأعلى من أدنى قطاع أمعاء مفحوص.' }, optionRationales: [
    { en: 'Duodenum is small bowel territory where ulcerative colitis does not begin.', ar: 'اثني عشري إقليم أمعاء دقيقة حيث التهاب قولون تقرحي لا يبدأ.' },
    { en: 'Stomach inflammation is gastritis, outside ulcerative colitis colonic distribution entirely.', ar: 'التهاب معدة التهاب معدة، خارج توزيع قولوني لالتهاب قولون تقرحي كلياً.' },
    { en: 'Correct — ulcerative colitis typically begins in rectum and spreads continuously proximally.', ar: 'صحيح — التهاب قولون تقرحي عادة يبدأ في مستقيم وينتشر باستمرار قريباً.' },
    { en: 'Oesophagus involvement belongs to other diseases, not ulcerative colitis origin sites.', ar: 'إصابة مريء تنتمي لأمراض أخرى، لا مواقع منشأ التهاب قولون تقرحي.' } ] },
  'q-L09-006-02': { vignette: { en: 'Urgent toilet trips produce blood and mucus many times daily.', ar: 'رحلات مرحاض عاجلة تنتج دماً ومخاطاً مرات كثيرة يومياً.' }, optionRationales: [
    { en: 'Constipation only contradicts inflamed rectal mucosa driving urgency and bleeding.', ar: 'إمساك فقط يناقض مخاطية مستقيمية ملتهبة تقود إلحاحاً ونزيفاً.' },
    { en: 'Vomiting only points upper gastrointestinal, not colonic mucosal ulceration pattern.', ar: 'قيء فقط يشير هضمياً علوياً، لا نمط تقرح مخاطية قولونية.' },
    { en: 'Jaundice only signals liver or bile problems, not ulcerative colitis stools.', ar: 'يرقان فقط يشير لمشاكل كبد أو صفراء، لا براز التهاب قولون تقرحي.' },
    { en: 'Correct — bloody diarrhoea with mucus follows mucosal ulceration in ulcerative colitis.', ar: 'صحيح — إسهال دموي بمخاط يتبع تقرح مخاطية في التهاب قولون تقرحي.' } ] },
  'q-L09-006-03': { vignette: { en: 'Maintenance tablets keep mild colitis quiet between inflammatory flares successfully.', ar: 'أقراص صيانة تبقي التهاب قولون خفيفاً هادئاً بين نوبات التهابية بنجاح.' }, optionRationales: [
    { en: 'Correct — mesalazine is an aminosalicylate reducing colonic mucosal inflammation in mild disease.', ar: 'صحيح — ميسالازين أمينوساليسيلات يقلل التهاب مخاطية قولونية في مرض خفيف.' },
    { en: 'Diuretics remove body fluid and do not treat colonic mucosal inflammation.', ar: 'مدرات بول تزيل سوائل جسم ولا تعالج التهاب مخاطية قولونية.' },
    { en: 'Statins lower cholesterol for arteries, unrelated to ulcerative colitis maintenance therapy.', ar: 'ستاتينات تخفض كوليسترول لشرايين، لا علاقة لها بعلاج صيانة التهاب قولون تقرحي.' },
    { en: 'Antibiotics target infection; mesalazine works through local anti-inflammatory mucosal action.', ar: 'مضادات حيوية تستهدف عدوى؛ ميسالازين يعمل بفعل مخاطي مضاد التهاب موضعي.' } ] },
  'q-L09-006-04': { vignette: { en: 'Surveillance colonoscopies are scheduled after many years of colitis inflammation.', ar: 'مناظير قولون مراقبة مجدولة بعد سنوات كثيرة التهاب قولون.' }, optionRationales: [
    { en: 'Asthma is airway disease unrelated to chronic colonic inflammation duration.', ar: 'ربو مرض مجرى هواء لا علاقة له بمدة التهاب قولوني مزمن.' },
    { en: 'Correct — long-standing colitis raises colorectal cancer risk, hence surveillance colonoscopy programmes.', ar: 'صحيح — التهاب قولون طويل أمد يرفع خطر سرطان قولوني مستقيمي، لذا برامج منظار مراقبة.' },
    { en: 'Gout follows urate crystals in joints, not colitis chronicity or dysplasia.', ar: 'نقرس يتبع بلورات يورات في مفاصل، لا مزمنة التهاب قولون أو خلل تنسج.' },
    { en: 'Pneumonia risk does not drive colonoscopic surveillance in long-standing colitis care.', ar: 'خطر التهاب رئة لا يقود مراقبة منظارية في رعاية التهاب قولون طويل أمد.' } ] },
  'q-L09-006-05': { vignette: { en: 'A distended tender colon accompanies fever and racing pulse today.', ar: 'قولون منتفخ مؤلم يرافق حمى ونبضاً متسارعاً اليوم.' }, optionRationales: [
    { en: 'Hunger is reassuring appetite, opposite of systemic toxicity with colonic dilation.', ar: 'جوع شهية مطمئنة، عكس سمية جهازية بتمدد قولوني.' },
    { en: 'Mild itch has no bearing on toxic megacolon recognition or urgency.', ar: 'حكة خفيفة لا تأثير لها على تعرف تضخم قولون سمي أو إلحاح.' },
    { en: 'Correct — distension, fever and tachycardia suggest toxic megacolon needing urgent action.', ar: 'صحيح — انتفاخ وحمى وتسارع قلب تقترح تضخم قولون سمياً محتاج فعل عاجل.' },
    { en: 'Normal bowel function excludes the dilated toxic colon picture described here.', ar: 'وظيفة أمعاء طبيعية تستبعد صورة قولون سمي متمدد موصوفة هنا.' } ] },
  'q-L09-006-06': { vignette: { en: 'Acute severe colitis treatment avoids drugs that paralyse bowel movement.', ar: 'علاج التهاب قولون شديد حاد يتجنب أدوية تشل حركة أمعاء.' }, optionRationales: [
    { en: 'Intravenous steroids are core therapy calming severe colonic inflammation during admission.', ar: 'ستيرويدات وريدية علاج أساسي يهدئ التهاباً قولونياً شديداً أثناء دخول.' },
    { en: 'Fluids replace diarrhoeal losses and protect kidneys in severe colitis flares.', ar: 'سوائل تعوض فقد إسهال وتحمي كلى في نوبات التهاب قولون شديد.' },
    { en: 'Potassium replacement corrects losses from profuse diarrhoea and steroid therapy.', ar: 'تعويض بوتاسيوم يصحح فقداً من إسهال غزير وعلاج ستيرويد.' },
    { en: 'Correct — opioids and loperamide reduce motility and increase toxic megacolon risk.', ar: 'صحيح — أفيونات ولوبيراميد تقلل حركة وتزيد خطر تضخم قولون سمي.' } ] },
  'q-L09-006-07': { vignette: { en: 'Blood clot prevention is prescribed despite bloody stools during flare.', ar: 'منع جلطة دم يوصف رغم براز دموي أثناء نوبة.' }, optionRationales: [
    { en: 'Correct — active inflammation creates prothrombotic state, so VTE prophylaxis protects during flares.', ar: 'صحيح — التهاب نشط يخلق حالة مهيئة تخثر، فوقاية انصمام خثاري وريدي تحمي أثناء نوبات.' },
    { en: 'Prophylaxis prevents clots; it does not stop colonic mucosal bleeding itself.', ar: 'وقاية تمنع جلطات؛ لا توقف نزيف مخاطية قولونية نفسه.' },
    { en: 'Pain treatment is separate from thromboprophylaxis purpose in inflammatory flares.', ar: 'علاج ألم منفصل عن غرض وقاية تخثر في نوبات التهابية.' },
    { en: 'Raising haemoglobin needs iron or transfusion decisions, not clot prevention therapy.', ar: 'رفع هيموجلوبين يحتاج قرارات حديد أو نقل، لا علاج منع جلطة.' } ] },
  'q-L09-006-08': { vignette: { en: 'Profuse diarrhoea drains electrolytes while intravenous replacement is charted carefully.', ar: 'إسهال غزير يستنزف إلكتروليتات بينما تعويض وريدي يُخطط بعناية.' }, optionRationales: [
    { en: 'Iron treats anaemia slowly, not the acute electrolyte lost in diarrhoea.', ar: 'حديد يعالج فقر دم ببطء، لا إلكتروليت حاد مفقود في إسهال.' },
    { en: 'Correct — potassium is commonly lost in severe diarrhoea and needs replacement monitoring.', ar: 'صحيح — بوتاسيوم يُفقد عادة في إسهال شديد ويحتاج مراقبة تعويض.' },
    { en: 'Zinc only misses the major potassium depletion threatening cardiac rhythm stability.', ar: 'زنك فقط يفوت استنزاف بوتاسيوم كبيراً يهدد استقرار نظم قلب.' },
    { en: 'Copper replacement is not routine severe diarrhoea electrolyte management practice.', ar: 'تعويض نحاس ليس ممارسة إدارة إلكتروليت إسهال شديد روتينية.' } ] },
  'q-L09-006-09': { vignette: { en: 'Surgical options are discussed when colitis defeats medical therapy repeatedly.', ar: 'خيارات جراحية تُناقش عندما التهاب قولون يهزم علاجاً طبياً مراراً.' }, optionRationales: [
    { en: 'Appendectomy removes appendix and leaves diseased colon inflamed and bleeding.', ar: 'استئصال زائدة يزيل زائدة ويترك قولوناً مريضاً ملتهباً ونازفاً.' },
    { en: 'Cholecystectomy removes gallbladder, irrelevant to curing ulcerative colitis mucosal disease.', ar: 'استئصال مرارة يزيل مرارة، غير ذي صلة بشفاء مرض مخاطية التهاب قولون تقرحي.' },
    { en: 'Correct — colectomy removes diseased colon and may cure ulcerative colitis intestinal disease.', ar: 'صحيح — استئصال قولون يزيل قولوناً مريضاً ويمكن يشفي مرض التهاب قولون تقرحي معوياً.' },
    { en: 'Hernia repair fixes abdominal wall defects, not colonic mucosal ulceration.', ar: 'إصلاح فتق يصلح عيوب جدار بطني، لا تقرح مخاطية قولونية.' } ] },
  'q-L09-006-10': { vignette: { en: 'Fever, tachycardia and distended tender abdomen escalate during colitis admission.', ar: 'حمى وتسارع قلب وبطن منتفخ مؤلم يتصاعدون أثناء دخول التهاب قولون.' }, optionRationales: [
    { en: 'Loperamide paralyses motility and can precipitate toxic megacolon perforation disaster.', ar: 'لوبيراميد يشل حركة ويمكن يعجل كارثة انثقاب تضخم قولون سمي.' },
    { en: 'Walking him delays urgent assessment of a potentially perforating toxic colon.', ar: 'تمشيه يؤخر تقييماً عاجلاً لقولون سمي منثقب محتملاً.' },
    { en: 'Fibre adds bulk to a dilated inflamed colon at perforation risk.', ar: 'ألياف تضيف كتلة لقولون ملتهب متمدد عند خطر انثقاب.' },
    { en: 'Correct — escalate urgently for suspected toxic megacolon before perforation and septic shock.', ar: 'صحيح — صعد عاجلاً لتضخم قولون سمي مشتبه قبل انثقاب وصدمة إنتانية.' } ] },
  'q-L09-006-11': { vignette: { en: 'A new stoma patient asks how eating should restart safely.', ar: 'مريض فغرة جديد يسأل كيف أكل ينبغي يستأنف بأمان.' }, optionRationales: [
    { en: 'Correct — eat gradually, chew well and maintain fluids to reduce blockage and dehydration.', ar: 'صحيح — كل تدريجياً، امضغ جيداً وحافظ سوائل لتقليل انسداد وجفاف.' },
    { en: 'Fasting starves healing tissue and worsens weakness after major bowel surgery.', ar: 'صيام يجوع نسيجاً ملتئماً ويفاقم ضعفاً بعد جراحة أمعاء كبرى.' },
    { en: 'Avoiding all food prevents stoma function assessment and nutritional recovery progress.', ar: 'تجنب كل طعام يمنع تقييم وظيفة فغرة وتقدم تعافٍ غذائي.' },
    { en: 'Only raw foods raise blockage risk with poorly chewed fibrous residue.', ar: 'أطعمة نيئة فقط ترفع خطر انسداد ببقايا ليفية ممضوغة سيئاً.' } ] },
  'q-L09-006-12': { vignette: { en: 'Sore throat and bruising appear during mesalazine maintenance therapy review.', ar: 'التهاب حلق وتكدم يظهران أثناء مراجعة علاج صيانة ميسالازين.' }, optionRationales: [
    { en: 'Mild nausea is a common tolerable effect, not a marrow danger signal.', ar: 'غثيان خفيف أثر محتمل شائع، لا إشارة خطر نخاع.' },
    { en: 'Correct — sore throat with unexplained bruising may indicate bone marrow suppression needing reporting.', ar: 'صحيح — التهاب حلق بتكدم غير مفسر قد يشير لكبت نخاع عظم محتاج إبلاغ.' },
    { en: 'Better appetite signals recovery, not a mesalazine adverse effect warning.', ar: 'شهية أفضل تشير لتعافٍ، لا تحذير أثر جانبي ميسالازين.' },
    { en: 'Reduced stools show colitis improving under treatment, reassuring rather than alarming.', ar: 'براز منخفض يظهر التهاب قولون يتحسن تحت علاج، مطمئن لا مقلق.' } ] },
  // quiz-NV-L09-007 — Bowel Obstruction: Recognition and Nursing Care
  'q-L09-007-01': { vignette: { en: 'Previous abdominal surgery scars cross the distended vomiting patient abdomen.', ar: 'ندوب جراحة بطنية سابقة تعبر بطن مريض منتفخ متقيئ.' }, optionRationales: [
    { en: 'Hepatitis inflames liver and does not mechanically block small bowel lumen.', ar: 'التهاب كبد يلتهب كبداً ولا يسد ميكانيكياً تجويف أمعاء دقيقة.' },
    { en: 'Gastritis irritates stomach lining without causing small bowel obstruction bands.', ar: 'التهاب معدة يهيج بطانة معدة دون سبب أشرطة انسداد أمعاء دقيقة.' },
    { en: 'Asthma narrows airways, entirely unrelated to intestinal blockage causes here.', ar: 'ربو يضيق مجاري هواء، لا علاقة له كلياً بأسباب انسداد معوي هنا.' },
    { en: 'Correct — adhesions from previous surgery are the commonest small bowel obstruction cause.', ar: 'صحيح — التصاقات من جراحة سابقة أشيع سبب انسداد أمعاء دقيقة.' } ] },
  'q-L09-007-02': { vignette: { en: 'No flatus or stool passes despite increasing abdominal distension today.', ar: 'لا غازات أو براز يمر رغم انتفاخ بطني متزايد اليوم.' }, optionRationales: [
    { en: 'Correct — absolute constipation with absent flatus is a cardinal bowel obstruction sign.', ar: 'صحيح — إمساك مطلق بغياب غازات علامة انسداد أمعاء رئيسية.' },
    { en: 'Diarrhoea is frequent loose stool, opposite of nothing passing at all.', ar: 'إسهال براز رخو متكرر، عكس لا شيء يمر إطلاقاً.' },
    { en: 'Hunger does not explain failure to pass stool or flatus.', ar: 'جوع لا يفسر فشل تمرير براز أو غازات.' },
    { en: 'Reflux burns oesophagus and does not stop intestinal transit completely.', ar: 'ارتجاع يحرق مريئاً ولا يوقف عبوراً معوياً كلياً.' } ] },
  'q-L09-007-03': { vignette: { en: 'Suspected obstruction keeps the meal trolley away from this bed.', ar: 'انسداد مشتبه يبقي عربة وجبات بعيداً عن سرير هذا.' }, optionRationales: [
    { en: 'Normal diet adds contents above blockage, worsening vomiting and distension pain.', ar: 'حمية طبيعية تضيف محتويات فوق انسداد، مفاقمة قيئاً وألم انتفاخ.' },
    { en: 'Correct — nil by mouth prevents worsening distension and vomiting in suspected obstruction.', ar: 'صحيح — لا شيء بالفم يمنع تفاقم انتفاخ وقيء في انسداد مشتبه.' },
    { en: 'Laxatives drive bowel against obstruction, raising perforation risk in dilated segments.', ar: 'ملينات تقود أمعاء ضد انسداد، رافعة خطر انثقاب في قطاعات متمددة.' },
    { en: 'Fibre bulk accumulates behind blockage and intensifies obstructive symptoms further.', ar: 'كتلة ألياف تتراكم خلف انسداد وتكثف أعراضاً انسدادية أكثر.' } ] },
  'q-L09-007-04': { vignette: { en: 'A nasogastric tube drains litres while distension slowly eases overnight.', ar: 'أنبوب أنفي معدي يصرف لترات بينما انتفاخ يخف ببطء ليلاً.' }, optionRationales: [
    { en: 'Feeding only would pour contents into an obstructed, vomiting gastrointestinal tract.', ar: 'تغذية فقط ستصب محتويات في جهاز هضمي مسدود متقيئ.' },
    { en: 'Giving laxatives through tube stimulates bowel against a mechanical blockage dangerously.', ar: 'إعطاء ملينات عبر أنبوب يحفز أمعاء ضد انسداد ميكانيكي بخطورة.' },
    { en: 'Correct — nasogastric decompression drains gastric contents and reduces distension and vomiting.', ar: 'صحيح — تخفيف ضغط أنفي معدي يصرف محتويات معدية ويقلل انتفاخاً وقيئاً.' },
    { en: 'Oxygen delivery belongs to masks or nasal cannulae, not gastric tubes.', ar: 'إيصال أكسجين ينتمي لأقنعة أو قنيات أنفية، لا أنابيب معدية.' } ] },
  'q-L09-007-05': { vignette: { en: 'Vomit smells faeculent after days of worsening bowel obstruction symptoms.', ar: 'قيء يشم برازياً بعد أيام أعراض انسداد أمعاء متفاقمة.' }, optionRationales: [
    { en: 'Gastritis vomit is acidic or bilious, not faeculent from distal stasis.', ar: 'قيء التهاب معدة حمضي أو صفراوي، لا برازي من ركود بعيد.' },
    { en: 'Reflux regurgitates acid upward without faecal-smelling obstructed bowel contents returning.', ar: 'ارتجاع يقلس حمضاً لأعلى دون محتويات أمعاء مسدودة رائحة براز عائدة.' },
    { en: 'Migraine vomiting lacks faeculent odour from stagnant distal intestinal contents.', ar: 'قيء صداع نصفي يفتقر رائحة برازية من محتويات معوية بعيدة راكدة.' },
    { en: 'Correct — faeculent vomiting suggests distal obstruction with contents backing up proximally.', ar: 'صحيح — قيء برازي يقترح انسداداً بعيداً بمحتويات تتراجع قريباً.' } ] },
  'q-L09-007-06': { vignette: { en: 'Colicky pain turns constant with fever and racing pulse suddenly.', ar: 'ألم مغصي يتحول ثابتاً بحمى ونبض متسارع فجأة.' }, optionRationales: [
    { en: 'Correct — constant severe pain, fever and tachycardia suggest strangulation and bowel ischaemia.', ar: 'صحيح — ألم شديد ثابت وحمى وتسارع قلب تقترح اختناقاً وإقفار أمعاء.' },
    { en: 'Mild cramps fit uncomplicated obstruction without ischaemic systemic warning signs.', ar: 'تقلصات خفيفة تناسب انسداداً غير معقد دون علامات تحذير إقفارية جهازية.' },
    { en: 'Good appetite argues against strangulated, ischaemic bowel needing emergency surgery.', ar: 'شهية جيدة تجادل ضد أمعاء مختنقة إقفارية محتاجة جراحة طارئة.' },
    { en: 'Normal vitals reassure against systemic ischaemia, unlike this deteriorating picture.', ar: 'علامات حيوية طبيعية تطمئن ضد إقفار جهازي، بخلاف صورة متدهورة هذه.' } ] },
  'q-L09-007-07': { vignette: { en: 'Bowel sounds vanish after surgery with opioid analgesia and low potassium.', ar: 'أصوات أمعاء تختفي بعد جراحة بتسكين أفيوني وبوتاسيوم منخفض.' }, optionRationales: [
    { en: 'Hunger does not paralyse gastrointestinal smooth muscle into postoperative ileus.', ar: 'جوع لا يشل عضلة ملساء هضمية لعلوص بعد عملية.' },
    { en: 'Correct — postoperative opioids and hypokalaemia decrease motility causing paralytic ileus development.', ar: 'صحيح — أفيونات بعد عملية ونقص بوتاسيوم يقللان حركة مسببين تطور علوص شللي.' },
    { en: 'Exercise stimulates peristalsis and helps ileus resolve rather than causing it.', ar: 'تمرين يحفز تمعجاً ويساعد علوصاً يزول لا يسببه.' },
    { en: 'Sleep is normal recovery and does not paralyse bowel motility pathologically.', ar: 'نوم تعافٍ طبيعي ولا يشل حركة أمعاء مرضياً.' } ] },
  'q-L09-007-08': { vignette: { en: 'Persistent vomiting drains gastric fluid during bowel obstruction management today.', ar: 'قيء مستمر يستنزف سائل معدة أثناء إدارة انسداد أمعاء اليوم.' }, optionRationales: [
    { en: 'Hyperkalaemia follows renal failure or acidosis, not gastric vomiting losses typically.', ar: 'فرط بوتاسيوم يتبع فشلاً كلوياً أو حماضاً، لا فقد قيء معدي نموذجياً.' },
    { en: 'Hypernatraemia only misses potassium and acid lost in vomited gastric contents.', ar: 'فرط صوديوم فقط يفوت بوتاسيوم وحمضاً مفقودين في محتويات معدية متقيأة.' },
    { en: 'Correct — gastric and intestinal losses lower potassium, causing hypokalaemia in vomiting obstruction.', ar: 'صحيح — فقد معدي ومعوي يخفض بوتاسيوم، مسبباً نقص بوتاسيوم في انسداد متقيئ.' },
    { en: 'Hypercalcaemia only is not the characteristic electrolyte disturbance of vomiting obstruction.', ar: 'فرط كالسيوم فقط ليس اضطراب إلكتروليت مميزاً لانسداد متقيئ.' } ] },
  'q-L09-007-09': { vignette: { en: 'Imaging is requested to confirm dilated loops and transition point.', ar: 'تصوير يُطلب لتأكيد حلقات متمددة ونقطة انتقال.' }, optionRationales: [
    { en: 'Chest X-ray only might show free air but not obstruction level.', ar: 'أشعة صدر فقط قد تظهر هواء حراً لكن لا مستوى انسداد.' },
    { en: 'ECG assesses heart rhythm before surgery, not bowel obstruction anatomy.', ar: 'تخطيط قلب يقيم نظم قلب قبل جراحة، لا تشريح انسداد أمعاء.' },
    { en: 'Heart ultrasound cannot map dilated bowel loops or air-fluid levels.', ar: 'موجات قلب فوق صوتية لا ترسم حلقات أمعاء متمددة أو مستويات هواء سائل.' },
    { en: 'Correct — abdominal X-ray or CT shows dilated loops and air-fluid levels in obstruction.', ar: 'صحيح — أشعة بطن أو مقطعية تظهر حلقات متمددة ومستويات هواء سائل في انسداد.' } ] },
  'q-L09-007-10': { vignette: { en: 'Nasogastric drainage fills bottle after bottle through the night shift.', ar: 'تصريف أنفي معدي يملأ عبوة بعد عبوة عبر وردية ليل.' }, optionRationales: [
    { en: 'Correct — record output and replace fluids and electrolytes as prescribed to prevent dehydration.', ar: 'صحيح — سجل إخراجاً وعوض سوائل وإلكتروليتات كما وصف لمنع جفاف.' },
    { en: 'Clamping the tube traps contents and worsens distension and vomiting again.', ar: 'مشبك أنبوب يحبس محتويات ويفاقم انتفاخاً وقيئاً مجدداً.' },
    { en: 'Removing decompression abandons relief while obstruction and losses continue unmeasured.', ar: 'إزالة تخفيف ضغط تتخلى عن راحة بينما انسداد وفقد يستمرون غير مقاسين.' },
    { en: 'Ignoring large losses invites dehydration, hypokalaemia and acute kidney injury silently.', ar: 'تجاهل فقد كبير يدعو جفافاً ونقص بوتاسيوم وإصابة كلى حادة بصمت.' } ] },
  'q-L09-007-11': { vignette: { en: 'Rigid abdomen and hypotension erupt during bowel obstruction observation rounds.', ar: 'بطن صلب وانخفاض ضغط يندلعان أثناء جولات ملاحظة انسداد أمعاء.' }, optionRationales: [
    { en: 'A laxative against perforated bowel spreads contamination and worsens peritonitis catastrophically.', ar: 'ملين ضد أمعاء منثقبة ينشر تلوثاً ويفاقم التهاب صفاق كارثياً.' },
    { en: 'Correct — escalate urgently for suspected perforation with rigid abdomen and hypotension.', ar: 'صحيح — صعد عاجلاً لانثقاب مشتبه ببطن صلب وانخفاض ضغط.' },
    { en: 'Encouraging walking delays resuscitation and emergency surgical assessment for perforation.', ar: 'تشجيع مشي يؤخر إنعاشاً وتقييماً جراحياً طارئاً لانثقاب.' },
    { en: 'Giving food pours contents through perforation into peritoneal cavity dangerously.', ar: 'إعطاء طعام يصب محتويات عبر انثقاب لتجويف صفاقي بخطورة.' } ] },
  'q-L09-007-12': { vignette: { en: 'Postoperative recovery planning aims to wake the bowel up early.', ar: 'تخطيط تعافٍ بعد عملية يهدف إيقاظ أمعاء مبكراً.' }, optionRationales: [
    { en: 'Strict bed rest prolongs ileus and raises thrombosis and chest complications.', ar: 'راحة سرير صارمة تطيل علوصاً وترفع تخثراً ومضاعفات صدر.' },
    { en: 'High-dose opioids suppress gut motility and deepen postoperative ileus further still.', ar: 'أفيونات جرعة عالية تكبت حركة أمعاء وتعمق علوص بعد عملية أكثر بعد.' },
    { en: 'Correct — early mobilisation and electrolyte correction support peristalsis and reduce postoperative ileus.', ar: 'صحيح — تحريك مبكر وتصحيح إلكتروليت يدعمان تمعجاً ويقللان علوص بعد عملية.' },
    { en: 'Fasting for days starves gut recovery without stimulating bowel function return.', ar: 'صيام لأيام يجوع تعافي أمعاء دون تحفيز عودة وظيفة أمعاء.' } ] },
  // quiz-NV-L09-008 — Appendicitis: Assessment and Postoperative Care
  'q-L09-008-01': { vignette: { en: 'Vague central pain migrates and settles low on the right.', ar: 'ألم مركزي غامض يهاجر ويستقر منخفضاً على يمين.' }, optionRationales: [
    { en: 'Correct — appendicitis pain classically moves to the right iliac fossa as peritoneum irritates.', ar: 'صحيح — ألم التهاب زائدة كلاسيكياً ينتقل لحفرة حرقفية يمنى مع تهيج صفاق.' },
    { en: 'Left shoulder pain suggests diaphragmatic irritation, not migrating appendiceal pain pattern.', ar: 'ألم كتف أيسر يقترح تهيج حجاب حاجز، لا نمط ألم زائدي مهاجر.' },
    { en: 'Epigastric pain is early visceral phase before localisation to right side.', ar: 'ألم شرسوفي مرحلة حشوية مبكرة قبل تمركز لجانب أيمن.' },
    { en: 'Back pain points renal or musculoskeletal, not classic appendicitis migration sequence.', ar: 'ألم ظهر يشير كلوياً أو عضلياً هيكلياً، لا تسلسل هجرة التهاب زائدة كلاسيكي.' } ] },
  'q-L09-008-02': { vignette: { en: 'Palpation finds maximal tenderness at a named abdominal point landmark.', ar: 'جس يجد إيلاماً أقصى عند معلم نقطة بطنية مسماة.' }, optionRationales: [
    { en: 'Left upper quadrant houses spleen and stomach, opposite appendiceal tenderness site.', ar: 'ربع علوي أيسر يضم طحالاً ومعدة، عكس موقع إيلام زائدي.' },
    { en: 'Correct — McBurney point lies in right lower quadrant between umbilicus and iliac spine.', ar: 'صحيح — نقطة ماكبرني تقع في ربع سفلي أيمن بين سرة وشوكة حرقفية.' },
    { en: 'Chest tenderness cannot mark McBurney point over the appendix region.', ar: 'إيلام صدر لا يعلّم نقطة ماكبرني فوق منطقة زائدة.' },
    { en: 'Groin only tenderness suggests hernia or nodes, not McBurney point localisation.', ar: 'إيلام أربية فقط يقترح فتقاً أو عقداً، لا تمركز نقطة ماكبرني.' } ] },
  'q-L09-008-03': { vignette: { en: 'Emergency theatre is booked for suspected appendicitis this evening shift.', ar: 'مسرح طارئ محجوز لالتهاب زائدة مشتبه وردية مساء هذه.' }, optionRationales: [
    { en: 'Eating before anaesthesia risks aspiration of gastric contents into lungs.', ar: 'أكل قبل تخدير يخاطر بشفط محتويات معدية لرئتين.' },
    { en: 'Laxatives stimulate inflamed appendix bowel and may precipitate perforation dangerously.', ar: 'ملينات تحفز أمعاء زائدة ملتهبة ويمكن تعجل انثقاباً بخطورة.' },
    { en: 'Correct — nil by mouth prevents aspiration during general anaesthesia for emergency surgery.', ar: 'صحيح — لا شيء بالفم يمنع شفطاً أثناء تخدير عام لجراحة طارئة.' },
    { en: 'Heat packs increase local blood flow and may hasten appendix perforation.', ar: 'كمادات حرارة تزيد تدفق دم موضعي ويمكن تعجل انثقاب زائدة.' } ] },
  'q-L09-008-04': { vignette: { en: 'Home remedies are discussed while appendicitis assessment continues in department.', ar: 'علاجات منزلية تُناقش بينما تقييم التهاب زائدة يستمر في قسم.' }, optionRationales: [
    { en: 'Intravenous fluids support circulation and hydration before emergency appendicectomy safely.', ar: 'سوائل وريدية تدعم دورة وترطيباً قبل استئصال زائدة طارئ بأمان.' },
    { en: 'Analgesia should not be withheld; pain relief aids assessment and comfort.', ar: 'تسكين لا ينبغي حجبه؛ تخفيف ألم يساعد تقييماً وراحة.' },
    { en: 'Antibiotics help control appendiceal infection as part of surgical management plan.', ar: 'مضادات حيوية تساعد ضبط عدوى زائدية كجزء خطة إدارة جراحية.' },
    { en: 'Correct — avoid laxatives and heat packs; they may precipitate perforation of inflamed appendix.', ar: 'صحيح — تجنب ملينات وكمادات حرارة؛ قد تعجل انثقاب زائدة ملتهبة.' } ] },
  'q-L09-008-05': { vignette: { en: 'Pain suddenly eases, then fever and rigidity take over quickly.', ar: 'ألم يخف فجأة، ثم حمى وصلابة تستوليان بسرعة.' }, optionRationales: [
    { en: 'Correct — perforation relieves appendix pressure briefly then causes peritonitis with fever and rigidity.', ar: 'صحيح — انثقاب يخفف ضغط زائدة مؤقتاً ثم يسبب التهاب صفاق بحمى وصلابة.' },
    { en: 'Recovery would settle fever and rigidity, not replace pain with peritonitis.', ar: 'تعافٍ سيهدئ حمى وصلابة، لا يستبدل ألماً بالتهاب صفاق.' },
    { en: 'Gas cannot explain fever with a rigid peritonitic abdomen developing.', ar: 'غاز لا يفسر حمى ببطن صفاقي صلب يتطور.' },
    { en: 'Constipation lacks this sudden relief followed by systemic peritoneal deterioration pattern.', ar: 'إمساك يفتقر راحة مفاجئة هذه متبوعة بنمط تدهور صفاقي جهازي.' } ] },
  'q-L09-008-06': { vignette: { en: 'Inflammatory blood markers return beside right iliac fossa pain findings.', ar: 'علامات دم التهابية تعود بجانب نتائج ألم حفرة حرقفية يمنى.' }, optionRationales: [
    { en: 'Low CRP argues against significant appendiceal inflammation in most presentations.', ar: 'CRP منخفض يجادل ضد التهاب زائدي كبير في معظم عروض.' },
    { en: 'Correct — high white cell count and CRP reflect acute appendiceal inflammation typically.', ar: 'صحيح — عد خلايا بيضاء وCRP مرتفعان يعكسان التهاباً زائدياً حاداً نموذجياً.' },
    { en: 'Low white cells would be unusual in acute bacterial appendicitis inflammation.', ar: 'خلايا بيضاء منخفضة ستكون غير معتادة في التهاب زائدة بكتيري حاد.' },
    { en: 'High glucose only reflects stress or diabetes, not appendicitis inflammatory signature.', ar: 'سكر مرتفع فقط يعكس إجهاداً أو سكرياً، لا بصمة التهاب زائدة التهابية.' } ] },
  'q-L09-008-07': { vignette: { en: 'Keyhole surgery recovery is compared with open appendicectomy wound healing.', ar: 'تعافي جراحة ثقب مفتاح يقارن بشفاء جرح استئصال زائدة مفتوح.' }, optionRationales: [
    { en: 'Longer stay always contradicts smaller incisions and faster mobilisation after laparoscopy.', ar: 'إقامة أطول دائماً تناقض شقوقاً أصغر وتحريكاً أسرع بعد منظار بطن.' },
    { en: 'More pain is opposite of reduced tissue trauma from keyhole ports.', ar: 'ألم أكثر عكس رضح نسيج منخفض من منافذ ثقب مفتاح.' },
    { en: 'Correct — laparoscopic surgery gives faster recovery and less pain through smaller incisions.', ar: 'صحيح — جراحة منظارية تعطي تعافياً أسرع وألماً أقل عبر شقوق أصغر.' },
    { en: 'More scars misrepresents tiny port sites versus one larger open incision.', ar: 'ندوب أكثر تحرف مواقع منافذ صغيرة مقابل شق مفتوح أكبر واحد.' } ] },
  'q-L09-008-08': { vignette: { en: 'Shoulder-tip ache follows laparoscopic appendicectomy despite a comfortable abdomen today.', ar: 'وجع طرف كتف يتبع استئصال زائدة منظارياً رغم بطن مريح اليوم.' }, optionRationales: [
    { en: 'Heart attack pain needs exclusion if concerning, but pattern here is referred gas.', ar: 'ألم نوبة قلب يحتاج استبعاداً إن مقلق، لكن نمط هنا غاز محال.' },
    { en: 'Wound infection causes local redness, discharge and fever, not shoulder-tip ache.', ar: 'عدوى جرح تسبب احمراراً موضعياً وإفرازاً وحمى، لا وجع طرف كتف.' },
    { en: 'Pneumonia brings cough, fever and breathlessness rather than isolated shoulder-tip pain.', ar: 'التهاب رئة يجلب سعالاً وحمى وضيق نفس لا ألم طرف كتف معزول.' },
    { en: 'Correct — retained gas irritates diaphragm, referring pain via phrenic nerve to shoulder tip.', ar: 'صحيح — غاز محتفظ يهيج حجاباً حاجزاً، محيلاً ألماً عبر عصب حجابي لطرف كتف.' } ] },
  'q-L09-008-09': { vignette: { en: 'Postoperative observations and wound inspection happen on morning ward round.', ar: 'ملاحظات بعد عملية وفحص جرح يحدثان على جولة جناح صباحية.' }, optionRationales: [
    { en: 'Correct — fever with purulent wound discharge indicates surgical site infection or abscess needing reporting.', ar: 'صحيح — حمى بإفراز جرح قيحي تشير لعدوى موقع جراحي أو خراج محتاج إبلاغ.' },
    { en: 'Mild soreness is expected after appendicectomy and settles with analgesia gradually.', ar: 'وجع خفيف متوقع بعد استئصال زائدة ويهدأ بتسكين تدريجياً.' },
    { en: 'Good appetite signals recovering gut function, reassuring after abdominal surgery.', ar: 'شهية جيدة تشير لوظيفة أمعاء متعافية، مطمئنة بعد جراحة بطنية.' },
    { en: 'Walking early prevents clots and chest complications, encouraged not reported urgently.', ar: 'مشي مبكر يمنع جلطات ومضاعفات صدر، مشجع لا مبلغ عاجلاً.' } ] },
  'q-L09-008-10': { vignette: { en: 'Hypotension and rigid abdomen accompany right lower quadrant pain presentation.', ar: 'انخفاض ضغط وبطن صلب يرافقان عرض ألم ربع سفلي أيمن.' }, optionRationales: [
    { en: 'Oral fluids risk aspiration and delay resuscitation in peritonitic shock state.', ar: 'سوائل فموية تخاطر بشفط وتؤخر إنعاشاً في حالة صدمة صفاقية.' },
    { en: 'Correct — escalate urgently for perforation and peritonitis with resuscitation and surgical review.', ar: 'صحيح — صعد عاجلاً لانثقاب والتهاب صفاق بإنعاش ومراجعة جراحية.' },
    { en: 'A laxative can worsen perforation contamination and peritoneal soiling dramatically.', ar: 'ملين يمكن يفاقم تلوث انثقاب واتساخ صفاقي بشكل درامي.' },
    { en: 'Observation alone watches septic shock deepen without source control surgery.', ar: 'ملاحظة وحدها تراقب صدمة إنتانية تعمق دون جراحة ضبط مصدر.' } ] },
  'q-L09-008-11': { vignette: { en: 'Right iliac pain in a woman of childbearing age needs differential care.', ar: 'ألم حرقفي أيمن في امرأة سن إنجاب يحتاج رعاية تفريقية.' }, optionRationales: [
    { en: 'Hepatitis causes right upper pain and jaundice, not iliac fossa mimicry.', ar: 'التهاب كبد يسبب ألماً علوياً أيمن ويرقاناً، لا محاكاة حفرة حرقفية.' },
    { en: 'Asthma is respiratory and never mimics right iliac fossa surgical pain.', ar: 'ربو تنفسي ولا يحاكي أبداً ألماً جراحياً حفرة حرقفية يمنى.' },
    { en: 'Correct — exclude ectopic pregnancy and ovarian causes mimicking appendicitis in women.', ar: 'صحيح — استبعد حملاً خارج رحم وأسباباً مبيضية تحاكي التهاب زائدة في نساء.' },
    { en: 'Gout attacks joints, not pelvic organs presenting as iliac pain.', ar: 'نقرس يهاجم مفاصل، لا أعضاء حوضية تعرض كألم حرقفي.' } ] },
  'q-L09-008-12': { vignette: { en: 'Fever, rising pain and silent bowel follow appendicectomy recovery course.', ar: 'حمى وألم صاعد وأمعاء صامتة تتبع مسار تعافي استئصال زائدة.' }, optionRationales: [
    { en: 'Normal recovery improves pain daily with returning bowel sounds and appetite.', ar: 'تعافٍ طبيعي يحسن ألماً يومياً بعودة أصوات أمعاء وشهية.' },
    { en: 'Hunger alone cannot explain fever, increasing pain and absent bowel sounds.', ar: 'جوع وحده لا يفسر حمى وألماً متزايداً وأصوات أمعاء غائبة.' },
    { en: 'Anxiety only dismisses objective fever and ileus signs after abdominal surgery.', ar: 'قلق فقط يرفض حمى موضوعية وعلامات علوص بعد جراحة بطنية.' },
    { en: 'Correct — suspect infection, abscess or ileus when fever and pain rise postoperatively.', ar: 'صحيح — اشتبه بعدوى أو خراج أو علوص عندما حمى وألم يصعدان بعد عملية.' } ] },
  // quiz-NV-L09-009 — Colorectal Cancer: Assessment and Nursing Care
  'q-L09-009-01': { vignette: { en: 'A benign polyp transforms over years inside the colon lining.', ar: 'سليلة حميدة تتحول عبر سنوات داخل بطانة قولون.' }, optionRationales: [
    { en: 'Haemorrhoids are swollen anal veins and do not transform into colorectal cancer.', ar: 'بواسير أوردة شرجية متورمة ولا تتحول لسرطان قولوني مستقيمي.' },
    { en: 'Correct — most colorectal cancers arise from adenomatous polyps via adenoma-carcinoma sequence.', ar: 'صحيح — معظم سرطانات قولونية مستقيمية تنشأ من سلائل غدية عبر تسلسل ورم غدي سرطان.' },
    { en: 'Appendix tumours are rare and not the main colorectal cancer route.', ar: 'أورام زائدة نادرة وليست طريق سرطان قولوني مستقيمي رئيسي.' },
    { en: 'Gallstones affect gallbladder and bile ducts, not colonic mucosal transformation.', ar: 'حصوات مرارة تؤثر مرارة وقنوات صفراوية، لا تحول مخاطية قولونية.' } ] },
  'q-L09-009-02': { vignette: { en: 'Stoma inspection checks colour and moisture on morning ward round.', ar: 'فحص فغرة يتحقق لوناً ورطوبة على جولة جناح صباحية.' }, optionRationales: [
    { en: 'Black stoma means necrotic ischaemic tissue needing urgent surgical review immediately.', ar: 'فغرة سوداء تعني نسيجاً نخراً إقفارياً محتاج مراجعة جراحية عاجلة فوراً.' },
    { en: 'Pale dry mucosa suggests poor perfusion or dehydration, not healthy stoma.', ar: 'مخاطية شاحبة جافة تقترح تروية ضعيفة أو جفافاً، لا فغرة صحية.' },
    { en: 'Correct — pink to red moist stoma indicates adequate vascular perfusion to tissue.', ar: 'صحيح — فغرة وردية لحمراء رطبة تشير لتروية وعائية كافية لنسيج.' },
    { en: 'Dusky colour warns of venous congestion or ischaemia threatening stoma viability.', ar: 'لون داكن يحذر احتقاناً وريدياً أو إقفاراً يهدد حيوية فغرة.' } ] },
  'q-L09-009-03': { vignette: { en: 'A home stool screening kit arrives for an asymptomatic older adult.', ar: 'عدة فحص براز منزلية تصل لبالغ مسن بلا أعراض.' }, optionRationales: [
    { en: 'Chest X-ray screens lungs, never occult blood from colorectal lesions.', ar: 'أشعة صدر تفحص رئتين، لا دماً خفياً من آفات قولونية مستقيمية أبداً.' },
    { en: 'ECG traces heart electricity and cannot detect bowel cancer screening markers.', ar: 'تخطيط قلب يتتبع كهرباء قلبية ولا يكشف علامات فحص سرطان أمعاء.' },
    { en: 'Spirometry measures breathing capacity, unrelated to colorectal cancer screening programmes.', ar: 'قياس تنفس يقيس سعة تنفس، لا علاقة له ببرامج فحص سرطان قولوني مستقيمي.' },
    { en: 'Correct — faecal immunochemical test detects occult blood as colorectal cancer screening tool.', ar: 'صحيح — فحص مناعي كيميائي برازي يكشف دماً خفياً كأداة فحص سرطان قولوني مستقيمي.' } ] },
  'q-L09-009-04': { vignette: { en: 'Lifestyle counselling targets modifiable colorectal cancer risks for a family.', ar: 'إرشاد نمط حياة يستهدف مخاطر سرطان قولوني مستقيمي قابلة تعديل لعائلة.' }, optionRationales: [
    { en: 'Correct — high fibre diet and exercise promote bowel health and lower colorectal risk.', ar: 'صحيح — حمية ألياف عالية وتمرين يعززان صحة أمعاء ويخفضان خطراً قولونياً مستقيمياً.' },
    { en: 'Processed meat intake increases colorectal cancer risk with regular consumption patterns.', ar: 'تناول لحم مصنع يزيد خطر سرطان قولوني مستقيمي بأنماط استهلاك منتظمة.' },
    { en: 'Smoking raises colorectal cancer risk alongside many other malignancies and diseases.', ar: 'تدخين يرفع خطر سرطان قولوني مستقيمي بجانب خباثات وأمراض أخرى كثيرة.' },
    { en: 'Alcohol consumption increases colorectal cancer risk in a dose-related manner overall.', ar: 'استهلاك كحول يزيد خطر سرطان قولوني مستقيمي بشكل مرتبط جرعة عموماً.' } ] },
  'q-L09-009-05': { vignette: { en: 'Fatigue and iron deficiency develop without visible rectal bleeding noticed.', ar: 'إرهاق ونقص حديد يتطوران دون نزيف مستقيمي مرئي ملاحظ.' }, optionRationales: [
    { en: 'Early obstruction fits narrow left colon tumours more than wide caecum.', ar: 'انسداد مبكر يناسب أورام قولون أيسر ضيق أكثر من أعور واسع.' },
    { en: 'Correct — right-sided cancers bleed occultly into wide lumen causing iron deficiency anaemia.', ar: 'صحيح — سرطانات جانب أيمن تنزف خفياً لتجويف واسع مسببة فقر دم نقص حديد.' },
    { en: 'Tenesmus is rectal urgency from left-sided or rectal lesions typically.', ar: 'زحير إلحاح مستقيمي من آفات جانب أيسر أو مستقيمية نموذجياً.' },
    { en: 'Diarrhoea only misses slow occult blood loss defining right-sided presentation.', ar: 'إسهال فقط يفوت فقد دم خفي بطيئاً يعرف عرض جانب أيمن.' } ] },
  'q-L09-009-06': { vignette: { en: 'Stool calibre narrows as a left colon tumour grows circumferentially.', ar: 'عيار براز يضيق مع نمو ورم قولون أيسر محيطياً.' }, optionRationales: [
    { en: 'Anaemia only fits right-sided occult bleeding more than left obstructive tumours.', ar: 'فقر دم فقط يناسب نزيف جانب أيمن خفي أكثر من أورام يسارية انسدادية.' },
    { en: 'Jaundice signals liver metastases or bile obstruction, not left tumour presentation.', ar: 'يرقان يشير لنقائل كبد أو انسداد صفراء، لا عرض ورم أيسر.' },
    { en: 'Correct — left-sided tumours obstruct narrower lumen and change bowel habit with solid stool.', ar: 'صحيح — أورام جانب أيسر تسد تجويفاً أضيق وتغير عادة أمعاء ببراز صلب.' },
    { en: 'Cough suggests chest disease or metastases, not primary left colon symptoms.', ar: 'سعال يقترح مرض صدر أو نقائل، لا أعراض قولون أيسر أولية.' } ] },
  'q-L09-009-07': { vignette: { en: 'Blood marker trends are followed after colorectal cancer treatment finishes.', ar: 'اتجاهات علامة دم تُتابع بعد انتهاء علاج سرطان قولوني مستقيمي.' }, optionRationales: [
    { en: 'CRP only tracks general inflammation, not colorectal tumour recurrence monitoring specifically.', ar: 'CRP فقط يتتبع التهاباً عاماً، لا مراقبة انتكاس ورم قولوني مستقيمي تحديداً.' },
    { en: 'TSH monitors thyroid function and has no colorectal cancer surveillance role.', ar: 'TSH يراقب وظيفة درقية وليس له دور مراقبة سرطان قولوني مستقيمي.' },
    { en: 'BNP reflects cardiac strain in heart failure, not tumour marker surveillance.', ar: 'BNP يعكس إجهاداً قلبياً في فشل قلب، لا مراقبة علامة ورم.' },
    { en: 'Correct — CEA is monitored after colorectal treatment to help detect recurrence.', ar: 'صحيح — CEA يُراقب بعد علاج قولوني مستقيمي للمساعدة كشف انتكاس.' } ] },
  'q-L09-009-08': { vignette: { en: 'Stoma colour changes overnight worry the night nursing team greatly.', ar: 'تغيرات لون فغرة ليلاً تقلق فريق تمريض ليلي بشدة.' }, optionRationales: [
    { en: 'Correct — dusky or black stoma indicates ischaemia and possible necrosis needing urgent surgical notification.', ar: 'صحيح — فغرة داكنة أو سوداء تشير لإقفار ونخر محتمل محتاج إشعار جراحي عاجل.' },
    { en: 'Pink moist mucosa is healthy perfused stoma tissue, reassuring not urgent.', ar: 'مخاطية وردية رطبة نسيج فغرة مروى صحي، مطمئنة لا عاجلة.' },
    { en: 'Mild odour is expected with stoma output and managed by appliance care.', ar: 'رائحة خفيفة متوقعة بإخراج فغرة وتُدار برعاية جهاز.' },
    { en: 'Flatus shows bowel function returning after surgery, a welcome recovery sign.', ar: 'غازات تظهر وظيفة أمعاء تعود بعد جراحة، علامة تعافٍ مرحبة.' } ] },
  'q-L09-009-09': { vignette: { en: 'Watery ileostomy output fills the bag repeatedly through the day.', ar: 'إخراج فغر لفائفي مائي يملأ كيساً مراراً عبر يوم.' }, optionRationales: [
    { en: 'Restricting all fluids accelerates dehydration and kidney injury with high output.', ar: 'تقييد كل سوائل يسرع جفافاً وإصابة كلى بإخراج عالٍ.' },
    { en: 'Correct — maintain hydration and sodium because ileostomy output losses are high volume.', ar: 'صحيح — حافظ ترطيباً وصوديوم لأن فقد إخراج فغر لفائفي حجم عالٍ.' },
    { en: 'Avoiding salt worsens sodium depletion from watery ileostomy effluent losses.', ar: 'تجنب ملح يفاقم استنزاف صوديوم من فقد دفق فغر لفائفي مائي.' },
    { en: 'Skipping meals reduces nutrition without controlling physiological ileostomy fluid losses.', ar: 'تخطي وجبات يقلل تغذية دون ضبط فقد سوائل فغر لفائفي فيزيولوجي.' } ] },
  'q-L09-009-10': { vignette: { en: 'No stoma output, vomiting and distension combine after bowel surgery.', ar: 'لا إخراج فغرة وقيء وانتفاخ يجتمعون بعد جراحة أمعاء.' }, optionRationales: [
    { en: 'Laxatives against mechanical obstruction raise pressure and perforation risk dangerously.', ar: 'ملينات ضد انسداد ميكانيكي ترفع ضغطاً وخطر انثقاب بخطورة.' },
    { en: 'Encouraging food adds contents above blockage, worsening vomiting and distension.', ar: 'تشجيع طعام يضيف محتويات فوق انسداد، مفاقماً قيئاً وانتفاخاً.' },
    { en: 'Correct — report suspected obstruction when stoma stops with vomiting and distension.', ar: 'صحيح — أبلغ انسداداً مشتبهاً عندما فغرة تتوقف بقيء وانتفاخ.' },
    { en: 'Ignoring absent output lets obstruction progress toward ischaemia and perforation.', ar: 'تجاهل إخراج غائب يترك انسداداً يتقدم نحو إقفار وانثقاب.' } ] },
  'q-L09-009-11': { vignette: { en: 'New iron deficiency anaemia appears in a middle-aged man unexpectedly.', ar: 'فقر دم نقص حديد جديد يظهر في رجل متوسط عمر غير متوقع.' }, optionRationales: [
    { en: 'Iron only without tests can mask colorectal cancer bleeding source silently.', ar: 'حديد فقط دون فحوص يمكن يخفي مصدر نزيف سرطان قولوني مستقيمي بصمت.' },
    { en: 'Reassurance dismisses a red-flag anaemia pattern needing gastrointestinal investigation promptly.', ar: 'طمأنة ترفض نمط فقر دم علامة خطر محتاج فحصاً هضمياً فوراً.' },
    { en: 'Diet only cannot exclude occult malignancy causing chronic blood loss.', ar: 'حمية فقط لا تستبعد خباثة خفية تسبب فقد دم مزمناً.' },
    { en: 'Correct — refer for gastrointestinal investigation to exclude occult cancer causing iron deficiency.', ar: 'صحيح — أحل لفحص هضمي لاستبعاد سرطان خفي يسبب نقص حديد.' } ] },
  'q-L09-009-12': { vignette: { en: 'A patient fears the stoma will define his whole identity.', ar: 'مريض يخشى فغرة ستعرف هويته كلها.' }, optionRationales: [
    { en: 'Correct — acknowledge feelings and arrange stoma nurse and peer support for adjustment.', ar: 'صحيح — اعترف بمشاعر ورتب ممرضة فغرة ودعم أقران لتكيف.' },
    { en: 'Dismissing concerns isolates the patient and blocks psychological adjustment support access.', ar: 'رفض مخاوف يعزل مريضاً ويمنع وصول دعم تكيف نفسي.' },
    { en: 'Avoiding topic leaves fear unspoken while practical stoma learning suffers.', ar: 'تجنب موضوع يترك خوفاً غير منطوق بينما تعلم فغرة عملي يعاني.' },
    { en: 'Saying it is easy invalidates grief and undermines trust in care.', ar: 'قول إنه سهل يبطل حزناً ويقوض ثقة في رعاية.' } ] },
  // quiz-NV-L09-010 — Diverticular Disease: Diverticulitis Assessment and Care
  'q-L09-010-01': { vignette: { en: 'Small pouches bulge through colon wall where pressure runs highest.', ar: 'جيوب صغيرة تبرز عبر جدار قولون حيث ضغط يجري أعلى.' }, optionRationales: [
    { en: 'Duodenum diverticula occur but are not the commonest colonic diverticular site.', ar: 'رتوج اثني عشري تحدث لكن ليست أشيع موقع رتوج قولونية.' },
    { en: 'Oesophageal pouches are different disorders from colonic diverticular disease pattern.', ar: 'جيوب مريئية اضطرابات مختلفة من نمط مرض رتوج قولونية.' },
    { en: 'Correct — sigmoid colon has highest intraluminal pressure and commonest diverticula formation.', ar: 'صحيح — قولون سيني لديه أعلى ضغط داخل تجويف وأشيع تشكل رتوج.' },
    { en: 'Stomach diverticula are rare compared with sigmoid colon pouch formation frequency.', ar: 'رتوج معدة نادرة مقارنة بتكرار تشكل جيوب قولون سيني.' } ] },
  'q-L09-010-02': { vignette: { en: 'Left-sided lower abdominal pain with fever suggests inflamed sigmoid diverticula.', ar: 'ألم بطني سفلي جانب أيسر بحمى يقترح رتوج سينية ملتهبة.' }, optionRationales: [
    { en: 'Right shoulder pain refers diaphragmatic irritation, not sigmoid diverticulitis localisation.', ar: 'ألم كتف أيمن يحيل تهيج حجاب حاجز، لا تمركز التهاب رتوج سيني.' },
    { en: 'Epigastric pain only points stomach or pancreas, not left sigmoid colon.', ar: 'ألم شرسوفي فقط يشير معدة أو بنكرياساً، لا قولوناً سينياً أيسر.' },
    { en: 'Chest pain needs cardiac exclusion and does not localise diverticulitis.', ar: 'ألم صدر يحتاج استبعاداً قلبياً ولا يمركز التهاب رتوج.' },
    { en: 'Correct — left iliac fossa pain typifies sigmoid diverticulitis inflammation and tenderness.', ar: 'صحيح — ألم حفرة حرقفية يسرى يميز التهاب وإيلام التهاب رتوج سيني.' } ] },
  'q-L09-010-03': { vignette: { en: 'Prevention teaching follows recovery from a first diverticulitis episode admission.', ar: 'تعليم وقاية يتبع تعافياً من دخول نوبة التهاب رتوج أولى.' }, optionRationales: [
    { en: 'Correct — high fibre softens stool and lowers colonic pressure preventing diverticular disease progression.', ar: 'صحيح — ألياف عالية تلين برازاً وتخفض ضغطاً قولونياً مانعة تقدم مرض رتوجي.' },
    { en: 'Low fibre hardens stool, raising pressure that forms and inflames diverticula.', ar: 'ألياف منخفضة تصلب برازاً، رافعة ضغطاً يشكل ويلتهب رتوجاً.' },
    { en: 'High fat only lacks stool-softening fibre protecting colon wall pressure dynamics.', ar: 'دهون عالية فقط تفتقر أليافاً ملينة براز تحمي ديناميكيات ضغط جدار قولون.' },
    { en: 'Fasting starves nutrition without lowering long-term colonic pressure or constipation risk.', ar: 'صيام يجوع تغذية دون خفض ضغط قولوني طويل أمد أو خطر إمساك.' } ] },
  'q-L09-010-04': { vignette: { en: 'Acute diverticulitis imaging must show inflammation and complications safely today.', ar: 'تصوير التهاب رتوج حاد يجب يظهر التهاباً ومضاعفات بأمان اليوم.' }, optionRationales: [
    { en: 'Colonoscopy during acute attack risks perforating inflamed fragile bowel wall.', ar: 'منظار قولون أثناء نوبة حادة يخاطر بثقب جدار أمعاء ملتهب هش.' },
    { en: 'Correct — CT scan shows diverticulitis inflammation, abscess or perforation complications safely.', ar: 'صحيح — فحص مقطعي يظهر التهاب رتوج أو خراجاً أو مضاعفات انثقاب بأمان.' },
    { en: 'Barium enema can leak through perforation and worsen peritoneal contamination severely.', ar: 'حقنة باريوم يمكن تسرب عبر انثقاب وتفاقم تلوثاً صفاقياً بشدة.' },
    { en: 'Heart ultrasound cannot image sigmoid colon inflammation or pericolonic abscess collections.', ar: 'موجات قلب فوق صوتية لا تصور التهاب قولون سيني أو تجمعات خراج حول قولوني.' } ] },
  'q-L09-010-05': { vignette: { en: 'Colonoscopy is postponed until acute diverticulitis inflammation settles down completely.', ar: 'منظار قولون يؤجل حتى التهاب رتوج حاد يهدأ كلياً.' }, optionRationales: [
    { en: 'Painlessness is false reassurance; insufflation pressure threatens inflamed bowel wall integrity.', ar: 'عدم ألم طمأنة كاذبة؛ ضغط نفخ يهدد سلامة جدار أمعاء ملتهب.' },
    { en: 'Expense never justifies avoiding a needed test; perforation risk does.', ar: 'تكلفة لا تبرر أبداً تجنب فحص لازم؛ خطر انثقاب يفعل.' },
    { en: 'Correct — inflamed fragile bowel wall carries high perforation risk during acute colonoscopy.', ar: 'صحيح — جدار أمعاء ملتهب هش يحمل خطر انثقاب عالياً أثناء منظار قولون حاد.' },
    { en: 'Lowering fever is not an effect colonoscopy provides or a reason to avoid.', ar: 'خفض حمى ليس أثراً يقدمه منظار قولون أو سبباً لتجنب.' } ] },
  'q-L09-010-06': { vignette: { en: 'Rigid abdomen and fever replace localised left iliac fossa tenderness.', ar: 'بطن صلب وحمى يستبدلان إيلام حفرة حرقفية يسرى متمركزاً.' }, optionRationales: [
    { en: 'Gas causes bloating without rigid peritonitic abdomen and fever together.', ar: 'غاز يسبب انتفاخاً دون بطن صفاقي صلب وحمى معاً.' },
    { en: 'Hunger cannot explain peritoneal rigidity signalling intra-abdominal catastrophe unfolding now.', ar: 'جوع لا يفسر صلابة صفاقية تشير لكارثة داخل بطنية تتكشف الآن.' },
    { en: 'Constipation discomfort lacks fever with board-like abdominal rigidity pattern described.', ar: 'انزعاج إمساك يفتقر حمى بنمط صلابة بطنية كلوح موصوف.' },
    { en: 'Correct — rigid abdomen with fever suggests perforation and peritonitis needing urgent surgical evaluation.', ar: 'صحيح — بطن صلب بحمى يقترح انثقاباً والتهاب صفاق محتاج تقييم جراحي عاجل.' } ] },
  'q-L09-010-07': { vignette: { en: 'Generalised peritonitis from perforated diverticulitis goes to emergency theatre tonight.', ar: 'التهاب صفاق معمم من التهاب رتوج منثقب يذهب لمسرح طارئ الليلة.' }, optionRationales: [
    { en: 'Correct — Hartmann procedure removes diseased segment with end colostomy in generalised peritonitis.', ar: 'صحيح — إجراء هارتمان يزيل قطاعاً مريضاً بفغر قولوني طرفي في التهاب صفاق معمم.' },
    { en: 'Appendectomy removes appendix, leaving perforated sigmoid colon contaminating peritoneum untreated.', ar: 'استئصال زائدة يزيل زائدة، تاركاً قولوناً سينياً منثقباً يلوث صفاقاً غير معالج.' },
    { en: 'Cholecystectomy addresses gallbladder disease, not perforated diverticular colon source control.', ar: 'استئصال مرارة يعالج مرض مرارة، لا ضبط مصدر قولون رتوجي منثقب.' },
    { en: 'Hernia repair cannot resect perforated sigmoid or wash out faecal peritonitis.', ar: 'إصلاح فتق لا يستأصل سينياً منثقباً أو يغسل التهاب صفاق برازي.' } ] },
  'q-L09-010-08': { vignette: { en: 'Gas bubbles pass in urine with recurrent urinary infection symptoms.', ar: 'فقاعات غاز تمر في بول بأعراض عدوى بولية متكررة.' }, optionRationales: [
    { en: 'Abscess causes fever and pain mass, not gas entering bladder urine.', ar: 'خراج يسبب حمى وكتلة ألم، لا غازاً يدخل بول مثانة.' },
    { en: 'Correct — colovesical fistula connects bowel to bladder causing pneumaturia, gas in urine.', ar: 'صحيح — ناسور قولوني مثاني يصل أمعاء بمثانة مسبباً هواء بول، غازاً في بول.' },
    { en: 'Haemorrhoid bleeds anally and cannot create bowel-to-bladder gas passage.', ar: 'باسور ينزف شرجياً ولا يخلق ممر غاز أمعاء لمثانة.' },
    { en: 'Polyp is mucosal growth without fistulous connection into urinary bladder.', ar: 'سليلة نمو مخاطي دون اتصال ناسوري لمثانة بولية.' } ] },
  'q-L09-010-09': { vignette: { en: 'Medicine review seeks drugs linked to diverticulitis complications and constipation.', ar: 'مراجعة أدوية تبحث أدوية مرتبطة بمضاعفات التهاب رتوج وإمساك.' }, optionRationales: [
    { en: 'Paracetamol is preferred analgesia, gentler on bowel and mucosa than alternatives.', ar: 'باراسيتامول تسكين مفضل، ألطف على أمعاء ومخاطية من بدائل.' },
    { en: 'Fluids soften stool and support recovery, never medicines to avoid here.', ar: 'سوائل تلين برازاً وتدعم تعافياً، لا أدوية لتجنب هنا أبداً.' },
    { en: 'Correct — NSAIDs and opioids are linked to complications and constipation in diverticulitis.', ar: 'صحيح — مضادات التهاب غير ستيرويدية وأفيونات مرتبطة بمضاعفات وإمساك في التهاب رتوج.' },
    { en: 'Fibre after recovery prevents constipation and lowers colonic pressure long term.', ar: 'ألياف بعد تعافٍ تمنع إمساكاً وتخفض ضغطاً قولونياً طويل أمد.' } ] },
  'q-L09-010-10': { vignette: { en: 'Fever, tachycardia and hypotension erupt during diverticulitis ward observation rounds.', ar: 'حمى وتسارع قلب وانخفاض ضغط يندلعون أثناء جولات ملاحظة جناح التهاب رتوج.' }, optionRationales: [
    { en: 'Oral fluids cannot resuscitate septic shock or control perforated bowel source.', ar: 'سوائل فموية لا تنعش صدمة إنتانية أو تضبط مصدر أمعاء منثقبة.' },
    { en: 'Encouraging fibre during septic diverticulitis delays escalation and burdens inflamed colon.', ar: 'تشجيع ألياف أثناء التهاب رتوج إنتاني يؤخر تصعيداً ويثقل قولوناً ملتهباً.' },
    { en: 'Observation alone watches sepsis progress toward organ failure without protocol treatment.', ar: 'ملاحظة وحدها تراقب إنتاناً يتقدم نحو فشل عضو دون علاج بروتوكول.' },
    { en: 'Correct — start sepsis escalation immediately for fever, tachycardia and hypotension in diverticulitis.', ar: 'صحيح — ابدأ تصعيد إنتان فوراً لحمى وتسارع قلب وانخفاض ضغط في التهاب رتوج.' } ] },
  'q-L09-010-11': { vignette: { en: 'A patient fears nuts and seeds will lodge in diverticula.', ar: 'مريض يخشى مكسرات وبذوراً ستعلق في رتوج.' }, optionRationales: [
    { en: 'Correct — current evidence shows no need to avoid nuts, seeds or popcorn.', ar: 'صحيح — دليل حالي يظهر لا حاجة لتجنب مكسرات أو بذور أو فشار.' },
    { en: 'Avoiding forever perpetuates outdated advice restricting nutritious high-fibre foods unnecessarily.', ar: 'تجنب للأبد يديم نصيحة قديمة تقيد أطعمة ألياف عالية مغذية دون ضرورة.' },
    { en: 'Only eating seeds unbalances diet and misses broader fibre and hydration needs.', ar: 'أكل بذور فقط يخل توازن حمية ويفوت احتياجات ألياف وترطيب أوسع.' },
    { en: 'Avoiding all fibre hardens stool and raises colonic pressure against diverticula.', ar: 'تجنب كل ألياف يصلب برازاً ويرفع ضغطاً قولونياً ضد رتوج.' } ] },
  'q-L09-010-12': { vignette: { en: 'Recovery from diverticulitis prompts planning to exclude underlying colon cancer.', ar: 'تعافٍ من التهاب رتوج يثير تخطيطاً لاستبعاد سرطان قولون كامن.' }, optionRationales: [
    { en: 'No follow-up risks missing cancer mimicking or coexisting with diverticulitis episode.', ar: 'لا متابعة يخاطر بتفويت سرطان يحاكي أو يتعايش نوبة التهاب رتوج.' },
    { en: 'Correct — colonoscopy after recovery excludes cancer in older adults following diverticulitis.', ar: 'صحيح — منظار قولون بعد تعافٍ يستبعد سرطاناً في بالغين مسنين تابعين التهاب رتوج.' },
    { en: 'Surgery always overtreats uncomplicated recovered diverticulitis without perforation or stricture indications.', ar: 'جراحة دائماً تفرط علاج التهاب رتوج متعافٍ غير معقد دون دواعي انثقاب أو تضيق.' },
    { en: 'Fasting after recovery provides no cancer exclusion or colon visualisation benefit.', ar: 'صيام بعد تعافٍ لا يقدم استبعاد سرطان أو فائدة تصوير قولون.' } ] },
  // quiz-NV-L09-011 — Peritonitis: Recognition and Emergency Nursing Care
  'q-L09-011-01': { vignette: { en: 'The abdomen feels board-like and guards against every examining touch.', ar: 'بطن يشعر كلوح ويحرس ضد كل لمسة فحص.' }, optionRationales: [
    { en: 'Gas produces distension and tympany, not rigid board-like peritoneal guarding.', ar: 'غاز ينتج انتفاخاً وطبلية، لا حراسة صفاقية صلبة كلوح.' },
    { en: 'Hunger never causes involuntary abdominal rigidity protecting inflamed peritoneum beneath.', ar: 'جوع لا يسبب أبداً صلابة بطنية لا إرادية تحمي صفاقاً ملتهباً تحت.' },
    { en: 'Constipation discomfort lacks board-like rigidity from peritoneal inflammation and guarding.', ar: 'انزعاج إمساك يفتقر صلابة كلوح من التهاب صفاق وحراسة.' },
    { en: 'Correct — rigid board-like abdomen suggests peritonitis with muscle guarding protecting inflamed peritoneum.', ar: 'صحيح — بطن صلب كلوح يقترح التهاب صفاق بحراسة عضلية تحمي صفاقاً ملتهباً.' } ] },
  'q-L09-011-02': { vignette: { en: 'Movement worsens pain so the patient freezes in bed completely.', ar: 'حركة تفاقم ألماً فيتجمد مريض في سرير كلياً.' }, optionRationales: [
    { en: 'Correct — peritonitis patients lie still because movement worsens peritoneal irritation pain.', ar: 'صحيح — مرضى التهاب صفاق يستلقون ساكنين لأن حركة تفاقم ألم تهيج صفاقي.' },
    { en: 'Walking around jars inflamed peritoneum and intensifies pain with every step.', ar: 'مشي حول يهز صفاقاً ملتهباً ويكثف ألماً بكل خطوة.' },
    { en: 'Curling and rolling suggests colic restlessness, opposite of peritonitic stillness.', ar: 'تكور وتدحرج يقترحان تململ مغص، عكس سكون صفاقي.' },
    { en: 'Wanting to run is incompatible with severe peritoneal pain and guarding.', ar: 'رغبة جري غير متوافقة مع ألم صفاقي شديد وحراسة.' } ] },
  'q-L09-011-03': { vignette: { en: 'Shock accompanies peritonitis as blood pressure falls on the monitor.', ar: 'صدمة ترافق التهاب صفاق مع هبوط ضغط دم على شاشة.' }, optionRationales: [
    { en: 'Feeding pours contents into perforated gut and delays resuscitation priorities dangerously.', ar: 'إطعام يصب محتويات في أمعاء منثقبة ويؤخر أولويات إنعاش بخطورة.' },
    { en: 'Correct — ABC and intravenous access come first in peritonitis with shock.', ar: 'صحيح — ABC ووصول وريدي يأتيان أولاً في التهاب صفاق بصدمة.' },
    { en: 'Walking risks collapse and worsens peritoneal pain without treating shock.', ar: 'مشي يخاطر بانهيار ويفاقم ألماً صفاقياً دون علاج صدمة.' },
    { en: 'Discharge during peritonitic shock would abandon a surgical emergency untreated.', ar: 'خروج أثناء صدمة صفاقية سيتخلى عن طارئ جراحي غير معالج.' } ] },
  'q-L09-011-04': { vignette: { en: 'Suspected peritonitis awaits surgical review and possible emergency theatre tonight.', ar: 'التهاب صفاق مشتبه ينتظر مراجعة جراحية ومسرحاً طارئاً محتملاً الليلة.' }, optionRationales: [
    { en: 'Normal diet leaks through perforation and complicates emergency anaesthesia aspiration risk.', ar: 'حمية طبيعية تسرب عبر انثقاب وتعقد خطر شفط تخدير طارئ.' },
    { en: 'Oral fluids still break fasting and may spill into peritoneal cavity.', ar: 'سوائل فموية ما زالت تكسر صياماً ويمكن تنسكب لتجويف صفاقي.' },
    { en: 'Correct — nil by mouth because emergency exploratory surgery is frequently required in peritonitis.', ar: 'صحيح — لا شيء بالفم لأن جراحة استكشافية طارئة مطلوبة غالباً في التهاب صفاق.' },
    { en: 'Snacks are oral intake endangering anaesthesia and perforated bowel management equally.', ar: 'وجبات خفيفة تناول فموي يعرض تخديراً وإدارة أمعاء منثقبة لخطر بالتساوي.' } ] },
  'q-L09-011-05': { vignette: { en: 'Peritoneal dialysis effluent turns cloudy in the drainage bag today.', ar: 'دفق غسيل صفاقي يتحول غائماً في كيس تصريف اليوم.' }, optionRationales: [
    { en: 'Normal effluent is clear; cloudiness signals white cells from infection.', ar: 'دفق طبيعي صافٍ؛ غيوم تشير لخلايا بيضاء من عدوى.' },
    { en: 'Dehydration concentrates urine, not dialysis effluent into cloudy infected fluid.', ar: 'جفاف يركز بولاً، لا دفق غسيل لسائل مصاب غائم.' },
    { en: 'Bleeding would pink or redden effluent rather than cloud it white.', ar: 'نزيف سيورد أو يحمر دفقاً لا يغيمه أبيض.' },
    { en: 'Correct — cloudy dialysate effluent indicates peritonitis infection in peritoneal dialysis patients.', ar: 'صحيح — دفق غسيل غائم يشير لعدوى التهاب صفاق في مرضى غسيل صفاقي.' } ] },
  'q-L09-011-06': { vignette: { en: 'Ascitic fluid neutrophil count returns for suspected spontaneous bacterial peritonitis.', ar: 'عد عدلات سائل استسقائي يعود لالتهاب صفاق بكتيري عفوي مشتبه.' }, optionRationales: [
    { en: 'Correct — ascitic neutrophils above the diagnostic threshold confirm spontaneous bacterial peritonitis infection.', ar: 'صحيح — عدلات استسقائية فوق عتبة تشخيصية تؤكد عدوى التهاب صفاق بكتيري عفوي.' },
    { en: 'Very low neutrophil counts fall far below threshold confirming ascitic infection.', ar: 'أعداد عدلات منخفضة جداً تهبط بعيداً تحت عتبة تؤكد عدوى استسقائية.' },
    { en: 'This count remains below diagnostic cutoff and would not confirm SBP.', ar: 'عدد هذا يبقى تحت حد تشخيصي ولن يؤكد التهاب صفاق بكتيري عفوي.' },
    { en: 'An astronomically high threshold would miss treatable SBP until far too late.', ar: 'عتبة عالية فلكياً ستفوت التهاب صفاق بكتيري عفوي قابل علاج حتى متأخر جداً.' } ] },
  'q-L09-011-07': { vignette: { en: 'Sepsis recognition starts the clock for intravenous antibiotic administration urgency.', ar: 'تعرف إنتان يبدأ ساعة لإلحاح إعطاء مضاد حيوي وريدي.' }, optionRationales: [
    { en: 'Waiting a full day lets sepsis progress to organ failure and death.', ar: 'انتظار يوم كامل يترك إنتاناً يتقدم لفشل عضو وموت.' },
    { en: 'Correct — broad-spectrum intravenous antibiotics within one hour of sepsis recognition reduce mortality.', ar: 'صحيح — مضادات حيوية وريدية واسعة طيف خلال ساعة من تعرف إنتان تقلل وفيات.' },
    { en: 'A week delay abandons every principle of early sepsis source treatment.', ar: 'تأخير أسبوع يتخلى عن كل مبدأ علاج مصدر إنتان مبكر.' },
    { en: 'Two days is far beyond the golden window for sepsis antibiotics.', ar: 'يومان بعيدان فوق نافذة ذهبية لمضادات حيوية إنتان.' } ] },
  'q-L09-011-08': { vignette: { en: 'Urine output dwindles while blood pressure trends downward hour by hour.', ar: 'إخراج بول يتضاءل بينما ضغط دم يتجه هابطاً ساعة بساعة.' }, optionRationales: [
    { en: 'Good appetite reassures recovery, opposite of worsening shock physiology signs.', ar: 'شهية جيدة تطمئن تعافياً، عكس علامات فيزيولوجيا صدمة متفاقمة.' },
    { en: 'Warm skin may occur early sepsis but alone does not signal worsening shock.', ar: 'جلد دافئ قد يحدث إنتاناً مبكراً لكن وحده لا يشير لصدمة متفاقمة.' },
    { en: 'Correct — falling urine output and blood pressure show organ perfusion failing in worsening shock.', ar: 'صحيح — إخراج بول وضغط دم هابطان يظهران تروية عضو تفشل في صدمة متفاقمة.' },
    { en: 'Normal heart rate argues against compensatory shock response currently developing.', ar: 'معدل قلب طبيعي يجادل ضد استجابة صدمة تعويضية تتطور حالياً.' } ] },
  'q-L09-011-09': { vignette: { en: 'Prolonged bed rest follows peritonitis surgery on the recovery ward.', ar: 'راحة سرير مطولة تتبع جراحة التهاب صفاق على جناح تعافٍ.' }, optionRationales: [
    { en: 'Hunger is expected fasting discomfort, not a bed-rest complication pattern.', ar: 'جوع انزعاج صيام متوقع، لا نمط مضاعفة راحة سرير.' },
    { en: 'Rash lacks the venous stasis and shallow breathing mechanisms of immobility.', ar: 'طفح يفتقر آليات ركود وريدي وتنفس سطحي لعدم حركة.' },
    { en: 'Eye strain comes from screens and reading, unrelated to postoperative immobility.', ar: 'إجهاد عين يأتي من شاشات وقراءة، لا علاقة له بعدم حركة بعد عملية.' },
    { en: 'Correct — bed rest promotes atelectasis from shallow breathing and thrombosis from venous stasis.', ar: 'صحيح — راحة سرير تعزز انخماصاً من تنفس سطحي وتخثراً من ركود وريدي.' } ] },
  'q-L09-011-10': { vignette: { en: 'Perforated ulcer with tachycardia and hypotension signals septic shock now.', ar: 'قرحة منثقبة بتسارع قلب وانخفاض ضغط تشير لصدمة إنتانية الآن.' }, optionRationales: [
    { en: 'Correct — start resuscitation and escalate for emergency surgery in perforated ulcer shock.', ar: 'صحيح — ابدأ إنعاشاً وصعد لجراحة طارئة في صدمة قرحة منثقبة.' },
    { en: 'Oral analgesia cannot absorb reliably and delays resuscitation and source control.', ar: 'تسكين فموي لا يُمتص بموثوقية ويؤخر إنعاشاً وضبط مصدر.' },
    { en: 'Observation watches septic shock deepen without surgery closing perforation source.', ar: 'ملاحظة تراقب صدمة إنتانية تعمق دون جراحة تغلق مصدر انثقاب.' },
    { en: 'Encouraging fluids orally leaks through perforation and risks aspiration during shock.', ar: 'تشجيع سوائل فموياً يسرب عبر انثقاب ويخاطر بشفط أثناء صدمة.' } ] },
  'q-L09-011-11': { vignette: { en: 'Fever and abdominal pain develop in cirrhosis with tense ascites.', ar: 'حمى وألم بطني يتطوران في تليف باستسقاء متوتر.' }, optionRationales: [
    { en: 'Discharge misses spontaneous bacterial peritonitis that kills without prompt antibiotic treatment.', ar: 'خروج يفوت التهاب صفاق بكتيري عفوي يقتل دون علاج مضاد حيوي فوري.' },
    { en: 'Correct — diagnostic paracentesis tests ascitic fluid to confirm spontaneous bacterial peritonitis urgently.', ar: 'صحيح — بزل تشخيصي يختبر سائلاً استسقائياً لتأكيد التهاب صفاق بكتيري عفوي عاجلاً.' },
    { en: 'No tests leaves fever in ascites unexplained while infection progresses silently.', ar: 'لا فحوص يترك حمى في استسقاء غير مفسرة بينما عدوى تتقدم بصمت.' },
    { en: 'High fibre diet does not diagnose or treat infected ascitic fluid.', ar: 'حمية ألياف عالية لا تشخص أو تعالج سائلاً استسقائياً مصاباً.' } ] },
  'q-L09-011-12': { vignette: { en: 'Wound discharge, fever and rising pain follow peritonitis surgery recovery.', ar: 'إفراز جرح وحمى وألم صاعد يتبعون تعافي جراحة التهاب صفاق.' }, optionRationales: [
    { en: 'Mild soreness is expected wound pain settling day by day postoperatively.', ar: 'وجع خفيف ألم جرح متوقع يهدأ يوماً بيوم بعد عملية.' },
    { en: 'Walking early prevents clots and chest infection, encouraged during recovery.', ar: 'مشي مبكر يمنع جلطات وعدوى صدر، مشجع أثناء تعافٍ.' },
    { en: 'Correct — wound discharge, fever and rising pain suggest deep infection, abscess or dehiscence.', ar: 'صحيح — إفراز جرح وحمى وألم صاعد تقترح عدوى عميقة أو خراجاً أو انفتاحاً.' },
    { en: 'Returning appetite signals gut recovery, reassuring rather than urgent reporting trigger.', ar: 'شهية عائدة تشير لتعافي أمعاء، مطمئنة لا محفز إبلاغ عاجل.' } ] },
};
