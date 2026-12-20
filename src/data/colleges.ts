/**
 * Country → nursing college directory for account creation (owner requests,
 * 2026-12-07 and expanded 2026-12-11: the student picks their country first, then that country's
 * colleges appear to choose from).
 *
 * REAL INSTITUTIONS ONLY (AGENTS.md rule 3): every entry is an existing
 * nursing faculty / college / school. Egypt is listed thoroughly (public
 * faculties first, then well-known private ones). The other countries are
 * representative lists of real nursing schools — deliberately NOT padded:
 * the UAE government lists six BSN providers, and Qatar and Kuwait each
 * have only two post-secondary nursing institutions, so those lists stay
 * short rather than inventing entries. Anyone whose college is missing
 * uses the picker's "Other / not listed" free-text fallback.
 *
 * English name first, Arabic underneath where we are confident of it
 * (AGENTS.md rule 4). Canada / Philippines / India entries are English-only
 * rather than risk a wrong Arabic rendering of a proper name.
 */

export interface College {
  nameEn: string;
  nameAr?: string;
}

export interface CountryColleges {
  /** ISO 3166-1 alpha-2 code. */
  code: string;
  nameEn: string;
  nameAr: string;
  colleges: College[];
}

const c = (nameEn: string, nameAr?: string): College => ({ nameEn, nameAr });

