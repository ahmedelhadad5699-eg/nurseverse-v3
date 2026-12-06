/**
 * NurseVerse V3 — supplies reference catalog (goal 3, Phase 4).
 *
 * Real catalog STRUCTURE, honest commerce state: generic nursing
 * product types organised by category, with example reference prices
 * for planning. Nothing here is for sale: no brands, no ratings, no
 * reviews, no discounts, no stock counts, no checkout and no payment.
 * Selling starts only when Ahmed approves it AND real inventory,
 * fulfilment, partnerships and payment exist (guardrails §12).
 * Until then every entry is `availability: 'not-for-sale'` and every
 * price is `priceStatus: 'reference-not-for-sale'`, and the UI must
 * say so wherever a price is shown.
 *
 * Product ids p1–p8 are the original catalog ids and stay stable so
 * on-device carts/libraries/wishlists keep resolving; p9–p24 extend
 * the same eight categories to three product types each.
 */
import type { StoreProduct } from './types';

export interface StoreCategoryDef {
  id: string;
  name: string;
  nameAr: string;
  blurb: string;
  blurbAr: string;
}

export const STORE_CATEGORY_DEFS: StoreCategoryDef[] = [
  { id: 'medical-supplies', name: 'Medical Supplies', nameAr: 'مستلزمات طبية', blurb: 'Everyday clinical consumables and basic instruments.', blurbAr: 'مستهلكات سريرية يومية وأدوات أساسية.' },
  { id: 'scrubs', name: 'Scrubs', nameAr: 'سكراب', blurb: 'Workwear sets, tops and trousers for shifts.', blurbAr: 'أطقم وقطع ملابس عمل للورديات.' },
  { id: 'lab-coats', name: 'Lab Coats', nameAr: 'بالطو معمل', blurb: 'Lab and clinic coats in standard lengths.', blurbAr: 'بالطو للمعمل والعيادة بأطوال قياسية.' },
  { id: 'nursing-accessories', name: 'Nursing Accessories', nameAr: 'إكسسوارات تمريض', blurb: 'Badge holders, organisers and shift accessories.', blurbAr: 'حاملات شارات ومنظمات وإكسسوارات للوردية.' },
  { id: 'health-wellness', name: 'Health & Wellness', nameAr: 'الصحة والعافية', blurb: 'Support for long shifts: compression, posture, rest.', blurbAr: 'دعم للورديات الطويلة: ضغط ووضعية وراحة.' },
  { id: 'books-study-tools', name: 'Books & Study Tools', nameAr: 'كتب وأدوات مذاكرة', blurb: 'Reference books, question practice and study aids.', blurbAr: 'كتب مرجعية وتدريب على الأسئلة وأدوات مذاكرة.' },
  { id: 'personal-care', name: 'Personal Care', nameAr: 'عناية شخصية', blurb: 'Hand care and pocket essentials for clinical days.', blurbAr: 'عناية باليدين وأساسيات الجيب لأيام العمل السريري.' },
  { id: 'clinic-essentials', name: 'Clinic Essentials', nameAr: 'أساسيات العيادة', blurb: 'Wound-care basics and small clinic equipment.', blurbAr: 'أساسيات العناية بالجروح ومعدات عيادة صغيرة.' },
];

/** Category display names, in catalog order (compat export). */
export const STORE_CATEGORIES: string[] = STORE_CATEGORY_DEFS.map((c) => c.name);

const categoryName = (categoryId: string): string =>
  STORE_CATEGORY_DEFS.find((c) => c.id === categoryId)?.name ?? categoryId;

type ProductSeed = Omit<StoreProduct, 'category' | 'currency' | 'priceStatus' | 'availability'>;

const product = (seed: ProductSeed): StoreProduct => ({
  ...seed,
  category: categoryName(seed.categoryId),
  currency: 'USD',
  priceStatus: 'reference-not-for-sale',
  availability: 'not-for-sale',
});

