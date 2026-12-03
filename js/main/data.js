/* ================= SITE DATA (katalog sahifalari uchun, o'zgarmagan) ================= */
const SITE_DATA = {
  grammar: [
    { id: "to-be-a1", level: "A1", stage: "Stage 1", title: "Verb 'to be' (am / is / are)", description: "Introducing yourself and forming simple affirmative, negative, and question sentences.", url: "lesson.html?type=grammar&id=to-be-a1" },
    { id: "present-simple-a1", level: "A1", stage: "Stage 2", title: "Present Simple Tense", description: "Talking about daily routines, habits, and general facts.", url: "lesson.html?type=grammar&id=present-simple-a1" },
    { id: "past-simple-a2", level: "A2", stage: "Stage 2", title: "Past Simple vs. Past Continuous", description: "Distinguishing completed past events from ongoing actions in the past.", url: "lesson.html?type=grammar&id=past-simple-a2" },
    { id: "present-perfect-b1", level: "B1", stage: "Stage 1", title: "Present Perfect with 'for' and 'since'", description: "Connecting past beginnings with present duration and results.", url: "lesson.html?type=grammar&id=present-perfect-b1" },
    { id: "second-conditional-b2", level: "B2", stage: "Stage 2", title: "Conditionals & Hypotheticals", description: "Expressing imaginary situations, advice, and unreal outcomes.", url: "lesson.html?type=grammar&id=second-conditional-b2" }
  ],
  vocabulary: [
    { id: "daily-life-a1", level: "A1", stage: "Stage 1", title: "Greetings, Numbers & Family", description: "Essential everyday words for basic introductions and simple conversations.", url: "lesson.html?type=vocabulary&id=daily-life-a1" },
    { id: "travel-a2", level: "A2", stage: "Stage 2", title: "Transport & Travel Situations", description: "Practical vocabulary for stations, tickets, directions, and trips.", url: "lesson.html?type=vocabulary&id=travel-a2" },
    { id: "collocations-b1", level: "B1", stage: "Stage 2", title: "Common Collocations with 'make', 'do', 'get', 'take'", description: "Natural word combinations that make your English sound more fluent.", url: "lesson.html?type=vocabulary&id=collocations-b1" }
  ],
  articles: [
    { id: "morning-routine-a1", level: "A1", stage: "Stage 2", title: "A Quiet Morning in the Village", description: "Short, clear sentences using Present Simple and everyday time words.", url: "article.html?id=morning-routine-a1" },
    { id: "learning-habits-b1", level: "B1", stage: "Stage 1", title: "Why Short Daily Study Beats Long Cramming", description: "A B1 reading passage on spaced repetition, focus, and steady progress.", url: "article.html?id=learning-habits-b1" }
  ],
  listening: [
    { id: "coffee-shop-a1", level: "A1", stage: "Stage 1", title: "Ordering at a Small Cafe", description: "Slow, clear dialogue with simple questions and everyday polite phrases.", url: "listening-item.html?id=coffee-shop-a1" },
    { id: "study-podcast-b1", level: "B1", stage: "Stage 2", title: "Podcast: Building a Reading Habit", description: "Natural-paced conversation with comprehension questions and key phrases.", url: "listening-item.html?id=study-podcast-b1" }
  ]
};

/* ================= BOSH SAHIFA MA'LUMOTLARI (O'zbekcha) ================= */
const HOME_PILLARS = [
  {
    title: "Bosqichma-bosqich tizim",
    text: "Mavzular murakkablik darajasiga (CEFR A1–B2) qarab qat'iy tartiblangan. Keyingi qadamga o'tishdan oldin poydevor mustahkamlanadi."
  },
  {
    title: "Toza inglizcha muhit",
    text: "So'zlarni o'zbekcha tarjima bilan emas, kontekst va inglizcha izohlar orqali tushunasiz. Shunda tabiiy fikrlash ko'nikmasi shakllanadi."
  },
  {
    title: "Jonli Britaniya talaffuzi",
    text: "Har bir so'z va gapni to'g'ri aksentda tinglang va talaffuzingizni mashq qiling."
  },
  {
    title: "Shaxsiy AI suhbatdosh",
    text: "Gapirishdan uyalmang. Istalgan vaqtda muloqot qilish mumkin bo'lgan virtual hamroh doim yoningizda."
  }
];

const HOME_AUDIENCE = [
  {
    title: "Mustaqil o'rganuvchilar",
    text: "Repetitor yoki o'quv markazga borish imkoni yo'q, lekin kuchli bilimga intilayotgan yoshlar uchun."
  },
  {
    title: "Poydevorini mustahkamlamoqchi bo'lganlar",
    text: "Grammatika va so'z boyligidagi bo'shliqlarni tizimli to'ldirishni istaganlar uchun."
  },
  {
    title: "Xalqaro imtihonlarga tayyorlanuvchilar",
    text: "IELTS yoki SAT kabi imtihonlarga o'tishdan oldin mustahkam baza yaratmoqchi bo'lganlar uchun."
  }
];

/* Mini-demo: Britaniya aksenti (en-GB) va ma'noni topish.
   Ma'no variantlari ataylab inglizcha: "toza inglizcha muhit" tamoyiliga mos. */
const TRY_IT_WORDS = [
  {
    word: "schedule",
    ipa: "/ˈʃedjuːl/",
    options: ["a plan with times for things you will do", "a place where you buy food", "a very small bag"],
    correct: 0,
    explain: "Britaniya aksentida <strong>schedule</strong> «shed-yool» deb o'qiladi. Amerikada esa «sked-yool»."
  },
  {
    word: "tomato",
    ipa: "/təˈmɑːtəʊ/",
    options: ["a red vegetable or fruit used in salads", "a kind of cold drink", "a tool for cutting paper"],
    correct: 0,
    explain: "Britaniya aksentida <strong>tomato</strong> «tuh-MAH-toh» deb o'qiladi."
  },
  {
    word: "garage",
    ipa: "/ˈɡærɑːʒ/",
    options: ["a room or building for keeping a car", "a person who cooks in a restaurant", "a road with many shops"],
    correct: 0,
    explain: "Britaniya aksentida urg'u birinchi bo'g'inda: <strong>GA-rahzh</strong>."
  }
];

const TRY_IT_TEXT = {
  start: "Avval tinglang, so'ng to'g'ri izohni tanlang.",
  success: (explain) => `To'g'ri! ${explain}`,
  warning: "Yana urinib ko'ring. So'zni qayta tinglab, mos izohni tanlang.",
  noVoice: "Bu qurilmada Britaniya ovozi topilmadi. Standart inglizcha ovoz ishlatiladi.",
  finish: (score, total) => `Tabriklaymiz! ${total} tadan ${score} tasini birinchi urinishda topdingiz.`
};
