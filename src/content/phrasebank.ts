// Samples of the language translators meet in each field: single words, clauses, idioms
// and collocations, each with its Arabic equivalent. Shown on the landing page.
// Idioms carry a short note on how the equivalent was reached, in both interface languages.

import type { Subject } from "@/generated/prisma/enums";

export const PHRASE_KINDS = ["words", "clauses", "idioms", "collocations"] as const;
export type PhraseKind = (typeof PHRASE_KINDS)[number];

export type Phrase = {
  en: string;
  ar: string;
  note?: { en: string; ar: string };
};

export const phrasebank: Record<Subject, Record<PhraseKind, Phrase[]>> = {
  GENERAL: {
    words: [
      { en: "appointment", ar: "موعد" },
      { en: "neighbourhood", ar: "حيّ" },
      { en: "receipt", ar: "إيصال" },
      { en: "timetable", ar: "جدول مواعيد" },
      { en: "reliable", ar: "موثوق به" },
    ],
    clauses: [
      { en: "as soon as you arrive", ar: "فور وصولك" },
      { en: "if it rains tomorrow", ar: "إذا أمطرت غدًا" },
      { en: "although the shop was closed", ar: "رغم أن المتجر كان مغلقًا" },
      { en: "until further notice", ar: "حتى إشعار آخر" },
      { en: "before it gets dark", ar: "قبل أن يحلّ الظلام" },
    ],
    idioms: [
      {
        en: "a piece of cake",
        ar: "في غاية السهولة",
        note: { en: "No Arabic idiom uses cake, so the meaning is kept and the image dropped.", ar: "لا يوجد تعبير عربي بصورة الكعكة، فنحتفظ بالمعنى ونترك الصورة." },
      },
      {
        en: "to kill two birds with one stone",
        ar: "يضرب عصفورين بحجر واحد",
        note: { en: "Arabic has the same image, so the idiom carries over whole.", ar: "الصورة نفسها موجودة في العربية، فينتقل التعبير كما هو." },
      },
      {
        en: "to break the ice",
        ar: "يكسر الجليد",
        note: { en: "Borrowed into Arabic and now widely understood.", ar: "تعبير مقترض شاع في العربية وصار مفهومًا." },
      },
      {
        en: "once in a blue moon",
        ar: "نادرًا جدًا",
        note: { en: "The image means nothing in Arabic; translate the sense.", ar: "الصورة لا تعني شيئًا للقارئ العربي، فنترجم المعنى." },
      },
      {
        en: "better late than never",
        ar: "أن تصل متأخرًا خيرٌ من ألّا تصل أبدًا",
        note: { en: "An established Arabic equivalent of the proverb.", ar: "مقابل عربي مستقر لهذا المثل." },
      },
    ],
    collocations: [
      { en: "make a decision", ar: "يتخذ قرارًا" },
      { en: "heavy traffic", ar: "ازدحام مروري شديد" },
      { en: "pay attention", ar: "يُولي اهتمامًا" },
      { en: "take a seat", ar: "تفضّل بالجلوس" },
      { en: "keep a promise", ar: "يفي بوعده" },
    ],
  },

  LITERATURE: {
    words: [
      { en: "narrator", ar: "الراوي" },
      { en: "plot", ar: "الحبكة" },
      { en: "metaphor", ar: "استعارة" },
      { en: "stanza", ar: "مقطع شعري" },
      { en: "protagonist", ar: "البطل" },
    ],
    clauses: [
      { en: "as the sun set behind the hills", ar: "بينما كانت الشمس تغيب خلف التلال" },
      { en: "without saying a word", ar: "دون أن ينطق بكلمة" },
      { en: "whenever she remembered her mother", ar: "كلما تذكّرت أمها" },
      { en: "as if the house were holding its breath", ar: "كأن البيت يحبس أنفاسه" },
      { en: "long before anyone could remember", ar: "منذ زمن بعيد لا يذكره أحد" },
    ],
    idioms: [
      {
        en: "once upon a time",
        ar: "كان يا ما كان، في قديم الزمان",
        note: { en: "Each language has its own fixed opening for tales.", ar: "لكل لغة افتتاحيتها الثابتة للحكايات." },
      },
      {
        en: "in the blink of an eye",
        ar: "في لمح البصر",
        note: { en: "An exact Arabic equivalent with a matching image.", ar: "مقابل عربي دقيق بصورة مماثلة." },
      },
      {
        en: "the apple of my eye",
        ar: "قرّة عيني",
        note: { en: "Arabic keeps the eye but drops the apple.", ar: "تحتفظ العربية بالعين وتترك التفاحة." },
      },
      {
        en: "to bury the hatchet",
        ar: "يطوي صفحة الخلاف",
        note: { en: "Arabic turns a page where English buries an axe.", ar: "العربية تطوي صفحة حيث تدفن الإنجليزية الفأس." },
      },
      {
        en: "a heart of stone",
        ar: "قلبٌ كالحجر",
        note: { en: "The image is shared, and familiar from classical Arabic.", ar: "صورة مشتركة ومألوفة في العربية الفصحى." },
      },
    ],
    collocations: [
      { en: "a vivid description", ar: "وصف نابض بالحياة" },
      { en: "a sense of loss", ar: "إحساس بالفقد" },
      { en: "a bitter memory", ar: "ذكرى مريرة" },
      { en: "break the silence", ar: "يقطع الصمت" },
      { en: "a deep sigh", ar: "تنهيدة عميقة" },
    ],
  },

  MEDIA: {
    words: [
      { en: "headline", ar: "عنوان رئيسي" },
      { en: "spokesperson", ar: "متحدث رسمي" },
      { en: "ceasefire", ar: "وقف إطلاق النار" },
      { en: "turnout", ar: "نسبة المشاركة" },
      { en: "correspondent", ar: "مراسل" },
    ],
    clauses: [
      { en: "according to official sources", ar: "وفقًا لمصادر رسمية" },
      { en: "in a statement issued on Monday", ar: "في بيان صدر يوم الاثنين" },
      { en: "who asked not to be named", ar: "الذي طلب عدم الكشف عن اسمه" },
      { en: "amid growing concern", ar: "وسط قلق متزايد" },
      { en: "the ministry said", ar: "حسبما أفادت الوزارة" },
    ],
    idioms: [
      {
        en: "to make headlines",
        ar: "يتصدّر العناوين",
        note: { en: "Arabic says the story leads the headlines.", ar: "تقول العربية إن الخبر يتصدّر العناوين." },
      },
      {
        en: "to add fuel to the fire",
        ar: "يصبّ الزيت على النار",
        note: { en: "Arabic pours oil rather than adding fuel.", ar: "العربية تصبّ الزيت بدلًا من إضافة الوقود." },
      },
      {
        en: "the tip of the iceberg",
        ar: "قمة جبل الجليد",
        note: { en: "Borrowed and now common in Arabic news.", ar: "صورة مقترضة شاعت في لغة الأخبار." },
      },
      {
        en: "behind closed doors",
        ar: "خلف أبواب مغلقة",
        note: { en: "The image carries over directly.", ar: "تنتقل الصورة مباشرة." },
      },
      {
        en: "a war of words",
        ar: "حرب كلامية",
        note: { en: "Arabic turns the phrase into noun and adjective.", ar: "تحوّل العربية العبارة إلى موصوف وصفة." },
      },
    ],
    collocations: [
      { en: "breaking news", ar: "خبر عاجل" },
      { en: "hold a press conference", ar: "يعقد مؤتمرًا صحفيًا" },
      { en: "launch an investigation", ar: "يفتح تحقيقًا" },
      { en: "issue a statement", ar: "يصدر بيانًا" },
      { en: "raise concerns", ar: "يثير مخاوف" },
    ],
  },

  BUSINESS: {
    words: [
      { en: "invoice", ar: "فاتورة" },
      { en: "shareholder", ar: "مساهم" },
      { en: "revenue", ar: "إيرادات" },
      { en: "merger", ar: "اندماج" },
      { en: "subsidiary", ar: "شركة تابعة" },
    ],
    clauses: [
      { en: "please find attached", ar: "تجدون مرفقًا" },
      { en: "with effect from 1 January", ar: "اعتبارًا من الأول من يناير" },
      { en: "unless otherwise agreed", ar: "ما لم يُتفق على خلاف ذلك" },
      { en: "on behalf of the board", ar: "نيابةً عن مجلس الإدارة" },
      { en: "subject to the terms below", ar: "وفقًا للشروط الواردة أدناه" },
    ],
    idioms: [
      {
        en: "back to the drawing board",
        ar: "العودة إلى نقطة الصفر",
        note: { en: "Arabic starts again from zero, not from the drawing board.", ar: "العربية تبدأ من الصفر لا من لوحة الرسم." },
      },
      {
        en: "to cut corners",
        ar: "يتهاون على حساب الجودة",
        note: { en: "No matching image, so the meaning is spelt out.", ar: "لا توجد صورة مقابلة، فيُصرَّح بالمعنى." },
      },
      {
        en: "the bottom line",
        ar: "المحصّلة النهائية",
        note: { en: "In accounts it means net profit: صافي الربح.", ar: "في الحسابات تعني صافي الربح." },
      },
      {
        en: "to think outside the box",
        ar: "يفكّر بطريقة غير تقليدية",
        note: { en: "The calque يفكر خارج الصندوق is common, but less formal.", ar: "الترجمة الحرفية «يفكر خارج الصندوق» شائعة لكنها أقل رسمية." },
      },
      {
        en: "a win-win situation",
        ar: "مكسب للطرفين",
        note: { en: "Arabic names the two sides instead of repeating the verb.", ar: "تذكر العربية الطرفين بدلًا من تكرار الفعل." },
      },
    ],
    collocations: [
      { en: "meet a deadline", ar: "يلتزم بالموعد النهائي" },
      { en: "close a deal", ar: "يُبرم صفقة" },
      { en: "market share", ar: "حصة سوقية" },
      { en: "submit a proposal", ar: "يقدّم مقترحًا" },
      { en: "a business partner", ar: "شريك تجاري" },
    ],
  },

  ACADEMIC: {
    words: [
      { en: "hypothesis", ar: "فرضية" },
      { en: "abstract", ar: "ملخّص البحث" },
      { en: "methodology", ar: "منهجية" },
      { en: "citation", ar: "إحالة مرجعية" },
      { en: "thesis", ar: "أطروحة" },
    ],
    clauses: [
      { en: "as shown in Table 2", ar: "كما يتضح من الجدول 2" },
      { en: "it can be argued that", ar: "يمكن القول إن" },
      { en: "in line with previous studies", ar: "اتساقًا مع الدراسات السابقة" },
      { en: "for the purposes of this study", ar: "لأغراض هذه الدراسة" },
      { en: "the findings suggest that", ar: "تشير النتائج إلى أن" },
    ],
    idioms: [
      {
        en: "to shed light on",
        ar: "يُلقي الضوء على",
        note: { en: "The same image in both languages.", ar: "الصورة نفسها في اللغتين." },
      },
      {
        en: "a double-edged sword",
        ar: "سلاح ذو حدّين",
        note: { en: "A shared image; Arabic says weapon rather than sword.", ar: "صورة مشتركة، والعربية تقول سلاحًا بدل السيف." },
      },
      {
        en: "the lion's share",
        ar: "نصيب الأسد",
        note: { en: "An exact equivalent.", ar: "مقابل دقيق." },
      },
      {
        en: "to pave the way for",
        ar: "يمهّد الطريق لـ",
        note: { en: "The image carries over directly.", ar: "تنتقل الصورة مباشرة." },
      },
      {
        en: "food for thought",
        ar: "ما يدعو إلى التأمل",
        note: { en: "Arabic drops the food and keeps the thinking.", ar: "تترك العربية الطعام وتحتفظ بالتفكير." },
      },
    ],
    collocations: [
      { en: "conduct research", ar: "يُجري بحثًا" },
      { en: "draw a conclusion", ar: "يستخلص نتيجة" },
      { en: "a literature review", ar: "مراجعة الدراسات السابقة" },
      { en: "a significant difference", ar: "فرق ذو دلالة إحصائية" },
      { en: "collect data", ar: "يجمع البيانات" },
    ],
  },

  SCIENTIFIC: {
    words: [
      { en: "molecule", ar: "جُزيء" },
      { en: "enzyme", ar: "إنزيم" },
      { en: "specimen", ar: "عيّنة" },
      { en: "vaccine", ar: "لقاح" },
      { en: "boiling point", ar: "درجة الغليان" },
    ],
    clauses: [
      { en: "when heated to 100°C", ar: "عند تسخينه إلى 100 درجة مئوية" },
      { en: "under controlled conditions", ar: "في ظروف مضبوطة" },
      { en: "as the pressure decreases", ar: "مع انخفاض الضغط" },
      { en: "unless stated otherwise", ar: "ما لم يُذكر خلاف ذلك" },
      { en: "compared with the control group", ar: "مقارنةً بالمجموعة الضابطة" },
    ],
    idioms: [
      {
        en: "a guinea pig",
        ar: "حقل تجارب",
        note: { en: "Arabic speaks of a testing field, not an animal.", ar: "تتحدث العربية عن حقل لا عن حيوان." },
      },
      {
        en: "trial and error",
        ar: "التجربة والخطأ",
        note: { en: "A direct equivalent.", ar: "مقابل مباشر." },
      },
      {
        en: "a quantum leap",
        ar: "نقلة نوعية",
        note: { en: "Arabic stresses a change in kind, not in physics.", ar: "تركّز العربية على تغيّر النوع لا على الفيزياء." },
      },
      {
        en: "the missing link",
        ar: "الحلقة المفقودة",
        note: { en: "The image carries over directly.", ar: "تنتقل الصورة مباشرة." },
      },
      {
        en: "back to square one",
        ar: "العودة إلى المربع الأول",
        note: { en: "Common in Arabic, alongside نقطة البداية.", ar: "شائع في العربية إلى جانب «نقطة البداية»." },
      },
    ],
    collocations: [
      { en: "carry out an experiment", ar: "يُجري تجربة" },
      { en: "side effects", ar: "آثار جانبية" },
      { en: "a chemical reaction", ar: "تفاعل كيميائي" },
      { en: "cell division", ar: "انقسام الخلايا" },
      { en: "climate change", ar: "تغيّر المناخ" },
    ],
  },

  CULTURAL: {
    words: [
      { en: "hospitality", ar: "كرم الضيافة" },
      { en: "heritage", ar: "تراث" },
      { en: "feast", ar: "وليمة" },
      { en: "proverb", ar: "مَثَل" },
      { en: "craftsman", ar: "حِرفي" },
    ],
    clauses: [
      { en: "as is the custom in our village", ar: "كما جرت العادة في قريتنا" },
      { en: "when the guests arrived", ar: "حين وصل الضيوف" },
      { en: "during the holy month of Ramadan", ar: "خلال شهر رمضان المبارك" },
      { en: "on the eve of Eid", ar: "ليلة العيد" },
      { en: "whoever knocks on our door", ar: "كل من يطرق بابنا" },
    ],
    idioms: [
      {
        en: "Make yourself at home",
        ar: "البيت بيتك",
        note: { en: "Each language has its own formula of welcome.", ar: "لكل لغة صيغتها الخاصة في الترحيب." },
      },
      {
        en: "When in Rome, do as the Romans do",
        ar: "يا غريب كن أديبًا",
        note: { en: "An Arabic proverb with the same advice.", ar: "مثل عربي يحمل النصيحة نفسها." },
      },
      {
        en: "Like father, like son",
        ar: "هذا الشبل من ذاك الأسد",
        note: { en: "Arabic speaks of a lion and its cub.", ar: "تتحدث العربية عن الأسد وشبله." },
      },
      {
        en: "Every cloud has a silver lining",
        ar: "رُبّ ضارّةٍ نافعة",
        note: { en: "A classical proverb with the same meaning.", ar: "مثل قديم بالمعنى نفسه." },
      },
      {
        en: "Actions speak louder than words",
        ar: "العبرة بالأفعال لا بالأقوال",
        note: { en: "Arabic states the lesson directly.", ar: "تصرّح العربية بالعبرة مباشرة." },
      },
    ],
    collocations: [
      { en: "a warm welcome", ar: "ترحيب حار" },
      { en: "pay a visit", ar: "يقوم بزيارة" },
      { en: "keep a tradition alive", ar: "يحافظ على تقليد" },
      { en: "hold a wedding", ar: "يُقيم حفل زفاف" },
      { en: "handed down through generations", ar: "تتوارثه الأجيال" },
    ],
  },
};
