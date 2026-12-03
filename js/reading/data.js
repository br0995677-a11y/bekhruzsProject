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
    id: "a1-2", level: "A1", title: "Mark's New Pet",
    text: [
      "I have a new [[pet]]. He is a [[snake]]. His name is Sam.",
      "Snakes are my favorite animals. I like them because they are [[soft]] and [[cool]]. I love to [[pick up]] Sam and hold him.",
      "My friends don't like Sam. They [[run away]] from him. I think he feels [[lonely]]. Dad will buy another snake tomorrow. Then, Sam won't feel lonely!"
    ],
    translation: [
      "Mening yangi uy hayvonim bor. U ilon. Uning ismi Sem.",
      "Ilonlar mening sevimli hayvonlarim. Ular yumshoq va salqin bo'lgani uchun menga yoqadi. Men Semni qo'limga olib, ko'tarib yurishni yaxshi ko'raman.",
      "Do'stlarim Semni yoqtirmaydi. Ular undan qochib ketishadi. Menimcha, u o'zini yolg'iz his qiladi. Dadam ertaga yana bitta ilon sotib oladi. Shunda Sem o'zini yolg'iz his qilmaydi!"
    ],
    vocab: [
      ["pet", "uy hayvoni"],
      ["snake", "ilon"],
      ["soft", "yumshoq"],
      ["cool", "salqin; ajoyib"],
      ["pick up", "qo'lga olmoq, ko'tarmoq"],
      ["run away", "qochib ketmoq"],
      ["lonely", "yolg'iz, kimsasiz"]
    ],
    mcq: [
      { q: "What kind of pet does Mark have?", options: ["A dog", "A snake", "A bird"], answer: 1 },
      { q: "Why do Mark's friends run away from Sam?", options: ["Because they don't like Sam", "Because Sam is big", "Because they are in a hurry"], answer: 0 },
      { q: "What will Dad buy tomorrow?", options: ["A toy", "Food for Sam", "Another snake"], answer: 2 }
    ],
    notes: {
      title: "Sam and Mark",
      items: [
        "Sam's new pet is a {{snake}}.",
        "Mark thinks Sam feels {{lonely}} when his friends run away."
      ]
    }
  },
  {
    id: "a1-3", level: "A1", title: "A Letter from Hawaii",
    text: [
      "Dear Mary,",
      "Hawaii is great! The weather is very nice. There are many flowers, [[butterflies]], and birds. I can swim in the [[ocean]]. I can make [[sand castles]]. Some days, I [[prefer]] to lie on the [[beach]]. Today, I went for a ride on a [[boat]].",
      "But my favorite thing to do is eat [[coconuts]]. I eat three every day.",
      "See you in two days! Your friend, Lara"
    ],
    translation: [
      "Aziz Meri,",
      "Gavayi ajoyib! Ob-havo juda yaxshi. Bu yerda gullar, kapalaklar va qushlar ko'p. Men okeanda suza olaman. Qumdan qal'alar yasay olaman. Ba'zi kunlari sohilda yotishni afzal ko'raman. Bugun qayiqda sayr qildim.",
      "Lekin mening eng sevimli mashg'ulotim — kokos yeyish. Men har kuni uchta yeyman.",
      "Ikki kundan keyin ko'rishguncha! Do'sting, Lara"
    ],
    vocab: [
      ["butterflies", "kapalaklar"],
      ["ocean", "okean"],
      ["sand castles", "qumdan yasalgan qal'alar"],
      ["prefer", "afzal ko'rmoq"],
      ["beach", "sohil, plyaj"],
      ["boat", "qayiq"],
      ["coconuts", "kokoslar"]
    ],
    mcq: [
      { q: "Where is Lara right now?", options: ["At school", "In Hawaii", "On a mountain"], answer: 1 },
      { q: "What did Lara do today?", options: ["She went for a ride on a boat", "She made a sand castle", "She swam in a pool"], answer: 0 },
      { q: "What is Lara's favorite thing to do?", options: ["Swim in the ocean", "Lie on the beach", "Eat coconuts"], answer: 2 }
    ],
    notes: {
      title: "Lara's Vacation",
      items: [
        "Lara can swim in the {{ocean}} and make {{sand castles}}.",
        "She eats {{three|3}} coconuts every day."
      ]
    }
  },
  {
    id: "a1-4", level: "A1", title: "A Bad Haircut",
    text: [
      "Yesterday, I looked [[pretty]]. I was happy. I had long [[blonde]] hair. But today, I got my hair cut. Now, I don't like my hair at all. It is too [[short]].",
      "I look like a boy. I feel sad, and my brother [[laughs]] at me. What a [[terrible]] [[hairdresser]]!",
      "My mom says I still look pretty. I love my Mom!"
    ],
    translation: [
      "Kecha men chiroyli ko'rinardim. Baxtli edim. Uzun sarg'ish (malla) sochlarim bor edi. Lekin bugun sochimni kestirdim. Endi sochim menga umuman yoqmayapti. U juda kalta.",
      "O'g'il bolaga o'xshab qoldim. Xafaman, akam/ukam esa ustimdan kulyapti. Naqadar yomon sartarosh!",
      "Oyim esa baribir chiroyli ko'rinayotganimni aytadi. Oyimni yaxshi ko'raman!"
    ],
    vocab: [
      ["pretty", "chiroyli, yoqimtoy"],
      ["blonde", "sarg'ish, malla"],
      ["short", "kalta, qisqa"],
      ["laughs", "kuladi"],
      ["terrible", "juda yomon, dahshatli"],
      ["hairdresser", "sartarosh"]
    ],
    mcq: [
      { q: "How was the writer's hair yesterday?", options: ["Short and black", "Long and blonde", "Short and brown"], answer: 1 },
      { q: "How does the writer feel today?", options: ["Happy", "Excited", "Sad"], answer: 2 },
      { q: "Who laughs at the writer?", options: ["Her brother", "Her mom", "The hairdresser"], answer: 0 }
    ],
    notes: {
      title: "After the Haircut",
      items: [
        "The writer thinks her new hair is too {{short}}.",
        "Her {{mom}} says she still looks pretty."
      ]
    }
  },
  {
    id: "a1-5", level: "A1", title: "The Cookie-Eating Contest",
    text: [
      "There was a [[cookie-eating]] [[contest]] in the [[park]] on Saturday. Five students were in the contest. There were both girls and boys in the contest. They ate cookies for one minute.",
      "The [[winner]] got $25. Look at the [[graph]]. See how many cookies each student ate. Who ate the [[most]] cookies? Who ate the [[fewest]] cookies? Who ate more than others?"
    ],
    translation: [
      "Shanba kuni bog'da pechenye yeyish musobaqasi bo'lib o'tdi. Musobaqada besh nafar o'quvchi qatnashdi. Musobaqada qizlar ham, o'g'il bolalar ham bor edi. Ular bir daqiqa davomida pechenye yeyishdi.",
      "G'olib $25 oldi. Grafikga qarang. Har bir o'quvchi nechta pechenye yeganini ko'ring. Kim eng ko'p pechenye yedi? Kim eng kam pechenye yedi? Kim boshqalardan ko'proq yedi?"
    ],
    vocab: [
      ["cookie-eating", "pechenye yeyish"],
      ["contest", "musobaqa, bellashuv"],
      ["park", "bog'"],
      ["winner", "g'olib"],
      ["graph", "grafik, diagramma"],
      ["most", "eng ko'p"],
      ["fewest", "eng kam"]
    ],
    mcq: [
      { q: "When was the cookie-eating contest?", options: ["On Friday", "On Saturday", "On Sunday"], answer: 1 },
      { q: "How many students were in the contest?", options: ["Three", "Four", "Five"], answer: 2 },
      { q: "How much did the winner get?", options: ["$25", "$15", "$50"], answer: 0 }
    ],
    notes: {
      title: "Contest Details",
      items: [
        "The contest was in the {{park}} and lasted for {{one|1}} minute.",
        "Both {{girls}} and {{boys}} took part in the contest."
      ]
    }
  },
  {
    id: "a1-6", level: "A1", title: "Forest Friends",
    text: [
      "A [[deer]], a [[squirrel]], and a [[rabbit]] play in the [[forest]]. They see a [[bear]]. The bear is sad. He has no friends to play with.",
      "He asks the animals, \"Can you come back? Come play with me!\" The friends play with the bear. They now have a new friend!"
    ],
    translation: [
      "O'rmonda kiyik, olmaxon va quyon o'ynaydi. Ular ayiqni ko'rishadi. Ayiq xafa. Uning o'ynaydigan do'stlari yo'q.",
      "U hayvonlardan so'raydi: \"Qaytib kela olasizlarmi? Men bilan o'ynagani keling!\" Do'stlar ayiq bilan o'ynashadi. Endi ularning yangi do'sti bor!"
    ],
    vocab: [
      ["deer", "kiyik"],
      ["squirrel", "olmaxon"],
      ["rabbit", "quyon"],
      ["forest", "o'rmon"],
      ["bear", "ayiq"]
    ],
    mcq: [
      { q: "Which animals play in the forest first?", options: ["A deer, a squirrel, and a rabbit", "A bear, a fox, and a wolf", "A dog, a cat, and a bird"], answer: 0 },
      { q: "Why is the bear sad?", options: ["He is hungry", "He has no friends to play with", "He is sleepy"], answer: 1 },
      { q: "What happens at the end?", options: ["The bear goes home", "The animals run away", "The friends play with the bear"], answer: 2 }
    ],
    notes: {
      title: "New Friend",
      items: [
        "The animals play in the {{forest}}.",
        "The {{bear}} wants to play with the other animals."
      ]
    }
  },
  {
    id: "a1-7", level: "A1", title: "For Sale",
    text: [
      "Five [[puppies]] for [[sale]]. Very cute and [[friendly]]. Three white, two brown. Six weeks old. Love to run and play. $10 each. Call Lisa at 222-1345.",
      "Green [[parrot]]. Very pretty. Can sing and talk. $40. Comes with a [[cage]] and food. Call 222-5431. No calls in the morning or on Sunday, please."
    ],
    translation: [
      "Beshta kuchukcha sotiladi. Juda yoqimtoy va do'stona. Uchtasi oq, ikkitasi jigarrang. Olti haftalik. Yugurish va o'ynashni yaxshi ko'rishadi. Har biri $10. Lizaga 222-1345 raqamiga qo'ng'iroq qiling.",
      "Yashil to'tiqush. Juda chiroyli. Qo'shiq aytadi va gapira oladi. $40. Qafasi va ozuqasi bilan birga beriladi. 222-5431 raqamiga qo'ng'iroq qiling. Iltimos, ertalab yoki yakshanba kuni qo'ng'iroq qilmang."
    ],
    vocab: [
      ["puppies", "kuchukchalar"],
      ["sale", "sotuv"],
      ["friendly", "do'stona, mehribon"],
      ["parrot", "to'tiqush"],
      ["cage", "qafas"]
    ],
    mcq: [
      { q: "How much does one puppy cost?", options: ["$5", "$10", "$40"], answer: 1 },
      { q: "What can the green parrot do?", options: ["Run and play", "Sing and talk", "Swim and fly"], answer: 1 },
      { q: "When should you NOT call about the parrot?", options: ["In the afternoon", "On Saturday", "In the morning or on Sunday"], answer: 2 }
    ],
    notes: {
      title: "Pets for Sale",
      items: [
        "There are {{five|5}} puppies for sale, and they are {{six|6}} weeks old.",
        "The parrot comes with a {{cage}} and food."
      ]
    }
  },
  {
    id: "a1-8", level: "A1", title: "Whales",
    text: [
      "[[Whales]] live in [[oceans]] all around the world. They can live to be 40 years old. They can [[grow]] up to be 100 feet long!",
      "They are very [[large]] and very hungry. They eat lots of food.",
      "Whales make [[loud]] sounds. The sounds are songs for other whales. Whales go very far to [[spend time]] with other whales."
    ],
    translation: [
      "Kitlar butun dunyo okeanlarida yashaydi. Ular 40 yoshgacha yashashi mumkin. Ularning uzunligi 100 futgacha (taxminan 30 metr) o'sishi mumkin!",
      "Ular juda katta va juda ochko'z (qorni och). Ular ko'p ovqat yeyishadi.",
      "Kitlar baland tovushlar chiqaradi. Bu tovushlar boshqa kitlar uchun qo'shiqlardir. Kitlar boshqa kitlar bilan vaqt o'tkazish uchun juda uzoq masofalarga borishadi."
    ],
    vocab: [
      ["Whales", "kitlar"],
      ["oceans", "okeanlar"],
      ["grow", "o'smoq"],
      ["large", "katta, ulkan"],
      ["loud", "baland (tovush)"],
      ["spend time", "vaqt o'tkazmoq"]
    ],
    mcq: [
      { q: "Where do whales live?", options: ["In rivers", "In oceans", "In lakes"], answer: 1 },
      { q: "How long can whales grow?", options: ["Up to 40 feet", "Up to 100 feet", "Up to 10 feet"], answer: 1 },
      { q: "Why do whales make loud sounds?", options: ["To scare fish", "They are songs for other whales", "Because they are hungry"], answer: 1 }
    ],
    notes: {
      title: "Facts About Whales",
      items: [
        "Whales can live to be {{forty|40}} years old.",
        "They make loud {{sounds}} to sing to other whales."
      ]
    }
  },
  {
    id: "a1-9", level: "A1", title: "A Lunch Menu",
    text: [
      "At the start of each week, the [[cooks]] at our school make a [[menu]]. It shows what the students will eat for lunch each day.",
      "Sometimes, the students use a [[fork]] and [[knife]] to eat their food. Sometimes, they pick up the food with their hands. They [[look forward to]] eating lunch each day!",
      "But there is no lunch on Wednesday. This Wednesday is a [[holiday]]."
    ],
    translation: [
      "Har hafta boshida maktabimizdagi oshpazlar menyu (taomnoma) tuzadilar. Unda o'quvchilar har kuni tushlikda nima yeyishi ko'rsatiladi.",
      "Ba'zan o'quvchilar ovqatlanish uchun sanchqi va pichoqdan foydalanadilar. Ba'zan esa ovqatni qo'llari bilan olib yeyishadi. Ular har kuni tushlik qilishni intiqlik bilan kutishadi!",
      "Lekin chorshanba kuni tushlik yo'q. Bu chorshanba — bayram (dam olish) kuni."
    ],
    vocab: [
      ["cooks", "oshpazlar"],
      ["menu", "menyu, taomnoma"],
      ["fork", "sanchqi (vilka)"],
      ["knife", "pichoq"],
      ["look forward to", "intiqlik bilan kutmoq"],
      ["holiday", "bayram, dam olish kuni"]
    ],
    mcq: [
      { q: "Who makes the lunch menu at school?", options: ["The teachers", "The cooks", "The students"], answer: 1 },
      { q: "How do students sometimes eat their food?", options: ["With a fork and knife", "Only with a spoon", "They don't eat at school"], answer: 0 },
      { q: "Why is there no lunch this Wednesday?", options: ["The cooks are sick", "There is no food", "It is a holiday"], answer: 2 }
    ],
    notes: {
      title: "School Lunch",
      items: [
        "The {{cooks}} make a new menu at the start of each week.",
        "Students will not have lunch on Wednesday because it is a {{holiday}}."
      ]
    }
  },
  {
    id: "a1-10", level: "A1", title: "The Raccoon and the Bees",
    text: [
      "The [[raccoon]] likes to play in a [[field]]. He likes to [[chase]] animals. They are his friends.",
      "One day, he [[climbs]] a tree. He finds [[honey]]! Yum! He finds [[bees]]! Oh no! He falls from the tree and falls in the field. He is [[covered]] in [[leaves]]!",
      "He runs away from the bees. His friends are too [[scared]] to help him."
    ],
    translation: [
      "Yenot dalada o'ynashni yaxshi ko'radi. U hayvonlarni quvlashni yoqtiradi. Ular uning do'stlari.",
      "Bir kuni u daraxtga chiqadi. U asal topib oladi! Mazali! U asalarilarni topib oladi! Voy, yo'q! U daraxtdan yiqilib, dalaga tushadi. U barglarga ko'milib qoladi!",
      "U asalarilardan qochib ketadi. Do'stlari esa unga yordam berishga juda qo'rqishadi."
    ],
    vocab: [
      ["raccoon", "yenot"],
      ["field", "dala, maydon"],
      ["chase", "quvlamoq"],
      ["climbs", "chiqadi, tirmashib chiqadi"],
      ["honey", "asal"],
      ["bees", "asalarilar"],
      ["covered", "qoplangan, ko'milgan"],
      ["leaves", "barglar"],
      ["scared", "qo'rqqan"]
    ],
    mcq: [
      { q: "Where does the raccoon like to play?", options: ["In a river", "In a field", "In a house"], answer: 1 },
      { q: "What does the raccoon find in the tree?", options: ["Apples and birds", "Nuts and squirrels", "Honey and bees"], answer: 2 },
      { q: "Why don't his friends help him?", options: ["They are too scared", "They are sleeping", "They don't see him"], answer: 0 }
    ],
    notes: {
      title: "The Raccoon's Trouble",
      items: [
        "The raccoon climbs a tree and finds {{honey}} and {{bees}}.",
        "When he falls in the field, he is covered in {{leaves}}."
      ]
    }
  },
  {
    id: "a1-11", level: "A1", title: "A School Trip Plan",
    text: [
      "Bayview School is taking a [[trip]] to the [[zoo]]. The teachers want the students to be [[safe]] and have fun. They made a [[plan]]. It shows what the students will do.",
      "First, everyone will [[meet]] at school at 9:00. Then, they will [[arrive]] at the zoo at 10:00. At the end, they will [[leave]] the zoo at 4:00."
    ],
    translation: [
      "Bayview maktabi hayvonot bog'iga sayohat uyushtirmoqda. O'qituvchilar o'quvchilarning xavfsiz bo'lishini va vaqtlarini chog' o'tkazishini istashadi. Ular reja tuzishdi. Unda o'quvchilar nima qilishlari ko'rsatilgan.",
      "Avval hamma soat 9:00 da maktabda yig'iladi. Keyin ular soat 10:00 da hayvonot bog'iga yetib borishadi. Oxirida esa soat 4:00 da hayvonot bog'idan ketishadi."
    ],
    vocab: [
      ["trip", "sayohat, safar"],
      ["zoo", "hayvonot bog'i"],
      ["safe", "xavfsiz"],
      ["plan", "reja"],
      ["meet", "uchrashmoq, yig'ilmoq"],
      ["arrive", "yetib kelmoq, yetib bormoq"],
      ["leave", "jo'nab ketmoq, tark etmoq"]
    ],
    mcq: [
      { q: "Where is Bayview School taking a trip?", options: ["To the park", "To the zoo", "To the museum"], answer: 1 },
      { q: "What time will everyone meet at school?", options: ["At 9:00", "At 10:00", "At 4:00"], answer: 0 },
      { q: "When will they leave the zoo?", options: ["At 10:00", "At 2:00", "At 4:00"], answer: 2 }
    ],
    notes: {
      title: "Trip Schedule",
      items: [
        "The students will arrive at the {{zoo}} at 10:00.",
        "They will {{leave}} the zoo at 4:00."
      ]
    }
  },
  {
    id: "a1-12", level: "A1", title: "The Magic Eggs",
    text: [
      "Tina lived in a forest with her [[mean]] sister. One day, Tina went to get water. She met a [[kind]] old lady. Tina helped the lady. The lady gave her some [[magic]] eggs.",
      "Tina [[carried]] them with her. Then, the eggs [[changed into]] gold and [[silver]]! Tina then moved to a beautiful [[palace]]. Her sister was not happy!"
    ],
    translation: [
      "Tina o'rmonda yovuz (bag'ritosh) opasi/singlisi bilan yashar edi. Bir kuni Tina suv olib kelishga bordi. U mehribon kampirni uchratdi. Tina kampirga yordam berdi. Kampir unga bir nechta sehrli tuxum berdi.",
      "Tina ularni o'zi bilan olib yurdi. Keyin tuxumlar oltin va kumushga aylandi! Shundan so'ng Tina chiroyli saroyga ko'chib o'tdi. Opasi/singlisi esa bundan xursand emas edi!"
    ],
    vocab: [
      ["mean", "yovuz, bag'ritosh, ziqna"],
      ["kind", "mehribon, rahmdil"],
      ["magic", "sehrli"],
      ["carried", "ko'tarib yurdi, olib yurdi"],
      ["changed into", "aylandi, o'zgardi"],
      ["silver", "kumush"],
      ["palace", "saroy"]
    ],
    mcq: [
      { q: "Who did Tina live with in the forest?", options: ["Her kind friend", "Her mean sister", "An old lady"], answer: 1 },
      { q: "What did the old lady give Tina?", options: ["Gold and silver", "A beautiful palace", "Some magic eggs"], answer: 2 },
      { q: "What happened to the magic eggs?", options: ["They changed into gold and silver", "They broke", "They turned into birds"], answer: 0 }
    ],
    notes: {
      title: "Tina's Good Luck",
      items: [
        "Tina helped a {{kind}} old lady and got some {{magic}} eggs.",
        "After the eggs changed into gold and silver, Tina moved to a beautiful {{palace}}."
      ]
    }
  },
  {
    id: "a1-13", level: "A1", title: "Picnic Tomorrow",
    text: [
      "Today, at the end of [[school]], the [[principal]] talked to the students about their school [[trip]] tomorrow.",
      "\"Good afternoon, students. Don't forget that tomorrow is the school [[picnic]] at the City Zoo. Please bring your own lunch and $5.00 for the zoo [[ticket]]. Be at school 8:45. The buses will leave at 9:00. Don't be late! See you tomorrow!\""
    ],
    translation: [
      "Bugun maktab tugashida direktor o'quvchilarga ertangi maktab sayohati haqida gapirdi.",
      "\"Xayrli kun, o'quvchilar. Ertaga Shahar hayvonot bog'ida maktab piknigi bo'lishini unutmang. Iltimos, o'zingiz bilan tushlik va hayvonot bog'i chiptasi uchun $5.00 olib keling. Maktabda 8:45 da bo'ling. Avtobuslar 9:00 da jo'naydi. Kechikmang! Ertaga ko'rishguncha!\""
    ],
    vocab: [
      ["school", "maktab"],
      ["principal", "direktor (maktab rahbari)"],
      ["trip", "sayohat, safar"],
      ["picnic", "piknik, tabiat qo'ynidagi sayr"],
      ["ticket", "chipta"]
    ],
    mcq: [
      { q: "Where is the school picnic tomorrow?", options: ["At the City Zoo", "In the park", "At the beach"], answer: 0 },
      { q: "How much money do students need for the zoo ticket?", options: ["$3.00", "$5.00", "$10.00"], answer: 1 },
      { q: "What time will the buses leave?", options: ["At 8:45", "At 9:30", "At 9:00"], answer: 2 }
    ],
    notes: {
      title: "Trip Reminders",
      items: [
        "Students need to bring their own {{lunch}} and $5.00 for the {{ticket}}.",
        "They must be at school by {{8:45}}, and buses leave at {{9:00}}."
      ]
    }
  },
  {
    id: "a1-14", level: "A1", title: "George Washington",
    text: [
      "George Washington was born in 1732. Washington was the first person to be [[President]] of the US. He was an important [[leader]].",
      "So, his picture is on the American one-dollar [[bill]]. It is also on a [[coin]]. This coin is called a [[quarter]]. George Washington also has many cities [[named after]] him. He is even on a [[mountain]]!"
    ],
    translation: [
      "Jorj Vashington 1732-yilda tug'ilgan. Vashington AQSHning birinchi Prezidenti bo'lgan. U muhim yo'lboshchi (lider) edi.",
      "Shuning uchun uning surati Amerika bir dollarlik kupyurasida bor. U tangada ham bor. Bu tanga kvoter (25 sentlik tanga) deb ataladi. Shuningdek, ko'plab shaharlarga Jorj Vashington nomi berilgan. U hatto tog'da ham tasvirlangan!"
    ],
    vocab: [
      ["President", "prezident"],
      ["leader", "yo'lboshchi, rahbar, lider"],
      ["bill", "kupyura, qog'oz pul"],
      ["coin", "tanga"],
      ["quarter", "kvoter (25 sentlik tanga; chorak)"],
      ["named after", "sharafiga nomlangan"],
      ["mountain", "tog'"]
    ],
    mcq: [
      { q: "When was George Washington born?", options: ["In 1732", "In 1832", "In 1776"], answer: 0 },
      { q: "Which coin has George Washington's picture on it?", options: ["A penny", "A dime", "A quarter"], answer: 2 },
      { q: "What is true about George Washington?", options: ["He was the second US President", "Many cities are named after him", "His picture is on the five-dollar bill"], answer: 1 }
    ],
    notes: {
      title: "America's First President",
      items: [
        "George Washington was the first {{President}} of the US.",
        "His picture is on the one-dollar {{bill}} and on a coin called a {{quarter}}."
      ]
    }
  },
  {
    id: "a1-15", level: "A1", title: "Monkeys in the News",
    text: [
      "Yesterday at the City Zoo, three small [[monkeys]] [[got out of]] their [[cage]]. There were many children at the zoo because there was a school [[picnic]]. The students were [[scared]], but no one got [[hurt]].",
      "Two [[zookeepers]] put some bananas in the cage. The monkeys went back inside the cage. The zookeepers [[shut]] the door and [[locked]] it. It was a very [[exciting]] day!"
    ],
    translation: [
      "Kecha Shahar hayvonot bog'ida uchta kichkina maymun qafasidan chiqib ketdi. Hayvonot bog'ida bolalar ko'p edi, chunki u yerda maktab piknigi bo'layotgan edi. O'quvchilar qo'rqib ketishdi, lekin hech kim jarohatlanmadi.",
      "Ikki nafar hayvonot bog'i xodimi qafas ichiga bir nechta banan qo'ydi. Maymunlar qafas ichiga qaytib kirishdi. Xodimlar eshikni yopib, qulflab qo'yishdi. Bu juda hayajonli kun bo'ldi!"
    ],
    vocab: [
      ["monkeys", "maymunlar"],
      ["got out of", "chiqib ketdi"],
      ["cage", "qafas"],
      ["picnic", "piknik, sayr"],
      ["scared", "qo'rqqan"],
      ["hurt", "jarohatlangan, zarar ko'rgan"],
      ["zookeepers", "hayvonot bog'i xodimlari"],
      ["shut", "yopmoq"],
      ["locked", "qulfladi"],
      ["exciting", "hayajonli, qiziqarli"]
    ],
    mcq: [
      { q: "How many monkeys got out of their cage?", options: ["Two", "Three", "Four"], answer: 1 },
      { q: "Why were there many children at the zoo?", options: ["Because there was a school picnic", "Because it was a holiday", "Because monkeys were free"], answer: 0 },
      { q: "How did the zookeepers get the monkeys back inside?", options: ["They chased them", "They called the police", "They put some bananas in the cage"], answer: 2 }
    ],
    notes: {
      title: "Zoo Escape",
      items: [
        "Three small monkeys got out of their {{cage}}, and the students were {{scared}}.",
        "Two {{zookeepers}} used {{bananas}} to get the monkeys back inside."
      ]
    }
  },
  {
    id: "a1-16", level: "A1", title: "Tiger Woods",
    text: [
      "Eldrick \"Tiger\" Woods is a [[world-famous]] [[golfer]]. He has won more than 60 [[tournaments]].",
      "Every year, there are four [[major]] [[championships]] in golf. The most famous one is called the Masters Tournament. Woods is the youngest Masters Tournament [[champion]]. He was only 21 years old when he won. [[On top of that]], Woods is also the first golfer to win all four championships in the same year."
    ],
    translation: [
      "Eldrik \"Tayger\" Vuds — dunyoga mashhur golfchi. U 60 dan ortiq turnirlarda g'olib chiqqan.",
      "Har yili golf bo'yicha to'rtta yirik chempionat o'tkaziladi. Ulardan eng mashhuri Masters Turniri deb ataladi. Vuds — Masters Turnirining eng yosh chempioni. U g'olib bo'lganida bor-yo'g'i 21 yoshda edi. Bundan tashqari, Vuds bir yilning o'zida barcha to'rtta chempionatda g'alaba qozongan birinchi golfchi hamdir."
    ],
    vocab: [
      ["world-famous", "dunyoga mashhur"],
      ["golfer", "golfchi"],
      ["tournaments", "turnirlar, musobaqalar"],
      ["major", "yirik, asosiy, muhim"],
      ["championships", "chempionatlar"],
      ["champion", "chempion, g'olib"],
      ["On top of that", "bundan tashqari, ustiga-ustak"]
    ],
    mcq: [
      { q: "What sport does Tiger Woods play?", options: ["Tennis", "Golf", "Baseball"], answer: 1 },
      { q: "How old was Tiger Woods when he won the Masters Tournament?", options: ["21 years old", "25 years old", "60 years old"], answer: 0 },
      { q: "What is special about Tiger Woods?", options: ["He won 4 tournaments in total", "He is the first golfer to win all four major championships in the same year", "He started the Masters Tournament"], answer: 1 }
    ],
    notes: {
      title: "Golf Champion",
      items: [
        "Tiger Woods has won more than {{60|sixty}} tournaments.",
        "He won the Masters Tournament when he was {{21}} years old."
      ]
    }
  },
  {
    id: "a1-17", level: "A1", title: "Going to the Zoo",
    text: [
      "The students of Bayview School went to the [[zoo]]. They saw a lot of animals. When they [[returned]] to school, the teacher asked them which animal was their [[favorite]].",
      "Each student gave an answer. Many students liked the same animal. Some animals were very [[popular]]. Other animals were not. Here is a [[chart]] the students made at school. It shows the animals the students liked the [[most]]."
    ],
    translation: [
      "Bayview maktabi o'quvchilari hayvonot bog'iga borishdi. Ular ko'plab hayvonlarni ko'rishdi. Maktabga qaytishganida, o'qituvchi ulardan qaysi hayvon eng sevimli bo'lganini so'radi.",
      "Har bir o'quvchi javob berdi. Ko'p o'quvchilarga bir xil hayvon yoqdi. Ba'zi hayvonlar juda mashhur bo'ldi. Boshqa hayvonlar esa unchalik emas. Mana, o'quvchilar maktabda tuzgan jadval (diagramma). Unda o'quvchilarga eng ko'p yoqqan hayvonlar ko'rsatilgan."
    ],
    vocab: [
      ["zoo", "hayvonot bog'i"],
      ["returned", "qaytib keldi"],
      ["favorite", "sevimli"],
      ["popular", "mashhur, ko'pchilikka yoqadigan"],
      ["chart", "jadval, diagramma"],
      ["most", "eng ko'p"]
    ],
    mcq: [
      { q: "Where did the students of Bayview School go?", options: ["To the park", "To the zoo", "To the farm"], answer: 1 },
      { q: "What did the teacher ask when they returned to school?", options: ["Which animal was the biggest", "How many animals they saw", "Which animal was their favorite"], answer: 2 },
      { q: "What does the chart show?", options: ["The animals the students liked the most", "The food the animals eat", "The time the zoo opens"], answer: 0 }
    ],
    notes: {
      title: "Favorite Zoo Animals",
      items: [
        "When the students {{returned}} to school, they talked about their {{favorite}} animals.",
        "They made a {{chart}} showing the animals they liked the {{most}}."
      ]
    }
  },
  {
    id: "a1-18", level: "A1", title: "Zaya, the Friendly Dog",
    text: [
      "Zaya is a little, brown dog. She is [[smart]], [[friendly]], and she loves everybody. When she meets people, she [[wags]] her [[tail]]. Wagging her tail means she is happy!",
      "Every day, she [[waits for]] her friend Sarah in the afternoon. Then, Sarah [[returns]] home. They go to the park and play. If Zaya does [[tricks]], Sarah gives her a [[treat]]."
    ],
    translation: [
      "Zaya — kichkina, jigarrang kuchuk. U aqlli, do'stona va hammani yaxshi ko'radi. Odamlarni ko'rganida, u dumini likillatadi. Dumini likillatishi uning xursand ekanini bildiradi!",
      "Har kuni tushdan keyin u do'sti Sarani kutadi. Keyin Sara uyga qaytadi. Ular bog'ga borib o'ynashadi. Agar Zaya tryuklar (harakatlar) ko'rsatsa, Sara unga shirinlik (mukofot) beradi."
    ],
    vocab: [
      ["smart", "aqlli, ziyrak"],
      ["friendly", "do'stona, mehribon"],
      ["wags", "likillatadi (dumni)"],
      ["tail", "dum"],
      ["waits for", "kutadi"],
      ["returns", "qaytadi, qaytib keladi"],
      ["tricks", "tryuklar, hiylalar, o'rgatilgan harakatlar"],
      ["treat", "shirinlik, mukofot (hayvonlar uchun)"]
    ],
    mcq: [
      { q: "What does Zaya do when she meets people?", options: ["She barks loudly", "She wags her tail", "She runs away"], answer: 1 },
      { q: "Where do Zaya and Sarah go to play?", options: ["To the beach", "To the zoo", "To the park"], answer: 2 },
      { q: "When does Sarah give Zaya a treat?", options: ["If Zaya does tricks", "When Zaya sleeps", "In the morning"], answer: 0 }
    ],
    notes: {
      title: "About Zaya",
      items: [
        "When Zaya is happy, she {{wags}} her {{tail}}.",
        "Sarah gives Zaya a {{treat}} when she does {{tricks}}."
      ]
    }
  },
  {
    id: "a1-19", level: "A1", title: "A Special Sandwich",
    text: [
      "First, [[spread]] [[peanut butter]] on one [[slice]] of bread. Put it on the [[plate]].",
      "Next, cut the banana into [[thin]] slices. Put the slices on the peanut butter. Then, spread peanut butter on the other slice of bread. Finally, put the second slice [[on top of]] the first slice. Now, eat it! Yum!"
    ],
    translation: [
      "Avval bir bo'lak nonga yeryong'oq yog'ini surting. Uni likopchaga qo'ying.",
      "Keyin bananni yupqa bo'laklarga kesing. Bo'laklarni yeryong'oq yog'i ustiga qo'ying. So'ngra ikkinchi bo'lak nonga ham yeryong'oq yog'i surting. Nihoyat, ikkinchi bo'lakni birinchi bo'lakning ustiga qo'ying. Endi uni yeng! Mazali!"
    ],
    vocab: [
      ["spread", "surtmoq, yoymoq"],
      ["peanut butter", "yeryong'oq yog'i (pastasi)"],
      ["slice", "bo'lak, tilim (non, meva)"],
      ["plate", "likopcha, tarelka"],
      ["thin", "yupqa, ingichka"],
      ["on top of", "ustiga, ustida"]
    ],
    mcq: [
      { q: "What do you spread on the first slice of bread?", options: ["Jam", "Peanut butter", "Honey"], answer: 1 },
      { q: "How should you cut the banana?", options: ["Into big pieces", "In half", "Into thin slices"], answer: 2 },
      { q: "What is the final step to make the sandwich?", options: ["Put the second slice on top of the first slice", "Cut the bread", "Wash the plate"], answer: 0 }
    ],
    notes: {
      title: "How to Make the Sandwich",
      items: [
        "Spread {{peanut butter}} on two slices of bread.",
        "Cut a banana into {{thin}} slices and put them between the bread slices."
      ]
    }
  },
  {
    id: "a1-20", level: "A1", title: "Olivia",
    text: [
      "Olivia is a [[naughty]] little girl. Olivia likes to [[tease]] her big sister, Kate. When Olivia's big sister tries to read or to study, Olivia [[bothers]] her.",
      "Olivia also likes to [[tickle]] Kate. [[On top of that]], Olivia sits on her or [[plays tricks on]] her. Sometimes, she gets [[mad]] at Olivia. Usually, she [[doesn't mind]]. She loves her little sister, Olivia."
    ],
    translation: [
      "Oliviya — sho'x (quloqsiz) kichkina qizaloq. Oliviya katta opasi Keytning jig'iga tegishni yaxshi ko'radi. Oliviyaning katta opasi kitob o'qishga yoki dars qilishga harakat qilganida, Oliviya unga xalaqit beradi.",
      "Oliviya Keytni qitiqlashni ham yaxshi ko'radi. Bundan tashqari, Oliviya uning ustiga o'tirib oladi yoki unga hazil-huzul (sho'xlik) qiladi. Ba'zan u Oliviyadan jahli chiqadi. Odatda esa u bunga e'tibor bermaydi (xafa bo'lmaydi). U singlisi Oliviyani yaxshi ko'radi."
    ],
    vocab: [
      ["naughty", "sho'x, quloqsiz"],
      ["tease", "jig'iga tegmoq, mazax qilmoq"],
      ["bothers", "xalaqit beradi, bezovta qiladi"],
      ["tickle", "qitiqlamoq"],
      ["On top of that", "bundan tashqari, ustiga-ustak"],
      ["plays tricks on", "hazillashmoq, sho'xlik qilmoq"],
      ["mad", "jahli chiqqan, g'azablangan"],
      ["doesn't mind", "e'tibor bermaydi, qarshi emas"]
    ],
    mcq: [
      { q: "Who is Olivia's big sister?", options: ["Sarah", "Kate", "Lisa"], answer: 1 },
      { q: "What does Olivia do when Kate tries to read or study?", options: ["She helps her", "She bothers her", "She goes to sleep"], answer: 1 },
      { q: "How does Kate usually feel about Olivia's tricks?", options: ["She doesn't mind", "She is always mad", "She cries"], answer: 0 }
    ],
    notes: {
      title: "Sisters",
      items: [
        "Olivia is a {{naughty}} little girl who likes to {{tease}} and {{tickle}} her big sister.",
        "Sometimes Kate gets {{mad}}, but usually she {{doesn't mind}}."
      ]
    }
  },
  {
    id: "a1-21", level: "A1", title: "Mary's Future Job",
    text: [
      "When I grow up, I want to be a [[zookeeper]]. I really love [[elephants]]. They are [[huge]] animals. Children are always [[surprised]] and happy to see how big they are.",
      "It would be fun to [[take care of]] them. I would [[feed]] them and give them a bath. I would even wash their [[tusks]]! Maybe I could [[ride]] an elephant. We could be great friends."
    ],
    translation: [
      "Katta bo'lganimda, hayvonot bog'i xodimi (qarovchisi) bo'lishni xohlayman. Men fillarni juda yaxshi ko'raman. Ular ulkan hayvonlar. Bolalar ularning qanchalik kattaligini ko'rib doimo hayratlanadilar va xursand bo'ladilar.",
      "Ularga g'amxo'rlik qilish qiziqarli bo'lardi. Men ularni boqardim va cho'miltirardim. Hatto tishlarini (qoziqtishlarini) ham yuvardim! Balki filga minishim ham mumkin. Biz ajoyib do'st bo'la olardik."
    ],
    vocab: [
      ["zookeeper", "hayvonot bog'i xodimi, qarovchisi"],
      ["elephants", "fillar"],
      ["huge", "ulkan, juda katta"],
      ["surprised", "hayratlangan, ajablangan"],
      ["take care of", "g'amxo'rlik qilmoq, qaramoq"],
      ["feed", "boqmoq, ovqatlantirmoq"],
      ["tusks", "qoziqtishlar, uzun tishlar (filniki)"],
      ["ride", "minmoq (hayvon, velosiped)"]
    ],
    mcq: [
      { q: "What job does Mary want when she grows up?", options: ["A teacher", "A zookeeper", "A doctor"], answer: 1 },
      { q: "Which animals does Mary really love?", options: ["Lions", "Tigers", "Elephants"], answer: 2 },
      { q: "What would Mary like to do with the elephants?", options: ["Feed them, give them a bath, and wash their tusks", "Keep them in a small room", "Sell them"], answer: 0 }
    ],
    notes: {
      title: "Dream Job",
      items: [
        "Mary wants to be a {{zookeeper}} because she loves {{elephants}}.",
        "She would {{feed}} them, give them a bath, and wash their {{tusks}}."
      ]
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
b