export const COLLEGE_COUNTRIES: CountryColleges[] = [
  {
    code: 'EG',
    nameEn: 'Egypt',
    nameAr: 'مصر',
    colleges: [
      c('Faculty of Nursing, Cairo University', 'كلية التمريض – جامعة القاهرة'),
      c('Faculty of Nursing, Ain Shams University', 'كلية التمريض – جامعة عين شمس'),
      c('Faculty of Nursing, Alexandria University', 'كلية التمريض – جامعة الإسكندرية'),
      c('Faculty of Nursing, Mansoura University', 'كلية التمريض – جامعة المنصورة'),
      c('Faculty of Nursing, Tanta University', 'كلية التمريض – جامعة طنطا'),
      c('Faculty of Nursing, Zagazig University', 'كلية التمريض – جامعة الزقازيق'),
      c('Faculty of Nursing, Assiut University', 'كلية التمريض – جامعة أسيوط'),
      c('Faculty of Nursing, Minia University', 'كلية التمريض – جامعة المنيا'),
      c('Faculty of Nursing, Sohag University', 'كلية التمريض – جامعة سوهاج'),
      c('Faculty of Nursing, South Valley University (Qena)', 'كلية التمريض – جامعة جنوب الوادي بقنا'),
      c('Faculty of Nursing, Aswan University', 'كلية التمريض – جامعة أسوان'),
      c('Faculty of Nursing, Fayoum University', 'كلية التمريض – جامعة الفيوم'),
      c('Faculty of Nursing, Beni Suef University', 'كلية التمريض – جامعة بني سويف'),
      c('Faculty of Nursing, Menoufia University', 'كلية التمريض – جامعة المنوفية'),
      c('Faculty of Nursing, Kafr El Sheikh University', 'كلية التمريض – جامعة كفر الشيخ'),
      c('Faculty of Nursing, Damanhour University', 'كلية التمريض – جامعة دمنهور'),
      c('Faculty of Nursing, Port Said University', 'كلية التمريض – جامعة بورسعيد'),
      c('Faculty of Nursing, Suez Canal University', 'كلية التمريض – جامعة قناة السويس'),
      c('Faculty of Nursing, Suez University', 'كلية التمريض – جامعة السويس'),
      c('Faculty of Nursing, Helwan University', 'كلية التمريض – جامعة حلوان'),
      c('Faculty of Nursing, Benha University', 'كلية التمريض – جامعة بنها'),
      c('Faculty of Nursing, Damietta University', 'كلية التمريض – جامعة دمياط'),
      c('Faculty of Nursing, Arish University', 'كلية التمريض – جامعة العريش'),
      c('Faculty of Nursing, Matrouh University', 'كلية التمريض – جامعة مطروح'),
      c('Faculty of Nursing, Luxor University', 'كلية التمريض – جامعة الأقصر'),
      c('Faculty of Nursing, New Valley University', 'كلية التمريض – جامعة الوادي الجديد'),
      c('Faculty of Nursing, University of Sadat City', 'كلية التمريض – جامعة مدينة السادات'),
      c('Faculty of Nursing, Al-Azhar University', 'كلية التمريض – جامعة الأزهر'),
      c('Faculty of Nursing, The British University in Egypt', 'كلية التمريض – الجامعة البريطانية في مصر'),
      c('College of Nursing, Misr University for Science and Technology', 'كلية التمريض – جامعة مصر للعلوم والتكنولوجيا'),
      c('Faculty of Nursing, October 6 University', 'كلية التمريض – جامعة 6 أكتوبر'),
      c('Faculty of Nursing, Badr University in Cairo', 'كلية التمريض – جامعة بدر بالقاهرة'),
      c('Faculty of Nursing, Pharos University in Alexandria', 'كلية التمريض – جامعة فاروس بالإسكندرية'),
      c('Faculty of Nursing, Delta University for Science and Technology', 'كلية التمريض – جامعة الدلتا للعلوم والتكنولوجيا'),
      c('Faculty of Nursing, Horus University', 'كلية التمريض – جامعة حورس'),
      c('Faculty of Nursing, Galala University', 'كلية التمريض – جامعة الجلالة'),
      c('Faculty of Nursing, King Salman International University', 'كلية التمريض – جامعة الملك سلمان الدولية'),
      c('Faculty of Nursing, Sinai University', 'كلية التمريض – جامعة سيناء'),
      c('Faculty of Nursing, Nahda University', 'كلية التمريض – جامعة النهضة'),
      c('Faculty of Nursing, Deraya University', 'كلية التمريض – جامعة دراية'),
      c('Faculty of Nursing, Badr University in Assiut', 'كلية التمريض – جامعة بدر بأسيوط'),
      c('Faculty of Nursing, Sphinx University', 'كلية التمريض – جامعة سفنكس'),
      c('Faculty of Nursing, Al-Riyada University for Science and Technology', 'كلية التمريض – جامعة الريادة للعلوم والتكنولوجيا'),
      c('Faculty of Nursing, Modern University for Technology and Information', 'كلية التمريض – الجامعة الحديثة للتكنولوجيا والمعلومات'),
      c('Faculty of Nursing, Al-Salam University', 'كلية التمريض – جامعة السلام'),
      c('College of Nursing, Arab Academy for Science, Technology and Maritime Transport', 'كلية التمريض – الأكاديمية العربية للعلوم والتكنولوجيا والنقل البحري'),
      c('Faculty of Nursing, Benha National University', 'كلية التمريض – جامعة بنها الأهلية'),
      c('Faculty of Nursing, Menoufia National University', 'كلية التمريض – جامعة المنوفية الأهلية'),
      c('Faculty of Nursing, Beni Suef National University', 'كلية التمريض – جامعة بني سويف الأهلية'),
      c('Faculty of Nursing, Assiut National University', 'كلية التمريض – جامعة أسيوط الأهلية'),
      c('Faculty of Nursing, Tanta National University', 'كلية التمريض – جامعة طنطا الأهلية'),
      c('Faculty of Nursing, Alexandria National University', 'كلية التمريض – جامعة الإسكندرية الأهلية'),
      c('Faculty of Nursing, Helwan National University', 'كلية التمريض – جامعة حلوان الأهلية'),
      c('Faculty of Nursing, Mansoura National University', 'كلية التمريض – جامعة المنصورة الأهلية'),
      c('Faculty of Nursing, South Valley National University', 'كلية التمريض – جامعة جنوب الوادي الأهلية'),
      c('Faculty of Nursing, Cairo National University', 'كلية التمريض – جامعة القاهرة الأهلية'),
    ],
  },
  {
    code: 'SA',
    nameEn: 'Saudi Arabia',
    nameAr: 'المملكة العربية السعودية',
    colleges: [
      c('College of Nursing, King Saud University', 'كلية التمريض – جامعة الملك سعود'),
      c('Faculty of Nursing, King Abdulaziz University', 'كلية التمريض – جامعة الملك عبدالعزيز'),
      c('College of Nursing, King Saud bin Abdulaziz University for Health Sciences', 'كلية التمريض – جامعة الملك سعود بن عبدالعزيز للعلوم الصحية'),
      c('College of Nursing, Imam Abdulrahman Bin Faisal University', 'كلية التمريض – جامعة الإمام عبدالرحمن بن فيصل'),
      c('College of Nursing, Princess Nourah bint Abdulrahman University', 'كلية التمريض – جامعة الأميرة نورة بنت عبدالرحمن'),
      c('College of Nursing, Umm Al-Qura University', 'كلية التمريض – جامعة أم القرى'),
      c('College of Nursing, King Khalid University', 'كلية التمريض – جامعة الملك خالد'),
      c('College of Nursing, Taibah University', 'كلية التمريض – جامعة طيبة'),
      c('College of Nursing, Qassim University', 'كلية التمريض – جامعة القصيم'),
      c('College of Nursing, University of Hail', 'كلية التمريض – جامعة حائل'),
      c('College of Nursing, Jazan University', 'كلية التمريض – جامعة جازان'),
      c('College of Nursing, Najran University', 'كلية التمريض – جامعة نجران'),
      c('College of Nursing, University of Tabuk', 'كلية التمريض – جامعة تبوك'),
      c('College of Nursing, Jouf University', 'كلية التمريض – جامعة الجوف'),
      c('College of Applied Medical Sciences (Nursing), King Faisal University', 'كلية العلوم الطبية التطبيقية – التمريض – جامعة الملك فيصل'),
      c('College of Nursing, Northern Border University', 'كلية التمريض – جامعة الحدود الشمالية'),
      c('College of Applied Medical Sciences (Nursing), Al-Baha University', 'كلية العلوم الطبية التطبيقية – التمريض – جامعة الباحة'),
      c('College of Applied Medical Sciences (Nursing), Shaqra University', 'كلية العلوم الطبية التطبيقية – التمريض – جامعة شقراء'),
      c('College of Applied Medical Sciences (Nursing), Majmaah University', 'كلية العلوم الطبية التطبيقية – التمريض – جامعة المجمعة'),
      c('College of Applied Medical Sciences (Nursing), Prince Sattam bin Abdulaziz University', 'كلية العلوم الطبية التطبيقية – التمريض – جامعة الأمير سطام بن عبدالعزيز'),
    ],
  },
  {
    code: 'AE',
    nameEn: 'United Arab Emirates',
    nameAr: 'الإمارات العربية المتحدة',
    colleges: [
      c('College of Health Sciences (Nursing), University of Sharjah', 'كلية العلوم الصحية – قسم التمريض – جامعة الشارقة'),
      c('Fatima College of Health Sciences', 'كلية فاطمة للعلوم الصحية'),
      c('College of Nursing, Gulf Medical University', 'كلية التمريض – جامعة الخليج الطبية'),
      c('RAK College of Nursing, Ras Al Khaimah Medical and Health Sciences University', 'كلية رأس الخيمة للتمريض – جامعة رأس الخيمة للطب والعلوم الصحية'),
      c('Higher Colleges of Technology (Nursing)', 'كليات التقنية العليا – التمريض'),
      c('University of Wollongong in Dubai (Nursing)', 'جامعة ولونغونغ في دبي – التمريض'),
      c('College of Nursing, University of Fujairah', 'كلية التمريض – جامعة الفجيرة'),
      c('College of Pharmacy and Health Sciences (Nursing), Al Ain University', 'كلية الصيدلة والعلوم الصحية – التمريض – جامعة العين'),
      c('Liwa College (Nursing)', 'كلية ليوا – التمريض'),
    ],
  },
  {
    code: 'QA',
    nameEn: 'Qatar',
    nameAr: 'قطر',
    colleges: [
      c('College of Health Sciences (Nursing), University of Doha for Science and Technology', 'كلية العلوم الصحية – التمريض – جامعة الدوحة للعلوم والتكنولوجيا'),
      c('University of Calgary in Qatar (Nursing)', 'جامعة كالغاري في قطر – التمريض'),
    ],
  },
  {
    code: 'KW',
    nameEn: 'Kuwait',
    nameAr: 'الكويت',
    colleges: [
      c('College of Nursing, Public Authority for Applied Education and Training (PAAET)', 'كلية التمريض – الهيئة العامة للتعليم التطبيقي والتدريب'),
      c('Department of Nursing, College of Allied Health Sciences, Kuwait University', 'قسم التمريض – كلية العلوم الطبية المساعدة – جامعة الكويت'),
      c('College of Health Sciences (Nursing), American University of the Middle East', 'كلية العلوم الصحية – التمريض – الجامعة الأمريكية في الشرق الأوسط'),
    ],
  },
  {
    code: 'JO',
    nameEn: 'Jordan',
    nameAr: 'الأردن',
    colleges: [
      c('Faculty of Nursing, University of Jordan', 'كلية التمريض – الجامعة الأردنية'),
      c('Faculty of Nursing, Jordan University of Science and Technology', 'كلية التمريض – جامعة العلوم والتكنولوجيا الأردنية'),
      c('Faculty of Nursing, Hashemite University', 'كلية التمريض – الجامعة الهاشمية'),
      c('Faculty of Nursing, Mutah University', 'كلية التمريض – جامعة مؤتة'),
      c('Princess Salma Faculty of Nursing, Al al-Bayt University', 'كلية الأميرة سلمى للتمريض – جامعة آل البيت'),
      c('Faculty of Nursing, Al-Balqa Applied University', 'كلية التمريض – جامعة البلقاء التطبيقية'),
      c('Princess Muna College of Nursing', 'كلية الأميرة منى للتمريض'),
      c('Faculty of Nursing, Applied Science Private University', 'كلية التمريض – جامعة العلوم التطبيقية الخاصة'),
      c('Faculty of Nursing, Philadelphia University', 'كلية التمريض – جامعة فيلادلفيا'),
      c('Faculty of Nursing, Al-Zaytoonah University of Jordan', 'كلية التمريض – جامعة الزيتونة الأردنية'),
      c('Faculty of Nursing, Isra University', 'كلية التمريض – جامعة الإسراء'),
      c('Faculty of Nursing, Zarqa University', 'كلية التمريض – جامعة الزرقاء'),
      c('Faculty of Nursing, Jerash University', 'كلية التمريض – جامعة جرش'),
    ],
  },
  {
    code: 'CA',
    nameEn: 'Canada',
    nameAr: 'كندا',
    colleges: [
      c('Lawrence S. Bloomberg Faculty of Nursing, University of Toronto'),
      c('Ingram School of Nursing, McGill University'),
      c('School of Nursing, University of British Columbia'),
      c('Faculty of Nursing, University of Alberta'),
      c('School of Nursing, McMaster University'),
      c('School of Nursing, Queen’s University'),
      c('Arthur Labatt Family School of Nursing, Western University'),
      c('Faculty of Nursing, University of Calgary'),
      c('School of Nursing, Dalhousie University'),
      c('School of Nursing, University of Ottawa'),
      c('School of Nursing, York University'),
      c('Daphne Cockwell School of Nursing, Toronto Metropolitan University'),
      c('College of Nursing, University of Manitoba'),
      c('College of Nursing, University of Saskatchewan'),
      c('Faculty of Nursing, Université de Montréal'),
      c('Faculty of Nursing, Université Laval'),
      c('School of Nursing, Université de Sherbrooke'),
      c('Faculty of Nursing, Memorial University of Newfoundland'),
      c('Faculty of Nursing, University of New Brunswick'),
      c('School of Nursing, University of Victoria'),
      c('School of Nursing, Trent University'),
      c('Faculty of Health Sciences (Nursing), Ontario Tech University'),
      c('Department of Nursing, Brock University'),
      c('Faculty of Nursing, University of Windsor'),
      c('Faculty of Nursing, University of Regina'),
      c('Faculty of Health Sciences (Nursing), University of Lethbridge'),
      c('Faculty of Health Disciplines (Nursing), Athabasca University'),
    ],
  },
  {
    code: 'PH',
    nameEn: 'Philippines',
    nameAr: 'الفلبين',
    colleges: [
      c('College of Nursing, University of the Philippines Manila'),
      c('College of Nursing, University of Santo Tomas'),
      c('College of Nursing, De La Salle Medical and Health Sciences Institute'),
      c('Institute of Nursing, Far Eastern University'),
      c('School of Nursing, Centro Escolar University'),
      c('College of Nursing, Our Lady of Fatima University'),
      c('College of Nursing, Angeles University Foundation'),
      c('College of Nursing, West Visayas State University'),
      c('College of Nursing, Silliman University'),
      c('College of Nursing, Cebu Normal University'),
      c('School of Nursing, Saint Louis University'),
      c('College of Nursing, Xavier University – Ateneo de Cagayan'),
      c('College of Nursing, Arellano University'),
    ],
  },
  {
    code: 'IN',
    nameEn: 'India',
    nameAr: 'الهند',
    colleges: [
      c('College of Nursing, All India Institute of Medical Sciences (AIIMS), New Delhi'),
      c('College of Nursing, Christian Medical College, Vellore'),
      c('Rajkumari Amrit Kaur College of Nursing, New Delhi'),
      c('Manipal College of Nursing, Manipal Academy of Higher Education'),
      c('St. John’s College of Nursing, Bengaluru'),
      c('National Institute of Nursing Education, PGIMER, Chandigarh'),
      c('College of Nursing, NIMHANS, Bengaluru'),
      c('Faculty of Nursing, Jamia Hamdard, New Delhi'),
      c('College of Nursing, JIPMER, Puducherry'),
      c('Amrita College of Nursing, Kochi'),
      c('Faculty of Nursing, Sri Ramachandra Institute of Higher Education and Research, Chennai'),
      c('KLE Institute of Nursing Sciences, Belagavi'),
    ],
  },
  {
    code: 'OM', nameEn: 'Oman', nameAr: 'سلطنة عُمان',
    colleges: [
      c('College of Nursing, Sultan Qaboos University', 'كلية التمريض – جامعة السلطان قابوس'),
      c('College of Nursing, University of Nizwa', 'كلية التمريض – جامعة نزوى'),
      c('Oman College of Health Sciences (Nursing)', 'كلية عُمان للعلوم الصحية – التمريض'),
      c('College of Health Sciences (Nursing), University of Buraimi', 'كلية العلوم الصحية – التمريض – جامعة البريمي'),
      c('College of Medicine and Health Sciences (Nursing), Dhofar University', 'كلية الطب والعلوم الصحية – التمريض – جامعة ظفار'),
    ],
  },
  {
    code: 'BH', nameEn: 'Bahrain', nameAr: 'البحرين',
    colleges: [
      c('Department of Nursing, College of Health and Sports Sciences, University of Bahrain', 'قسم التمريض – كلية العلوم الصحية والرياضية – جامعة البحرين'),
      c('School of Nursing and Midwifery, RCSI Medical University of Bahrain', 'كلية التمريض والقبالة – جامعة البحرين الطبية RCSI'),
      c('College of Health Sciences (Nursing), AMA International University Bahrain', 'كلية العلوم الصحية – التمريض – جامعة AMA الدولية بالبحرين'),
    ],
  },
  {
    code: 'PS', nameEn: 'Palestine', nameAr: 'فلسطين',
    colleges: [
      c('Faculty of Medicine and Health Sciences (Nursing), An-Najah National University', 'كلية الطب والعلوم الصحية – التمريض – جامعة النجاح الوطنية'),
      c('Faculty of Nursing, Arab American University', 'كلية التمريض – الجامعة العربية الأمريكية'),
      c('Faculty of Health Professions (Nursing), Al-Quds University', 'كلية المهن الصحية – التمريض – جامعة القدس'),
      c('Faculty of Nursing, Islamic University of Gaza', 'كلية التمريض – الجامعة الإسلامية بغزة'),
      c('Faculty of Applied Medical Sciences (Nursing), Al-Azhar University Gaza', 'كلية العلوم الطبية التطبيقية – التمريض – جامعة الأزهر بغزة'),
      c('Faculty of Nursing and Health Sciences, Bethlehem University', 'كلية التمريض والعلوم الصحية – جامعة بيت لحم'),
      c('College of Applied Professions (Nursing), Palestine Polytechnic University', 'كلية المهن التطبيقية – التمريض – جامعة بوليتكنك فلسطين'),
      c('Faculty of Pharmacy, Nursing and Health Professions, Birzeit University', 'كلية الصيدلة والتمريض والمهن الصحية – جامعة بيرزيت'),
    ],
  },
  {
    code: 'LB', nameEn: 'Lebanon', nameAr: 'لبنان',
    colleges: [
      c('Rafic Hariri School of Nursing, American University of Beirut', 'كلية رفيق الحريري للتمريض – الجامعة الأمريكية في بيروت'),
      c('Faculty of Public Health (Nursing), Lebanese University', 'كلية الصحة العامة – التمريض – الجامعة اللبنانية'),
      c('Alice Ramez Chagoury School of Nursing, Lebanese American University', 'كلية أليس رامز شاغوري للتمريض – الجامعة اللبنانية الأمريكية'),
      c('Faculty of Nursing Science, Saint Joseph University of Beirut', 'كلية علوم التمريض – جامعة القديس يوسف في بيروت'),
      c('Faculty of Health Sciences (Nursing), Beirut Arab University', 'كلية العلوم الصحية – التمريض – جامعة بيروت العربية'),
      c('Faculty of Health Sciences (Nursing), University of Balamand', 'كلية العلوم الصحية – التمريض – جامعة البلمند'),
    ],
  },
  {
    code: 'IQ', nameEn: 'Iraq', nameAr: 'العراق',
    colleges: [
      c('College of Nursing, University of Baghdad', 'كلية التمريض – جامعة بغداد'),
      c('College of Nursing, University of Babylon', 'كلية التمريض – جامعة بابل'),
      c('College of Nursing, University of Mosul', 'كلية التمريض – جامعة الموصل'),
      c('College of Nursing, University of Basrah', 'كلية التمريض – جامعة البصرة'),
      c('College of Nursing, University of Kufa', 'كلية التمريض – جامعة الكوفة'),
      c('College of Nursing, Hawler Medical University', 'كلية التمريض – جامعة هولير الطبية'),
      c('College of Nursing, University of Sulaimani', 'كلية التمريض – جامعة السليمانية'),
      c('College of Nursing, University of Duhok', 'كلية التمريض – جامعة دهوك'),
    ],
  },
  {
    code: 'SY', nameEn: 'Syria', nameAr: 'سوريا',
    colleges: [
      c('Faculty of Nursing, Damascus University', 'كلية التمريض – جامعة دمشق'),
      c('Faculty of Nursing, University of Aleppo', 'كلية التمريض – جامعة حلب'),
      c('Faculty of Nursing, Tishreen University', 'كلية التمريض – جامعة تشرين'),
      c('Faculty of Nursing, Al-Baath University', 'كلية التمريض – جامعة البعث'),
      c('Faculty of Nursing, University of Hama', 'كلية التمريض – جامعة حماة'),
    ],
  },
  {
    code: 'LY', nameEn: 'Libya', nameAr: 'ليبيا',
    colleges: [
      c('Faculty of Nursing, University of Tripoli', 'كلية التمريض – جامعة طرابلس'),
      c('Faculty of Nursing, University of Benghazi', 'كلية التمريض – جامعة بنغازي'),
      c('Faculty of Health Sciences (Nursing), University of Sirte', 'كلية العلوم الصحية – التمريض – جامعة سرت'),
      c('Faculty of Nursing, Misurata University', 'كلية التمريض – جامعة مصراتة'),
      c('Faculty of Nursing, Sebha University', 'كلية التمريض – جامعة سبها'),
    ],
  },
  {
    code: 'SD', nameEn: 'Sudan', nameAr: 'السودان',
    colleges: [
      c('Faculty of Nursing Sciences, University of Khartoum', 'كلية علوم التمريض – جامعة الخرطوم'),
      c('Faculty of Applied Medical Sciences (Nursing), University of Gezira', 'كلية العلوم الطبية التطبيقية – التمريض – جامعة الجزيرة'),
      c('Faculty of Medical Sciences (Nursing), Al-Neelain University', 'كلية العلوم الطبية – التمريض – جامعة النيلين'),
      c('School of Health Sciences (Nursing), Ahfad University for Women', 'كلية العلوم الصحية – التمريض – جامعة الأحفاد للبنات'),
      c('Faculty of Nursing Sciences, Omdurman Islamic University', 'كلية علوم التمريض – جامعة أم درمان الإسلامية'),
      c('College of Medical Radiologic Sciences and Nursing, Sudan University of Science and Technology', 'كلية علوم الأشعة الطبية والتمريض – جامعة السودان للعلوم والتكنولوجيا'),
    ],
  },
  {
    code: 'MA', nameEn: 'Morocco', nameAr: 'المغرب',
    colleges: [
      c('Higher Institute of Nursing Professions and Health Techniques (ISPITS), Rabat', 'المعهد العالي للمهن التمريضية وتقنيات الصحة – الرباط'),
      c('Higher Institute of Nursing Professions and Health Techniques (ISPITS), Casablanca', 'المعهد العالي للمهن التمريضية وتقنيات الصحة – الدار البيضاء'),
      c('Higher Institute of Nursing Professions and Health Techniques (ISPITS), Marrakech', 'المعهد العالي للمهن التمريضية وتقنيات الصحة – مراكش'),
      c('Higher Institute of Nursing Professions and Health Techniques (ISPITS), Agadir', 'المعهد العالي للمهن التمريضية وتقنيات الصحة – أكادير'),
      c('Higher Institute of Nursing Professions and Health Techniques (ISPITS), Fes', 'المعهد العالي للمهن التمريضية وتقنيات الصحة – فاس'),
      c('Higher Institute of Nursing Professions and Health Techniques (ISPITS), Oujda', 'المعهد العالي للمهن التمريضية وتقنيات الصحة – وجدة'),
      c('Faculty of Nursing and Health Techniques, Mohammed VI University of Health Sciences', 'كلية التمريض وتقنيات الصحة – جامعة محمد السادس لعلوم الصحة'),
    ],
  },
  {
    code: 'DZ', nameEn: 'Algeria', nameAr: 'الجزائر',
    colleges: [
      c('National Institute of Higher Paramedical Training, Algiers', 'المعهد الوطني العالي للتكوين شبه الطبي – الجزائر العاصمة'),
      c('National Institute of Higher Paramedical Training, Oran', 'المعهد الوطني العالي للتكوين شبه الطبي – وهران'),
      c('National Institute of Higher Paramedical Training, Constantine', 'المعهد الوطني العالي للتكوين شبه الطبي – قسنطينة'),
      c('National Institute of Higher Paramedical Training, Annaba', 'المعهد الوطني العالي للتكوين شبه الطبي – عنابة'),
      c('National Institute of Higher Paramedical Training, Blida', 'المعهد الوطني العالي للتكوين شبه الطبي – البليدة'),
    ],
  },
  {
    code: 'TN', nameEn: 'Tunisia', nameAr: 'تونس',
    colleges: [
      c('Higher Institute of Nursing Sciences of Tunis', 'المعهد العالي لعلوم التمريض بتونس'),
      c('Higher Institute of Nursing Sciences of Sousse', 'المعهد العالي لعلوم التمريض بسوسة'),
      c('Higher Institute of Nursing Sciences of Sfax', 'المعهد العالي لعلوم التمريض بصفاقس'),
      c('Higher Institute of Nursing Sciences of Monastir', 'المعهد العالي لعلوم التمريض بالمنستير'),
      c('Higher Institute of Nursing Sciences of Gabes', 'المعهد العالي لعلوم التمريض بقابس'),
    ],
  },
  {
    code: 'YE', nameEn: 'Yemen', nameAr: 'اليمن',
    colleges: [
      c('Faculty of Medicine and Health Sciences (Nursing), Sanaa University', 'كلية الطب والعلوم الصحية – التمريض – جامعة صنعاء'),
      c('Faculty of Nursing, University of Aden', 'كلية التمريض – جامعة عدن'),
      c('Faculty of Medicine and Health Sciences (Nursing), Taiz University', 'كلية الطب والعلوم الصحية – التمريض – جامعة تعز'),
      c('Faculty of Medical Sciences (Nursing), Hodeidah University', 'كلية العلوم الطبية – التمريض – جامعة الحديدة'),
      c('College of Nursing, Hadhramout University', 'كلية التمريض – جامعة حضرموت'),
    ],
  },
  {
    code: 'US', nameEn: 'United States', nameAr: 'الولايات المتحدة',
    colleges: [
      c('School of Nursing, Johns Hopkins University'),
      c('School of Nursing, University of Pennsylvania'),
      c('School of Nursing, University of California, San Francisco'),
      c('School of Nursing, Duke University'),
      c('Nell Hodgson Woodruff School of Nursing, Emory University'),
      c('Rory Meyers College of Nursing, New York University'),
      c('School of Nursing, University of Michigan'),
      c('School of Nursing, University of Washington'),
      c('School of Nursing, University of California, Los Angeles'),
      c('School of Nursing, Vanderbilt University'),
    ],
  },
  {
    code: 'GB', nameEn: 'United Kingdom', nameAr: 'المملكة المتحدة',
    colleges: [
      c('Florence Nightingale Faculty of Nursing, Midwifery and Palliative Care, King’s College London'),
      c('School of Health in Social Science (Nursing Studies), University of Edinburgh'),
      c('Division of Nursing, Midwifery and Social Work, University of Manchester'),
      c('School of Health Sciences (Nursing), University of Southampton'),
      c('School of Nursing, University of Birmingham'),
      c('School of Healthcare (Nursing), University of Leeds'),
      c('School of Healthcare Sciences (Nursing), Cardiff University'),
      c('Department of Nursing and Community Health, Glasgow Caledonian University'),
    ],
  },
  {
    code: 'AU', nameEn: 'Australia', nameAr: 'أستراليا',
    colleges: [
      c('Sydney Nursing School, University of Sydney'),
      c('School of Nursing and Midwifery, University of Queensland'),
      c('School of Nursing and Midwifery, Monash University'),
      c('Faculty of Health (Nursing), University of Technology Sydney'),
      c('School of Nursing and Midwifery, Deakin University'),
      c('School of Nursing and Midwifery, Griffith University'),
      c('School of Nursing, Curtin University'),
      c('School of Nursing and Midwifery, Edith Cowan University'),
    ],
  },
  {
    code: 'DE', nameEn: 'Germany', nameAr: 'ألمانيا',
    colleges: [
      c('Faculty of Health and Social Work (Nursing), Frankfurt University of Applied Sciences'),
      c('Faculty of Life Sciences (Nursing), Hamburg University of Applied Sciences'),
      c('Alice Salomon Hochschule Berlin (Nursing)'),
      c('Evangelische Hochschule Berlin (Nursing)'),
      c('Katholische Hochschule Freiburg (Nursing)'),
      c('Faculty of Applied Social Sciences (Nursing), Munich University of Applied Sciences'),
    ],
  },

];

