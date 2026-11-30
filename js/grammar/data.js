/* =====================================================================
   GRAMMAR DATA — faqat shu faylni tahrirlaysiz, app.js ga tegmaysiz.

   1) Mavzu sarlavhasini qo'shish ("Tez orada" kartasi):
        stub("A1", "plural", "Plural nouns", "Ko'plik shakli"),
      id avtomatik yasaladi: "a1-plural"

   2) Mavzuni to'liq darsga aylantirish: stub(...) qatorini o'sha joyda
      quyidagi shakldagi obyekt bilan almashtiring (namuna pastda: a1-to-be).
      Tartib massivdagi joylashuvga qarab belgilanadi.

   Mashqda "answers" — qabul qilinadigan BARCHA to'g'ri variantlar.
   ===================================================================== */

const GRAMMAR_LEVELS = [
  { code: "A1", name: "Beginner" },
  { code: "A2", name: "Elementary" },
  { code: "B1", name: "Intermediate" },
  { code: "B2", name: "Upper-Intermediate" }
];

const stub = (level, slug, title, uz) => ({
  id: `${level.toLowerCase()}-${slug}`, level, title, uz
});

const GRAMMAR_TOPICS = [
  /* ===================== A1 ===================== */
  {
    id: "a1-to-be", level: "A1", title: "To be: am / is / are", uz: "Bo'lmoq fe'li",
    situation: "Siz yangi ish joyida o'zingizni tanishtiryapsiz: «Men Alisherman. Men ustaman.»",
    rule: "Ingliz tilida har bir gapda fe'l bo'lishi shart. O'zbek tilida «Men usta» deymiz, ingliz tilida esa «Men BO'LAMAN usta» deb to'liq aytiladi.",
    formula: "I + am | He / She / It + is | We / You / They + are",
    compare: "O'zbek tilida «-man, -san, -miz» qo'shimchalari bu vazifani bajaradi. Inglizchada ular alohida so'z: am, is, are.",
    examples: [
      { en: "I am a plumber.", uz: "Men santexnikman." },
      { en: "She is at work.", uz: "U ishda." },
      { en: "We are from Uzbekistan.", uz: "Biz O'zbekistondanmiz." },
      { en: "It is not expensive.", uz: "U qimmat emas." }
    ],
    mistake: { wrong: "He teacher.", right: "He is a teacher.", note: "O'zbeklar ko'pincha is/am/are ni tushirib qoldiradi." },
    exercises: [
      { uz: "Men haydovchiman.", answers: ["I am a driver."], hint: "I + am + a + kasb" },
      { uz: "U uyda.", answers: ["He is at home.", "She is at home.", "It is at home."], hint: "at home" },
      { uz: "Biz ishdamiz.", answers: ["We are at work."], hint: "We + are" }
    ]
  },
  stub("A1", "pronouns", "Subject pronouns", "Kishilik olmoshlari"),
  {
    id: "a1-articles", level: "A1", title: "Articles: a / an / the", uz: "Artikllar",
    situation: "Do'konda aytasiz: «Menga bitta olma kerak.»",
    rule: "a / an — «bitta, biror» (birinchi marta aytilganda). the — aniq, ikkala tomon biladigan narsa. Unli tovushdan oldin an ishlatiladi.",
    formula: "a + undosh tovush (a car) | an + unli tovush (an apple) | the + aniq narsa",
    compare: "O'zbek tilida artikl yo'q. «Bitta» ma'nosi kontekstdan tushuniladi; inglizchada esa a/an har safar yoziladi.",
    examples: [
      { en: "I need a pen.", uz: "Menga ruchka kerak." },
      { en: "She has an orange.", uz: "Uning apelsini bor." },
      { en: "Open the door, please.", uz: "Eshikni oching, iltimos." }
    ],
    mistake: { wrong: "I have car.", right: "I have a car.", note: "Sanaladigan birlik otdan oldin a/an tushib qolmasin." },
    exercises: [
      { uz: "Menda bitta mashina bor.", answers: ["I have a car."], hint: "a car" },
      { uz: "Eshikni oching.", answers: ["Open the door."], hint: "the door" }
    ]
  },
  stub("A1", "plural", "Plural nouns", "Ko'plik shakli"),
  stub("A1", "this-that", "This / That / These / Those", "Ko'rsatish olmoshlari"),
  stub("A1", "possessive-adjectives", "Possessive adjectives (my, your...)", "Egalik sifatlari"),
  stub("A1", "possessive-s", "Possessive 's", "Egalik qo'shimchasi 's"),
  stub("A1", "there-is-are", "There is / There are", "Borlikni ifodalash"),
  stub("A1", "have-got", "Have got / Has got", "Egalik: have got"),
  stub("A1", "present-simple", "Present Simple: affirmative", "Hozirgi oddiy zamon: darak gap"),
  stub("A1", "present-simple-negative", "Present Simple: negative", "Hozirgi oddiy zamon: inkor"),
  stub("A1", "present-simple-questions", "Present Simple: questions", "Hozirgi oddiy zamon: savol"),
  stub("A1", "adverbs-of-frequency", "Adverbs of frequency", "Takroriylik ravishlari"),
  stub("A1", "can", "Can / Can't", "Qila olish"),
  stub("A1", "imperatives", "Imperatives", "Buyruq gaplar"),
  stub("A1", "question-words", "Question words", "So'roq so'zlar"),
  stub("A1", "prepositions-place", "Prepositions of place", "Joy predloglari"),
  stub("A1", "prepositions-time", "Prepositions of time", "Vaqt predloglari"),
  stub("A1", "countable-uncountable", "Countable and uncountable nouns", "Sanaladigan va sanalmaydigan otlar"),
  stub("A1", "some-any", "Some / Any", "Some va any"),
  stub("A1", "how-much-many", "How much / How many", "Qancha? Nechta?"),
  stub("A1", "object-pronouns", "Object pronouns", "To'ldiruvchi olmoshlar"),
  stub("A1", "like-ing", "Like / Love / Hate + -ing", "Yoqtirish fe'llari"),
  stub("A1", "present-continuous", "Present Continuous", "Hozirgi davomli zamon"),
  stub("A1", "simple-vs-continuous", "Present Simple vs Present Continuous", "Ikki zamon farqi"),
  stub("A1", "was-were", "Past Simple: was / were", "O'tgan zamon: to be"),
  stub("A1", "past-regular", "Past Simple: regular verbs", "O'tgan zamon: to'g'ri fe'llar"),
  stub("A1", "past-irregular", "Past Simple: irregular verbs", "O'tgan zamon: noto'g'ri fe'llar"),
  stub("A1", "adjectives", "Adjectives: word order", "Sifatlar va so'z tartibi"),
  stub("A1", "want-would-like", "Want / Would like", "Xohlash: want va would like"),

  /* ===================== A2 ===================== */
  stub("A2", "past-negatives-questions", "Past Simple: negatives and questions", "O'tgan zamon: inkor va savol"),
  stub("A2", "comparatives", "Comparative adjectives", "Qiyosiy daraja"),
  stub("A2", "superlatives", "Superlative adjectives", "Orttirma daraja"),
  stub("A2", "going-to", "Going to: plans", "Rejalar: going to"),
  stub("A2", "will", "Will: predictions and offers", "Will: bashorat va taklif"),
  stub("A2", "must-mustnt", "Must / Mustn't", "Majburiyat va taqiq"),
  stub("A2", "have-to", "Have to / Don't have to", "Zaruriyat"),
  stub("A2", "should", "Should / Shouldn't", "Maslahat"),
  stub("A2", "adverbs-manner", "Adverbs of manner", "Holat ravishlari"),
  stub("A2", "too-enough", "Too / Enough", "Too va enough"),
  stub("A2", "a-lot-of-much-many", "A lot of / Much / Many", "Miqdor so'zlari"),
  stub("A2", "a-little-a-few", "A little / A few", "A little va a few"),
  stub("A2", "past-continuous", "Past Continuous", "O'tgan davomli zamon"),
  stub("A2", "past-simple-vs-continuous", "Past Simple vs Past Continuous", "O'tgan zamonlar farqi"),
  stub("A2", "present-perfect-experience", "Present Perfect: ever / never", "Hayotiy tajriba"),
  stub("A2", "present-perfect-just-yet", "Present Perfect: just / already / yet", "Yaqinda tugagan ish"),
  stub("A2", "could", "Could / Couldn't", "O'tgan zamonda qila olish"),
  stub("A2", "verb-ing-infinitive", "Verb + -ing or to + infinitive", "Fe'l + ing yoki to"),
  stub("A2", "something-anything", "Something / Anything / Nothing", "Noaniq olmoshlar"),
  stub("A2", "used-to", "Used to", "Avvalgi odatlar"),
  stub("A2", "present-continuous-future", "Present Continuous for future", "Kelajak rejalari"),
  stub("A2", "phrasal-verbs-basic", "Phrasal verbs (basic)", "Frazali fe'llar"),

  /* ===================== B1 ===================== */
  stub("B1", "present-perfect-for-since", "Present Perfect: for / since", "Davomiylik: for va since"),
  stub("B1", "present-perfect-vs-past", "Present Perfect vs Past Simple", "Ikki zamon farqi"),
  stub("B1", "present-perfect-continuous", "Present Perfect Continuous", "Hozirgi tugallangan davomli"),
  stub("B1", "past-perfect", "Past Perfect", "O'tgan tugallangan zamon"),
  stub("B1", "zero-conditional", "Zero Conditional", "Shart gaplar (0-tur)"),
  stub("B1", "first-conditional", "First Conditional", "Shart gaplar (1-tur)"),
  stub("B1", "second-conditional", "Second Conditional", "Shart gaplar (2-tur)"),
  stub("B1", "passive-present-past", "Passive: present and past simple", "Majhul nisbat"),
  stub("B1", "defining-relative", "Defining relative clauses", "Aniqlovchi ergash gaplar"),
  stub("B1", "non-defining-relative", "Non-defining relative clauses", "Izohlovchi ergash gaplar"),
  stub("B1", "reported-statements", "Reported speech: statements", "Ko'chirma gap: darak"),
  stub("B1", "reported-questions", "Reported speech: questions", "Ko'chirma gap: savol"),
  stub("B1", "modals-deduction", "Modals of deduction", "Taxmin: must, might, can't"),
  stub("B1", "used-to-get-used-to", "Used to / Be used to / Get used to", "Odatlanish"),
  stub("B1", "gerund-infinitive", "Gerund or infinitive", "Gerund va infinitiv"),
  stub("B1", "question-tags", "Question tags", "Ajratma savollar"),
  stub("B1", "will-vs-going-to", "Will vs Going to", "Kelajak: will va going to"),
  stub("B1", "wish-past", "Wish + past simple", "Armon: wish"),
  stub("B1", "make-let-allow", "Make / Let / Allow", "Ruxsat va majbur qilish"),
  stub("B1", "linking-words", "Linking words", "Bog'lovchi so'zlar"),
  stub("B1", "both-either-neither", "Both / Either / Neither", "Both, either, neither"),
  stub("B1", "indirect-questions", "Indirect questions", "Bavosita savollar"),

  /* ===================== B2 ===================== */
  stub("B2", "third-conditional", "Third Conditional", "Shart gaplar (3-tur)"),
  stub("B2", "mixed-conditionals", "Mixed conditionals", "Aralash shart gaplar"),
  stub("B2", "wish-if-only", "Wish / If only (regrets)", "Afsus: wish va if only"),
  stub("B2", "passive-advanced", "Passive: advanced", "Majhul nisbat (kengaytma)"),
  stub("B2", "causative", "Causative: have something done", "Boshqa kishiga bajartirish"),
  stub("B2", "past-perfect-continuous", "Past Perfect Continuous", "O'tgan tugallangan davomli"),
  stub("B2", "future-perfect", "Future Perfect and Continuous", "Kelajak: perfect va continuous"),
  stub("B2", "modals-past", "Modals of past deduction", "O'tmish haqida taxmin"),
  stub("B2", "inversion", "Inversion", "Inversiya"),
  stub("B2", "participle-clauses", "Participle clauses", "Sifatdosh oborotlari")
];
