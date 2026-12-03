/* =========================================================
   StepwiseEnglish — Reading ma'lumotlari
   Yangi reading qo'shish uchun READINGS massiviga obyekt qo'shing.

   text        : abzaclar massivi. Highlight so'z: [[word]]
   translation : to'liq o'zbekcha tarjima (abzaclar massivi)
   vocab       : [inglizcha, o'zbekcha] — pastda ko'rsatiladi
   mcq         : 2 ta test (answer — to'g'ri variant indeksi, 0 dan)
   notes       : 2 ta note completion. Bo'sh joy: {{javob}}
                 Bir nechta to'g'ri javob: {{big|large}}
   ========================================================= */

const READING_LEVELS = [
  { id: "A1", name: "A1", hint: "Boshlang'ich" },
  { id: "A2", name: "A2", hint: "Elementary" },
  { id: "B1", name: "B1", hint: "O'rta" },
  { id: "B2", name: "B2", hint: "O'rta-yuqori" }
];

const READINGS = [
  {
    id: "a1-1", level: "A1", title: "My Morning",
    text: [
      "My name is Anna. I [[wake up]] at seven o'clock every day. First, I [[brush]] my teeth and take a shower. Then I have [[breakfast]]: bread, an egg and a cup of tea.",
      "I leave home at eight. I go to school by [[bus]]. My school is not far, so the trip takes only fifteen minutes. I like my mornings because they are quiet and [[calm]]."
    ],
    translation: [
      "Mening ismim Anna. Men har kuni soat yettida uyg'onaman. Avval tishlarimni yuvaman va dush qabul qilaman. Keyin nonushta qilaman: non, tuxum va bir choy.",
      "Men soat sakkizda uydan chiqaman. Maktabga avtobusda boraman. Maktabim uzoq emas, shuning uchun yo'l atigi o'n besh daqiqa oladi. Ertalablarim menga yoqadi, chunki ular tinch va xotirjam."
    ],
    vocab: [["wake up", "uyg'onmoq"], ["brush", "(tish) yuvmoq, tozalamoq"], ["breakfast", "nonushta"], ["bus", "avtobus"], ["calm", "xotirjam, tinch"]],
    mcq: [
      { q: "What time does Anna wake up?", options: ["At six", "At seven", "At eight"], answer: 1 },
      { q: "How does Anna go to school?", options: ["By bus", "On foot", "By car"], answer: 0 }
    ],
    notes: {
      title: "Anna's day",
      items: ["Anna drinks {{tea}} for breakfast.", "The trip to school takes {{fifteen|15}} minutes."]
    }
  },
  {
    id: "a1-2", level: "A1", title: "My Family",
    text: [
      "I have a small [[family]]. There are four people: my mother, my father, my brother and me. My father is a [[driver]] and my mother is a teacher.",
      "My brother is ten years old. He likes football. On Sundays we [[visit]] my grandmother. She makes delicious soup, and we all [[enjoy]] the day together."
    ],
    translation: [
      "Mening oilam kichik. To'rt kishimiz: onam, otam, akam va men. Otam haydovchi, onam esa o'qituvchi.",
      "Ukam o'n yoshda. U futbolni yaxshi ko'radi. Yakshanba kunlari biz buvimnikiga boramiz. U mazali sho'rva pishiradi va biz hammamiz kunni birga xursandchilik bilan o'tkazamiz."
    ],
    vocab: [["family", "oila"], ["driver", "haydovchi"], ["visit", "mehmonga bormoq"], ["enjoy", "zavqlanmoq"]],
    mcq: [
      { q: "How many people are in the family?", options: ["Three", "Four", "Five"], answer: 1 },
      { q: "What does the grandmother make?", options: ["Cake", "Bread", "Soup"], answer: 2 }
    ],
    notes: {
      title: "Family notes",
      items: ["The mother is a {{teacher}}.", "The family visits the grandmother on {{Sundays|Sunday}}."]
    }
  },
  {
    id: "a2-1", level: "A2", title: "A Weekend in the Mountains",
    text: [
      "Last weekend, my friends and I [[decided]] to go hiking in the mountains. We left early on Saturday morning and took a small [[backpack]] with water, sandwiches and warm clothes.",
      "The path was steep, so we walked [[slowly]]. After three hours we reached a beautiful lake. The water was so clear that we could see the fish. We [[rested]] there and had lunch.",
      "In the evening, the weather suddenly changed and it started to rain. We were tired and wet, but very happy. It was one of the best [[trips]] of the year."
    ],
    translation: [
      "O'tgan hafta oxirida do'stlarim bilan tog'larda sayr qilishga qaror qildik. Shanba kuni erta tongda yo'lga chiqdik va suv, buterbrodlar hamda issiq kiyim solingan kichik ryukzak oldik.",
      "Yo'l tik edi, shuning uchun sekin yurdik. Uch soatdan keyin go'zal ko'lga yetib keldik. Suv shunchalik toza ediki, baliqlarni ko'ra olardik. U yerda dam oldik va tushlik qildik.",
      "Kechqurun ob-havo to'satdan o'zgardi va yomg'ir yog'a boshladi. Biz charchagan va ho'l edik, lekin juda xursand edik. Bu yilning eng yaxshi sayohatlaridan biri bo'ldi."
    ],
    vocab: [["decide", "qaror qilmoq"], ["backpack", "ryukzak"], ["slowly", "sekin"], ["rest", "dam olmoq"], ["trip", "sayohat"]],
    mcq: [
      { q: "Why did the friends walk slowly?", options: ["They were tired", "The path was steep", "It was raining"], answer: 1 },
      { q: "What happened in the evening?", options: ["The weather changed", "They found a lake", "They went home"], answer: 0 }
    ],
    notes: {
      title: "Trip notes",
      items: ["They took water, sandwiches and {{warm clothes}}.", "The lake water was so {{clear}} that they saw fish."]
    }
  },
  {
    id: "a2-2", level: "A2", title: "Shopping Online",
    text: [
      "More and more people [[prefer]] shopping online. It is fast and you can do it from home. You just open a website, choose a product and [[pay]] by card.",
      "However, there are some problems. Sometimes the product looks different from the photo. Also, you must wait for the [[delivery]], which can take several days. Many shoppers read other customers' [[reviews]] before they buy."
    ],
    translation: [
      "Borgan sari ko'proq odamlar onlayn xarid qilishni afzal ko'rmoqda. Bu tez va uni uydan turib qilish mumkin. Shunchaki veb-saytni ochasiz, mahsulotni tanlaysiz va karta orqali to'laysiz.",
      "Biroq ba'zi muammolar bor. Ba'zan mahsulot suratdagidan boshqacha ko'rinadi. Shuningdek, yetkazib berishni kutishingiz kerak, bu bir necha kun olishi mumkin. Ko'plab xaridorlar sotib olishdan oldin boshqa mijozlarning sharhlarini o'qiydi."
    ],
    vocab: [["prefer", "afzal ko'rmoq"], ["pay", "to'lamoq"], ["delivery", "yetkazib berish"], ["review", "sharh, fikr"]],
    mcq: [
      { q: "What is an advantage of online shopping?", options: ["It is cheap", "It is fast", "It is always safe"], answer: 1 },
      { q: "What do many shoppers read before buying?", options: ["Reviews", "Newspapers", "Emails"], answer: 0 }
    ],
    notes: {
      title: "Online shopping",
      items: ["You can pay by {{card}}.", "Delivery can take several {{days}}."]
    }
  },
  {
    id: "b1-1", level: "B1", title: "The Power of Sleep",
    text: [
      "Many students believe that staying up late to study is the best way to [[prepare]] for an exam. In fact, scientists have shown that sleep plays a [[crucial]] role in learning. While we sleep, the brain organises what we have learned during the day and stores it in long-term memory.",
      "Adults need between seven and nine hours of sleep each night, yet a large number of people sleep far less. Lack of sleep can [[affect]] concentration, mood and even physical health. Over time, it may also [[increase]] the risk of serious illnesses.",
      "Experts recommend going to bed at the same time every day and avoiding screens for an hour before sleep. These simple [[habits]] can make a noticeable difference."
    ],
    translation: [
      "Ko'plab talabalar imtihonga tayyorgarlik ko'rishning eng yaxshi yo'li kechgacha o'qish deb hisoblaydi. Aslida olimlar uyqu o'rganishda hal qiluvchi rol o'ynashini ko'rsatgan. Biz uxlayotganimizda miya kun davomida o'rgangan narsalarimizni tartibga soladi va uzoq muddatli xotirada saqlaydi.",
      "Kattalarga har kecha yetti soatdan to'qqiz soatgacha uyqu kerak, biroq ko'p odamlar ancha kam uxlaydi. Uyqu yetishmasligi e'tibor, kayfiyat va hatto jismoniy salomatlikka ta'sir qilishi mumkin. Vaqt o'tishi bilan u jiddiy kasalliklar xavfini ham oshirishi mumkin.",
      "Mutaxassislar har kuni bir vaqtda yotishni va uyqudan bir soat oldin ekranlardan uzoqroq bo'lishni tavsiya qiladi. Bu oddiy odatlar sezilarli farq yaratishi mumkin."
    ],
    vocab: [["prepare", "tayyorlanmoq"], ["crucial", "hal qiluvchi, juda muhim"], ["affect", "ta'sir qilmoq"], ["increase", "oshirmoq"], ["habit", "odat"]],
    mcq: [
      { q: "What does the brain do during sleep?", options: ["It stops working", "It organises and stores information", "It forgets everything"], answer: 1 },
      { q: "What do experts advise?", options: ["Sleeping less", "Using screens before bed", "Going to bed at the same time daily"], answer: 2 }
    ],
    notes: {
      title: "Sleep facts",
      items: ["Adults need {{seven}} to nine hours of sleep.", "Lack of sleep affects concentration, mood and {{physical health|health}}."]
    }
  },
  {
    id: "b2-1", level: "B2", title: "Cities of the Future",
    text: [
      "By 2050, nearly seventy percent of the world's population is expected to live in urban areas. This rapid [[urbanisation]] puts enormous pressure on housing, transport and energy systems, forcing planners to rethink how cities are designed.",
      "One promising approach is the so-called 'smart city', where sensors and data are used to [[optimise]] traffic flow, reduce waste and cut energy consumption. Critics, however, warn that constant data collection raises serious concerns about [[privacy]].",
      "Equally important is the question of [[sustainability]]. Green roofs, pedestrian zones and electric public transport can significantly lower emissions. Ultimately, the success of future cities will depend on whether technology serves people's needs rather than [[undermining]] their rights."
    ],
    translation: [
      "2050-yilga borib dunyo aholisining qariyb yetmish foizi shaharlarda yashashi kutilmoqda. Bu tez urbanizatsiya uy-joy, transport va energiya tizimlariga katta bosim o'tkazadi va rejalashtiruvchilarni shaharlar qanday loyihalanishini qayta ko'rib chiqishga majbur qiladi.",
      "Istiqbolli yondashuvlardan biri \"aqlli shahar\" bo'lib, unda sensorlar va ma'lumotlar tirbandlikni optimallashtirish, chiqindilarni kamaytirish va energiya sarfini qisqartirish uchun ishlatiladi. Biroq tanqidchilar doimiy ma'lumot yig'ish shaxsiy daxlsizlik borasida jiddiy xavotir tug'dirishidan ogohlantiradi.",
      "Barqarorlik masalasi ham xuddi shunday muhim. Yashil tomlar, piyodalar zonalari va elektr jamoat transporti chiqindilarni sezilarli kamaytirishi mumkin. Oxir-oqibat, kelajak shaharlarining muvaffaqiyati texnologiya odamlarning huquqlariga putur yetkazish o'rniga ularning ehtiyojlariga xizmat qilishiga bog'liq bo'ladi."
    ],
    vocab: [["urbanisation", "urbanizatsiya, shaharlashuv"], ["optimise", "optimallashtirmoq"], ["privacy", "shaxsiy daxlsizlik"], ["sustainability", "barqarorlik"], ["undermine", "putur yetkazmoq, zaiflashtirmoq"]],
    mcq: [
      { q: "What is a main concern about smart cities?", options: ["High cost of sensors", "Loss of privacy", "Too much traffic"], answer: 1 },
      { q: "What will determine the success of future cities?", options: ["Technology serving people's needs", "The number of sensors", "Faster urban growth"], answer: 0 }
    ],
    notes: {
      title: "Future cities",
      items: ["By 2050, about {{seventy|70}} percent of people will live in cities.", "Green roofs and electric transport can lower {{emissions}}."]
    }
  }
];