export const STORE_PRODUCTS: StoreProduct[] = [
  // --- Scrubs ---
  product({ id: 'p1', name: 'Scrub Set (Top + Trousers)', nameAr: 'طقم سكراب (توب وبنطلون)', description: 'Two-piece workwear set for clinical shifts', descriptionAr: 'طقم ملابس عمل من قطعتين للورديات السريرية', categoryId: 'scrubs', unit: 'set', referencePrice: 34.99 }),
  product({ id: 'p9', name: 'Scrub Top', nameAr: 'توب سكراب', description: 'Single scrub top with patch pockets', descriptionAr: 'توب سكراب منفرد بجيوب خارجية', categoryId: 'scrubs', unit: 'each', referencePrice: 17.99 }),
  product({ id: 'p10', name: 'Scrub Trousers', nameAr: 'بنطلون سكراب', description: 'Drawstring scrub trousers with cargo pocket', descriptionAr: 'بنطلون سكراب برباط وجيب جانبي', categoryId: 'scrubs', unit: 'each', referencePrice: 18.99 }),
  // --- Lab Coats ---
  product({ id: 'p2', name: 'Classic Lab Coat', nameAr: 'بالطو معمل كلاسيك', description: 'Unisex lab coat, standard length', descriptionAr: 'بالطو معمل للجنسين بطول قياسي', categoryId: 'lab-coats', unit: 'each', referencePrice: 29.99 }),
  product({ id: 'p11', name: 'Consultation Coat (Short)', nameAr: 'بالطو كشف قصير', description: 'Short clinic coat for consultations', descriptionAr: 'بالطو عيادة قصير للكشف والاستشارات', categoryId: 'lab-coats', unit: 'each', referencePrice: 26.99 }),
  product({ id: 'p12', name: 'Disposable Lab Coat', nameAr: 'بالطو معمل للاستخدام الواحد', description: 'Single-use protective coat for lab work', descriptionAr: 'بالطو واقٍ للاستخدام الواحد لأعمال المعمل', categoryId: 'lab-coats', unit: 'pack of 10', referencePrice: 21.99 }),
  // --- Medical Supplies ---
  product({ id: 'p3', name: 'Stethoscope', nameAr: 'سماعة طبية', description: 'Dual-head stethoscope for auscultation', descriptionAr: 'سماعة طبية برأس مزدوج للفحص بالتسمع', categoryId: 'medical-supplies', unit: 'each', referencePrice: 49.99 }),
  product({ id: 'p4', name: 'Medical Supplies Kit', nameAr: 'طقم مستلزمات طبية', description: 'Gloves, mask, gauze and alcohol swabs', descriptionAr: 'قفازات وكمامة وشاش ومسحات كحولية', categoryId: 'medical-supplies', unit: 'kit', referencePrice: 19.99 }),
  product({ id: 'p13', name: 'Nitrile Examination Gloves', nameAr: 'قفازات فحص نايتريل', description: 'Powder-free examination gloves', descriptionAr: 'قفازات فحص خالية من البودرة', categoryId: 'medical-supplies', unit: 'box of 100', referencePrice: 12.99 }),
  // --- Nursing Accessories ---
  product({ id: 'p5', name: 'Nurse Badge Reel', nameAr: 'حامل شارة قابل للسحب', description: 'Retractable reel for ID badge', descriptionAr: 'حامل قابل للسحب لبطاقة الهوية', categoryId: 'nursing-accessories', unit: 'each', referencePrice: 7.99 }),
  product({ id: 'p14', name: 'Pocket Organiser Pouch', nameAr: 'جراب منظم للجيب', description: 'Pouch for pens, scissors and small tools', descriptionAr: 'جراب للأقلام والمقص والأدوات الصغيرة', categoryId: 'nursing-accessories', unit: 'each', referencePrice: 9.99 }),
  product({ id: 'p15', name: 'Fob Watch', nameAr: 'ساعة تعليق للتمريض', description: 'Pin-on watch for pulse and respiration timing', descriptionAr: 'ساعة تُعلَّق على الملابس لقياس النبض والتنفس', categoryId: 'nursing-accessories', unit: 'each', referencePrice: 11.99 }),
  // --- Books & Study Tools ---
  product({ id: 'p6', name: 'NCLEX Practice Question Book', nameAr: 'كتاب أسئلة تدريبية NCLEX', description: 'Practice questions with rationales for exam preparation', descriptionAr: 'أسئلة تدريبية مع تعليلات للتحضير للامتحان', categoryId: 'books-study-tools', unit: 'book', referencePrice: 24.99 }),
  product({ id: 'p16', name: 'Clinical Pocket Reference Cards', nameAr: 'بطاقات مرجعية سريرية للجيب', description: 'Pocket cards for common values and assessments', descriptionAr: 'بطاقات جيب للقيم الشائعة والتقييمات', categoryId: 'books-study-tools', unit: 'card set', referencePrice: 14.99 }),
  product({ id: 'p17', name: 'Nursing Care Plans Workbook', nameAr: 'كراسة خطط رعاية تمريضية', description: 'Worked care-plan examples and blank templates', descriptionAr: 'أمثلة محلولة لخطط الرعاية وقوالب فارغة', categoryId: 'books-study-tools', unit: 'workbook', referencePrice: 22.99 }),
  // --- Personal Care ---
  product({ id: 'p7', name: 'Hand Care & Sanitizer Kit', nameAr: 'طقم عناية باليدين ومعقم', description: 'Hand sanitizer and moisturising cream, pocket size', descriptionAr: 'معقم يدين وكريم مرطب بحجم الجيب', categoryId: 'personal-care', unit: 'kit', referencePrice: 9.99 }),
  product({ id: 'p18', name: 'Alcohol Hand Sanitizer', nameAr: 'معقم يدين كحولي', description: 'Pocket bottle of alcohol-based hand rub', descriptionAr: 'عبوة جيب من مطهر اليدين الكحولي', categoryId: 'personal-care', unit: '100 ml bottle', referencePrice: 4.99 }),
  product({ id: 'p19', name: 'Barrier Hand Cream', nameAr: 'كريم حماية لليدين', description: 'Fragrance-free cream for frequent hand hygiene', descriptionAr: 'كريم بدون عطر مع كثرة تعقيم اليدين', categoryId: 'personal-care', unit: '75 ml tube', referencePrice: 6.99 }),
  // --- Clinic Essentials ---
  product({ id: 'p8', name: 'Clinic Essentials Bundle', nameAr: 'حزمة أساسيات العيادة', description: 'Bandages, tape, scissors and penlight', descriptionAr: 'ضمادات ولاصق ومقص ومصباح جيب', categoryId: 'clinic-essentials', unit: 'bundle', referencePrice: 16.99 }),
  product({ id: 'p20', name: 'Sterile Gauze Dressings', nameAr: 'ضمادات شاش معقمة', description: 'Individually wrapped sterile gauze pads', descriptionAr: 'قطع شاش معقمة مغلفة كلٌّ على حدة', categoryId: 'clinic-essentials', unit: 'box of 25', referencePrice: 8.99 }),
  product({ id: 'p21', name: 'Digital Thermometer', nameAr: 'ترمومتر رقمي', description: 'Oral/axillary digital thermometer', descriptionAr: 'ترمومتر رقمي للفم أو تحت الإبط', categoryId: 'clinic-essentials', unit: 'each', referencePrice: 9.99 }),
  // --- Health & Wellness ---
  product({ id: 'p22', name: 'Compression Socks', nameAr: 'جوارب ضاغطة', description: 'Graduated compression socks for long shifts', descriptionAr: 'جوارب ضغط متدرج للورديات الطويلة', categoryId: 'health-wellness', unit: 'pair', referencePrice: 13.99 }),
  product({ id: 'p23', name: 'Supportive Shift Shoes', nameAr: 'حذاء وردية داعم', description: 'Closed-toe cushioned shoes for clinical areas', descriptionAr: 'حذاء مغلق مبطن للمناطق السريرية', categoryId: 'health-wellness', unit: 'pair', referencePrice: 54.99 }),
  product({ id: 'p24', name: 'Insulated Water Bottle', nameAr: 'زجاجة ماء معزولة', description: 'Reusable bottle for hydration breaks', descriptionAr: 'زجاجة قابلة لإعادة الاستخدام لاستراحات الترطيب', categoryId: 'health-wellness', unit: '750 ml bottle', referencePrice: 15.99 }),
];
