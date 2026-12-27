import type { ExerciseSeed } from "./exercises";

// The third set of Lab exercises: one more at each level in every field, alternating direction,
// so each field has nine. Arabic titles and briefs are in exercises-ar.ts.

export const thirdExercises: ExerciseSeed[] = [
  // ───────────── General ─────────────
  {
    slug: "lost-wallet",
    title: "Lost and found",
    direction: "EN_AR",
    difficulty: "BEGINNER",
    subject: "GENERAL",
    brief: "A notice pinned up at the library desk.",
    sourceText:
      "Found: a black wallet near the main entrance of the library. If it is yours, please collect it from the security office on the ground floor.",
    suggestions: [
      "عُثر على محفظة سوداء بالقرب من المدخل الرئيسي للمكتبة. إذا كانت لك، فيُرجى استلامها من مكتب الأمن في الطابق الأرضي.",
      "عُثر على محفظة سوداء قرب المدخل الرئيسي للمكتبة. إن كانت تخصك، فيُرجى استلامها من مكتب الأمن بالطابق الأرضي.",
    ],
    choices: [
      {
        source: "Found:",
        options: [
          {
            text: "عُثر على",
            note: "The passive «عُثر على» is the usual opening of a found-item notice: who found it doesn't matter.",
            noteAr: "صيغة المبني للمجهول «عُثر على» هي المفتتح المعتاد لإعلانات المفقودات، فلا يهم من وجدها.",
          },
          {
            text: "وجدت:",
            note: "A word-for-word heading. Arabic notices open with a full sentence.",
            noteAr: "عنوان منقول كلمة بكلمة، والإعلانات العربية تبدأ بجملة تامة.",
            avoid: true,
          },
        ],
      },
      {
        source: "If it is yours",
        options: [
          {
            text: "إذا كانت لك",
            note: "The verb agrees with «محفظة», which is feminine.",
            noteAr: "يطابق الفعلُ كلمة «محفظة»، وهي مؤنثة.",
          },
          {
            text: "إذا كان لك",
            note: "Masculine «كان» doesn't agree with «محفظة».",
            noteAr: "الفعل المذكر «كان» لا يطابق «محفظة».",
            avoid: true,
          },
        ],
      },
      {
        source: "ground floor",
        options: [
          {
            text: "الطابق الأرضي",
            note: "The standard term; «الدور الأرضي» is also common in Egypt.",
            noteAr: "المصطلح المعتاد، ويشيع في مصر أيضًا «الدور الأرضي».",
          },
        ],
      },
    ],
    keyTerms: [
      { source: "wallet", accepted: ["محفظة"] },
      { source: "entrance", accepted: ["المدخل", "مدخل", "البوابة"] },
      { source: "security office", accepted: ["مكتب الأمن"] },
      { source: "ground floor", accepted: ["الطابق الأرضي", "الدور الأرضي"] },
    ],
    technique: "Passive notices and gender agreement",
    estimatedMinutes: 3,
  },
  {
    slug: "power-cut-notice",
    title: "Power cut",
    direction: "AR_EN",
    difficulty: "INTERMEDIATE",
    subject: "GENERAL",
    brief: "A notice from the electricity company, translated for the foreign residents of a building.",
    sourceText:
      "تعلن شركة الكهرباء عن انقطاع التيار الكهربائي يوم السبت المقبل من الساعة التاسعة صباحًا حتى الواحدة ظهرًا، وذلك لإجراء أعمال صيانة دورية. نعتذر للسادة المشتركين عن أي إزعاج.",
    suggestions: [
      "The electricity company will cut off the power next Saturday from 9 a.m. to 1 p.m. for routine maintenance. We apologise to our customers for any inconvenience.",
      "The electricity company will cut off the power next Saturday from 9 a.m. until 1 p.m. to carry out routine maintenance. We apologise to customers for any inconvenience.",
    ],
    choices: [
      {
        source: "تعلن شركة الكهرباء عن",
        options: [
          {
            text: "The electricity company will cut off the power",
            note: "An English notice states the fact; “announces that” is redundant in the notice itself.",
            noteAr: "الإعلان الإنجليزي يذكر الخبر مباشرة، وعبارة «announces that» زائدة في نص الإعلان نفسه.",
          },
          {
            text: "announces about",
            note: "«أعلن عن» doesn't carry over: English “announce” takes no “about”.",
            noteAr: "تركيب «أعلن عن» لا ينتقل إلى الإنجليزية، فالفعل announce لا يأخذ about.",
            avoid: true,
          },
        ],
      },
      {
        source: "السادة المشتركين",
        options: [
          {
            text: "our customers",
            note: "«السادة» is a courtesy that English drops, and a power company's «مشتركون» are its customers.",
            noteAr: "«السادة» للتأدب وتُحذف في الإنجليزية، و«المشتركون» في شركة الكهرباء هم عملاؤها.",
          },
          {
            text: "the gentlemen subscribers",
            note: "Literal, and comic in English.",
            noteAr: "ترجمة حرفية تبدو مضحكة في الإنجليزية.",
            avoid: true,
          },
        ],
      },
      {
        source: "أي إزعاج",
        options: [
          {
            text: "any inconvenience",
            note: "The fixed English formula for this apology.",
            noteAr: "الصيغة الإنجليزية الثابتة لهذا الاعتذار.",
          },
        ],
      },
    ],
    keyTerms: [
      {
        source: "انقطاع التيار الكهربائي",
        accepted: ["cut off the power", "power cut", "power outage", "power will be off", "outage", "blackout"],
      },
      {
        source: "صيانة دورية",
        accepted: ["routine maintenance", "regular maintenance", "scheduled maintenance", "periodic maintenance"],
      },
      { source: "إزعاج", accepted: ["inconvenience", "disruption"] },
    ],
    technique: "Public-notice formulae",
    estimatedMinutes: 5,
  },
  {
    slug: "landlord-complaint",
    title: "A complaint to the landlord",
    direction: "EN_AR",
    difficulty: "ADVANCED",
    subject: "GENERAL",
    brief: "An email from a tenant to the landlord. Formal and firm, but not rude.",
    sourceText:
      "Despite repeated assurances, the leak in the bathroom ceiling has still not been repaired, and the damp has now spread to the bedroom. Unless the work is carried out within seven days, I shall have no choice but to withhold part of the rent.",
    suggestions: [
      "على الرغم من الوعود المتكررة، لم يُصلَح التسريب في سقف الحمام حتى الآن، بل امتدت الرطوبة إلى غرفة النوم. وما لم تُنجَز أعمال الإصلاح في غضون سبعة أيام، فلن يكون أمامي خيار سوى حجب جزء من الإيجار.",
      "رغم الوعود المتكررة، لم يُصلَح التسريب في سقف الحمام حتى الآن، وقد امتدت الرطوبة إلى غرفة النوم. وما لم تُنجَز أعمال الإصلاح خلال سبعة أيام، فلن يكون أمامي خيار سوى حجب جزء من الإيجار.",
    ],
    choices: [
      {
        source: "repeated assurances",
        options: [
          {
            text: "الوعود المتكررة",
            note: "Here “assurances” are promises, not insurance.",
            noteAr: "«assurances» هنا وعود، لا تأمين.",
          },
          {
            text: "التأمينات المتكررة",
            note: "A false friend: «تأمينات» means insurance or deposits.",
            noteAr: "صديق مزيف: «تأمينات» تعني التأمين أو مبالغ الضمان.",
            avoid: true,
          },
        ],
      },
      {
        source: "Unless",
        options: [
          {
            text: "وما لم",
            note: "«ما لم» is the formal Arabic for “unless” and states the condition firmly.",
            noteAr: "«ما لم» هي المقابل الفصيح لـ unless، وتصوغ الشرط بحزم.",
          },
          {
            text: "إلا إذا",
            note: "Correct, but softer; better in speech than in a formal complaint.",
            noteAr: "صحيحة لكنها ألين، وأنسب للكلام منها لشكوى رسمية.",
          },
        ],
      },
      {
        source: "I shall have no choice but to",
        options: [
          {
            text: "فلن يكون أمامي خيار سوى",
            note: "Keeps the measured, firm tone of the English.",
            noteAr: "تحافظ على النبرة الهادئة الحازمة في الأصل.",
          },
        ],
      },
    ],
    keyTerms: [
      { source: "leak", accepted: ["التسريب", "تسريب", "تسرب"] },
      { source: "damp", accepted: ["الرطوبة", "رطوبة"] },
      { source: "withhold", accepted: ["حجب", "احتجاز", "الامتناع عن دفع"] },
      { source: "rent", accepted: ["الإيجار", "إيجار", "الأجرة"] },
    ],
    technique: "Conditionals and a firm formal tone",
    estimatedMinutes: 7,
  },

  // ───────────── Literature ─────────────
  {
    slug: "old-cat",
    title: "The old cat",
    direction: "AR_EN",
    difficulty: "BEGINNER",
    subject: "LITERATURE",
    brief: "The first line of a children's story.",
    sourceText: "كانت القطة العجوز تنام كل صباح على عتبة الباب، وتفتح عينًا واحدة كلما مرّ أحد.",
    suggestions: [
      "Every morning the old cat slept on the doorstep, opening one eye whenever anyone walked past.",
      "Every morning the old cat would sleep on the doorstep and open one eye whenever anyone walked past.",
    ],
    choices: [
      {
        source: "عتبة الباب",
        options: [
          {
            text: "the doorstep",
            note: "One English word for «عتبة الباب».",
            noteAr: "كلمة إنجليزية واحدة تقابل «عتبة الباب».",
          },
          {
            text: "the threshold of the door",
            note: "Literal, and too grand for a cat.",
            noteAr: "حرفية ومفخّمة أكثر مما يليق بقطة.",
            avoid: true,
          },
        ],
      },
      {
        source: "كانت … تنام",
        options: [
          {
            text: "slept",
            note: "With “every morning”, the simple past already shows a habit.",
            noteAr: "مع every morning يدل الماضي البسيط وحده على العادة.",
          },
          {
            text: "would sleep",
            note: "Also shows habit, and sounds like a fond memory.",
            noteAr: "تدل أيضًا على العادة، وتضفي طابع الذكرى الحانية.",
          },
        ],
      },
      {
        source: "كلما مرّ أحد",
        options: [
          {
            text: "whenever anyone walked past",
            note: "«كلما» is “whenever”; “walked past” is more concrete than “passed”.",
            noteAr: "«كلما» تقابل whenever، والفعل الذي يصف المشي يرسم المشهد بدقة أكبر من الفعل العام passed.",
          },
        ],
      },
    ],
    keyTerms: [
      { source: "القطة العجوز", accepted: ["old cat"] },
      { source: "عتبة الباب", accepted: ["doorstep", "door step", "front step"] },
      { source: "عينًا واحدة", accepted: ["one eye"] },
    ],
    technique: "Compact English equivalents",
    estimatedMinutes: 3,
  },
  {
    slug: "station-goodbye",
    title: "Goodbye at the station",
    direction: "EN_AR",
    difficulty: "INTERMEDIATE",
    subject: "LITERATURE",
    brief: "From a short story. Keep the quiet sadness.",
    sourceText:
      "She waved until the train was nothing but a speck on the horizon, then stood a while longer, as though it might change its mind and come back.",
    suggestions: [
      "ظلت تلوّح بيدها حتى لم يبقَ من القطار سوى نقطة صغيرة في الأفق، ثم وقفت برهة أخرى، كأنه قد يعدل عن رأيه ويعود.",
      "ظلت تلوّح بيدها حتى صار القطار نقطة صغيرة في الأفق، ثم بقيت واقفة برهة أخرى، كأنه قد يغيّر رأيه ويعود.",
    ],
    choices: [
      {
        source: "She waved until",
        options: [
          {
            text: "ظلت تلوّح بيدها حتى",
            note: "«ظلّ» with the present tense shows that the waving went on.",
            noteAr: "«ظلّ» مع المضارع تُظهر أن التلويح استمر.",
          },
        ],
      },
      {
        source: "nothing but a speck",
        options: [
          {
            text: "لم يبقَ من القطار سوى نقطة",
            note: "«لم يبقَ … سوى» keeps the force of “nothing but”.",
            noteAr: "تركيب «لم يبقَ … سوى» يحتفظ بقوة nothing but.",
          },
          {
            text: "لا شيء سوى ذرة",
            note: "Literal: turning the train into «لا شيء» blurs the image.",
            noteAr: "حرفية: تحويل القطار إلى «لا شيء» يشوّش الصورة.",
            avoid: true,
          },
        ],
      },
      {
        source: "change its mind",
        options: [
          {
            text: "يعدل عن رأيه",
            note: "Keeps the personification: the train is a person who might think again.",
            noteAr: "تحافظ على التشخيص، فالقطار كإنسان قد يعيد النظر.",
          },
          {
            text: "يغيّر رأيه",
            note: "Also fine, and a little more everyday.",
            noteAr: "صحيحة أيضًا، وأقرب قليلًا إلى لغة الحياة اليومية.",
          },
        ],
      },
    ],
    keyTerms: [
      { source: "waved", accepted: ["تلوح", "لوحت"] },
      { source: "train", accepted: ["القطار", "قطار"] },
      { source: "horizon", accepted: ["الأفق"] },
    ],
    technique: "Duration and personification",
    estimatedMinutes: 6,
  },
  {
    slug: "last-to-leave",
    title: "The last to leave",
    direction: "AR_EN",
    difficulty: "ADVANCED",
    subject: "LITERATURE",
    brief: "The opening of a novel. The tone is quiet and haunting.",
    sourceText:
      "لم يكن في البيت ما يدل على أن أحدًا عاش فيه، سوى رائحة القهوة التي تسكن الجدران، كأنها آخر من غادر.",
    suggestions: [
      "Nothing in the house suggested that anyone had ever lived there, except the smell of coffee that clung to the walls, as if it had been the last to leave.",
      "Nothing in the house showed that anyone had lived there, apart from the smell of coffee lingering in the walls, as though it had been the last to leave.",
    ],
    choices: [
      {
        source: "لم يكن في البيت ما يدل على",
        options: [
          {
            text: "Nothing in the house suggested",
            note: "English puts the negation in the subject: “Nothing … suggested”.",
            noteAr: "تضع الإنجليزية النفي في الفاعل: Nothing … suggested.",
          },
          {
            text: "There was not in the house what indicates",
            note: "Arabic word order carried over word for word.",
            noteAr: "ترتيب الجملة العربية منقول كلمة بكلمة.",
            avoid: true,
          },
        ],
      },
      {
        source: "تسكن الجدران",
        options: [
          {
            text: "clung to the walls",
            note: "«تسكن» personifies the smell; “clung to” or “lingered in” keeps the image in natural English.",
            noteAr: "«تسكن» تشخّص الرائحة، و clung to أو lingered in تحفظان الصورة بإنجليزية طبيعية.",
          },
          {
            text: "lived in the walls",
            note: "Bolder and closer to the Arabic; it can work in a literary text.",
            noteAr: "أجرأ وأقرب إلى الأصل، وقد تنجح في نص أدبي.",
          },
        ],
      },
      {
        source: "كأنها آخر من غادر",
        options: [
          {
            text: "as if it had been the last to leave",
            note: "The past perfect fits a story told in the past.",
            noteAr: "الماضي التام يناسب السرد بصيغة الماضي.",
          },
        ],
      },
    ],
    keyTerms: [
      { source: "البيت", accepted: ["house", "home"] },
      { source: "رائحة القهوة", accepted: ["smell of coffee", "scent of coffee", "aroma of coffee", "coffee smell"] },
      { source: "الجدران", accepted: ["walls"] },
      { source: "آخر من غادر", accepted: ["last to leave", "last one to leave"] },
    ],
    technique: "Negation and exception (لم … سوى)",
    estimatedMinutes: 8,
  },

  // ───────────── Media ─────────────
  {
    slug: "metro-line-opens",
    title: "New metro line",
    direction: "EN_AR",
    difficulty: "BEGINNER",
    subject: "MEDIA",
    brief: "A two-sentence item for a radio news bulletin.",
    sourceText:
      "The new metro line will open to passengers next month. The government says it will carry about 300,000 people a day.",
    suggestions: [
      "يُفتتح خط المترو الجديد أمام الركاب الشهر المقبل، وتقول الحكومة إنه سينقل نحو 300 ألف راكب يوميًا.",
      "سيُفتتح خط المترو الجديد أمام الركاب في الشهر المقبل، وتقول الحكومة إنه سينقل قرابة 300 ألف راكب يوميًا.",
    ],
    choices: [
      {
        source: "will open to passengers",
        options: [
          {
            text: "يُفتتح … أمام الركاب",
            note: "«يُفتتح أمام» is the news collocation for a service opening to the public.",
            noteAr: "«يُفتتح أمام» هي المتلازمة الإخبارية لافتتاح خدمة للجمهور.",
          },
          {
            text: "سيفتح للركاب",
            note: "Understandable, but less usual in news.",
            noteAr: "مفهومة، لكنها أقل شيوعًا في الأخبار.",
          },
        ],
      },
      {
        source: "about",
        options: [
          {
            text: "نحو",
            note: "«نحو» and «قرابة» are the usual news words for an approximate figure.",
            noteAr: "«نحو» و«قرابة» هما الكلمتان المعتادتان في الأخبار للرقم التقريبي.",
          },
          {
            text: "حوالي",
            note: "Common, but editors often prefer «نحو».",
            noteAr: "شائعة، لكن المحررين يفضلون غالبًا «نحو».",
          },
        ],
      },
      {
        source: "300,000 people",
        options: [
          {
            text: "300 ألف راكب",
            note: "Arabic news writes large round numbers with «ألف», and “people” here are passengers.",
            noteAr: "تكتب الأخبار العربية الأعداد الكبيرة المستديرة بكلمة «ألف»، و«الناس» هنا هم الركاب.",
          },
        ],
      },
    ],
    keyTerms: [
      { source: "metro line", accepted: ["خط المترو", "خط مترو"] },
      { source: "passengers", accepted: ["الركاب", "ركاب", "راكب"] },
      { source: "government", accepted: ["الحكومة"] },
    ],
    technique: "Future tense and numbers in news",
    estimatedMinutes: 3,
  },
  {
    slug: "heatwave-warning",
    title: "Heatwave warning",
    direction: "AR_EN",
    difficulty: "INTERMEDIATE",
    subject: "MEDIA",
    brief: "A news-agency line for an English-language news site.",
    sourceText:
      "حذّرت هيئة الأرصاد الجوية من موجة حارة تضرب البلاد اعتبارًا من الغد، ودعت المواطنين إلى تجنب التعرض لأشعة الشمس في أوقات الذروة.",
    suggestions: [
      "The Meteorological Authority has warned of a heatwave hitting the country from tomorrow and urged people to stay out of the sun at peak hours.",
      "The Meteorological Authority warned of a heatwave hitting the country from tomorrow, and called on citizens to avoid the sun during peak hours.",
    ],
    choices: [
      {
        source: "تضرب البلاد",
        options: [
          {
            text: "hitting the country",
            note: "English news also uses “hit” for weather, so the metaphor survives.",
            noteAr: "تستخدم الأخبار الإنجليزية أيضًا الفعل hit مع الطقس، فتبقى الاستعارة.",
          },
          {
            text: "beating the country",
            note: "“Beat” makes the heat sound violent in an odd way.",
            noteAr: "الفعل beat يجعل الحرارة عنيفة على نحو غريب.",
            avoid: true,
          },
        ],
      },
      {
        source: "المواطنين",
        options: [
          {
            text: "people",
            note: "English warnings usually address “people” or “the public”.",
            noteAr: "التحذيرات الإنجليزية تخاطب عادةً people أو the public.",
          },
          {
            text: "citizens",
            note: "Accurate, but formal, and slightly political, for a weather warning.",
            noteAr: "دقيقة، لكنها رسمية وذات وقع سياسي خفيف في تحذير جوي.",
          },
        ],
      },
      {
        source: "أوقات الذروة",
        options: [
          {
            text: "peak hours",
            note: "The set English phrase.",
            noteAr: "العبارة الإنجليزية الثابتة.",
          },
        ],
      },
    ],
    keyTerms: [
      { source: "موجة حارة", accepted: ["heatwave", "heat wave"] },
      { source: "أشعة الشمس", accepted: ["sun", "sunlight"] },
      { source: "أوقات الذروة", accepted: ["peak hours", "peak times", "hottest hours", "hottest part of the day"] },
    ],
    technique: "Weather metaphors and reporting verbs",
    estimatedMinutes: 5,
  },
  {
    slug: "law-for-whom",
    title: "A law for whom?",
    direction: "EN_AR",
    difficulty: "ADVANCED",
    subject: "MEDIA",
    brief: "A sentence from a newspaper analysis of a new competition law.",
    sourceText:
      "Critics argue that the new law, far from protecting consumers, hands even greater power to a handful of firms that already dominate the market.",
    suggestions: [
      "ويرى المنتقدون أن القانون الجديد، بدلًا من أن يحمي المستهلكين، يمنح مزيدًا من النفوذ لحفنة من الشركات التي تهيمن على السوق أصلًا.",
      "ويرى منتقدون أن القانون الجديد، بدلًا من أن يحمي المستهلكين، يمنح نفوذًا أكبر لعدد قليل من الشركات التي تهيمن على السوق أصلًا.",
    ],
    choices: [
      {
        source: "far from protecting consumers",
        options: [
          {
            text: "بدلًا من أن يحمي المستهلكين",
            note: "Turns “far from” into a clear Arabic contrast.",
            noteAr: "تحوّل far from إلى مقابلة عربية واضحة.",
          },
          {
            text: "لا يحمي المستهلكين، بل",
            note: "Splitting it with «لا … بل» is clearer in a long sentence.",
            noteAr: "التقسيم بـ«لا … بل» أوضح في الجملة الطويلة.",
          },
          {
            text: "بعيدًا عن حماية المستهلكين",
            note: "Literal: it suggests distance, not the opposite of protection.",
            noteAr: "حرفية: توحي بالبعد لا بعكس الحماية.",
            avoid: true,
          },
        ],
      },
      {
        source: "a handful of firms",
        options: [
          {
            text: "حفنة من الشركات",
            note: "«حفنة» carries the same disapproving tone.",
            noteAr: "«حفنة» تحمل نبرة الاستهجان نفسها.",
          },
          {
            text: "عدد قليل من الشركات",
            note: "Neutral: it loses the critics' disapproval.",
            noteAr: "محايدة، فتُفقد النص استهجان المنتقدين.",
          },
        ],
      },
      {
        source: "Critics argue",
        options: [
          {
            text: "ويرى المنتقدون",
            note: "«يرى» is the news verb for an opinion, and «و» links it to the paragraph before.",
            noteAr: "«يرى» هو فعل الرأي في الأخبار، والواو تربطه بالفقرة السابقة.",
          },
        ],
      },
    ],
    keyTerms: [
      { source: "consumers", accepted: ["المستهلكين", "المستهلكون", "المستهلك"] },
      { source: "power", accepted: ["النفوذ", "نفوذ", "السلطة", "سلطة", "القوة"] },
      { source: "firms", accepted: ["الشركات", "شركات"] },
      { source: "market", accepted: ["السوق"] },
    ],
    technique: "Contrast and evaluative tone",
    estimatedMinutes: 7,
  },

  // ───────────── Business ─────────────
  {
    slug: "meeting-moved",
    title: "Meeting moved",
    direction: "AR_EN",
    difficulty: "BEGINNER",
    subject: "BUSINESS",
    brief: "A short internal email to colleagues.",
    sourceText: "نود إبلاغكم بأن اجتماع يوم الأربعاء قد تأجل إلى يوم الخميس في الموعد نفسه. نرجو تأكيد حضوركم.",
    suggestions: [
      "We would like to let you know that Wednesday's meeting has been postponed to Thursday at the same time. Please confirm your attendance.",
      "We would like to inform you that Wednesday's meeting has been moved to Thursday at the same time. Please confirm your attendance.",
    ],
    choices: [
      {
        source: "نود إبلاغكم بأن",
        options: [
          {
            text: "We would like to let you know that",
            note: "Polite and current; “inform” is fine but stiffer.",
            noteAr: "مهذبة ومعاصرة، و inform صحيحة لكنها أكثر تكلّفًا.",
          },
          {
            text: "Please note that",
            note: "Shorter, and common in emails.",
            noteAr: "أقصر، وشائعة في رسائل البريد الإلكتروني.",
          },
          {
            text: "We want to inform you by that",
            note: "The preposition in «بأن» doesn't carry over into English.",
            noteAr: "حرف الجر في «بأن» لا ينتقل إلى الإنجليزية.",
            avoid: true,
          },
        ],
      },
      {
        source: "قد تأجل إلى",
        options: [
          {
            text: "has been postponed to",
            note: "“Postponed” or “moved” both say it happens on another day.",
            noteAr: "postponed و moved كلتاهما تعني أنه سيُعقد في يوم آخر.",
          },
          {
            text: "has been delayed to",
            note: "“Delayed” suggests it will start late, not on another day.",
            noteAr: "delayed توحي بأنه سيبدأ متأخرًا، لا في يوم آخر.",
            avoid: true,
          },
        ],
      },
      {
        source: "نرجو تأكيد حضوركم",
        options: [
          {
            text: "Please confirm your attendance.",
            note: "The usual closing request in English.",
            noteAr: "صيغة الطلب الختامية المعتادة في الإنجليزية.",
          },
        ],
      },
    ],
    keyTerms: [
      { source: "اجتماع", accepted: ["meeting"] },
      { source: "تأجل", accepted: ["postponed", "moved", "rescheduled", "put back"] },
      { source: "الخميس", accepted: ["thursday"] },
      { source: "تأكيد", accepted: ["confirm"] },
    ],
    technique: "Polite openings and tense",
    estimatedMinutes: 3,
  },
  {
    slug: "quarterly-results",
    title: "Third-quarter results",
    direction: "EN_AR",
    difficulty: "INTERMEDIATE",
    subject: "BUSINESS",
    brief: "From a company's quarterly report to its shareholders.",
    sourceText:
      "Revenue rose by 12% in the third quarter, driven mainly by strong demand in export markets, while operating costs remained broadly stable.",
    suggestions: [
      "ارتفعت الإيرادات بنسبة 12% في الربع الثالث، مدفوعةً أساسًا بالطلب القوي في أسواق التصدير، في حين ظلت تكاليف التشغيل مستقرة إلى حد كبير.",
      "ارتفعت الإيرادات بنسبة 12% في الربع الثالث، ويعود ذلك أساسًا إلى الطلب القوي في أسواق التصدير، بينما ظلت تكاليف التشغيل مستقرة إلى حد كبير.",
    ],
    choices: [
      {
        source: "rose by 12%",
        options: [
          {
            text: "ارتفعت الإيرادات بنسبة 12%",
            note: "Arabic financial writing needs «بنسبة» before a percentage.",
            noteAr: "لا بد من «بنسبة» قبل النسبة المئوية في الكتابة المالية العربية.",
          },
        ],
      },
      {
        source: "driven mainly by",
        options: [
          {
            text: "مدفوعةً أساسًا بـ",
            note: "Common in Arabic financial news, which borrowed it from English.",
            noteAr: "شائعة في الأخبار المالية العربية التي أخذتها عن الإنجليزية.",
          },
          {
            text: "ويعود ذلك أساسًا إلى",
            note: "More natural Arabic: it gives the cause in a clause of its own.",
            noteAr: "أكثر عربية، إذ تذكر السبب في جملة مستقلة.",
          },
          {
            text: "مقودة بشكل رئيسي",
            note: "Literal: “driven” as in driving a car.",
            noteAr: "ترجمة حرفية لـ driven بمعنى قيادة السيارة.",
            avoid: true,
          },
        ],
      },
      {
        source: "broadly stable",
        options: [
          {
            text: "مستقرة إلى حد كبير",
            note: "«إلى حد كبير» renders “broadly”.",
            noteAr: "«إلى حد كبير» تقابل broadly.",
          },
        ],
      },
    ],
    keyTerms: [
      { source: "revenue", accepted: ["الإيرادات", "إيرادات", "العائدات"] },
      { source: "third quarter", accepted: ["الربع الثالث"] },
      { source: "export markets", accepted: ["أسواق التصدير"] },
      { source: "operating costs", accepted: ["تكاليف التشغيل", "التكاليف التشغيلية", "نفقات التشغيل"] },
    ],
    technique: "Collocations in financial reports",
    estimatedMinutes: 5,
  },
  {
    slug: "force-majeure",
    title: "Force majeure",
    direction: "AR_EN",
    difficulty: "ADVANCED",
    subject: "BUSINESS",
    brief: "A clause from a supply contract between an Egyptian and a British company.",
    sourceText:
      "لا يُعدّ أيٌّ من الطرفين مسؤولًا عن أي تأخير أو إخلال في تنفيذ التزاماته بموجب هذا العقد إذا كان ذلك ناتجًا عن قوة قاهرة.",
    suggestions: [
      "Neither party shall be liable for any delay or failure in performing its obligations under this Agreement if such delay or failure results from force majeure.",
      "Neither party shall be held liable for any delay or failure in performing its obligations under this Agreement where such delay or failure is caused by force majeure.",
    ],
    choices: [
      {
        source: "لا يُعدّ أيٌّ من الطرفين مسؤولًا",
        options: [
          {
            text: "Neither party shall be liable",
            note: "The fixed English drafting formula.",
            noteAr: "صيغة الصياغة القانونية الإنجليزية الثابتة.",
          },
          {
            text: "None of the two parties is considered responsible",
            note: "Literal, and “responsible” is not the legal term.",
            noteAr: "حرفية، وكلمة responsible ليست المصطلح القانوني.",
            avoid: true,
          },
        ],
      },
      {
        source: "قوة قاهرة",
        options: [
          {
            text: "force majeure",
            note: "English contracts keep the French term.",
            noteAr: "تحتفظ العقود الإنجليزية بالمصطلح الفرنسي.",
          },
          {
            text: "overwhelming force",
            note: "Not a legal term in English.",
            noteAr: "ليست مصطلحًا قانونيًا في الإنجليزية.",
            avoid: true,
          },
        ],
      },
      {
        source: "إذا كان ذلك ناتجًا عن",
        options: [
          {
            text: "if such delay or failure results from",
            note: "Legal English repeats the noun with “such” instead of using “it”.",
            noteAr: "تكرر الإنجليزية القانونية الاسم مع such بدل الضمير it.",
          },
        ],
      },
    ],
    keyTerms: [
      { source: "الطرفين", accepted: ["neither party", "either party"] },
      { source: "مسؤولًا", accepted: ["liable", "liability"] },
      { source: "التزاماته", accepted: ["obligations"] },
      { source: "قوة قاهرة", accepted: ["force majeure"] },
    ],
    technique: "Fixed legal terms and “shall”",
    estimatedMinutes: 8,
  },

  // ───────────── Academic ─────────────
  {
    slug: "exam-timetable",
    title: "Exam timetable",
    direction: "EN_AR",
    difficulty: "BEGINNER",
    subject: "ACADEMIC",
    brief: "An announcement on the faculty notice board.",
    sourceText:
      "The final exam timetable will be posted on the faculty website on Monday. Students must check the date and room of each exam.",
    suggestions: [
      "سيُنشر جدول الامتحانات النهائية على الموقع الإلكتروني للكلية يوم الاثنين، وعلى الطلاب التحقق من موعد كل امتحان والقاعة المخصصة له.",
      "يُنشر جدول الامتحانات النهائية على الموقع الإلكتروني للكلية يوم الاثنين، ويجب على الطلاب التحقق من موعد كل امتحان والقاعة المخصصة له.",
    ],
    choices: [
      {
        source: "faculty",
        options: [
          {
            text: "الكلية",
            note: "At a university, “faculty” here is the college, not the teaching staff.",
            noteAr: "في الجامعة، faculty هنا هي الكلية، لا أعضاء هيئة التدريس.",
          },
          {
            text: "هيئة التدريس",
            note: "Another sense of “faculty”, and wrong here.",
            noteAr: "معنى آخر لكلمة faculty، وهو خطأ هنا.",
            avoid: true,
          },
        ],
      },
      {
        source: "room",
        options: [
          {
            text: "القاعة",
            note: "Exams are held in «قاعات», not «غرف».",
            noteAr: "تُعقد الامتحانات في «قاعات» لا في «غرف».",
          },
          {
            text: "الغرفة",
            note: "Sounds like a bedroom or an office.",
            noteAr: "توحي بغرفة نوم أو مكتب.",
            avoid: true,
          },
        ],
      },
      {
        source: "must",
        options: [
          {
            text: "وعلى الطلاب",
            note: "«على» with a noun is a natural, firm way to state an obligation.",
            noteAr: "تركيب «على + اسم» طريقة طبيعية حازمة للتعبير عن الإلزام.",
          },
          {
            text: "ويجب على الطلاب",
            note: "Also correct, and a little more formal.",
            noteAr: "صحيحة أيضًا، وأكثر رسمية قليلًا.",
          },
        ],
      },
    ],
    keyTerms: [
      { source: "timetable", accepted: ["جدول"] },
      { source: "exam", accepted: ["الامتحانات", "امتحان", "الاختبارات", "اختبار"] },
      { source: "faculty", accepted: ["الكلية", "كلية"] },
      { source: "students", accepted: ["الطلاب", "الطلبة"] },
    ],
    technique: "Words with several meanings",
    estimatedMinutes: 3,
  },
  {
    slug: "research-gap",
    title: "A gap in the research",
    direction: "AR_EN",
    difficulty: "INTERMEDIATE",
    subject: "ACADEMIC",
    brief: "A sentence from the literature review of an education thesis.",
    sourceText:
      "على الرغم من كثرة الدراسات التي تناولت ظاهرة التسرب من التعليم، فإن قليلًا منها ركّز على أسبابها في المناطق الريفية.",
    suggestions: [
      "Although many studies have examined school dropout, few have focused on its causes in rural areas.",
      "Although numerous studies have addressed school dropout, few have focused on its causes in rural areas.",
    ],
    choices: [
      {
        source: "على الرغم من كثرة الدراسات التي تناولت",
        options: [
          {
            text: "Although many studies have examined",
            note: "Academic English prefers a verb clause to «كثرة» plus a noun.",
            noteAr: "تفضّل الكتابة الأكاديمية الإنجليزية جملة فعلية على تركيب «كثرة + اسم».",
          },
          {
            text: "Despite the abundance of studies that dealt with",
            note: "Literal and heavy, and “dealt with” is weak in academic English.",
            noteAr: "حرفية وثقيلة، و dealt with ضعيفة في الإنجليزية الأكاديمية.",
            avoid: true,
          },
        ],
      },
      {
        source: "التسرب من التعليم",
        options: [
          {
            text: "school dropout",
            note: "The established English term.",
            noteAr: "المصطلح الإنجليزي المستقر.",
          },
          {
            text: "leakage from education",
            note: "A literal «تسرب» that means nothing in English.",
            noteAr: "ترجمة حرفية لـ«تسرب» لا معنى لها في الإنجليزية.",
            avoid: true,
          },
        ],
      },
      {
        source: "فإن قليلًا منها",
        options: [
          {
            text: "few have",
            note: "English drops the «فإن» that answers «على الرغم».",
            noteAr: "تُحذف «فإنّ» التي تجيب «على الرغم» في الإنجليزية.",
          },
          {
            text: "but few of them",
            note: "“Although … but” is a common error in English.",
            noteAr: "الجمع بين although و but خطأ شائع في الإنجليزية.",
            avoid: true,
          },
        ],
      },
    ],
    keyTerms: [
      { source: "الدراسات", accepted: ["studies", "research"] },
      {
        source: "التسرب من التعليم",
        accepted: ["dropout", "drop out", "dropping out", "early school leaving", "leaving school early"],
      },
      { source: "أسبابها", accepted: ["causes", "reasons"] },
      { source: "المناطق الريفية", accepted: ["rural"] },
    ],
    technique: "Concession and established terms",
    estimatedMinutes: 5,
  },
  {
    slug: "correlation-causation",
    title: "Correlation is not causation",
    direction: "EN_AR",
    difficulty: "ADVANCED",
    subject: "ACADEMIC",
    brief: "From the discussion section of a psychology paper.",
    sourceText:
      "It should be stressed that the correlation observed between screen time and anxiety does not, in itself, establish a causal relationship; other variables, such as sleep quality, may account for both.",
    suggestions: [
      "وتجدر الإشارة إلى أن الارتباط الملحوظ بين وقت استخدام الشاشات والقلق لا يُثبت في حد ذاته وجود علاقة سببية، إذ قد تفسّر متغيرات أخرى، كجودة النوم، كلا الأمرين.",
      "وتجدر الإشارة إلى أن الارتباط الملحوظ بين وقت استخدام الشاشات والقلق لا يُثبت بذاته علاقة سببية، فقد تفسّر متغيرات أخرى، مثل جودة النوم، الأمرين معًا.",
    ],
    choices: [
      {
        source: "It should be stressed that",
        options: [
          {
            text: "وتجدر الإشارة إلى أن",
            note: "The standard Arabic academic formula for drawing attention to a point.",
            noteAr: "الصيغة الأكاديمية العربية المعتادة للفت الانتباه إلى نقطة.",
          },
          {
            text: "يجب أن يُشدَّد على أن",
            note: "A literal passive that reads as translated.",
            noteAr: "مبني للمجهول منقول حرفيًا يكشف أن النص مترجم.",
            avoid: true,
          },
        ],
      },
      {
        source: "account for",
        options: [
          {
            text: "تفسّر",
            note: "Here “account for” means explain.",
            noteAr: "account for هنا بمعنى «تفسّر».",
          },
          {
            text: "تحسب",
            note: "A false friend: “account” as in counting.",
            noteAr: "صديق مزيف: account بمعنى الحساب.",
            avoid: true,
          },
        ],
      },
      {
        source: "causal relationship",
        options: [
          {
            text: "علاقة سببية",
            note: "The fixed term in research methods.",
            noteAr: "المصطلح الثابت في مناهج البحث.",
          },
        ],
      },
    ],
    keyTerms: [
      { source: "correlation", accepted: ["الارتباط", "ارتباط", "العلاقة الارتباطية"] },
      { source: "anxiety", accepted: ["القلق"] },
      { source: "causal", accepted: ["سببية", "السببية"] },
      { source: "variables", accepted: ["متغيرات", "المتغيرات"] },
    ],
    technique: "Careful claims: correlation and causation",
    estimatedMinutes: 8,
  },

  // ───────────── Scientific ─────────────
  {
    slug: "water-cycle",
    title: "The water cycle",
    direction: "EN_AR",
    difficulty: "BEGINNER",
    subject: "SCIENTIFIC",
    brief: "From a primary-school science book.",
    sourceText:
      "When the sun heats the sea, water turns into vapour and rises into the air. The vapour cools, forms clouds and falls back as rain.",
    suggestions: [
      "عندما تُسخّن الشمس مياه البحر، يتحول الماء إلى بخار ويرتفع في الهواء، ثم يبرد البخار فيكوّن السحب، ويعود إلى الأرض على هيئة أمطار.",
      "حين تُسخّن الشمس مياه البحر، يتحول الماء إلى بخار ويصعد في الهواء، ثم يبرد البخار فيكوّن السحب، ويعود إلى الأرض على هيئة مطر.",
    ],
    choices: [
      {
        source: "turns into vapour",
        options: [
          {
            text: "يتحول الماء إلى بخار",
            note: "«يتحول إلى» is the usual verb for a change of state.",
            noteAr: "«يتحول إلى» هو الفعل المعتاد لتغيّر الحالة.",
          },
        ],
      },
      {
        source: "The vapour cools, forms clouds",
        options: [
          {
            text: "ثم يبرد البخار فيكوّن السحب",
            note: "«ثم» and «فـ» show the order of the steps.",
            noteAr: "«ثم» والفاء تبيّنان ترتيب المراحل.",
          },
        ],
      },
      {
        source: "falls back as rain",
        options: [
          {
            text: "ويعود إلى الأرض على هيئة أمطار",
            note: "«على هيئة» means “in the form of”, and “back” becomes «يعود».",
            noteAr: "«على هيئة» تعني «في صورة»، و back تصبح «يعود».",
          },
          {
            text: "يسقط عائدًا كمطر",
            note: "Word for word, and «كـ» here sounds like a comparison.",
            noteAr: "ترجمة كلمة بكلمة، والكاف هنا توحي بالتشبيه.",
            avoid: true,
          },
        ],
      },
    ],
    keyTerms: [
      { source: "vapour", accepted: ["بخار"] },
      { source: "clouds", accepted: ["السحب", "سحب", "الغيوم"] },
      { source: "rain", accepted: ["أمطار", "مطر"] },
    ],
    technique: "Describing a process step by step",
    estimatedMinutes: 3,
  },
  {
    slug: "why-earthquakes",
    title: "Why earthquakes happen",
    direction: "AR_EN",
    difficulty: "INTERMEDIATE",
    subject: "SCIENTIFIC",
    brief: "From a geography textbook for secondary schools.",
    sourceText:
      "تقع معظم الزلازل عند حدود الصفائح التكتونية، حيث تتراكم الضغوط في الصخور على مدى سنوات طويلة ثم تتحرر فجأة.",
    suggestions: [
      "Most earthquakes occur at the boundaries of tectonic plates, where stress builds up in the rocks over many years and is then suddenly released.",
      "Most earthquakes occur along the boundaries of tectonic plates, where stress accumulates in the rocks over many years and is then released suddenly.",
    ],
    choices: [
      {
        source: "حدود الصفائح التكتونية",
        options: [
          {
            text: "the boundaries of tectonic plates",
            note: "Geologists speak of plate “boundaries”.",
            noteAr: "يتحدث الجيولوجيون عن boundaries للصفائح.",
          },
          {
            text: "borders",
            note: "“Borders” are for countries.",
            noteAr: "كلمة borders تُستخدم لحدود الدول.",
            avoid: true,
          },
        ],
      },
      {
        source: "الضغوط",
        options: [
          {
            text: "stress",
            note: "The geological term.",
            noteAr: "المصطلح الجيولوجي.",
          },
          {
            text: "pressures",
            note: "Understandable, but not the technical term.",
            noteAr: "مفهومة، لكنها ليست المصطلح العلمي.",
          },
        ],
      },
      {
        source: "ثم تتحرر فجأة",
        options: [
          {
            text: "and is then suddenly released",
            note: "English uses the passive “is released” for stress.",
            noteAr: "تستخدم الإنجليزية المبني للمجهول is released مع الإجهاد.",
          },
          {
            text: "then liberate themselves suddenly",
            note: "Literal, and it makes the rocks sound alive.",
            noteAr: "حرفية، وتجعل الصخور كأنها كائنات حية.",
            avoid: true,
          },
        ],
      },
    ],
    keyTerms: [
      { source: "الزلازل", accepted: ["earthquakes", "earthquake", "quakes"] },
      { source: "الصفائح التكتونية", accepted: ["tectonic plates", "tectonic plate"] },
      { source: "الصخور", accepted: ["rocks", "rock"] },
      { source: "فجأة", accepted: ["suddenly", "abruptly", "sudden"] },
    ],
    technique: "Technical register and the passive",
    estimatedMinutes: 5,
  },
  {
    slug: "gene-editing-limits",
    title: "The limits of gene editing",
    direction: "EN_AR",
    difficulty: "ADVANCED",
    subject: "SCIENTIFIC",
    brief: "From a science magazine article for educated readers who aren't specialists.",
    sourceText:
      "Although CRISPR has made gene editing faster and cheaper, off-target effects — unintended changes at other sites in the genome — remain a major obstacle to its clinical use.",
    suggestions: [
      "ومع أن تقنية كريسبر جعلت تعديل الجينات أسرع وأقل تكلفة، فإن التأثيرات غير المستهدفة، أي التغيرات غير المقصودة في مواضع أخرى من الجينوم، لا تزال عقبة كبرى أمام استخدامها السريري.",
      "ومع أن تقنية كريسبر جعلت تعديل الجينات أسرع وأرخص، فإن التأثيرات خارج الهدف، أي التغيرات غير المقصودة في مواضع أخرى من الجينوم، ما زالت عقبة كبرى أمام استخدامها السريري.",
    ],
    choices: [
      {
        source: "CRISPR",
        options: [
          {
            text: "تقنية كريسبر",
            note: "Transliterate the name and add «تقنية» so the reader knows what it is.",
            noteAr: "انقل الاسم صوتيًا وأضف كلمة «تقنية» ليعرف القارئ ماهيته.",
          },
          {
            text: "CRISPR",
            note: "Common in specialist texts, but it interrupts Arabic prose for general readers.",
            noteAr: "شائعة في النصوص المتخصصة، لكنها تقطع سياق الجملة العربية عند القارئ العام.",
          },
        ],
      },
      {
        source: "off-target effects",
        options: [
          {
            text: "التأثيرات غير المستهدفة",
            note: "The term used in Arabic biomedical writing.",
            noteAr: "المصطلح المستخدم في الكتابة الطبية الحيوية العربية.",
          },
          {
            text: "التأثيرات خارج الهدف",
            note: "Also found; closer to the English.",
            noteAr: "مستخدمة أيضًا، وأقرب إلى الإنجليزية.",
          },
        ],
      },
      {
        source: "— unintended changes … —",
        options: [
          {
            text: "، أي",
            note: "Arabic rarely sets off an aside with dashes; «أي» introduces the explanation.",
            noteAr: "نادرًا ما تستخدم العربية الشرطتين للاعتراض، و«أي» تقدّم الشرح.",
          },
        ],
      },
    ],
    keyTerms: [
      { source: "gene editing", accepted: ["تعديل الجينات", "تحرير الجينات", "التعديل الجيني", "تعديل الجينوم"] },
      { source: "genome", accepted: ["الجينوم", "المجين"] },
      { source: "obstacle", accepted: ["عقبة", "عائق"] },
      { source: "clinical", accepted: ["السريري", "سريري", "سريرية"] },
    ],
    technique: "New terms and explanatory asides",
    estimatedMinutes: 8,
  },

  // ───────────── Cultural ─────────────
  {
    slug: "first-day-of-eid",
    title: "The first day of Eid",
    direction: "AR_EN",
    difficulty: "BEGINNER",
    subject: "CULTURAL",
    brief: "From a student's blog post for international classmates.",
    sourceText: "في أول أيام العيد، نزور الأقارب بعد الصلاة، ويحصل الأطفال على العيدية.",
    suggestions: [
      "On the first day of Eid, we visit our relatives after the Eid prayer, and the children get their Eid money.",
      "On the first day of Eid, we visit relatives after the Eid prayer, and the children receive their Eid money.",
    ],
    choices: [
      {
        source: "العيدية",
        options: [
          {
            text: "Eid money",
            note: "A short explanation works better than a word the reader doesn't know.",
            noteAr: "الشرح القصير أنفع من كلمة لا يعرفها القارئ.",
          },
          {
            text: "Eidiya, gifts of money",
            note: "Keeps the Arabic word and explains it: good in a text about culture.",
            noteAr: "تحتفظ بالكلمة العربية وتشرحها، وهذا مناسب لنص عن الثقافة.",
          },
          {
            text: "the Eidiya",
            note: "Unexplained, most English readers won't understand it.",
            noteAr: "دون شرح لن يفهمها معظم القراء الإنجليز.",
            avoid: true,
          },
        ],
      },
      {
        source: "الصلاة",
        options: [
          {
            text: "the Eid prayer",
            note: "Name the prayer, or the reader may think of one of the daily prayers.",
            noteAr: "سمِّ الصلاة، وإلا ظن القارئ أنها إحدى الصلوات اليومية.",
          },
        ],
      },
      {
        source: "العيد",
        options: [
          {
            text: "Eid",
            note: "English readers know the word.",
            noteAr: "يعرف القارئ الإنجليزي هذه الكلمة.",
          },
          {
            text: "the feast",
            note: "Correct but vague: which feast?",
            noteAr: "صحيحة لكنها مبهمة: أي عيد؟",
          },
        ],
      },
    ],
    keyTerms: [
      { source: "العيد", accepted: ["eid"] },
      { source: "الأقارب", accepted: ["relatives", "family"] },
      { source: "الصلاة", accepted: ["prayer"] },
      { source: "العيدية", accepted: ["eid money", "eidiya", "eidia", "gifts of money"] },
    ],
    technique: "Borrowing and explaining",
    estimatedMinutes: 3,
  },
  {
    slug: "british-queue",
    title: "The British queue",
    direction: "EN_AR",
    difficulty: "INTERMEDIATE",
    subject: "CULTURAL",
    brief: "From a guide for Egyptian students going to study in the UK. Keep the light humour.",
    sourceText:
      "In Britain, jumping the queue is a serious social offence. Nobody may say a word, but the tutting and the pointed looks will make your mistake perfectly clear.",
    suggestions: [
      "في بريطانيا، يُعدّ تخطي الدور في الطابور مخالفة اجتماعية جسيمة؛ فقد لا ينطق أحد بكلمة، لكن أصوات التذمر والنظرات ذات المغزى ستُشعرك بخطئك بوضوح تام.",
      "في بريطانيا، يُعدّ تخطي الدور في الطابور مخالفة اجتماعية جسيمة، وقد لا ينطق أحد بكلمة، لكن أصوات التذمر والنظرات ذات المغزى ستجعل خطأك واضحًا تمامًا.",
    ],
    choices: [
      {
        source: "jumping the queue",
        options: [
          {
            text: "تخطي الدور",
            note: "The Arabic expression is about your turn («الدور»), not jumping.",
            noteAr: "التعبير العربي يدور حول «الدور»، لا القفز.",
          },
          {
            text: "القفز فوق الطابور",
            note: "Literal: it pictures someone leaping over people.",
            noteAr: "حرفية: ترسم صورة شخص يقفز فوق الناس.",
            avoid: true,
          },
        ],
      },
      {
        source: "tutting",
        options: [
          {
            text: "أصوات التذمر",
            note: "Arabic has no single word for the British “tut”, so say what it means.",
            noteAr: "لا توجد كلمة عربية واحدة تقابل tut البريطانية، فاذكر معناها.",
          },
          {
            text: "طقطقة اللسان",
            note: "Describes the sound, but not the disapproval behind it.",
            noteAr: "تصف الصوت، لكنها لا تنقل الاستياء الذي وراءه.",
          },
        ],
      },
      {
        source: "pointed looks",
        options: [
          {
            text: "النظرات ذات المغزى",
            note: "“Pointed” here means meaningful, not sharp.",
            noteAr: "pointed هنا بمعنى «ذات مغزى»، لا «حادة».",
          },
          {
            text: "النظرات المدببة",
            note: "A literal “pointed” that makes no sense.",
            noteAr: "ترجمة حرفية لـ pointed لا معنى لها.",
            avoid: true,
          },
        ],
      },
    ],
    keyTerms: [
      { source: "Britain", accepted: ["بريطانيا"] },
      { source: "queue", accepted: ["الطابور", "طابور", "الصف", "الدور"] },
      { source: "offence", accepted: ["مخالفة", "خطأ", "ذنب"] },
      { source: "looks", accepted: ["النظرات", "نظرات"] },
    ],
    technique: "Describing behaviour particular to a culture",
    estimatedMinutes: 6,
  },
  {
    slug: "upper-egypt-hospitality",
    title: "You won't leave hungry",
    direction: "AR_EN",
    difficulty: "ADVANCED",
    subject: "CULTURAL",
    brief: "From a travel essay on Egyptian hospitality for English-speaking readers.",
    sourceText:
      "إذا زرت بيتًا في صعيد مصر، فلن يسمح لك أهله بالانصراف قبل أن تتناول الطعام، ولو أقسمت أنك شبعان؛ فرفض الضيافة هناك يكاد يكون إهانة.",
    suggestions: [
      "If you visit a home in Upper Egypt, your hosts will not let you leave before you have eaten, even if you swear you are full; there, turning down hospitality is almost an insult.",
      "If you visit a home in Upper Egypt, your hosts won't let you leave until you've eaten, even if you swear you're full, because turning down hospitality there is almost an insult.",
    ],
    choices: [
      {
        source: "صعيد مصر",
        options: [
          {
            text: "Upper Egypt",
            note: "The established English name. “Upper” follows the Nile, which flows north.",
            noteAr: "الاسم الإنجليزي المستقر، وكلمة Upper تتبع مجرى النيل الذي يجري شمالًا.",
          },
          {
            text: "the Sa'id of Egypt",
            note: "A transliteration that means nothing to most readers.",
            noteAr: "نقل صوتي لا يعني شيئًا لمعظم القراء.",
            avoid: true,
          },
        ],
      },
      {
        source: "أهله",
        options: [
          {
            text: "your hosts",
            note: "«أهله» are the people of the house, who are your hosts.",
            noteAr: "«أهله» هم أهل البيت، أي مضيفوك.",
          },
          {
            text: "its people",
            note: "A literal «أهله» that is unclear in English.",
            noteAr: "ترجمة حرفية لـ«أهله» غامضة في الإنجليزية.",
            avoid: true,
          },
        ],
      },
      {
        source: "ولو أقسمت أنك شبعان",
        options: [
          {
            text: "even if you swear you are full",
            note: "Keep the oath: it shows how hard guests try to refuse.",
            noteAr: "احتفظ بالقسم، فهو يبيّن مدى إصرار الضيف على الرفض.",
          },
        ],
      },
    ],
    keyTerms: [
      { source: "صعيد مصر", accepted: ["upper egypt"] },
      { source: "شبعان", accepted: ["full"] },
      { source: "الضيافة", accepted: ["hospitality"] },
      { source: "إهانة", accepted: ["insult", "offence", "offense", "rude"] },
    ],
    technique: "Explaining customs without lecturing",
    estimatedMinutes: 7,
  },
];
