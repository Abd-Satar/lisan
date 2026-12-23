import type { ExerciseSeed } from "./exercises";

// The second set of Lab exercises: one for each field, level and direction the first set left
// empty, so every combination has at least one. Arabic titles and briefs are in exercises-ar.ts.

export const moreExercises: ExerciseSeed[] = [
  // ───────────── General ─────────────
  {
    slug: "noise-apology",
    title: "Sorry about the noise",
    direction: "EN_AR",
    difficulty: "INTERMEDIATE",
    subject: "GENERAL",
    brief: "A note slipped under a neighbour's door. Friendly and polite, not formal.",
    sourceText:
      "Sorry about the noise last night. We were celebrating my daughter's birthday, and I'm afraid the party went on later than we planned.",
    suggestions: [
      "نعتذر عن الإزعاج الليلة الماضية، فقد كنا نحتفل بعيد ميلاد ابنتي، ويؤسفني أن الحفلة امتدت إلى وقت أطول مما خططنا له.",
      "نعتذر عن الإزعاج ليلة أمس، فقد كنا نحتفل بعيد ميلاد ابنتي، ويبدو أن الحفلة امتدت إلى وقت متأخر أكثر مما خططنا له.",
    ],
    choices: [
      {
        source: "Sorry about the noise",
        options: [
          {
            text: "نعتذر عن الإزعاج",
            note: "The set Arabic apology between neighbours. «الإزعاج» covers noise and the trouble it caused.",
            noteAr: "صيغة الاعتذار المعتادة بين الجيران؛ و«الإزعاج» تشمل الضجيج وما سببه من متاعب.",
          },
          {
            text: "آسف على الضوضاء",
            note: "Understandable, but «الضوضاء» sounds like traffic or a factory.",
            noteAr: "مفهومة، لكن «الضوضاء» توحي بضجيج المرور أو المصانع.",
          },
        ],
      },
      {
        source: "I'm afraid",
        options: [
          {
            text: "يؤسفني أن",
            note: "Keeps the polite regret. Here “I'm afraid” has nothing to do with fear.",
            noteAr: "تحتفظ بالأسف المهذب؛ فعبارة «I'm afraid» هنا لا علاقة لها بالخوف.",
          },
          {
            text: "أخاف أن",
            note: "A false friend: it means real fear.",
            noteAr: "صديق مزيف: تعني الخوف الحقيقي.",
            avoid: true,
          },
        ],
      },
      {
        source: "went on later than we planned",
        options: [
          {
            text: "امتدت إلى وقت أطول مما خططنا له",
            note: "«امتد» is the natural verb for an event that runs over time.",
            noteAr: "«امتد» هو الفعل الطبيعي لمناسبة تطول أكثر من المتوقع.",
          },
        ],
      },
    ],
    keyTerms: [
      { source: "noise", accepted: ["الإزعاج", "إزعاج", "الضجيج", "الضوضاء"] },
      { source: "birthday", accepted: ["عيد ميلاد"] },
      { source: "party", accepted: ["الحفلة", "حفلة", "الحفل", "السهرة"] },
    ],
    technique: "Register and false friends",
    estimatedMinutes: 4,
  },
  {
    slug: "clinic-directions",
    title: "Finding the clinic",
    direction: "AR_EN",
    difficulty: "INTERMEDIATE",
    subject: "GENERAL",
    brief: "Directions in a text message to a visitor who doesn't speak Arabic.",
    sourceText:
      "إذا كنت قادمًا من محطة المترو، فامشِ في شارع التحرير حتى الإشارة الثانية، ثم انعطف يمينًا؛ ستجد العيادة في الطابق الثالث فوق الصيدلية.",
    suggestions: [
      "If you're coming from the metro station, walk along Tahrir Street to the second set of traffic lights, then turn right. The clinic is on the third floor, above the pharmacy.",
      "Coming from the metro station, walk down Tahrir Street until the second traffic light, then turn right. You'll find the clinic on the third floor, above the pharmacy.",
    ],
    choices: [
      {
        source: "شارع التحرير",
        options: [
          {
            text: "Tahrir Street",
            note: "Transliterate the name and translate the word “street”, as on English maps.",
            noteAr: "انقل الاسم صوتيًا وترجم كلمة «شارع»، كما في الخرائط الإنجليزية.",
          },
          {
            text: "Liberation Street",
            note: "Translating the name means the visitor can't match it to the sign.",
            noteAr: "ترجمة الاسم تجعل الزائر عاجزًا عن مطابقته باللافتة.",
            avoid: true,
          },
        ],
      },
      {
        source: "الإشارة الثانية",
        options: [
          {
            text: "the second set of traffic lights",
            note: "«الإشارة» here is a traffic light, not any sign.",
            noteAr: "«الإشارة» هنا إشارة المرور، لا أي علامة.",
          },
          {
            text: "the second signal",
            note: "Vague in English: a signal could be anything.",
            noteAr: "مبهمة في الإنجليزية؛ فقد تعني «signal» أي شيء.",
            avoid: true,
          },
        ],
      },
      {
        source: "الطابق الثالث",
        options: [
          {
            text: "the third floor",
            note: "Egypt counts floors as British English does (ground, first, second…). For an American reader, this would be the fourth floor.",
            noteAr: "تعدّ مصر الطوابق كما تعدها الإنجليزية البريطانية (الأرضي، ثم الأول، ثم الثاني…). أما القارئ الأمريكي فهذا عنده الطابق الرابع.",
          },
        ],
      },
    ],
    keyTerms: [
      { source: "محطة المترو", accepted: ["metro station", "subway station", "underground station"] },
      { source: "انعطف يمينًا", accepted: ["turn right"] },
      { source: "الصيدلية", accepted: ["pharmacy", "chemist"] },
    ],
    technique: "Proper names and instructions",
    estimatedMinutes: 5,
  },
  {
    slug: "kettle-recall",
    title: "Product recall",
    direction: "EN_AR",
    difficulty: "ADVANCED",
    subject: "GENERAL",
    brief: "A safety notice displayed in shops and on the retailer's website.",
    sourceText:
      "Customers who purchased the kettle between March and May are advised to stop using it immediately and return it to any of our stores for a full refund, whether or not they still have their receipt.",
    suggestions: [
      "ننصح العملاء الذين اشتروا الغلاية بين شهري مارس ومايو بالتوقف عن استخدامها فورًا وإعادتها إلى أي من فروعنا لاسترداد ثمنها كاملًا، سواء احتفظوا بإيصال الشراء أم لا.",
      "ننصح العملاء الذين اشتروا الغلاية في الفترة بين مارس ومايو بالتوقف عن استخدامها فورًا وإعادتها إلى أي فرع من فروعنا لاسترداد ثمنها كاملًا، سواء كان معهم إيصال الشراء أم لا.",
    ],
    choices: [
      {
        source: "are advised to",
        options: [
          {
            text: "ننصح العملاء… بـ",
            note: "Arabic notices prefer an active verb with the company as speaker.",
            noteAr: "تفضّل الإعلانات العربية الفعل المبني للمعلوم، فتجعل الشركة هي المتكلم.",
          },
          {
            text: "يُنصح العملاء… بـ",
            note: "Also correct, and closer to the English passive.",
            noteAr: "صحيحة أيضًا، وأقرب إلى المبني للمجهول في الإنجليزية.",
          },
        ],
      },
      {
        source: "for a full refund",
        options: [
          {
            text: "لاسترداد ثمنها كاملًا",
            note: "Names what the customer gets back: the price, in full.",
            noteAr: "تسمّي ما يسترده العميل: الثمن كاملًا.",
          },
          {
            text: "لاسترداد كامل",
            note: "Incomplete in Arabic: a full what?",
            noteAr: "ناقصة في العربية: استرداد كامل لماذا؟",
            avoid: true,
          },
        ],
      },
      {
        source: "whether or not they still have their receipt",
        options: [{
          text: "سواء احتفظوا بإيصال الشراء أم لا",
          note: "The «سواء… أم…» structure carries “whether or not”.",
          noteAr: "بنية «سواء… أم…» تؤدي معنى «whether or not».",
        }],
      },
    ],
    keyTerms: [
      { source: "kettle", accepted: ["الغلاية", "غلاية", "الكاتل", "السخان الكهربائي"] },
      { source: "refund", accepted: ["استرداد", "استرجاع"] },
      { source: "receipt", accepted: ["إيصال", "الفاتورة", "فاتورة"] },
    ],
    technique: "Restructuring long sentences",
    estimatedMinutes: 7,
  },
  {
    slug: "morning-fog-warning",
    title: "Morning fog warning",
    direction: "AR_EN",
    difficulty: "ADVANCED",
    subject: "GENERAL",
    brief: "An official weather warning, translated for an English-language news site in Egypt.",
    sourceText:
      "تهيب الهيئة العامة للأرصاد الجوية بالمواطنين توخي الحذر أثناء القيادة في الساعات الأولى من الصباح، نظرًا لتكوّن الشبورة المائية الكثيفة على الطرق الزراعية والصحراوية.",
    suggestions: [
      "The Egyptian Meteorological Authority is urging drivers to take care on the roads in the early morning, as thick fog is forming on agricultural and desert roads.",
      "The Egyptian Meteorological Authority has urged motorists to be careful when driving early in the morning because of dense fog on agricultural and desert roads.",
    ],
    choices: [
      {
        source: "تهيب … بالمواطنين",
        options: [
          {
            text: "is urging drivers",
            note: "«تهيب بـ» is formal Arabic officialese; English news uses “urge”. “Drivers” is who the warning is for.",
            noteAr: "«تهيب بـ» من لغة البيانات الرسمية العربية، والأخبار الإنجليزية تستخدم «urge». والسائقون (drivers) هم المقصودون بالتحذير.",
          },
          {
            text: "appeals to the citizens",
            note: "Word for word, and stiff: English news rarely addresses “the citizens”.",
            noteAr: "ترجمة كلمة بكلمة، وجامدة؛ فالأخبار الإنجليزية قلّما تخاطب «the citizens».",
            avoid: true,
          },
        ],
      },
      {
        source: "توخي الحذر",
        options: [{
          text: "to take care / to be careful",
          note: "A fixed formal pair in Arabic; plain words in English.",
          noteAr: "متلازمة رسمية ثابتة في العربية، تقابلها كلمات بسيطة في الإنجليزية.",
        }],
      },
      {
        source: "الشبورة المائية",
        options: [
          {
            text: "fog",
            note: "«الشبورة» is Egyptian for morning fog; «المائية» adds nothing in English.",
            noteAr: "«الشبورة» كلمة مصرية لضباب الصباح، و«المائية» لا تضيف شيئًا في الإنجليزية.",
          },
          {
            text: "water mist",
            note: "A literal rendering that sounds like a garden sprinkler.",
            noteAr: "ترجمة حرفية توحي برشاش ماء في حديقة.",
            avoid: true,
          },
        ],
      },
    ],
    keyTerms: [
      { source: "الهيئة العامة للأرصاد الجوية", accepted: ["Meteorological Authority", "weather authority", "Met Office"] },
      { source: "الشبورة المائية", accepted: ["fog", "mist"] },
      { source: "الطرق الزراعية والصحراوية", accepted: ["desert roads"] },
    ],
    technique: "Officialese and news register",
    estimatedMinutes: 7,
  },

  // ───────────── Literature ─────────────
  {
    slug: "little-boat",
    title: "The little boat",
    direction: "EN_AR",
    difficulty: "BEGINNER",
    subject: "LITERATURE",
    brief: "From a picture book for young children. Keep it simple and warm.",
    sourceText: "Every morning, the little boat waited by the river, hoping the old fisherman would come back.",
    suggestions: [
      "كان القارب الصغير ينتظر كل صباح عند النهر، يأمل أن يعود الصياد العجوز.",
      "كل صباح كان القارب الصغير ينتظر عند النهر، على أمل أن يعود الصياد العجوز.",
    ],
    choices: [
      {
        source: "Every morning, … waited",
        options: [
          {
            text: "كان … ينتظر كل صباح",
            note: "«كان» with a present verb is how Arabic tells a repeated habit in the past.",
            noteAr: "«كان» مع المضارع هي طريقة العربية في رواية عادة متكررة في الماضي.",
          },
          {
            text: "انتظر كل صباح",
            note: "Sounds like a single moment of waiting, not a daily habit.",
            noteAr: "توحي بلحظة انتظار واحدة، لا بعادة يومية.",
          },
        ],
      },
      {
        source: "hoping",
        options: [
          {
            text: "يأمل أن",
            note: "A circumstantial clause (حال) that runs on from the main verb.",
            noteAr: "جملة حالية تتصل بالفعل الرئيسي.",
          },
          {
            text: "على أمل أن",
            note: "A smooth prepositional phrase, just as natural.",
            noteAr: "شبه جملة سلسة، وطبيعية بالقدر نفسه.",
          },
        ],
      },
    ],
    keyTerms: [
      { source: "boat", accepted: ["القارب", "قارب", "المركب", "مركب", "الزورق"] },
      { source: "river", accepted: ["النهر", "نهر"] },
      { source: "fisherman", accepted: ["الصياد", "صياد"] },
    ],
    technique: "Habit in the past (كان + present)",
    estimatedMinutes: 3,
  },
  {
    slug: "grandmothers-stories",
    title: "Grandmother's stories",
    direction: "AR_EN",
    difficulty: "BEGINNER",
    subject: "LITERATURE",
    brief: "From a short memoir about childhood in Alexandria.",
    sourceText: "جلست جدتي قرب النافذة، تحكي لنا حكايات لا تنتهي عن أيام شبابها.",
    suggestions: [
      "My grandmother sat by the window, telling us endless stories about her younger days.",
      "My grandmother sat near the window and told us endless stories about the days of her youth.",
    ],
    choices: [
      {
        source: "تحكي لنا",
        options: [
          {
            text: "telling us",
            note: "The Arabic حال clause becomes an -ing participle in English.",
            noteAr: "تتحول جملة الحال العربية في الإنجليزية إلى اسم فاعل بصيغة -ing.",
          },
          {
            text: "and told us",
            note: "Two linked verbs: also natural.",
            noteAr: "فعلان معطوفان، وهذا طبيعي أيضًا.",
          },
        ],
      },
      {
        source: "حكايات لا تنتهي",
        options: [
          {
            text: "endless stories",
            note: "English packs the relative clause into one adjective.",
            noteAr: "تختزل الإنجليزية الجملة الموصولة في صفة واحدة.",
          },
          {
            text: "stories that do not end",
            note: "Correct but heavy, and loses the warmth.",
            noteAr: "صحيحة لكنها ثقيلة، وتُفقد العبارة دفأها.",
            avoid: true,
          },
        ],
      },
      {
        source: "أيام شبابها",
        options: [
          {
            text: "her younger days",
            note: "A natural English way to talk about someone's youth.",
            noteAr: "طريقة إنجليزية طبيعية للحديث عن شباب شخص ما.",
          },
          {
            text: "the days of her youth",
            note: "More literary, and fine in a memoir.",
            noteAr: "أكثر أدبية، ومناسبة في المذكرات.",
          },
        ],
      },
    ],
    keyTerms: [
      { source: "جدتي", accepted: ["grandmother", "grandma", "granny"] },
      { source: "النافذة", accepted: ["window"] },
      { source: "حكايات", accepted: ["stories", "tales"] },
    ],
    technique: "Participle clauses",
    estimatedMinutes: 3,
  },
  {
    slug: "folded-letter",
    title: "The folded letter",
    direction: "EN_AR",
    difficulty: "INTERMEDIATE",
    subject: "LITERATURE",
    brief: "From a contemporary short story. Keep the sense of quiet grief.",
    sourceText:
      "She folded the letter twice, as if making it smaller could make the news it carried easier to bear.",
    suggestions: [
      "طوت الرسالة مرتين، كأنّ تصغيرها قد يجعل الخبر الذي تحمله أهون على الاحتمال.",
      "طوت الرسالة مرتين، وكأنها تظن أن تصغيرها سيجعل ما تحمله من خبر أهون على الاحتمال.",
    ],
    choices: [
      {
        source: "as if",
        options: [
          {
            text: "كأنّ",
            note: "The Arabic particle for an imagined comparison.",
            noteAr: "«كأنّ» أداة التشبيه العربية للمقارنة المتخيَّلة.",
          },
          {
            text: "وكأنها تظن أن",
            note: "Spells out what she hopes; a little more explicit.",
            noteAr: "تصرّح بما تأمله، وهي أوضح بقليل.",
          },
        ],
      },
      {
        source: "easier to bear",
        options: [
          {
            text: "أهون على الاحتمال",
            note: "A literary collocation that keeps the sense of carrying a weight.",
            noteAr: "متلازمة أدبية تحتفظ بمعنى حمل الثقل.",
          },
          {
            text: "أسهل في التحمل",
            note: "Clear, but flatter.",
            noteAr: "واضحة، لكنها أبهت.",
          },
        ],
      },
      {
        source: "the news it carried",
        options: [{
          text: "الخبر الذي تحمله",
          note: "Keep «تحمل»: the letter carries the news as she carries the grief.",
          noteAr: "احتفظ بالفعل «تحمل»: فالرسالة تحمل الخبر كما تحمل هي الحزن.",
        }],
      },
    ],
    keyTerms: [
      { source: "folded", accepted: ["طوت", "طوَت", "ثنت"] },
      { source: "letter", accepted: ["الرسالة", "رسالة", "الخطاب"] },
      { source: "news", accepted: ["الخبر", "خبر", "الأخبار", "النبأ"] },
    ],
    technique: "Similes and comparison (كأنّ)",
    estimatedMinutes: 5,
  },
  {
    slug: "room-for-laughter",
    title: "Room for our laughter",
    direction: "AR_EN",
    difficulty: "INTERMEDIATE",
    subject: "LITERATURE",
    brief: "From a novel about a family in old Cairo. Keep the image.",
    sourceText: "لم يكن البيت كبيرًا، لكنه كان يتسع لضحكاتنا جميعًا.",
    suggestions: [
      "The house wasn't big, but it always had room for all our laughter.",
      "The house was not large, but there was room in it for all our laughter.",
    ],
    choices: [
      {
        source: "يتسع لـ",
        options: [
          {
            text: "had room for",
            note: "Keeps the image of space, which is the point of the line.",
            noteAr: "تحتفظ بصورة المكان، وهي جوهر السطر.",
          },
          {
            text: "was enough for",
            note: "Clear, but the picture of the house making room is lost.",
            noteAr: "واضحة، لكن صورة البيت الذي يفسح المكان تضيع.",
          },
        ],
      },
      {
        source: "ضحكاتنا",
        options: [
          {
            text: "our laughter",
            note: "English uses the uncountable noun; “our laughs” sounds odd here.",
            noteAr: "تستخدم الإنجليزية هنا الاسم غير المعدود، أما «our laughs» فتبدو غريبة.",
          },
          {
            text: "our laughs",
            note: "Count noun: casual, and wrong for this register.",
            noteAr: "اسم معدود: عامّي، وغير مناسب لهذا السجل.",
            avoid: true,
          },
        ],
      },
      {
        source: "كان",
        options: [{
          text: "always had",
          note: "“Always” makes the habitual sense of «كان يتسع» explicit.",
          noteAr: "كلمة «always» تصرّح بمعنى الاعتياد في «كان يتسع».",
        }],
      },
    ],
    keyTerms: [
      { source: "البيت", accepted: ["house", "home"] },
      { source: "يتسع", accepted: ["room for", "space for", "enough for"] },
      { source: "ضحكاتنا", accepted: ["laughter"] },
    ],
    technique: "Keeping a metaphor",
    estimatedMinutes: 4,
  },

  // ───────────── Media ─────────────
  {
    slug: "book-fair-opens",
    title: "The book fair opens",
    direction: "AR_EN",
    difficulty: "BEGINNER",
    subject: "MEDIA",
    brief: "A one-line news item for an English-language news site.",
    sourceText: "افتُتح أمس معرض القاهرة الدولي للكتاب بمشاركة أكثر من خمسين دولة.",
    suggestions: [
      "The Cairo International Book Fair opened yesterday, with more than fifty countries taking part.",
      "The Cairo International Book Fair opened yesterday with over fifty participating countries.",
    ],
    choices: [
      {
        source: "معرض القاهرة الدولي للكتاب",
        options: [
          {
            text: "the Cairo International Book Fair",
            note: "The fair's established English name, with capitals.",
            noteAr: "الاسم الإنجليزي المعتمد للمعرض، بالحروف الكبيرة.",
          },
          {
            text: "the international exhibition of Cairo for the book",
            note: "Word for word, and not its name.",
            noteAr: "ترجمة كلمة بكلمة، وليست اسمه.",
            avoid: true,
          },
        ],
      },
      {
        source: "افتُتح أمس",
        options: [{
          text: "opened yesterday",
          note: "English puts the subject first; “yesterday” follows the verb.",
          noteAr: "تقدّم الإنجليزية الفاعل، وتأتي «yesterday» بعد الفعل.",
        }],
      },
      {
        source: "بمشاركة",
        options: [
          {
            text: "with … taking part",
            note: "Turns the Arabic noun into a verb, as English prefers.",
            noteAr: "تحوّل المصدر العربي إلى فعل، كما تفضّل الإنجليزية.",
          },
          {
            text: "with the participation of",
            note: "Correct but heavy for a news line.",
            noteAr: "صحيحة لكنها ثقيلة على سطر إخباري.",
          },
        ],
      },
    ],
    keyTerms: [
      { source: "معرض القاهرة الدولي للكتاب", accepted: ["Cairo International Book Fair", "Cairo Book Fair"] },
      { source: "أمس", accepted: ["yesterday"] },
      { source: "دولة", accepted: ["countries", "nations"] },
    ],
    technique: "Word order in news",
    estimatedMinutes: 3,
  },
  {
    slug: "drought-warning",
    title: "Drought and food prices",
    direction: "EN_AR",
    difficulty: "ADVANCED",
    subject: "MEDIA",
    brief: "From a news analysis in an English-language paper, for an Arabic news website.",
    sourceText:
      "Analysts warn that the drought, now in its third year, could push food prices to record highs and fuel unrest across the region.",
    suggestions: [
      "يحذر محللون من أن الجفاف، الذي يدخل عامه الثالث، قد يدفع أسعار الغذاء إلى مستويات قياسية ويؤجج الاضطرابات في أنحاء المنطقة.",
      "يحذر محللون من أن موجة الجفاف التي تدخل عامها الثالث قد ترفع أسعار الغذاء إلى مستويات قياسية وتؤجج الاضطرابات في أنحاء المنطقة.",
    ],
    choices: [
      {
        source: "now in its third year",
        options: [
          {
            text: "الذي يدخل عامه الثالث",
            note: "The usual Arabic news phrasing for something that has lasted years.",
            noteAr: "الصياغة المعتادة في الأخبار العربية لما امتد سنوات.",
          },
          {
            text: "الآن في سنته الثالثة",
            note: "Word for word, and unidiomatic.",
            noteAr: "ترجمة كلمة بكلمة، وغير مألوفة.",
            avoid: true,
          },
        ],
      },
      {
        source: "record highs",
        options: [{
          text: "مستويات قياسية",
          note: "The fixed Arabic collocation for record levels.",
          noteAr: "المتلازمة العربية الثابتة للمستويات القياسية.",
        }],
      },
      {
        source: "fuel unrest",
        options: [
          {
            text: "يؤجج الاضطرابات",
            note: "Arabic has the same fire image: «أجّج» means to stoke a fire.",
            noteAr: "للعربية صورة النار نفسها: «أجّج» تعني أذكى النار.",
          },
          {
            text: "يزوّد الاضطرابات بالوقود",
            note: "Literal, and absurd in Arabic.",
            noteAr: "ترجمة حرفية، وعبثية في العربية.",
            avoid: true,
          },
        ],
      },
    ],
    keyTerms: [
      { source: "drought", accepted: ["الجفاف", "جفاف"] },
      { source: "food prices", accepted: ["أسعار الغذاء", "أسعار المواد الغذائية", "أسعار الأغذية"] },
      { source: "unrest", accepted: ["الاضطرابات", "اضطرابات", "القلاقل"] },
    ],
    technique: "Metaphor in news language",
    estimatedMinutes: 7,
  },
  {
    slug: "restraint-statement",
    title: "A call for restraint",
    direction: "AR_EN",
    difficulty: "ADVANCED",
    subject: "MEDIA",
    brief: "From a Foreign Ministry statement, for an English-language news agency.",
    sourceText:
      "أعربت الخارجية المصرية عن بالغ قلقها إزاء التصعيد الأخير، داعيةً جميع الأطراف إلى ضبط النفس وتغليب لغة الحوار.",
    suggestions: [
      "Egypt's Foreign Ministry expressed deep concern over the recent escalation and called on all parties to exercise restraint and give priority to dialogue.",
      "The Egyptian Foreign Ministry voiced deep concern about the latest escalation, urging all sides to exercise restraint and favour dialogue.",
    ],
    choices: [
      {
        source: "الخارجية المصرية",
        options: [
          {
            text: "Egypt's Foreign Ministry",
            note: "Arabic often names the ministry by its field alone; English needs the full name.",
            noteAr: "كثيرًا ما تسمّي العربية الوزارة بمجالها وحده، أما الإنجليزية فتحتاج إلى الاسم كاملًا.",
          },
          {
            text: "the Egyptian foreign",
            note: "An adjective with no noun: the Arabic shortening does not work in English.",
            noteAr: "صفة بلا موصوف: الاختصار العربي لا يصلح في الإنجليزية.",
            avoid: true,
          },
        ],
      },
      {
        source: "بالغ قلقها",
        options: [{
          text: "deep concern",
          note: "The fixed diplomatic collocation in English.",
          noteAr: "المتلازمة الدبلوماسية الثابتة في الإنجليزية.",
        }],
      },
      {
        source: "تغليب لغة الحوار",
        options: [
          {
            text: "give priority to dialogue",
            note: "Drops «لغة»: English diplomacy speaks of dialogue, not its language.",
            noteAr: "تحذف «لغة»: فالدبلوماسية الإنجليزية تتحدث عن الحوار لا عن لغته.",
          },
          {
            text: "make the language of dialogue prevail",
            note: "Literal, and sounds translated.",
            noteAr: "ترجمة حرفية يظهر عليها أثر الترجمة.",
            avoid: true,
          },
        ],
      },
    ],
    keyTerms: [
      { source: "الخارجية", accepted: ["Foreign Ministry", "Ministry of Foreign Affairs", "Foreign Affairs Ministry"] },
      { source: "التصعيد", accepted: ["escalation"] },
      { source: "ضبط النفس", accepted: ["restraint"] },
    ],
    technique: "Diplomatic formulae",
    estimatedMinutes: 7,
  },

  // ───────────── Business ─────────────
  {
    slug: "order-confirmation",
    title: "Your order is on its way",
    direction: "EN_AR",
    difficulty: "BEGINNER",
    subject: "BUSINESS",
    brief: "An automatic email from an online shop to its customers in Egypt.",
    sourceText: "Thank you for your order. Your parcel will arrive within three working days.",
    suggestions: [
      "شكرًا لطلبك. ستصلك الشحنة خلال ثلاثة أيام عمل.",
      "نشكرك على طلبك، وستصلك الشحنة في غضون ثلاثة أيام عمل.",
    ],
    choices: [
      {
        source: "Your parcel will arrive",
        options: [
          {
            text: "ستصلك الشحنة",
            note: "Addresses the customer directly, as Arabic shop emails do.",
            noteAr: "تخاطب العميل مباشرة، كما تفعل رسائل المتاجر العربية.",
          },
          {
            text: "سوف يصل طردك",
            note: "Correct; «طرد» is more postal, «شحنة» more online shopping.",
            noteAr: "صحيحة؛ و«طرد» أقرب إلى البريد، و«شحنة» أقرب إلى التسوق الإلكتروني.",
          },
        ],
      },
      {
        source: "working days",
        options: [
          {
            text: "أيام عمل",
            note: "The standard term; it excludes the weekend.",
            noteAr: "المصطلح المعتمد، ويستثني عطلة نهاية الأسبوع.",
          },
          {
            text: "أيام عاملة",
            note: "A literal calque that Arabic does not use.",
            noteAr: "محاكاة حرفية لا تستعملها العربية.",
            avoid: true,
          },
        ],
      },
    ],
    keyTerms: [
      { source: "order", accepted: ["طلبك", "طلب", "الطلب"] },
      { source: "parcel", accepted: ["الشحنة", "شحنة", "الطرد", "طردك", "طرد"] },
      { source: "working days", accepted: ["أيام عمل"] },
    ],
    technique: "Customer-service register",
    estimatedMinutes: 3,
  },
  {
    slug: "shareholders-meeting",
    title: "Annual shareholders' meeting",
    direction: "AR_EN",
    difficulty: "INTERMEDIATE",
    subject: "BUSINESS",
    brief: "A notice to shareholders, translated for the company's English website.",
    sourceText:
      "يسرّنا إبلاغكم بأن الاجتماع السنوي للمساهمين سيُعقد يوم الأحد الموافق ١٥ مارس في مقر الشركة الرئيسي.",
    suggestions: [
      "We are pleased to inform you that the Annual General Meeting of shareholders will be held on Sunday, 15 March, at the company's head office.",
      "We are pleased to announce that the annual shareholders' meeting will be held on Sunday 15 March at the company's headquarters.",
    ],
    choices: [
      {
        source: "يسرّنا إبلاغكم",
        options: [{
          text: "We are pleased to inform you",
          note: "The matching formula in formal English correspondence.",
          noteAr: "الصيغة المقابلة في المراسلات الإنجليزية الرسمية.",
        }],
      },
      {
        source: "الاجتماع السنوي للمساهمين",
        options: [
          {
            text: "the Annual General Meeting (AGM)",
            note: "The established British company term.",
            noteAr: "المصطلح البريطاني المعتمد في الشركات.",
          },
          {
            text: "the annual shareholders' meeting",
            note: "Plainer, and common in American English.",
            noteAr: "أبسط، وشائع في الإنجليزية الأمريكية.",
          },
        ],
      },
      {
        source: "يوم الأحد الموافق ١٥ مارس",
        options: [
          {
            text: "on Sunday, 15 March",
            note: "English needs no word for «الموافق», which only links the day to the date.",
            noteAr: "لا تحتاج الإنجليزية إلى كلمة تقابل «الموافق»، فهي تربط اليوم بالتاريخ فحسب.",
          },
          {
            text: "on Sunday corresponding to 15 March",
            note: "A literal rendering of «الموافق».",
            noteAr: "ترجمة حرفية لكلمة «الموافق».",
            avoid: true,
          },
        ],
      },
    ],
    keyTerms: [
      { source: "المساهمين", accepted: ["shareholders", "stockholders"] },
      { source: "سيُعقد", accepted: ["will be held", "will take place"] },
      { source: "مقر الشركة الرئيسي", accepted: ["head office", "headquarters"] },
    ],
    technique: "Formal correspondence formulae",
    estimatedMinutes: 5,
  },
  {
    slug: "governing-law-clause",
    title: "Governing law",
    direction: "EN_AR",
    difficulty: "ADVANCED",
    subject: "BUSINESS",
    brief: "A clause from a distribution agreement. Follow Arabic legal drafting conventions.",
    sourceText:
      "This Agreement shall be governed by and construed in accordance with the laws of the Arab Republic of Egypt, and any dispute arising hereunder shall be referred to the competent courts of Cairo.",
    suggestions: [
      "يخضع هذا العقد لقوانين جمهورية مصر العربية ويُفسَّر وفقًا لها، ويُحال أي نزاع ينشأ عنه إلى المحاكم المختصة بالقاهرة.",
      "يخضع هذا العقد لأحكام قوانين جمهورية مصر العربية ويُفسَّر طبقًا لها، وتختص محاكم القاهرة بنظر أي نزاع ينشأ عنه.",
    ],
    choices: [
      {
        source: "shall be governed by",
        options: [
          {
            text: "يخضع لـ",
            note: "Arabic contracts use the present tense for obligations; there is no word for “shall”.",
            noteAr: "تستخدم العقود العربية المضارع للتعبير عن الالتزام، ولا مقابل فيها لكلمة «shall».",
          },
          {
            text: "سوف يكون محكومًا بـ",
            note: "Renders “shall” as future tense: a common learner error.",
            noteAr: "تنقل «shall» بصيغة المستقبل، وهذا خطأ شائع لدى المتعلمين.",
            avoid: true,
          },
        ],
      },
      {
        source: "governed by and construed in accordance with",
        options: [{
          text: "يخضع لـ… ويُفسَّر وفقًا لها",
          note: "Keep both verbs: each has its own legal effect.",
          noteAr: "احتفظ بالفعلين، فلكل منهما أثره القانوني.",
        }],
      },
      {
        source: "arising hereunder",
        options: [
          {
            text: "ينشأ عنه",
            note: "«عنه» refers back to the contract, replacing the archaic “hereunder”.",
            noteAr: "يعود الضمير في «عنه» على العقد، فيغني عن الكلمة القديمة «hereunder».",
          },
          {
            text: "الناشئ تحت هذا",
            note: "A calque of “here-under”.",
            noteAr: "محاكاة حرفية لكلمة «here-under».",
            avoid: true,
          },
        ],
      },
    ],
    keyTerms: [
      { source: "Agreement", accepted: ["العقد", "الاتفاقية", "الاتفاق"] },
      { source: "construed", accepted: ["يُفسَّر", "يفسر", "تفسير"] },
      { source: "competent courts", accepted: ["المحاكم المختصة", "محاكم القاهرة"] },
    ],
    technique: "Legal drafting conventions",
    estimatedMinutes: 8,
  },

  // ───────────── Academic ─────────────
  {
    slug: "attendance-rule",
    title: "Attendance rule",
    direction: "EN_AR",
    difficulty: "BEGINNER",
    subject: "ACADEMIC",
    brief: "A line from a course handbook given to first-year students.",
    sourceText: "Students must attend at least eighty percent of lectures to sit the final exam.",
    suggestions: [
      "يجب على الطلاب حضور ثمانين في المئة من المحاضرات على الأقل لدخول الامتحان النهائي.",
      "يجب على الطالب حضور ٨٠٪ من المحاضرات على الأقل حتى يحق له دخول الامتحان النهائي.",
    ],
    choices: [
      {
        source: "must",
        options: [
          {
            text: "يجب على",
            note: "The standard way to express a rule.",
            noteAr: "الطريقة المعتادة للتعبير عن قاعدة.",
          },
          {
            text: "يتعين على",
            note: "More formal, and common in regulations.",
            noteAr: "أكثر رسمية، وشائعة في اللوائح.",
          },
        ],
      },
      {
        source: "sit the final exam",
        options: [
          {
            text: "دخول الامتحان النهائي",
            note: "The usual Egyptian university phrase.",
            noteAr: "العبارة المعتادة في الجامعات المصرية.",
          },
          {
            text: "الجلوس للامتحان",
            note: "Formal, but correct in Arabic too.",
            noteAr: "رسمية، لكنها صحيحة في العربية أيضًا.",
          },
          {
            text: "يجلس على الامتحان",
            note: "A literal calque of “sit”.",
            noteAr: "محاكاة حرفية للفعل «sit».",
            avoid: true,
          },
        ],
      },
    ],
    keyTerms: [
      { source: "attend", accepted: ["حضور", "يحضر", "يحضروا"] },
      { source: "lectures", accepted: ["المحاضرات", "محاضرات"] },
      { source: "final exam", accepted: ["الامتحان النهائي", "الاختبار النهائي"] },
    ],
    technique: "Expressing obligation",
    estimatedMinutes: 3,
  },
  {
    slug: "sleep-and-achievement",
    title: "Sleep and grades",
    direction: "AR_EN",
    difficulty: "INTERMEDIATE",
    subject: "ACADEMIC",
    brief: "The first sentence of a research abstract, for an English-language journal.",
    sourceText:
      "تهدف هذه الدراسة إلى استكشاف العلاقة بين عدد ساعات النوم والتحصيل الدراسي لدى طلاب المرحلة الجامعية.",
    suggestions: [
      "This study aims to explore the relationship between the number of hours of sleep and academic achievement among undergraduate students.",
      "This study explores the relationship between hours of sleep and academic achievement in undergraduate students.",
    ],
    choices: [
      {
        source: "تهدف هذه الدراسة إلى",
        options: [
          {
            text: "This study aims to",
            note: "The standard opening of an English abstract.",
            noteAr: "الافتتاحية المعتادة لملخص البحث بالإنجليزية.",
          },
          {
            text: "This study explores",
            note: "Shorter and more direct, as many journals prefer.",
            noteAr: "أقصر وأكثر مباشرة، كما تفضّل مجلات كثيرة.",
          },
        ],
      },
      {
        source: "التحصيل الدراسي",
        options: [
          {
            text: "academic achievement",
            note: "The established term in educational research.",
            noteAr: "المصطلح المستقر في البحوث التربوية.",
          },
          {
            text: "study collection",
            note: "«تحصيل» also means collecting money: a false lead.",
            noteAr: "«تحصيل» تعني أيضًا جمع المال، فهي تقود إلى معنى خاطئ.",
            avoid: true,
          },
        ],
      },
      {
        source: "طلاب المرحلة الجامعية",
        options: [{
          text: "undergraduate students",
          note: "One English term replaces the Arabic phrase “students of the university stage”.",
          noteAr: "مصطلح إنجليزي واحد يحل محل العبارة العربية «طلاب المرحلة الجامعية».",
        }],
      },
    ],
    keyTerms: [
      { source: "الدراسة", accepted: ["study", "research", "paper"] },
      { source: "التحصيل الدراسي", accepted: ["academic achievement", "academic performance"] },
      { source: "طلاب المرحلة الجامعية", accepted: ["undergraduate", "university students"] },
    ],
    technique: "Academic register",
    estimatedMinutes: 5,
  },
  {
    slug: "study-limitations",
    title: "Limitations of the study",
    direction: "EN_AR",
    difficulty: "ADVANCED",
    subject: "ACADEMIC",
    brief: "From the discussion section of a psychology paper, for an Arabic journal.",
    sourceText:
      "While the findings are broadly consistent with previous research, the small sample size limits the extent to which they can be generalised to the wider population.",
    suggestions: [
      "ومع أن النتائج تتفق إلى حد كبير مع الدراسات السابقة، فإن صغر حجم العينة يحد من إمكانية تعميمها على المجتمع الأوسع.",
      "ورغم أن النتائج تتسق عمومًا مع الدراسات السابقة، فإن صغر حجم العينة يقلل من إمكانية تعميمها على المجتمع الأوسع.",
    ],
    choices: [
      {
        source: "While …, …",
        options: [
          {
            text: "ومع أن…، فإن…",
            note: "The Arabic concessive pair: «فإن» introduces the main clause.",
            noteAr: "زوج الاستدراك في العربية: «فإن» تفتتح الجملة الرئيسية.",
          },
          {
            text: "بينما…",
            note: "«بينما» suggests time or contrast between two facts, not a concession here.",
            noteAr: "«بينما» توحي بالتزامن أو بالمقابلة بين حقيقتين، لا بالاستدراك المقصود هنا.",
          },
        ],
      },
      {
        source: "limits the extent to which they can be generalised",
        options: [
          {
            text: "يحد من إمكانية تعميمها",
            note: "Turns “the extent to which” into a noun phrase, as academic Arabic prefers.",
            noteAr: "تحوّل «the extent to which» إلى مركب اسمي، كما تفضّل العربية الأكاديمية.",
          },
          {
            text: "يحد من المدى الذي يمكن به تعميمها",
            note: "Follows the English structure and is hard to read.",
            noteAr: "تتبع البنية الإنجليزية، فيصعب فهمها.",
            avoid: true,
          },
        ],
      },
      {
        source: "the wider population",
        options: [{
          text: "المجتمع الأوسع",
          note: "In statistics, «المجتمع» (or «مجتمع الدراسة») is the population, not «السكان».",
          noteAr: "في الإحصاء، «المجتمع» (أو «مجتمع الدراسة») هو population، لا «السكان».",
        }],
      },
    ],
    keyTerms: [
      { source: "findings", accepted: ["النتائج", "نتائج"] },
      { source: "sample size", accepted: ["حجم العينة"] },
      { source: "generalised", accepted: ["تعميم", "تعميمها"] },
    ],
    technique: "Hedging and concession",
    estimatedMinutes: 7,
  },
  {
    slug: "historical-dimension",
    title: "The missing history",
    direction: "AR_EN",
    difficulty: "ADVANCED",
    subject: "ACADEMIC",
    brief: "From a critical review in a humanities journal, for English-speaking readers.",
    sourceText:
      "وعلى الرغم من وجاهة هذا الطرح، فإنه يغفل البعد التاريخي للظاهرة، وهو ما يستدعي إعادة النظر في مقدماته.",
    suggestions: [
      "Although this argument is persuasive, it overlooks the historical dimension of the phenomenon, which calls for a reassessment of its premises.",
      "Persuasive as this argument is, it ignores the historical dimension of the phenomenon, and its premises therefore need to be reconsidered.",
    ],
    choices: [
      {
        source: "وعلى الرغم من… فإنه",
        options: [
          {
            text: "Although…, it",
            note: "English needs one connective, not two: drop the equivalent of «فإن».",
            noteAr: "تحتاج الإنجليزية إلى أداة ربط واحدة لا اثنتين، فاحذف ما يقابل «فإن».",
          },
          {
            text: "Despite…, but it",
            note: "Two connectives, as in Arabic: wrong in English.",
            noteAr: "أداتا ربط كما في العربية، وهذا خطأ في الإنجليزية.",
            avoid: true,
          },
        ],
      },
      {
        source: "وجاهة هذا الطرح",
        options: [
          {
            text: "this argument is persuasive",
            note: "«وجاهة» praises an argument's soundness; «الطرح» is the argument put forward.",
            noteAr: "«وجاهة» ثناء على متانة الحجة، و«الطرح» هو الرأي المطروح.",
          },
        ],
      },
      {
        source: "وهو ما يستدعي",
        options: [
          {
            text: "which calls for",
            note: "A relative clause that keeps the link to the whole previous point.",
            noteAr: "جملة موصولة تحتفظ بالصلة بالفكرة السابقة كلها.",
          },
          {
            text: "and … therefore need to",
            note: "Restructures, making the consequence explicit.",
            noteAr: "إعادة بناء تصرّح بالنتيجة.",
          },
        ],
      },
    ],
    keyTerms: [
      { source: "الطرح", accepted: ["argument", "thesis", "proposition"] },
      { source: "البعد التاريخي", accepted: ["historical dimension", "historical aspect"] },
      { source: "مقدماته", accepted: ["premises", "assumptions"] },
    ],
    technique: "Connectives in argument",
    estimatedMinutes: 8,
  },

  // ───────────── Scientific ─────────────
  {
    slug: "plants-need-sunlight",
    title: "What plants need",
    direction: "EN_AR",
    difficulty: "BEGINNER",
    subject: "SCIENTIFIC",
    brief: "From a primary-school science book.",
    sourceText: "Plants need sunlight, water and air to make their own food.",
    suggestions: [
      "تحتاج النباتات إلى ضوء الشمس والماء والهواء لتصنع غذاءها بنفسها.",
      "تحتاج النباتات إلى ضوء الشمس والماء والهواء كي تصنع غذاءها بنفسها.",
    ],
    choices: [
      {
        source: "sunlight, water and air",
        options: [
          {
            text: "ضوء الشمس والماء والهواء",
            note: "Arabic repeats «و» before every item in a list.",
            noteAr: "تكرر العربية الواو قبل كل عنصر في القائمة.",
          },
          {
            text: "…، الماء والهواء",
            note: "Copies the English comma and drops a «و»: avoid it in Arabic.",
            noteAr: "تنقل الفاصلة الإنجليزية وتُسقط واوًا، فتجنّبها في العربية.",
            avoid: true,
          },
        ],
      },
      {
        source: "their own food",
        options: [{
          text: "غذاءها بنفسها",
          note: "«بنفسها» carries “own”: the plants make it themselves.",
          noteAr: "«بنفسها» تؤدي معنى «own»: فالنباتات تصنع غذاءها بنفسها.",
        }],
      },
    ],
    keyTerms: [
      { source: "Plants", accepted: ["النباتات", "نباتات", "النبات"] },
      { source: "sunlight", accepted: ["ضوء الشمس", "أشعة الشمس"] },
      { source: "food", accepted: ["غذاء", "طعام"] },
    ],
    technique: "Lists and conjunctions",
    estimatedMinutes: 2,
  },
  {
    slug: "body-water",
    title: "How much of us is water?",
    direction: "AR_EN",
    difficulty: "BEGINNER",
    subject: "SCIENTIFIC",
    brief: "A fact box in a children's science magazine.",
    sourceText: "يتكوّن جسم الإنسان من نحو ستين في المئة من الماء.",
    suggestions: ["The human body is about sixty percent water.", "The human body is made up of around sixty percent water."],
    choices: [
      {
        source: "يتكوّن … من",
        options: [
          {
            text: "is",
            note: "English can simply say what the body “is”.",
            noteAr: "يكفي في الإنجليزية أن تقول إن الجسم «is» ماء بنسبة كذا.",
          },
          {
            text: "is made up of",
            note: "Closer to the Arabic, and also natural.",
            noteAr: "أقرب إلى العربية، وطبيعية أيضًا.",
          },
          {
            text: "is formed from",
            note: "Suggests how it was made, not what it contains.",
            noteAr: "توحي بطريقة التكوين، لا بما يحتويه الجسم.",
            avoid: true,
          },
        ],
      },
      {
        source: "نحو",
        options: [{
          text: "about / around",
          note: "«نحو» before a number means approximately.",
          noteAr: "«نحو» قبل العدد تعني «تقريبًا».",
        }],
      },
    ],
    keyTerms: [
      { source: "جسم الإنسان", accepted: ["human body"] },
      { source: "ستين في المئة", accepted: ["sixty percent", "60%", "60 percent", "sixty per cent"] },
      { source: "الماء", accepted: ["water"] },
    ],
    technique: "Plain scientific statements",
    estimatedMinutes: 2,
  },
  {
    slug: "coral-reefs",
    title: "Coral reefs under threat",
    direction: "AR_EN",
    difficulty: "INTERMEDIATE",
    subject: "SCIENTIFIC",
    brief: "From an environmental report about the Red Sea, for an international audience.",
    sourceText:
      "تُعدّ الشعاب المرجانية من أكثر النظم البيئية تنوعًا على كوكب الأرض، غير أنها مهددة بفعل ارتفاع درجة حرارة المحيطات.",
    suggestions: [
      "Coral reefs are among the most diverse ecosystems on Earth, but they are threatened by rising ocean temperatures.",
      "Coral reefs are one of the most diverse ecosystems on the planet, yet rising ocean temperatures are putting them at risk.",
    ],
    choices: [
      {
        source: "تُعدّ … من أكثر",
        options: [
          {
            text: "are among the most",
            note: "«تُعدّ من» does not need “are considered”: English states it directly.",
            noteAr: "«تُعدّ من» لا تحتاج إلى «are considered»، فالإنجليزية تقرر المعنى مباشرة.",
          },
          {
            text: "are considered from the most",
            note: "A word-for-word error with «من».",
            noteAr: "خطأ في نقل «من» كلمة بكلمة.",
            avoid: true,
          },
        ],
      },
      {
        source: "كوكب الأرض",
        options: [{
          text: "Earth / the planet",
          note: "English rarely says “the planet Earth” in this kind of sentence.",
          noteAr: "قلّما تقول الإنجليزية «the planet Earth» في جملة كهذه.",
        }],
      },
      {
        source: "بفعل ارتفاع درجة حرارة المحيطات",
        options: [
          {
            text: "by rising ocean temperatures",
            note: "The Arabic noun phrase becomes a participle and a compound noun.",
            noteAr: "تتحول سلسلة الأسماء العربية إلى اسم فاعل واسم مركب.",
          },
          {
            text: "by the rise of the temperature of the oceans",
            note: "Keeps every Arabic noun, and is heavy.",
            noteAr: "تحتفظ بكل الأسماء العربية، فتثقل الجملة.",
            avoid: true,
          },
        ],
      },
    ],
    keyTerms: [
      { source: "الشعاب المرجانية", accepted: ["coral reefs", "coral reef"] },
      { source: "النظم البيئية", accepted: ["ecosystems", "ecosystem"] },
      { source: "درجة حرارة المحيطات", accepted: ["ocean temperatures", "ocean temperature", "sea temperatures"] },
    ],
    technique: "Compressing noun phrases",
    estimatedMinutes: 5,
  },
  {
    slug: "antibiotic-resistance",
    title: "Antibiotic resistance",
    direction: "EN_AR",
    difficulty: "ADVANCED",
    subject: "SCIENTIFIC",
    brief: "From a public-health factsheet, for an Arabic medical website.",
    sourceText:
      "Antibiotic resistance occurs when bacteria evolve mechanisms that allow them to survive exposure to the drugs designed to kill them.",
    suggestions: [
      "تحدث مقاومة المضادات الحيوية عندما تطوّر البكتيريا آليات تمكّنها من النجاة عند تعرّضها للأدوية المصممة للقضاء عليها.",
      "تنشأ مقاومة المضادات الحيوية حين تطوّر البكتيريا آليات تتيح لها البقاء بعد تعرضها للأدوية التي صُممت للقضاء عليها.",
    ],
    choices: [
      {
        source: "Antibiotic resistance",
        options: [{
          text: "مقاومة المضادات الحيوية",
          note: "The established term: resistance to antibiotics, not resistant antibiotics.",
          noteAr: "المصطلح المعتمد: مقاومة البكتيريا للمضادات الحيوية، لا مضادات حيوية مقاوِمة.",
        }],
      },
      {
        source: "evolve mechanisms",
        options: [
          {
            text: "تطوّر آليات",
            note: "«طوّر» works for both biological evolution and development.",
            noteAr: "الفعل «طوّر» يصلح للتطور الأحيائي وللتطوير معًا.",
          },
          {
            text: "تتطور آليات",
            note: "Makes the mechanisms evolve by themselves; the bacteria develop them.",
            noteAr: "تجعل الآليات تتطور من تلقاء نفسها، والصواب أن البكتيريا هي التي تطوّرها.",
            avoid: true,
          },
        ],
      },
      {
        source: "designed to kill them",
        options: [
          {
            text: "المصممة للقضاء عليها",
            note: "«القضاء على» is the usual medical phrase for killing microbes.",
            noteAr: "«القضاء على» هي العبارة الطبية المعتادة لقتل الميكروبات.",
          },
          {
            text: "المصممة لقتلها",
            note: "Correct, but sounds violent in a factsheet.",
            noteAr: "صحيحة، لكنها تبدو عنيفة في نشرة توعية.",
          },
        ],
      },
    ],
    keyTerms: [
      { source: "Antibiotic resistance", accepted: ["مقاومة المضادات الحيوية"] },
      { source: "bacteria", accepted: ["البكتيريا", "بكتيريا", "الجراثيم"] },
      { source: "mechanisms", accepted: ["آليات", "الآليات"] },
    ],
    technique: "Medical terminology",
    estimatedMinutes: 7,
  },

  // ───────────── Cultural ─────────────
  {
    slug: "ramadan-greeting",
    title: "A Ramadan greeting",
    direction: "AR_EN",
    difficulty: "BEGINNER",
    subject: "CULTURAL",
    brief: "A message from an Egyptian company to its international clients.",
    sourceText: "كل عام وأنتم بخير، ونتمنى لكم شهرًا كريمًا مليئًا بالخير والبركات.",
    suggestions: [
      "Ramadan Kareem! We wish you a blessed month full of goodness and joy.",
      "Ramadan Kareem! We wish you a generous and blessed month, full of goodness.",
    ],
    choices: [
      {
        source: "كل عام وأنتم بخير",
        options: [
          {
            text: "Ramadan Kareem!",
            note: "A greeting known to many English speakers, and it names the occasion.",
            noteAr: "تحية يعرفها كثير من المتحدثين بالإنجليزية، وتسمّي المناسبة.",
          },
          {
            text: "Every year and you are well",
            note: "Word for word, and meaningless in English.",
            noteAr: "ترجمة كلمة بكلمة، بلا معنى في الإنجليزية.",
            avoid: true,
          },
          {
            text: "Season's greetings",
            note: "A Christmas formula: wrong occasion.",
            noteAr: "صيغة خاصة بعيد الميلاد: مناسبة خاطئة.",
          },
        ],
      },
      {
        source: "البركات",
        options: [{
          text: "joy / blessings",
          note: "“Blessings” is close; “joy” keeps it warm for a business audience.",
          noteAr: "كلمة «blessings» قريبة، و«joy» تحتفظ بالدفء أمام جمهور من عالم الأعمال.",
        }],
      },
    ],
    keyTerms: [
      { source: "كل عام وأنتم بخير", accepted: ["Ramadan Kareem", "Ramadan Mubarak", "happy Ramadan"] },
      { source: "نتمنى لكم", accepted: ["we wish you"] },
      { source: "شهرًا كريمًا", accepted: ["blessed month", "generous month"] },
    ],
    technique: "Greeting formulae",
    estimatedMinutes: 3,
  },
  {
    slug: "potluck-invitation",
    title: "A potluck invitation",
    direction: "EN_AR",
    difficulty: "INTERMEDIATE",
    subject: "CULTURAL",
    brief: "A message from a British colleague to Egyptian co-workers. The custom is unfamiliar to many readers.",
    sourceText: "We're having a potluck on Saturday, so bring a dish to share. Anything goes!",
    suggestions: [
      "سنقيم يوم السبت عزومة جماعية يحضر فيها كل شخص طبقًا من إعداده لنتشاركه جميعًا، وأي طبق مرحب به!",
      "سنقيم يوم السبت عزومة جماعية يُحضر فيها كل واحد طبقًا لنتشاركه، وكل الأطباق مرحب بها!",
    ],
    choices: [
      {
        source: "potluck",
        options: [
          {
            text: "عزومة جماعية يحضر فيها كل شخص طبقًا",
            note: "Expansion: explains the custom, which has no one-word Arabic name.",
            noteAr: "توسيع: يشرح العادة، فليس لها اسم عربي من كلمة واحدة.",
          },
          {
            text: "بوتلاك",
            note: "Transliteration alone leaves most readers guessing.",
            noteAr: "النقل الصوتي وحده يترك أكثر القراء حائرين.",
            avoid: true,
          },
        ],
      },
      {
        source: "Anything goes!",
        options: [
          {
            text: "وأي طبق مرحب به!",
            note: "Keeps the relaxed, welcoming tone.",
            noteAr: "تحتفظ بالنبرة المرحِّبة غير المتكلفة.",
          },
          {
            text: "أي شيء يذهب!",
            note: "A literal rendering that makes no sense.",
            noteAr: "ترجمة حرفية لا معنى لها.",
            avoid: true,
          },
        ],
      },
    ],
    keyTerms: [
      { source: "Saturday", accepted: ["السبت"] },
      { source: "dish", accepted: ["طبق", "طبقًا", "أكلة"] },
      { source: "share", accepted: ["نتشارك", "نتقاسم", "مشاركة"] },
    ],
    technique: "Expansion for culture-bound terms",
    estimatedMinutes: 5,
  },
  {
    slug: "thanksgiving-minefield",
    title: "Dinner with the in-laws",
    direction: "EN_AR",
    difficulty: "ADVANCED",
    subject: "CULTURAL",
    brief: "From an American humour column, for an Arabic lifestyle magazine. Keep it funny.",
    sourceText:
      "Thanksgiving dinner at my in-laws' is a minefield: one wrong word about politics and the turkey goes cold while everyone argues.",
    suggestions: [
      "عشاء عيد الشكر في بيت أهل زوجتي حقل ألغام: كلمة واحدة في غير محلها عن السياسة، فيبرد الديك الرومي والجميع يتجادلون.",
      "عشاء عيد الشكر عند أهل زوجتي أشبه بحقل ألغام: يكفي أن تزل بكلمة عن السياسة حتى يبرد الديك الرومي بينما يتجادل الجميع.",
    ],
    choices: [
      {
        source: "Thanksgiving",
        options: [
          {
            text: "عيد الشكر",
            note: "The established Arabic name; readers of a lifestyle magazine will know it.",
            noteAr: "الاسم العربي المعتمد، وقرّاء مجلة عن أسلوب الحياة يعرفونه.",
          },
          {
            text: "عيد الشكر الأمريكي",
            note: "Adds “American” for readers who may not know the holiday.",
            noteAr: "تضيف «الأمريكي» للقراء الذين قد لا يعرفون المناسبة.",
          },
        ],
      },
      {
        source: "my in-laws'",
        options: [
          {
            text: "أهل زوجتي / أهل زوجي",
            note: "Arabic must say whose family: check the writer's gender in the column.",
            noteAr: "لا بد أن تحدد العربية أهل مَن؛ فتحقق من جنس كاتب العمود.",
          },
          {
            text: "أصهاري",
            note: "Correct, but formal for a humour column.",
            noteAr: "صحيحة، لكنها رسمية على عمود ساخر.",
          },
        ],
      },
      {
        source: "a minefield",
        options: [
          {
            text: "حقل ألغام",
            note: "The metaphor exists in Arabic, so keep it.",
            noteAr: "الاستعارة موجودة في العربية، فاحتفظ بها.",
          },
          {
            text: "موقف صعب",
            note: "Neutralises the image and loses the humour.",
            noteAr: "تحيّد الصورة وتُضيع الطرافة.",
            avoid: true,
          },
        ],
      },
    ],
    keyTerms: [
      { source: "Thanksgiving", accepted: ["عيد الشكر"] },
      { source: "minefield", accepted: ["حقل ألغام"] },
      { source: "turkey", accepted: ["الديك الرومي", "ديك رومي"] },
    ],
    technique: "Humour and culture-bound references",
    estimatedMinutes: 7,
  },
  {
    slug: "henna-night",
    title: "The henna night",
    direction: "AR_EN",
    difficulty: "ADVANCED",
    subject: "CULTURAL",
    brief: "From a novel about a Nubian wedding, for English-speaking readers.",
    sourceText:
      "وفي ليلة الحنّة، اجتمعت نساء العائلة حول العروس يغنّين الأغاني الشعبية، وتعالت الزغاريد حتى ساعة متأخرة من الليل.",
    suggestions: [
      "On the henna night, the women of the family gathered around the bride, singing folk songs, and the ululations rose until late into the night.",
      "On the night of the henna, the women of the family gathered around the bride to sing folk songs, and their ululations rang out until late at night.",
    ],
    choices: [
      {
        source: "ليلة الحنّة",
        options: [
          {
            text: "the henna night",
            note: "The established English name for the pre-wedding celebration.",
            noteAr: "الاسم الإنجليزي المستقر للاحتفال الذي يسبق العرس.",
          },
          {
            text: "the night of the henna",
            note: "Also used; a little more literary.",
            noteAr: "مستخدم أيضًا، وأكثر أدبية بقليل.",
          },
        ],
      },
      {
        source: "الزغاريد",
        options: [
          {
            text: "ululations",
            note: "The English word for this cry of joy; some translators add “joyful”.",
            noteAr: "الكلمة الإنجليزية لصيحة الفرح هذه، ويضيف بعض المترجمين «joyful».",
          },
          {
            text: "shouts",
            note: "Loses the specific, festive sound.",
            noteAr: "تُضيع الصوت الاحتفالي المميز.",
            avoid: true,
          },
        ],
      },
      {
        source: "تعالت",
        options: [{
          text: "rose / rang out",
          note: "Both keep the sense of the sound growing louder.",
          noteAr: "كلاهما يحتفظ بمعنى ارتفاع الصوت شيئًا فشيئًا.",
        }],
      },
    ],
    keyTerms: [
      { source: "ليلة الحنّة", accepted: ["henna night", "night of the henna", "henna party"] },
      { source: "العروس", accepted: ["bride"] },
      { source: "الزغاريد", accepted: ["ululation", "ululations", "zaghareet"] },
    ],
    technique: "Culture-bound terms",
    estimatedMinutes: 7,
  },
];
