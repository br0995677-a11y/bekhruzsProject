/* ================= SITE DATA ================= */
const SITE_DATA = {
  grammar: [
    {
      id: "to-be-a1",
      level: "A1",
      stage: "Stage 1",
      title: "Verb 'to be' (am / is / are)",
      description: "Introducing yourself and forming simple affirmative, negative, and question sentences.",
      url: "lesson.html?type=grammar&id=to-be-a1"
    },
    {
      id: "present-simple-a1",
      level: "A1",
      stage: "Stage 2",
      title: "Present Simple Tense",
      description: "Talking about daily routines, habits, and general facts.",
      url: "lesson.html?type=grammar&id=present-simple-a1"
    },
    {
      id: "past-simple-a2",
      level: "A2",
      stage: "Stage 2",
      title: "Past Simple vs. Past Continuous",
      description: "Distinguishing completed past events from ongoing actions in the past.",
      url: "lesson.html?type=grammar&id=past-simple-a2"
    },
    {
      id: "present-perfect-b1",
      level: "B1",
      stage: "Stage 1",
      title: "Present Perfect with 'for' and 'since'",
      description: "Connecting past beginnings with present duration and results.",
      url: "lesson.html?type=grammar&id=present-perfect-b1"
    },
    {
      id: "second-conditional-b2",
      level: "B2",
      stage: "Stage 2",
      title: "Conditionals & Hypotheticals",
      description: "Expressing imaginary situations, advice, and unreal outcomes.",
      url: "lesson.html?type=grammar&id=second-conditional-b2"
    }
  ],

  vocabulary: [
    {
      id: "daily-life-a1",
      level: "A1",
      stage: "Stage 1",
      title: "Greetings, Numbers & Family",
      description: "Essential everyday words for basic introductions and simple conversations.",
      url: "lesson.html?type=vocabulary&id=daily-life-a1"
    },
    {
      id: "travel-a2",
      level: "A2",
      stage: "Stage 2",
      title: "Transport & Travel Situations",
      description: "Practical vocabulary for stations, tickets, directions, and trips.",
      url: "lesson.html?type=vocabulary&id=travel-a2"
    },
    {
      id: "collocations-b1",
      level: "B1",
      stage: "Stage 2",
      title: "Common Collocations with 'make', 'do', 'get', 'take'",
      description: "Natural word combinations that make your English sound more fluent.",
      url: "lesson.html?type=vocabulary&id=collocations-b1"
    }
  ],

  articles: [
    {
      id: "morning-routine-a1",
      level: "A1",
      stage: "Stage 2",
      title: "A Quiet Morning in the Village",
      description: "Short, clear sentences using Present Simple and everyday time words.",
      url: "article.html?id=morning-routine-a1"
    },
    {
      id: "learning-habits-b1",
      level: "B1",
      stage: "Stage 1",
      title: "Why Short Daily Study Beats Long Cramming",
      description: "A B1 reading passage on spaced repetition, focus, and steady progress.",
      url: "article.html?id=learning-habits-b1"
    }
  ],

  listening: [
    {
      id: "coffee-shop-a1",
      level: "A1",
      stage: "Stage 1",
      title: "Ordering at a Small Cafe",
      description: "Slow, clear dialogue with simple questions and everyday polite phrases.",
      url: "listening-item.html?id=coffee-shop-a1"
    },
    {
      id: "study-podcast-b1",
      level: "B1",
      stage: "Stage 2",
      title: "Podcast: Building a Reading Habit",
      description: "Natural-paced conversation with comprehension questions and key phrases.",
      url: "listening-item.html?id=study-podcast-b1"
    }
  ]
};

/* ================= HOME PAGE INTERACTIVE DEMO DATA ================= */
const HERO_INTERACTIVE_DEMO = {
  correctFirstVerb: "is",
  correctSecondVerb: "are",
  initialFeedback: 'Tip: Select <strong>is</strong> to complete the first subject naturally.',
  successFeedback: 'Great! <strong>"She is"</strong> (singular) pairs naturally with <strong>"we are"</strong> (plural).',
  warningTemplate: (chosen) =>
    `<strong>"${chosen}"</strong> doesn't match <em>"She"</em> here. Try <strong>is</strong> for third-person singular.`
};