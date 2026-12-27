import type { KeyTerm, TranslationChoice } from "@/lib/content-types";
import { moreExercises } from "./exercises-more";
import { thirdExercises } from "./exercises-third";

export type ExerciseSeed = {
  slug: string;
  title: string;
  direction: "EN_AR" | "AR_EN";
  difficulty: "BEGINNER" | "INTERMEDIATE" | "ADVANCED";
  subject: "GENERAL" | "LITERATURE" | "MEDIA" | "BUSINESS" | "ACADEMIC" | "SCIENTIFIC" | "CULTURAL";
  brief: string;
  sourceText: string;
  suggestions: string[];
  choices: TranslationChoice[];
  keyTerms: KeyTerm[];
  technique: string;
  estimatedMinutes: number;
};

const firstExercises: ExerciseSeed[] = [
  // ───────────── General ─────────────
  {
    slug: "library-opening-hours",
    title: "Library opening hours",
    direction: "EN_AR",
    difficulty: "BEGINNER",
    subject: "GENERAL",
    brief: "A notice on the door of a university library. Readers are students.",
    sourceText:
      "The library opens at nine in the morning. Students can borrow up to five books at a time.",
    suggestions: [
      "تفتح المكتبة أبوابها في التاسعة صباحًا، ويمكن للطلاب استعارة ما يصل إلى خمسة كتب في المرة الواحدة.",
      "تُفتح المكتبة في الساعة التاسعة صباحًا، ويحق للطالب استعارة خمسة كتب كحدٍّ أقصى في كل مرة.",
    ],
    choices: [
      {
        source: "opens",
        options: [
          {
            text: "تفتح أبوابها",
            note: "Idiomatic for institutions and shops. Arabic often expands a bare verb this way.",
            noteAr: "صياغة مألوفة مع المؤسسات والمتاجر؛ فكثيرًا ما توسّع العربية الفعل المجرد على هذا النحو.",
          },
          {
            text: "تُفتح",
            note: "Correct and shorter, but the passive sounds flatter on a public notice.",
            noteAr: "صحيحة وأقصر، لكن المبني للمجهول يبدو باهتًا في إعلان عام.",
          },
        ],
      },
      {
        source: "up to five books",
        options: [
          {
            text: "ما يصل إلى خمسة كتب",
            note: "Close to the English structure and natural in Arabic.",
            noteAr: "قريبة من بنية الجملة الإنجليزية، وطبيعية في العربية.",
          },
          {
            text: "خمسة كتب كحدٍّ أقصى",
            note: "Common on official notices; states the limit explicitly.",
            noteAr: "شائعة في الإعلانات الرسمية، وتصرّح بالحد الأقصى.",
          },
        ],
      },
      {
        source: "Two sentences",
        options: [
          {
            text: "…صباحًا، ويمكن…",
            note: "Arabic prefers to link related sentences with و rather than stop with a full stop.",
            noteAr: "تفضّل العربية ربط الجمل المترابطة بالواو بدلًا من الفصل بينها بنقطة.",
          },
        ],
      },
    ],
    keyTerms: [
      { source: "library", accepted: ["المكتبة", "مكتبة"] },
      { source: "borrow", accepted: ["استعارة", "يستعير", "يستعيروا", "يستعيرون", "تستعير"] },
      { source: "students", accepted: ["الطلاب", "طلاب", "الطلبة", "الطالب", "طالب"] },
    ],
    technique: "Sentence linking",
    estimatedMinutes: 3,
  },
  {
    slug: "friday-market",
    title: "A trip to the market",
    direction: "AR_EN",
    difficulty: "BEGINNER",
    subject: "GENERAL",
    brief: "A line from a student's diary. Keep it simple and natural.",
    sourceText: "ذهبتُ إلى السوق مع أخي يوم الجمعة، واشترينا خضروات وفاكهة طازجة.",
    suggestions: [
      "On Friday, my brother and I went to the market and bought fresh fruit and vegetables.",
      "I went to the market with my brother on Friday, and we bought fresh vegetables and fruit.",
    ],
    choices: [
      {
        source: "ذهبتُ … مع أخي",
        options: [
          {
            text: "My brother and I went",
            note: "Natural English: the two people become one subject.",
            noteAr: "صياغة إنجليزية طبيعية: يصبح الشخصان فاعلًا واحدًا.",
          },
          {
            text: "I went … with my brother",
            note: "A literal structure that is still correct.",
            noteAr: "بنية حرفية، لكنها صحيحة.",
          },
        ],
      },
      {
        source: "خضروات وفاكهة",
        options: [
          {
            text: "fruit and vegetables",
            note: "The fixed English order of this pair (a binomial).",
            noteAr: "هذا هو الترتيب الثابت لهذا الزوج في الإنجليزية (ثنائي متلازم).",
          },
          {
            text: "vegetables and fruit",
            note: "Understandable, but less idiomatic.",
            noteAr: "مفهومة، لكنها أقل جريانًا على ألسنة أهل اللغة.",
          },
        ],
      },
      {
        source: "يوم الجمعة",
        options: [
          {
            text: "on Friday",
            note: "English drops the word 'day'.",
            noteAr: "تحذف الإنجليزية كلمة «day».",
          },
          {
            text: "on the day of Friday",
            note: "Word-for-word and unnatural.",
            noteAr: "ترجمة كلمة بكلمة، وغير طبيعية.",
            avoid: true,
          },
        ],
      },
    ],
    keyTerms: [
      { source: "السوق", accepted: ["market"] },
      { source: "اشترينا", accepted: ["bought", "buy"] },
      { source: "طازجة", accepted: ["fresh"] },
    ],
    technique: "Collocation and word order",
    estimatedMinutes: 3,
  },

  // ───────────── Media ─────────────
  {
    slug: "match-postponed",
    title: "Match postponed",
    direction: "EN_AR",
    difficulty: "BEGINNER",
    subject: "MEDIA",
    brief: "A one-line sports news alert.",
    sourceText: "The match was postponed because of heavy rain.",
    suggestions: ["تأجلت المباراة بسبب هطول أمطار غزيرة.", "أُجِّلت المباراة بسبب الأمطار الغزيرة."],
    choices: [
      {
        source: "was postponed",
        options: [
          {
            text: "تأجلت",
            note: "The مطاوعة form avoids a passive with no agent. It is very common in Arabic news.",
            noteAr: "صيغة المطاوعة تغني عن المبني للمجهول حين لا يُذكر الفاعل، وهي شائعة جدًا في لغة الأخبار.",
          },
          {
            text: "أُجِّلت",
            note: "A correct passive, but it needs diacritics to be read correctly.",
            noteAr: "مبني للمجهول صحيح، لكنه يحتاج إلى التشكيل ليُقرأ قراءة صحيحة.",
          },
          {
            text: "تم تأجيل",
            note: "Widely used, but editors often treat it as a calque of the English passive.",
            noteAr: "شائعة الاستعمال، لكن كثيرًا من المحررين يعدّونها محاكاة للمبني للمجهول في الإنجليزية.",
          },
        ],
      },
      {
        source: "heavy rain",
        options: [
          {
            text: "أمطار غزيرة",
            note: "The standard Arabic collocation.",
            noteAr: "المتلازمة اللفظية المعتمدة في العربية.",
          },
          {
            text: "أمطار ثقيلة",
            note: "A literal calque of 'heavy'. Arabic doesn't describe rain this way.",
            noteAr: "محاكاة حرفية لكلمة «heavy»؛ فالعربية لا تصف المطر بالثقل.",
            avoid: true,
          },
        ],
      },
    ],
    keyTerms: [
      { source: "match", accepted: ["المباراة", "مباراة"] },
      { source: "postponed", accepted: ["تأجلت", "أجلت", "تأجيل", "تأجل"] },
      { source: "heavy rain", accepted: ["غزيرة"] },
    ],
    technique: "Collocation",
    estimatedMinutes: 2,
  },
  {
    slug: "inflation-measures",
    title: "Curbing inflation",
    direction: "EN_AR",
    difficulty: "INTERMEDIATE",
    subject: "MEDIA",
    brief: "The opening sentence of an economic news report for an Arabic daily newspaper.",
    sourceText:
      "The government announced on Tuesday a new package of measures aimed at curbing inflation, which reached its highest level in five years.",
    suggestions: [
      "أعلنت الحكومة، يوم الثلاثاء، حزمة جديدة من الإجراءات تهدف إلى كبح جماح التضخم الذي بلغ أعلى مستوى له منذ خمس سنوات.",
      "أعلنت الحكومة الثلاثاء عن حزمة إجراءات جديدة للحدّ من التضخم، الذي سجّل أعلى معدلاته في خمس سنوات.",
    ],
    choices: [
      {
        source: "The government announced",
        options: [
          {
            text: "أعلنت الحكومة",
            note: "Verb–subject order is the norm in Arabic news writing.",
            noteAr: "تقديم الفعل على الفاعل هو الأصل في لغة الأخبار العربية.",
          },
          {
            text: "الحكومة أعلنت",
            note: "Grammatical, but it puts weight on 'the government' and reads like speech.",
            noteAr: "صحيحة نحويًا، لكنها تضع الثقل على «الحكومة» وتقترب من لغة الكلام.",
          },
        ],
      },
      {
        source: "curbing inflation",
        options: [
          {
            text: "كبح جماح التضخم",
            note: "A strong journalistic collocation (literally 'reining in').",
            noteAr: "متلازمة صحفية قوية، تقابل صورة «reining in» في الإنجليزية.",
          },
          {
            text: "الحد من التضخم",
            note: "Neutral and safe in any register.",
            noteAr: "محايدة ومأمونة في أي سجل لغوي.",
          },
        ],
      },
      {
        source: "its highest level in five years",
        options: [
          {
            text: "أعلى مستوى له منذ خمس سنوات",
            note: "منذ makes the time span explicit, as in the English.",
            noteAr: "«منذ» تصرّح بالمدة الزمنية كما في الإنجليزية.",
          },
          {
            text: "أعلى معدلاته في خمس سنوات",
            note: "معدل fits economic indicators such as rates and percentages.",
            noteAr: "كلمة «معدل» تناسب المؤشرات الاقتصادية كالنسب والمعدلات.",
          },
        ],
      },
    ],
    keyTerms: [
      { source: "government", accepted: ["الحكومة", "حكومة"] },
      { source: "package", accepted: ["حزمة"] },
      { source: "measures", accepted: ["إجراءات", "الإجراءات", "تدابير", "التدابير"] },
      { source: "inflation", accepted: ["التضخم", "تضخم"] },
    ],
    technique: "Word order (VSO)",
    estimatedMinutes: 6,
  },
  {
    slug: "health-minister-vaccines",
    title: "The minister's statement",
    direction: "AR_EN",
    difficulty: "INTERMEDIATE",
    subject: "MEDIA",
    brief: "A sentence from a wire-service report. The target readers use English-language news sites.",
    sourceText: "أكد وزير الصحة أن الوزارة ستعمل على توفير اللقاحات في جميع المحافظات خلال الأسابيع المقبلة.",
    suggestions: [
      "The Health Minister said the ministry would make vaccines available in all governorates over the coming weeks.",
      "The Minister of Health stated that vaccines would be provided across all governorates in the coming weeks.",
    ],
    choices: [
      {
        source: "أكد",
        options: [
          {
            text: "said / stated",
            note: "English news prefers neutral reporting verbs. Arabic أكد is often just 'said'.",
            noteAr: "تفضّل الأخبار الإنجليزية أفعال الإسناد المحايدة، وكثيرًا ما لا تعني «أكد» أكثر من «قال».",
          },
          {
            text: "confirmed",
            note: "Use only if the claim was in doubt before. Otherwise it adds a meaning that isn't there.",
            noteAr: "لا تستخدمها إلا إذا كان الأمر موضع شك من قبل، وإلا أضفت معنى ليس في الأصل.",
          },
          {
            text: "emphasised",
            note: "Use it when the speaker was clearly stressing the point.",
            noteAr: "استخدمها حين يكون المتحدث مشددًا على الفكرة بوضوح.",
          },
        ],
      },
      {
        source: "ستعمل على توفير",
        options: [
          {
            text: "would make … available / would provide",
            note: "Reduction: 'work on' adds nothing in English.",
            noteAr: "اختزال: عبارة «ستعمل على» لا تضيف شيئًا في الإنجليزية.",
          },
          {
            text: "will work on providing",
            note: "A literal rendering that sounds bureaucratic and vague.",
            noteAr: "ترجمة حرفية تبدو بيروقراطية ومبهمة.",
            avoid: true,
          },
        ],
      },
      {
        source: "المحافظات",
        options: [
          {
            text: "governorates",
            note: "The established term for Egypt's administrative divisions.",
            noteAr: "المصطلح المعتمد للتقسيمات الإدارية في مصر.",
          },
          {
            text: "provinces",
            note: "Acceptable for a general readership outside Egypt.",
            noteAr: "مقبولة لجمهور عام خارج مصر.",
          },
        ],
      },
    ],
    keyTerms: [
      { source: "وزير الصحة", accepted: ["health minister", "minister of health"] },
      { source: "اللقاحات", accepted: ["vaccines", "vaccine", "vaccinations"] },
      { source: "المحافظات", accepted: ["governorates", "provinces", "governorate"] },
    ],
    technique: "Reduction",
    estimatedMinutes: 5,
  },

  // ───────────── Business ─────────────
  {
    slug: "polite-reply-request",
    title: "Requesting a reply",
    direction: "AR_EN",
    difficulty: "BEGINNER",
    subject: "BUSINESS",
    brief: "The closing line of a formal business email.",
    sourceText: "نرجو منكم الرد على هذه الرسالة في أقرب وقت ممكن.",
    suggestions: [
      "We would appreciate a reply at your earliest convenience.",
      "Please reply to this message as soon as possible.",
    ],
    choices: [
      {
        source: "نرجو منكم",
        options: [
          {
            text: "We would appreciate…",
            note: "A polite formula that matches the formal tone of نرجو.",
            noteAr: "صيغة مهذبة تناسب النبرة الرسمية لـ«نرجو».",
          },
          {
            text: "Please…",
            note: "Clear and acceptable. Slightly more direct.",
            noteAr: "واضحة ومقبولة، وأكثر مباشرة بقليل.",
          },
          {
            text: "We hope from you…",
            note: "A word-for-word calque. It is not English.",
            noteAr: "محاكاة كلمة بكلمة، وليست إنجليزية سليمة.",
            avoid: true,
          },
        ],
      },
      {
        source: "في أقرب وقت ممكن",
        options: [
          {
            text: "at your earliest convenience",
            note: "Formal correspondence register.",
            noteAr: "من سجل المراسلات الرسمية.",
          },
          {
            text: "as soon as possible",
            note: "Neutral. It can sound urgent in a formal letter.",
            noteAr: "محايدة، وقد توحي بالاستعجال في رسالة رسمية.",
          },
        ],
      },
    ],
    keyTerms: [
      { source: "الرد", accepted: ["reply", "respond", "response"] },
      {
        source: "في أقرب وقت ممكن",
        accepted: ["as soon as possible", "earliest convenience", "at your earliest", "promptly"],
      },
    ],
    technique: "Register",
    estimatedMinutes: 2,
  },
  {
    slug: "application-approved",
    title: "Your application is approved",
    direction: "EN_AR",
    difficulty: "INTERMEDIATE",
    subject: "BUSINESS",
    brief: "An email from a company to a new supplier. Formal Arabic business correspondence.",
    sourceText:
      "We are pleased to inform you that your application has been approved. Please find attached the signed contract for your review.",
    suggestions: [
      "يسعدنا إبلاغكم بالموافقة على طلبكم. ومرفق طيّه العقد موقّعًا للاطلاع عليه.",
      "يسرّنا أن نحيطكم علمًا بأنه قد تمت الموافقة على طلبكم، وتجدون مرفقًا العقد الموقّع لمراجعته.",
    ],
    choices: [
      {
        source: "has been approved",
        options: [
          {
            text: "بالموافقة على طلبكم",
            note: "Transposition: a verbal noun replaces the passive and reads smoothly.",
            noteAr: "إبدال: يحل المصدر محل المبني للمجهول، فتنساب الجملة.",
          },
          {
            text: "تمت الموافقة على طلبكم",
            note: "Very common in modern business Arabic.",
            noteAr: "شائعة جدًا في لغة الأعمال العربية الحديثة.",
          },
        ],
      },
      {
        source: "Please find attached",
        options: [
          {
            text: "مرفق طيّه",
            note: "The established formula in Arabic correspondence.",
            noteAr: "الصيغة المعتمدة في المراسلات العربية.",
          },
          {
            text: "تجدون مرفقًا",
            note: "A natural modern alternative.",
            noteAr: "بديل حديث طبيعي.",
          },
          {
            text: "من فضلك جد المرفق",
            note: "A literal calque. It is too informal and sounds odd.",
            noteAr: "محاكاة حرفية، وغير رسمية أكثر مما ينبغي، وغريبة الوقع.",
            avoid: true,
          },
        ],
      },
      {
        source: "We are pleased to inform you",
        options: [
          {
            text: "يسعدنا إبلاغكم / يسرّنا أن نحيطكم علمًا",
            note: "Standard formal openings. Note the plural of respect (كم).",
            noteAr: "افتتاحيات رسمية معتمدة. لاحظ ضمير الجمع للتعظيم («كم»).",
          },
        ],
      },
    ],
    keyTerms: [
      { source: "application", accepted: ["طلبكم", "طلب", "الطلب"] },
      { source: "approved", accepted: ["الموافقة", "موافقة", "قبول"] },
      { source: "attached", accepted: ["مرفق", "طيه", "مرفقا"] },
      { source: "contract", accepted: ["العقد", "عقد"] },
    ],
    technique: "Transposition",
    estimatedMinutes: 5,
  },
  {
    slug: "indemnity-clause",
    title: "An indemnity clause",
    direction: "AR_EN",
    difficulty: "ADVANCED",
    subject: "BUSINESS",
    brief: "A clause from a commercial services contract. Use English legal drafting conventions.",
    sourceText:
      "تلتزم الشركة بتعويض العميل عن أي أضرار تنشأ عن الإخلال بأحكام هذا العقد، وذلك دون الإخلال بحقها في الرجوع على الغير.",
    suggestions: [
      "The Company shall indemnify the Client for any damage arising from a breach of the provisions of this Contract, without prejudice to its right of recourse against third parties.",
      "The Company undertakes to compensate the Client for any damages resulting from a breach of this Contract, without prejudice to its right to seek recourse against third parties.",
    ],
    choices: [
      {
        source: "تلتزم",
        options: [
          {
            text: "shall",
            note: "The standard marker of a legal obligation in English contracts.",
            noteAr: "العلامة المعتمدة للالتزام القانوني في العقود الإنجليزية.",
          },
          {
            text: "undertakes to",
            note: "Also used in drafting. It stresses the party's promise.",
            noteAr: "مستخدمة أيضًا في الصياغة القانونية، وتبرز تعهّد الطرف.",
          },
          {
            text: "is committed to",
            note: "Too soft for a binding clause.",
            noteAr: "أضعف من أن تناسب بندًا ملزمًا.",
            avoid: true,
          },
        ],
      },
      {
        source: "الإخلال … دون الإخلال",
        options: [
          {
            text: "breach … without prejudice to",
            note: "The same Arabic word has two meanings here. The first is a breach of contract; the second is part of a fixed legal formula.",
            noteAr: "للكلمة العربية نفسها معنيان هنا: الأولى إخلال بالعقد، والثانية جزء من صيغة قانونية ثابتة.",
          },
        ],
      },
      {
        source: "الغير",
        options: [
          {
            text: "third parties",
            note: "The legal term. 'Others' loses the technical meaning.",
            noteAr: "المصطلح القانوني؛ أما «others» فتُفقد العبارة معناها الاصطلاحي.",
          },
        ],
      },
    ],
    keyTerms: [
      { source: "تعويض", accepted: ["indemnify", "compensate", "indemnification", "compensation"] },
      { source: "الإخلال بأحكام", accepted: ["breach"] },
      { source: "دون الإخلال", accepted: ["without prejudice"] },
      { source: "الغير", accepted: ["third parties", "third party", "third-party"] },
    ],
    technique: "Legal formulae",
    estimatedMinutes: 8,
  },

  // ───────────── Literature ─────────────
  {
    slug: "rain-erasing-the-street",
    title: "The old man and the rain",
    direction: "EN_AR",
    difficulty: "ADVANCED",
    subject: "LITERATURE",
    brief: "From a short story. Keep the image and the quiet rhythm of the line.",
    sourceText: "The old man sat by the window, watching the rain erase the street one footstep at a time.",
    suggestions: [
      "جلس العجوز إلى جوار النافذة يرقب المطر وهو يمحو الشارع خطوةً خطوة.",
      "جلس الشيخ قرب النافذة يتأمل المطر يمحو آثار الشارع أثرًا بعد أثر.",
    ],
    choices: [
      {
        source: "The old man",
        options: [
          {
            text: "العجوز",
            note: "Neutral. It refers simply to his age.",
            noteAr: "محايدة، تشير إلى سنّه فحسب.",
          },
          {
            text: "الشيخ",
            note: "Adds dignity, but it can also mean a religious or tribal elder. Read the wider context.",
            noteAr: "تضفي وقارًا، لكنها قد تعني أيضًا شيخًا دينيًا أو شيخ قبيلة؛ فاقرأ السياق الأوسع.",
          },
        ],
      },
      {
        source: "watching",
        options: [
          {
            text: "يرقب / يتأمل",
            note: "Literary verbs that carry stillness and attention.",
            noteAr: "فعلان أدبيان يحملان معنى السكون والانتباه.",
          },
          {
            text: "يشاهد",
            note: "Sounds like watching a screen. Too flat for this image.",
            noteAr: "توحي بمشاهدة شاشة، وهي أبهت من أن تناسب هذه الصورة.",
          },
        ],
      },
      {
        source: "one footstep at a time",
        options: [
          {
            text: "خطوةً خطوة",
            note: "Arabic repetition expresses the gradual, one-by-one sense.",
            noteAr: "التكرار في العربية يعبّر عن معنى التدرج شيئًا فشيئًا.",
          },
          {
            text: "أثرًا بعد أثر",
            note: "Compensation: shifts the image to footprints, which fits 'erase'.",
            noteAr: "تعويض: تنقل الصورة إلى الآثار، وهذا يناسب الفعل «erase».",
          },
          {
            text: "خطوة واحدة في كل مرة",
            note: "A literal rendering that breaks the poetic rhythm.",
            noteAr: "ترجمة حرفية تكسر الإيقاع الشعري.",
            avoid: true,
          },
        ],
      },
    ],
    keyTerms: [
      { source: "window", accepted: ["النافذة", "نافذة", "الشباك", "الشرفة"] },
      { source: "rain", accepted: ["المطر", "مطر", "الأمطار"] },
      { source: "erase", accepted: ["يمحو", "تمحو", "يمحي", "محو", "يمسح"] },
    ],
    technique: "Preserving imagery",
    estimatedMinutes: 7,
  },
  {
    slug: "village-sleeps-early",
    title: "The village sleeps early",
    direction: "AR_EN",
    difficulty: "ADVANCED",
    subject: "LITERATURE",
    brief: "The opening of a novel set in rural Upper Egypt.",
    sourceText: "كانت القرية تنام باكرًا، كأنها تخشى أن يسرق الليل منها ما تبقّى من أحلامها.",
    suggestions: [
      "The village went to sleep early, as if afraid the night might steal what was left of its dreams.",
      "The village would always sleep early, as though it feared the night would rob it of whatever dreams it had left.",
    ],
    choices: [
      {
        source: "كانت … تنام",
        options: [
          {
            text: "would sleep / used to sleep",
            note: "كان + المضارع often marks a habit in the past. English uses would or used to.",
            noteAr: "كثيرًا ما تدل «كان + المضارع» على العادة في الماضي، ويقابلها في الإنجليزية would أو used to.",
          },
          {
            text: "went to sleep",
            note: "A simple past works when the habit is clear from context.",
            noteAr: "يصلح الماضي البسيط حين تتضح العادة من السياق.",
          },
          {
            text: "was sleeping",
            note: "The progressive turns a habit into a single moment.",
            noteAr: "صيغة الاستمرار تحوّل العادة إلى لحظة واحدة.",
            avoid: true,
          },
        ],
      },
      {
        source: "القرية … أحلامها",
        options: [
          {
            text: "it / its",
            note: "English personifies a village with 'it'. 'She' would sound archaic or poetic.",
            noteAr: "تشير الإنجليزية إلى القرية بالضمير «it»، أما «she» فتبدو قديمة أو شعرية.",
          },
        ],
      },
      {
        source: "يسرق … منها",
        options: [
          {
            text: "rob it of",
            note: "In English you rob a person (of something) and steal a thing.",
            noteAr: "في الإنجليزية يقع الفعل rob على الشخص (rob someone of something)، ويقع steal على الشيء.",
          },
          {
            text: "steal … from it",
            note: "Also correct and closer to the source.",
            noteAr: "صحيحة أيضًا، وأقرب إلى الأصل.",
          },
        ],
      },
    ],
    keyTerms: [
      { source: "القرية", accepted: ["village"] },
      { source: "الليل", accepted: ["night"] },
      { source: "يسرق", accepted: ["steal", "rob", "stole"] },
      { source: "أحلامها", accepted: ["dreams", "dream"] },
    ],
    technique: "Habitual aspect",
    estimatedMinutes: 6,
  },

  // ───────────── Academic ─────────────
  {
    slug: "submit-research-paper",
    title: "Submission deadline",
    direction: "AR_EN",
    difficulty: "BEGINNER",
    subject: "ACADEMIC",
    brief: "An announcement from a course instructor.",
    sourceText: "يجب على الطلاب تسليم البحث قبل نهاية الشهر.",
    suggestions: [
      "Students must submit their research papers by the end of the month.",
      "Students are required to hand in their papers before the end of the month.",
    ],
    choices: [
      {
        source: "البحث",
        options: [
          {
            text: "research paper / paper",
            note: "Here البحث is one assignment you can count.",
            noteAr: "«البحث» هنا تكليف واحد يمكن عدّه.",
          },
          {
            text: "the research",
            note: "In English 'research' is uncountable: the activity, not the document.",
            noteAr: "كلمة «research» في الإنجليزية غير معدودة: تعني النشاط لا الوثيقة.",
            avoid: true,
          },
        ],
      },
      {
        source: "قبل نهاية الشهر",
        options: [
          {
            text: "by the end of the month",
            note: "'By' is the usual way to give a deadline in English.",
            noteAr: "الأداة «by» هي الطريقة المعتادة لتحديد موعد نهائي في الإنجليزية.",
          },
          {
            text: "before the end of the month",
            note: "Also correct and closer to the Arabic.",
            noteAr: "صحيحة أيضًا، وأقرب إلى العربية.",
          },
        ],
      },
    ],
    keyTerms: [
      { source: "الطلاب", accepted: ["students"] },
      { source: "تسليم", accepted: ["submit", "hand in", "turn in"] },
      { source: "البحث", accepted: ["paper", "essay", "assignment"] },
    ],
    technique: "Countable and uncountable nouns",
    estimatedMinutes: 2,
  },
  {
    slug: "social-media-reading-habits",
    title: "A study abstract",
    direction: "EN_AR",
    difficulty: "INTERMEDIATE",
    subject: "ACADEMIC",
    brief: "The first sentence of a research abstract for an Arabic academic journal.",
    sourceText:
      "This study examines the impact of social media on the reading habits of university students in Egypt.",
    suggestions: [
      "تتناول هذه الدراسة أثر وسائل التواصل الاجتماعي في عادات القراءة لدى طلاب الجامعات في مصر.",
      "تبحث هذه الدراسة تأثير وسائل التواصل الاجتماعي على عادات القراءة عند طلاب الجامعات المصرية.",
    ],
    choices: [
      {
        source: "examines",
        options: [
          {
            text: "تتناول / تبحث",
            note: "The usual verbs in Arabic academic writing.",
            noteAr: "الفعلان المعتادان في الكتابة الأكاديمية العربية.",
          },
          {
            text: "تفحص",
            note: "Suggests physical inspection. Less usual in abstracts.",
            noteAr: "توحي بالفحص المادي، وهي أقل شيوعًا في الملخصات.",
          },
        ],
      },
      {
        source: "the impact of … on",
        options: [
          {
            text: "أثر … في",
            note: "The classical preposition, preferred by many academic editors.",
            noteAr: "حرف الجر الفصيح، ويفضّله كثير من المحررين الأكاديميين.",
          },
          {
            text: "تأثير … على",
            note: "Very common in Modern Standard Arabic and widely accepted.",
            noteAr: "شائعة جدًا في العربية المعاصرة، ومقبولة على نطاق واسع.",
          },
        ],
      },
      {
        source: "of university students",
        options: [
          {
            text: "لدى طلاب الجامعات",
            note: "لدى avoids a long chain of إضافة.",
            noteAr: "«لدى» تجنّبك سلسلة طويلة من الإضافات.",
          },
          {
            text: "عادات قراءة طلاب جامعات مصر",
            note: "A four-noun إضافة chain is hard to read.",
            noteAr: "سلسلة إضافة من أربعة أسماء يصعب قراءتها.",
            avoid: true,
          },
        ],
      },
    ],
    keyTerms: [
      { source: "study", accepted: ["الدراسة", "دراسة"] },
      {
        source: "social media",
        accepted: ["وسائل التواصل الاجتماعي", "مواقع التواصل الاجتماعي", "شبكات التواصل الاجتماعي", "التواصل الاجتماعي"],
      },
      { source: "reading habits", accepted: ["عادات القراءة"] },
      { source: "university students", accepted: ["طلاب الجامعات", "طلبة الجامعات", "طلاب الجامعة", "الطلاب الجامعيين", "طلبة الجامعة"] },
    ],
    technique: "Avoiding long إضافة chains",
    estimatedMinutes: 5,
  },

  // ───────────── Scientific ─────────────
  {
    slug: "boiling-point-altitude",
    title: "Boiling point and altitude",
    direction: "EN_AR",
    difficulty: "INTERMEDIATE",
    subject: "SCIENTIFIC",
    brief: "A sentence from a secondary-school science textbook.",
    sourceText:
      "Water boils at 100 degrees Celsius at sea level, but its boiling point decreases as altitude increases.",
    suggestions: [
      "يغلي الماء عند 100 درجة مئوية عند مستوى سطح البحر، غير أن درجة غليانه تنخفض كلما ازداد الارتفاع.",
      "تبلغ درجة غليان الماء 100 درجة مئوية عند مستوى سطح البحر، وتنخفض هذه الدرجة مع ازدياد الارتفاع.",
    ],
    choices: [
      {
        source: "boiling point",
        options: [
          {
            text: "درجة الغليان",
            note: "The term used in Arabic school textbooks.",
            noteAr: "المصطلح المستخدم في الكتب المدرسية العربية.",
          },
          {
            text: "نقطة الغليان",
            note: "Also used, especially in translated science texts. Use one term consistently.",
            noteAr: "مستخدم أيضًا، خاصة في النصوص العلمية المترجمة. التزم مصطلحًا واحدًا في النص كله.",
          },
        ],
      },
      {
        source: "as altitude increases",
        options: [
          {
            text: "كلما ازداد الارتفاع",
            note: "كلما expresses a proportional relationship.",
            noteAr: "«كلما» تعبّر عن علاقة طردية.",
          },
          {
            text: "مع ازدياد الارتفاع",
            note: "A concise nominal alternative.",
            noteAr: "بديل اسمي موجز.",
          },
        ],
      },
      {
        source: "degrees Celsius",
        options: [
          {
            text: "درجة مئوية",
            note: "The standard Arabic unit name.",
            noteAr: "الاسم العربي المعتمد للوحدة.",
          },
          {
            text: "درجة سيليزيوس",
            note: "Transliteration. It is correct but rarer in textbooks.",
            noteAr: "نقل صوتي؛ صحيح، لكنه أقل شيوعًا في الكتب المدرسية.",
          },
        ],
      },
    ],
    keyTerms: [
      { source: "boils", accepted: ["يغلي", "غليان", "الغليان"] },
      { source: "Celsius", accepted: ["مئوية", "سيليزيوس", "سلسيوس"] },
      { source: "sea level", accepted: ["مستوى سطح البحر"] },
      { source: "altitude", accepted: ["الارتفاع", "ارتفاع"] },
    ],
    technique: "Terminology consistency",
    estimatedMinutes: 4,
  },
  {
    slug: "new-compound-cancer-cells",
    title: "Preliminary results",
    direction: "AR_EN",
    difficulty: "ADVANCED",
    subject: "SCIENTIFIC",
    brief: "From the summary of a biomedical research report.",
    sourceText:
      "تشير النتائج الأولية إلى أن المركّب الجديد يثبّط نمو الخلايا السرطانية دون أن يُلحق ضررًا يُذكر بالخلايا السليمة.",
    suggestions: [
      "Preliminary results indicate that the new compound inhibits the growth of cancer cells without causing significant damage to healthy cells.",
      "Initial findings suggest that the new compound suppresses cancer cell growth while leaving healthy cells largely unharmed.",
    ],
    choices: [
      {
        source: "تشير … إلى",
        options: [
          {
            text: "indicate",
            note: "A firm but measured claim.",
            noteAr: "ادعاء حازم لكنه متزن.",
          },
          {
            text: "suggest",
            note: "A more cautious claim. Scientific writing makes careful choices about this kind of hedging.",
            noteAr: "ادعاء أكثر حذرًا؛ فالكتابة العلمية تختار درجة التحوّط بعناية.",
          },
        ],
      },
      {
        source: "دون أن يُلحق ضررًا يُذكر",
        options: [
          {
            text: "without causing significant damage",
            note: "Close to the Arabic structure.",
            noteAr: "قريبة من بنية الجملة العربية.",
          },
          {
            text: "while leaving … largely unharmed",
            note: "Modulation: a negative structure becomes a positive one.",
            noteAr: "تطويع: تتحول البنية المنفية إلى بنية مثبتة.",
          },
        ],
      },
      {
        source: "يثبّط",
        options: [
          {
            text: "inhibits",
            note: "The precise biomedical term.",
            noteAr: "المصطلح الطبي الحيوي الدقيق.",
          },
          {
            text: "discourages",
            note: "General-language sense. It is wrong in this register.",
            noteAr: "معناها في اللغة العامة، وهو خطأ في هذا السجل.",
            avoid: true,
          },
        ],
      },
    ],
    keyTerms: [
      { source: "النتائج الأولية", accepted: ["preliminary results", "initial results", "initial findings", "preliminary findings"] },
      { source: "يثبط", accepted: ["inhibit", "suppress"] },
      { source: "الخلايا السرطانية", accepted: ["cancer cell", "cancerous cell", "tumour cell", "tumor cell"] },
      { source: "السليمة", accepted: ["healthy", "normal"] },
    ],
    technique: "Modulation",
    estimatedMinutes: 7,
  },

  // ───────────── Cultural ─────────────
  {
    slug: "raining-cats-and-dogs",
    title: "Raining cats and dogs",
    direction: "EN_AR",
    difficulty: "BEGINNER",
    subject: "CULTURAL",
    brief: "A line of dialogue between two friends in a novel.",
    sourceText: "It's raining cats and dogs, so let's stay home and have a cup of tea.",
    suggestions: [
      "إنها تمطر بغزارة، فلنبقَ في البيت ونشرب كوبًا من الشاي.",
      "السماء تمطر كأفواه القِرَب، فلنمكث في المنزل ونحتسِ الشاي.",
    ],
    choices: [
      {
        source: "raining cats and dogs",
        options: [
          {
            text: "تمطر بغزارة",
            note: "Neutralisation: keeps the meaning and drops the idiom.",
            noteAr: "تحييد: يحتفظ بالمعنى ويتخلى عن التعبير الاصطلاحي.",
          },
          {
            text: "تمطر كأفواه القِرَب",
            note: "Equivalence: a classical Arabic idiom for heavy rain.",
            noteAr: "تكافؤ: تعبير عربي فصيح عن المطر الغزير.",
          },
          {
            text: "تمطر قططًا وكلابًا",
            note: "A literal rendering that means nothing to an Arabic reader.",
            noteAr: "ترجمة حرفية لا تعني شيئًا للقارئ العربي.",
            avoid: true,
          },
        ],
      },
      {
        source: "have a cup of tea",
        options: [
          {
            text: "نشرب كوبًا من الشاي",
            note: "Arabic uses a drinking verb, not 'have'.",
            noteAr: "تستخدم العربية فعل الشرب، لا ما يقابل «have».",
          },
          {
            text: "نحتسي الشاي",
            note: "A more literary verb for sipping.",
            noteAr: "فعل أدبي أكثر، بمعنى الارتشاف.",
          },
        ],
      },
    ],
    keyTerms: [
      { source: "raining cats and dogs", accepted: ["بغزارة", "غزيرة", "كأفواه القرب", "بشدة", "منهمر"] },
      { source: "home", accepted: ["البيت", "المنزل", "بيت", "منزل"] },
      { source: "tea", accepted: ["الشاي", "شاي"] },
    ],
    technique: "Idiom equivalence",
    estimatedMinutes: 3,
  },
  {
    slug: "make-yourself-at-home",
    title: "Make yourself at home",
    direction: "AR_EN",
    difficulty: "INTERMEDIATE",
    subject: "CULTURAL",
    brief: "From a travel memoir about Egyptian hospitality, for English readers.",
    sourceText: "قال لي جاري: «البيت بيتك»، ثم أصرّ على أن أتناول الغداء معهم.",
    suggestions: [
      "My neighbour said, “Make yourself at home,” and then insisted that I stay for lunch.",
      "“Our home is your home,” my neighbour told me, before insisting that I join them for lunch.",
    ],
    choices: [
      {
        source: "«البيت بيتك»",
        options: [
          {
            text: "Make yourself at home",
            note: "Functional equivalent: an English speaker would say this here.",
            noteAr: "مكافئ وظيفي: هذا ما يقوله المتحدث بالإنجليزية في هذا الموقف.",
          },
          {
            text: "Our home is your home",
            note: "Keeps some of the Arabic warmth with a slightly foreign flavour. This suits a memoir.",
            noteAr: "تحتفظ بشيء من دفء العبارة العربية مع مسحة أجنبية خفيفة، وهذا يناسب المذكرات.",
          },
          {
            text: "The house is your house",
            note: "Sounds as if the house is being given away.",
            noteAr: "توحي بأن البيت يُهدى إلى الضيف.",
            avoid: true,
          },
        ],
      },
      {
        source: "أتناول الغداء معهم",
        options: [
          {
            text: "stay for lunch / join them for lunch",
            note: "Idiomatic English for accepting a meal invitation.",
            noteAr: "تعبير إنجليزي مألوف لقبول دعوة إلى الطعام.",
          },
          {
            text: "eat lunch with them",
            note: "Correct, but plainer.",
            noteAr: "صحيحة، لكنها أبسط.",
          },
        ],
      },
    ],
    keyTerms: [
      { source: "جاري", accepted: ["neighbour", "neighbor"] },
      { source: "البيت بيتك", accepted: ["make yourself at home", "home is your home", "feel at home"] },
      { source: "أصرّ", accepted: ["insist"] },
      { source: "الغداء", accepted: ["lunch"] },
    ],
    technique: "Cultural equivalence",
    estimatedMinutes: 4,
  },
];

export const exercises: ExerciseSeed[] = [...firstExercises, ...moreExercises, ...thirdExercises];
