/* =====================================================================
   READING DATA — faqat shu faylni tahrirlaysiz, app.js ga tegmaysiz.

   1) Sarlavha qo'shish ("Tez orada" kartasi):
        stub("A1", "my-day", "My Day", "Mening kunim", "Kundalik hayot"),

   2) To'liq matn qo'shish: stub(...) qatorini o'sha joyda quyidagi
      shakldagi obyekt bilan almashtiring (namuna pastda).
        text:  paragraflar massivi
        words: kalit so'zlar. Matnda shu so'zlar belgilanadi va ustiga
               bosilganda/olib borilganda o'zbekcha tarjimasi chiqadi.
               "en" — so'zning asosiy shakli (buy → buys, buying ham topiladi).

   "topic" qiymatlari bir xil yozilsa, mavzu tugmalari avtomatik yig'iladi.
   ===================================================================== */

const READING_LEVELS = [
  { code: "A1", name: "Beginner" },
  { code: "A2", name: "Elementary" },
  { code: "B1", name: "Intermediate" },
  { code: "B2", name: "Upper-Intermediate" }
];

const stub = (level, slug, title, uz, topic) => ({
  id: `${level.toLowerCase()}-${slug}`, level, title, uz, topic
});

const READING_TEXTS = [
  /* ===================== A1 ===================== */
  {
    id: "a1-my-family", level: "A1", topic: "Oila",
    title: "My Family", uz: "Mening oilam",
    text: [
      "My name is Dilnoza. I am twelve years old. I live in Samarkand with my family. I have a mother, a father and a little brother.",
      "My father is a driver. My mother is a teacher. My brother is five years old. He likes cars. On Fridays, my grandmother comes to our house. We cook plov together and we are very happy."
    ],
    words: [
      { en: "family", uz: "oila" }, { en: "live", uz: "yashamoq" }, { en: "little", uz: "kichkina" },
      { en: "driver", uz: "haydovchi" }, { en: "teacher", uz: "o'qituvchi" },
      { en: "grandmother", uz: "buvi" }, { en: "cook", uz: "pishirmoq" }
    ]
  },
  {
    id: "a1-at-the-market", level: "A1", topic: "Oziq-ovqat",
    title: "At the Market", uz: "Bozorda",
    text: [
      "It is Saturday morning. Aziz goes to the market with his mother. The market is big and busy. There are many fruits and vegetables.",
      "His mother buys tomatoes, onions and carrots. Aziz likes apples. \"How much are the apples?\" he asks. \"Ten thousand som a kilo,\" says the seller. Aziz buys one kilo of apples. They go home with two heavy bags."
    ],
    words: [
      { en: "market", uz: "bozor" }, { en: "busy", uz: "gavjum" }, { en: "fruit", uz: "meva" },
      { en: "vegetable", uz: "sabzavot" }, { en: "buy", uz: "sotib olmoq" },
      { en: "seller", uz: "sotuvchi" }, { en: "heavy", uz: "og'ir" }, { en: "bag", uz: "sumka, xalta" }
    ]
  },
  stub("A1", "my-day", "My Day", "Mening kunim", "Kundalik hayot"),
  stub("A1", "weather-today", "The Weather Today", "Bugungi ob-havo", "Tabiat"),
  stub("A1", "my-best-friend", "My Best Friend", "Eng yaqin do'stim", "Oila"),

  /* ===================== A2 ===================== */
  {
    id: "a2-train-to-bukhara", level: "A2", topic: "Sayohat",
    title: "A Train to Bukhara", uz: "Buxoroga poyezdda",
    text: [
      "Last summer, I travelled from Tashkent to Bukhara by train. The journey took about four hours. I sat next to the window and watched the fields and small villages. A friendly woman offered me some tea and sweets.",
      "In Bukhara, I stayed in a small hotel near the old city. In the evening, I walked around Lyabi Hauz and tried delicious local food. It was a short trip, but I enjoyed every minute."
    ],
    words: [
      { en: "journey", uz: "yo'l, safar" }, { en: "window", uz: "deraza" }, { en: "village", uz: "qishloq" },
      { en: "offer", uz: "taklif qilmoq" }, { en: "stay", uz: "qolmoq, turmoq" },
      { en: "local", uz: "mahalliy" }, { en: "enjoy", uz: "zavqlanmoq" }
    ]
  },
  stub("A2", "shopping-for-clothes", "Shopping for Clothes", "Kiyim xaridi", "Kundalik hayot"),
  stub("A2", "visit-to-the-doctor", "A Visit to the Doctor", "Shifokor qabulida", "Salomatlik"),
  stub("A2", "favourite-sport", "My Favourite Sport", "Mening sevimli sportim", "Sport"),

  /* ===================== B1 ===================== */
  {
    id: "b1-why-sleep-matters", level: "B1", topic: "Salomatlik",
    title: "Why Sleep Matters", uz: "Uyqu nega muhim",
    text: [
      "Many people think that sleep is a waste of time, especially when they have a lot of work to do. However, scientists have shown that sleep is essential for both the body and the mind. While we sleep, our brain organises what we have learned during the day, and our body repairs itself.",
      "People who sleep less than six hours a night often find it hard to concentrate and are more likely to feel stressed. To sleep better, experts recommend going to bed at the same time every night, avoiding screens an hour before bed, and keeping the bedroom cool and quiet."
    ],
    words: [
      { en: "essential", uz: "juda zarur" }, { en: "repair", uz: "tiklamoq, tuzatmoq" },
      { en: "concentrate", uz: "diqqatni jamlamoq" }, { en: "stressed", uz: "stressdagi, asabiy" },
      { en: "recommend", uz: "tavsiya qilmoq" }, { en: "avoid", uz: "qochmoq, chetlab o'tmoq" }
    ]
  },
  stub("B1", "smartphones-and-teenagers", "Smartphones and Teenagers", "Smartfonlar va o'smirlar", "Texnologiya"),
  stub("B1", "learning-a-language", "How to Learn a Language", "Til o'rganish usullari", "Madaniyat"),
  stub("B1", "a-trip-to-the-mountains", "A Trip to the Mountains", "Tog'larga sayohat", "Tabiat"),

  /* ===================== B2 ===================== */
  {
    id: "b2-remote-work", level: "B2", topic: "Ish",
    title: "The Rise of Remote Work", uz: "Masofaviy ish ommalashmoqda",
    text: [
      "Over the past decade, remote work has shifted from a rare privilege to a mainstream option for millions of employees. Supporters argue that it saves commuting time, reduces office costs and gives workers greater control over their schedules. Critics, however, point out that working from home can blur the boundary between professional and private life, leading to isolation and burnout.",
      "Whether remote work proves sustainable in the long term may depend on how companies adapt. Organisations that invest in clear communication, regular team meetings and fair performance measures tend to retain motivated staff, whereas those that simply expect employees to stay available around the clock risk losing their best talent."
    ],
    words: [
      { en: "mainstream", uz: "ommabop, keng tarqalgan" }, { en: "commuting", uz: "ishga qatnash" },
      { en: "blur", uz: "xiralashtirmoq, chegarani yo'qotmoq" }, { en: "isolation", uz: "yolg'izlik" },
      { en: "burnout", uz: "kuchdan ketish, charchab ketish" }, { en: "sustainable", uz: "barqaror" },
      { en: "retain", uz: "ushlab qolmoq" }
    ]
  },
  stub("B2", "social-media-and-news", "Social Media and the News", "Ijtimoiy tarmoqlar va yangiliklar", "Texnologiya"),
  stub("B2", "global-food", "The Globalisation of Food", "Oziq-ovqat globallashuvi", "Oziq-ovqat")
];
