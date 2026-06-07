export type EventCategory =
  | "REVELATION"
  | "BATTLE"
  | "MIGRATION"
  | "TREATY"
  | "SOCIAL"
  | "MIRACLE"
  | "OTHER";

export interface EventSource {
  title: string;
  reference?: string;
}

export interface SeerahEvent {
  id: string;
  era: string;
  eraColor: string;
  titleAr: string;
  descriptionAr: string;
  dateHijri: string;
  dateCE: string;
  category: EventCategory;
  importance: number;
  lat?: number;
  lng?: number;
  locationName?: string;
  sources?: EventSource[];
}

export interface TimelineEra {
  id: string;
  nameAr: string;
  color: string;
}

export const ERAS: TimelineEra[] = [
  { id: "pre-prophethood", nameAr: "قبل البعثة", color: "#7D6830" },
  { id: "meccan", nameAr: "العهد المكي", color: "#C9A84C" },
  { id: "medinan", nameAr: "العهد المدني", color: "#2DD4A8" },
];

export const SEERAH_EVENTS: SeerahEvent[] = [
  // ── قبل البعثة ──────────────────────────────────
  {
    id: "birth",
    era: "pre-prophethood",
    eraColor: "#7D6830",
    titleAr: "مولد النبي ﷺ",
    descriptionAr:
      "وُلد النبي محمد ﷺ في مكة المكرمة يوم الاثنين الثاني عشر من ربيع الأول في عام الفيل. ولد في بني هاشم من قبيلة قريش، وكان أبوه عبد الله قد توفي قبل ولادته ﷺ.",
    dateHijri: "١٢ ربيع الأول، ٥٣ ق.هـ",
    dateCE: "٥٧٠ م",
    category: "SOCIAL",
    importance: 5,
    lat: 21.4225,
    lng: 39.8262,
    locationName: "مكة المكرمة",
  },
  {
    id: "halimah",
    era: "pre-prophethood",
    eraColor: "#7D6830",
    titleAr: "رضاعة حليمة السعدية",
    descriptionAr:
      "على عادة قريش، أُرسل الرضيع محمد ﷺ ليُرضَع في بادية بني سعد. أخذته حليمة السعدية رضي الله عنها في رعايتها، وشُوهدت بركات عديدة خلال إقامته عند أسرتها.",
    dateHijri: "٥٣ ق.هـ",
    dateCE: "٥٧٠ م",
    category: "SOCIAL",
    importance: 3,
    lat: 22.3,
    lng: 40.5,
    locationName: "بادية بني سعد",
  },
  {
    id: "khadijah-marriage",
    era: "pre-prophethood",
    eraColor: "#7D6830",
    titleAr: "زواج النبي ﷺ من خديجة رضي الله عنها",
    descriptionAr:
      "تزوج النبي ﷺ وعمره ٢٥ سنة من خديجة بنت خويلد رضي الله عنها، سيدة قريش الشريفة والتاجرة الناجحة وكان عمرها ٤٠ عامًا. وكانت أكبر داعمة له وأول من أسلم من النساء.",
    dateHijri: "٢٨ ق.هـ",
    dateCE: "٥٩٥ م",
    category: "SOCIAL",
    importance: 4,
    lat: 21.4225,
    lng: 39.8262,
    locationName: "مكة المكرمة",
    sources: [{ title: "سيرة ابن هشام", reference: "ج ١، ص ١٦٨" }],
  },

  // ── العهد المكي ────────────────────────────────────
  {
    id: "first-revelation",
    era: "meccan",
    eraColor: "#C9A84C",
    titleAr: "نزول الوحي — اقرأ",
    descriptionAr:
      "في غار حراء بجبل النور، ظهر جبريل عليه السلام للنبي ﷺ وأمره بالقراءة «اقْرَأْ». فنزلت أول خمس آيات من سورة العلق، مُعلنةً بداية النبوة والرسالة الإلهية الخاتمة للبشرية.",
    dateHijri: "١٧ رمضان، ١ ق.هـ",
    dateCE: "٦١٠ م",
    category: "REVELATION",
    importance: 5,
    lat: 21.4575,
    lng: 39.8583,
    locationName: "غار حراء، مكة",
    sources: [
      { title: "صحيح البخاري", reference: "كتاب بدء الوحي، حديث ٣" },
      { title: "سيرة ابن هشام", reference: "ج ١، ص ٢٣٥" },
    ],
  },
  {
    id: "early-muslims",
    era: "meccan",
    eraColor: "#C9A84C",
    titleAr: "إسلام السابقين الأولين",
    descriptionAr:
      "كان أوائل المؤمنين: خديجة رضي الله عنها، وأبو بكر الصديق رضي الله عنه، وعلي بن أبي طالب رضي الله عنه، وزيد بن حارثة رضي الله عنه. قبلوا الإسلام سرًا إذ كانت الدعوة في بدايتها سرية خلال السنوات الثلاث الأولى.",
    dateHijri: "١ ق.هـ",
    dateCE: "٦١٠ م",
    category: "SOCIAL",
    importance: 4,
    lat: 21.4225,
    lng: 39.8262,
    locationName: "مكة المكرمة",
  },
  {
    id: "public-dawah",
    era: "meccan",
    eraColor: "#C9A84C",
    titleAr: "الجهر بالدعوة",
    descriptionAr:
      "بعد ثلاث سنوات من الدعوة السرية، أمر الله تعالى النبي ﷺ بالجهر بالإسلام. فصعد على جبل الصفا ونادى قريشًا، وأنذرهم العذاب ودعاهم إلى التوحيد. وبذلك بدأت المعارضة العلنية من قريش.",
    dateHijri: "٤ ق.هـ",
    dateCE: "٦١٣ م",
    category: "REVELATION",
    importance: 4,
    lat: 21.4234,
    lng: 39.8265,
    locationName: "جبل الصفا، مكة",
  },
  {
    id: "abyssinia-migration",
    era: "meccan",
    eraColor: "#C9A84C",
    titleAr: "الهجرة إلى الحبشة",
    descriptionAr:
      "مع اشتداد اضطهاد المسلمين في مكة، نصح النبي ﷺ مجموعة من أصحابه باللجوء إلى ملك الحبشة العادل (النجاشي). وكانت هذه أول هجرة في تاريخ الإسلام، فمنحهم الملك الحماية والأمان.",
    dateHijri: "٥ ق.هـ",
    dateCE: "٦١٥ م",
    category: "MIGRATION",
    importance: 4,
    lat: 14.1214,
    lng: 38.7468,
    locationName: "أكسوم، الحبشة (إثيوبيا)",
  },
  {
    id: "isra-miraj",
    era: "meccan",
    eraColor: "#C9A84C",
    titleAr: "الإسراء والمعراج",
    descriptionAr:
      "أُسري بالنبي ﷺ ليلاً من المسجد الحرام بمكة إلى المسجد الأقصى بالقدس (الإسراء)، ثم عُرج به إلى السماوات السبع (المعراج). وفي هذه الرحلة المباركة فُرضت الصلوات الخمس على الأمة الإسلامية.",
    dateHijri: "٢٧ رجب، ١ ق.هـ",
    dateCE: "٦٢١ م",
    category: "MIRACLE",
    importance: 5,
    lat: 31.7761,
    lng: 35.2358,
    locationName: "المسجد الأقصى، القدس",
    sources: [
      { title: "صحيح البخاري", reference: "كتاب التوحيد، حديث ٣٤٧" },
      { title: "سيرة ابن هشام", reference: "ج ١، ص ٣٩٩" },
    ],
  },

  // ── العهد المدني ───────────────────────────────────
  {
    id: "hijrah",
    era: "medinan",
    eraColor: "#2DD4A8",
    titleAr: "الهجرة إلى المدينة",
    descriptionAr:
      "هاجر النبي ﷺ مع أبي بكر الصديق رضي الله عنه من مكة إلى المدينة، فرارًا من مؤامرة لاغتياله. اختبآ في غار ثور ثلاثة أيام. وعند وصولهم المدينة استُقبلوا بنشيد «طلع البدر علينا». وبهذا الحدث يبدأ التقويم الهجري.",
    dateHijri: "١ ربيع الأول، ١ هـ",
    dateCE: "٦٢٢ م",
    category: "MIGRATION",
    importance: 5,
    lat: 24.4672,
    lng: 39.6112,
    locationName: "المدينة المنورة",
    sources: [
      { title: "صحيح البخاري", reference: "كتاب الهجرة، حديث ٢٠٣" },
      { title: "سيرة ابن هشام", reference: "ج ١، ص ٤٨٨" },
    ],
  },
  {
    id: "masjid-quba",
    era: "medinan",
    eraColor: "#2DD4A8",
    titleAr: "بناء مسجد قباء",
    descriptionAr:
      "عند وصوله إلى أطراف المدينة، أسس النبي ﷺ أول مسجد في الإسلام — مسجد قباء. ووضع أحجار أساسه بيديه الشريفتين. والصلاة في مسجد قباء تعدل أجر عمرة.",
    dateHijri: "١ هـ",
    dateCE: "٦٢٢ م",
    category: "SOCIAL",
    importance: 3,
    lat: 24.4398,
    lng: 39.6172,
    locationName: "قباء، المدينة",
  },
  {
    id: "badr",
    era: "medinan",
    eraColor: "#2DD4A8",
    titleAr: "غزوة بدر الكبرى",
    descriptionAr:
      "أول مواجهة عسكرية كبرى بين المسلمين وقريش. رغم أن عدد المسلمين كان ٣١٣ مقاتلاً مقابل نحو ١٠٠٠، حقق المسلمون نصرًا حاسمًا بعون الله. وأُشير إلى هذه الغزوة في القرآن بـ «يوم الفرقان».",
    dateHijri: "١٧ رمضان، ٢ هـ",
    dateCE: "٦٢٤ م",
    category: "BATTLE",
    importance: 5,
    lat: 23.7445,
    lng: 38.7662,
    locationName: "بدر",
    sources: [
      { title: "سورة الأنفال", reference: "آية ٤١" },
      { title: "سيرة ابن هشام", reference: "ج ٢، ص ٢٦٦" },
    ],
  },
  {
    id: "uhud",
    era: "medinan",
    eraColor: "#2DD4A8",
    titleAr: "غزوة أُحد",
    descriptionAr:
      "عادت قريش بثلاثة آلاف مقاتل. تفوق المسلمون في البداية، لكن عندما ترك الرماة مواقعهم انقلبت الموازين. استُشهد حمزة بن عبد المطلب رضي الله عنه عم النبي، وأُصيب النبي ﷺ نفسه. وكانت درسًا عميقًا في الطاعة.",
    dateHijri: "٧ شوال، ٣ هـ",
    dateCE: "٦٢٥ م",
    category: "BATTLE",
    importance: 5,
    lat: 24.5103,
    lng: 39.6147,
    locationName: "جبل أُحد، المدينة",
  },
  {
    id: "khandaq",
    era: "medinan",
    eraColor: "#2DD4A8",
    titleAr: "غزوة الخندق (الأحزاب)",
    descriptionAr:
      "حاصر تحالف من عشرة آلاف مقاتل المدينة. بمشورة سلمان الفارسي رضي الله عنه حفر المسلمون خندقًا حول المدينة — وهو تكتيك لم يعرفه العرب. وبعد أسابيع من الحصار أرسل الله ريحًا عاتية فرّقت الأحزاب.",
    dateHijri: "شوال، ٥ هـ",
    dateCE: "٦٢٧ م",
    category: "BATTLE",
    importance: 4,
    lat: 24.485,
    lng: 39.606,
    locationName: "شمال المدينة",
  },
  {
    id: "hudaybiyyah",
    era: "medinan",
    eraColor: "#2DD4A8",
    titleAr: "صلح الحديبية",
    descriptionAr:
      "خرج النبي ﷺ مع ١٤٠٠ من صحابته للعمرة لكن قريش منعتهم من دخول مكة. فوُقّع صلح مع قريش. وبالرغم من أن شروطه بدت غير مواتية، وصفه القرآن بـ«الفتح المبين»، إذ أدى إلى هدنة أسهمت في انتشار الإسلام.",
    dateHijri: "ذو القعدة، ٦ هـ",
    dateCE: "٦٢٨ م",
    category: "TREATY",
    importance: 5,
    lat: 21.441,
    lng: 39.6253,
    locationName: "الحديبية",
    sources: [
      { title: "سورة الفتح", reference: "آية ١" },
      { title: "صحيح البخاري", reference: "كتاب الشروط، حديث ٢٧٣١" },
    ],
  },
  {
    id: "khaybar",
    era: "medinan",
    eraColor: "#2DD4A8",
    titleAr: "غزوة خيبر",
    descriptionAr:
      "بعد صلح الحديبية، سار النبي ﷺ نحو خيبر — حصون اليهود في شمال المدينة. فُتحت الحصون واحدًا تلو الآخر، وأُبرم اتفاق سمح مع أهلها. وكانت هذه الغزوة من أهم انتصارات المسلمين قبل فتح مكة.",
    dateHijri: "محرم، ٧ هـ",
    dateCE: "٦٢٨ م",
    category: "BATTLE",
    importance: 4,
    lat: 25.7,
    lng: 39.28,
    locationName: "خيبر",
    sources: [
      { title: "صحيح البخاري", reference: "كتاب الجهاد، حديث ٢٩٤٨" },
      { title: "سيرة ابن هشام", reference: "ج ٢، ص ٣٣٦" },
    ],
  },
  {
    id: "conquest-makkah",
    era: "medinan",
    eraColor: "#2DD4A8",
    titleAr: "فتح مكة",
    descriptionAr:
      "سار النبي ﷺ إلى مكة بعشرة آلاف من صحابته بعد أن نقضت قريش صلح الحديبية. فُتحت مكة دون إراقة دماء تقريبًا. ودخل النبي ﷺ الكعبة وحطّم ٣٦٠ صنمًا وأعلن: «جاء الحق وزهق الباطل».",
    dateHijri: "٢٠ رمضان، ٨ هـ",
    dateCE: "٦٣٠ م",
    category: "BATTLE",
    importance: 5,
    lat: 21.4225,
    lng: 39.8262,
    locationName: "مكة المكرمة",
    sources: [
      { title: "سيرة ابن هشام", reference: "ج ٢، ص ٣٩٤" },
      { title: "صحيح مسلم", reference: "كتاب الجهاد، حديث ١٧٦٤" },
    ],
  },
  {
    id: "farewell-pilgrimage",
    era: "medinan",
    eraColor: "#2DD4A8",
    titleAr: "حجة الوداع",
    descriptionAr:
      "أدى النبي ﷺ حجته الوحيدة وألقى خطبة الوداع الشهيرة في عرفات أمام أكثر من مائة ألف صحابي. أعلن فيها حرمة الدماء والأموال والأعراض، وأبطل الربا والثأر، وأكد المساواة بين المسلمين بغض النظر عن العرق.",
    dateHijri: "٩ ذو الحجة، ١٠ هـ",
    dateCE: "٦٣٢ م",
    category: "SOCIAL",
    importance: 5,
    lat: 21.3549,
    lng: 39.9842,
    locationName: "جبل عرفات",
    sources: [
      { title: "صحيح مسلم", reference: "كتاب الحج، حديث ١٢١٨" },
      { title: "سيرة ابن هشام", reference: "ج ٢، ص ٦٠١" },
    ],
  },
  {
    id: "passing",
    era: "medinan",
    eraColor: "#2DD4A8",
    titleAr: "وفاة النبي ﷺ",
    descriptionAr:
      "توفي النبي محمد ﷺ يوم الاثنين ١٢ ربيع الأول في حجرة عائشة رضي الله عنها بالمدينة. وكان من آخر وصاياه التذكير بالصلاة وحسن معاملة الناس. ودُفن حيث توفي فيما هو الآن جزء من المسجد النبوي.",
    dateHijri: "١٢ ربيع الأول، ١١ هـ",
    dateCE: "٦٣٢ م",
    category: "OTHER",
    importance: 5,
    lat: 24.4672,
    lng: 39.6112,
    locationName: "المدينة المنورة",
    sources: [
      { title: "صحيح البخاري", reference: "كتاب المغازي، حديث ٤٤٦٧" },
      { title: "سيرة ابن هشام", reference: "ج ٢، ص ٦٥٥" },
    ],
  },
];

/** عدد المواقع الفريدة على الخريطة */
export function getUniqueLocationCount(): number {
  const locations = new Set(
    SEERAH_EVENTS.filter((e) => e.lat && e.lng).map((e) => `${e.lat},${e.lng}`)
  );
  return locations.size;
}

/** إعدادات عرض التصنيفات */
export function getCategoryConfig(category: EventCategory) {
  const configs: Record<EventCategory, { label: string; icon: string; color: string }> = {
    REVELATION: { label: "وحي", icon: "📖", color: "#C9A84C" },
    BATTLE: { label: "غزوة", icon: "⚔️", color: "#E85D5D" },
    MIGRATION: { label: "هجرة", icon: "🕊️", color: "#5B8DEF" },
    TREATY: { label: "صلح", icon: "📜", color: "#2DD4A8" },
    SOCIAL: { label: "حدث اجتماعي", icon: "🏠", color: "#F0D78F" },
    MIRACLE: { label: "معجزة", icon: "✨", color: "#A78BFA" },
    OTHER: { label: "حدث", icon: "◆", color: "#7D6830" },
  };
  return configs[category];
}