/**
 * Normalise text for search: lower-case, strip Latin diacritics and Arabic
 * harakat/tatweel, fold common Arabic letter variants (إأآ→ا, ة→ه, ى→ي,
 * ؤ→و, ئ→ي), and drop punctuation. So "القاهره", "القاهرة" and "CAIRO" all
 * match the same college.
 */
export function normalizeSearchText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[\u064b-\u065f\u0670\u0640]/g, '')
    .replace(/[إأآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/ؤ/g, 'و')
    .replace(/ئ/g, 'ي')
    .toLowerCase()
    .replace(/['’`]/g, '')
    .replace(/[^a-z0-9\u0600-\u06ff]+/g, ' ')
    .trim()
    .replace(/\s+/g, ' ');
}

function matchesQuery(query: string, fields: (string | undefined)[]): boolean {
  const q = normalizeSearchText(query);
  if (!q) return true;
  const haystack = normalizeSearchText(fields.filter(Boolean).join(' '));
  return q.split(' ').every((word) => haystack.includes(word));
}

/** Countries matching a free-text query in English or Arabic. */
export function searchCountries(query: string): CountryColleges[] {
  return COLLEGE_COUNTRIES.filter((country) =>
    matchesQuery(query, [country.nameEn, country.nameAr, country.code]),
  );
}

export function findCountryByCode(code: string | undefined): CountryColleges | undefined {
  if (!code) return undefined;
  return COLLEGE_COUNTRIES.find((country) => country.code === code.toUpperCase());
}

/** Resolve a saved country string (English name, Arabic name, or code). */
export function findCountryByName(name: string | undefined): CountryColleges | undefined {
  if (!name || !name.trim()) return undefined;
  const target = normalizeSearchText(name);
  return COLLEGE_COUNTRIES.find(
    (country) =>
      normalizeSearchText(country.nameEn) === target ||
      normalizeSearchText(country.nameAr) === target ||
      country.code.toLowerCase() === name.trim().toLowerCase(),
  );
}

/** Colleges of one country matching a free-text query in English or Arabic. */
export function searchColleges(countryCode: string | undefined, query: string): College[] {
  const country = findCountryByCode(countryCode);
  if (!country) return [];
  return country.colleges.filter((college) => matchesQuery(query, [college.nameEn, college.nameAr]));
}

/** The listed college with this exact English name in a country, if any. */
export function findCollege(countryCode: string | undefined, nameEn: string | undefined): College | undefined {
  if (!nameEn || !nameEn.trim()) return undefined;
  return findCountryByCode(countryCode)?.colleges.find((college) => college.nameEn === nameEn);
}
