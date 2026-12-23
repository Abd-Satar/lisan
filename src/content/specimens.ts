// Worked examples for the landing page's specimen card: an idiom or proverb, and three ways to
// render it, each marked as one to use or one to avoid, with a note in both interface languages.
// The first example is the one rendered on the server; "Another example" draws the rest at random.

export type SpecimenOption = {
  text: string;
  ok: boolean;
  note: { en: string; ar: string };
};

export type Specimen = {
  /** Language of the source; the options are in the other one. */
  lang: "en" | "ar";
  /** The source sentence, with the expression to highlight in `mark`. */
  before: string;
  mark: string;
  after: string;
  options: [SpecimenOption, SpecimenOption, SpecimenOption];
};

export const specimens: Specimen[] = [
  // ───────────── English → Arabic ─────────────
  {
    lang: "en",
    before: "“It’s raining ",
    mark: "cats and dogs",
    after: ".”",
    options: [
      {
        text: "إنها تمطر قططًا وكلابًا",
        ok: false,
        note: { en: "Literal. It means nothing to an Arabic reader.", ar: "ترجمة حرفية لا تعني شيئًا للقارئ العربي." },
      },
      {
        text: "إنها تمطر بغزارة",
        ok: true,
        note: { en: "Neutralise: keep the meaning, drop the idiom.", ar: "التحييد: احتفظ بالمعنى واترك التعبير الاصطلاحي." },
      },
      {
        text: "السماء تمطر كأفواه القِرَب",
        ok: true,
        note: { en: "Equivalence: a classical Arabic idiom for heavy rain.", ar: "التكافؤ: تعبير عربي فصيح عن المطر الغزير." },
      },
    ],
  },
  {
    lang: "en",
    before: "“Don’t worry, the exam was ",
    mark: "a piece of cake",
    after: ".”",
    options: [
      {
        text: "لا تقلق، كان الامتحان قطعة من الكعك",
        ok: false,
        note: { en: "Literal. Arabic readers picture an actual cake.", ar: "ترجمة حرفية تجعل القارئ يتخيل كعكة حقيقية." },
      },
      {
        text: "لا تقلق، كان الامتحان سهلًا جدًا",
        ok: true,
        note: { en: "Neutralise: the meaning is simply “very easy”.", ar: "التحييد: المعنى ببساطة «سهل جدًا»." },
      },
      {
        text: "لا تقلق، كان الامتحان أسهل من شربة ماء",
        ok: true,
        note: { en: "Equivalence: Arabic has its own image of easiness.", ar: "التكافؤ: للعربية صورتها الخاصة عن السهولة." },
      },
    ],
  },
  {
    lang: "en",
    before: "“",
    mark: "Don’t count your chickens before they hatch",
    after: ".”",
    options: [
      {
        text: "لا تعدّ دجاجاتك قبل أن يفقس البيض",
        ok: false,
        note: { en: "Literal. The advice is lost behind the farmyard image.", ar: "ترجمة حرفية تضيع فيها النصيحة خلف صورة المزرعة." },
      },
      {
        text: "لا تفترض النجاح قبل أن يتحقق",
        ok: true,
        note: { en: "Neutralise: the plain meaning, for formal texts.", ar: "التحييد: المعنى المباشر، ويناسب النصوص الرسمية." },
      },
      {
        text: "لا تقل فول حتى يصير في المكيول",
        ok: true,
        note: {
          en: "Equivalence: an Egyptian proverb with the same advice; best in informal texts.",
          ar: "التكافؤ: مثل مصري يحمل النصيحة نفسها، ويناسب النصوص غير الرسمية.",
        },
      },
    ],
  },
  {
    lang: "en",
    before: "“Someone ",
    mark: "let the cat out of the bag",
    after: " about the surprise party.”",
    options: [
      {
        text: "أحدهم أخرج القطة من الحقيبة بشأن الحفلة المفاجئة",
        ok: false,
        note: { en: "Literal. No cat, no bag: it is about a secret.", ar: "ترجمة حرفية؛ لا قطة ولا حقيبة، بل سر انكشف." },
      },
      {
        text: "أحدهم أفشى سرّ الحفلة المفاجئة",
        ok: true,
        note: { en: "Neutralise: “revealed the secret”.", ar: "التحييد: «أفشى السر»." },
      },
      {
        text: "أحدهم كشف المستور عن الحفلة المفاجئة",
        ok: true,
        note: { en: "Equivalence: an Arabic expression for revealing what was hidden.", ar: "التكافؤ: تعبير عربي عن كشف ما كان مخفيًا." },
      },
    ],
  },
  {
    lang: "en",
    before: "“",
    mark: "Every cloud has a silver lining",
    after: ".”",
    options: [
      {
        text: "لكل سحابة بطانة فضية",
        ok: false,
        note: { en: "Literal. The image is strange in Arabic.", ar: "ترجمة حرفية بصورة غريبة على العربية." },
      },
      {
        text: "في كل محنة جانب إيجابي",
        ok: true,
        note: { en: "Neutralise: the meaning, without the image.", ar: "التحييد: المعنى دون الصورة." },
      },
      {
        text: "رُبَّ ضارةٍ نافعة",
        ok: true,
        note: { en: "Equivalence: the Arabic proverb with the same message.", ar: "التكافؤ: المثل العربي الذي يحمل الرسالة نفسها." },
      },
    ],
  },
  {
    lang: "en",
    before: "“The new law will ",
    mark: "kill two birds with one stone",
    after: ".”",
    options: [
      {
        text: "سيقتل القانون الجديد طائرين بحجر واحد",
        ok: false,
        note: {
          en: "Close, but Arabic says the idiom its own way: quote it as Arabic has it.",
          ar: "قريبة، لكن للعربية صيغتها الثابتة لهذا التعبير؛ انقله كما تقوله العربية.",
        },
      },
      {
        text: "سيحقق القانون الجديد هدفين في آن واحد",
        ok: true,
        note: { en: "Neutralise: plainer, and suits a news report.", ar: "التحييد: أوضح، ويناسب الخبر الصحفي." },
      },
      {
        text: "سيضرب القانون الجديد عصفورين بحجر واحد",
        ok: true,
        note: {
          en: "Equivalence: Arabic shares this image, in the wording «عصفورين» and «يضرب».",
          ar: "التكافؤ: الصورة نفسها موجودة في العربية بلفظَي «عصفورين» و«يضرب».",
        },
      },
    ],
  },
  {
    lang: "en",
    before: "“We’ve made our offer. ",
    mark: "The ball is in your court",
    after: ".”",
    options: [
      {
        text: "قدّمنا عرضنا. الكرة في محكمتك",
        ok: false,
        note: {
          en: "False friend: “court” here is a tennis court, not a law court.",
          ar: "صديق مخادع: «court» هنا ملعب التنس، لا المحكمة.",
        },
      },
      {
        text: "قدّمنا عرضنا، والقرار الآن بيدك",
        ok: true,
        note: { en: "Neutralise: “the decision is yours now”.", ar: "التحييد: «القرار الآن بيدك»." },
      },
      {
        text: "قدّمنا عرضنا، والكرة الآن في ملعبك",
        ok: true,
        note: {
          en: "Equivalence: borrowed from English and now common in Arabic media.",
          ar: "التكافؤ: تعبير مقترض من الإنجليزية شاع في الإعلام العربي.",
        },
      },
    ],
  },
  {
    lang: "en",
    before: "“Their new flat ",
    mark: "cost an arm and a leg",
    after: ".”",
    options: [
      {
        text: "كلّفتهم شقتهم الجديدة ذراعًا وساقًا",
        ok: false,
        note: { en: "Literal, and alarming: it sounds like an injury.", ar: "ترجمة حرفية مفزعة، كأنها إصابة جسدية." },
      },
      {
        text: "كانت شقتهم الجديدة باهظة الثمن",
        ok: true,
        note: { en: "Neutralise: “very expensive”.", ar: "التحييد: «باهظة الثمن»." },
      },
      {
        text: "كلّفتهم شقتهم الجديدة ثروة طائلة",
        ok: true,
        note: { en: "Equivalence: an Arabic way to stress a high price.", ar: "التكافؤ: صياغة عربية تؤكد ارتفاع الثمن." },
      },
    ],
  },
  {
    lang: "en",
    before: "“",
    mark: "Actions speak louder than words",
    after: ".”",
    options: [
      {
        text: "الأفعال تتكلم بصوت أعلى من الكلمات",
        ok: false,
        note: { en: "Literal. Understandable, but it reads as translated.", ar: "ترجمة حرفية مفهومة، لكنها تبدو مترجمة." },
      },
      {
        text: "الأفعال أهم من الأقوال",
        ok: true,
        note: { en: "Neutralise: the plain meaning.", ar: "التحييد: المعنى المباشر." },
      },
      {
        text: "العبرة بالأفعال لا بالأقوال",
        ok: true,
        note: { en: "Equivalence: the set Arabic wording of the same idea.", ar: "التكافؤ: الصياغة العربية المألوفة للفكرة نفسها." },
      },
    ],
  },
  {
    lang: "en",
    before: "“",
    mark: "When in Rome, do as the Romans do",
    after: ".”",
    options: [
      {
        text: "عندما تكون في روما، افعل كما يفعل الرومان",
        ok: false,
        note: { en: "Literal. The reader may think the text is about Rome.", ar: "ترجمة حرفية قد توهم القارئ بأن النص عن روما." },
      },
      {
        text: "التزم بعادات المكان الذي تزوره",
        ok: true,
        note: { en: "Neutralise: the advice, in plain words.", ar: "التحييد: النصيحة بكلمات بسيطة." },
      },
      {
        text: "يا غريب، كن أديبًا",
        ok: true,
        note: { en: "Equivalence: an Arabic saying with the same advice to visitors.", ar: "التكافؤ: قول عربي يحمل النصيحة نفسها للغريب." },
      },
    ],
  },

  // ───────────── Arabic → English ─────────────
  {
    lang: "ar",
    before: "«",
    mark: "رجع بخُفَّي حُنَين",
    after: "».",
    options: [
      {
        text: "He came back with Hunayn’s slippers.",
        ok: false,
        note: { en: "Literal. The story behind the saying is unknown in English.", ar: "ترجمة حرفية؛ القصة وراء المثل مجهولة لدى القارئ الإنجليزي." },
      },
      {
        text: "He came back with nothing.",
        ok: true,
        note: { en: "Neutralise: the plain meaning.", ar: "التحييد: المعنى المباشر." },
      },
      {
        text: "He came back empty-handed.",
        ok: true,
        note: { en: "Equivalence: the idiomatic English expression.", ar: "التكافؤ: التعبير الإنجليزي الاصطلاحي." },
      },
    ],
  },
  {
    lang: "ar",
    before: "«",
    mark: "بلغ السيلُ الزُّبى",
    after: "».",
    options: [
      {
        text: "The flood has reached the hilltops.",
        ok: false,
        note: { en: "Literal. It reads as a weather report.", ar: "ترجمة حرفية تبدو كأنها نشرة جوية." },
      },
      {
        text: "Things have become unbearable.",
        ok: true,
        note: { en: "Neutralise: the meaning, without the image.", ar: "التحييد: المعنى دون الصورة." },
      },
      {
        text: "That’s the last straw.",
        ok: true,
        note: { en: "Equivalence: the English idiom for a limit being reached.", ar: "التكافؤ: التعبير الإنجليزي عن بلوغ الحد." },
      },
    ],
  },
  {
    lang: "ar",
    before: "«",
    mark: "عصفورٌ في اليد خيرٌ من عشرة على الشجرة",
    after: "».",
    options: [
      {
        text: "A bird in the hand is better than ten on the tree.",
        ok: false,
        note: {
          en: "Near miss: English has the same proverb, in its own fixed words.",
          ar: "قريبة: للإنجليزية المثل نفسه، لكن بصيغة ثابتة مختلفة.",
        },
      },
      {
        text: "It’s better to keep what you have than risk it for more.",
        ok: true,
        note: { en: "Neutralise: the advice, in plain words.", ar: "التحييد: النصيحة بكلمات بسيطة." },
      },
      {
        text: "A bird in the hand is worth two in the bush.",
        ok: true,
        note: { en: "Equivalence: the English proverb as English speakers know it.", ar: "التكافؤ: المثل الإنجليزي كما يعرفه أهله." },
      },
    ],
  },
  {
    lang: "ar",
    before: "«",
    mark: "يدٌ واحدة لا تُصفّق",
    after: "».",
    options: [
      {
        text: "One hand does not clap.",
        ok: false,
        note: { en: "Literal. The reader has to work out the point.", ar: "ترجمة حرفية تترك القارئ يخمّن المقصود." },
      },
      {
        text: "No one can do it alone.",
        ok: true,
        note: { en: "Neutralise: the meaning, stated plainly.", ar: "التحييد: المعنى بصراحة." },
      },
      {
        text: "Many hands make light work.",
        ok: true,
        note: { en: "Equivalence: an English proverb in praise of working together.", ar: "التكافؤ: مثل إنجليزي في فضل التعاون." },
      },
    ],
  },
  {
    lang: "ar",
    before: "«",
    mark: "الصبر مفتاح الفرج",
    after: "».",
    options: [
      {
        text: "Patience is the key to relief.",
        ok: false,
        note: { en: "Literal. Clear enough, but it sounds foreign.", ar: "ترجمة حرفية مفهومة، لكنها تبدو أجنبية." },
      },
      {
        text: "Be patient and things will get better.",
        ok: true,
        note: { en: "Neutralise: plain, natural English.", ar: "التحييد: إنجليزية بسيطة وطبيعية." },
      },
      {
        text: "Good things come to those who wait.",
        ok: true,
        note: { en: "Equivalence: the English saying with the same promise.", ar: "التكافؤ: القول الإنجليزي الذي يحمل الوعد نفسه." },
      },
    ],
  },
  {
    lang: "ar",
    before: "«",
    mark: "ما فات مات",
    after: "».",
    options: [
      {
        text: "What has passed has died.",
        ok: false,
        note: { en: "Literal. It sounds grim, not reassuring.", ar: "ترجمة حرفية تبدو قاتمة لا مطمئنة." },
      },
      {
        text: "The past is over; move on.",
        ok: true,
        note: { en: "Neutralise: the meaning, with no image.", ar: "التحييد: المعنى دون صورة." },
      },
      {
        text: "Let bygones be bygones.",
        ok: true,
        note: { en: "Equivalence: the English idiom for leaving the past behind.", ar: "التكافؤ: التعبير الإنجليزي عن ترك الماضي." },
      },
    ],
  },
];
