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
    id: "a1-a-an", level: "A1", title: "Articles: a / an", uz: "Noaniq artikllar: a va an",
    situation: "Siz do'konda yoki uyda biror narsani birinchi marta aytyapsiz: «Menga olma bering. U talaba.»",
    rule: "A va an — «bitta» degan ma'noni bildiruvchi noaniq artikllar. Ular faqat bitta (birlikdagi) sanaladigan ot oldidan ishlatiladi. Eng muhim qoida: harfga emas, TALAFUZZDAGI BIRINCHI TOVUSHGA qarang! Undosh tovush oldidan «a», unli tovush oldidan «an» ishlatiladi.",
    formula: "a + undosh tovush (consonant sound) | an + unli tovush (vowel sound)",
    compare: "O'zbek tilida «bir olma», «bir kitob» kabi «bir» so'zi ishlatiladi. Ingliz tilida esa ko'pchilik bitta narsani aytganda a yoki an qo'yishni unutadi, shuningdek ko'plikdagi otlar oldidan a/an ishlatilmaydi.",
    exceptions: [
      { word: "an hour", sound: "Unli /aʊ/ tovush bilan boshlanadi ('h' harfi o'qilmaydi).", note: "Harfi 'h' bo'lsa ham, ovozi unli bo'lgani uchun 'an' olinadi." },
      { word: "an honest man", sound: "Unli /ɒ/ tovush bilan boshlanadi ('h' talaffuz qilinmaydi).", note: "Halol odam — ovozga qarang, harfga emas." },
      { word: "a university", sound: "Undosh /j/ ('yu') tovush bilan boshlanadi.", note: "Harfi 'u' bo'lsa ham, 'yuniversiti' deb o'qilgani uchun 'a' ishlatiladi." },
      { word: "a European country", sound: "Undosh /j/ ('yu') tovush bilan boshlanadi.", note: "'E' harfi 'yu' tovushi bilan boshlanadi." },
      { word: "a one-way ticket", sound: "Undosh /w/ ('vo') tovush bilan boshlanadi.", note: "'O' harfi 'van' (/wʌn/) deb o'qilgani uchun 'a' ishlatiladi." }
    ],
    examples: [
      { en: "I have a notebook.", uz: "Menda bitta daftar bor." },
      { en: "She is an engineer.", uz: "U muhandis." },
      { en: "He eats an apple every morning.", uz: "U har ertalab bitta olma yeydi." },
      { en: "We need a phone and an umbrella.", uz: "Bizga bitta telefon va bitta soyabon kerak." },
      { en: "It takes an hour to get there.", uz: "U yerga borishga bir soat vaqt ketadi." },
      { en: "She wants to study at a university.", uz: "U universitetda o'qishni xohlaydi." },
      { en: "This is a one-way street.", uz: "Bu bir tomonlama ko'cha." }
    ],
    mistake: { wrong: "I am student. / He has a hour. / She wants an university.", right: "I am a student. / He has an hour. / She wants a university.", note: "Birlikdagi sanaladigan otni yolg'iz qoldirmang; 'a/an' tanlashda esa harfga emas, birinchi tovushga qarang (hour -> an, university -> a)." },
    exercises: [
      { uz: "Men o'qituvchiman.", answers: ["I am a teacher."], hint: "teacher so'zi /t/ undosh tovushi bilan boshlanadi" },
      { uz: "Menda soyabon bor.", answers: ["I have an umbrella."], hint: "umbrella so'zi /ʌ/ unli tovushi bilan boshlanadi" },
      { uz: "Unga bir soat kerak.", answers: ["He needs an hour.", "She needs an hour."], hint: "hour — 'h' o'qilmaydi, unli tovush -> an" },
      { uz: "Bu universitet.", answers: ["It is a university.", "This is a university."], hint: "university — 'yu' tovushi bilan boshlanadi -> a" },
      { uz: "Bu bir martalik chipta.", answers: ["It is a one-way ticket.", "This is a one-way ticket."], hint: "one — /w/ tovushi bilan boshlanadi -> a" }
    ]
  },
  {
    id: "a1-plurals", level: "A1", title: "Plurals: Regular & Irregular", uz: "Otlarning ko'plik shakli",
    situation: "Siz bozorda yoki do'konda narsalarni ko'plikda sanayapsiz: «Menga ikkita olma, uchta quti va bolalar uchun kitoblar kerak.»",
    rule: "Ingliz tilida otni ko'plikka aylantirish uchun ko'pincha so'z oxiriga -s qo'shiladi. Lekin so'zning oxirgi harflariga qarab qo'shimcha -es yoki -ies ga o'zgarishi mumkin. Ba'zi so'zlar esa umuman -s olmaydi va o'zagi o'zgaradi (irregular plurals).",
    formula: "1) Odatiy: + -s (book -> books) | 2) -s, -ss, -sh, -ch, -x, -o: + -es (box -> boxes) | 3) Undosh + y: y -> -ies (city -> cities) | 4) -f / -fe: -> -ves (knife -> knives)",
    compare: "O'zbek tilida barcha otlarga bir xil «-lar» qo'shimchasi qo'shiladi (kitoblar, bolalar, odamlar). Ingliz tilida esa ko'plik qo'shimchasi so'zning tugashiga qarab o'zgaradi va ko'plikdagi otlar oldidan hech qachon «a/an» ishlatilmaydi.",
    exceptions: [
      { word: "man -> men", sound: "O'zakdagi 'a' harfi 'e' ga o'zgaradi (/mæn/ -> /men/).", note: "Erkak -> erkaklar ('mans' deyish xato)." },
      { word: "woman -> women", sound: "Talaffuzi o'zgaradi: /ˈwʊm.ən/ -> /ˈwɪm.ɪn/ ('vimin').", note: "Ayol -> ayollar (yozilishda 'a' -> 'e', o'qilishda birinchi bo'g'in 'vi' bo'ladi)." },
      { word: "child -> children", sound: "So'z oxiriga -ren qo'shiladi (/tʃaɪld/ -> /ˈtʃɪl.drən/).", note: "Bola -> bolalar ('childs' deyilmaydi)." },
      { word: "person -> people", sound: "So'z butunlay o'zgaradi (/ˈpɜː.sən/ -> /ˈpiː.pəl/).", note: "Odam -> odamlar ('persons' faqat rasmiy hujjatlarda ishlatiladi)." },
      { word: "mouse -> mice", sound: "O'zak o'zgaradi (/maʊs/ -> /maɪs/).", note: "Sichqon -> sichqonlar." },
      { word: "foot -> feet / tooth -> teeth", sound: "Qo'sh 'oo' harflari 'ee' ga aylanadi.", note: "Oyoq panjasi -> oyoqlar / Tish -> tishlar." },
      { word: "sheep -> sheep / fish -> fish", sound: "Birlik va ko'plik shakli bir xil qoladi.", note: "Qo'y -> qo'ylar / Baliq -> baliqlar (s qo'shilmaydi)." }
    ],
    examples: [
      { en: "I have two brothers and one sister.", uz: "Mening ikkita akam va bitta opam bor." },
      { en: "Put the dishes in the boxes.", uz: "Idishlarni qutilarga soling." },
      { en: "Tashkent and Samarkand are big cities.", uz: "Toshkent va Samarqand katta shaharlar." },
      { en: "Be careful with those knives.", uz: "Anavi pichoqlar bilan ehtiyot bo'ling." },
      { en: "There are five men and three women in the room.", uz: "Xonada beshta erkak va uchta ayol bor." },
      { en: "The children are playing in the yard.", uz: "Bolalar hovlida o'ynashyapti." },
      { en: "Cats love chasing mice.", uz: "Mushuklar sichqonlarni quvishni yaxshi ko'radi." },
      { en: "Brush your teeth twice a day.", uz: "Tishlaringizni kuniga ikki marta yuving." }
    ],
    mistake: { wrong: "Two childs / three mans / a books / sheeps", right: "Two children / three men / books / sheep", note: "Ko'plikdagi otlar oldidan 'a/an' qo'ymang; 'unli + y' (boy -> boys) bo'lsa 'y' tushib qolmaydi, faqat 'undosh + y' (baby -> babies) da -ies bo'ladi." },
    exercises: [
      { uz: "Menda uchta kitob bor.", answers: ["I have three books."], hint: "book + s" },
      { uz: "Stol ustida ikkita quti bor.", answers: ["There are two boxes on the table."], hint: "box oxiri -x bilan tugagan -> + es" },
      { uz: "Bolalar maktabda.", answers: ["The children are at school.", "Children are at school."], hint: "child so'zining ko'pligi — istisno" },
      { uz: "Bu shaharlar juda chiroyli.", answers: ["These cities are very beautiful."], hint: "city -> undosh + y -> cities" },
      { uz: "U yerda ko'p odamlar bor.", answers: ["There are many people there.", "There are a lot of people there."], hint: "person -> ko'plikda people" }
    ]
  },
  {
    id: "a1-personal-pronouns", level: "A1", title: "Personal Pronouns: Subject & Object", uz: "Kishilik olmoshlari (Ega va To'ldiruvchi)",
    situation: "Siz do'stingizga oilangiz yoki hamkasblaringiz haqida gapirib beryapsiz: «Bu Sardor. U dasturchi. Men uni yaxshi bilaman.»",
    rule: "Kishilik olmoshlari gapda ism yoki narsa nomini qayta-qayta takrorlamaslik uchun ishlatiladi. Ularning 2 ta shakli bor: 1) Ega olmoshlari (Subject: I, you, he, she, it, we, they) — harakatni bajaruvchi, gap boshida fe'ldan oldin keladi. 2) To'ldiruvchi olmoshlari (Object: me, you, him, her, it, us, them) — harakat qaratilgan shaxs/narsa, fe'l yoki predlogdan (to, for, with) keyin keladi.",
    formula: "Subject (Kim?) + Fe'l + Object (Kimni? Kimga?) | I -> me | You -> you | He -> him | She -> her | It -> it | We -> us | They -> them",
    compare: "O'zbek tilida «U» olmoshi erkak, ayol va narsalar uchun bir xil ishlatiladi. Ingliz tilida esa erkak uchun «he», ayol uchun «she», narsa va hayvonlar uchun «it» ajratiladi. Shuningdek, o'zbek tilida «men» so'ziga -ni/-ga qo'shib «meni/menga» yasasak, ingliz tilida so'z o'zagi o'zgarib «me» bo'ladi.",
    exceptions: [
      { word: "I (har doim bosh harf)", sound: "Gapning o'rtasida yoki oxirida kelsa ham har doim katta 'I' yoziladi.", note: "'My friend and i' emas, 'My friend and I' yoziladi." },
      { word: "you (sen / siz / sizlar)", sound: "Birlik va ko'plik uchun, shuningdek hurmat shaklida ham bitta 'you' ishlatiladi.", note: "Do'stingizga ham, ustozingizga ham 'you' deyiladi va har doim ko'plik fe'li (are) oladi." },
      { word: "it (narsalar, hayvonlar, ob-havo, vaqt)", sound: "Odam bo'lmagan barcha birlikdagi narsalar uchun 'it' ishlatiladi.", note: "Uy hayvonining jinsini bilsangiz va mehr bilan aytsangiz 'he/she' deyish mumkin, lekin odatda 'it' ishlatiladi." },
      { word: "they (odamlar + narsalar ko'pligi)", sound: "Ham odamlar (ular), ham narsalar (ular/bular) ko'pligi uchun bitta 'they' ishlatiladi.", note: "Ko'plikda narsalar uchun 'its' emas, 'they' (object: them) ishlatiladi." }
    ],
    examples: [
      { en: "I am a student, and my teacher helps me.", uz: "Men talabaman va o'qituvchim menga yordam beradi." },
      { en: "Ali is my friend. He works in Tashkent. I call him every day.", uz: "Ali mening do'stim. U Toshkentda ishlaydi. Men unga har kuni qo'ng'iroq qilaman." },
      { en: "Madina is a doctor. She is very kind. Everybody likes her.", uz: "Madina shifokor. U juda mehribon. Hamma uni yaxshi ko'radi." },
      { en: "Look at this phone. It is new. I bought it yesterday.", uz: "Mana bu telefonga qara. U yangi. Men uni kecha sotib oldim." },
      { en: "We are ready. Please give us five minutes.", uz: "Biz tayyormiz. Iltimos, bizga besh daqiqa bering." },
      { en: "Where are the keys? — They are on the table. Take them.", uz: "Kalitlar qayerda? — Ular stol ustida. Ularni ol." },
      { en: "Come with us! We are waiting for you.", uz: "Biz bilan yur! Biz seni kutyapmiz." }
    ],
    mistake: { wrong: "Me am happy. / I know he. / Give to she. / Look at the books, it is interesting.", right: "I am happy. / I know him. / Give it to her. / Look at the books, they are interesting.", note: "Gap boshida 'me/him/her' ishlatmang; fe'l va predlogdan keyin esa 'I/he/she' emas, 'me/him/her' qo'ying. Ko'plikdagi narsalar uchun 'it' emas, 'they/them' ishlating." },
    exercises: [
      { uz: "U (qiz bola) mening singlim. Men uni yaxshi ko'raman.", answers: ["She is my sister. I love her."], hint: "gap boshida she, fe'ldan keyin her" },
      { uz: "Bu mening akam. Unga yordam bering.", answers: ["This is my brother. Help him.", "He is my brother. Help him."], hint: "erkak kishi uchun object shakli -> him" },
      { uz: "Biz charchadik. Bizga suv bering.", answers: ["We are tired. Give us water.", "We are tired. Give water to us."], hint: "we -> fe'ldan keyin us" },
      { uz: "Kitoblar qayerda? Men ularni ko'rmayapman.", answers: ["Where are the books? I do not see them.", "Where are the books? I don't see them."], hint: "books (ko'plik) -> object shakli them" },
      { uz: "Men va Ali do'stmiz.", answers: ["Ali and I are friends.", "I and Ali are friends."], hint: "'I' har doim bosh harfda yoziladi" }
    ]
  },
  {
    id: "a1-verb-to-be", level: "A1", title: "The Verb \"to be\": Positive, Negative & Questions", uz: "«To be» fe'li: Darak, inkor va so'roq shakllari",
    situation: "Siz yangi tanishgan odam bilan suhbatlashyapsiz: kimligingizni, qayerdan ekanligingizni, kayfiyatingizni va savollar berib ma'lumot so'rayapsiz.",
    rule: "«To be» (bo'lmoq) — ingliz tilidagi eng asosiy fe'l. Gapda harakat bo'lmasa (ism, kasb, yosh, joy, holat yoki sifat aytilsa), albatta am, is yoki are ishlatiladi. Inkor yasash uchun ulardan keyin «not» qo'yiladi, so'roq yasash uchun esa am/is/are eganing oldiga o'tadi.",
    formula: "1) Darak (+): I am | He/She/It is | We/You/They are  ||  2) Inkor (-): I am not | He/She/It is not (isn't) | We/You/They are not (aren't)  ||  3) So'roq (?): Am I...? | Is he/she/it...? | Are we/you/they...?",
    compare: "O'zbek tilida «Men talabaman», «U uydami?» deb fe'lsiz gapiramiz. Ingliz tilida esa «to be» fe'lisiz gap tuzish qat'iyan xato. Shuningdek, yoshni aytganda o'zbek tilida «20 yoshdaman» desak, ingliz tilida «I have 20» emas, «I am 20 (years old)» deb «to be» ishlatiladi.",
    exceptions: [
      { word: "I am not -> I'm not (amn't YO'Q!)", sound: "'am' va 'not' qo'shilib qisqarmaydi, faqat 'I' va 'am' birikadi.", note: "'He isn't' va 'They aren't' deyish mumkin, lekin 'I amn't' degan shakl yo'q — faqat 'I'm not' ishlatiladi." },
      { word: "Qisqa javoblar (Short answers)", sound: "Yes, I am. / Yes, he is. (qisqartirilmaydi!)", note: "Tasdiq qisqa javoblarda qisqartma ishlatilmaydi: 'Yes, I'm' yoki 'Yes, he's' deyish xato, to'liq 'Yes, I am' / 'Yes, he is' aytiladi. Inkorda esa mumkin: 'No, he isn't'." },
      { word: "Yosh, ochlik va chanqoqlik", sound: "I am 19 years old. / I am hungry. / I am cold.", note: "O'zbek tilida 'qornim ochdi / sovqotdim' desak ham, ingliz tilida bular sifat bo'lgani uchun 'to be' bilan aytiladi." },
      { word: "It's vs Its", sound: "It's = It is (Bu / U ...dir). Its = uning (egalik).", note: "Apostrof (') har doim tushib qolgan harfni bildiradi: It's = It is." }
    ],
    examples: [
      { en: "I am from Uzbekistan. I'm a student.", uz: "Men O'zbekistondanman. Men talabaman." },
      { en: "He is 20 years old, and he is very hardworking.", uz: "U 20 yoshda va juda mehnatkash." },
      { en: "She is not (isn't) at home now. She is at work.", uz: "U hozir uyda emas. U ishda." },
      { en: "We are not (aren't) late. The lesson is at 9:00.", uz: "Biz kechikmadik. Dars soat 9:00 da." },
      { en: "Are you tired? — No, I'm not. I am ready.", uz: "Charchadingizmi? — Yo'q, charchamadim. Men tayyorman." },
      { en: "Is your phone new? — Yes, it is.", uz: "Telefoningiz yangimi? — Ha, yangi." },
      { en: "Where are they from? — They are from Fergana.", uz: "Ular qayerdan? — Ular Farg'onadan." }
    ],
    mistake: { wrong: "I have 19 years old. / Are you busy? — Yes, I'm. / She no is here.", right: "I am 19 years old. / Are you busy? — Yes, I am. / She is not here.", note: "Yosh uchun 'have' emas 'am/is/are' ishlating; tasdiq qisqa javobni 'Yes, I'm' deb qisqartirmang; inkorda 'not' har doim am/is/are dan KEYIN keladi." },
    exercises: [
      { uz: "Men 19 yoshdaman.", answers: ["I am 19 years old.", "I'm 19 years old.", "I am 19.", "I'm 19."], hint: "yosh uchun I + am ishlatiladi" },
      { uz: "U (erkak) shifokor emas, u muhandis.", answers: ["He is not a doctor, he is an engineer.", "He isn't a doctor, he's an engineer.", "He is not a doctor. He is an engineer."], hint: "is not (isn't) + a/an" },
      { uz: "Siz tayyormisiz? — Ha, tayyorman.", answers: ["Are you ready? — Yes, I am.", "Are you ready? Yes, I am."], hint: "so'roqda Are oldinga chiqadi, qisqa javob qisqarmaydi" },
      { uz: "Ular uydami? — Yo'q, uyda emas.", answers: ["Are they at home? — No, they are not.", "Are they at home? No, they aren't.", "Are they at home? — No, they aren't."], hint: "they bilan are ishlatiladi" },
      { uz: "Bugun havo sovuq emas.", answers: ["It is not cold today.", "It isn't cold today.", "Today it is not cold."], hint: "ob-havo uchun It + is not" }
    ]
  },
  {
    id: "a1-demonstratives", level: "A1", title: "Demonstratives: This, That, These, Those", uz: "Ko'rsatish olmoshlari: Bu, Shu, O'sha, Bular, O'shalar",
    situation: "Siz do'konda sotuvchiga qo'lingizdagi telefonga va uzoqroq javondagi soatlarga ishora qilib gapiryapsiz: «Bu telefon necha pul? Anavi soatlar-chi?»",
    rule: "Ko'rsatish olmoshlari narsa yoki odamning bizga YAQIN yoki UZOQ ekanligini, shuningdek BIRLIK yoki KO'PLIK ekanligini ko'rsatadi. Yaqin (qo'l yetadigan masofada) bo'lsa — this / these, uzoq (ko'z bilan ko'rsatadigan masofada) bo'lsa — that / those ishlatiladi. Ular yolg'iz o'zi ham, otdan oldin kelib ham ishlatilishi mumkin.",
    formula: "Yaqin (Here): Birlik -> This is | Ko'plik -> These are  ||  Uzoq (There): Birlik -> That is (That's) | Ko'plik -> Those are",
    compare: "O'zbek tilida «bu / shu / o'sha / anavi» so'zlarini birlikka ham, ko'plikka ham ishlataveramiz (masalan: «bu kitob», «bu kitoblar»). Ingliz tilida esa ko'plik uchun alohida so'z ishlatish SHART: «this books» deyish xato, «these books» deyish kerak.",
    exceptions: [
      { word: "Talaffuz farqi: This /s/ vs These /z/", sound: "This (/ðɪs/ — qisqa 'i' va oxiri 's') vs These (/ðiːz/ — cho'ziq 'ii' va oxiri 'z').", note: "Og'zaki nutqda ko'pchilik ikkalasini bir xil talaffuz qiladi; 'these' da 'i' cho'ziladi va oxiri jarangli 'z' bo'ladi." },
      { word: "Vaqtga nisbatan ishlatilishi", sound: "This week / this morning (hozirgi) vs That day / those years (o'tgan).", note: "Faqat masofa emas, vaqt uchun ham ishlatiladi: hozirgi vaqtga 'this', o'tib ketgan vaqtga 'that/those' qo'yiladi." },
      { word: "Telefonda o'zini tanishtirish", sound: "Hello, this is Alisher. / Is that Madina?", note: "Telefonda gaplashganda 'I am Alisher' emas, 'This is Alisher' (Bu Alisher) deyiladi." },
      { word: "Qisqartmalar (Contractions)", sound: "That is -> That's (mumkin), lekin This is -> This's (YO'Q!).", note: "Faqat 'That is' ni 'That's' deb qisqartirish mumkin; 'this', 'these' va 'those' 'is/are' bilan qo'shilib yozilmaydi." }
    ],
    examples: [
      { en: "This is my laptop, and that is my brother's bag over there.", uz: "Bu mening noutbugim, anavi yerda turgan esa akamning sumkasi." },
      { en: "These apples are very sweet. Try one!", uz: "Bu (qo'limdagi) olmalar juda shirin. Bittasini tatib ko'r!" },
      { en: "Look at those birds in the sky!", uz: "Osmondagi anavi qushlarga qara!" },
      { en: "How much is this jacket? — That jacket is 40 dollars.", uz: "Bu kurtka necha pul? — O'sha kurtka 40 dollar." },
      { en: "Are these your keys on the desk?", uz: "Stol ustidagi bular sening kalitlaringmi?" },
      { en: "What are those? — Those are my old notebooks.", uz: "Anavilar nima? — Ular mening eski daftarlarim." },
      { en: "Hello, this is Sardor speaking. Is that Aziz?", uz: "Assalomu alaykum, bu Sardor gapiryapti. Bu Azizmi?" }
    ],
    mistake: { wrong: "This books are good. / These is my car. / That's are my friends. / This's a pen.", right: "These books are good. / This is my car. / Those are my friends. / This is a pen.", note: "Birlik va ko'plikni aralashtirmang (this/that + is; these/those + are) va 'This is' ni hech qachon 'This's' deb qisqartirmang." },
    exercises: [
      { uz: "Bu (yaqindagi) mening yangi telefonim.", answers: ["This is my new phone."], hint: "yaqin + birlik -> This is" },
      { uz: "Anavi (uzoqdagi) mashina juda tez.", answers: ["That car is very fast."], hint: "uzoq + birlik -> That" },
      { uz: "Bu (qo'limdagi) kitoblar juda qiziqarli.", answers: ["These books are very interesting."], hint: "yaqin + ko'plik -> These + are" },
      { uz: "Osmondagi anavi bulutlarga qarang.", answers: ["Look at those clouds in the sky."], hint: "uzoq + ko'plik -> those" },
      { uz: "Anavilar sening poyabzallaringmi?", answers: ["Are those your shoes?"], hint: "so'roq + uzoq + ko'plik -> Are those...?" }
    ]
  },
  {
    id: "a1-there-is-are", level: "A1", title: "There is / There are", uz: "Biror joyda biror narsa borligini aytish: There is / There are",
    situation: "Siz do'stingizga xonangizni yoki shahringizni tasvirlab beryapsiz: «Stol ustida noutbuk bor. Xonada ikkita deraza bor.»",
    rule: "«There is» va «There are» — biror joyda biror narsa yoki odam BOR ekanligini (mavjudligini) aytish uchun ishlatiladi. Bitta narsa (birlik) yoki sanalmaydigan otlar (suv, sut, pul) uchun «There is», ikkita va undan ko'p narsa (ko'plik) uchun «There are» ishlatiladi. O'zbek tilidagi gapning oxiridagi «bor» so'zi ingliz tilida gapning BOSHIDA keladi.",
    formula: "1) Birlik / Sanalmaydigan: There is (There's) + a/an/some + ot + joy  ||  2) Ko'plik: There are + son/many/some + ko'plik ot + joy  ||  3) Inkor: There isn't / There aren't  ||  4) So'roq: Is there...? / Are there...?",
    compare: "O'zbek tilida avval joyni, keyin narsani, oxirida «bor» so'zini aytamiz: «Xonada (1) stol (2) bor (3)». Ingliz tilida esa bu teskari tartibda bo'ladi: «Bor (1) stol (2) xonada (3)» -> «There is a table in the room». Shuningdek, egalikni bildiruvchi «I have» (menda bor) bilan joylashuvni bildiruvchi «There is» (u yerda bor) ni adashtirmang.",
    exceptions: [
      { word: "Sanalmaydigan otlar (Uncountable nouns)", sound: "There is water / milk / money / time (har doim 'is' oladi).", note: "Suv, choy, shakar, vaqt, pul kabi sanalmaydigan otlar ko'plikka o'tmaydi va ular bilan doim 'There is' ishlatiladi ('There are waters' xato)." },
      { word: "Ro'yxat sanalganda birinchi so'zga qarang", sound: "There is a pen and two books on the desk.", note: "Agar gapda bir nechta narsa sanalsa, fe'l ENG BIRINCHI turgan so'zga moslashadi: birinchi so'z birlik ('a pen') bo'lsa 'There is', ko'plik ('two books') bo'lsa 'There are' qo'yiladi." },
      { word: "There's vs There are (qisqartma)", sound: "There is -> There's (yozuvda ham, nutqda ham mumkin), lekin 'There're' kam ishlatiladi.", note: "Og'zaki nutqda 'There is' har doim 'There's' deb qisqartiriladi, 'There are' esa odatda to'liq aytiladi." },
      { word: "Any (inkor va so'roqda)", sound: "There aren't any chairs. / Is there any milk?", note: "Ko'plik va sanalmaydigan otlar bilan inkor va so'roq gaplarda 'some' o'rniga ko'pincha 'any' (hech qanday / birorta) ishlatiladi." }
    ],
    examples: [
      { en: "There is a big mosque in the center of the city.", uz: "Shahar markazida katta masjid bor." },
      { en: "There are 25 students in our class.", uz: "Bizning sinfda 25 ta o'quvchi bor." },
      { en: "There is some cold water in the fridge.", uz: "Muzlatkichda biroz sovuq suv bor." },
      { en: "There is a laptop and three notebooks on my table.", uz: "Mening stolim ustida bitta noutbuk va uchta daftar bor." },
      { en: "There isn't a bank near my house.", uz: "Mening uyim yaqinida bank yo'q." },
      { en: "There aren't any buses after 10 PM.", uz: "Soat 22:00 dan keyin hech qanday avtobus yo'q." },
      { en: "Is there Wi-Fi here? — Yes, there is.", uz: "Bu yerda Wi-Fi bormi? — Ha, bor." },
      { en: "Are there any questions? — No, there aren't.", uz: "Birorta savollar bormi? — Yo'q, savol yo'q." }
    ],
    mistake: { wrong: "In my room has a bed. / There have two windows. / There are milk in the cup.", right: "There is a bed in my room. / There are two windows. / There is milk in the cup.", note: "Joyda narsa borligini aytish uchun hech qachon 'have/has' ishlatmang — faqat 'There is / There are' ishlating. Sanalmaydigan otlar (milk, money, water) bilan esa 'are' emas 'is' qo'ying." },
    exercises: [
      { uz: "Mening sumkamda bitta kitob bor.", answers: ["There is a book in my bag.", "There's a book in my bag."], hint: "bitta kitob -> There is a book + joy" },
      { uz: "Bu ko'chada ko'p daraxtlar bor.", answers: ["There are many trees on this street.", "There are a lot of trees in this street.", "There are many trees in this street."], hint: "ko'plik (trees) -> There are" },
      { uz: "Stakanda suv yo'q.", answers: ["There is not water in the glass.", "There isn't any water in the glass.", "There is no water in the glass."], hint: "water sanalmaydi -> There isn't" },
      { uz: "Yaqin atrofda do'kon bormi? — Ha, bor.", answers: ["Is there a shop nearby? — Yes, there is.", "Is there a store near here? Yes, there is."], hint: "so'roqda Is there...?" },
      { uz: "Xonada ikkita stul va bitta stol bor.", answers: ["There are two chairs and a table in the room.", "There are two chairs and one table in the room."], hint: "birinchi so'z 'two chairs' (ko'plik) -> There are" }
    ]
  },
  {
    id: "a1-possessives", level: "A1", title: "Possessives: my, your, his, her... & 's", uz: "Egalik olmoshlari va egalik qo'shimchasi ('s)",
    situation: "Siz do'stlaringizga narsalaringiz va oila a'zolaringiz haqida gapiryapsiz: «Bu mening noutbugim. Anavi esa Alining mashinasi. Ularning uyi katta.»",
    rule: "Ingliz tilida biror narsa kimga tegishli ekanini ko'rsatishning 3 ta asosiy yo'li bor: 1) Egalik sifatlari (my, your, his, her, its, our, their) — har doim OTDAN OLDIN keladi va yolg'iz ishlatilmaydi. 2) Mustaqil egalik olmoshlari (mine, yours, his, hers, ours, theirs) — otni qayta takrorlamaslik uchun gap oxirida YOLG'IZ keladi. 3) Ism yoki shaxsga ('s) qo'shish (Ali's book) — «Alining kitobi» degan ma'noni beradi.",
    formula: "1) Otdan oldin: my / your / his / her / its / our / their + Ot  ||  2) Yolg'iz (otsiz): mine / yours / his / hers / ours / theirs  ||  3) Egalik qo'shimchasi: Birlik ism + 's (Aziz's phone) | Ko'plik -s + ' (students' books)",
    compare: "O'zbek tilida «mening kitobim» deb ham olmoshga (-ning), ham otga (-im) qo'shimcha qo'shamiz. Ingliz tilida esa faqat oldindagi so'z o'zgaradi: «my book» (otga hech narsa qo'shilmaydi). Shuningdek, o'zbek tilida «Alining akasi» deganda so'z oxiriga -ning qo'shilsa, ingliz tilida apostrof va s ('s) qo'shiladi: «Ali's brother».",
    exceptions: [
      { word: "its (uning — egalik) vs it's (bu/u ...dir)", sound: "Ikkalasi ham bir xil /ɪts/ o'qiladi, lekin ma'nosi butunlay boshqa!", note: "Apostrofsiz 'its' = uning (The cat drinks its milk). Apostrofli 'it's' = It is (It's a big cat). Egalik olmoshlarining HECH BIRIDA (his, hers, its, ours, yours, theirs) apostrof bo'lmaydi!" },
      { word: "your (sening/sizning) vs you're (sen/siz ...san)", sound: "Talaffuzi bir xil /jɔːr/, yozilishi va ma'nosi har xil.", note: "'Your' = sening/sizning (This is your bag). 'You're' = You are (You're my friend)." },
      { word: "their (ularning) vs there (u yerda) vs they're (ular ...)", sound: "Uchalasi ham bir xil /ðeər/ deb o'qiladi!", note: "'Their' = ularning (their house), 'There' = u yerda (over there), 'They're' = They are (They're students)." },
      { word: "Ko'plikdagi egalik: students' vs children's", sound: "-s bilan tugagan ko'plikka faqat apostrof ('), -s siz ko'plikka ('s) qo'yiladi.", note: "Talabalarning kitoblari = the students' books (apostrof s dan keyin). Bolalarning o'yinchoqlari = the children's toys ('children' -s bilan tugamagani uchun 's qo'shiladi)." },
      { word: "Narsalar uchun 's emas, 'of' ishlatiladi", sound: "the door of the room ('the room's door' emas).", note: "Odamlar va hayvonlar uchun 's (my father's car), jonsiz narsalar uchun esa ko'pincha 'of' (the name of the street) ishlatiladi." }
    ],
    examples: [
      { en: "My name is Sardor, and this is my brother.", uz: "Mening ismim Sardor, bu esa mening akam." },
      { en: "She is washing her hands. He is fixing his bike.", uz: "U (qiz) qo'llarini yuvyapti. U (o'g'il) velosipedini tuzatyapti." },
      { en: "We love our country, and they love their city.", uz: "Biz vatanimizni sevamiz, ular esa o'z shaharlarini sevishadi." },
      { en: "Look at that dog! Its tail is very short.", uz: "Anavi itga qara! Uning dumi juda kalta." },
      { en: "This is not my phone. Mine is black.", uz: "Bu mening telefonim emas. Meniki qora." },
      { en: "Whose bag is this? — It is Madina's bag. / It's hers.", uz: "Bu kimning sumkasi? — Bu Madinaning sumkasi. / U uniki." },
      { en: "My parents' house is in the Fergana Valley.", uz: "Ota-onamning uyi Farg'ona vodiysida." },
      { en: "What is the name of this street?", uz: "Bu ko'chaning nomi nima?" }
    ],
    mistake: { wrong: "This is mine book. / It's tail is long. / Alis car / The childrens' room.", right: "This is my book. / Its tail is long. / Ali's car / The children's room.", note: "Otdan oldin 'mine/yours/hers' emas, 'my/your/her' ishlating; egalik 'its' da apostrof qo'ymang; ismga egalik qo'shganda apostrofni unutmang (Ali's)." },
    exercises: [
      { uz: "Bu mening yangi noutbugim.", answers: ["This is my new laptop."], hint: "otdan oldin 'my' ishlatiladi" },
      { uz: "Uning (qiz bola) ismi Laylo, uning (o'g'il bola) ismi esa Jasur.", answers: ["Her name is Laylo, and his name is Jasur.", "Her name is Laylo and his name is Jasur."], hint: "qiz bola uchun her, o'g'il bola uchun his" },
      { uz: "Bu kitob senikimi? — Ha, meniki.", answers: ["Is this book yours? — Yes, it is mine.", "Is this your book? — Yes, it is mine.", "Is this book yours? Yes, it's mine."], hint: "otsiz yolg'iz kelganda yours va mine ishlatiladi" },
      { uz: "Bu akamning mashinasi.", answers: ["This is my brother's car."], hint: "birlikdagi shaxsga 's qo'shiladi" },
      { uz: "O'quvchilarning daftarlari stol ustida.", answers: ["The students' notebooks are on the table.", "Students' notebooks are on the table."], hint: "students ko'plikda -s bilan tugagan -> faqat apostrof (')" }
    ]
  },
  {
    id: "a1-can-ability", level: "A1", title: "Modal Verb: Can / Can't", uz: "Qobiliyat va ruxsat fe'li: Can (qila olmoq)",
    situation: "Siz ish suhbatida yoki yangi do'stingiz bilan nimalar qila olishingizni aytyapsiz: «Men ingliz tilida gapira olaman, mashina hayday olaman, lekin suza olmayman.»",
    rule: "«Can» — ingliz tilidagi eng qulay fe'llardan biri (modal fe'l). U biror ishni QILA OLISH (qobiliyat), RUXSAT SO'RASH («...mumkinmi?») va ILTIMOS QILISH uchun ishlatiladi. Eng zo'r tomoni: «can» barcha shaxslar (I, he, she, they...) uchun BIR XIL yoziladi, unga hech qachon -s qo'shilmaydi va undan keyin keladigan asosiy fe'lga «to» ham, boshqa qo'shimcha ham qo'shilmaydi.",
    formula: "1) Darak (+): Ega + can + Fe'l (V1)  ||  2) Inkor (-): Ega + cannot / can't + Fe'l (V1)  ||  3) So'roq (?): Can + Ega + Fe'l (V1)...?",
    compare: "O'zbek tilida «Men suza olaman / U suza oladi» deb har bir shaxsga alohida qo'shimcha qo'shamiz. Ingliz tilida esa «I can swim», «He can swim», «They can swim» — hamma uchun bir xil! Shuningdek, ikkita fe'l yonma-yon kelganda odatda «to» qo'yiladi (I want to go), lekin «can» dan keyin «to» QO'YILMAYDI («I can go»).",
    exceptions: [
      { word: "He/She/It bilan -s qo'shilmaydi!", sound: "He can speak English ('He cans' deyish QAT'IYAN XATO!).", note: "Oddiy fe'llarga he/she/it dan keyin -s qo'shilsa ham, modal fe'l bo'lgan 'can' ga hech qachon -s qo'shilmaydi." },
      { word: "'can' dan keyin 'to' ishlatilmaydi", sound: "I can drive ('I can to drive' XATO!).", note: "Asosiy fe'l har doim eng sof, boshlang'ich shaklida (V1) keladi: can swim, can read, can cook." },
      { word: "cannot (qo'shib yoziladi!) va can't", sound: "To'liq shakli bitta so'z bo'lib 'cannot' yoziladi ('can not' kamdan-kam ishlatiladi), qisqasi — 'can't'.", note: "Talaffuzda: Britaniya inglizchasida 'can't' cho'ziq /kɑːnt/ ('kaant'), Amerika inglizchasida esa /kænt/ ('kent') deb o'qiladi." },
      { word: "Ruxsat va iltimos ma'nosi", sound: "Can I open the window? (Oyna ochsam maylimi?) / Can you help me? (Menga yordam bera olasizmi?)", note: "'Can' faqat qobiliyatni emas, kundalik hayotda ruxsat so'rash va iltimos qilishni ham bildiradi." }
    ],
    examples: [
      { en: "I can speak English and Uzbek.", uz: "Men ingliz va o'zbek tillarida gapira olaman." },
      { en: "She can play the piano very well.", uz: "U pianinoni juda yaxshi chala oladi." },
      { en: "He can't (cannot) swim, so he stays near the pool.", uz: "U suza olmaydi, shuning uchun hovuz yonida qoladi." },
      { en: "We can't see the board from here.", uz: "Biz bu yerdan doskani ko'ra olmayapmiz." },
      { en: "Can you drive a car? — Yes, I can.", uz: "Mashina hayday olasizmi? — Ha, hayday olaman." },
      { en: "Can he cook plov? — No, he can't.", uz: "U osh pishira oladimi? — Yo'q, pishira olmaydi." },
      { en: "Can I use your phone for a minute?", uz: "Telefoningizdan bir daqiqa foydalansam maylimi?" },
      { en: "Can you repeat that, please?", uz: "Iltimos, shuni qaytara olasizmi?" }
    ],
    mistake: { wrong: "She cans dance. / I can to speak English. / He don't can come.", right: "She can dance. / I can speak English. / He can't come.", note: "'can' ga hech qachon -s qo'shmang, undan keyin 'to' ishlatmang va inkor yasashda 'don't/doesn't' emas, to'g'ridan-to'g'ri 'can't' (cannot) dan foydalaning." },
    exercises: [
      { uz: "Men tez yugura olaman.", answers: ["I can run fast."], hint: "I + can + fe'l (to qo'yilmaydi)" },
      { uz: "U (qiz bola) mashina hayday olmaydi.", answers: ["She cannot drive a car.", "She can't drive a car.", "She can't drive."], hint: "inkor shakl: can't yoki cannot" },
      { uz: "Siz ingliz tilida gapira olasizmi? — Ha, gapira olaman.", answers: ["Can you speak English? — Yes, I can.", "Can you speak English? Yes, I can."], hint: "so'roq gapda Can gap boshiga chiqadi" },
      { uz: "Menga yordam bera olasizmi, iltimos?", answers: ["Can you help me, please?", "Can you please help me?"], hint: "iltimos shakli: Can you + fe'l + me?" },
      { uz: "Ular bugun kela olmaydi.", answers: ["They cannot come today.", "They can't come today."], hint: "they + can't + come" }
    ]
  },
  {
    id: "a1-imperative", level: "A1", title: "The Imperative: Commands, Requests & Instructions", uz: "Buyruq mayli: Buyruq, iltimos va ko'rsatmalar",
    situation: "Siz do'stingizga yo'l ko'rsatyapsiz, ovqat retseptini tushuntiryapsiz yoki darsda ko'rsatma beryapsiz: «Kitobni oching. Shoshilmang. Iltimos, menga yordam bering.»",
    rule: "Buyruq mayli (The Imperative) — biror kishiga buyruq berish, maslahat aytish, yo'l ko'rsatish, ogohlantirish yoki iltimos qilish uchun ishlatiladi. Uni yasash juda oson: gapda EGA (I, you, he, they) ISHLATILMAYDI, gap to'g'ridan-to'g'ri fe'lning eng oddiy (boshlang'ich — V1) shaklidan boshlanadi. Bo'lishsiz (inkor — «qilma/qilmang») shaklini yasash uchun esa fe'ldan oldin «Don't» (Do not) qo'yiladi.",
    formula: "1) Buyruq / Ko'rsatma (+): Fe'l (V1) + ... (Open the door!)  ||  2) Taqiq / Inkor (-): Don't + Fe'l (V1) + ... (Don't open the door!)  ||  3) Iltimos: Please + Fe'l (V1) yoki Fe'l (V1) + ..., please",
    compare: "O'zbek tilida buyruq «sen» uchun «kel», «siz» uchun «keling» deb ikki xil aytiladi. Ingliz tilida esa ikkalasi ham bir xil: «Come!» (ham «kel», ham «keling»). Muloyimroq bo'lish uchun gapning boshiga yoki oxiriga «please» (iltimos) qo'shiladi. Shuningdek, o'zbek tilidagi «kechikma / xavotir olma» kabi sifatli gaplarda ingliz tilida albatta «be» fe'li qo'shiladi: «Don't be late!».",
    exceptions: [
      { word: "Be + Sifat (Be careful! / Don't be late!)", sound: "Buyruq gapda harakat fe'li bo'lmasa, gap 'Be' bilan boshlanadi.", note: "O'zbek tilida 'Ehtiyot bo'l!' yoki 'Xafa bo'lma!' deymiz. Ingliz tilida 'Careful!' emas, 'Be careful!' va 'Don't sad!' emas, 'Don't be sad!' deyish shart." },
      { word: "Let's + Fe'l (V1) — Keling, birga qilaylik!", sound: "Let's = Let us. O'zingizni ham qo'shib taklif qilish uchun ishlatiladi.", note: "Masalan: 'Let's go!' (Kettik / Keling, boramiz!), 'Let's speak English!' (Keling, inglizcha gaplashamiz!). Inkori: 'Let's not waste time' (Vaqtni bekorga sarflamaylik)." },
      { word: "Always / Never + Fe'l (V1)", sound: "Always wash your hands. / Never give up!", note: "'Har doim...' yoki 'Hech qachon...' deb maslahat/qoida aytganda 'Always' va 'Never' eng boshida, fe'ldan oldin keladi." },
      { word: "Ega (You) faqat kuchli ta'kid uchun aytiladi", sound: "You sit here, and I'll sit there!", note: "Odatda 'You' tushib qoladi ('Sit down!'), lekin kimgadir alohida ta'kidlab aytmoqchi bo'lsangizgina ishlatiladi." }
    ],
    examples: [
      { en: "Open your books to page ten.", uz: "Kitoblaringizning o'ninchi betini oching." },
      { en: "Listen carefully and repeat after me.", uz: "Diqqat bilan tinglang va mening ortimdan takrorlang." },
      { en: "Please pass me the salt. / Pass me the salt, please.", uz: "Iltimos, menga tuzni uzatib yuboring." },
      { en: "Don't touch that wire! It is dangerous.", uz: "Anavi simga tegma! U xavfli." },
      { en: "Don't forget your keys on the table.", uz: "Kalitlaringni stol ustida unutib qoldirma." },
      { en: "Be quiet, please. The baby is sleeping.", uz: "Iltimos, jim bo'ling. Chaqaloq uxlayapti." },
      { en: "Don't be afraid. Everything will be fine.", uz: "Qo'rqma. Hammasi yaxshi bo'ladi." },
      { en: "Turn left at the corner, then go straight.", uz: "Burchakdan chapga buriling, keyin to'g'riga yuring." },
      { en: "Let's take a short break and drink some tea.", uz: "Keling, qisqa tanaffus qilamiz va biroz choy ichamiz." }
    ],
    mistake: { wrong: "You open the window! / No smoke here! / Don't late! / Let's to go!", right: "Open the window! / Don't smoke here! / Don't be late! / Let's go!", note: "Buyruq gapda 'You' ni tushirib qoldiring; inkorda 'No' emas 'Don't' ishlating; sifat oldidan 'be' ni unutmang (Don't be late); 'Let's' dan keyin esa 'to' qo'ymang." },
    exercises: [
      { uz: "Eshikni yoping, iltimos.", answers: ["Close the door, please.", "Please close the door.", "Shut the door, please.", "Please shut the door."], hint: "ega yo'q, to'g'ridan-to'g'ri fe'l + please" },
      { uz: "Bu yerda rasmga olmang.", answers: ["Don't take photos here.", "Do not take photos here.", "Don't take pictures here.", "Do not take pictures here."], hint: "taqiq uchun Don't + fe'l" },
      { uz: "Darsga kechikma!", answers: ["Don't be late for class!", "Do not be late for class!", "Don't be late for the lesson!", "Don't be late!"], hint: "late — sifat, shuning uchun 'be' qo'shiladi: Don't be..." },
      { uz: "Ehtiyot bo'ling! Yo'l muzlagan.", answers: ["Be careful! The road is icy.", "Be careful! The road is frozen."], hint: "careful — sifat -> Be careful!" },
      { uz: "Keling, hozir boshlaymiz!", answers: ["Let's start now!", "Let's begin now!"], hint: "birgalikdagi taklif uchun Let's + fe'l" }
    ]
  },
  {
    id: "a1-have-have-got", level: "A1", title: "Have / Have got (Possession)", uz: "Egalik fe'li: Have va Have got (menda bor)",
    situation: "Siz do'stingiz bilan oilangiz, telefoningiz yoki bo'sh vaqtingiz haqida gaplashyapsiz: «Menda yangi noutbuk bor. Uning ikkita akasi bor. Sizda savollar bormi?»",
    rule: "«Have» va «Have got» — ikkalasi ham «ega bo'lmoq / menda bor» degan bir xil ma'noni bildiradi. Kundalik hayotda «have got» ko'proq Britaniya inglizchasida (va og'zaki nutqda), oddiy «have» esa Amerika inglizchasida va rasmiy yozuvda ko'proq ishlatiladi. Eng muhim farq ularning INKOR va SO'ROQ shakllarida: «have got» o'zi mustaqil so'roq/inkor yasaydi (have not got / Have you got?), oddiy «have» esa yordamchi fe'l «do / does» ni talab qiladi (don't have / Do you have?).",
    formula: "1) HAVE GOT: I/You/We/They have got ('ve got) | He/She/It has got ('s got)  ||  Inkor: haven't got / hasn't got  ||  So'roq: Have/Has + Ega + got...?    2) HAVE: I/You/We/They have | He/She/It has  ||  Inkor: don't have / doesn't have  ||  So'roq: Do/Does + Ega + have...?",
    compare: "O'zbek tilida «Menda mashina bor» deb egaga «-da» qo'shimchasi va gap oxiriga «bor» so'zini qo'yamiz. Ingliz tilida esa egadan darhol keyin «have / have got» keladi: «I have a car» (so'zma-so'z: «Men ega bo'laman mashinaga»). Shuningdek, «There is» (biror joyda narsa bor: Xonada stol bor) bilan «I have» (menda narsa bor: Menda stol bor) ni adashtirmang!",
    exceptions: [
      { word: "He's = He is YOKI He has (farqlash usuli!)", sound: "'s qisqartmasi ikki xil ma'noga ega — undan keyingi so'zga qarang!", note: "Agar 's dan keyin 'got' kelsa -> He's got = He has got (Unda bor). Agar sifat/kasb/ot kelsa -> He's a doctor = He is a doctor (U shifokor)." },
      { word: "Qisqa javoblarda 'got' tushib qoladi!", sound: "Have you got a pen? — Yes, I have. / No, I haven't. ('Yes, I have got' deyilmaydi!).", note: "So'roq 'Have you got...?' deb berilsa ham, qisqa javobda faqat 'have/has' aytiladi, 'got' qo'shilmaydi." },
      { word: "Harakatlar (nonushta qilish, dush qabul qilish) uchun faqat HAVE!", sound: "I have breakfast at 8 AM. / She has a shower. ('have got' ISHLATILMAYDI!).", note: "'Have got' faqat egalik (narsalar, oila, kasallik, tashqi ko'rinish) uchun ishlatiladi. Ovqatlanish, dam olish yoki cho'milish kabi harakatlarda faqat oddiy 'have' ishlatiladi." },
      { word: "Doesn't has EMAS -> Doesn't have!", sound: "She doesn't have a car ('She doesn't has' QAT'IYAN XATO!).", note: "'Doesn't' o'ziga -s ni olgani uchun asosiy fe'l boshlang'ich 'have' shakliga qaytadi." }
    ],
    examples: [
      { en: "I have got (I've got) a new laptop. / I have a new laptop.", uz: "Menda yangi noutbuk bor." },
      { en: "She has got (She's got) blue eyes and long hair.", uz: "Uning ko'zlari ko'k va sochlari uzun." },
      { en: "He hasn't got any brothers. / He doesn't have any brothers.", uz: "Uning akalari (yoki ukalari) yo'q." },
      { en: "We haven't got much time. / We don't have much time.", uz: "Bizning ko'p vaqtimiz yo'q." },
      { en: "Have you got a car? — Yes, I have. / No, I haven't.", uz: "Sizda mashina bormi? — Ha, bor. / Yo'q, yo'q." },
      { en: "Do you have a car? — Yes, I do. / No, I don't.", uz: "Sizda mashina bormi? — Ha, bor. / Yo'q, yo'q." },
      { en: "Has your brother got a job? — Yes, he has.", uz: "Akangizning ishi bormi? — Ha, bor." },
      { en: "I have coffee every morning at 7 o'clock.", uz: "Men har kuni ertalab soat 7 da kofe ichaman. (bu yerda harakat -> faqat 'have')" }
    ],
    mistake: { wrong: "I am have a phone. / She have two sisters. / He doesn't has money. / Have you got a pen? — Yes, I have got.", right: "I have a phone. / She has two sisters. / He doesn't have money. / Have you got a pen? — Yes, I have.", note: "'have' oldidan hech qachon 'am/is/are' qo'ymang; he/she/it bilan 'has' ishlating; 'doesn't' dan keyin 'have' qo'ying; qisqa javobda esa 'got' ni tushirib qoldiring." },
    exercises: [
      { uz: "Menda ikkita kitob bor. (have got bilan)", answers: ["I have got two books.", "I've got two books."], hint: "I + have got + ko'plik ot" },
      { uz: "Uning (qiz bola) mushugi bor. (have bilan)", answers: ["She has a cat."], hint: "She bilan have -> has ga o'zgaradi" },
      { uz: "Bizda bugun dars yo'q. (don't have bilan)", answers: ["We don't have a lesson today.", "We do not have a lesson today.", "We don't have classes today."], hint: "We + don't have" },
      { uz: "Unda (o'g'il bola) telefon yo'q. (hasn't got bilan)", answers: ["He hasn't got a phone.", "He has not got a phone."], hint: "He + hasn't got + a phone" },
      { uz: "Sizda savollar bormi? — Ha, bor.", answers: ["Have you got any questions? — Yes, I have.", "Do you have any questions? — Yes, I do.", "Have you got questions? Yes, I have.", "Do you have questions? Yes, I do."], hint: "so'roqda Have you got...? yoki Do you have...?" }
    ]
  },
  {
    id: "a1-present-simple", level: "A1", title: "Present Simple: Habits, Routines & Facts", uz: "Hozirgi oddiy zamon: Doimiy odatlar va umumiy haqiqatlar",
    situation: "Siz kun tartibingiz, ishingiz yoki har kuni bajaradigan odatlaringiz haqida gapiryapsiz: «Men har kuni soat 7 da turaman. Akam Toshkentda ishlaydi. Biz kechqurun ingliz tilini o'rganamiz.»",
    rule: "Present Simple (Hozirgi oddiy zamon) — hozir aynan shu soniyada bo'layotgan ishni EMAS, balki HAR DOIM, HAR KUNI takrorlanadigan odatlarni, kun tartibini, doimiy holatlarni va o'zgarmas haqiqatlarni (masalan: quyosh sharqdan chiqadi) ifodalaydi. Darak gapda I, you, we, they dan keyin fe'l o'zgarishsiz (V1) keladi, lekin HE, SHE, IT dan keyin fe'l oxiriga -s yoki -es qo'shilishi SHART! Inkor va so'roq gaplarda esa yordamchi fe'llar «do / don't» va «does / doesn't» yordamga keladi.",
    formula: "1) Darak (+): I/You/We/They + V1 (work) | He/She/It + V1 + s/es (works)  ||  2) Inkor (-): I/You/We/They + don't + V1 | He/She/It + doesn't + V1  ||  3) So'roq (?): Do + I/you/we/they + V1...? | Does + he/she/it + V1...?",
    compare: "O'zbek tilida «Men o'qiyman / U o'qiydi» deb barcha shaxslarga qo'shimcha qo'shamiz. Ingliz tilida esa faqat 3-shaxs birlik (He, She, It — yoki bitta odam/narsa: Ali, my mother, the phone) uchun fe'lga -s qo'shiladi, qolgan barcha shaxslar (I, you, we, they) uchun fe'l umuman o'zgarmaydi. Shuningdek, o'zbek tilidagi «-man/-san/-di» qo'shimchasini ko'rib, fe'l oldidan «am/is/are» qo'yib yubormang («I am work» — XATO!).",
    exceptions: [
      { word: "He/She/It qo'shimchalari: -s, -es, -ies", sound: "1) Odatiy: + -s (reads) | 2) -s, -ss, -sh, -ch, -x, -o: + -es (watches, goes) | 3) Undosh + y: y -> -ies (studies).", note: "Agar 'unli + y' bo'lsa (play, buy), 'y' o'zgarmaydi va shunchaki -s qo'shiladi: plays, buys." },
      { word: "have -> has (He/She/It uchun istisno!)", sound: "I have -> He has ('He haves' deyish QAT'IYAN XATO!).", note: "He/she/it bilan 'have' fe'liga -s qo'shilmaydi, u to'liq 'has' shakliga o'zgaradi." },
      { word: "Does / Doesn't kelganda fe'ldagi -s TUSHIB QOLADI!", sound: "She works -> Does she work? / She doesn't work. ('Does she works?' XATO!).", note: "'Does' va 'doesn't' o'zida -es ni olib bo'lgan (magnit kabi tortib oladi), shuning uchun asosiy fe'l yana toza, -s siz (V1) holatiga qaytadi!" },
      { word: "Vaqt ko'rsatkichlari (Signal words)", sound: "every day (har kuni), always (har doim), usually (odatda), often (tez-tez), sometimes (ba'zan), never (hech qachon).", note: "'Always, usually, often, sometimes, never' so'zlari odatda EGA va FE'L o'rtasida keladi: 'I always wake up early' (lekin 'to be' dan keyin keladi: 'He is always late')." }
    ],
    examples: [
      { en: "I wake up at 6:30 every morning and drink a cup of coffee.", uz: "Men har kuni ertalab soat 6:30 da uyg'onaman va bir finjon kofe ichaman." },
      { en: "My brother works at a bank in Tashkent.", uz: "Mening akam Toshkentdagi bankda ishlaydi." },
      { en: "She studies English for two hours every day.", uz: "U har kuni ikki soat ingliz tilini o'rganadi." },
      { en: "Water boils at 100 degrees Celsius.", uz: "Suv 100 daraja Selsiyda qaynaydi. (umumiy haqiqat)" },
      { en: "We don't (do not) watch TV in the morning.", uz: "Biz ertalab televizor ko'rmaymiz." },
      { en: "He doesn't (does not) eat fast food.", uz: "U fast-fud yemaydi." },
      { en: "Do you live in Fergana? — Yes, I do. / No, I don't.", uz: "Siz Farg'onada yashaysizmi? — Ha, yashayman. / Yo'q, yashamayman." },
      { en: "Does your sister speak English? — Yes, she does.", uz: "Opangiz (singlingiz) ingliz tilida gapiradimi? — Ha, gapiradi." },
      { en: "What time does the lesson start?", uz: "Dars soat nechada boshlanadi?" }
    ],
    mistake: { wrong: "I am live in Uzbekistan. / She work in a hospital. / He doesn't likes tea. / Does he plays football?", right: "I live in Uzbekistan. / She works in a hospital. / He doesn't like tea. / Does he play football?", note: "Harakat fe'li oldidan 'am/is/are' ishlatmang; he/she/it darak gapida fe'lga -s/-es qo'shishni unutmang; 'does/doesn't' bor gapda esa fe'ldan -s ni olib tashlang." },
    exercises: [
      { uz: "Men har kuni ingliz tilini o'rganaman.", answers: ["I study English every day.", "I learn English every day."], hint: "I + fe'l (o'zgarishsiz) + every day" },
      { uz: "U (o'g'il bola) maktabda ishlaydi.", answers: ["He works at a school.", "He works at school."], hint: "He bilan fe'lga -s qo'shiladi: works" },
      { uz: "U (qiz bola) har kecha televizor ko'radi.", answers: ["She watches TV every evening.", "She watches TV every night."], hint: "watch oxiri -ch bilan tugagan -> + es (watches)" },
      { uz: "Ular kofe ichishmaydi.", answers: ["They do not drink coffee.", "They don't drink coffee."], hint: "They + don't + fe'l" },
      { uz: "U (erkak) mashina haydamaydi.", answers: ["He does not drive a car.", "He doesn't drive a car.", "He doesn't drive."], hint: "He + doesn't + drive (-s qo'shilmaydi!)" },
      { uz: "Siz futbol o'ynaysizmi? — Ha, o'ynayman.", answers: ["Do you play football? — Yes, I do.", "Do you play football? Yes, I do.", "Do you play soccer? — Yes, I do."], hint: "you bilan so'roq Do bilan boshlanadi" }
    ]
  },
  {
    id: "a1-present-continuous", level: "A1", title: "Present Continuous: Actions Happening Now", uz: "Hozirgi davomli zamon: Aynan hozir bo'layotgan harakatlar",
    situation: "Sizga do'stingiz qo'ng'iroq qilib «Nima qilyapsan?» deb so'radi, siz esa aynan shu soniyada nima bilan band ekanligingizni aytyapsiz: «Men hozir ingliz tilini o'rganyapman. Onam ovqat pishiryapti.»",
    rule: "Present Continuous (Hozirgi davomli zamon) — aynan gapirilayotgan paytda (HOZIR) davom etayotgan harakatlarni va vaqtinchalik jarayonlarni (masalan: «shu hafta», «shu kunlarda») ifodalaydi. Uni yasash uchun 2 ta qism birlashishi SHART: 1) yordamchi fe'l «am / is / are» + 2) asosiy fe'l oxiriga «-ing» qo'shimchasi (V-ing). Agar «am/is/are» tushib qolsa yoki «-ing» qo'shilmasa, gap grammatik jihatdan xato bo'ladi.",
    formula: "1) Darak (+): Ega + am/is/are + Fe'l-ing (I am reading)  ||  2) Inkor (-): Ega + am/is/are + not + Fe'l-ing (She isn't sleeping)  ||  3) So'roq (?): Am/Is/Are + Ega + Fe'l-ing...? (Are you working?)",
    compare: "O'zbek tilida «Men o'qiyapman» deganda fe'lga «-yapman» qo'shimchasini qo'shamiz. Ingliz tilida bu qo'shimcha ikki bo'lakka bo'linadi: «am/is/are» + «-ing» («I am reading»). Shuningdek, Present Simple (I work — umuman, har kuni ishlayman) va Present Continuous (I am working — aynan hozir ishlayapman) ni bir-biridan aniq ajrating!",
    exceptions: [
      { word: "-ing qo'shish imlo qoidalari (Spelling rules)", sound: "1) Oxiri -e bilan tugasa, 'e' tushib qoladi: write -> writing, make -> making. 2) Qisqa unli + bitta undosh (CVC): oxirgi harf ikkilanadi: run -> running, sit -> sitting, swim -> swimming.", note: "Lekin oxiri 'w, x, y' bilan tugasa ikkilanmaydi: play -> playing, fix -> fixing, snow -> snowing." },
      { word: "ie -> y + ing o'zgarishi", sound: "lie -> lying (yotmoq / yolg'on gapirmoq), die -> dying, tie -> tying.", note: "Oxiri '-ie' bilan tugagan fe'llarga '-ing' qo'shilganda 'ie' harflari 'y' ga aylanadi ('lieing' emas, 'lying')." },
      { word: "Holat fe'llari (Stative verbs) -ing OLMAYDI!", sound: "like, love, want, know, understand, need, remember, believe (har doim Present Simple da ishlatiladi!).", note: "Masalan: 'Men hozir suv xohlayapman' desak ham, 'I am wanting water' deyish QAT'IYAN XATO! To'g'ri shakli: 'I want water'. Xuddi shunday: 'I know' ('I am knowing' emas), 'I like' ('I am liking' emas)." },
      { word: "Vaqt ko'rsatkichlari (Signal words)", sound: "now (hozir), right now (aynan hozir), at the moment (shu damda), today (bugun), this week (shu hafta), Look! (Qara!), Listen! (Eshit!).", note: "'Look!' yoki 'Listen!' so'zlari bilan boshlangan gaplar deyarli har doim Present Continuous da bo'ladi, chunki ko'z o'ngimizda hozir sodir bo'layotgan narsaga ishora qilinadi." }
    ],
    examples: [
      { en: "I am studying English grammar right now.", uz: "Men aynan hozir ingliz tili grammatikasini o'rganyapman." },
      { en: "Look! It is raining outside. Take your umbrella.", uz: "Qara! Tashqarida yomg'ir yog'yapti. Soyaboningni ol." },
      { en: "My mother is cooking dinner in the kitchen at the moment.", uz: "Onam shu damda oshxonada kechki ovqat pishiryapti." },
      { en: "They are sitting in the classroom and writing a test.", uz: "Ular sinfxonada o'tirishibdi va test yozishyapti." },
      { en: "She is not (isn't) sleeping; she is reading a book.", uz: "U uxlamayapti; u kitob o'qiyapti." },
      { en: "We aren't working today because it is Sunday.", uz: "Biz bugun ishlamayapmiz, chunki bugun yakshanba." },
      { en: "Are you listening to me? — Yes, I am.", uz: "Meni eshityapsizmi? — Ha, eshityapman." },
      { en: "What is your brother doing now? — He is fixing his car.", uz: "Akangiz hozir nima qilyapti? — U mashinasini tuzatyapti." },
      { en: "I understand you now. (NOT: I am understanding you.)", uz: "Men sizni hozir tushunyapman. ('understand' holat fe'li, shuning uchun -ing olmaydi)" }
    ],
    mistake: { wrong: "I reading a book now. / She is cook dinner. / He is runing fast. / I am knowing the answer.", right: "I am reading a book now. / She is cooking dinner. / He is running fast. / I know the answer.", note: "'am/is/are' ni tushirib qoldirmang; asosiy fe'lga '-ing' qo'shishni unutmang; 'run -> running' da 'n' ni ikkilantiring; 'know, want, like' kabi holat fe'llariga esa '-ing' qo'shmang." },
    exercises: [
      { uz: "Men hozir kofe ichyapman.", answers: ["I am drinking coffee now.", "I'm drinking coffee now.", "I am drinking coffee right now."], hint: "I + am + drink-ing + now" },
      { uz: "U (o'g'il bola) bog'da yuguryapti.", answers: ["He is running in the park.", "He's running in the park.", "He is running in the garden."], hint: "run -> unli+undosh -> ikkita 'n': running" },
      { uz: "Biz televizor ko'rmayapmiz, biz dars qilyapmiz.", answers: ["We are not watching TV, we are studying.", "We aren't watching TV, we're studying.", "We are not watching TV. We are studying."], hint: "We + aren't + watching" },
      { uz: "Ular hozir uxlayaptimi? — Yo'q, uxlamayapti.", answers: ["Are they sleeping now? — No, they are not.", "Are they sleeping now? No, they aren't.", "Are they sleeping? — No, they aren't."], hint: "so'roq gapda Are gap boshiga chiqadi" },
      { uz: "U (qiz bola) xat yozyapti.", answers: ["She is writing a letter.", "She's writing a letter."], hint: "write oxiridagi 'e' tushib qoladi -> writing" },
      { uz: "Men hozir sening yordamingga muhtojman.", answers: ["I need your help now.", "I need your help right now."], hint: "Diqqat! 'need' holat fe'li -> -ing olmaydi (Present Simple)" }
    ]
  },
  {
    id: "a1-present-simple-vs-continuous", level: "A1", title: "Present Simple vs Present Continuous", uz: "Present Simple va Present Continuous zamonlari farqi",
    situation: "Siz do'stingizga o'zingizning umumiy kasbingiz va ayni damda nima qilayotganingizni tushuntiryapsiz: «Men odatda bankda ishlayman (har kuni), lekin hozir uyda dam olyapman (aynan hozir).»",
    rule: "Bu ikki zamonni farqlashning eng oson yo'li — o'zingizga «BU ISH HAR DOIM BO'LADIMI YOKI AYNAN HOZIRMI?» degan savolni berishdir. 1) Present Simple (V1 / V-s) — doimiy odatlar, kasb-hunar, jadval va o'zgarmas haqiqatlar uchun ishlatiladi. 2) Present Continuous (am/is/are + V-ing) — aynan gapirilayotgan soniyada davom etayotgan yoki vaqtinchalik (faqat shu hafta/shu oy) bo'layotgan harakatlar uchun ishlatiladi.",
    formula: "1) Present Simple (Doimiy): Ega + V1 / V-s  |  Signal: always, usually, often, every day, on Mondays  ||  2) Present Continuous (Hozir / Vaqtinchalik): Ega + am/is/are + V-ing  |  Signal: now, right now, at the moment, today, Look!, Listen!",
    compare: "O'zbek tilida ko'pincha ikkalasini ham «-yapman» deb tarjima qilib yuboramiz: masalan, «Men Toshkentda yashayapman» desak ham, bu doimiy holat bo'lgani uchun ingliz tilida «I live in Tashkent» (Present Simple) deyiladi. Agar «Men shu hafta mehmonxonada yashayapman» (vaqtinchalik) desangizgina «I am staying at a hotel this week» (Present Continuous) ishlatiladi.",
    exceptions: [
      { word: "Doimiy ish vs Vaqtinchalik ish", sound: "He works in a school (doimiy kasbi), but today he is working from home (vaqtinchalik).", note: "Agar odatiy tartibdan chetga chiqib, faqat 'bugun' yoki 'shu hafta' boshqa ish qilinayotgan bo'lsa, Present Continuous ishlatiladi." },
      { word: "Holat fe'llari (Stative verbs) — DOIM Present Simple!", sound: "want, need, like, love, hate, know, understand, remember, believe, have (egalik).", note: "Gapda 'now' (hozir) so'zi tursa ham, bu fe'llarga hech qachon '-ing' qo'shilmaydi! Masalan: 'I want coffee now' ('I am wanting coffee now' XATO!)." },
      { word: "Savol berishdagi farq: What do you do? vs What are you doing?", sound: "What do you do? = Kasbingiz nima? (Umuman nima ish qilasiz?)  |  What are you doing? = Hozir nima qilyapsiz?", note: "Bu ikki savol ko'rinishidan o'xshash, lekin ma'nosi butunlay boshqa! Birinchisi kasbni, ikkinchisi ayni damdagi mashg'ulotni so'raydi." },
      { word: "Have: egalik (Simple) vs harakat (Continuous)", sound: "I have a car (egalik — Simple)  |  I am having lunch now (ovqatlanish harakati — Continuous).", note: "'Have' egalik ma'nosida '-ing' olmaydi, lekin ovqatlanish, dush qabul qilish yoki dam olish ma'nosida '-ing' olaveradi." }
    ],
    examples: [
      { en: "Ali usually drives to work, but today he is taking the bus.", uz: "Ali odatda ishga mashinada boradi, lekin bugun avtobusda ketyapti." },
      { en: "Listen! Somebody is playing the piano. — Yes, my sister plays every evening.", uz: "Eshit! Kimdir pianino chalyapti. — Ha, singlim har kechqurun chaladi." },
      { en: "I drink tea every morning, but right now I am drinking coffee.", uz: "Men har kuni ertalab choy ichaman, lekin aynan hozir kofe ichyapman." },
      { en: "She speaks Uzbek and English, and at the moment she is speaking with a tourist.", uz: "U o'zbek va ingliz tillarida gapiradi, shu damda esa sayyoh bilan gaplashyapti." },
      { en: "It doesn't rain much in summer here, but look — it is raining now!", uz: "Bu yerda yozda ko'p yomg'ir yog'maydi, lekin qara — hozir yog'yapti!" },
      { en: "What do you do? — I am a programmer. What are you doing right now? — I am coding.", uz: "Nima ish qilasiz (kasbingiz nima)? — Men dasturchiman. Aynan hozir nima qilyapsiz? — Kod yozyapman." },
      { en: "We know the rule, so we don't need help right now.", uz: "Biz qoidani bilamiz, shuning uchun hozir yordamga muhtoj emasmiz. (holat fe'llari -> Simple)" }
    ],
    mistake: { wrong: "Look! It rains now. / She is going to school every day. / I am liking this song now.", right: "Look! It is raining now. / She goes to school every day. / I like this song now.", note: "'Look!' va 'now' bilan Present Continuous (is raining), 'every day' bilan Present Simple (goes) ishlating; 'like, know, want' kabi holat fe'llarini esa hatto 'now' bilan ham '-ing' siz yozing." },
    exercises: [
      { uz: "Men har kuni kitob o'qiyman, lekin hozir televizor ko'ryapman.", answers: ["I read a book every day, but now I am watching TV.", "I read books every day, but I am watching TV now.", "I read a book every day, but I'm watching TV now."], hint: "1-qism doimiy (Simple), 2-qism hozir (Continuous)" },
      { uz: "Qara! Akang bog'da ishlayapti.", answers: ["Look! Your brother is working in the garden.", "Look! Your brother's working in the garden."], hint: "Look! -> aynan hozirgi harakat -> is + V-ing" },
      { uz: "U (qiz bola) odatda soat 8 da uyg'onadi.", answers: ["She usually wakes up at 8.", "She usually wakes up at 8 o'clock."], hint: "usually -> doimiy odat -> Present Simple (wakes)" },
      { uz: "Men hozir sening ismingni eslay olmayapman (eslamayapman).", answers: ["I don't remember your name now.", "I do not remember your name now.", "I don't remember your name right now."], hint: "remember — holat fe'li -> -ing olmaydi (don't remember)" },
      { uz: "Siz nima ish qilasiz (kasbingiz nima)? — Men o'qituvchiman.", answers: ["What do you do? — I am a teacher.", "What do you do? I am a teacher.", "What do you do? I'm a teacher."], hint: "kasbni so'rash uchun: What do you do?" }
    ]
  },
  {
    id: "a1-prepositions-of-place", level: "A1", title: "Prepositions of Place: in, on, under, next to, between, at...", uz: "O'rin-joy predloglari: Ichida, ustida, tagida, yonida, o'rtasida...",
    situation: "Siz xonangizdagi narsalarning yoki shahardagi binolarning qayerda joylashganini tushuntiryapsiz: «Kitob stol ustida. Mushuk stul tagida. Bank pochta va maktab o'rtasida.»",
    rule: "O'rin-joy predloglari (Prepositions of Place) biror narsa yoki odamning QAYERDA joylashganini ko'rsatadi. Ular har doim OTDAN OLDIN keladi (masalan: in the box — qutining ichida, on the table — stolning ustida). Ingliz tilida barcha asosiy joylashuvlar uchun alohida aniq predlog bor.",
    formula: "in (ichida) | on (ustida — tegib turgan) | under (tagida/ostida) | next to / beside (yonida) | near (yaqinida) | between (ikkita narsa o'rtasida) | behind (orqasida) | in front of (oldida) | above / over (tepasida — tegmay turgan) | at (aniq nuqta/manzilda)",
    compare: "O'zbek tilida «stolning ustida», «qutining ichida» deb so'z oxiriga «-da» qo'shimchasini qo'shamiz. Ingliz tilida esa bu so'zlar OTDAN OLDIN alohida so'z bo'lib keladi: «on the table», «in the box». Shuningdek, o'zbek tilida «yonida» va «yaqinida» so'zlari ko'pincha bitta ma'noda ishlatilsa, ingliz tilida «next to» (shundoqqina yonida) va «near» (biroz yaqinida) farqlanadi.",
    exceptions: [
      { word: "in vs on vs at (asosiy uchlik)", sound: "in = yopiq ichki makon (in the room, in a box, in Tashkent) | on = yuza ustida (on the wall, on the floor, on the table) | at = aniq nuqta / muassasa (at the door, at school, at home, at the bus stop).", note: "Devor va shift uchun ham 'on' ishlatiladi (a picture on the wall — devordagi rasm), chunki yuza ustida turadi." },
      { word: "next to vs near", sound: "next to = shundoq yonida (o'rtada boshqa narsa yo'q) | near = yaqin atrofda (bir necha metr uzoqda bo'lishi mumkin).", note: "'Next to' o'rniga 'beside' so'zini ham ishlatish mumkin — ikkalasi bir xil ma'noni beradi." },
      { word: "in front of vs opposite", sound: "in front of = oldida (bir tomonga qarab, masalan navbatda) | opposite = ro'parasida (yuzma-yuz, masalan ko'chaning narigi tomonida).", note: "Doska sinfning oldida = in front of the class. Bank maktabning ro'parasida = opposite the school." },
      { word: "between vs among", sound: "between = IKKITA narsa/odam o'rtasida | among = UCHTA VA UNDAN KO'P narsalar orasida.", note: "A1 darajada 'between A and B' tuzilmasini eslab qoling: 'between the bank and the cinema'." },
      { word: "on vs above / over", sound: "on = yuzaga TEGIB ustida turgan (The cup is on the table) | above/over = yuzaga TEGMAY tepasida osilib turgan (The lamp is above the table).", note: "Stol ustidagi choynak — 'on', stol tepasidagi lyustra/chiroq — 'above' yoki 'over'." }
    ],
    examples: [
      { en: "The cat is in the box, and the dog is under the table.", uz: "Mushuk qutining ichida, it esa stolning tagida." },
      { en: "There is a nice picture on the wall and a carpet on the floor.", uz: "Devorda chiroyli rasm, polda esa gilam bor." },
      { en: "Ali is sitting next to Sardor in the classroom.", uz: "Ali sinfxonada Sardorning shundoq yonida o'tiribdi." },
      { en: "The pharmacy is between the bank and the supermarket.", uz: "Dorixona bank va supermarket o'rtasida joylashgan." },
      { en: "The teacher is standing in front of the board.", uz: "O'qituvchi doskaning oldida turibdi." },
      { en: "The boy is hiding behind the big tree.", uz: "Bola katta daraxtning orqasida yashirinyapti." },
      { en: "There is a clock above the door.", uz: "Eshikning tepasida soat bor." },
      { en: "My mother is at home, and my father is at work.", uz: "Onam uyda, otam esa ishda." },
      { en: "Someone is waiting for you at the bus stop.", uz: "Kimdir sizni avtobus bekatida kutyapti." }
    ],
    mistake: { wrong: "The book is in the table. / The bank is between the school. / He is standing in front the car. / She is in home.", right: "The book is on the table. / The bank is between the school and the park. / He is standing in front of the car. / She is at home.", note: "Stol ustidagi narsaga 'on' ishlating; 'between' dan keyin albatta IKKITA narsa ('... and ...') yozing; 'in front of' dagi 'of' ni tushirib qoldirmang; 'uy/ish/maktab' bilan 'at' (at home, at work, at school) ishlating." },
    exercises: [
      { uz: "Kitoblar sumkaning ichida.", answers: ["The books are in the bag.", "Books are in the bag."], hint: "ichida -> in" },
      { uz: "Telefon stolning ustida.", answers: ["The phone is on the table.", "The phone is on the desk."], hint: "yuzaga tegib ustida -> on" },
      { uz: "Mushuk stulning tagida uxlayapti.", answers: ["The cat is sleeping under the chair."], hint: "tagida -> under" },
      { uz: "Mening uyim maktabning yonida.", answers: ["My house is next to the school.", "My house is beside the school."], hint: "yonida -> next to" },
      { uz: "Kafe bank va dorixona o'rtasida.", answers: ["The cafe is between the bank and the pharmacy.", "The café is between the bank and the pharmacy."], hint: "ikkita narsa o'rtasida -> between ... and ..." },
      { uz: "Mashina uyning oldida turibdi.", answers: ["The car is in front of the house.", "The car is parked in front of the house."], hint: "oldida -> in front of ('of' ni unutmang)" }
    ]
  },
  {
    id: "a1-prepositions-of-time", level: "A1", title: "Prepositions of Time: in, on, at", uz: "Vaqt predloglari: in, on, at (soat, kun, oy, yil bilan)",
    situation: "Siz do'stingiz bilan uchrashuv vaqtini, tug'ilgan kuningizni yoki kundalik rejangizni kelishyapsiz: «Dars soat 9 da boshlanadi. Biz dushanba kuni ko'rishamiz. Men avgust oyida tug'ilganman.»",
    rule: "Vaqt predloglari (in, on, at) biror ish QACHON sodir bo'lishini ko'rsatadi. Ularni oson eslab qolish uchun «KATTADAN KICHIKKA» (piramida) qoidasidan foydalaning: 1) IN — eng katta vaqt bo'laklari (asrlar, yillar, fasllar, oylar) va kun qismlari uchun. 2) ON — aniq bir kunlar va sanalar (hafta kunlari, bayram kunlari, aniq sana) uchun. 3) AT — eng aniq va kichik nuqta: soatlar va qisqa vaqt lahzalari uchun.",
    formula: "IN + yil / fasl / oy / kun qismi (in 2026, in summer, in August, in the morning)  ||  ON + hafta kuni / aniq sana (on Monday, on May 5th, on my birthday)  ||  AT + aniq soat / lahza (at 7:30, at noon, at midnight, at night)",
    compare: "O'zbek tilida barcha vaqtlar uchun bir xil «-da» yoki «kuni» qo'shimchasini ishlatamiz («soat 5 da», «dushanba kuni», «yozda», «2026-yilda»). Ingliz tilida esa har bir vaqt o'lchovi o'z predlogini talab qiladi: soatga «at», kunga «on», oy va yilga «in» qo'yiladi.",
    exceptions: [
      { word: "in the morning / afternoon / evening — LEKIN: at night!", sound: "Kun qismlari bilan 'in' ishlatiladi, faqat 'tun' (night) bilan 'at' keladi.", note: "Ertalab = in the morning, tushdan keyin = in the afternoon, kechqurun = in the evening, lekin tunda = at night ('in the night' deyilmaydi!)." },
      { word: "Hafta kuni + kun qismi = ON ishlatiladi!", sound: "on Monday morning / on Friday evening / on Sunday night.", note: "Odatda 'in the morning' deyilsa ham, oldida hafta kuni tursa, kun ustunlik qiladi va 'on' qo'yiladi: 'on Monday morning' ('in Monday morning' XATO!)." },
      { word: "at the weekend (UK) vs on the weekend (US)", sound: "Dam olish kunlari: Britaniyada 'at the weekend', Amerikada 'on the weekend' deyiladi.", note: "Ikkala variant ham to'g'ri, lekin 'in the weekend' deyish har doim xato." },
      { word: "this / next / last / every oldidan predlog QO'YILMAYDI!", sound: "this morning, next Monday, last year, every day ('in next year' yoki 'on every Monday' XATO!).", note: "Vaqt so'zidan oldin 'this, next, last, every' so'zlari kelsa, 'in, on, at' umuman ishlatilmaydi: 'See you next Friday' (Kelasi juma ko'rishamiz)." },
      { word: "Sana aytilganda ON ishlatiladi", sound: "in August (oyning o'zi) -> LEKIN: on August 15th (aniq sana).", note: "Faqat oy nomi bo'lsa 'in' (in May), oyga kun qo'shilib aniq sana bo'lsa 'on' (on May 10th) ishlatiladi." }
    ],
    examples: [
      { en: "My English class starts at 9:00 AM and finishes at 11:30.", uz: "Mening ingliz tili darsim ertalab soat 9:00 da boshlanadi va 11:30 da tugaydi." },
      { en: "I usually wake up early in the morning and study at night.", uz: "Men odatda ertalab barvaqt uyg'onaman va tunda dars qilaman." },
      { en: "We don't have lessons on Sunday.", uz: "Yakshanba kuni bizda darslar yo'q." },
      { en: "My birthday is in August. Specifically, it is on August 14th.", uz: "Mening tug'ilgan kunim avgustda. Aniqrog'i, 14-avgustda." },
      { en: "It is very hot in summer and very cold in winter in Uzbekistan.", uz: "O'zbekistonda yozda juda issiq va qishda juda sovuq bo'ladi." },
      { en: "I finished school in 2025.", uz: "Men maktabni 2025-yilda tamomladim." },
      { en: "Are you free on Saturday afternoon?", uz: "Shanba kuni tushdan keyin bo'shmisiz?" },
      { en: "We are going to Samarkand next week. (NOT: in next week)", uz: "Biz kelasi hafta Samarqandga ketyapmiz." }
    ],
    mistake: { wrong: "I get up in 7 o'clock. / See you in Monday. / He works in night. / I will call you on next week.", right: "I get up at 7 o'clock. / See you on Monday. / He works at night. / I will call you next week.", note: "Aniq soatlar va 'night' bilan 'at' ishlating; hafta kunlari va sanalar bilan 'on' ishlating; 'next, last, this, every' oldidan esa hech qanday predlog qo'ymang." },
    exercises: [
      { uz: "Mening ishim soat 8:00 da boshlanadi.", answers: ["My work starts at 8:00.", "My work starts at 8 o'clock.", "My job starts at 8:00."], hint: "aniq soat -> at" },
      { uz: "Biz dushanba kuni ingliz tilini o'rganamiz.", answers: ["We study English on Monday.", "We study English on Mondays.", "We learn English on Monday."], hint: "hafta kuni -> on" },
      { uz: "U (o'g'il bola) 2007-yilda tug'ilgan.", answers: ["He was born in 2007."], hint: "yil -> in" },
      { uz: "Men tunda televizor ko'rmayman.", answers: ["I do not watch TV at night.", "I don't watch TV at night."], hint: "night — istisno -> at night" },
      { uz: "Keling, juma kuni kechqurun uchrashamiz.", answers: ["Let's meet on Friday evening."], hint: "hafta kuni + kun qismi -> on" },
      { uz: "Men har kuni ertalab yuguraman.", answers: ["I run every morning."], hint: "'every' bor -> in/on/at qo'yilmaydi" }
    ]
  },
  {
    id: "a1-question-words", level: "A1", title: "Question Words: What, Where, When, Who, Why, How...", uz: "So'roq so'zlar (Wh- questions) va savol tuzish tartibi",
    situation: "Siz yangi tanishgan odamdan yoki yo'lovchidan aniq ma'lumot so'rayapsiz: «Ismingiz nima? Qayerda yashaysiz? Dars qachon boshlanadi? Nega ingliz tilini o'rganyapsiz?»",
    rule: "«Ha» yoki «Yo'q» deb javob berib bo'lmaydigan, aniq ma'lumot talab qiladigan savollar So'roq so'zlar (Question Words) bilan boshlanadi. Eng muhim oltin qoida — SO'Z TARTIBI (QUASI formulasi): 1) So'roq so'z (What/Where...) -> 2) Yordamchi fe'l (am/is/are yoki do/does/can) -> 3) Ega (you/he/they) -> 4) Asosiy fe'l (live/work/go). Yordamchi fe'lni eganing oldiga o'tkazish SHART!",
    formula: "1) 'To be' bilan: Wh-word + am/is/are + Ega...? (Where are you?)  ||  2) Oddiy fe'llar bilan: Wh-word + do/does/can + Ega + Fe'l (V1)...? (Where do you live?)",
    compare: "O'zbek tilida so'roq so'zni gapning o'rtasiga yoki oxiriga qo'yib gapiraveramiz: «Siz qayerda yashaysiz?» yoki «Bu kitob necha pul?». Ingliz tilida esa so'roq so'z HAR DOIM gapning ENG BOSHIDA keladi va undan darhol keyin yordamchi fe'l (is/are/do/does) turishi kerak: «Where do you live?» («Where you live?» deyish xato!).",
    exceptions: [
      { word: "Asosiy so'roq so'zlar ro'yxati", sound: "What (nima/qanday), Where (qayerda/qayerga), When (qachon), Who (kim), Why (nega/nima uchun), Which (qaysi biri), Whose (kimning), How (qanday/qanaqa).", note: "'Why' (nega) bilan berilgan savolga deyarli har doim 'Because...' (chunki...) deb javob beriladi." },
      { word: "'How' birikmalari (How old, How much, How many, How often)", sound: "How old (necha yosh), How much (qancha / necha pul), How many (nechta), How often (qanchalik tez-tez), How long (qancha vaqt).", note: "'How' so'zidan keyin darhol sifat yoki ravish qo'shilib, bitta yaxlit so'roq birikmasini hosil qiladi (masalan: How many books...)." },
      { word: "What vs Which (farqi)", sound: "What = cheksiz tanlov orasidan 'nima/qanday' (What is your favorite color?) | Which = cheklangan 2-3 ta variant orasidan 'qaysi biri' (Which tea do you want: green or black?).", note: "Oldingizda aniq 2-3 ta narsa turgan bo'lsa 'Which', umumiy savol bo'lsa 'What' ishlating." },
      { word: "Who ega o'rnida kelganda 'do/does' ishlatilmaydi!", sound: "Who lives here? (Bu yerda kim yashaydi?) — 'Who does live here?' DEYILMAYDI!", note: "Agar 'Who' harakatni bajaruvchi (kim?) ni so'rayotgan bo'lsa, darak gap tartibida 'do/does' siz yoziladi va fe'lga -s qo'shiladi: 'Who speaks English?'." },
      { word: "Whose (kimning) vs Who's (kim ...dir)", sound: "Ikkalasi ham bir xil /huːz/ o'qiladi, lekin ma'nosi boshqa!", note: "'Whose phone is this?' = Bu kimning telefoni? | 'Who's (Who is) at the door?' = Eshik oldida kim bor?" }
    ],
    examples: [
      { en: "What is your name, and what do you do?", uz: "Ismingiz nima va nima ish qilasiz?" },
      { en: "Where are you from? — I am from Uzbekistan.", uz: "Siz qayerdansiz? — Men O'zbekistondanman." },
      { en: "Where does your brother work?", uz: "Akangiz qayerda ishlaydi?" },
      { en: "When does the train arrive? — It arrives at 6 PM.", uz: "Poyezd qachon yetib keladi? — U kechki 6 da yetib keladi." },
      { en: "Why are you learning English? — Because I want to study abroad.", uz: "Nega ingliz tilini o'rganyapsiz? — Chunki chet elda o'qishni xohlayman." },
      { en: "How old is your sister? — She is 17 years old.", uz: "Singlingiz necha yoshda? — U 17 yoshda." },
      { en: "How much is this laptop? / How many languages can you speak?", uz: "Bu noutbuk necha pul? / Siz nechta tilda gapira olasiz?" },
      { en: "Whose bag is this? — It's Ali's bag.", uz: "Bu kimning sumkasi? — Bu Alining sumkasi." },
      { en: "Who knows the answer to this question?", uz: "Bu savolning javobini kim biladi? (Who ega o'rnida -> does yo'q)" }
    ],
    mistake: { wrong: "Where you live? / What time she wakes up? / How many years old are you? / Who's book is this?", right: "Where do you live? / What time does she wake up? / How old are you? / Whose book is this?", note: "So'roq so'zdan keyin yordamchi fe'l (do/does/is/are) qo'yishni unutmang; yoshni so'raganda 'How many years' emas 'How old' ishlating; 'kimning' uchun apostrofsiz 'Whose' yozing." },
    exercises: [
      { uz: "Siz qayerda yashaysiz?", answers: ["Where do you live?"], hint: "Where + do + you + fe'l" },
      { uz: "Dars qachon boshlanadi?", answers: ["When does the lesson start?", "When does the class start?", "What time does the lesson start?"], hint: "the lesson (it) -> yordamchi fe'l does" },
      { uz: "Nega u (o'g'il bola) xafa?", answers: ["Why is he sad?"], hint: "sad — sifat -> 'to be' (is) ishlatiladi: Why + is + he...?" },
      { uz: "Sizda nechta kitob bor?", answers: ["How many books do you have?", "How many books have you got?"], hint: "sanaladigan ot (books) -> How many + ot" },
      { uz: "Bu mashina necha pul?", answers: ["How much is this car?", "How much does this car cost?"], hint: "narxni so'rash -> How much is...?" },
      { uz: "Bu kimning kalitlari?", answers: ["Whose keys are these?", "Whose keys are those?"], hint: "kimning -> Whose + ko'plik (are these)" }
    ]
  },
  {
    id: "a1-how-much-how-many", level: "A1", title: "How much / How many (Quantity & Price)", uz: "Miqdor va narx so'rash: How much va How many",
    situation: "Siz do'konda yoki bozorda mahsulotlarning narxini va sonini so'rayapsiz: «Bu olma necha pul? Sizda nechta daftar bor? Stol ustida qancha suv bor?»",
    rule: "«How much» va «How many» — «qancha / nechta» degan ma'noni bildiruvchi so'roq birikmalari. Ularni to'g'ri tanlash uchun o'zingizga «BU NARSANI DONALAB SANASH MUMKINMI?» deb savol bering: 1) Sanaladigan ko'plik otlar (books, apples, students) oldidan HOW MANY («nechta?») ishlatiladi. 2) Sanalmaydigan otlar (water, milk, sugar, money, time) oldidan HOW MUCH («qancha?») ishlatiladi. Bundan tashqari, biror narsaning NARXINI («necha pul?») so'rashda ham «How much is/are...?» ishlatiladi.",
    formula: "1) Sanaladigan (ko'plik): How many + ko'plik ot + do/does/are + ega + fe'l...?  ||  2) Sanalmaydigan: How much + sanalmaydigan ot + do/does/is + ega + fe'l...?  ||  3) Narx: How much is + birlik/sanalmaydigan? | How much are + ko'plik?",
    compare: "O'zbek tilida «qancha» so'zini ham suvga («qancha suv?»), ham kitobga («qancha kitob?»), ham narxga («qancha turadi?») ishlataveramiz. Ingliz tilida esa kitob/odam/daftarga «How many» (nechta), suv/vaqt/pulga esa «How much» (qancha) qo'yiladi. Eng muhim farq: «How many» dan keyin ot HAR DOIM KO'PLIKDA (-s bilan) keladi, «How much» dan keyin esa ot BIRLIKDA (ko'plik qo'shimchasiz) keladi!",
    exceptions: [
      { word: "Money va Time — sanalmaydi (HOW MUCH!)", sound: "How much money do you have? / How much time do we need?", note: "So'mlarni yoki soatlarni sanash mumkin bo'lsa ham, 'money' (pul) va 'time' (vaqt) ingliz tilida sanalmaydigan ot hisoblanadi — ularga 'How many' emas, 'How much' ishlatiladi! (Lekin 'How many dollars/so'ms' yoki 'How many hours/minutes' sanaladi -> How many)." },
      { word: "People, children, men, women — HOW MANY!", sound: "How many people are in the room? / How many children do they have?", note: "'People' va 'children' so'zlarida '-s' qo'shimchasi bo'lmasa ham, ular ko'plik ma'nosini bildiradi va sanash mumkin — shuning uchun 'How many' ishlatiladi." },
      { word: "Narx so'rash: How much is... vs How much are...", sound: "How much is this book? (1 ta kitob) | How much are these shoes? (1 juft poyabzal / ko'plik).", note: "Narx so'raganda ko'pincha ot tushib qolib, shunchaki 'How much is it?' yoki 'How much are they?' deb ham so'raladi." },
      { word: "Hair, bread, rice, coffee, information, advice", sound: "How much bread / rice / coffee / water?", note: "Non, guruch, kofe, suv, ma'lumot (information), maslahat (advice) ingliz tilida sanalmaydi -> How much." }
    ],
    examples: [
      { en: "How many brothers and sisters do you have?", uz: "Sizning nechta aka-uka va opa-singlingiz bor?" },
      { en: "How many apples are there in the basket?", uz: "Savatchada nechta olma bor?" },
      { en: "How many students are in your class?", uz: "Sizning sinfingizda nechta o'quvchi bor?" },
      { en: "How much water do you drink every day?", uz: "Siz har kuni qancha suv ichasiz?" },
      { en: "How much money do you need for the trip?", uz: "Safar uchun sizga qancha pul kerak?" },
      { en: "How much time do we have before the lesson starts?", uz: "Dars boshlanishidan oldin bizda qancha vaqt bor?" },
      { en: "How much is this bag? — It's 25 dollars.", uz: "Bu sumka necha pul? — 25 dollar." },
      { en: "How much are those jeans? — They're 40 dollars.", uz: "Anavi jinsi shimlar necha pul? — 40 dollar." }
    ],
    mistake: { wrong: "How much books do you have? / How many money do you need? / How many water is in the bottle? / How much are this pen?", right: "How many books do you have? / How much money do you need? / How much water is in the bottle? / How much is this pen?", note: "Sanaladigan ko'plik otlar (books) bilan 'How many', sanalmaydigan otlar (money, water, milk, time) bilan 'How much' ishlating; birlikdagi narxni so'raganda esa 'are' emas 'is' qo'ying." },
    exercises: [
      { uz: "Sizda nechta telefon bor?", answers: ["How many phones do you have?", "How many phones have you got?"], hint: "phones sanaladi -> How many + ko'plik ot" },
      { uz: "Stakanda qancha sut bor?", answers: ["How much milk is there in the glass?", "How much milk is in the glass?"], hint: "milk sanalmaydi -> How much + milk + is" },
      { uz: "Sizga qancha vaqt kerak?", answers: ["How much time do you need?"], hint: "time sanalmaydi -> How much time" },
      { uz: "Bu daftar necha pul?", answers: ["How much is this notebook?"], hint: "birlikdagi narsa narxi -> How much is...?" },
      { uz: "Xonada nechta odam bor?", answers: ["How many people are in the room?", "How many people are there in the room?"], hint: "people sanaladigan ko'plik -> How many people" },
      { uz: "Sizda qancha pul bor?", answers: ["How much money do you have?", "How much money have you got?"], hint: "money sanalmaydi -> How much money" }
    ]
  },
  {
    id: "a1-some-any", level: "A1", title: "Some & Any: Countable Plurals & Uncountables", uz: "Noaniq miqdor so'zlari: Some va Any (biroz / bir nechta / hech qanday)",
    situation: "Siz oshxonada yoki do'konda mahsulotlar bor-yo'qligini tekshiryapsiz: «Muzlatkichda biroz sut bor. Bizga bir nechta olma kerak. Lekin bizda hech qanday shakar yo'q. Sizda birorta savol bormi?»",
    rule: "«Some» va «Any» — aniq soni aytilmaydigan miqdorni ifodalaydi: ko'plikdagi sanaladigan otlar bilan «bir nechta / ba'zi», sanalmaydigan otlar (suv, pul, vaqt, non) bilan esa «biroz / ozgina» ma'nosini beradi. Asosiy qoida: 1) DARAKE (tasdiq) gaplarda ko'pincha SOME ishlatiladi. 2) INKOR (not / n't) va ODDIY SO'ROQ gaplarda ko'pincha ANY («hech qanday / birorta») ishlatiladi. Birlikdagi sanaladigan ot oldidan esa 'some/any' emas, 'a/an' qo'yiladi!",
    formula: "1) Darak (+): Ega + fe'l + some + ko'plik ot / sanalmaydigan ot  ||  2) Inkor (-): don't / doesn't / isn't / aren't + any + ot  ||  3) So'roq (?): Do / Does / Is / Are + ega + any + ot...?",
    compare: "O'zbek tilida «biroz suv» yoki «bir nechta kitob» deb barcha gap turlarida bir xil so'zlarni ishlatamiz, inkor gaplarda esa «hech qanday» deb «yo'q» bilan birga qo'llaymiz. Ingliz tilida esa «I don't have any money» deb «don't» bilan «any» ishlatiladi — bu o'zbek tiliga «Menda umuman/hech qanday pul yo'q» deb tarjima qilinadi, lekin inglizchada ikkita inkor (don't + no) yonma-yon kelmaydi!",
    exceptions: [
      { word: "Taklif (Offer) va Iltimos (Request) so'roqlarida SOME ishlatiladi!", sound: "Would you like some tea? (Biroz choy xohlaysizmi?) | Can I have some water, please? (Biroz suv olsam maylimi?)", note: "Garchi bu gaplar so'roq shaklida bo'lsa ham, siz biror narsa taklif qilayotgan yoki iltimos qilayotgan bo'lsangiz, 'any' emas, 'some' ishlating!" },
      { word: "No + Ot = Not any + Ot (ikkita inkor bo'lmaydi!)", sound: "I have no money = I don't have any money. ('I don't have no money' QAT'IYAN XATO!).", note: "Gapda 'don't / isn't / aren't' bo'lsa 'any' ishlating; fe'l darak shaklda tursa 'no' ishlating ('There is no milk')." },
      { word: "Birlikdagi sanaladigan ot bilan SOME/ANY ishlatilmaydi!", sound: "I want an apple (1 ta olma) vs I want some apples (bir nechta olma). ('I want some apple' XATO!).", note: "Sanaladigan ot birlikda tursa 'a/an', ko'plikda tursa 'some/any' qo'yiladi." },
      { word: "Something / anything, someone / anyone", sound: "Darakda: something / someone (biror narsa / kimdir) | Inkor va so'roqda: anything / anyone (hech narsa / biror kimsa).", note: "'Some' va 'any' qoidasi 'some- / any-' bilan yasalgan barcha murakkab so'zlarga ham (somebody/anybody, somewhere/anywhere) bir xil tatbiq etiladi." }
    ],
    examples: [
      { en: "There is some fresh bread on the table.", uz: "Stol ustida biroz yangi non bor." },
      { en: "I bought some good books yesterday.", uz: "Men kecha bir nechta yaxshi kitob sotib oldim." },
      { en: "We don't have any milk in the fridge.", uz: "Muzlatkichda umuman (hech qanday) sutimiz yo'q." },
      { en: "There aren't any students in the classroom now.", uz: "Hozir sinfxonada hech qanday o'quvchi yo'q." },
      { en: "Do you have any brothers or sisters?", uz: "Sizning aka-uka yoki opa-singlingiz bormi?" },
      { en: "Is there any water in the bottle? — No, there isn't any.", uz: "Shishada suv bormi? — Yo'q, umuman yo'q." },
      { en: "Would you like some coffee? — Yes, please.", uz: "Biroz kofe xohlaysizmi? — Ha, marhamat." },
      { en: "Can you lend me some money until Friday?", uz: "Jumagacha menga biroz pul qarz bera olasizmi?" }
    ],
    mistake: { wrong: "I don't have some money. / There are any apples on the plate. / I don't have no time. / Would you like any tea?", right: "I don't have any money. / There are some apples on the plate. / I don't have any time. / Would you like some tea?", note: "Inkor gaplarda 'some' emas 'any' ishlating; darak gaplarda 'any' emas 'some' qo'ying; bitta inkor (don't ... any) ishlating; taklif va iltimos so'roqlarida esa 'some' dan foydalaning." },
    exercises: [
      { uz: "Menda biroz bo'sh vaqt bor.", answers: ["I have some free time."], hint: "darak gap + sanalmaydigan vaqt -> some" },
      { uz: "Sumkada hech qanday kitob yo'q.", answers: ["There aren't any books in the bag.", "There are no books in the bag."], hint: "inkor gap + ko'plik ot -> aren't any" },
      { uz: "Sizda birorta qalam bormi?", answers: ["Do you have any pens?", "Have you got any pens?"], hint: "oddiy so'roq gap -> any" },
      { uz: "Biroz suv xohlaysizmi?", answers: ["Would you like some water?"], hint: "taklif so'rog'i -> some" },
      { uz: "U (o'g'il bola) hech qanday yangilik bilmaydi.", answers: ["He doesn't know any news.", "He does not know any news."], hint: "inkor gap (doesn't) -> any" },
      { uz: "Men bir nechta do'stim bilan gaplashdim.", answers: ["I talked to some of my friends.", "I spoke with some friends.", "I talked to some friends."], hint: "darak gap + ko'plik -> some" }
    ]
  },
  {
    id: "a1-ing-form-to-infinitive", level: "A1", title: "-ing Form vs The \"to\" Infinitive", uz: "-ing shakli va \"to + fe'l\" (infinitiv) ishlatilishi",
    situation: "Siz do'stingiz bilan nimani yaxshi ko'rishingiz, nimani xohlashingiz va qanday rejalar tuzayotganingizni aytyapsiz: «Men kod yozishni yaxshi ko'raman. Men ingliz tilini o'rganishni xohlayman. Biz uchrashishga qaror qildik.»",
    rule: "Ingliz tilida ikkita fe'l yonma-yon kelganda, ikkinchi fe'l qanday shaklda turishi BIRINCHI fe'lga bog'liq! Ba'zi fe'llardan keyin ikkinchi fe'l «-ing» bilan (masalan: enjoy reading, like swimming, stop talking), boshqa fe'llardan keyin esa «to + fe'l» (to-infinitive) shaklida (masalan: want to go, need to study, decide to start) keladi. Shuningdek, MAQSAD («nima uchun?») bildirishda ham «to + fe'l» ishlatiladi (I went to the shop to buy bread).",
    formula: "1) Fe'l + -ing: enjoy, finish, stop, mind, go + -ing (go shopping, go swimming)  ||  2) Fe'l + to + V1: want, need, would like, decide, hope, plan, learn + to + V1  ||  3) Maqsad: Harakat + to + V1 (nima qilish uchun?)",
    compare: "O'zbek tilida ikkala holatda ham ko'pincha bitta «-ish / -moq» shakli ishlatiladi («o'qishni yaxshi ko'raman» va «o'qishni xohlayman»). Ingliz tilida esa ikkalasi ham «-ish» deb tarjima qilinsa-da, «like/enjoy» dan keyin «-ing» («I enjoy reading»), «want/need/decide» dan keyin esa «to + fe'l» («I want to read») qo'yiladi!",
    exceptions: [
      { word: "like / love / hate + -ing vs to + V1", sound: "I like reading / I like to read (ikkala shakl ham A1 darajada to'g'ri!).", note: "'Like, love, hate' fe'llaridan keyin ham '-ing', ham 'to + V1' ishlatish mumkin. Kundalik odat/rohat uchun '-ing' ko'proq ishlatiladi (I love listening to music), tanlov/ixtiyoriy holatda esa 'to + V1' ham kelaveradi." },
      { word: "would like + to + V1 (hech qachon -ing olmaydi!)", sound: "I would like ('d like) to drink tea. ('I would like drinking' QAT'IYAN XATO!).", note: "Oddiy 'like' bilan '-ing' kelsa ham, 'would like' (xohlardim / xohlayman) dan keyin faqat 'to + V1' ishlatiladi!" },
      { word: "Predloglardan (in, on, at, for, without) keyin DOIM -ing!", sound: "Thank you for helping me. / She is good at speaking English. ('for to help' XATO!).", note: "Agar fe'ldan oldin predlog (for, at, of, in, without) tursa, keyingi fe'l har doim '-ing' oladi." },
      { word: "go + -ing (faoliyat / sport turlari)", sound: "go shopping, go swimming, go running, go fishing.", note: "Biror faoliyatga borishni aytganda 'go to swim' emas, 'go swimming' (cho'milishga bormoq) ishlatiladi." }
    ],
    examples: [
      { en: "I want to learn English and get a high score.", uz: "Men ingliz tilini o'rganishni va yuqori ball olishni xohlayman." },
      { en: "She needs to study for her exam tonight.", uz: "Unga bu kecha imtihonga tayyorlanish (o'qish) kerak." },
      { en: "We decided to stay at home because it was raining.", uz: "Biz uyda qolishga qaror qildik, chunki yomg'ir yog'ayotgan edi." },
      { en: "I enjoy listening to podcasts before sleep.", uz: "Men uxlashdan oldin podkastlar tinglashdan zavqlanaman (yaxshi ko'raman)." },
      { en: "Please stop talking and listen to the teacher.", uz: "Iltimos, gapirishni to'xtating va o'qituvchini tinglang." },
      { en: "I would like to visit London one day.", uz: "Men bir kun Londonga borishni xohlardim." },
      { en: "He went to the store to buy some bread.", uz: "U biroz non sotib olish uchun (maqsad) do'konga bordi." },
      { en: "They are going swimming at the pool this afternoon.", uz: "Ular bugun tushdan keyin hovuzda cho'milishga borishyapti." }
    ],
    mistake: { wrong: "I want going home. / She enjoys to cook. / I would like drinking coffee. / Thank you for to help me.", right: "I want to go home. / She enjoys cooking. / I would like to drink coffee. / Thank you for helping me.", note: "'want/need/decide/would like' dan keyin 'to + V1' ishlating; 'enjoy/stop/finish' va predloglardan (for, at) keyin esa '-ing' shaklini qo'ying." },
    exercises: [
      { uz: "Men yangi til o'rganishni xohlayman.", answers: ["I want to learn a new language."], hint: "want + to + fe'l (to learn)" },
      { uz: "U (qiz bola) musiqa tinglashni yaxshi ko'radi (enjoy bilan).", answers: ["She enjoys listening to music."], hint: "enjoy + fe'l-ing (listening)" },
      { uz: "Biz erta turishga qaror qildik.", answers: ["We decided to wake up early.", "We decided to get up early."], hint: "decide + to + fe'l" },
      { uz: "Men biroz kofe ichishni xohlardim (would like bilan).", answers: ["I would like to drink some coffee.", "I'd like to drink some coffee.", "I would like a cup of coffee."], hint: "would like + to + drink" },
      { uz: "U (erkak) kitob sotib olish uchun kutubxonaga bordi.", answers: ["He went to the library to buy a book.", "He went to the library to buy books."], hint: "maqsadni bildirish uchun -> to + buy" },
      { uz: "Iltimos, shovqin qilishni (gapirishni) to'xtating.", answers: ["Please stop talking.", "Stop talking, please."], hint: "stop + fe'l-ing (talking)" }
    ]
  },
  {
    id: "a1-be-going-to", level: "A1", title: "Future: Be Going To (Plans & Predictions)", uz: "Kelajak rejalari va bashorat: Be going to (...moqchiman / ...moqchi)",
    situation: "Siz kelasi dam olish kuni yoki yaqin kelajakdagi rejalaringizni aytyapsiz, yoxud ko'z oldingizda aniq dalil ko'rib nima bo'lishini bashorat qilyapsiz: «Men dam olish kuni kitob o'qimoqchiman. Qara, qora bulutlar kelyapti — yomg'ir yog'moqchi.»",
    rule: "«Be going to» — kelajakdagi OLDINDAN REJALASHTIRILGAN ishlar, niyatlar va ko'z oldimizdagi dalillarga asoslangan bashoratlar uchun ishlatiladi. Uni yasash uchun 3 qism kerak: 1) «to be» ning hozirgi shakli (am / is / are) + 2) «going to» + 3) asosiy fe'lning boshlang'ich shakli (V1). E'tibor bering: bu yerda «going» «bormoq» emas, balki kelajak rejasini yasaydigan qolipning bir qismi!",
    formula: "1) Darak (+): Ega + am/is/are + going to + Fe'l (V1) (I am going to study)  ||  2) Inkor (-): Ega + am/is/are + not + going to + Fe'l (V1) (She isn't going to come)  ||  3) So'roq (?): Am/Is/Are + Ega + going to + Fe'l (V1)...? (Are you going to travel?)",
    compare: "O'zbek tilida «Men ertaga ishlamoqchiman / Men ertaga ishlayman» deb fe'lga «-moqchi» yoki «-man» qo'shamiz. Ingliz tilida esa «be going to» qolipi ishlatiladi: «I am going to work tomorrow». Shuningdek, Present Continuous (I am going to Tashkent now — hozir Toshkentga ketyapman) bilan «be going to» (I am going to visit Tashkent next week — kelasi hafta Toshkentga bormoqchiman) ni farqlang!",
    exceptions: [
      { word: "am / is / are ni tushirib qoldirmang!", sound: "I going to sleep -> XATO! | I'm going to sleep -> TO'G'RI.", note: "'Going to' ning o'zi mustaqil zamon yasamaydi — oldida albatta 'am, is' yoki 'are' turishi shart." },
      { word: "'going to' dan keyin fe'l V1 (o'zgarishsiz) keladi", sound: "He is going to play ('He is going to plays' yoki 'playing' XATO!).", note: "Qolip ichida 'going' allaqachon '-ing' olgan; undan keyin keladigan asosiy fe'lga '-s' ham, '-ed' ham, '-ing' ham qo'shilmaydi." },
      { word: "Dalilga asoslangan bashorat (Prediction with evidence)", sound: "Look at those dark clouds! It is going to rain. (Yomg'ir yog'moqchi — bulutlar ko'rinib turibdi).", note: "Agar biror narsa sodir bo'lishiga hozirning o'zida aniq belgi/dalil bo'lsa, 'going to' ishlatiladi." },
      { word: "Og'zaki nutqda 'gonna' (faqat eshitish va so'zlashuvda)", sound: "Yozuvda va imtihonda har doim 'going to' yozing; og'zaki nutqda amerikaliklar ko'pincha 'gonna' (/ˈɡɒnə/ yoki /ˈɡʌnə/) deb talaffuz qiladi.", note: "0 dan o'rganayotganlar uchun avval aniq va to'liq 'going to' ni o'rganish va yozish eng xavfsiz yo'l." }
    ],
    examples: [
      { en: "I am going to study English for two hours tonight.", uz: "Men bu kecha ikki soat ingliz tilini o'rganmoqchiman." },
      { en: "She is going to buy a new phone next month.", uz: "U kelasi oy yangi telefon sotib olmoqchi." },
      { en: "We are going to visit our grandparents on Sunday.", uz: "Biz yakshanba kuni buvamiz va buvimiznikiga bormoqchimiz." },
      { en: "He is not (isn't) going to work tomorrow because it's a holiday.", uz: "U ertaga ishlamoqchi emas, chunki bayram." },
      { en: "They aren't going to watch TV tonight.", uz: "Ular bu kecha televizor ko'rmoqchi emas." },
      { en: "Are you going to stay at home this evening? — Yes, I am.", uz: "Bugun kechqurun uyda qolmoqchimisiz? — Ha, qolmoqchiman." },
      { en: "What are you going to do after the lesson?", uz: "Darsdan keyin nima qilmoqchisiz?" },
      { en: "Look! The baby is going to fall. Catch him!", uz: "Qara! Bola yiqilmoqchi. Uni tutib qol!" }
    ],
    mistake: { wrong: "I going to buy a car. / She is going to goes home. / Are you going buy a ticket? / We not going to come.", right: "I am going to buy a car. / She is going to go home. / Are you going to buy a ticket? / We are not going to come.", note: "'am/is/are' ni qo'ying; asosiy fe'lni o'zgartirmang (go, buy); so'roq gapda 'to' ni tushirib qoldirmang (going to buy)." },
    exercises: [
      { uz: "Men ertaga erta turmoqchiman.", answers: ["I am going to wake up early tomorrow.", "I'm going to wake up early tomorrow.", "I am going to get up early tomorrow.", "I'm going to get up early tomorrow."], hint: "I + am + going to + wake up" },
      { uz: "U (qiz bola) kelasi yil universitetga kirmoqchi.", answers: ["She is going to enter the university next year.", "She's going to enter university next year.", "She is going to go to university next year."], hint: "She + is + going to + enter / go to" },
      { uz: "Biz bugun kechqurun tashqariga chiqmoqchi emasmiz.", answers: ["We are not going to go out tonight.", "We aren't going to go out tonight."], hint: "We + aren't + going to + go out" },
      { uz: "Siz dam olish kuni nima qilmoqchisiz?", answers: ["What are you going to do on the weekend?", "What are you going to do at the weekend?", "What are you going to do on Sunday?"], hint: "What + are + you + going to + do...?" },
      { uz: "Qara! Yomg'ir yog'moqchi.", answers: ["Look! It is going to rain.", "Look! It's going to rain."], hint: "It + is + going to + rain" }
    ]
  },
  {
    id: "a1-past-simple-was-were", level: "A1", title: "Past Simple: Was / Were (Past of 'To Be')", uz: "O'tgan zamonda 'to be' fe'li: Was va Were (edi)",
    situation: "Siz kecha yoki o'tgan haftada qayerda bo'lganingizni, kayfiyatingizni yoki ob-havoni eslayapsiz: «Men kecha uyda edim. Do'stlarim kechqurun kutubxonada edi. Ob-havo juda sovuq edi.»",
    rule: "«Was» va «Were» — hozirgi zamondagi «am / is / are» fe'lining O'TGAN ZAMON (Past Simple) shakllari bo'lib, o'zbek tilidagi «edi / edim / edik» ma'nosiga to'g'ri keladi. Ular harakatni EMAS, balki o'tgan zamondagi HOLATNI, JOYLASHUVNI, KASBNI yoki SIFATNI ifodalaydi. I, he, she, it bilan WAS, you, we, they bilan esa WERE ishlatiladi. Eng muhim qulaylik: «was» va «were» o'zi mustaqil inkor (wasn't / weren't) va so'roq (Was I...? / Were you...?) yasaydi — ularga «did» yordamchi fe'li QO'SHILMAYDI!",
    formula: "1) Darak (+): I/He/She/It + was  |  You/We/They + were  ||  2) Inkor (-): was not (wasn't)  |  were not (weren't)  ||  3) So'roq (?): Was + I/he/she/it...?  |  Were + you/we/they...?",
    compare: "Hozirgi zamonda «I am tired» (Men charchadim/charchaganman) desak, kechagi holatni aytishda «I was tired» (Men kecha charchagan edim) deymiz. Shuningdek, o'tgan zamonni ko'rsatuvchi so'zlar — yesterday (kecha), last night (kecha kechqurun), last week (o'tgan hafta), two days ago (ikki kun oldin), in 2024 (2024-yilda) — ko'pincha «was/were» bilan birga keladi.",
    exceptions: [
      { word: "You bilan DOIM WERE ishlatiladi (birlik bo'lsa ham!)", sound: "You were at home yesterday. ('You was' QAT'IYAN XATO!).", note: "Garchi 'you' o'zbekchada 'sen' yoki 'siz' deb bitta odamga aytilsa ham, ingliz tilida 'you' har doim ko'plik qolipida yuradi -> 'were'." },
      { word: "'was / were' bilan 'did / didn't' ISHLATILMAYDI!", sound: "I wasn't late. ('I didn't be late' yoki 'I wasn't be late' XATO!).", note: "'Was/were' ning o'zi inkor va so'roq yasaydi: 'Was he at work?' ('Did he be at work?' emas)." },
      { word: "There was / There were (o'tgan zamonda 'bor edi')", sound: "Birlik / sanalmaydigan ot bilan: There was a book / There was some water.  |  Ko'plik ot bilan: There were many people.", note: "Hozirgi zamondagi 'there is / there are' ning o'tgan zamon shakli 'there was / there were' dir." },
      { word: "Qisqa shakllar: wasn't va weren't", sound: "was not = wasn't (/wɒznt/ yoki /wʌznt/)  |  were not = weren't (/wɜːrnt/).", note: "Darak gapda 'I was' va 'We were' ko'pincha qisqartirilmaydi (ayniqsa gap oxirida: 'Yes, I was')." }
    ],
    examples: [
      { en: "I was at home yesterday evening.", uz: "Men kecha kechqurun uyda edim." },
      { en: "She was very happy when she got the good news.", uz: "U yaxshi xabarni olganda juda xursand edi." },
      { en: "My brothers were at school two hours ago.", uz: "Akalarim (ukalarim) ikki soat oldin maktabda edi." },
      { en: "The weather was cold and rainy last week.", uz: "O'tgan hafta ob-havo sovuq va yomg'irli edi." },
      { en: "He wasn't (was not) at work yesterday because he was sick.", uz: "U kecha ishda emas edi, chunki kasal edi." },
      { en: "We weren't (were not) tired after the walk.", uz: "Biz sayrdan keyin charchamagan edik (charchagan emas edik)." },
      { en: "Were you at the lesson yesterday? — Yes, I was.", uz: "Kecha darsda edingizmi? — Ha, edim." },
      { en: "Where were you born? — I was born in Fergana.", uz: "Qayerda tug'ilgansiz? — Farg'onada tug'ilganman." },
      { en: "There were many students in the hall yesterday.", uz: "Kecha zalda ko'plab talabalar bor edi." }
    ],
    mistake: { wrong: "He were at home yesterday. / You was late this morning. / I didn't was there. / Did she was happy?", right: "He was at home yesterday. / You were late this morning. / I wasn't there. / Was she happy?", note: "'He/she/it' bilan 'was', 'you/we/they' bilan 'were' ishlating; inkor va so'roqda esa 'did/didn't' emas, to'g'ridan-to'g'ri 'wasn't/weren't' va 'Was/Were' dan foydalaning." },
    exercises: [
      { uz: "Men kecha kechqurun charchagan edim.", answers: ["I was tired yesterday evening.", "I was tired last night."], hint: "I + was + sifat (tired) + vaqt" },
      { uz: "Ular o'tgan hafta Toshkentda edi.", answers: ["They were in Tashkent last week."], hint: "They + were + in Tashkent + last week" },
      { uz: "U (qiz bola) kecha maktabda emas edi.", answers: ["She wasn't at school yesterday.", "She was not at school yesterday."], hint: "She + wasn't + at school + yesterday" },
      { uz: "Siz kecha uyda edingizmi? — Ha, edim.", answers: ["Were you at home yesterday? — Yes, I was.", "Were you at home yesterday? Yes, I was."], hint: "so'roqda Were gap boshiga chiqadi, qisqa javob: Yes, I was." },
      { uz: "Kecha xonada bir nechta odam bor edi.", answers: ["There were some people in the room yesterday.", "There were a few people in the room yesterday."], hint: "o'tgan zamon ko'plik 'bor edi' -> There were..." }
    ]
  },
  {
    id: "a1-past-simple-verbs", level: "A1", title: "Past Simple: Regular (-ed) & Irregular Verbs", uz: "O'tgan oddiy zamon: Muntazam (-ed) va noto'g'ri fe'llar",
    situation: "Siz kecha yoki o'tgan dam olish kunida qanday ishlar qilganingizni gapirib beryapsiz: «Men kecha erta turdim, ikki soat ingliz tilini o'rgandim va do'stim bilan ko'rishdim. Lekin televizor ko'rmadim.»",
    rule: "Past Simple (O'tgan oddiy zamon) — o'tmishda BOSHLANGAN va o'tmishda TUGAGAN aniq harakatlarni (masalan: kecha, o'tgan hafta, 2 yil oldin) ifodalaydi. Ingliz tilida fe'llar ikkiga bo'linadi: 1) Muntazam fe'llar (Regular) — o'tgan zamonda oxiriga '-ed' qo'shiladi (work -> worked, play -> played). 2) Noto'g'ri fe'llar (Irregular) — '-ed' olmaydi, balki butunlay boshqa shaklga o'zgaradi (go -> went, see -> saw, buy -> bought). Eng muhim qoida: DARAK gapda fe'l o'zgaradi, lekin INKOR ('didn't') va SO'ROQ ('Did ...?') gaplarda asosiy fe'l yana boshlang'ich shaklga (V1) qaytadi!",
    formula: "1) Darak (+): Ega + Fe'l-ed / V2 (worked / went) — barcha shaxslar (I, he, she, they) uchun bir xil!  ||  2) Inkor (-): Ega + didn't (did not) + Fe'l (V1) (didn't work / didn't go)  ||  3) So'roq (?): Did + Ega + Fe'l (V1)...? (Did you work? / Did he go?)",
    compare: "O'zbek tilida «Men bordim / U bordi» deb har bir shaxsga qo'shimcha qo'shamiz. Ingliz tilida esa o'tgan zamon darak gapida barcha shaxslar uchun bitta shakl ishlatiladi («I went», «She went», «They went» — hech qanday '-s' qo'shilmaydi). Shuningdek, «I didn't go» gapida 'didn't' o'tgan zamonni ko'rsatib bo'lgani uchun 'go' so'zini 'went' ga o'zgartirmang!",
    exceptions: [
      { word: "-ed qo'shish imlo qoidalari (Regular verbs)", sound: "1) Oxiri -e bilan tugasa, faqat -d: live -> lived, like -> liked. 2) Undosh + y: y -> -ied: study -> studied, try -> tried (lekin play -> played). 3) Qisqa unli + bitta undosh (CVC): oxirgi harf ikkilanadi: stop -> stopped, plan -> planned.", note: "Talaffuzda '-ed' har doim /ɪd/ deb o'qilmaydi: 'worked' (/wɜːrkt/), 'played' (/pleɪd/), 'wanted' (/ˈwɒntɪd/ yoki /ˈwɑːntɪd/)." },
      { word: "Eng zarur A1 noto'g'ri fe'llar (Irregular verbs)", sound: "go -> went, come -> came, see -> saw, buy -> bought, have -> had, do -> did, make -> made, take -> took, eat -> ate, drink -> drank, read -> read (/red/).", note: "Bularni yodlashda lug'atda (masalan, Round Up oxiridagi jadvalda) V1 va V2 shaklini yonma-yon takrorlab yodlang." },
      { word: "Didn't va Did kelganda fe'l V1 (asosiy shakl) ga qaytadi!", sound: "She went -> Did she go? / She didn't go. ('Did she went?' yoki 'She didn't went' QAT'IYAN XATO!).", note: "Bu — Past Simple da eng ko'p uchraydigan xato. 'Did/didn't' bor joyda fe'lni o'zgartirmang!" },
      { word: "Vaqt ko'rsatkichlari (Past time markers)", sound: "yesterday (kecha), yesterday morning (kecha ertalab), last night/week/month/year (o'tgan...), two days ago (ikki kun oldin), in 2024.", note: "Bu so'zlar o'tgan zamonni aniq ko'rsatadi va ko'pincha gapning boshida yoki oxirida keladi." }
    ],
    examples: [
      { en: "I studied English for two hours yesterday evening.", uz: "Men kecha kechqurun ikki soat ingliz tilini o'rgandim." },
      { en: "We visited our grandparents last weekend.", uz: "Biz o'tgan dam olish kuni buvamiz va buvimiznikiga bordik (tashrif buyurdik)." },
      { en: "He went to the library and read a new book.", uz: "U kutubxonaga bordi va yangi kitob o'qidi." },
      { en: "She bought a nice notebook and some pens yesterday.", uz: "U kecha chiroyli daftar va bir nechta ruchka sotib oldi." },
      { en: "I didn't (did not) watch TV last night.", uz: "Men kecha kechqurun televizor ko'rmadim." },
      { en: "They didn't come to the meeting on time.", uz: "Ular uchrashuvga o'z vaqtida kelishmadi." },
      { en: "Did you finish your homework? — Yes, I did.", uz: "Uy vazifangizni tugatdingizmi? — Ha, tugatdim." },
      { en: "Where did he go yesterday? — He went to Tashkent.", uz: "U kecha qayerga bordi? — Toshkentga bordi." }
    ],
    mistake: { wrong: "I goed home. / She studyed yesterday. / Did you went there? / He didn't saw me.", right: "I went home. / She studied yesterday. / Did you go there? / He didn't see me.", note: "'go' ning o'tgan shakli 'went' ('goed' emas); 'study' da 'y' -> 'i' bo'lib 'studied' yoziladi; 'Did' va 'didn't' bor gaplarda esa 'go' va 'see' ishlatiladi." },
    exercises: [
      { uz: "Men kecha erta uyg'ondim.", answers: ["I woke up early yesterday.", "I got up early yesterday."], hint: "wake up -> woke up (noto'g'ri fe'l) yoki get up -> got up" },
      { uz: "U (qiz bola) kecha xonani tozalamadi.", answers: ["She did not clean the room yesterday.", "She didn't clean the room yesterday.", "She didn't clean her room yesterday."], hint: "inkor: didn't + clean (-ed qo'shilmaydi)" },
      { uz: "Biz o'tgan hafta yangi dastur qurdik (yaratdik).", answers: ["We built a new app last week.", "We made a new program last week.", "We created a new app last week."], hint: "build -> built / make -> made" },
      { uz: "Siz kecha kechqurun nima qildingiz?", answers: ["What did you do last night?", "What did you do yesterday evening?"], hint: "What + did + you + do + last night?" },
      { uz: "Ular kecha futbol o'ynashdimi? — Ha.", answers: ["Did they play football yesterday? — Yes, they did.", "Did they play football yesterday? Yes, they did.", "Did they play soccer yesterday? — Yes, they did."], hint: "so'roq: Did they play...? qisqa javob: Yes, they did." }
    ]
  }, {
    id: "a1-comparisons", level: "A1", title: "Comparisons: Comparatives & Superlatives", uz: "Sifat darajalari: Qiyosiy (-er / more) va orttirma (the -est / the most)",
    situation: "Siz ikkita narsa yoki odamni taqqoslayapsiz, yoxud ko'pchilik ichidan eng yaxshisi yoki eng kattasini ajratib ko'rsatyapsiz: «Bu telefon anavisidan arzonroq. Toshkent Farg'onadan kattaroq. Bu — sinfdagi eng yaxshi natija.»",
    rule: "Sifat darajalari ikki asosiy turga bo'linadi: 1) Qiyosiy daraja (Comparative) — IKKITA narsa yoki odamni solishtirish uchun ishlatiladi ('...dan ...roq'). Qisqa sifatlarga '-er + than' (taller than), uzun sifatlarga esa 'more + sifat + than' (more expensive than) qo'shiladi. 2) Orttirma daraja (Superlative) — UCH VA UNDAN KO'P narsa/odam ichidan 'ENG ...' (eng katta, eng qiziqarli) ni ko'rsatish uchun ishlatiladi. Qisqa sifatlarga 'the + sifat-est' (the tallest), uzun sifatlarga esa 'the most + sifat' (the most expensive) qo'shiladi.",
    formula: "1) Qiyosiy (2 ta): Qisqa sifat + -er + than  |  more + uzun sifat + than  ||  2) Orttirma (eng ...): the + qisqa sifat + -est  |  the most + uzun sifat",
    compare: "O'zbek tilida taqqoslash uchun '-roq' qo'shimchasini yoki 'eng' so'zini ishlatamiz ('kattaroq', 'eng qiziqarli'). Ingliz tilida esa sifatning UZUNLIGIGA qarab qoida o'zgaradi: 1–2 bo'g'inli qisqa sifatlarga '-er / -est' (fast -> faster -> the fastest), 2 va undan ko'p bo'g'inli ko'pchilik sifatlarga esa 'more / the most' (expensive -> more expensive -> the most expensive) qo'yiladi. Shuningdek, qiyosiy darajada 'than' ('...dan') so'zini tushirib qoldirmang!",
    exceptions: [
      { word: "Noto'g'ri sifatlar (Irregular adjectives — yodlash shart!)", sound: "good -> better -> the best (yaxshi -> yaxshiroq -> eng yaxshi)  |  bad -> worse -> the worst (yomon -> yomonroq -> eng yomon)  |  far -> farther/further -> the farthest/furthest.", note: "'Gooder' yoki 'more good' deyish QAT'IYAN XATO! Har doim 'better' va 'the best' ishlating." },
      { word: "Imlo qoidalari (-e, -y, CVC)", sound: "1) Oxiri -e: nice -> nicer -> the nicest. 2) Undosh + y: happy -> happier -> the happiest, easy -> easier -> the easiest ('y' -> 'i' bo'ladi!). 3) Qisqa unli + bitta undosh: big -> bigger -> the biggest, hot -> hotter -> the hottest (harf ikkilanadi).", note: "Agar '-y' dan oldin unli harf tursa (masalan, 'grey'), 'y' o'zgarmaydi: greyer / the greyest." },
      { word: "Orttirma darajada 'THE' artigli SHART!", sound: "She is the tallest girl in the class. ('She is tallest' deyish xato).", note: "Orttirma darajadagi sifat oldidan odatda aniq artikl 'the' (yoki egalik olmoshi: 'my best friend') qo'yiladi." },
      { word: "Qiyosiy darajada 'THEN' emas, 'THAN' yoziladi!", sound: "Bigger THAN me ('then' — keyin/o'shanda degani, taqqoslashda ishlatilmaydi!).", note: "Imloda adashtirmang: solishtirishda har doim 'a' harfli 'than' yoziladi." }
    ],
    examples: [
      { en: "My phone is cheaper than your phone.", uz: "Mening telefonim sizning telefoningizdan arzonroq." },
      { en: "A car is faster than a bicycle.", uz: "Mashina velosipeddan tezroq." },
      { en: "This book is more interesting than that one.", uz: "Bu kitob anavisidan qiziqarliroq." },
      { en: "English is easier than I thought.", uz: "Ingliz tili men o'ylaganimdan osonroq." },
      { en: "He is the fastest runner in our team.", uz: "U bizning jamoadagi eng tez yuguruvchi." },
      { en: "This is the most expensive laptop in the shop.", uz: "Bu do'kondagi eng qimmat noutbuk." },
      { en: "Today is the best day of the week.", uz: "Bugun haftaning eng yaxshi kuni." },
      { en: "Yesterday was worse than today.", uz: "Kecha bugungidan yomonroq edi." }
    ],
    mistake: { wrong: "He is more taller than me. / This is the goodest book. / My bag is biger than yours. / She is most smart student.", right: "He is taller than me. / This is the best book. / My bag is bigger than yours. / She is the smartest student.", note: "Bitta sifatga bir vaqtning o'zida ham '-er', ham 'more' qo'shmang; 'good' ning shakllari 'better / the best'; 'big' da 'g' ni ikkilantiring; orttirma darajada 'the' ni unutmang." },
    exercises: [
      { uz: "Akam mendan balandroq (uzunroq).", answers: ["My brother is taller than me.", "My older brother is taller than me."], hint: "tall (qisqa sifat) -> taller than" },
      { uz: "Bu kitob o'sha kitobdan qimmatroq.", answers: ["This book is more expensive than that book.", "This book is more expensive than that one."], hint: "expensive (uzun sifat) -> more expensive than" },
      { uz: "Bu — dunyodagi eng yaxshi kitob.", answers: ["This is the best book in the world."], hint: "good -> orttirma daraja: the best" },
      { uz: "Bugun kechagidan issiqroq.", answers: ["Today is hotter than yesterday."], hint: "hot -> CVC qoidasi: hotter than" },
      { uz: "U (qiz bola) sinfdagi eng aqlli o'quvchi.", answers: ["She is the smartest student in the class.", "She is the cleverest student in the class."], hint: "smart -> the smartest" }
    ]
  },
  {
    id: "a1-conjunctions-and-but-or-because", level: "A1", title: "Conjunctions: And, But, Or, Because", uz: "Bog'lovchilar: And (va), But (lekin), Or (yoki), Because (chunki)",
    situation: "Siz qisqa, uzuq-yuluq gaplar o'rniga tabiiy va ravon gaplar tuzyapsiz: «Men choy va non yeyman. Men kecha ishladim, lekin bugun dam olyapman. Biz bugun dars qilamiz yoki uxlaymiz. Men erta uxlayman, chunki ertaga erta turaman.»",
    rule: "Bog'lovchilar ikkita so'zni yoki ikkita oddiy gapni bitta tabiiy gapga birlashtiradi. Har birining o'z aniq vazifasi bor: 1) AND («va») — o'xshash ma'lumotlarni yoki qo'shimcha fikrni qo'shadi. 2) BUT («lekin / ammo») — qarama-qarshilik yoki kutilmagan farqni ko'rsatadi. 3) OR («yoki») — tanlov yoki variantni bildiradi. 4) BECAUSE («chunki») — harakatning SABABINI tushuntiradi.",
    formula: "Gap 1 + [and / but / or / because] + Gap 2  ||  So'z 1 + [and / or] + So'z 2 (masalan: tea and coffee, tea or coffee)",
    compare: "O'zbek tilida ko'pincha «chunki» so'zini gapning o'rtasida emas, oldingi gapda yoki erkinroq o'rinda qo'llashimiz mumkin («Ertaga erta turaman, chunki...»). Ingliz tilida esa 'because' har doim SABAB qismidan oldin keladi: «I am going to sleep early because I have to wake up early tomorrow» (Avval natija/harakat, keyin 'because' + sabab).",
    exceptions: [
      { word: "Inkor gaplarda tanlov: OR ishlatiladi (AND emas!)", sound: "I don't drink tea OR coffee. ('I don't drink tea and coffee' o'zbekchada 'choy ham, kofe ham ichmayman' bo'lsa-da, ingliz inkor gapida 'or' tabiiyroq!).", note: "Inkor gapda ikkala narsani ham qilmaslikni aytishda 'or' ishlatish eng to'g'ri va tabiiy odatdir." },
      { word: "Vergul (comma) qoidasi — sodda A1 tavsiya", sound: "Ikkita to'liq gapni 'but' yoki 'because' bilan bog'laganda ko'pincha vergul qo'yiladi: 'I like tea, but I don't like coffee.'", note: "Qisqa so'zlar birikmasida vergul shart emas: 'apples and bananas'." },
      { word: "Because vs So (sabab vs natija)", sound: "Because = sababni ko'rsatadi (I stayed home because it rained).  |  So ('shuning uchun') = natijani ko'rsatadi (It rained, so I stayed home).", note: "Ikkalasini bitta gapda birga ishlatmang: 'Because it rained, so I stayed home' XATO!" },
      { word: "Because gap boshida ham kelishi mumkin", sound: "Because I was tired, I went to bed early.", note: "Agar gapni 'Because...' bilan boshlasangiz, birinchi qism oxiriga vergul qo'yib, ikkinchi qismni yozing." }
    ],
    examples: [
      { en: "I speak Uzbek and English.", uz: "Men o'zbek va ingliz tillarida gapiraman." },
      { en: "She likes apples, but she doesn't like bananas.", uz: "U olmani yaxshi ko'radi, lekin bananni yoqtirmaydi." },
      { en: "Do you want tea or coffee?", uz: "Siz choy xohlaysizmi yoki kofemi?" },
      { en: "We can go by bus or we can walk.", uz: "Biz avtobusda borishimiz mumkin yoki piyoda yurishimiz mumkin." },
      { en: "He didn't come to work because he was sick.", uz: "U ishga kelmadi, chunki kasal edi." },
      { en: "I am studying hard because I want a good result.", uz: "Men qattiq o'rganyapman, chunki yaxshi natija xohlayman." },
      { en: "I don't play football or basketball.", uz: "Men futbol ham, basketbol ham o'ynamayman." }
    ],
    mistake: { wrong: "I am tired and I can't work today. / Because I was tired, so I slept. / I don't like tea and coffee (inkor tanlovda).", right: "I am tired, so I can't work today. / Because I was tired, I slept. / I don't like tea or coffee.", note: "Qarama-qarshilikka 'but', sababga 'because', natijaga 'so' ishlating; 'because' va 'so' ni bitta gapda qo'shmang; inkor gapda 'or' ishlating." },
    exercises: [
      { uz: "Men kitob o'qishni yaxshi ko'raman, lekin film ko'rishni yoqtirmayman.", answers: ["I like reading books, but I don't like watching films.", "I like reading books, but I don't like watching movies."], hint: "qarama-qarshilik -> but" },
      { uz: "Siz bugun qolasizmi yoki ketasizmi?", answers: ["Are you staying today or leaving?", "Do you stay today or leave?", "Are you going to stay today or leave?"], hint: "tanlov -> or" },
      { uz: "Men uyda qoldim, chunki yomg'ir yog'ayotgan edi.", answers: ["I stayed at home because it was raining.", "I stayed home because it was raining."], hint: "sabab -> because" },
      { uz: "U (qiz bola) ingliz va rus tillarini biladi.", answers: ["She knows English and Russian.", "She speaks English and Russian."], hint: "qo'shish -> and" },
      { uz: "Men kofe ham, choy ham ichmayman.", answers: ["I don't drink coffee or tea.", "I don't drink tea or coffee."], hint: "inkor gapda tanlov/qo'shish -> or" }
    ]
  },
  {
    id: "a1-adjectives-adverbs-of-manner", level: "A1", title: "Adjectives vs Adverbs of Manner (-ly)", uz: "Sifatlar va harakat ravishlari: Qanday? vs Qanday qilib?",
    situation: "Siz biror narsaning qanday ekanini va harakatning qanday bajarilayotganini tasvirlayapsiz: «Bu sekin (sifat) mashina. U sekin (ravish) haydaydi. U (qiz bola) yaxshi o'quvchi va ingliz tilida ravon/yaxshi gapiradi.»",
    rule: "Sifat (Adjective) — OTNING qandayligini bildiradi ('Qanday?': fast car, good student, careful driver) va odatda otdan oldin yoki 'to be / feel / look' dan keyin keladi. Harakat ravishi (Adverb of manner) — FE'LNING (harakatning) QANDAY BAJARILISHINI bildiradi ('Qanday qilib?': drive slowly, speak clearly, work hard) va ko'pincha fe'ldan yoki to'ldiruvchidan keyin turadi. Oddiy qoida: Sifat oxiriga '-ly' qo'shilsa, ravish hosil bo'ladi (slow -> slowly, quick -> quickly, careful -> carefully).",
    formula: "1) Sifat (Adjective): Sifat + Ot (a slow car)  yoki  to be + Sifat (The car is slow)  ||  2) Ravish (Adverb): Fe'l + Sifat-ly (drives slowly)  yoki  Fe'l + To'ldiruvchi + Sifat-ly (speaks English well)",
    compare: "O'zbek tilida ko'pincha bitta so'zni ham sifat, ham ravish o'rnida ishlataveramiz: «yaxshi bola» va «yaxshi o'qiydi», «sekin yurish» va «sekin yura oladigan». Ingliz tilida esa ko'pincha shakl o'zgaradi: 'He is a careful driver' (U ehtiyotkor haydovchi — sifat) vs 'He drives carefully' (U ehtiyotkorlik bilan haydaydi — ravish).",
    exceptions: [
      { word: "good -> WELL (noto'g'ri ravish — yodlash shart!)", sound: "good (sifat: a good singer) -> well (ravish: sings well). ('goodly' DEYILMAYDI!).", note: "'Good' dan ravish yasashda '-ly' qo'shilmaydi, balki 'well' ishlatiladi: 'She is a good writer. She writes well.'" },
      { word: "Fast, Hard, Late — shakl o'zgarmaydi!", sound: "a fast car -> runs fast ('fastly' XATO!)  |  a hard worker -> works hard ('hardly' — boshqa ma'no: 'zo'rg'a/deyarli emas'!).", note: "A1 darajada 'fast' va 'hard' so'zlariga '-ly' qo'shib yurmang: 'He runs fast' va 'She studies hard'." },
      { word: "Oxiri -y bilan tugaydigan sifatlar: y -> -ily", sound: "happy -> happily, easy -> easily, angry -> angrily, heavy -> heavily.", note: "Undosh + y bilan tugasa, 'y' harfi 'i' ga aylanadi va '-ly' qo'shiladi." },
      { word: "Oxiri -le bilan tugasa: -e tushib, faqat -y qo'shiladi", sound: "simple -> simply, gentle -> gently, terrible -> terribly.", note: "Masalan: 'He explained it simply' (U buni sodda qilib tushuntirdi)." }
    ],
    examples: [
      { en: "He is a careful driver. He drives carefully.", uz: "U ehtiyotkor haydovchi. U ehtiyotkorlik bilan haydaydi." },
      { en: "She is a good speaker. She speaks English well.", uz: "U yaxshi notiq/so'zlovchi. U ingliz tilida yaxshi gapiradi." },
      { en: "Please speak slowly. I am an A1 learner.", uz: "Iltimos, sekin gapiring. Men A1 darajada o'rganuvchiman." },
      { en: "The turtle is slow, but the rabbit runs fast.", uz: "Toshbaqa sekin, lekin quyon tez yuguradi." },
      { en: "They worked hard yesterday and finished early.", uz: "Ular kecha qattiq ishlashdi va barvaqt tugatishdi." },
      { en: "He opened the door quietly because the baby was sleeping.", uz: "U eshikni sekin/ovoz chiqarmay ochdi, chunki chaqaloq uxlayotgan edi." },
      { en: "She answered the question easily and happily.", uz: "U savolga oson va xursandchilik bilan javob berdi." }
    ],
    mistake: { wrong: "He speaks English good. / She runs fastly. / They work hardly (ko'p ishlash ma'nosida). / He is a slowly walker.", right: "He speaks English well. / She runs fast. / They work hard. / He is a slow walker.", note: "Harakatning qanday bajarilishini aytishda 'good' emas 'well' ishlating; 'fast' va 'hard' ga '-ly' qo'shmang; otdan oldin esa ravish emas, sifat ('slow walker') qo'ying." },
    exercises: [
      { uz: "U (qiz bola) ingliz tilida yaxshi gapiradi.", answers: ["She speaks English well."], hint: "gapiradi (fe'l) + yaxshi (ravish) -> well" },
      { uz: "Iltimos, aniq va sekin gapiring.", answers: ["Please speak clearly and slowly.", "Please speak slowly and clearly."], hint: "clear -> clearly, slow -> slowly" },
      { uz: "Akam juda qattiq (ko'p) ishlaydi.", answers: ["My brother works hard.", "My older brother works hard."], hint: "ishlaydi (fe'l) + qattiq -> hard ('hardly' emas)" },
      { uz: "Bu — juda oson savol.", answers: ["This is a very easy question."], hint: "question (ot) oldidan sifat -> easy" },
      { uz: "U (o'g'il bola) savolga oson javob berdi.", answers: ["He answered the question easily."], hint: "answered (fe'l) + oson -> easily" }
    ]
  },
  {
    id: "a1-simple-future-will", level: "A1", title: "Simple Future: Will / Won't (Decisions, Promises & Help)", uz: "Kelajak zamon: Will / Won't (tez qaror, va'da, yordam taklifi)",
    situation: "Siz suhbat paytida birdan qaror qilyapsiz, do'stingizga yordam bermoqchisiz yoki va'da beryapsiz: «Men senga yordam beraman. Xavotir olma, kechikmayman. Tashqarida sovuq ekan — derazani yopib qo'yaman.»",
    rule: "«Will» (qisqa shakli: 'll) — kelajakdagi harakatlarni ifodalovchi modal/yordamchi fe'l. A1 bosqichida uni eng aniq uchta holatda ishlating: 1) Gap paytida olingan TEZ QAROR (on-the-spot decision: 'I'm thirsty. — I'll get some water'). 2) VA'DA berish ('I will call you tonight'). 3) YORDAM TAKLIF QILISH ('Don't worry, I'll help you'). Eng muhim qulaylik: 'will' barcha shaxslar (I, you, he, she, it, we, they) uchun bir xil o'zgarishsiz ishlatiladi, undan keyin keladigan asosiy fe'l esa DOIM V1 (boshlang'ich shakl: '-s', '-ed', '-ing' va 'to' siz) turadi!",
    formula: "1) Darak (+): Ega + will ('ll) + Fe'l (V1) (I'll help you)  ||  2) Inkor (-): Ega + will not (won't) + Fe'l (V1) (I won't forget)  ||  3) So'roq (?): Will + Ega + Fe'l (V1)...? (Will you come?)",
    compare: "Oldingi mavzudagi 'be going to' OLDINDAN rejalashtirilgan ishlar uchun ('I am going to buy a laptop next month'), 'will' esa gapirish jarayonida birdan chiqqan qaror, va'da yoki yordam uchun ishlatiladi ('This bag is heavy. — I'll carry it for you'). Shuningdek, inkor shakli 'willn't' emas, balki 'won't' (/woʊnt/) bo'ladi!",
    exceptions: [
      { word: "Inkor shakli: WILL NOT -> WON'T (willn't emas!)", sound: "I will not be late = I won't be late. ('I willn't' yoki 'I don't will' QAT'IYAN XATO!).", note: "'Will' modal/yordamchi fe'l bo'lgani uchun inkorda 'don't/doesn't' olmaydi — to'g'ridan-to'g'ri 'won't' qo'yiladi." },
      { word: "'Will' dan keyin 'TO' va qo'shimchalar QO'YILMAYDI!", sound: "I will go ('I will to go', 'I will goes' yoki 'I will going' XATO!).", note: "'Will' + asosiy fe'l har doim yalang'och V1 shaklida keladi." },
      { word: "Yordam yoki taklif so'rashda 'Shall I / Shall we?' (sodda A1)", sound: "Shall I open the window? (Derazani ochaymi?) | Shall we start? (Boshlaymizmi?).", note: "A1 da 'Will I help you?' ham tushunarli, lekin 'I' yoki 'we' bilan muloyim taklifda 'Shall I/we...?' juda tabiiy eshitiladi." },
      { word: "Qisqa javoblarda qisqartirmang", sound: "Will you help me? — Yes, I will. / No, I won't. ('Yes, I'll' gap oxirida deyilmaydi!).", note: "Tasdiq qisqa javobda har doim to'liq 'Yes, I will' deb ayting." }
    ],
    examples: [
      { en: "Don't worry, I will help you with your homework.", uz: "Xavotir olma, uy vazifangda senga yordam beraman." },
      { en: "The phone is ringing. — I'll answer it!", uz: "Telefon jiringlayapti. — Men javob beraman! (tez qaror)" },
      { en: "I promise I won't tell anyone.", uz: "Va'da beraman, hech kimga aytmayman." },
      { en: "She will be back in ten minutes.", uz: "U o'n daqiqada qaytib keladi." },
      { en: "We won't forget your birthday.", uz: "Biz tug'ilgan kuningizni unutmaymiz." },
      { en: "Will you send me the link tonight? — Yes, I will.", uz: "Bu kecha menga havolani yuborasizmi? — Ha, yuboraman." },
      { en: "It's cold in here. Shall I close the door?", uz: "Bu yer sovuq ekan. Eshikni yopaymi?" }
    ],
    mistake: { wrong: "I will to call you. / She wills come tomorrow. / I don't will go. / He willn't be late.", right: "I will call you. / She will come tomorrow. / I won't go. / He won't be late.", note: "'will' dan keyin 'to' qo'ymang; 'will' ga '-s' qo'shmang; inkorda 'don't will' yoki 'willn't' emas, 'won't' ishlating." },
    exercises: [
      { uz: "Xavotir olma, men senga yordam beraman.", answers: ["Don't worry, I will help you.", "Don't worry, I'll help you."], hint: "yordam va'dasi/taklifi -> I will / I'll help" },
      { uz: "Men kechikmayman (va'da beraman).", answers: ["I won't be late.", "I will not be late."], hint: "will not qisqa shakli -> won't + be late" },
      { uz: "Men hozir bir stakan suv olib kelaman.", answers: ["I'll get a glass of water.", "I will get a glass of water.", "I'll bring a glass of water."], hint: "tez qaror -> I'll + V1" },
      { uz: "Siz menga ertaga qo'ng'iroq qilasizmi? — Ha.", answers: ["Will you call me tomorrow? — Yes, I will.", "Will you call me tomorrow? Yes, I will."], hint: "so'roq: Will + you + call...? qisqa javob: Yes, I will." },
      { uz: "U (o'g'il bola) biz bilan bormaydi.", answers: ["He won't go with us.", "He will not go with us.", "He won't come with us."], hint: "inkor kelajak -> won't + V1" }
    ]
  },
  /* ===================== A2 ===================== */
  {
    id: "a2-past-continuous", level: "A2", title: "Past Continuous: I Was Doing", uz: "O'tgan davomli zamon: O'tmishda jarayonda bo'lgan harakat (was/were + V-ing)",
    situation: "Siz kecha yoki o'tgan haftada aniq bir paytda nima bilan mashg'ul bo'lganingizni aytyapsiz: «Kecha soat 8 da men kitob o'qiyotgan edim. Kechqurun yomg'ir yog'ayotgan edi.»",
    rule: "Past Continuous — o'tmishdagi MA'LUM BIR PAYTDA yoki davrda BOSHLANIB, hali TUGAMAGAN, davom etib turgan harakatni ko'rsatadi. Uni yasash uchun o'tgan zamondagi «to be» (was / were) + asosiy fe'lning «-ing» shakli (V-ing) ishlatiladi. E'tibor bering: bu zamon o'tmishdagi tugallangan natijani emas, aynan «o'sha paytda jarayon ketayotganini» tasvirlaydi.",
    formula: "1) Darak (+): I/He/She/It + was + Fe'l-ing  |  You/We/They + were + Fe'l-ing  ||  2) Inkor (-): wasn't / weren't + Fe'l-ing  ||  3) So'roq (?): Was/Were + Ega + Fe'l-ing...?",
    compare: "Past Simple («I studied at 8 o'clock») — kecha soat 8 da darsni boshlagan yoki o'sha paytda bajargan ishni umumiy aytadi. Past Continuous («I was studying at 8 o'clock») esa soat 8 da jarayon allaqachon ketayotganini («o'qiyotgan edim») ko'rsatadi. O'zbek tilida buni ko'pincha «...yotgan edim / ...ayotgan edim» deb ifodalaymiz.",
    exceptions: [
      { word: "Holat fe'llari (Stative verbs) odatda -ing olmaydi!", sound: "know, like, love, want, need, understand, believe, have (egalikda). Masalan: 'I knew the answer' ('I was knowing' XATO!).", note: "A2 bosqichida hissiyot, fikr va egalikni bildiruvchi fe'llarni 'was/were + -ing' bilan ishlatmang." },
      { word: "-ing qo'shishda imlo qoidalarini unutmang!", sound: "write -> writing (-e tushadi)  |  sit -> sitting (CVC: harf ikkilanadi)  |  lie -> lying (-ie -> -ying).", note: "Imlo xatolari mashqlarda tez-tez uchraydi — oxirgi harflarga e'tibor bering." },
      { word: "You bilan DOIM WERE ishlatiladi", sound: "What were you doing at 9 pm? ('What was you doing?' XATO!).", note: "'You' birlik ma'noda kelsa ham, 'were' ishlatiladi." },
      { word: "Vaqt ishoralari (Time expressions)", sound: "at 7 o'clock yesterday, this time last week, all morning yesterday, at that moment.", note: "O'tmishdagi aniq nuqta yoki davomli vaqt kesimi Past Continuous ga ishora qiladi." }
    ],
    examples: [
      { en: "At 8 o'clock yesterday evening, I was reading a book.", uz: "Kecha kechqurun soat 8 da men kitob o'qiyotgan edim." },
      { en: "They were playing football at 5 pm yesterday.", uz: "Ular kecha tushdan keyin soat 5 da futbol o'ynayotgan edi." },
      { en: "She was cooking dinner when I got home.", uz: "Men uyga kelganimda u kechki ovqat tayyorlayotgan edi." },
      { en: "It was raining heavily this morning.", uz: "Bugun ertalab qattiq yomg'ir yog'ayotgan edi." },
      { en: "I wasn't sleeping at midnight; I was studying.", uz: "Men yarim tunda uxlamayotgan edim; o'qiyotgan edim." },
      { en: "We weren't watching TV at 10 o'clock.", uz: "Biz soat 10 da televizor ko'rmayotgan edik." },
      { en: "What were you doing yesterday afternoon?", uz: "Kecha tushdan keyin nima qilayotgan edingiz?" },
      { en: "Were they working on the project all evening? — Yes, they were.", uz: "Ular butun kecha loyiha ustida ishlayotgan edimi? — Ha, shunday edi." }
    ],
    mistake: { wrong: "I was read yesterday at 8. / She were sleeping. / What you were doing? / I was knowing him.", right: "I was reading yesterday at 8. / She was sleeping. / What were you doing? / I knew him.", note: "'-ing' ni tushirib qoldirmang; 'she' bilan 'was' ishlating; so'roq gapda 'was/were' ni egadan oldinga chiqaring; 'know' ni '-ing' bilan ishlatmang." },
    exercises: [
      { uz: "Men kecha soat 9 da ingliz tilini o'rganayotgan edim.", answers: ["I was studying English at 9 o'clock yesterday.", "I was studying English at 9 yesterday.", "I was learning English at 9 o'clock yesterday."], hint: "I + was + studying + ... + at 9 o'clock yesterday" },
      { uz: "Ular kecha kechqurun uxlamayotgan edi.", answers: ["They weren't sleeping last night.", "They were not sleeping last night.", "They weren't sleeping yesterday evening."], hint: "They + weren't + sleeping + vaqt" },
      { uz: "Kecha soat 6 da siz nima qilayotgan edingiz?", answers: ["What were you doing at 6 o'clock yesterday?", "What were you doing at 6 yesterday?"], hint: "What + were + you + doing + at 6 o'clock yesterday?" },
      { uz: "U (qiz bola) ertalab kofe ichayotgan edi.", answers: ["She was drinking coffee in the morning.", "She was drinking coffee this morning."], hint: "She + was + drinking coffee..." },
      { uz: "Biz soat 4 da ishlamayotgan edik.", answers: ["We weren't working at 4 o'clock.", "We were not working at 4 o'clock.", "We weren't working at 4."], hint: "We + weren't + working + at 4 o'clock" }
    ]
  },
  {
    id: "a2-past-continuous-vs-past-simple", level: "A2", title: "Past Continuous vs Past Simple (When & While)", uz: "O'tgan davomli vs O'tgan oddiy zamon: Jarayon fonida sodir bo'lgan voqea",
    situation: "Siz o'tmishda biror ish bilan shug'ullanib turgan paytingizda boshqa bir voqea bo'lib o'tganini aytib beryapsiz: «Men kitob o'qiyotgan edim, shu payt telefon jiringladi. Biz uxlab yotganimizda, yomg'ir boshlandi.»",
    rule: "Hikoya yoki voqea aytganda ikki xil harakatni farqlash juda muhim: 1) Uzunroq, fon jarayoni bo'lib turgan harakat — PAST CONTINUOUS (was/were + V-ing). 2) Shu jarayon ustiga tushgan yoki uni bo'lgan qisqa, aniq voqea — PAST SIMPLE (V2 / -ed). Odatda 'when' (qachonki / ...ganda) ko'proq Past Simple oldidan, 'while' (davomida / ...yotgan paytda) esa Past Continuous oldidan keladi, lekin qat'iy qonun emas — mantiqqa qarab ikkalasi ham ishlatilishi mumkin.",
    formula: "1) Jarayon + qisqa voqea: Ega + was/were + V-ing + when + Ega + V2/-ed  ||  2) Fon + keskin ish: While + Ega + was/were + V-ing, Ega + V2/-ed  ||  3) Ketma-ket voqealar (jarayon emas!): Ega + V2, and + Ega + V2",
    compare: "Agar voqealar BIRIN-KETIN sodir bo'lgan bo'lsa ('Men uyga keldim, kiyimimni almashtirdim va dars boshladim'), ikkalasi ham Past Simple bo'ladi ('I came home, changed my clothes, and started studying'). Lekin bitta ish davom etib turgan paytda ikkinchisi sodir bo'lsa ('I was studying when the phone rang'), davom etayotgani Past Continuous, kirib kelgan voqea esa Past Simple bo'ladi.",
    exceptions: [
      { word: "Ketma-ket voqealarda Past Continuous ISHLATILMAYDI!", sound: "When he arrived, we started dinner. ('We were starting dinner' — agar aynan o'sha lahzada boshlagan bo'lsak, Past Simple to'g'ri).", note: "Ikkita ish bir vaqtda davom etayotgan bo'lsa ikkalasi ham Past Continuous bo'lishi mumkin: 'While I was reading, my brother was playing'." },
      { word: "When va While ishlatilishidagi amaliy farq", sound: "While + was/were + V-ing (ko'proq davomiylikda)  |  When + V2/-ed (ko'proq qisqa voqeada), lekin 'When I was walking, I saw...' ham tabiiy.", note: "Boshlang'ich bosqichda 'while' ni '+ was/were -ing' bilan bog'lashni odat qilsangiz, ko'p xatodan qutulasiz." },
      { word: "Holat fe'llari (know, want, like, see, hear) davomli zamonda kelmaydi", sound: "I was walking in the park when I saw my friend. ('when I was seeing' XATO!).", note: "Ko'rish/eshitish/bilish kabi holatlarda 'saw', 'heard', 'knew' kabi Past Simple shakllarini ishlating." },
      { word: "Vergul qo'yish qoidasi", sound: "Gap 'When...' yoki 'While...' bilan boshlansa, o'rtada vergul qo'yiladi; gap o'rtasida kelsa, vergul shart emas.", note: "Masalan: 'While I was sleeping, he called.' vs 'He called while I was sleeping.'" }
    ],
    examples: [
      { en: "I was reading a book when my friend called me.", uz: "Do'stim menga qo'ng'iroq qilganida men kitob o'qiyotgan edim." },
      { en: "While we were walking home, it started to rain.", uz: "Biz uyga piyoda qaytayotganimizda, yomg'ir yog'a boshladi." },
      { en: "She was cooking dinner when the lights went out.", uz: "Chiroq o'chganda u kechki ovqat tayyorlayotgan edi." },
      { en: "They were studying for the exam when I visited them.", uz: "Men ularnikiga borganimda ular imtihonga tayyorlanayotgan edi." },
      { en: "I saw an old friend while I was waiting for the bus.", uz: "Avtobus kutib turgan paytimda eski do'stimni ko'rib qoldim." },
      { en: "He didn't hear the door because he was listening to music.", uz: "U musiqani eshitayotgani uchun eshik ovozini eshitmadi." },
      { en: "What were you doing when I sent you the message?", uz: "Men sizga xabar yuborganimda nima qilayotgan edingiz?" }
    ],
    mistake: { wrong: "I read a book when the phone rang (jarayonni aytmoqchi bo'lganda). / While I was walk, I fell. / When he came, I was knowing the answer.", right: "I was reading a book when the phone rang. / While I was walking, I fell. / When he came, I knew the answer.", note: "Fon harakatga 'was/were + -ing' bering; 'was walk' emas, 'was walking' yozing; 'know' ni Past Simple ('knew') shaklida ishlating." },
    exercises: [
      { uz: "Men uxlayotganimda telefon jiringladi.", answers: ["The phone rang while I was sleeping.", "When the phone rang, I was sleeping.", "While I was sleeping, the phone rang."], hint: "uxlayotganimda = while I was sleeping; jiringladi = rang" },
      { uz: "Ular dars qilayotgan paytda men kirdim.", answers: ["I came in while they were studying.", "While they were studying, I came in.", "I entered while they were studying."], hint: "dars qilayotgan paytda = while they were studying; kirdim = came in" },
      { uz: "Siz uni ko'rganingizda u nima qilayotgan edi?", answers: ["What was he doing when you saw him?", "What was she doing when you saw her?"], hint: "What + was + he/she + doing + when you saw him/her?" },
      { uz: "Biz uyga qaytayotganimizda do'konni ko'rdik.", answers: ["We saw the shop while we were going home.", "While we were going home, we saw the shop.", "We saw the shop while we were walking home."], hint: "qaytayotganimizda = while we were going/walking home; ko'rdik = saw" },
      { uz: "Men kecha dars tayyorlayotganimda internet uzilib qoldi.", answers: ["The internet went out while I was studying yesterday.", "While I was studying yesterday, the internet went out.", "The internet stopped working while I was studying yesterday."], hint: "dars tayyorlayotganimda = while I was studying" }
    ]
  },
  {
    id: "a2-used-to", level: "A2", title: "Used to: Past Habits & States", uz: "O'tmishdagi odatlar va holatlar: Used to (...ar edim / ilgari ... edi)",
    situation: "Siz ilgari muntazam qilgan ishlaringizni yoki o'tmishdagi holatingizni hozirgi hayotingiz bilan solishtirib aytyapsiz: «Men ilgari har kuni futbol o'ynar edim (hozir o'ynamayman). Ular oldin qishloqda yashashar edi (hozir shaharda yashashadi).»",
    rule: "«Used to + Fe'l (V1)» — O'TMISHDA muntazam sodir bo'lgan odatlar yoki uzoq davom etgan holatlarni ifodalaydi, lekin HOZIR bu ish to'xtagan yoki o'zgargan bo'ladi. Barcha shaxslar (I, he, she, we, they) uchun bir xil «used to» ishlatiladi. Eng muhim imlo qoidasi: DARAK gapda «used to» (oxirida -d bor), lekin INKOR («didn't use to») va SO'ROQ («Did ... use to?») gaplarda «did / didn't» kelgani uchun «used» dagi «-d» tushib qoladi va «use to» yoziladi!",
    formula: "1) Darak (+): Ega + used to + Fe'l (V1) (I used to play)  ||  2) Inkor (-): Ega + didn't use to + Fe'l (V1) (I didn't use to like coffee)  ||  3) So'roq (?): Did + Ega + use to + Fe'l (V1)...? (Did you use to live here?)",
    compare: "O'zbek tilida «Men ilgari erta turar edim» yoki «Oldin bu yerda maktab bor edi» deymiz. Ingliz tilida bitta martalik o'tmish harakati uchun Past Simple («I went to Tashkent yesterday» — 'I used to go yesterday' XATO!), faqat o'tmishda TAKRORLANGAN odat yoki DAVOMLI holat uchun esa «used to» ishlatiladi («I used to live in Tashkent»).",
    exceptions: [
      { word: "Inkor va so'roqda 'used' emas, 'use to' yoziladi!", sound: "didn't use to / Did you use to...? ('didn't used to' va 'Did you used to' IMLODA XATO! Talaffuzda ikkalasi ham /juːst tə/ deb bir xil eshitiladi).", note: "Past Simple qoidasi bilan bir xil: 'did/didn't' o'tgan zamonni olgani uchun asosiy fe'ldan '-d' tushib qoladi." },
      { word: "Faqat O'TMISH uchun! Hozirgi odat uchun ishlatilmaydi!", sound: "Hozirgi odat: I usually drink tea ('I use to drink tea' XATO!). O'tmishdagi odat: I used to drink tea.", note: "'Used to' ning hozirgi zamon shakli yo'q — hozirgi odatlar uchun 'usually + Present Simple' ishlating." },
      { word: "Bir martalik harakatda 'used to' ISHLATILMAYDI!", sound: "I visited Samarkand last summer. ('I used to visit Samarkand last summer' — agar faqat bir marta borgan bo'lsangiz, XATO!).", note: "Faqat ko'p marta takrorlangan odat yoki uzoq holat ('used to live', 'used to be', 'used to play') uchun qo'llang." },
      { word: "'Used to + V1' vs 'Be used to + V-ing' (chalkashtirmang!)", sound: "I used to wake up early (ilgari erta turar edim)  |  I am used to waking up early (erta turishga o'rganib qolganman — B1 mavzu).", note: "A2 bosqichida faqat 'used to + V1' (o'tmishdagi odat) qolipini mustahkamlang." }
    ],
    examples: [
      { en: "I used to play football every day when I was a child.", uz: "Bolaligimda har kuni futbol o'ynar edim." },
      { en: "She used to have long hair, but now it is short.", uz: "Uning ilgari uzun sochi bor edi, lekin hozir kalta." },
      { en: "We used to live in a small village before moving to the city.", uz: "Shaharga ko'chishdan oldin biz kichik qishloqda yashar edik." },
      { en: "There used to be a big cinema near our school.", uz: "Ilgari maktabimiz yaqinida katta kinoteatr bor edi." },
      { en: "I didn't use to drink coffee, but now I drink it every morning.", uz: "Men ilgari kofe ichmas edim, lekin hozir har kuni ertalab ichaman." },
      { en: "He didn't use to study hard, but now he is the best student.", uz: "U oldin qattiq o'qimas edi, lekin hozir eng yaxshi talaba." },
      { en: "Did you use to watch cartoons when you were little? — Yes, I did.", uz: "Kichkinaligingizda multfilmlar ko'rar edingizmi? — Ha, ko'rar edim." },
      { en: "Where did they use to work before this company?", uz: "Ular bu kompaniyadan oldin qayerda ishlashar edi?" }
    ],
    mistake: { wrong: "I use to live there (o'tmishda). / She didn't used to like tea. / Did you used to play tennis? / I used to go to Tashkent yesterday.", right: "I used to live there. / She didn't use to like tea. / Did you use to play tennis? / I went to Tashkent yesterday.", note: "Darakda 'used to', inkor/so'roqda esa '-d' siz 'use to' yozing; kechagi bir martalik ish uchun 'used to' emas, Past Simple ('went') ishlating." },
    exercises: [
      { uz: "Men ilgari har kuni ikki soat yugurar edim.", answers: ["I used to run for two hours every day.", "I used to run two hours every day."], hint: "I + used to + run + ..." },
      { uz: "U (qiz bola) oldin ingliz tilini yoqtirmas edi.", answers: ["She didn't use to like English.", "She did not use to like English."], hint: "inkor: didn't use to + like ('-d' tushadi)" },
      { uz: "Siz bolaligingizda shu yerda yashar edingizmi?", answers: ["Did you use to live here when you were a child?", "Did you use to live here in your childhood?"], hint: "so'roq: Did + you + use to + live here...?" },
      { uz: "Ilgari bu ko'chada katta bog' bor edi.", answers: ["There used to be a big park on this street.", "There used to be a big park in this street.", "There used to be a big garden on this street."], hint: "ilgari bor edi -> There used to be..." },
      { uz: "Ular oldin kech uxlashar edi, lekin hozir erta uxlashadi.", answers: ["They used to go to bed late, but now they go to bed early.", "They used to sleep late, but now they sleep early."], hint: "They + used to + go to bed late..." }
    ]
  },
  {
    id: "a2-present-perfect-1-experience-result", level: "A2", title: "Present Perfect 1: Experience & Result (Have/Has + V3)", uz: "Hozirgi tugallangan zamon (1-qism): Natija va hayotiy tajriba (have/has + V3)",
    situation: "Siz biror ishni tugatib, uning HOZIRGI NATIJASINI ko'rsatyapsiz yoki hayotingizda biror narsani qilib ko'rgan-ko'rmaganingizni aytyapsiz: «Men kalitimni yo'qotib qo'ydim (hozir uyga kira olmayapman). Siz hech Samarqandga borganmisiz? — Ha, ikki marta borganman.»",
    rule: "Present Perfect — o'tmishda sodir bo'lgan, lekin HOZIRGI ZAMON BILAN BOG'LIQ (natijasi hozir ko'rinib turgan yoki hayotiy tajribamizning bir qismi bo'lgan) harakatlarni bildiradi. Bunda ishning QACHON sodir bo'lgani muhim emas (vaqt aytilmaydi!), balki NATIJA va TAJRIBA muhim. Uni yasash uchun «have» (I, you, we, they) yoki «has» (he, she, it) + fe'lning 3-shakli (V3 / Past Participle) ishlatiladi. Muntazam fe'llarda V3 oxiriga «-ed» qo'shiladi (clean -> cleaned), noto'g'ri fe'llarda esa 3-ustundagi shakl olinadi (go -> went -> gone, see -> saw -> seen).",
    formula: "1) Darak (+): I/You/We/They + have ('ve) + V3  |  He/She/It + has ('s) + V3  ||  2) Inkor (-): haven't / hasn't + V3  ||  3) So'roq (?): Have/Has + Ega + (ever) + V3...?",
    compare: "O'zbek tilida «Men xonani tozaladim» (Past Simple) va «Men xonani tozalab bo'ldim / tozalaganman» (Present Perfect) ko'pincha o'xshash tarjima qilinadi. Ingliz tilida esa farq aniq: agar QACHON bo'lganini aytsangiz ('yesterday', 'at 5 pm'), Past Simple ishlating ('I cleaned my room yesterday'). Agar vaqtni aytmasdan HOZIRGI NATIJANI ko'rsatsangiz ('Look, it's clean now!'), Present Perfect ishlating ('I have cleaned my room').",
    exceptions: [
      { word: "'Have been to' vs 'Have gone to' (juda muhim farq!)", sound: "She has gone to Tashkent = U Toshkentga ketgan (hozir o'sha yerda, hali qaytmagan).  |  She has been to Tashkent = U Toshkentda bo'lgan (borib, qaytib kelgan — tajriba).", note: "Tajriba haqida gapirganda har doim 'been to' ishlating: 'I have been to Samarkand twice' ('I have gone to Samarkand twice' XATO!)." },
      { word: "Ever va Never ning gapdagi o'rni", sound: "So'roqda 'ever' (hech / biror marta): Have you ever eaten sushi?  |  Darak shakldagi inkorda 'never' (hech qachon): I have never seen snow.", note: "'Never' o'zi inkor ma'no bergani uchun 'haven't never' deb ikkita inkorni birga ishlatmang!" },
      { word: "V2 (Past Simple) bilan V3 (Past Participle) ni adashtirmang!", sound: "see -> saw (V2) -> seen (V3)  |  write -> wrote (V2) -> written (V3)  |  do -> did (V2) -> done (V3)  |  eat -> ate (V2) -> eaten (V3).", note: "'Have/has' dan keyin DOIM V3 keladi: 'I have seen' ('I have saw' QAT'IYAN XATO!)." },
      { word: "Aniq o'tmish vaqt (yesterday, last week, in 2023) bilan ISHLATILMAYDI!", sound: "I have lost my key (vaqt yo'q — to'g'ri).  |  I lost my key yesterday ('I have lost my key yesterday' XATO!).", note: "Agar gapda tugagan o'tmish vaqt ko'rsatkichi bo'lsa, Present Perfect o'rniga Past Simple ga o'ting." }
    ],
    examples: [
      { en: "I have lost my phone, so I can't call him right now.", uz: "Men telefonimni yo'qotib qo'ydim, shuning uchun hozir unga qo'ng'iroq qila olmayman." },
      { en: "Look! She has cleaned the whole room. It looks great.", uz: "Qara! U butun xonani tozalab qo'yibdi. Juda zo'r ko'rinyapti." },
      { en: "They have bought a new house in Tashkent.", uz: "Ular Toshkentda yangi uy sotib olishdi (hozir uylari bor)." },
      { en: "He hasn't (has not) finished his homework yet.", uz: "U hali uy vazifasini tugatmagan." },
      { en: "Have you ever been to Bukhara? — Yes, I have been there twice.", uz: "Siz hech Buxoroda bo'lganmisiz? — Ha, u yerda ikki marta bo'lganman." },
      { en: "I have never flown on an airplane before.", uz: "Men ilgari hech qachon samolyotda uchmaganman." },
      { en: "Has she ever read this book? — No, she hasn't.", uz: "U hech bu kitobni o'qiganmi? — Yo'q, o'qimagan." }
    ],
    mistake: { wrong: "I have saw that movie. / She have finished her work. / Have you ever went to London? / I haven't never tried it.", right: "I have seen that movie. / She has finished her work. / Have you ever been to London? / I have never tried it.", note: "'have/has' dan keyin V3 ('seen') ishlating; 'she' bilan 'has' qo'ying; tajribada 'went' emas 'been to' deng; 'never' bor gapda 'haven't' emas 'have' yozing." },
    exercises: [
      { uz: "Men kalitimni yo'qotib qo'ydim (hozir topa olmayapman).", answers: ["I have lost my key.", "I've lost my key.", "I have lost my keys.", "I've lost my keys."], hint: "I + have + V3 (lose -> lost)" },
      { uz: "Siz hech chet elga sayohat qilganmisiz?", answers: ["Have you ever traveled abroad?", "Have you ever travelled abroad?", "Have you ever been abroad?"], hint: "Have + you + ever + traveled/been abroad?" },
      { uz: "U (qiz bola) bu filmni hech qachon ko'rmagan.", answers: ["She has never seen this film.", "She's never seen this film.", "She has never seen this movie.", "She has never watched this movie."], hint: "She + has + never + seen (V3)" },
      { uz: "Biz yangi dasturni tugatdik (natija tayyor).", answers: ["We have finished the new program.", "We've finished the new program.", "We have finished the new app."], hint: "We + have + finished" },
      { uz: "Akam do'konga ketgan (hali qaytib kelmadi).", answers: ["My brother has gone to the shop.", "My brother has gone to the store.", "My older brother has gone to the shop."], hint: "ketib hali qaytmagan -> has gone to..." }
    ]
  },
  {
    id: "a2-present-perfect-2-just-already-yet", level: "A2", title: "Present Perfect 2: Just, Already & Yet", uz: "Hozirgi tugallangan zamon (2-qism): Just (hozirgina), Already (allaqachon) va Yet (hali / allaqachonmi)",
    situation: "Siz biror ishning hozirgina bitganini, kutilganidan ertaroq bajarilganini yoki hali tugamaganini aytyapsiz: «Men hozirgina tushlik qildim. U allaqachon uy vazifasini tugatib bo'lgan. Siz xabarni hali yubormadingizmi?»",
    rule: "Present Perfect zamoni bilan eng ko'p ishlatiladigan uchta vaqt ravishi bor va har birining MA'NOSI hamda GAPDAGI O'RNI qat'iy belgilangan: 1) JUST («hozirgina / boyagina» — bir necha daqiqa/soniya oldin) — darak gapda 'have/has' va V3 ning O'RTASIDA keladi. 2) ALREADY («allaqachon» — kutilganidan oldinroq) — darak gapda 'have/has' va V3 ning O'RTASIDA (ba'zan gap oxirida) keladi. 3) YET («hali» inkorda / «allaqachonmi?» so'roqda) — faqat INKOR va SO'ROQ gaplarda, har doim GAPNING ENG OXIRIDA keladi.",
    formula: "1) JUST (+): Ega + have/has + JUST + V3 (I've just arrived)  ||  2) ALREADY (+): Ega + have/has + ALREADY + V3 (She has already left)  ||  3) YET (- / ?): Ega + haven't/hasn't + V3 + ... + YET  |  Have/Has + Ega + V3 + ... + YET?",
    compare: "O'zbek tilida «hali» so'zini gap boshida yoki o'rtasida ishlataveramiz («Men hali ovqatlanmadim» yoki «Hali u kelmadimi?»). Ingliz tilida esa 'yet' so'zini hech qachon gap boshiga yoki fe'ldan oldinga qo'ymang — uni har doim gapning eng oxiriga olib o'ting: «I haven't eaten yet», «Has he arrived yet?»",
    exceptions: [
      { word: "'Yet' faqat INKOR va SO'ROQ gapda, faqat GAP OXIRIDA!", sound: "I haven't finished yet. / Have you finished yet? ('I have finished yet' yoki 'I haven't yet finished' — A2 da 'yet' ni doim oxiriga qo'ying!).", note: "Darak gapda 'yet' ishlatilmaydi — darak gap uchun 'already' ishlating." },
      { word: "'Already' va 'Just' — darak gap o'rtasida (have/has + ... + V3)", sound: "They have already bought the tickets. / He has just called me. ('Already they have bought' yoki 'He just has called' noto'g'ri tartib!).", note: "Yordamchi fe'l ('have/has') bilan asosiy fe'l ('V3') ning o'rtasiga joylashtiring." },
      { word: "Amerika inglizchasida (AmE) Past Simple ham uchraydi, lekin imtihonda Present Perfect!", sound: "UK/Imtihon standarti: I've just eaten. / Did you eat yet? (US og'zaki nutq) -> Imtihon va grammatikada: Have you eaten yet?", note: "IELTS, SAT va barcha xalqaro imtihonlarda 'just / already / yet' ni Present Perfect ('have/has + V3') bilan ishlatish talab qilinadi." },
      { word: "So'roqda 'Already' vs 'Yet' farqi", sound: "Have you finished yet? (Oddiy savol: tugatdingizmi?)  |  Have you already finished?! (Hayrat: buncha tez tugatib qo'ydingizmi?!).", note: "Odatiy savollarda har doim 'yet' ishlating; 'already' so'roqda faqat hayratlanishni bildiradi." }
    ],
    examples: [
      { en: "I'm not hungry. I have just had lunch.", uz: "Qornim och emas. Men hozirgina tushlik qildim." },
      { en: "Look! The train has just arrived at the station.", uz: "Qara! Poyezd hozirgina bekatga yetib keldi." },
      { en: "Don't forget to send the email. — I have already sent it.", uz: "Elektron xatni yuborishni unutma. — Men uni allaqachon yuborib bo'lganman." },
      { en: "She is only 19, but she has already visited ten countries.", uz: "U endigina 19 yoshda, lekin allaqachon o'nta davlatga borib kelgan." },
      { en: "I haven't finished reading this book yet.", uz: "Men bu kitobni o'qib tugatganim yo'q hali." },
      { en: "He hasn't woken up yet. It's still early.", uz: "U hali uyg'onmagan. Hali erta." },
      { en: "Have you done your homework yet? — No, not yet.", uz: "Uy vazifangizni qilib bo'ldingizmi? — Yo'q, hali emas." },
      { en: "Has the meeting started yet? — Yes, it has just started.", uz: "Majlis boshlandimi? — Ha, hozirgina boshlandi." }
    ],
    mistake: { wrong: "I already have finished my work. / She hasn't arrived already. / Have you yet called him? / I have eaten yet.", right: "I have already finished my work. / She hasn't arrived yet. / Have you called him yet? / I have already eaten.", note: "'already' ni 'have' va V3 o'rtasiga qo'ying; inkor va so'roqda 'already' emas 'yet' ishlating va 'yet' ni gapning eng oxiriga qo'ying." },
    exercises: [
      { uz: "Men hozirgina yangi xabarni o'qidim.", answers: ["I have just read the new message.", "I've just read the new message.", "I have just read the news."], hint: "I + have + just + read (V3)" },
      { uz: "Ular allaqachon chiptalarni sotib olishgan.", answers: ["They have already bought the tickets.", "They've already bought the tickets."], hint: "They + have + already + bought (V3)" },
      { uz: "U (o'g'il bola) hali uyga kelmagan.", answers: ["He hasn't come home yet.", "He has not come home yet.", "He hasn't arrived home yet."], hint: "inkor + gap oxirida 'yet'" },
      { uz: "Siz tushlik qilib bo'ldingizmi (hali)?", answers: ["Have you had lunch yet?", "Have you eaten lunch yet?"], hint: "so'roq + gap oxirida 'yet'" },
      { uz: "Biz hali loyihani boshlamadik.", answers: ["We haven't started the project yet.", "We have not started the project yet."], hint: "We + haven't + started + the project + yet" }
    ]
  },
  {
    id: "a2-present-perfect-3-how-long-for-since-ago", level: "A2", title: "Present Perfect 3: How Long...? For, Since & Ago", uz: "Hozirgi tugallangan zamon (3-qism): How long...? (Qanchadan beri?), For, Since va Ago farqi",
    situation: "Siz o'tmishda boshlanib, HOZIR HAM DAVOM ETAYOTGAN holatning qancha vaqtdan beri borligini so'rayapsiz va aytyapsiz: «Siz ingliz tilini qanchadan beri o'rganyapsiz? — Men uni 2 yildan beri (2024-yildan beri) o'rganyapman.»",
    rule: "O'tmishda boshlangan, lekin HALI TUGAMAGAN, hozir ham davom etayotgan holatlar uchun Present Perfect ('have/has + V3') va 'How long...?' (Qanchadan beri?) savoli ishlatiladi. Bunda vaqtni ko'rsatish uchun ikkita so'zdan foydalanamiz: 1) FOR + VAQT DAVOMIYLIGI (qancha vaqt? — for 2 hours, for three weeks, for five years, for a long time). 2) SINCE + BOSHLANISH NUQTASI (qachondan beri? — since Monday, since 9 o'clock, since 2024, since I was a child). 3) AGO («...oldin») esa TUGAGAN o'tmishni ko'rsatadi va har doim PAST SIMPLE (V2/-ed) bilan ishlatiladi — Present Perfect bilan EMAS!",
    formula: "1) Savol (?): How long + have/has + Ega + V3...? (How long have you lived here?)  ||  2) Davomiylik: Ega + have/has + V3 + FOR + vaqt oralig'i (for 3 years)  ||  3) Boshlanish nuqtasi: Ega + have/has + V3 + SINCE + aniq vaqt/sana (since 2023)  ||  4) Tugagan o'tmish: Ega + V2/-ed + vaqt + AGO (3 years ago)",
    compare: "O'zbek tilida «Men bu yerda 3 yildan beri yashayman» deb HOZIRGI zamon fe'lini ('yashayman') ishlatamiz. Ingliz tilida bu eng katta tuzoqdir! «I live here for 3 years» yoki «I am living here since 2023» DEYILMAYDI! O'tmishdan hozirgacha davom etayotgan vaqtni ko'rsatsangiz, albatta Present Perfect («I have lived here for 3 years» / «I have known him since 2022») ishlatish shart.",
    exceptions: [
      { word: "AGO hech qachon Present Perfect bilan ishlatilmaydi!", sound: "I arrived here two hours ago (Past Simple — to'g'ri).  |  I have been here for two hours (Present Perfect — to'g'ri).  |  'I have arrived two hours ago' QAT'IYAN XATO!", note: "'Ago' = tugagan o'tmish nuqtasi (Past Simple). 'For' = o'tmishdan hozirgacha cho'zilgan davr (Present Perfect)." },
      { word: "Present Simple ('I know / I live') ni 'for / since' bilan ISHLATMANG!", sound: "How long have you known her? — I have known her since 2020. ('How long do you know her?' va 'I know her since 2020' XATO!).", note: "O'zbekcha «bilaman / yashayman» so'ziga aldanib qolmang — 'for' yoki 'since' keldimi, fe'lni 'have/has + V3' ga o'tkazing." },
      { word: "'Since' dan keyin butun bir o'tmish gap (Past Simple) kelishi mumkin!", sound: "I have lived in Fergana since I was born. / We haven't met since we finished school.", note: "'Since' dan keyingi qo'shimcha gapda boshlanish nuqtasi bo'lgani uchun Past Simple ('was born', 'finished') ishlatiladi, asosiy gap esa Present Perfect qoladi!" },
      { word: "For vs Since ni tez ajratish siri (Soat/Kalendar testi)", sound: "Agar so'zning oldiga son qo'yib sanash mumkin bo'lsa (2 days, 5 months, 10 years) -> FOR. Agar kalendardagi aniq sana/kun/soat/voqea bo'lsa (Monday, April, 8:00, 2021) -> SINCE.", note: "Eslab qolish oson: FOR = miqdor (qancha?), SINCE = nuqta (qachondan?)." }
    ],
    examples: [
      { en: "How long have you lived in this village? — I have lived here for ten years.", uz: "Siz bu qishloqda qanchadan beri yashaysiz? — Men bu yerda o'n yildan beri yashayman." },
      { en: "How long has she known Rustam? — She has known him since 2022.", uz: "U Rustamni qanchadan beri taniydi? — U uni 2022-yildan beri taniydi." },
      { en: "We have been friends since we were at school.", uz: "Biz maktabda o'qigan paytimizdan beri do'stmiz." },
      { en: "He has worked at that company for six months.", uz: "U o'sha kompaniyada olti oydan beri ishlaydi." },
      { en: "I haven't eaten anything since breakfast.", uz: "Nonushtadan beri hech narsa yemadim." },
      { en: "They haven't seen each other for a long time.", uz: "Ular uzoq vaqtdan beri bir-birini ko'rishmagan." },
      { en: "I started learning English two years ago, and I have studied it every day since then.", uz: "Men ikki yil oldin ingliz tilini o'rganishni boshlaganman va o'shandan beri uni har kuni o'rganyapman." }
    ],
    mistake: { wrong: "I am in Tashkent since Monday. / How long do you live here? / I have bought this laptop three months ago. / She has studied English since two years.", right: "I have been in Tashkent since Monday. / How long have you lived here? / I bought this laptop three months ago. / She has studied English for two years.", note: "'since' bilan 'am' emas 'have been' ishlating; 'How long' bilan 'do you live' emas 'have you lived' deng; 'ago' bilan 'bought' (Past Simple) ishlating; 'two years' miqdor bo'lgani uchun 'since' emas 'for' qo'ying." },
    exercises: [
      { uz: "Siz ingliz tilini qanchadan beri o'rganyapsiz?", answers: ["How long have you studied English?", "How long have you learned English?", "How long have you been studying English?"], hint: "How long + have + you + studied English?" },
      { uz: "Men bu yerda 2023-yildan beri yashayman.", answers: ["I have lived here since 2023.", "I've lived here since 2023."], hint: "I + have + lived here + since 2023 (boshlanish nuqtasi -> since)" },
      { uz: "Biz bir-birimizni besh yildan beri taniymiz.", answers: ["We have known each other for five years.", "We've known each other for five years.", "We have known each other for 5 years."], hint: "know -> known (V3); 5 yil davomiylik -> for" },
      { uz: "U (qiz bola) ikki soat oldin uyga keldi.", answers: ["She came home two hours ago.", "She arrived home two hours ago."], hint: "ago -> Past Simple (came / arrived)" },
      { uz: "Ertalabdan beri yomg'ir yog'ayotgani yo'q (yomg'ir yog'madi).", answers: ["It hasn't rained since morning.", "It has not rained since morning.", "It hasn't rained since this morning."], hint: "It + hasn't + rained + since morning" }
    ]
  },
  {
    id: "a2-present-perfect-vs-past-simple", level: "A2", title: "Present Perfect vs Past Simple", uz: "Hozirgi tugallangan zamon va O'tgan oddiy zamon farqi: Natija vs Aniq o'tmish vaqt",
    situation: "Siz biror ishning hozirgi natijasi va tajribasini aytish bilan (Present Perfect) o'sha ishning QACHON, QAYERDA va QANDAY sodir bo'lganini aytishni (Past Simple) to'g'ri ajratyapsiz: «Men telefonimni yo'qotib qo'ydim (hozir yo'q). Uni kecha avtobusda tushirib qoldirdim.»",
    rule: "Ikkala zamon ham o'tmishda bo'lgan ishni bildiradi, lekin ularni ajratadigan 3 ta oltin qoida bor: 1) TUGAGAN VAQT vs TUGAMAGAN VAQT: Agar gapda tugab bo'lgan vaqt (yesterday, last week, in 2022, two hours ago) bo'lsa — DOIM Past Simple (V2/-ed). Agar vaqt aytilmagan bo'lsa yoki vaqt davri hali tugamagan bo'lsa (today, this morning, this week, this year, recently) — Present Perfect (have/has + V3). 2) SUHBAT OQIMI: Yangilik yoki tajriba avval Present Perfect bilan boshlanadi ('I've bought a new car'), keyin tafsilotlar ('When did you buy it? — I bought it yesterday') Past Simple ga o'tadi. 3) HOLAT DAVOMIYLIGI: O'tmishda tugagan holat uchun Past Simple ('I lived there for 5 years' — hozir u yerda yashamayman), hozir ham davom etayotgani uchun Present Perfect ('I have lived here for 5 years' — hali ham shu yerdaman).",
    formula: "1) Present Perfect (natija / tugamagan davr / vaqtsiz): Ega + have/has + V3 (+ today / this week / just / already / yet / ever / never / for / since)  ||  2) Past Simple (tugagan vaqt / tafsilot): Ega + V2/-ed (+ yesterday / last... / ...ago / in 2020 / When...?)",
    compare: "O'zbek tilida «Men kecha kitob o'qidim» va «Men bu kitobni o'qiganman» gaplarida ko'pincha bitta zamon shakli ishlatiladi. Ingliz tilida esa 'When...?' (Qachon?) savoliga javob beradigan har qanday gapda Present Perfect ISHLATILMAYDI! Masalan: 'When have you arrived?' XATO — har doim 'When did you arrive?' deyish shart.",
    exceptions: [
      { word: "'When...?' va 'What time...?' savollarida DOIM Past Simple!", sound: "When did she leave? ('When has she left?' QAT'IYAN XATO!).  |  What time did you wake up? ('What time have you woken up?' XATO!).", note: "'When' aniq tugagan o'tmish nuqtasini so'ragani uchun faqat Past Simple ('did + V1') bilan keladi." },
      { word: "Tugamagan vaqt ko'rsatkichlari: today, this week, this year", sound: "I haven't seen him today (bugun hali tugamadi -> Present Perfect).  |  I didn't see him yesterday (kecha tugadi -> Past Simple).", note: "Agar 'this morning' hali ertalab bo'lsa -> 'I have drunk two coffees this morning'. Agar hozir kechqurun bo'lsa (ertalab tugagan) -> 'I drank two coffees this morning'." },
      { word: "Tirik odam vs O'tgan tarixiy shaxs tajribasi", sound: "My grandfather has visited many countries (u tirik, tajribasi davom etmoqda).  |  Shakespeare wrote 37 plays (u vafot etgan, hayoti tugagan -> Past Simple).", note: "Hayoti tugagan shaxslar ('Alisher Navoi wrote...', 'Amir Temur built...') haqida faqat Past Simple ishlatiladi." },
      { word: "Suhbatda zamon almashinuvi (Ping-pong qoidasi)", sound: "A: Have you ever been to Samarkand? (Present Perfect — umumiy tajriba)  |  B: Yes, I went there last summer. It was amazing! (Past Simple — qachon va qanday bo'lgani).", note: "1-savol tajriba haqida ('Have you ever...?'), keyingi barcha aniqlashtiruvchi savollar ('When did you go?', 'Did you like it?') Past Simple da bo'ladi." }
    ],
    examples: [
      { en: "I have lost my wallet. I lost it on the bus yesterday.", uz: "Men hamyonimni yo'qotib qo'ydim. Uni kecha avtobusda yo'qotdim." },
      { en: "She has written three emails today, and she wrote five emails yesterday.", uz: "U bugun uchta elektron xat yozdi, kecha esa beshta xat yozgan edi." },
      { en: "Have you seen Akmal this week? — No, I haven't seen him since Monday.", uz: "Bu hafta Akmalni ko'rdingizmi? — Yo'q, dushanbadan beri uni ko'rmadim." },
      { en: "When did they arrive in Tashkent? — They arrived two days ago.", uz: "Ular Toshkentga qachon yetib kelishdi? — Ular ikki kun oldin kelishdi." },
      { en: "I have lived in Fergana for ten years. (I still live here.)", uz: "Men Farg'onada o'n yildan beri yashayman. (Hali ham shu yerda yashayman.)" },
      { en: "My uncle lived in Bukhara for ten years, and now he lives in Tashkent.", uz: "Amakim Buxoroda o'n yil yashagan (tugagan davr), hozir esa Toshkentda yashaydi." },
      { en: "A: Have you finished the report? — B: Yes, I finished it an hour ago.", uz: "A: Hisobotni tugatdingizmi? — B: Ha, uni bir soat oldin tugatdim." }
    ],
    mistake: { wrong: "I have visited Samarkand last year. / When have you bought this phone? / Did you ever eat plov? / I didn't finish my work yet.", right: "I visited Samarkand last year. / When did you buy this phone? / Have you ever eaten plov? / I haven't finished my work yet.", note: "'last year' va 'When' bilan Past Simple ('visited', 'did you buy') ishlating; 'ever' va 'yet' bilan esa Present Perfect ('Have you ever eaten', 'haven't finished') qo'llang." },
    exercises: [
      { uz: "Men kecha yangi noutbuk sotib oldim.", answers: ["I bought a new laptop yesterday."], hint: "yesterday (tugagan vaqt) -> Past Simple (bought)" },
      { uz: "Men yangi noutbuk sotib oldim (hozir menda bor).", answers: ["I have bought a new laptop.", "I've bought a new laptop."], hint: "vaqt aytilmagan, hozirgi natija -> Present Perfect (have bought)" },
      { uz: "Siz bu filmni qachon ko'rdingiz?", answers: ["When did you see this film?", "When did you see this movie?", "When did you watch this movie?", "When did you watch this film?"], hint: "When + did + you + V1...?" },
      { uz: "Biz bu hafta uchta imtihon topshirdik (hafta hali tugamadi).", answers: ["We have taken three exams this week.", "We've taken three exams this week.", "We have had three exams this week."], hint: "this week (tugamagan vaqt) -> Present Perfect" },
      { uz: "U (qiz bola) ikki yil oldin universitetni bitirdi.", answers: ["She graduated from university two years ago.", "She finished university two years ago."], hint: "two years ago -> Past Simple (graduated / finished)" }
    ]
  },
  {
    id: "a2-passive-voice-basics", level: "A2", title: "Passive Voice Basics: Present & Past Simple (is done / was done)", uz: "Majhul nisbat asoslari: Hozirgi va O'tgan oddiy zamonda (is/are done & was/were done)",
    situation: "Siz harakatni KIM bajarganini bilmaysiz, bu muhim emas yoki natijaning o'zi muhimroq: «Bu telefon Xitoyda ishlab chiqariladi. Registon maydoni asrlar oldin qurilgan. Mening velosipedim kecha o'g'irlab ketildi.»",
    rule: "Aniq nisbatda (Active Voice) gap boshida harakatni BAJARUVCHI shaxs turadi: 'People speak English in many countries.' Majhul nisbatda (Passive Voice) esa harakat ustida bajarilgan NARSA yoki SHAXS (to'ldiruvchi) gap boshiga — ega o'rniga chiqadi: 'English is spoken in many countries.' Majhul nisbatni yasash qoidasi juda aniq: zamonga mos «to be» shakli + asosiy fe'lning 3-shakli (V3 / Past Participle). 1) Present Simple Passive (doimiy/umumiy fakt): am / is / are + V3. 2) Past Simple Passive (o'tgan zamondagi voqea): was / were + V3. Agar harakatni kim bajarganini qo'shib aytish kerak bo'lsa, gap oxirida «by + bajaruvchi» ishlatiladi (masalan: 'written by Alisher Navoi').",
    formula: "1) Present Simple Passive: Ega (obyekt) + am/is/are + V3 (This room is cleaned every day)  ||  2) Past Simple Passive: Ega (obyekt) + was/were + V3 (This house was built in 2010)  ||  3) Inkor (-): isn't / aren't / wasn't / weren't + V3  ||  4) So'roq (?): Is/Are/Was/Were + Ega + V3...?",
    compare: "O'zbek tilida majhul nisbat fe'l oxiriga «-il / -in / -l» qo'shimchalarini qo'shish bilan yasaladi: «qurildi», «yozilgan», «tozalanadi». Ingliz tilida bitta so'zning o'zi o'zgarmaydi — albatta IKKITA qism bo'lishi shart: 'to be' (am/is/are/was/were) + 'V3'. Agar 'to be' tushib qolsa ('This house built in 2010'), gap noto'g'ri bo'lib qoladi ('This house was built in 2010').",
    exceptions: [
      { word: "V2 (Past Simple) emas, DOIM V3 (Past Participle) ishlating!", sound: "The letter was written yesterday ('was wrote' QAT'IYAN XATO!).  |  The window was broken ('was broke' XATO!).", note: "Muntazam fe'llarda V2 va V3 bir xil (-ed: cleaned -> cleaned), lekin noto'g'ri fe'llarda albatta 3-ustunni (spoken, made, built, stolen, seen) oling." },
      { word: "'By' vs 'With' farqi (kim tomonidan vs nima bilan)", sound: "by + shaxs/agent (bajaruvchi): The book was written BY Hemingway.  |  with + qurol/asbob: The door was opened WITH a key.", note: "Bajaruvchi shaxs yoki tashkilot bo'lsa 'by', vosita/asbob bo'lsa 'with' qo'yiladi." },
      { word: "'Born' (tug'ilmoq) ingliz tilida DOIM Passive Voice da ishlatiladi!", sound: "I was born in 2007. / Where were you born? ('I born in 2007' yoki 'I am born' XATO!).", note: "Tug'ilish o'tmishdagi holat bo'lgani uchun har doim 'was/were born' qolipini ishlating." },
      { word: "To'ldiruvchisi yo'q fe'llar (arrive, happen, sleep, go) Passive bo'lmaydi!", sound: "The accident happened yesterday. ('The accident was happened' XATO!).", note: "Nima/kimni savoliga javob bermaydigan fe'llardan majhul nisbat yasalmaydi." }
    ],
    examples: [
      { en: "English is spoken all over the world.", uz: "Ingliz tilida butun dunyo bo'ylab gaplashiladi." },
      { en: "These cars are made in Germany.", uz: "Bu mashinalar Germaniyada ishlab chiqariladi." },
      { en: "The office is cleaned every morning before 8 o'clock.", uz: "Ofis har kuni ertalab soat 8 dan oldin tozalanadi." },
      { en: "My phone wasn't made in Japan; it was made in South Korea.", uz: "Mening telefonim Yaponiyada ishlab chiqarilmagan; u Janubiy Koreyada ishlab chiqarilgan." },
      { en: "This bridge was built two hundred years ago.", uz: "Bu ko'prik ikki yuz yil oldin qurilgan." },
      { en: "«Khamsa» was written by Alisher Navoi.", uz: "«Xamsa» Alisher Navoiy tomonidan yozilgan." },
      { en: "When was your house built? — It was built in 2018.", uz: "Uyingiz qachon qurilgan? — U 2018-yilda qurilgan." },
      { en: "Were you invited to the party yesterday? — Yes, I was.", uz: "Kecha ziyofatga taklif qilindingizmi? — Ha, taklif qilindim." }
    ],
    mistake: { wrong: "This school built in 2015. / The window was broke by the wind. / I born in Fergana. / The accident was happened at night.", right: "This school was built in 2015. / The window was broken by the wind. / I was born in Fergana. / The accident happened at night.", note: "'to be' ('was') ni tushirib qoldirmang; 'was' dan keyin V2 ('broke') emas V3 ('broken') qo'ying; 'born' oldidan 'was/were' ishlating; 'happen' ni Passive qilmang." },
    exercises: [
      { uz: "Bu xona har kuni tozalanadi.", answers: ["This room is cleaned every day."], hint: "Present Simple Passive: This room + is + cleaned + every day" },
      { uz: "Bu kitob mashhur yozuvchi tomonidan yozilgan.", answers: ["This book was written by a famous writer.", "This book was written by a famous author."], hint: "Past Simple Passive: was + written (V3) + by..." },
      { uz: "Mening velosipedim kecha o'g'irlab ketildi.", answers: ["My bicycle was stolen yesterday.", "My bike was stolen yesterday."], hint: "steal -> stolen (V3); kecha -> was stolen" },
      { uz: "Siz qayerda tug'ilgansiz?", answers: ["Where were you born?"], hint: "Where + were + you + born?" },
      { uz: "Bu mahsulotlar O'zbekistonda ishlab chiqariladimi?", answers: ["Are these products made in Uzbekistan?", "Are these goods made in Uzbekistan?"], hint: "so'roq (ko'plik): Are + these products + made...?" }
    ]
  },
  {
    id: "a2-future-forms-compared", level: "A2", title: "Future Forms Compared: Present Continuous, Be Going To & Will/Shall", uz: "Kelajak shakllarini solishtirish: Rejalashgan uchrashuv (am/is/are + V-ing), Niyat (going to) va Tez qaror/Va'da (will/shall)",
    situation: "Siz ertangi yoki kelgusi kunlardagi ishlaringizni aniq farqlab aytyapsiz: «Men ertaga soat 5 da shifokor bilan uchrashyapman (aniq kelishilgan reja). Bu yil yozda ingliz tilini yaxshilab o'rganmoqchiman (niyat/reja). Eshik taqilladi — men ochaman! (hozirgi qaror).»",
    rule: "Ingliz tilida kelajak haqida gapirganda bitta universal zamon yo'q — niyat va vaziyatga qarab eng mos shaklni tanlaymiz: 1) PRESENT CONTINUOUS (am/is/are + V-ing) — boshqa odam yoki vaqt bilan ALLAQACHON KELISHILGAN, aniq rejalashtirilgan uchrashuv/tadbir uchun ('I'm meeting Ali at 6'). 2) BE GOING TO + V1 — oldindan o'ylangan niyat/reja yoki hozir ko'rib turgan belgiga asoslangan bashorat uchun ('I'm going to study harder', 'Look at those dark clouds — it's going to rain'). 3) WILL / WON'T + V1 — gap paytida birdan chiqqan qaror, va'da, yordam taklifi yoki shaxsiy taxmin ('I think...') uchun ('I'll help you', 'I won't forget'). 'Shall' esa asosan 'Shall I...?' / 'Shall we...?' ko'rinishida taklif bildirishda ishlatiladi.",
    formula: "1) Kelishilgan reja: Ega + am/is/are + V-ing + kelajak vaqt  ||  2) Niyat / Bashorat: Ega + am/is/are + going to + V1  ||  3) Tez qaror / Va'da / Taklif: Ega + will ('ll) / won't + V1  |  Shall I/we + V1...?",
    compare: "O'zbek tilida «Men ertaga Toshkentga ketyapman», «Men ertaga Toshkentga bormoqchiman» va «Men ertaga Toshkentga boraman» gaplarining ma'nosi bir-biriga yaqin eshitiladi. Ingliz tilida esa 'I'm going to Tashkent tomorrow' = chipta/vaqt kelishilgan aniq reja; 'I'm going to go to Tashkent' = niyat/reja; 'I'll go to Tashkent' = hozir qaror qildim yoki va'da berdim.",
    exceptions: [
      { word: "Aniqlangan uchrashuvda 'going to' dan ko'ra Present Continuous tabiiyroq!", sound: "I'm meeting my teacher at 4 pm tomorrow. (Vaqt va odam aniq kelishilgan — Present Continuous eng tabiiy shakl).", note: "Agar shunchaki o'zingiz uchun niyat qilgan bo'lsangiz ('I'm going to read more books'), 'going to' ishlating." },
      { word: "'I think / I don't think' ko'pincha 'will' bilan keladi", sound: "I think it will rain tonight. / I don't think she will come. ('I don't think she will come' — inkor 'think' ga beriladi).", note: "Kuchli dalil bo'lmasa, shaxsiy taxminlarda 'will' ko'proq ishlatiladi." },
      { word: "Hozirgi belgiga asoslangan bashoratda DOIM 'going to'!", sound: "Look at that boy on the bike! He is going to fall! ('He will fall' ga qaraganda 'is going to fall' hozirgi vaziyatni ko'rsatadi).", note: "Ko'z o'ngimizda sodir bo'lish arafasidagi holat uchun 'going to' tanlang." },
      { word: "'Shall' faqat I va We bilan taklif/maslahat so'rashda (A2 standarti)", sound: "Shall we start now? / Where shall we meet? ('Shall he go?' yoki 'Shall you come?' A2 da ishlatilmaydi).", note: "Barcha shaxslar uchun kelajakdagi oddiy gaplarda 'will / won't' ishlating." }
    ],
    examples: [
      { en: "What are you doing this evening? — I'm playing football with my friends at 6.", uz: "Bugun kechqurun nima qilyapsiz? — Soat 6 da do'stlarim bilan futbol o'ynayapman (kelishilgan reja)." },
      { en: "I have decided: I'm going to learn Python this year.", uz: "Qaror qildim: bu yil Python o'rganmoqchiman (niyat/reja)." },
      { en: "Be careful! You're going to drop those books.", uz: "Ehtiyot bo'l! Ana shu kitoblarni tushirib yuborasan (belgi/holat)." },
      { en: "The bag looks heavy. I'll carry it for you.", uz: "Sumka og'ir ko'rinyapti. Senga ko'tarishga yordam beraman (tez qaror/yordam)." },
      { en: "I promise I won't tell anyone your secret.", uz: "Va'da beraman, siringni hech kimga aytmayman (va'da)." },
      { en: "It's hot in here. Shall I open the window?", uz: "Bu yer issiq ekan. Derazani ochaymi? (taklif)" },
      { en: "We are flying to Samarkand on Friday morning; the tickets are already booked.", uz: "Juma ertalab Samarqandga uchyapmiz; chiptalar allaqachon olingan (aniq reja)." }
    ],
    mistake: { wrong: "Look, it will rain! (bulutlar qorayib turganda). / I'm going to meet Ali at 5 — we agreed yesterday (kelishilgan reja). / Shall he come with us?", right: "Look, it's going to rain! / I'm meeting Ali at 5 — we agreed yesterday. / Will he come with us?", note: "Ko'rinib turgan belgida 'going to', kelishilgan rejalarda Present Continuous, 'he' bilan savolda esa 'will' ishlating." },
    exercises: [
      { uz: "Men ertaga soat 3 da shifokorga boryapman (vaqt belgilangan).", answers: ["I am seeing the doctor at 3 o'clock tomorrow.", "I'm seeing the doctor at 3 tomorrow.", "I am going to the doctor at 3 tomorrow.", "I'm going to the doctor at 3 o'clock tomorrow."], hint: "kelishilgan reja -> Present Continuous (am seeing / am going)" },
      { uz: "Men bu yil ko'proq kitob o'qimoqchiman (niyatim bor).", answers: ["I am going to read more books this year.", "I'm going to read more books this year."], hint: "niyat/reja -> am going to + read" },
      { uz: "Xavotir olma, men senga albatta yordam beraman.", answers: ["Don't worry, I will definitely help you.", "Don't worry, I'll help you.", "Don't worry, I will help you."], hint: "va'da/yordam -> will / 'll + help" },
      { uz: "Qara, u yiqilib tushmoqchi (yiqilay deyapti)!", answers: ["Look, he is going to fall!", "Look, he's going to fall!"], hint: "hozirgi belgi -> is going to fall" },
      { uz: "Kechki ovqatni hozir tayyorlaylikmi?", answers: ["Shall we make dinner now?", "Shall we cook dinner now?"], hint: "taklif (we bilan) -> Shall we + make/cook...?" }
    ]
  },
  {
    id: "a2-modal-verbs-should-shouldnt", level: "A2", title: "Modal Verbs: Should & Shouldn't (Advice & Opinions)", uz: "Modal fe'llar: Should va Shouldn't (maslahat, tavsiya va shaxsiy fikr)",
    situation: "Siz do'stingizga foydali maslahat beryapsiz, biror ishni qilish to'g'ri ekanini aytyapsiz yoki undan maslahat so'rayapsiz: «Sen ko'proq uxlashing kerak. U bunchalik ko'p qahva ichmasligi kerak. Men qaysi kitobni o'qishim kerak?»",
    rule: "«Should» («...ish kerak / ...sa yaxshi bo'ladi») — MASLAHAT berish, tavsiya qilish yoki biror ishni qilish to'g'ri/foydali ekanini bildirish uchun ishlatiladi. «Shouldn't» (should not) esa biror ishni qilish yaxshi emasligini, undan tiyilish kerakligini bildiradi. Modal fe'llarning oltin qoidasi: «should» barcha shaxslar (I, you, he, she, it, we, they) uchun bir xil o'zgarishsiz ishlatiladi ('-s' qo'shilmaydi) va undan keyin asosiy fe'l DOIM 'to' siz, boshlang'ich shaklda (V1) keladi!",
    formula: "1) Darak (+): Ega + should + Fe'l (V1) (You should rest)  ||  2) Inkor (-): Ega + shouldn't (should not) + Fe'l (V1) (You shouldn't eat late)  ||  3) So'roq (?): (Wh-word) + Should + Ega + Fe'l (V1)...? (Should I call him?)",
    compare: "O'zbek tilida «...ish kerak» degan bitta ibora ham qat'iy majburiyatni, ham oddiy maslahatni bildiraveradi. Ingliz tilida esa farq katta: 'should' — yumshoq maslahat va shaxsiy tavsiya ('You should see a doctor' — shifokorga ko'rinsang yaxshi bo'ladi, lekin majbur emassan), 'must / have to' esa qat'iy qoida yoki majburiyat ('You must wear a seatbelt' — qonun/majburiyat).",
    exceptions: [
      { word: "'Should' dan keyin 'TO' va qo'shimchalar QO'YILMAYDI!", sound: "You should study hard. ('You should to study', 'He shoulds study' yoki 'You should studying' QAT'IYAN XATO!).", note: "Modal fe'ldan keyin asosiy fe'l har doim yalang'och V1 shaklida keladi." },
      { word: "Inkor va so'roqda 'don't / doesn't / do' ISHLATILMAYDI!", sound: "You shouldn't worry. / Should we wait? ('You don't should worry' yoki 'Do I should go?' XATO!).", note: "'Should' o'zi yordamchi fe'l vazifasini bajaradi — inkor yasashda 'not' ni to'g'ridan-to'g'ri o'ziga qo'shing." },
      { word: "Maslahat berishda 'I think you should...' / 'I don't think you should...'", sound: "I think you should apply for this course.  |  I don't think you should buy that old phone ('I think you shouldn't...' dan ko'ra tabiiyroq!).", note: "Ingliz tilida inkor fikrni 'I don't think + should' shaklida aytish ancha madaniyatli va tabiiy eshitiladi." },
      { word: "Talaffuzda 'L' harfi o'qilmaydi!", sound: "should = /ʃʊd/ ('shuld' emas!)  |  shouldn't = /ˈʃʊdnt/ ('shuldnt' emas!).", note: "Xuddi 'could' va 'would' kabi, 'should' so'zidagi 'l' harfi talaffuzda tushib qoladi." }
    ],
    examples: [
      { en: "You look tired. You should go to bed early tonight.", uz: "Charchagan ko'rinasan. Bugun kechqurun erta uxlashing kerak." },
      { en: "If you want to improve your English, you should practice every day.", uz: "Agar ingliz tilingizni yaxshilashni istasangiz, har kuni mashq qilishingiz kerak." },
      { en: "She has a headache, so she shouldn't look at the screen for too long.", uz: "Uning boshi og'riyapti, shuning uchun ekranga juda uzoq qaramasligi kerak." },
      { en: "You shouldn't drink so much coffee late at night.", uz: "Tunda bunchalik ko'p qahva ichmasliging kerak." },
      { en: "I think he should apologize to his friend.", uz: "Menimcha, u do'stidan uzr so'rashi kerak." },
      { en: "I don't think we should leave right now; it's still raining heavily.", uz: "Menimcha, hozir yo'lga chiqmasligimiz kerak; hali ham qattiq yomg'ir yog'yapti." },
      { en: "Should I take an umbrella with me? — Yes, you should.", uz: "O'zim bilan soyabon olishim kerakmi? — Ha, olganingiz ma'qul." },
      { en: "What should I do to prepare for the exam?", uz: "Imtihonga tayyorlanish uchun nima qilishim kerak?" }
    ],
    mistake: { wrong: "You should to drink more water. / He shoulds work harder. / Do I should call her? / You don't should be late.", right: "You should drink more water. / He should work harder. / Should I call her? / You shouldn't be late.", note: "'should' dan keyin 'to' qo'ymang; 3-shaxsda '-s' qo'shmang; savol va inkorda 'do/don't' ishlatmang." },
    exercises: [
      { uz: "Siz har kuni kamida yetti soat uxlashingiz kerak.", answers: ["You should sleep at least seven hours every day.", "You should sleep for at least seven hours every day.", "You should sleep at least 7 hours every day."], hint: "You + should + sleep + ..." },
      { uz: "U (o'g'il bola) bunchalik ko'p shirinlik yemasligi kerak.", answers: ["He shouldn't eat so many sweets.", "He shouldn't eat so much sugar.", "He should not eat so many sweets."], hint: "He + shouldn't + eat..." },
      { uz: "Men unga hozir qo'ng'iroq qilishim kerakmi? — Ha.", answers: ["Should I call him now? — Yes, you should.", "Should I call her now? — Yes, you should.", "Should I call him now? Yes, you should."], hint: "Should + I + call...? Yes, you should." },
      { uz: "Menimcha, biz ko'proq inglizcha kitoblar o'qishimiz kerak.", answers: ["I think we should read more English books.", "I think that we should read more English books."], hint: "I think + we + should + read..." },
      { uz: "Siz ko'chaga issiq kiyimsiz chiqmasligingiz kerak, tashqari sovuq.", answers: ["You shouldn't go outside without warm clothes, it's cold outside.", "You shouldn't go out without warm clothes because it is cold."], hint: "You + shouldn't + go out / go outside..." }
    ]
  },
  {
    id: "a2-modal-verbs-must-mustnt-have-to", level: "A2", title: "Modal Verbs: Must, Mustn't & Have to / Don't Have to", uz: "Modal fe'llar: Majburiyat (must / have to), Taqiq (mustn't) va Zarurat yo'qligi (don't have to)",
    situation: "Siz qoidalar, majburiyatlar va taqiqlar haqida aniq aytyapsiz: «Biz imtihonga vaqtida kelishimiz shart. Muzey ichida suratga olish mumkin emas (taqiq). Bugun shanba — ishga borish shart emas (zarurat yo'q).»",
    rule: "A2 bosqichida bu fe'llarning ma'no farqini bilish juda muhim: 1) MUST + V1 — so'zlovchining ichki hissi, qat'iy tavsiyasi yoki rasmiy qoidasi ('I must study tonight'). 2) HAVE TO + V1 — tashqi sharoit, jadval yoki qonun sababli yuzaga kelgan majburiyat ('I have to wear a uniform at work'). 3) MUSTN'T + V1 — QAT'IY TAQIQ («mumkin emas / man etiladi»). 4) DON'T HAVE TO / DOESN'T HAVE TO + V1 — ZARURAT YO'QLIGI («shart emas, xohlasang qilasan, xohlamasang yo'q»).",
    formula: "1) Majburiyat: Ega + must + V1  |  Ega + have/has to + V1  ||  2) Taqiq: Ega + mustn't + V1  ||  3) Zarurat yo'q: I/You/We/They + don't have to + V1  |  He/She/It + doesn't have to + V1  ||  4) Savol: Do/Does + Ega + have to + V1...?  |  Must + Ega + V1...?",
    compare: "Eng katta tuzoq — MUSTN'T bilan DON'T HAVE TO ni adashtirish! 'You mustn't go there' = U yerga borish MUTLAQO MUMKIN EMAS (taqiq, xavfli yoki qoidaga zid). 'You don't have to go there' = U yerga borishing SHART EMAS (ixtiyoriy, majburiyat yo'q). O'zbek tilidagi «shart emas»ni ko'pincha 'mustn't' deb o'ylab xato qilinadi.",
    exceptions: [
      { word: "'Have to' oddiy fe'l kabi o'zgaradi (he/she/it -> HAS to)!", sound: "She has to wake up early. / Does he have to work on Sunday? ('She musts' XATO, lekin 'She has to' TO'G'RI!).", note: "'Must' hech qachon '-s' olmaydi, lekin 'have to' uchinchi shaxs birlikda 'has to' ga aylanadi." },
      { word: "'Must' ning o'tmish va kelajak shakli YO'Q — o'rniga 'had to' / 'will have to'!", sound: "Yesterday I had to stay late. ('Yesterday I musted' XATO!).  |  Tomorrow we will have to wake up early.", note: "O'tmishdagi majburiyat uchun har doim 'had to + V1' ishlating." },
      { word: "'Mustn't' va 'Don't have to' ma'nosi mutlaqo boshqa-boshqa!", sound: "You mustn't touch that wire (tok uradi — taqiq!).  |  You don't have to pay today (bugun to'lash shart emas — keyinroq ham bo'ladi).", note: "Taqiq = 'mustn't'; majburiy emaslik = 'don't/doesn't have to'." },
      { word: "Savolda 'have to' ko'proq, 'must' kamroq ishlatiladi", sound: "Do you have to wear a suit at work? (Eng tabiiy shakl).  |  Must I finish this today? (Rasmiyroq).", note: "Kundalik savollarda 'Do/Does ... have to...?' ni bemalol ishlating." }
    ],
    examples: [
      { en: "I must finish this task before I go to sleep.", uz: "Uxlashdan oldin bu vazifani tugatishim shart." },
      { en: "Students have to pass the final exam to graduate.", uz: "Bitirish uchun talabalar yakuniy imtihondan o'tishlari kerak (qoida/shart)." },
      { en: "She has to take her medicine every morning.", uz: "U har kuni ertalab dorisini ichishi kerak." },
      { en: "You mustn't smoke inside the building.", uz: "Bino ichida chekish qat'iyan mumkin emas." },
      { en: "Drivers mustn't use their phones while driving.", uz: "Haydovchilar mashina haydayotganda telefondan foydalanmasliklari kerak (taqiq)." },
      { en: "You don't have to buy a ticket; I have two extra tickets.", uz: "Chipta sotib olishingiz shart emas; menda ikkita ortiqcha chipta bor." },
      { en: "He doesn't have to work tomorrow because it's a holiday.", uz: "U ertaga ishlashi shart emas, chunki bayram." },
      { en: "Did you have to wake up early yesterday? — Yes, I did.", uz: "Kecha erta turishingizga to'g'ri keldimi? — Ha, shunday bo'ldi." }
    ],
    mistake: { wrong: "He musts go now. / You mustn't pay now — it's free (shart emas ma'nosida). / She have to study. / Yesterday I must work.", right: "He must go now. / You don't have to pay now — it's free. / She has to study. / Yesterday I had to work.", note: "'must' ga '-s' qo'shmang; 'shart emas' uchun 'mustn't' emas 'don't have to' ishlating; 'she' bilan 'has to', o'tmishda esa 'had to' qo'ying." },
    exercises: [
      { uz: "Bu yerda rasmga olish mumkin emas (taqiq).", answers: ["You mustn't take photos here.", "You mustn't take pictures here.", "You must not take photos here."], hint: "taqiq -> mustn't + take photos/pictures" },
      { uz: "Bugun yakshanba — biz erta turishimiz shart emas.", answers: ["Today is Sunday — we don't have to wake up early.", "It is Sunday today — we don't have to get up early.", "It's Sunday today, so we don't have to wake up early."], hint: "zarurat yo'q -> don't have to + wake up / get up early" },
      { uz: "U (qiz bola) har kuni dforma (uniforma) kiyishi shart.", answers: ["She has to wear a uniform every day."], hint: "She + has to + wear a uniform..." },
      { uz: "Kecha menga kechgacha ishlashga to'g'ri keldi.", answers: ["Yesterday I had to work late.", "I had to work late yesterday."], hint: "o'tmishdagi majburiyat -> had to + work late" },
      { uz: "Sizga imtihonga pasport olib kelish shartmi?", answers: ["Do you have to bring your passport to the exam?", "Do you have to take your passport to the exam?"], hint: "Do + you + have to + bring/take...?" }
    ]
  },
  {
    id: "a2-modal-verbs-might-may-could", level: "A2", title: "Modal Verbs: Might, May & Could (Possibility, Permission & Past Ability)", uz: "Modal fe'llar: Might, May va Could (ehtimollik, ruxsat va o'tmishdagi qobiliyat)",
    situation: "Siz biror ishning kelajakda yoki hozir sodir bo'lish ehtimolini taxmin qilyapsiz, rasmiy ruxsat so'rayapsiz yoki o'tmishda nima qila olganingizni aytyapsiz: «Soyabon ol — bugun yomg'ir yog'ishi mumkin. Kirsam maylimi? Bobom yoshligida besh tilda gapira olar edi.»",
    rule: "A1 bosqichida «can» (hozirgi qobiliyat) ni o'rgangan edik. A2 da esa undan nozikroq uchta modal fe'l qo'shiladi: 1) MIGHT / MAY + V1 — EHTIMOLLIK («balki / ...ishi mumkin» — taxminan 40–50% ishonch: 'It might rain', 'She may be at home'). 'May' shuningdek ruxsat so'rash va berishda ('May I come in?') ham ishlatiladi. 2) COULD + V1 — ikkita asosiy vazifasi bor: a) 'Can' ning O'TMISH shakli sifatida umumiy qobiliyat ('When I was young, I could run fast'), b) Hozir/kelajak uchun yumshoq EHTIMOLLIK ('It could be true') yoki muloyim iltimos ('Could you help me?'). Barcha modal fe'llar kabi bulardan keyin ham fe'l 'to' siz, V1 shaklida keladi!",
    formula: "1) Ehtimollik: Ega + might / may / could + V1 (It might rain later)  ||  2) Inkor ehtimol: Ega + might not / may not + V1 (He might not come)  ||  3) O'tmish qobiliyati: Ega + could / couldn't + V1 (I couldn't swim last year)  ||  4) Ruxsat: May I / Could I + V1...?",
    compare: "O'zbek tilida bitta «...ishi mumkin» so'zi ham aniq qobiliyatni ('Men suza olaman'), ham taxmin/ehtimolni ('Bugun yomg'ir yog'ishi mumkin') bildiradi. Ingliz tilida bu ikkisini aralashtirib yubormaslik shart! Umumiy qobiliyat/haqiqat uchun 'can' ('Birds can fly'), noaniq ehtimol va taxmin uchun esa 'might / may / could' ('Take a jacket, it might get cold') ishlatiladi — 'It can rain tonight' deyish tabiiy emas!",
    exceptions: [
      { word: "Ehtimollikda inkor uchun 'couldn't' emas, 'might not / may not' ishlating!", sound: "She might not come today / She may not come today = U bugun kelmasligi mumkin.  |  'She couldn't come' = U kela olmadi (o'tmishdagi imkonsizlik — ma'no butunlay o'zgaradi!).", note: "Ehtimolning inkori uchun har doim 'might not' yoki 'may not' qo'llang." },
      { word: "'Mayn't' shakli zamonaviy ingliz tilida DEYARLI ISHLATILMAYDI!", sound: "To'g'ri: He may not know. / He might not know.  |  Qisqartirmang: 'He mayn't know' — juda eskirgan va g'alati eshitiladi.", note: "'May not' ni har doim ajratib, to'liq yozing." },
      { word: "O'tmishdagi BIR MARTALIK muvaffaqiyat uchun 'could' emas, 'was/were able to' yoki 'managed to'!", sound: "Umumiy qobiliyat: I could swim when I was 6 (to'g'ri).  |  Bir martalik qiyin vaziyat: Yesterday the door was locked, but I managed to open it ('I could open it' darak gapda noto'g'ri; inkorda 'couldn't' har doim to'g'ri!).", note: "Inkor gapda ('I couldn't find my keys yesterday') 'couldn't' ham umumiy, ham bir martalik ish uchun bemalol ishlatiladi." },
      { word: "'Maybe' (ravish) vs 'May be' (modal + fe'l) imlo farqi!", sound: "Maybe he is busy (gap boshida birga yoziladi).  |  He may be busy (egadan keyin ajratib yoziladi — bu yerda 'be' asosiy fe'l!).", note: "Ikkalasini aralashtirmang: 'He maybe busy' — 'to be' tushib qolgani uchun XATO!" }
    ],
    examples: [
      { en: "Take an umbrella with you. It might rain later.", uz: "O'zingiz bilan soyabon oling. Keyinroq yomg'ir yog'ishi mumkin." },
      { en: "Where is Aziz? — I'm not sure, he may be in the library.", uz: "Aziz qayerda? — Ishonchim komil emas, u kutubxonada bo'lishi mumkin." },
      { en: "We might not go to the mountains this weekend because of the weather.", uz: "Ob-havo sababli bu dam olish kunlari tog'ga bormasligimiz mumkin." },
      { en: "Be careful with that glass! It could break easily.", uz: "U stakan bilan ehtiyot bo'l! U oson sinib ketishi mumkin." },
      { en: "When I was five years old, I couldn't ride a bicycle.", uz: "Besh yoshligimda velosiped hayday olmas edim." },
      { en: "My grandfather could speak four languages fluently.", uz: "Bobom to'rtta tilda ravon gapira olar edilar." },
      { en: "May I open the window? It's a bit warm in here.", uz: "Derazani ochsam maylimi? Bu yer biroz issiq ekan." },
      { en: "Could I borrow your pen for a moment, please?", uz: "Ruchkangizni bir daqiqaga olib tursam maylimi, iltimos?" }
    ],
    mistake: { wrong: "It can rain tomorrow (ehtimol ma'nosida). / He mights come later. / She may not to know. / He maybe at home.", right: "It might rain tomorrow. / He might come later. / She may not know. / He may be at home (yoki Maybe he is at home).", note: "Kelajak ehtimoli uchun 'can' emas 'might/may' ishlating; modal fe'llarga '-s' va 'to' qo'shmang; 'may be' ni fe'l sifatida ajratib yozing." },
    exercises: [
      { uz: "Shoshil, biz avtobusga kech qolishimiz mumkin.", answers: ["Hurry up, we might miss the bus.", "Hurry up, we may miss the bus.", "Hurry up, we could miss the bus."], hint: "Hurry up, we + might/may + miss the bus" },
      { uz: "U (o'g'il bola) bugun kechqurun kelmasligi mumkin.", answers: ["He might not come tonight.", "He may not come tonight.", "He might not come this evening.", "He may not come this evening."], hint: "inkor ehtimol -> might not / may not + come" },
      { uz: "Men o'tgan yili ingliz tilida gapira olmas edim, lekin hozir gapira olaman.", answers: ["I couldn't speak English last year, but now I can.", "I could not speak English last year, but now I can."], hint: "o'tmishdagi qobiliyat inkori -> couldn't + speak" },
      { uz: "Xonaga kirsam maylimi?", answers: ["May I come into the room?", "May I enter the room?", "Could I come into the room?"], hint: "rasmiy ruxsat -> May I + come in / enter...?" },
      { uz: "Ular uyda bo'lishlari mumkin, chiroqlar yoniq.", answers: ["They might be at home, the lights are on.", "They may be at home, the lights are on.", "They could be at home, the lights are on."], hint: "They + might/may/could + be at home..." }
    ]
  },
  {
    id: "a2-polite-requests-and-offers", level: "A2", title: "Polite Requests & Offers: Would You Like...?, Could You...? & Shall I...?", uz: "Muloyim taklif, iltimos va yordam ko'rsatish: Would you like...?, Could you...? va Shall I...?",
    situation: "Siz mehmon yoki suhbatdoshingizga muloyimlik bilan biror narsa taklif qilyapsiz, undan yordam so'rayapsiz yoki o'z yordamingizni taklif qilyapsiz: «Bir piyola choy ichishni xohlaysizmi? Menga biroz yordam bera olasizmi? Derazani ochib yuboraymi?»",
    rule: "Kundalik ingliz tilida to'g'ridan-to'g'ri buyruq berish ('Give me water', 'Open the window') qo'pol eshitiladi. Buning o'rniga vaziyatga qarab quyidagi muloyim qoliplar ishlatiladi: 1) WOULD YOU LIKE + ot / to + V1...? — biror narsa yoki biror ishni taklif qilish ('Would you like some tea?', 'Would you like to sit down?'). 'I'd like...' (I would like) esa muloyim xohishni bildiradi ('I'd like a cup of coffee, please'). 2) COULD YOU / WOULD YOU + V1...? — birovdan muloyim iltimos qilish ('Could you close the door, please?'). 'Could' 'can' ga qaraganda yumshoqroq va odobliroq. 3) SHALL I / CAN I + V1...? — o'z yordamingizni taklif qilish ('Shall I carry your bag?', 'Can I help you?').",
    formula: "1) Taklif: Would you like + [a/an/some + ot] / [to + V1]...?  |  Xohish: Ega + would like ('d like) + [ot / to + V1]  ||  2) Iltimos: Could you / Would you + V1 + ..., please?  ||  3) Yordam taklifi: Shall I / Can I + V1...?",
    compare: "O'zbek tilida «Xohlaysizmi?» yoki «...ib yuboraymi?» deb bitta shaklda ifodalaymiz. Ingliz tilida esa 'Do you want coffee?' to'g'ridan-to'g'ri, oddiy savol bo'lsa, 'Would you like some coffee?' mehmonnavoz, madaniyatli va tabiiy taklifdir. Shuningdek, 'I like coffee' = Men umuman qahvani yaxshi ko'raman (odat), lekin 'I'd like some coffee' = Men hozir biror qahva ichishni xohlayman (istak).",
    exceptions: [
      { word: "'Would like' dan keyin fe'l kelsa, DOIM 'to + V1' ishlatiladi!", sound: "Would you like to go for a walk? / I'd like to speak with him. ('Would you like go' yoki 'I'd like going' XATO!).", note: "Agar fe'l emas, ot kelsa 'to' qo'yilmaydi: 'Would you like some water?'" },
      { word: "'I like...' vs 'I'd like...' ma'nosi farqi", sound: "I like apples (umuman olmani yaxshi ko'raman).  |  I'd like an apple, please (hozir bitta olma yegim kelyapti).", note: "'I'd like' = 'I would like' — o'zbek tilidagi «...gim kelyapti / xohlardim» ma'nosiga juda yaqin." },
      { word: "Taklifda 'some' ishlatiladi, 'any' emas!", sound: "Would you like some tea? ('Would you like any tea?' — taklifda 'some' tabiiyroq).", note: "Garchi bu savol gap bo'lsa ham, biror narsa taklif qilganda 'some' qo'llash tabiiy." },
      { word: "'Shall I...?' ko'proq o'z yordamingizni taklif qilishda, 'Shall we...?' esa birgalikda biror ish qilishda!", sound: "Shall I make some tea? (Men tayyorlaymi?)  |  Shall we start now? (Boshlaymizmi?).", note: "Boshqadan iltimos qilishda 'Shall you...?' ISHLATILMAYDI — 'Could you...?' yoki 'Would you...?' ishlating." }
    ],
    examples: [
      { en: "Would you like a cup of tea or coffee? — A cup of tea, please.", uz: "Bir piyola choy yoki qahva xohlaysizmi? — Bir piyola choy, iltimos." },
      { en: "Would you like to join us for dinner tonight?", uz: "Bugun kechqurun kechki ovqatga bizga qo'shilishni xohlaysizmi?" },
      { en: "I'd like to book a table for two people, please.", uz: "Ikki kishilik stol band qilmoqchi edim, iltimos." },
      { en: "Could you pass me the salt, please?", uz: "Menga tuzdonni uzatib yubora olasizmi, iltimos?" },
      { en: "Would you mind opening the window? (B1 ko'prik — o'rniga: Could you open the window?)", uz: "Derazani ochib yubora olasizmi?" },
      { en: "Shall I help you with those heavy bags?", uz: "U og'ir sumkalarni ko'tarishda sizga yordam beraymi?" },
      { en: "Can I carry this box for you? — Oh, thank you, that's very kind.", uz: "Bu qutini siz uchun ko'tarib beraymi? — Voy, rahmat, juda mehribonsiz." }
    ],
    mistake: { wrong: "Would you like go with us? / I like a glass of water, please (hozirgi istakda). / Shall you help me? / Would you like any coffee?", right: "Would you like to go with us? / I'd like a glass of water, please. / Could you help me? (yoki Can you help me?) / Would you like some coffee?", note: "'would like + fe'l' da 'to' qo'ying; hozirgi istak uchun 'I'd like' deng; boshqadan yordam so'rashda 'Shall you' emas 'Could you / Can you' ishlating." },
    exercises: [
      { uz: "Bir stakan suv xohlaysizmi?", answers: ["Would you like a glass of water?", "Would you like some water?"], hint: "Would you like + a glass of water?" },
      { uz: "Menga bu vazifada yordam bera olasizmi, iltimos?", answers: ["Could you help me with this task, please?", "Can you help me with this task, please?", "Could you help me with this, please?"], hint: "Could you + help me with...?" },
      { uz: "Men chipta sotib olmoqchi edim (xohlayman).", answers: ["I'd like to buy a ticket.", "I would like to buy a ticket."], hint: "I'd like + to + buy a ticket" },
      { uz: "Eshikni yopib yuboraymi?", answers: ["Shall I close the door?", "Can I close the door?", "Shall I shut the door?"], hint: "o'z yordamini taklif qilish -> Shall I + close/shut the door?" },
      { uz: "Biz bilan parkka borishni xohlaysizmi?", answers: ["Would you like to go to the park with us?", "Would you like to come to the park with us?"], hint: "Would you like + to go/come to the park with us?" }
    ]
  },
  {
    id: "a2-so-am-i-neither-do-i-short-replies", level: "A2", title: "So Am I / Neither Do I & Short Replies (Too/Either, Have You?/Don't You?)", uz: "Qisqa javoblar va fikrga qo'shilish: So am I / Neither do I, too / either va Have you? / Don't you?",
    situation: "Siz suhbatdoshning gapiga qisqa munosabat bildiryapsiz, uning fikriga qo'shilyapsiz yoki aytilgan yangilikka hayron bo'lib qisqa javob qaytarayapsiz: «Men charchadim. — Men ham! Men ertaga bormayman. — Men ham bormayman. U kecha ko'chib ketdi. — Rostdanmi?»",
    rule: "Jonli ingliz nutqida to'liq gapni qaytarish o'rniga qisqa javoblar va mos keladigan yordamchi fe'l ishlatiladi: 1) DARAK GAPGA QO'SHILISH («Men ham»): 'So + yordamchi fe'l + Ega' ('So am I', 'So do I', 'So can she') yoki gap oxirida 'Ega + yordamchi fe'l + too' ('I do too'). 2) INKOR GAPGA QO'SHILISH («Men ham emas»): 'Neither + yordamchi fe'l + Ega' ('Neither am I', 'Neither do I', 'Neither can he') yoki gap oxirida 'Ega + inkor yordamchi fe'l + either' ('I don't either'). 3) QISQA MUNOSABAT / HAYRAT ('Have you? / Did he? / Don't you?'): suhbatdosh aytgan gapning zamoni va shaxsiga mos yordamchi fe'l bilan qisqa savol berish ('I've lost my keys. — Have you?').",
    formula: "1) Darak qo'shilish: So + [am/is/are/do/does/did/have/has/can/will] + Ega  |  Ega + [yordamchi] + too  ||  2) Inkor qo'shilish: Neither + [ijobiy yordamchi] + Ega  |  Ega + [inkor yordamchi] + either  ||  3) Qisqa munosabat: [Yordamchi] + Ega? (darakka -> darak savol; inkorga -> inkor savol)",
    compare: "O'zbek tilida darak gapga ham, inkor gapga ham ko'pincha bitta «Men ham» deb javob beramiz («Men o'qiman — Men ham»; «Men bormayman — Men ham»). Ingliz tilida esa darak gapga 'So do I / ...too', inkor gapga esa 'Neither do I / ...don't either' deb javob berish shart! 'Neither' so'zining o'zi inkor bo'lgani uchun uning yonidagi yordamchi fe'l IJOBIY shaklda turadi ('Neither do I', 'Neither do I' emas 'Neither don't I').",
    exceptions: [
      { word: "'Neither' kelgan gapda yordamchi fe'l IJOBIY bo'ladi!", sound: "I don't like coffee. — Neither do I. / I don't either. ('Neither don't I' QAT'IYAN XATO — ikkita inkor bitta joyda kelmaydi!).", note: "Agar gap oxirida 'either' ishlatsangiz, yordamchi fe'l inkor bo'ladi: 'I don't either'." },
      { word: "Yordamchi fe'l avvalgi gapning ZAMONI va FE'LIGA mos bo'lishi shart!", sound: "I am tired. — So am I. (to be)  |  I work late. — So do I. (Present Simple)  |  I went there. — So did I. (Past Simple)  |  I have seen it. — So have I. (Present Perfect).", note: "Avvalgi gapda 'am/was/have/can' bo'lsa o'shani oling; oddiy fe'l bo'lsa 'do/does/did' qo'ying." },
      { word: "'Me too' og'zaki nutqda ko'p ishlatiladi, lekin imtihon/grammatikada 'So + Aux + I'!", sound: "Og'zaki: Me too.  |  Grammatik / Rasmiy: So do I. / So am I. (Inkor uchun 'Me neither' ham og'zaki nutqda uchraydi, lekin 'Neither do I' eng to'g'ri shakl).", note: "Mashqlarda har doim avvalgi gapdagi fe'lga qarab 'So am I / So do I / Neither do I' yozing." },
      { word: "Qisqa javoblarda ('Have you? / Don't you?') ishora qarama-qarshi bo'lmaydi", sound: "I have a new car. — Have you? (darak -> darak savol).  |  I don't eat meat. — Don't you? (inkor -> inkor savol).", note: "Bu savollar haqiqiy savol emas, balki «Rostdanmi? / Shunaqami?» ma'nosidagi qiziqish va munosabat ifodasidir." }
    ],
    examples: [
      { en: "I'm hungry. — So am I. (or: I am too.)", uz: "Qornim ochdi. — Meniki ham. (yoki: Meniki ham ochdi.)" },
      { en: "I love reading books. — So do I.", uz: "Men kitob o'qishni yaxshi ko'raman. — Men ham." },
      { en: "She can speak English well. — So can my brother.", uz: "U ingliz tilida yaxshi gapira oladi. — Ukam ham shunday." },
      { en: "I don't watch TV in the morning. — Neither do I. (or: I don't either.)", uz: "Men ertalab televizor ko'rmayman. — Men ham ko'rmayman." },
      { en: "He hasn't finished his homework yet. — Neither have I.", uz: "U hali uy vazifasini tugatmagan. — Men ham tugatganim yo'q." },
      { en: "We didn't go to the party yesterday. — We didn't either.", uz: "Biz kecha ziyofatga bormadik. — Biz ham bormadik." },
      { en: "I have lived in Tashkent for five years. — Have you? That's interesting.", uz: "Men Toshkentda besh yildan beri yashayman. — Rostdanmi? Qiziq ekan." },
      { en: "I don't drink tea. — Don't you? Why not?", uz: "Men choy ichmayman. — Shunaqami? Nega?" }
    ],
    mistake: { wrong: "I don't like fish. — So do I (inkor gapga). / I don't like fish. — Neither don't I. / I am ready. — So do I. / I went there. — So I did (savol tartibida emas).", right: "I don't like fish. — Neither do I. / I don't like fish. — Neither do I (yoki I don't either). / I am ready. — So am I. / I went there. — So did I.", note: "Inkor gapga 'Neither' yoki 'either' ishlating; 'Neither' bilan inkor fe'l qo'ymang; 'So/Neither' dan keyin yordamchi fe'lni egadan oldinga chiqaring ('So did I')." },
    exercises: [
      { uz: "Men kechqurun ishlashni yaxshi ko'raman. — Men ham.", answers: ["I like working in the evening. — So do I.", "I enjoy working in the evening. — So do I.", "So do I."], hint: "work -> Present Simple -> So do I" },
      { uz: "Men erta turishni yoqtirmayman. — Men ham yoqtirmayman.", answers: ["I don't like waking up early. — Neither do I.", "I don't like getting up early. — Neither do I.", "Neither do I.", "I don't either."], hint: "inkor gapga qo'shilish -> Neither do I / I don't either" },
      { uz: "Men charchadim. — Men ham charchadim.", answers: ["I am tired. — So am I.", "I'm tired. — So am I.", "So am I.", "I am too."], hint: "am tired -> to be -> So am I / I am too" },
      { uz: "U (o'g'il bola) kecha kelmadi. — Men ham kelmadim.", answers: ["He didn't come yesterday. — Neither did I.", "He didn't come yesterday. — I didn't either.", "Neither did I.", "I didn't either."], hint: "didn't come (Past Simple inkor) -> Neither did I" },
      { uz: "Men yangi ish boshladim. — Rostdanmi?", answers: ["I have started a new job. — Have you?", "I've started a new job. — Have you?", "Have you?"], hint: "have started -> qisqa hayrat savoli -> Have you?" }
    ]
  },
  {
    id: "a2-subject-object-questions-prepositions-at-end", level: "A2", title: "Subject vs Object Questions & Prepositions at the End", uz: "Ega va To'ldiruvchi savollari hamda gap oxiridagi predloglar: Who saw you? vs Who did you see?, What are you looking for?",
    situation: "Siz biror voqeada KIM harakatni bajarganini, KIM ustida harakat bajarilganini yoki ODAMLAR NIMAGA QARAYOTGANINI / NIMA IZLASHAYOTGANINI aniqlayapsiz: «Sizni kim ko'rdi? Siz kimni ko'rdingiz? Siz nimani qidiryapsiz? U kim bilan gaplashyapti?»",
    rule: "Oddiy savollarda yordamchi fe'l ('do/does/did/is/are') egadan oldinga chiqadi. Lekin 'Who' yoki 'What' gapning EGA (harakatni bajaruvchi) o'rnida kelsa, 'do/does/did' ISHLATILMAYDI va fe'l oddiy darak gapdagi kabi qoladi ('Who called you?', 'What happened?'). Agar 'Who/What' TO'LDIRUVCHI (harakatni qabul qiluvchi) o'rnida kelsa, odatdagi savol tartibi ('did / do / does + ega + V1') ishlatiladi ('Who did you call?'). Shuningdek, fe'l yoki sifat bilan birga keladigan predlog ('for', 'to', 'at', 'about', 'with') savolda ko'pincha GAPNING ENG OXIRIDA qoladi ('What are you waiting for?', 'Who is she talking to?').",
    formula: "1) Ega savoli (do/did YO'Q!): Who / What + Fe'l (Present: -s / Past: V2/-ed) + ...?  ||  2) To'ldiruvchi savoli: Who / What + do/does/did + Ega + V1 + ...?  ||  3) Predlog oxirida: What / Who + [yordamchi] + Ega + Fe'l + ... + [preposition]?",
    compare: "O'zbek tilida «Sizni kim ko'rdi?» (ega: kim?) va «Siz kimni ko'rdingiz?» (to'ldiruvchi: kimni?) so'z tartibida unchalik katta farq qilmaydi. Ingliz tilida esa 'Who saw you?' ('kim' = ega -> 'did' yo'q, fe'l 'saw') va 'Who did you see?' ('kimni' = to'ldiruvchi -> 'did you see') mutlaqo ikki xil qolip! Xuddi shunday, «U kim bilan gaplashyapti?» gapida 'with' so'zini 'Who' oldiga olib o'tmasdan ('With who...' emas), oxirida 'Who is she talking to/with?' deb qo'yish tabiiy.",
    exceptions: [
      { word: "Ega savolida (Who/What + fe'l) 'did / do / does' QO'YILMAYDI!", sound: "Who broke the window? ('Who did break the window?' XATO!).  |  What happened? ('What did happen?' XATO!).", note: "Agar 'Who/What' harakatni o'zi bajargan bo'lsa, yordamchi fe'l ishlatilmaydi." },
      { word: "Hozirgi zamon ega savolida birlik fe'l (-s) ishlatiladi!", sound: "Who speaks English here? ('Who speak English here?' — 'Who' grammatik jihatdan birlik deb qaraladi).", note: "O'tgan zamonda esa 'Who came yesterday?' (barcha shaxslar uchun bitta 'came')." },
      { word: "Predlog odatda savolning ENG OXIRIDA keladi!", sound: "What are you looking for? / Who are you listening to? / What is the film about? ('For what are you looking?' — juda rasmiy yoki g'alati).", note: "Fe'l yoki sifatning o'z predlogini ('look for', 'listen to', 'talk about', 'good at') gap oxirida unutmang!" },
      { word: "'What is ... like?' (Qanday? / Qanaqa?) — 'like' predlog, 'yoqtirmoq' fe'li emas!", sound: "What is the weather like today? (Bugun ob-havo qanday?)  |  What was the exam like? (Imtihon qanaqa o'tdi?).", note: "Bu savolda 'like' o'xshashlik/holatni so'raydi — javobda 'like' qo'yilmaydi ('It's sunny and warm')." }
    ],
    examples: [
      { en: "Who saw you at the station? — Ali saw me.", uz: "Sizni bekatda kim ko'rdi? — Ali meni ko'rdi." },
      { en: "Who did you see at the station? — I saw Ali and Dilshod.", uz: "Siz bekatda kimni ko'rdingiz? — Men Ali va Dilshodni ko'rdim." },
      { en: "What happened yesterday evening?", uz: "Kecha kechqurun nima sodir bo'ldi?" },
      { en: "What did you buy at the market?", uz: "Bozordan nima sotib oldingiz?" },
      { en: "What are you looking for? — I'm looking for my glasses.", uz: "Nimani qidiryapsiz? — Ko'zoynagimni qidiryapman." },
      { en: "Who is she talking to on the phone?", uz: "U telefonda kim bilan gaplashyapti?" },
      { en: "What is your new teacher like? — She is very kind and patient.", uz: "Yangi o'qituvchingiz qanday? — U juda mehribon va sabrli." },
      { en: "Which room are you staying in?", uz: "Siz qaysi xonada qolyapsiz?" }
    ],
    mistake: { wrong: "Who did call you? / What did happen? / Who you did see? / What are you looking? (predlogsiz). / What is she like? — She likes tea.", right: "Who called you? / What happened? / Who did you see? / What are you looking for? / What is she like? — She is very friendly.", note: "Ega savolida 'did' qo'ymang; to'ldiruvchi savolida 'did + ega + V1' tartibini saqlang; 'look for' predlogini tushirib qoldirmang; 'What is she like?' fe'lni emas, xarakterni so'raydi." },
    exercises: [
      { uz: "Sizga kim yordam berdi?", answers: ["Who helped you?"], hint: "ega savoli (kim yordam berdi? -> 'did' yo'q) -> Who + helped + you?" },
      { uz: "Siz kimga yordam berdingiz?", answers: ["Who did you help?"], hint: "to'ldiruvchi savoli -> Who + did + you + help?" },
      { uz: "Siz nimani kutyapsiz?", answers: ["What are you waiting for?"], hint: "wait for (kutmoq) -> oxirida 'for' qoladi" },
      { uz: "U (qiz bola) kim haqida gapiryapti?", answers: ["Who is she talking about?", "Who is she speaking about?"], hint: "talk about -> oxirida 'about' qoladi" },
      { uz: "Yangi telefon qanaqa (qanday)?", answers: ["What is the new phone like?", "What's the new phone like?"], hint: "What is + [narsa] + like?" }
    ]
  },
  {
    id: "a2-indirect-questions", level: "A2", title: "Indirect Questions (Do You Know Where...? / Could You Tell Me...?)", uz: "Bilvosita savollar: Do you know where...? / Could you tell me...? (savol ichida darak gap tartibi)",
    situation: "Siz notanish odamdan, o'qituvchidan yoki hamkasbingizdan muloyim va yumshoq ohangda biror narsani so'rayapsiz: «Bekat qayerdaligini bilasizmi? Poyezd qachon kelishini ayta olasizmi? Uning ismi nimaligini bilmayman.»",
    rule: "To'g'ridan-to'g'ri savolda ('Where is the station?', 'When does the train arrive?') yordamchi fe'l egadan oldinga chiqadi. Lekin savolni 'Do you know...?', 'Could you tell me...?', 'Can you tell me...?' kabi kirish qism bilan boshlasak, IKkinchi qismda so'z tartibi DARAK GAP TARTIBIGA (Ega + Fe'l) qaytadi! Ya'ni 'where is the station?' emas, 'where the station is' deyiladi; Present/Past Simple da esa 'do / does / did' TUSHIB QOLADI ('When does he leave?' -> 'Do you know when he leaves?'). Agar savolda so'roq so'zi (where, when, what, why, how) bo'lmasa ('Is he at home?'), bilvosita savolda 'if' yoki 'whether' ishlatiladi ('Do you know if he is at home?').",
    formula: "1) So'roq so'zi bilan: Do you know / Could you tell me + [where/when/what/why/how] + Ega + Fe'l (darak tartibda!)?  ||  2) 'Yes/No' savolda: Do you know / Can you tell me + IF/WHETHER + Ega + Fe'l?",
    compare: "O'zbek tilida «Bekat qayerda?» va «Bekat qayerdaligini bilasizmi?» gaplarida «bekat» va «qayerda» so'zlarining o'rni deyarli o'zgarmaydi. Ingliz tilida esa ko'pchilik o'quvchilar 'Do you know where is the bank?' deb xato qiladi, chunki ichki savolni ham to'g'ridan-to'g'ri savoldek tuzishadi. Kirish qismi ('Do you know...?') allaqachon savol shaklida turibdi — shuning uchun davomi darak gap tartibida ('where the bank is') bo'lishi shart!",
    exceptions: [
      { word: "Ichki qismda 'is / are / was / were' EGADAN KEYIN keladi!", sound: "To'g'ri: Do you know where the post office is?  |  XATO: 'Do you know where is the post office?'", note: "Savol belgisi oxirida turadi, lekin 'the post office' egasidan keyin 'is' keladi." },
      { word: "Ichki qismda 'do / does / did' ISHLATILMAYDI — fe'l o'z zamoniga qaytadi!", sound: "What time does the lesson start? -> Could you tell me what time the lesson starts? ('what time does the lesson start' XATO!).  |  Where did she go? -> Do you know where she went? ('where did she go' XATO!).", note: "'Does' dagi '-s' asosiy fe'lga ('starts'), 'did' esa o'tgan zamon shakliga ('went') o'tadi." },
      { word: "So'roq so'zsiz ('Yes/No') savollarda 'IF' qo'shing!", sound: "Does he speak English? -> Do you know IF he speaks English?  |  Are they ready? -> Can you tell me IF they are ready?", note: "O'zbekcha «...mi?» qo'shimchasining o'rniga bilvosita savolda 'if' (yoki 'whether') ishlatiladi." },
      { word: "Kirish iborasi 'I don't know...' bo'lsa, oxirida nuqta (.) qo'yiladi!", sound: "I don't know where he lives. (Savol emas, darak gap — oxirida nuqta!).", note: "Faqat gapni 'Do you know...?' yoki 'Could you tell me...?' bilan boshlagandagina oxirida '?' qo'yiladi." }
    ],
    examples: [
      { en: "Excuse me, do you know where the nearest bank is?", uz: "Kechirasiz, eng yaqin bank qayerdaligini bilasizmi?" },
      { en: "Could you tell me what time the bus leaves?", uz: "Avtobus soat nechada jo'nashini ayta olasizmi?" },
      { en: "Do you know why Akmal is late today?", uz: "Akmal bugun nega kech qolayotganini bilasizmi?" },
      { en: "Can you tell me how much this book costs?", uz: "Bu kitob qancha turishini ayta olasizmi?" },
      { en: "Do you know where they went yesterday?", uz: "Ular kecha qayerga borganini bilasizmi?" },
      { en: "Could you tell me if the shop is open on Sunday?", uz: "Do'kon yakshanba kuni ochiq-ochiq emasligini ayta olasizmi?" },
      { en: "I don't know if she has finished her work yet.", uz: "U ishini hali tugatgan-tugatmaganini bilmayman." },
      { en: "Do you know who lives in that house?", uz: "O'sha uyda kim yashashini bilasizmi?" }
    ],
    mistake: { wrong: "Do you know where is the station? / Could you tell me what time does the film start? / Do you know where did she go? / Do you know is he at home?", right: "Do you know where the station is? / Could you tell me what time the film starts? / Do you know where she went? / Do you know if he is at home?", note: "Bilvosita savolda egadan keyin fe'l qo'ying; 'does/did' ni olib tashlab, fe'lni 'starts/went' ga o'zgartiring; 'Yes/No' savolda 'if' ishlating." },
    exercises: [
      { uz: "Poyezd qachon kelishini bilasizmi?", answers: ["Do you know when the train arrives?", "Do you know what time the train arrives?"], hint: "Do you know + when + the train + arrives ('does' tushadi)" },
      { uz: "Menga eng yaqin dorixona qayerdaligini ayta olasizmi?", answers: ["Could you tell me where the nearest pharmacy is?", "Can you tell me where the nearest chemist's is?", "Could you tell me where the nearest chemist is?"], hint: "Could you tell me + where + the nearest pharmacy + is?" },
      { uz: "U (o'g'il bola) nega kelmaganini bilmayman.", answers: ["I don't know why he didn't come.", "I don't know why he hasn't come."], hint: "I don't know + why + he + didn't come (oxirida nuqta)" },
      { uz: "Ular uyda bor-yo'qligini bilasizmi?", answers: ["Do you know if they are at home?", "Do you know whether they are at home?"], hint: "Do you know + if + they + are + at home?" },
      { uz: "U (qiz bola) qayerda ishlashini ayta olasizmi?", answers: ["Could you tell me where she works?", "Can you tell me where she works?"], hint: "Could you tell me + where + she + works ('does' tushadi)" }
    ]
  },
  {
    id: "a2-verb-patterns-want-someone-to-purpose", level: "A2", title: "Verb Patterns: Want Someone to Do & Purpose (To + V1)", uz: "Fe'l qoliplari: Birovdan biror ishni xohlash/so'rash (want someone to do) va Maqsad infinitivi (to + V1)",
    situation: "Siz biror ishni NIMA MAQSADDA qilganingizni yoki boshqa odamdan biror narsani QILISHINI xohlashingizni/so'rayotganingizni aytyapsiz: «Men yangi kitob sotib olish uchun do'konga bordim. Men sizning darsga o'z vaqtida kelishingizni xohlayman.»",
    rule: "A2 bosqichida ikkita juda muhim infinitiv ('to + V1') qolipini mustahkam o'zlashtirish kerak: 1) MAQSAD INFINITIVI ('to + V1' = «...ish uchun»): biror harakatni nima maqsadda bajarganimizni aytish uchun fe'ldan keyin to'g'ridan-to'g'ri 'to + V1' ishlatiladi ('I went to the shop to buy bread' — «non sotib olish uchun» ma'nosida 'for buying' emas, 'to buy' qo'llanadi). 2) 'WANT / ASK / TELL + SHAXS + TO + V1': boshqa birovning biror ishni bajarishini xohlash ('I want you to listen'), so'rash ('She asked me to help') yoki aytish/buyurish ('The teacher told us to open our books') uchun 'fe'l + shaxs (me/him/her/us/them/ism) + to + V1' qolipi ishlatiladi.",
    formula: "1) Maqsad: Ega + Fe'l + ... + TO + V1 (I came here to learn)  ||  2) Xohish/So'rov/Buyruq: Ega + want/ask/tell + [shaxs/ob'ekt olmosh] + TO + V1  ||  3) Inkor: ... + NOT TO + V1 (She told me not to be late)",
    compare: "O'zbek tilida maqsadni bildirish uchun «...ish uchun» deb qo'shamiz («olish uchun», «o'rganish uchun»). Ingliz tilida «uchun» so'zi ko'pincha 'for' deb o'ylab xato qilinadi ('I went to buy' o'rniga 'I went for buy' yoki 'I went for to buy' deyiladi). Maqsad fe'l bilan ifodalansa, har doim 'to + V1' ('to buy', 'to study', 'to rest') ishlatiladi; 'for' esa faqat OT bilan keladi ('for a walk', 'for lunch').",
    exceptions: [
      { word: "Maqsad fe'li oldidan 'FOR' qo'yilmaydi — faqat 'TO + V1'!", sound: "I went to the bank to get some money. ('I went to get...' to'g'ri; 'I went for get' yoki 'I went for to get' QAT'IYAN XATO!).", note: "Agar keyingi so'z ot bo'lsa 'for' ishlating: 'I went to the shop for some bread'." },
      { word: "Inkor infinitivda 'NOT' so'zi 'TO' dan OLDIN turadi!", sound: "He told me NOT to wait for him. / I asked her NOT to tell anyone. ('He told me to not wait' ga qaraganda 'not to wait' standart va tabiiy).", note: "Ikkita 'to' yonma-yon kelmasligi uchun 'not to + V1' tartibini saqlang." },
      { word: "'Want + shaxs + to + V1' vs 'Want + to + V1' farqi", sound: "I want to go home (o'zim uyga borishni xohlayman).  |  I want you to go home (sen uyga borishingni xohlayman).", note: "Agar xohish o'zingizga tegishli bo'lsa shaxs qo'yilmaydi; boshqa odamga tegishli bo'lsa o'rtada shaxs/olmosh ('you', 'him', 'her', 'them') turadi." },
      { word: "'Tell' dan keyin ALBATTA kimga aytilayotgani (shaxs) keladi!", sound: "She told me to wait. ('She told to wait' XATO!).  |  'Ask' da esa shaxs ham, shaxssiz ham bo'lishi mumkin: 'I asked to leave' yoki 'I asked him to leave'.", note: "'Tell someone to do something' qolipida ob'ekt ('me/him/us') tushib qolmasligi shart." }
    ],
    examples: [
      { en: "I called Akmal to invite him to my birthday.", uz: "Men Akmalga tug'ilgan kunimga taklif qilish uchun qo'ng'iroq qildim." },
      { en: "She turned on the radio to listen to the news.", uz: "U yangiliklarni eshitish uchun radioni yoqdi." },
      { en: "We stopped at a cafe to have a cup of coffee.", uz: "Biz bir piyola qahva ichish uchun kafeda to'xtadik." },
      { en: "I want you to be honest with me.", uz: "Men sizning menga nisbatan halol bo'lishingizni xohlayman." },
      { en: "My parents want me to study computer science.", uz: "Ota-onam kompyuter fanini o'rganishimni xohlashadi." },
      { en: "The doctor told him not to drink cold water.", uz: "Shifokor unga sovuq suv ichmaslikni aytdi." },
      { en: "She asked me to help her with the project.", uz: "U mendan loyihada unga yordam berishimni so'radi." }
    ],
    mistake: { wrong: "I went to the store for buy milk. / She told to close the door. / I want that you come. / He asked me to not be late.", right: "I went to the store to buy milk. / She told me to close the door. / I want you to come. / He asked me not to be late.", note: "Maqsad uchun 'to + V1' ishlating; 'tell' dan keyin 'me/him/us' qo'ying; 'want that you...' emas 'want you to...' deng; inkorda 'not to' qo'llang." },
    exercises: [
      { uz: "Men yangi telefon sotib olish uchun pul yig'yapman.", answers: ["I am saving money to buy a new phone.", "I'm saving money to buy a new phone.", "I am saving up to buy a new phone."], hint: "maqsad -> to buy a new phone" },
      { uz: "Men sizning bu mashqni diqqat bilan bajarishingizni xohlayman.", answers: ["I want you to do this exercise carefully.", "I want you to complete this exercise carefully."], hint: "I want + you + to do..." },
      { uz: "U (qiz bola) mendan eshikni yopishni so'radi.", answers: ["She asked me to close the door.", "She asked me to shut the door."], hint: "She + asked + me + to close/shut the door" },
      { uz: "O'qituvchi bizga kech qolmaslikni aytdi.", answers: ["The teacher told us not to be late.", "The teacher told us not to arrive late."], hint: "told + us + not to + be/arrive late" },
      { uz: "U (o'g'il bola) ingliz tilini mashq qilish uchun BBC eshitadi.", answers: ["He listens to BBC to practice his English.", "He listens to the BBC to practice English.", "He listens to BBC to practise English."], hint: "maqsad -> to practice/practise..." }
    ]
  },
  {
    id: "a2-everyday-verbs-do-make-get", level: "A2", title: "Everyday Verbs: Do vs Make & Uses of Get", uz: "Kundalik fe'llar: Do va Make farqi hamda Get fe'lining asosiy ma'nolari",
    situation: "Siz kundalik ishlaringiz, qarorlaringiz va holat o'zgarishlaringiz haqida tabiiy gapiryapsiz: «Men uy vazifasini qilyapman, keyin esa qaror qabul qilaman. Uyga erta yetib borishim kerak va kun soviyapti.»",
    rule: "Ingliz tilida uchta sermahsul fe'l — DO, MAKE va GET — juda ko'p tayyor birikmalarda uchraydi: 1) DO — ish, vazifa, mashq yoki umumiy faoliyatni bajarish ('do homework', 'do housework', 'do exercise', 'do a job', 'do well/badly'). 2) MAKE — yangi narsa yaratish, tayyorlash, ishlab chiqarish yoki natija/qaror chiqarish ('make a mistake', 'make a decision', 'make tea/dinner', 'make money', 'make a plan'). 3) GET — kontekstga qarab «olmoq/qo'lga kiritmoq» ('get a message', 'get a job'), «yetib bormoq» ('get home', 'get to school') yoki «o'zgarib/bo'lib qolmoq» ('get tired', 'get cold', 'get dark') ma'nolarini beradi.",
    formula: "1) DO: do + homework / work / sport / exercise / nothing / the dishes  ||  2) MAKE: make + a mistake / a decision / a plan / money / tea / coffee / noise  ||  3) GET: get + [ot = olmoq]  |  get + [joy = yetib bormoq]  |  get + [sifat = bo'lib qolmoq: get + adj]",
    compare: "O'zbek tilida «xato qilmoq», «uy vazifasini qilmoq», «choy qilmoq» va «charchab qolmoq» gaplarining hammasida «qilmoq» yoki «bo'lmoq» so'zlari kelaveradi. Ingliz tilida esa 'make a mistake' ('do a mistake' emas), 'do homework' ('make homework' emas), 'get tired' ('be tired' o'rniga o'zgarish jarayoni) kabi tayyor birikmalar (collocations) saqlanadi.",
    exceptions: [
      { word: "'Make a mistake' va 'Make a decision' — DOIM 'MAKE'!", sound: "I made a mistake. / We need to make a decision. ('I did a mistake' yoki 'do a decision' QAT'IYAN XATO!).", note: "Xato qilish va qaror chiqarish ingliz tilida har doim 'make' bilan aytiladi." },
      { word: "'Do homework / Do housework' — DOIM 'DO'!", sound: "She does her homework in the evening. ('makes homework' XATO!).  |  'Make the bed' esa istisno — yotoqni yig'ishtirish 'make' bilan keladi!", note: "Ko'pchilik uy ishlari 'do' bilan kelsa-da, 'make the bed' (o'rin-ko'rpani yig'ishtirish) 'make' bilan ishlatiladi." },
      { word: "'Get home' oldida 'TO' qo'yilmaydi!", sound: "I got home late yesterday. ('I got to home' XATO!).  |  Boshqa joylar uchun esa 'get to': 'I got to the station on time'.", note: "'Home', 'here' va 'there' so'zlaridan oldin 'to' ishlatilmaydi." },
      { word: "'Get + Sifat' holatning O'ZGARISHINI bildiradi!", sound: "It's getting cold (havo soviyapti — o'zgarish).  |  It is cold (havo sovuq — holat).  |  I got angry (jahlim chiqdi).", note: "Sifat oldidan 'get' qo'ysangiz, «...bo'lib qolmoq» jarayoni ifodalanadi." }
    ],
    examples: [
      { en: "I always do my homework before I watch TV.", uz: "Men televizor ko'rishdan oldin har doim uy vazifamni qilaman." },
      { en: "Everyone makes mistakes when they learn a new language.", uz: "Yangi til o'rganayotganda hamma xato qiladi." },
      { en: "Can you make a cup of tea for me, please?", uz: "Menga bir piyola choy damlab (tayyorlab) bera olasizmi, iltimos?" },
      { en: "It's important to make a plan before you start.", uz: "Boshlashdan oldin reja tuzish muhim." },
      { en: "What time did you get home last night?", uz: "Kecha kechqurun soat nechada uyga yetib keldingiz?" },
      { en: "I got an email from my teacher this morning.", uz: "Bugun ertalab o'qituvchimdan elektron xat oldim." },
      { en: "Put on your coat — it's getting cold outside.", uz: "Paltoyingizni kiyib oling — tashqarida havo soviyapti." },
      { en: "He worked hard and got tired after two hours.", uz: "U qattiq ishladi va ikki soatdan keyin charchab qoldi." }
    ],
    mistake: { wrong: "I did a mistake in the test. / She makes her homework every day. / I got to home at 8 pm. / I am getting tired -> I am getting tired (holat emas, jarayon) / It's get cold.", right: "I made a mistake in the test. / She does her homework every day. / I got home at 8 pm. / It's getting cold.", note: "'mistake' bilan 'make', 'homework' bilan 'do', 'home' bilan 'to' siz 'get', jarayon uchun esa 'get + adjective' ('getting cold') ishlating." },
    exercises: [
      { uz: "Men testda ikkita xato qildim.", answers: ["I made two mistakes in the test.", "I made two mistakes on the test."], hint: "make + two mistakes" },
      { uz: "U (qiz bola) har kuni kechqurun uy vazifasini qiladi.", answers: ["She does her homework every evening.", "She does her homework every night."], hint: "do + her homework" },
      { uz: "Biz kecha soat 9 da uyga yetib keldik.", answers: ["We got home at 9 o'clock yesterday.", "We got home at nine yesterday.", "We got home at 9 yesterday."], hint: "got home ('to' siz)" },
      { uz: "Qorong'i tushyapti (qorong'ilashyapti) — uyga qaytaylik.", answers: ["It is getting dark — let's go home.", "It's getting dark; let's go home.", "It's getting dark, let's go home."], hint: "get + dark -> getting dark" },
      { uz: "Men bugun ertalab undan xabar oldim.", answers: ["I got a message from him this morning.", "I got a message from her this morning."], hint: "get + a message from..." }
    ]
  },
  {
    id: "a2-reported-speech-basics", level: "A2", title: "Reported Speech Basics: She Said That... & He Told Me That...", uz: "O'zlashtirma gap asoslari: She said (that)... va He told me (that)...",
    situation: "Siz boshqa odam aytgan gapni uchinchi shaxsga yetkazayapsiz: «Ali: 'Men charchadim.' -> Ali charchaganini aytdi. Nilufar menga: 'Men ertaga kelaman.' -> Nilufar menga ertaga kelishini aytdi.»",
    rule: "Birovning so'zini o'zlashtirib (Reported Speech) yetkazganda ikkita muhim narsaga e'tibor beramiz: 1) SAY vs TELL farqi: 'SAY' dan keyin kimga aytilgani shart emas ('She said she was tired'), agar kimga aytilgani aytilsa 'say to + shaxs' ishlatiladi ('She said to me...'). 'TELL' dan keyin esa DOIM kimga aytilayotgani (ob'ekt: me, him, her, us, them, ism) keladi ('She told me she was tired'). 2) ZAMON SILJISHI (Backshift): gap o'tmishda ('said / told') yetkazilayotganda ichki gap odatda bir pog'ona o'tmishga siljiydi: Present Simple -> Past Simple ('am/is -> was', 'are -> were', 'go -> went'), Present Continuous -> Past Continuous ('am going -> was going'), Will -> Would ('will come -> would come'). 'That' so'zini qo'yish ham, qo'ymaslik ham mumkin.",
    formula: "1) SAY: Ega + said + (that) + o'zgargan gap  |  say to + shaxs  ||  2) TELL: Ega + told + [SHAXS/OB'EKT] + (that) + o'zgargan gap  ||  3) Zamon siljishi: am/is -> was, are -> were, V1/Vs -> V2, will -> would",
    compare: "O'zbek tilida ko'pincha ko'chirma gapning o'zi saqlanadi yoki oxiriga «...dedi / ...aytganini aytdi» qo'shiladi. Ingliz tilida esa 'said' yoki 'told' o'tgan zamonda kelsa, ichki fe'l ham o'tmish zamonga ('is -> was', 'live -> lived', 'will -> would') o'tkaziladi va olmoshlar ('I -> he/she', 'my -> his/her') kontekstga moslanadi.",
    exceptions: [
      { word: "'Tell' dan keyin ALBATTA shaxs (me, him, her, us, them) keladi!", sound: "She told me that she was busy. / He told his friend he would call. ('She told that she was busy' QAT'IYAN XATO!).", note: "Agar kimga aytilgani ko'rsatilmasa, 'told' emas 'said' ishlating: 'She said that she was busy'." },
      { word: "'Said to me' to'g'ri, lekin 'Told to me' XATO!", sound: "To'g'ri: He said to me...  |  To'g'ri: He told me...  |  XATO: 'He told to me...' (tell oldiga/keyiniga 'to' qo'yilmaydi).", note: "Eslab qolish oson: say + to + person, lekin tell + person ('to' siz)." },
      { word: "Olmoshlar va egalik belgilari ('I/my' -> 'he/she/his/her') o'zgaradi!", sound: "Ali: 'I lost my keys.' -> Ali said (that) he had lost his keys / he lost his keys.", note: "Gapirayotgan odamning 'I' va 'my' so'zlari o'zlashtirma gapda uchinchi shaxsga moslashadi." },
      { word: "A2 bosqichida asosiy zanjirni ('is -> was', 'do/does -> did', 'will -> would') mustahkamlang!", sound: "I am tired -> said he was tired.  |  I don't know -> said she didn't know.  |  I will help -> told me he would help.", note: "A2 darajasida murakkab zamon siljishlaridan ko'ra 'say/tell' farqi va 'present -> past / will -> would' siljishiga urg'u bering." }
    ],
    examples: [
      { en: "Tom said (that) he was tired.", uz: "Tom charchaganini aytdi." },
      { en: "Tom told me (that) he was tired.", uz: "Tom menga charchaganini aytdi." },
      { en: "Sarah said (that) she lived in London.", uz: "Sarah Londonda yashashini aytdi." },
      { en: "He told us (that) he would arrive at 7 o'clock.", uz: "U bizga soat 7 da yetib kelishini aytdi." },
      { en: "They said (that) they didn't like the film.", uz: "Ular filmni yoqtirmaganliklarini aytishdi." },
      { en: "She told her mother (that) she was studying for the exam.", uz: "U onasiga imtihonga tayyorlanayotganini aytdi." },
      { en: "My brother said (that) he couldn't come to the meeting.", uz: "Ukam majlisga kela olmasligini aytdi." }
    ],
    mistake: { wrong: "She told that she was happy. / He told to me he was late. / Ali said I am hungry (o'tgan zamonda). / She said me that she would come.", right: "She said (that) she was happy. / He told me (that) he was late. / Ali said (that) he was hungry. / She told me (that) she would come.", note: "'told' dan keyin 'to' qo'ymang va shaxsni tushirib qoldirmang; 'said' bilan 'me' qo'ymang; olmosh va zamonni moslashtiring." },
    exercises: [
      { uz: "U (qiz bola) kasal ekanligini aytdi.", answers: ["She said (that) she was sick.", "She said she was sick.", "She said (that) she was ill.", "She said she was ill."], hint: "She + said + (that) + she + was + sick/ill" },
      { uz: "U (o'g'il bola) menga ertaga qo'ng'iroq qilishini aytdi.", answers: ["He told me (that) he would call tomorrow.", "He told me he would call tomorrow.", "He told me that he'd call tomorrow."], hint: "He + told + me + ... + would call tomorrow" },
      { uz: "Ular ingliz tilini bilmasliklarini aytishdi.", answers: ["They said (that) they didn't know English.", "They said they didn't know English.", "They said (that) they didn't speak English."], hint: "They + said + ... + didn't know/speak English" },
      { uz: "Ali bizga kech qolmasligini aytdi.", answers: ["Ali told us (that) he wouldn't be late.", "Ali told us he wouldn't be late.", "Ali told us that he would not be late."], hint: "Ali + told + us + ... + wouldn't be late" },
      { uz: "Dilnoza do'stiga hozir band ekanligini aytdi.", answers: ["Dilnoza told her friend (that) she was busy then.", "Dilnoza told her friend she was busy at that moment.", "Dilnoza told her friend (that) she was busy."], hint: "told + her friend + ... + she was busy" }
    ]
  },
  {
    id: "a2-phrasal-verbs-basics", level: "A2", title: "Phrasal Verbs Basics: Go On, Turn Off, Look After & Put On", uz: "Frazal fe'llar asoslari: Go on (davom etmoq), Turn off (o'chirmoq), Look after (g'amxo'rlik qilmoq) va Put on (kiymoq)",
    situation: "Siz kundalik nutqda harakatlarni tabiiy va ixcham ifodalayapsiz: «Iltimos, davom eting. Kompyuterni o'chiring. Ukam kichik jiyanimga qarab turadi. Tashqariga chiqishdan oldin kurtkangni kiyib ol.»",
    rule: "Phrasal verb (frazal fe'l) — asosiy fe'l ('go', 'turn', 'look', 'put', 'get', 'sit') va unga qo'shilgan zarracha/predlog ('on', 'off', 'after', 'up', 'down', 'out') birgalikda yangi yoki aniqroq ma'no beradigan fe'l birikmasidir. Ba'zi frazal fe'llar AJRALMAYDI ('look after someone', 'go on'), ba'zilari esa ob'ekt olmosh ('it', 'them') kelganda AJRALADI va olmosh o'rtaga qo'yiladi ('turn it off', 'put it on').",
    formula: "1) Ajralmaydigan: Ega + look after / go on + ...  ||  2) Ajraladigan (olmosh o'rtada): turn + IT/THEM + off  |  put + IT/THEM + on  ||  3) Boshqa keng tarqalganlari: sit down, stand up, wake up, get up, come in, go out",
    compare: "O'zbek tilida «o'chirmoq» yoki «kiymoq» deb bitta fe'l aytamiz. Ingliz tilida esa 'turn off' (chiroq/TV/kompyuter/suvni o'chirmoq) va 'put on' (kiyim/oyoq kiyim/ko'zoynak kiymoq) kabi fe'l + zarracha birikmalari nutqni tabiiy qiladi. Zarrachani ('off', 'on', 'after') o'zgartirib yuborsangiz, ma'no butunlay o'zgaradi ('turn on' = yoqmoq, 'turn off' = o'chirmoq; 'look at' = qaramoq, 'look after' = parvarish qilmoq).",
    exceptions: [
      { word: "Olmosh ('it', 'them') kelganda DOIM o'rtaga qo'ying!", sound: "Turn it off! / Put them on! ('Turn off it' yoki 'Put on them' XATO!).", note: "Agar to'ldiruvchi ot bo'lsa ('the light', 'the TV'), 'turn off the light' ham, 'turn the light off' ham to'g'ri." },
      { word: "'Look after' (qarab turmoq / parvarish qilmoq) AJRALMAYDI!", sound: "She looks after her little brother. ('She looks her little brother after' — A2 darajasida ishlatilmaydi).", note: "'Look at' (qaramoq), 'look for' (qidirmoq) va 'look after' (g'amxo'rlik qilmoq) uchta alohida ma'no!" },
      { word: "'Go on' (davom etmoq) — 'go on + V-ing' (biror ishni davom ettirmoq)", sound: "Please go on reading. / The meeting went on for two hours.", note: "'Go on' ko'pincha to'ldiruvchisiz ('Go on!') yoki 'V-ing' bilan ('go on working') keladi." },
      { word: "Zarracha ('on/off/up/down') noto'g'ri tanlansa, ma'no buziladi!", sound: "Put on your coat (kiymoq)  |  Take off your coat (yechmoq).  |  Turn on the light (yoqmoq)  |  Turn off the light (o'chirmoq).", note: "Qarama-qarshi juftliklarni (on/off, put on/take off, sit down/stand up) juft holda yodlang." }
    ],
    examples: [
      { en: "Please don't stop — go on speaking.", uz: "Iltimos, to'xtamang — gapirishda davom eting." },
      { en: "Don't forget to turn off the computer before you sleep.", uz: "Uxlashdan oldin kompyuterni o'chirishni unutmang." },
      { en: "It's dark in here. Can you turn the light on?", uz: "Bu yer qorong'i ekan. Chiroqni yoqib bera olasizmi?" },
      { en: "My sister looks after our grandparents when we are away.", uz: "Biz safarda bo'lganimizda opam/singlim bobom va buvimlarga qarab turadi." },
      { en: "It's cold outside — put on your warm jacket.", uz: "Tashqarida sovuq — issiq kurtkangni kiyib ol." },
      { en: "Take off your shoes before you enter the room.", uz: "Xonaga kirishdan oldin oyoq kiyimingizni yeching." },
      { en: "I wake up at 6:30, but I get up at 7:00.", uz: "Men soat 6:30 da uyg'onaman, lekin 7:00 da o'rnidan turaman." }
    ],
    mistake: { wrong: "Turn off it! / Put on your shoes -> Put on them! / She looks her little brother after. / Turn on the TV (o'chirmoq ma'nosida).", right: "Turn it off! / Put them on! / She looks after her little brother. / Turn off the TV.", note: "'it/them' olmoshlarini 'turn off' va 'put on' o'rtasiga qo'ying; 'look after' ni ajratmang; o'chirish uchun 'turn off' ishlating." },
    exercises: [
      { uz: "Iltimos, o'qishda davom eting.", answers: ["Please go on reading.", "Please continue reading."], hint: "go on + V-ing (reading)" },
      { uz: "Televizorni o'chiring (uni o'chiring).", answers: ["Turn off the TV.", "Turn the TV off.", "Turn it off."], hint: "turn off + the TV / turn + it + off" },
      { uz: "U (qiz bola) kichik ukasiga qarab turadi.", answers: ["She looks after her little brother.", "She looks after her younger brother."], hint: "She + looks after + her little/younger brother" },
      { uz: "Paltoyingni kiyib ol, tashqari shamol.", answers: ["Put on your coat, it's windy outside.", "Put your coat on, it's windy outside."], hint: "put on + your coat / put + your coat + on" },
      { uz: "Xonaga kirganda poyabzalni yechish kerak.", answers: ["You should take off your shoes when you enter the room.", "You have to take off your shoes before entering the room."], hint: "take off + your shoes" }
    ]
  },
  {
    id: "a2-articles-a-an-the-zero-article", level: "A2", title: "Articles: A/An, The & Zero Article (Go to Work, I Like Music, The Sun)", uz: "Artikllar: Noaniq (a/an), Aniq (the) va Nol artikl (go to work, I like music, the sun)",
    situation: "Siz narsalar, odamlar, tabiat hodisalari va kundalik joylar haqida aniq gapiryapsiz: «Men har kuni soat 8 da ishga boraman (artiklsiz). Men musiqani yaxshi ko'raman (umumiy ma'noda artiklsiz). Quyosh sharqdan chiqadi (yagona narsa — 'the sun').»",
    rule: "A2 bosqichida artikllarning uchta asosiy holatini farqlash muhim: 1) A / AN — sanab sanaladigan birlik otni birinchi marta aytganda yoki kasb/turini bildirganda ('I bought a book', 'She is an engineer'). 2) THE — suhbatdoshga ma'lum yoki yagona bo'lgan narsa oldidan ('the sun', 'the moon', 'the sky', 'the internet', 'the book I bought yesterday'). 3) ZERO ARTICLE (artiklsiz) — umumiy ma'nodagi ko'plik va sanalmaydigan otlar ('I love music', 'Cats are friendly', 'Water is essential'), shuningdek, o'z vazifasida ishlatiladigan kundalik joylar/iboralar ('go to work', 'go to school', 'go to bed', 'at home', 'by bus').",
    formula: "1) A / AN: birlik sanaladigan ot + birinchi marta / kasb  ||  2) THE: yagona narsa (the sun/moon/world) / ma'lum ot / musiqa asboblari (play the guitar)  ||  3) Zero Article: umumiy ko'plik/sanalmaydigan ot  |  go to work / school / bed / home, by car/bus",
    compare: "O'zbek tilida artikl yo'q — «maktabga bordim» va «maktab binosiga bordim» bir xil eshitiladi. Ingliz tilida esa 'go to school' (o'qish/dars maqsadida — artiklsiz) va 'go to the school' (bino/uchrashuv maqsadida — 'the' bilan) farqlanadi! Shuningdek, umumiy yoqtirishda 'I like apples / I like music' (artiklsiz), lekin aniq bir narsada 'I like the apples in this basket' ('the' bilan) bo'ladi.",
    exceptions: [
      { word: "Yagona narsalar, dunyo qismlari va musiqa asboblarida DOIM 'THE'!", sound: "The sun rises in the east. / She plays the piano. ('Sun rises in east' yoki 'plays piano' XATO!).", note: "Lekin sport turlarida 'the' qo'yilmaydi: 'play football', 'play chess'." },
      { word: "Kundalik odatiy iboralarda ('go to work/school/bed, at home/work, by bus/car') artikl YO'Q!", sound: "He goes to work by bus. / I stay at home on Sundays. ('go to the work' yoki 'by the bus' odatiy ma'noda XATO!).", note: "Istisno: 'go to the cinema / the theatre / the bank / the post office' da 'the' ishlatiladi!" },
      { word: "Umumiy ma'noda ko'plik va sanalmaydigan otlarda artikl QO'YILMAYDI!", sound: "Children like sweets. / Coffee keeps me awake. ('The children like the sweets' umumiy fikrda XATO!).", note: "Faqat aniq bir guruh/narsa ko'rsatilgandagina 'the' qo'yiladi." },
      { word: "Kasb-hunar oldidan birlik o'tda DOIM 'A / AN'!", sound: "My brother is a teacher. / She wants to be an architect. ('My brother is teacher' XATO!).", note: "O'zbek tilida «U o'qituvchi» deb aytiladi, lekin ingliz tilida kasb oldidan 'a/an' shart." }
    ],
    examples: [
      { en: "I saw a cat in the garden; the cat was sleeping under a tree.", uz: "Bog'da bir mushukni ko'rdim; o'sha mushuk daraxt tagida uxlayotgan edi." },
      { en: "The earth goes around the sun.", uz: "Yer quyosh atrofida aylanadi." },
      { en: "I don't drink coffee in the evening, but I love tea.", uz: "Men kechqurun qahva ichmayman, lekin choyni yaxshi ko'raman." },
      { en: "She goes to work at 8:30 every morning.", uz: "U har kuni ertalab soat 8:30 da ishga boradi." },
      { en: "We usually go to the cinema on Saturdays.", uz: "Biz odatda shanba kunlari kinoteatrga boramiz." },
      { en: "My sister plays the guitar, and I play football.", uz: "Singlim/opam gitara chaladi, men esa futbol o'ynayman." },
      { en: "Books are very useful for self-study.", uz: "Kitoblar mustaqil o'qish uchun juda foydali." }
    ],
    mistake: { wrong: "He is teacher. / I like the music (umuman). / She goes to the work every day. / Sun is bright today. / I came by the car.", right: "He is a teacher. / I like music. / She goes to work every day. / The sun is bright today. / I came by car.", note: "Kasb oldidan 'a/an', yagona narsalar oldidan 'the' qo'ying; umumiy otlar va 'go to work / by car' iboralarida artikl ishlatmang." },
    exercises: [
      { uz: "Mening akam/ukam dasturchi (programmer).", answers: ["My brother is a programmer."], hint: "kasb oldidan 'a' -> My brother is a programmer." },
      { uz: "Men ertalab soat 7 da ishga boraman.", answers: ["I go to work at 7 o'clock in the morning.", "I go to work at 7 am.", "I go to work at seven in the morning."], hint: "go to work (artiklsiz)" },
      { uz: "Quyosh juda yorqin porlayapti.", answers: ["The sun is shining very brightly.", "The sun is very bright."], hint: "yagona narsa -> The sun" },
      { uz: "Men klassik musiqani yaxshi ko'raman.", answers: ["I like classical music.", "I love classical music."], hint: "umumiy ma'noda 'music' oldidan artikl qo'yilmaydi" },
      { uz: "Biz kecha avtobusda uyga qaytdik.", answers: ["We came home by bus yesterday.", "We went home by bus yesterday.", "We got home by bus yesterday."], hint: "by bus (artiklsiz)" }
    ]
  },
  {
    id: "a2-possessive-reflexive-pronouns-one-ones", level: "A2", title: "Possessive & Reflexive Pronouns (Mine, Yours, Hers & Myself, Yourself, One/Ones)", uz: "Egalik va O'zlik olmoshlari (mine, yours, hers, myself, yourself) hamda One / Ones o'rinbosarlari",
    situation: "Siz narsalar kimnikiligini takrorlamasdan aytyapsiz, o'z ishingizni o'zingiz bajarganingizni ta'kidlayapsiz va avval tilga olingan otni 'one/ones' bilan almashtiryapsiz: «Bu mening sumkam emas — meniki qora. Men veb-saytni o'zim yasadim. Qaysi ruchkani xohlaysiz? — Ko'k ranglisini.»",
    rule: "A2 bosqichida nutqni tabiiy va takrorsiz qilish uchun uchta muhim grammatik vosita birga mustahkamlanadi: 1) POSSESSIVE PRONOUNS (mustaqil egalik olmoshlari: mine, yours, his, hers, ours, theirs): ot oldida kelmaydi, chunki otning o'rnini bosadi ('This book is mine' = 'This is my book'). 2) REFLEXIVE PRONOUNS (o'zlik olmoshlari: myself, yourself, himself, herself, itself, ourselves, yourselves, themselves): ega va to'ldiruvchi bir xil odam bo'lganda ('I hurt myself') yoki «o'zim / mustaqil» ma'nosini ta'kidlashda ('I built it myself') ishlatiladi. 3) ONE / ONES: oldin aytilgan birlik sanaladigan otni takrorlamaslik uchun 'one' ('I like the blue one'), ko'plik otni takrorlamaslik uchun esa 'ones' ('Which shoes? — The black ones') qo'llanadi.",
    formula: "1) Egalik sifati + Ot vs Egalik olmoshi (otsiz): my + book = mine  |  your + bag = yours  |  her + phone = hers  |  his = his  |  our + house = ours  |  their + car = theirs  ||  2) O'zlik: I -> myself, you -> yourself/yourselves, he -> himself, she -> herself, it -> itself, we -> ourselves, they -> themselves  ||  3) O'rinbosar: birlik -> one  |  ko'plik -> ones",
    compare: "O'zbek tilida «mening kitobim» va «meniki» («Bu meniki») bir xil o'zakdan («men-») yasaladi. Ingliz tilida esa 'my' oldidan ot talab qiladi ('my book'), 'mine' esa yolg'iz turadi ('This book is mine'). Xuddi shunday, 'myself' («o'zim») ni 'me' o'rniga har joyda qo'shib yuborish xato — faqat harakat o'ziga qaytganda yoki ta'kidlashda ('by myself' = yolg'iz/o'zim) ishlatiladi.",
    exceptions: [
      { word: "'Its' (egalik) va 'It's' (it is / it has) — apostrof (') farqi!", sound: "The dog wagged its tail. ('its' — egalik, apostrofsiz).  |  It's raining today. ('It's' = 'It is', apostrofli).", note: "'Mine', 'yours', 'hers', 'ours', 'theirs' olmoshlarida ham HECH QACHON apostrof (') qo'yilmaydi ('hers' emas 'her's', 'yours' emas 'your's')." },
      { word: "Ko'plikdagi 'you' uchun 'yourself' emas, 'YOURSELVES'!", sound: "Bir kishiga: Take care of yourself.  |  Bir necha kishiga: Take care of yourselves.", note: "Shuningdek, 'hisself' va 'themself' so'zlari YUZ FOIZ XATO — faqat 'himself' va 'themselves' ishlating." },
      { word: "'By myself / by yourself' = yolg'iz o'zi / hech kimning yordamisiz", sound: "I live by myself. / She fixed the code by herself.", note: "Bu ibora ham «bir o'zim (yolg'iz)», ham «hech kimning yordamisiz (mustaqil)» ma'nosini beradi." },
      { word: "Sanalmaydigan otlar ('water', 'music', 'money') o'rniga 'one / ones' ISHLATILMAYDI!", sound: "I want cold water. (Qayta aytganda: 'I want some more water', 'the cold one' emas).", note: "'One / ones' faqat sanab sanaladigan otlar o'rnini bosadi." }
    ],
    examples: [
      { en: "Is this jacket yours? — No, it's not mine. Mine is blue.", uz: "Bu kurtka siznikimi? — Yo'q, meniki emas. Meniki ko'k." },
      { en: "That isn't their house; theirs is the white one across the street.", uz: "Anavi ularning uyi emas; uylarining o'zi ko'chaning narigi tomonidagi oq uy." },
      { en: "Be careful with that knife — you might cut yourself.", uz: "U pichoq bilan ehtiyot bo'l — o'zingni kesib olishing mumkin." },
      { en: "I designed this simple web page all by myself.", uz: "Men bu oddiy veb-sahifani butunlay o'zim loyihaladim." },
      { en: "Which phone do you prefer? — The black one.", uz: "Qaysi telefonni afzal ko'rasiz? — Qorasini." },
      { en: "I don't like big apples; I prefer small ones.", uz: "Menga katta olmalar yoqmaydi; kichiklarini afzal ko'raman." },
      { en: "She made the presentation herself without any help.", uz: "U taqdimotni hech qanday yordamsiz o'zi tayyorladi." }
    ],
    mistake: { wrong: "This book is my. / Whose bag is this? — It's her's. / He did it hisself. / I don't like big shoes; I like small one.", right: "This book is mine. / Whose bag is this? — It's hers. / He did it himself. / I don't like big shoes; I like small ones.", note: "Otsiz holatda 'my' emas 'mine', 'her's' emas 'hers' ishlating; 'hisself' emas 'himself' yozing; ko'plik ot o'rniga 'ones' qo'llang." },
    exercises: [
      { uz: "Bu daftar meniki emas, sizniki.", answers: ["This notebook isn't mine, it's yours.", "This notebook is not mine, it's yours.", "This notebook is not mine, it is yours."], hint: "meniki -> mine; sizniki -> yours" },
      { uz: "Men bu loyihani o'zim (mustaqil) bajardim.", answers: ["I did this project myself.", "I completed this project myself.", "I did this project by myself."], hint: "I + ... + myself / by myself" },
      { uz: "Qaysi kitobni o'qimoqchisiz? — Qizilini.", answers: ["Which book do you want to read? — The red one.", "Which book would you like to read? — The red one."], hint: "birlik ot o'rniga -> The red one" },
      { uz: "U (qiz bola) o'ziga yangi ko'ylak sotib oldi.", answers: ["She bought herself a new dress.", "She bought a new dress for herself."], hint: "She + bought + herself + a new dress" },
      { uz: "Ular bu uyni o'zlari qurishdi.", answers: ["They built this house themselves.", "They built this house by themselves."], hint: "They + built + this house + themselves" }
    ]
  },
  {
    id: "a2-indefinite-pronouns", level: "A2", title: "Indefinite Pronouns: Somebody, Anything, Nowhere & Nobody", uz: "Noaniq olmoshlar: Somebody/Someone, Anything, Nowhere va Nobody/No one",
    situation: "Siz noaniq odamlar, narsalar yoki joylar haqida gapiryapsiz: «Eshik oldida kimdir turibdi. Stol ustida hech narsa yo'q. Kalitimni hech qayerdan topa olmadim. Xonada hech kim yo'q.»",
    rule: "Noaniq olmoshlar uchta asosiy guruhga bo'linadi: 1) ODAMLAR: someone/somebody (kimdir), anyone/anybody (biron kimsa / hech kim), no one/nobody (hech kim). 2) NARSALAR: something (biror narsa), anything (biron narsa / hech narsa), nothing (hech narsa). 3) JOYLAR: somewhere (biror joyda), anywhere (biron joyda / hech qayerda), nowhere (hech qayerda). Qoida: 'some-' darak gaplarda va taklif/iltimoslarda ishlatiladi; 'any-' savol va inkor ('not ... any-') gaplarda ishlatiladi; 'no-' ('nobody', 'nothing', 'nowhere') esa o'zi inkor ma'no beradi va fe'l IJOBIY shaklda turadi!",
    formula: "1) Darak / Taklif: someone / somebody / something / somewhere  ||  2) Savol va 'not' inkori: anyone / anybody / anything / anywhere (fe'l INKOR: don't/didn't/haven't)  ||  3) Mustaqil inkor: no one / nobody / nothing / nowhere (fe'l IJOBIY!)",
    compare: "O'zbek tilida «Hech kim kelmadi» yoki «Hech narsa ko'rmadim» gaplarida ham «hech...», ham fe'ldagi inkor («kelmadi», «ko'rmadim») yonma-yon keladi. Ingliz tilida esa ikkita inkorni bitta gapda qo'shish QAT'IYAN XATO: 'Nobody came' ('Nobody didn't come' emas) yoki 'I didn't see anything' ('I didn't see nothing' emas).",
    exceptions: [
      { word: "'Nobody / No one / Nothing / Nowhere' bilan fe'l DOIM IJOBIY!", sound: "Nobody called me. ('Nobody didn't call me' XATO!).  |  I found nothing. ('I didn't find nothing' XATO!).", note: "Agar fe'lni inkor qilmoqchi bo'lsangiz, 'any-' oling: 'I didn't find anything'." },
      { word: "Taklif va iltimos gaplarda 'any-' emas, 'SOME-' ishlatiladi!", sound: "Would you like something to drink? / Can someone help me? ('Would you like anything...' taklifda kamroq tabiiy).", note: "Javob kutayotgan yoki biror narsa taklif qilayotgan savollarda 'something/someone' tabiiy." },
      { word: "Noaniq olmoshlardan keyin fe'l odatda BIRLIK (3-shaxs birlik) bo'ladi!", sound: "Somebody is waiting outside. / Everything is ready. ('Somebody are waiting' XATO!).", note: "'Someone', 'anybody', 'nobody' shaklan birlik sanaladi." },
      { word: "'No one' doim ALOHIDA ikki so'z yoziladi!", sound: "To'g'ri: No one knows the answer.  |  XATO: 'Noone' (bunday so'z ingliz tilida yo'q).", note: "'Nobody', 'someone', 'anyone', 'everyone' esa birga yoziladi." }
    ],
    examples: [
      { en: "Somebody left a message for you this morning.", uz: "Bugun ertalab kimdir sizga xabar qoldirib ketdi." },
      { en: "Is there anything in the fridge? — No, there isn't anything.", uz: "Muzlatkichda biror narsa bormi? — Yo'q, hech narsa yo'q." },
      { en: "I couldn't find my notebook anywhere.", uz: "Daftarimni hech qayerdan topa olmadim." },
      { en: "Nobody knows where he went.", uz: "U qayerga ketganini hech kim bilmaydi." },
      { en: "There is nothing to worry about.", uz: "Xavotir oladigan hech narsa yo'q." },
      { en: "Let's go somewhere quiet to study.", uz: "Dars qilish uchun biror tinch joyga boraylik." },
      { en: "Did anyone call while I was out?", uz: "Men tashqarida bo'lganimda biror kimsa qo'ng'iroq qildimi?" }
    ],
    mistake: { wrong: "I didn't see nothing. / Nobody didn't come. / Noone is in the room. / Somebody are here. / I can't find nowhere my keys.", right: "I didn't see anything (yoki I saw nothing). / Nobody came (yoki Nobody came). / No one is in the room. / Somebody is here. / I can't find my keys anywhere.", note: "Qo'sh inkor ('didn't ... nothing', 'nobody didn't') qo'ymang; 'no one' ni alohida yozing; birlik fe'l ('is', 'came') ishlating." },
    exercises: [
      { uz: "Men kecha hech narsa ko'rmadim.", answers: ["I didn't see anything yesterday.", "I saw nothing yesterday.", "I didn't see anything."], hint: "didn't + see + anything / saw + nothing" },
      { uz: "Bugun darsga hech kim kelmadi.", answers: ["Nobody came to class today.", "No one came to class today.", "Nobody came to the lesson today."], hint: "Nobody / No one + came (ijobiy fe'l)" },
      { uz: "Sumkangda biror narsa bormi?", answers: ["Is there anything in your bag?"], hint: "savol -> Is there + anything + in your bag?" },
      { uz: "Men telefonimni hech qayerda ko'rmadim.", answers: ["I haven't seen my phone anywhere.", "I didn't see my phone anywhere.", "I can't find my phone anywhere."], hint: "inkor gap -> anywhere" },
      { uz: "Keling, biror joyda dam olaylik.", answers: ["Let's rest somewhere.", "Let's take a break somewhere.", "Let's relax somewhere."], hint: "darak/taklif -> somewhere" }
    ]
  },
  {
    id: "a2-quantifiers-much-many-a-lot-of-little-few", level: "A2", title: "Quantifiers: Much, Many, A Lot Of, (A) Little & (A) Few", uz: "Miqdor bildiruvchi so'zlar: Much, Many, A lot of (lots of), (A) little va (A) few",
    situation: "Siz narsalar yoki odamlarning miqdorini, ko'pligini yoki yetarliligini aniq aytyapsiz: «Menda ko'p vaqt yo'q. Sinfda juda ko'p o'quvchilar bor. Ozgina suv ichsam bo'ladimi? Afsuski, bizda juda kam vaqt qoldi.»",
    rule: "Miqdor so'zlarini tanlashda otning SANALADIGAN (countable: book, student, apple) yoki SANALMAYDIGAN (uncountable: water, time, money, information) ekanligiga qaraymiz: 1) MANY + ko'plik sanaladigan ot ('many books', 'many people') — ko'proq savol va inkor gaplarda, ba'zan darakda. 2) MUCH + sanalmaydigan ot ('much time', 'much water') — asosan savol va inkor gaplarda ('How much...?', 'not much...'). 3) A LOT OF / LOTS OF + ham sanaladigan, ham sanalmaydigan ot — ayniqsa darak gaplarda juda tabiiy ('a lot of friends', 'a lot of homework'). 4) A LITTLE + sanalmaydigan ot («ozgina / biroz — yetarli/ijobiy»), LITTLE (artiklsiz) esa «juda kam / deyarli yo'q (salbiy)». 5) A FEW + ko'plik sanaladigan ot («bir necha — yetarli/ijobiy»), FEW (artiklsiz) esa «juda kam / deyarli yo'q (salbiy)».",
    formula: "1) Ko'plik sanaladigan: many / a lot of / (a) few + ko'plik ot  ||  2) Sanalmaydigan: much / a lot of / (a) little + birlik ot  ||  3) Ijobiy («bir oz/necha») vs Salbiy («juda kam/deyarli yo'q»): a little/a few vs little/few",
    compare: "O'zbek tilida «ko'p suv» va «ko'p kitob» bir xil «ko'p» so'zi bilan aytiladi, «ozgina» va «kam» esa ko'pincha bitta ma'noda ishlatiladi. Ingliz tilida esa 'water' uchun 'much/a little', 'books' uchun 'many/a few' tanlanadi; darak gaplarda 'much' o'rniga 'a lot of' ('I have a lot of work', 'I have much work' emas) tabiiyroq; 'a little' («biroz bor») va 'little' («deyarli yo'q») esa ma'no jihatdan qarama-qarshi ishora beradi.",
    exceptions: [
      { word: "Darak gaplarda 'much' o'rniga ko'pincha 'A LOT OF' ishlating!", sound: "I have a lot of work today. ('I have much work today' — grammatik jihatdan mumkin, lekin kundalik nutqda g'alatiroq eshitiladi).", note: "'Much' ko'proq savol ('How much money?') va inkor ('I don't have much time') gaplarda tabiiy." },
      { word: "'A little / A few' (ijobiy) vs 'Little / Few' (salbiy — deyarli yo'q)!", sound: "I have a little time — we can talk. (Biroz vaqtim bor).  |  I have little time — I must hurry. (Vaqtim deyarli yo'q).", note: "A2/B1 imtihonlarida 'a few' (bir necha) va 'few' (juda kam) farqi eng ko'p tekshiriladigan nuqtalardan biri." },
      { word: "'Money', 'time', 'advice', 'news', 'information' — DOIM SANALMAYDIGAN!", sound: "How much money do you have? ('How many moneys' QAT'IYAN XATO!).  |  I need a little advice.", note: "Bu so'zlar o'zbekchada sanalsa ham, ingliz tilida ko'plik '-s' olmaydi va 'much / a little' bilan keladi." },
      { word: "'People' ko'plik ot — 'MANY / A FEW / A LOT OF' bilan keladi!", sound: "There are many people here. / A few people arrived early. ('Much people' XATO!).", note: "'Person' birlik, 'people' esa ko'plik sanaladigan ot." }
    ],
    examples: [
      { en: "How many languages can you speak?", uz: "Siz nechta tilda gapira olasiz?" },
      { en: "We don't have much time before the train leaves.", uz: "Poyezd jo'nashidan oldin bizda unchalik ko'p vaqt yo'q." },
      { en: "She has a lot of books in her room.", uz: "Uning xonasida ko'plab kitoblar bor." },
      { en: "Would you like a little sugar in your tea?", uz: "Choyingizga ozgina shakar solishni xohlaysizmi?" },
      { en: "I made a few mistakes, so the score is still good.", uz: "Men bir nechta xato qildim, shuning uchun natija baribir yaxshi." },
      { en: "Few students answered the difficult question correctly.", uz: "Juda kam o'quvchi qiyin savolga to'g'ri javob berdi (deyarli hech kim)." },
      { en: "There isn't much milk left in the bottle.", uz: "Shishada unchalik ko'p sut qolmadi." }
    ],
    mistake: { wrong: "How many money do you need? / I have much friends. / There are much people here. / I have a few time (vaqt sanalmaydi).", right: "How much money do you need? / I have a lot of friends (yoki many friends in questions/negatives). / There are many people here. / I have a little time.", note: "'money/time' bilan 'much/a little', 'people/books' bilan 'many/a few/a lot of' ishlating." },
    exercises: [
      { uz: "Sizga qancha vaqt kerak?", answers: ["How much time do you need?"], hint: "time sanalmaydi -> How much time...?" },
      { uz: "Xonada nechta odam bor?", answers: ["How many people are in the room?", "How many people are there in the room?"], hint: "people ko'plik sanaladigan -> How many people...?" },
      { uz: "Menda bo'sh vaqt juda kam (deyarli yo'q).", answers: ["I have little free time.", "I have very little free time."], hint: "salbiy/kam (sanalmaydigan) -> little free time" },
      { uz: "Men bugun bir nechta yangi so'z o'rgandim.", answers: ["I learned a few new words today.", "I learnt a few new words today."], hint: "ijobiy/bir necha (sanaladigan) -> a few new words" },
      { uz: "Ularda ko'p muammo yo'q.", answers: ["They don't have many problems.", "They haven't got many problems.", "They don't have a lot of problems."], hint: "inkor + ko'plik sanaladigan -> don't have many problems" }
    ]
  },
  {
    id: "a2-comparisons-extended-as-as-too-enough", level: "A2", title: "Comparisons Extended: (Not) As ... As, Too & Enough", uz: "Kengaytirilgan taqqoslash: (Not) as ... as (bir xil / bir xildek emas), Too (haddan tashqari) va Enough (yetarli)",
    situation: "Siz ikki narsani teng yoki farqli jihatdan solishtiryapsiz yoki biror narsaning yetarliligi/ortiqchaligini aytyapsiz: «Bu telefon unchalik qimmat emas. Xona juda sovuq (haddan tashqari). Vaqtimiz yetarli.»",
    rule: "A2 bosqichida oddiy '-er / more' solishtirishga qo'shimcha ravishda uchta muhim qolip ishlatiladi: 1) (NOT) AS + SIFAT/RAVISH + AS — ikki narsaning tengligini ('as tall as' = bo'yi teng) yoki farqini ('not as expensive as' = unchalik qimmat emas) bildiradi; o'rtadagi sifat/ravish o'zgarmaydi ('-er' yoki 'more' qo'shilmaydi). 2) TOO + SIFAT/RAVISH — «haddan tashqari / keragidan ortiq» (ko'pincha salbiy yoki muammoli holat: 'too hot', 'too fast'). TOO MUCH / TOO MANY + OT — «haddan tashqari ko'p» ('too much noise', 'too many mistakes'). 3) ENOUGH — SIFAT/RAVISH dan KEYIN ('old enough', 'warm enough'), OT dan ESA OLDIN ('enough money', 'enough time') keladi.",
    formula: "1) Tenglik/Farq: (not) as + [sifat/ravish] + as  ||  2) Haddan tashqari: too + [sifat/ravish]  |  too much + [sanalmaydigan ot]  |  too many + [ko'plik ot]  ||  3) Yetarli: [sifat/ravish] + enough  |  enough + [ot]  |  (not) enough + to + V1",
    compare: "O'zbek tilida «etarli vaqt» va «etarli darajada issiq» so'zlarida «etarli» ikkala holatda ham bir xil o'rinda turishi mumkin. Ingliz tilida esa 'enough' o'rni qat'iy: sifatdan KEYIN ('good enough', 'tall enough'), otdan OLDIN ('enough food', 'enough chairs') qo'yiladi. Shuningdek, 'very' oddiy tavsif bo'lsa, 'too' («haddan tashqari») ko'pincha chegaradan o'tib ketganini bildiradi ('too tired to study').",
    exceptions: [
      { word: "'As ... as' orasida '-er' yoki 'more' QO'YILMAYDI!", sound: "This book is as interesting as that one. ('as more interesting as' yoki 'as bigger as' QAT'IYAN XATO!).", note: "Ikki 'as' orasida har doim boshlang'ich sifat yoki ravish turadi." },
      { word: "'Enough' joylashuvi: Sifatdan KEYIN, Otdan OLDIN!", sound: "Is the water warm enough? ('enough warm' XATO!).  |  Do we have enough time? ('time enough' kundalik nutqda kam uchraydi).", note: "Eslab qolish qoidasi: 'adj + enough', lekin 'enough + noun'." },
      { word: "'Too' (haddan tashqari) vs 'Very' (juda) ma'no farqi!", sound: "The tea is very hot, I like it.  |  The tea is too hot — I can't drink it right now (haddan tashqari issiq).", note: "'Too' ko'pincha 'to + V1' yoki natija bilan birga muammoni ko'rsatadi." },
      { word: "'As ... as' dan keyin olmosh: 'as ... as me / as ... as I am'", sound: "She is as fast as me. / She is as fast as I am. ('as fast as I' yolg'iz holda g'alati eshitiladi).", note: "Kundalik nutqda 'as ... as me/him/her/us/them' juda tabiiy." }
    ],
    examples: [
      { en: "My laptop is not as expensive as yours.", uz: "Mening noutbukim siznikidek qimmat emas." },
      { en: "He runs as fast as his brother.", uz: "U akasi/ukasidek tez yuguradi." },
      { en: "This bag is too heavy to carry alone.", uz: "Bu sumka yolg'iz ko'tarish uchun haddan tashqari og'ir." },
      { en: "There are too many cars in the city center today.", uz: "Bugun shahar markazida mashinalar haddan tashqari ko'p." },
      { en: "We don't have enough money to buy a new car right now.", uz: "Hozir yangi mashina sotib olish uchun bizda yetarli pul yo'q." },
      { en: "The room isn't warm enough; let's close the window.", uz: "Xona yetarlicha iliq emas; keling, derazani yopamiz." },
      { en: "You didn't study enough for the test.", uz: "Siz test uchun yetarlicha o'qimadingiz." }
    ],
    mistake: { wrong: "She is not as taller as me. / The water isn't enough warm. / We haven't time enough. / There is too many noise here.", right: "She is not as tall as me. / The water isn't warm enough. / We don't have enough time. / There is too much noise here.", note: "'as ... as' ichida 'taller' emas 'tall' ishlating; 'warm enough' va 'enough time' tartibini saqlang; 'noise' uchun 'too much' qo'llang." },
    exercises: [
      { uz: "Bu kitob unchalik qiziqarli emas (analogisidek emas).", answers: ["This book isn't as interesting as that one.", "This book is not as interesting as that one.", "This book isn't as interesting as the other one."], hint: "isn't as + interesting + as..." },
      { uz: "Bugun havo haddan tashqari sovuq.", answers: ["It is too cold today.", "The weather is too cold today.", "It's too cold today."], hint: "too + cold" },
      { uz: "Bizda yetarli vaqt bor.", answers: ["We have enough time."], hint: "enough + time (otdan oldin)" },
      { uz: "U (qiz bola) mashina haydash uchun yetarlicha katta (yoshi yetarli).", answers: ["She is old enough to drive a car.", "She is old enough to drive."], hint: "old enough + to drive" },
      { uz: "Bu xonada odamlar haddan tashqari ko'p.", answers: ["There are too many people in this room.", "There are too many people in the room."], hint: "too many + people" }
    ]
  },
  {
    id: "a2-word-order-adverbs-already-yet-still", level: "A2", title: "Word Order & Adverbs (Already, Yet, Still, Give It to Me!)", uz: "So'z tartibi va Ravishlar o'rni: Already, Yet, Still hamda ikki to'ldiruvchili fe'llar (Give it to me!)",
    situation: "Siz ishlarning holatini aniq aytyapsiz va narsani kimgadir berish yoki ko'rsatishda to'g'ri so'z tartibini qo'llayapsiz: «Men allaqachon vazifani bajardim. U hali kelmadi. Yomg'ir hali ham yog'yapti. Kitobni menga bering / Uni menga bering!»",
    rule: "A2 bosqichida gapdagi so'z tartibi ma'noni aniqlashtiradi: 1) ALREADY («allaqachon»): odatda darak gaplarda yordamchi fe'ldan keyin yoki asosiy fe'ldan oldin keladi ('I have already finished', 'She already knows'). 2) YET («hali / allaqachon»): inkor gap oxirida («hali emas»: 'He hasn't arrived yet') va savol oxirida («allaqachonmi?»: 'Have you finished yet?') ishlatiladi. 3) STILL («hali ham»): biror ish davom etayotganini yoki o'zgarmaganini ko'rsatadi — odatda asosiy fe'ldan oldin ('It is still raining', 'He still lives here'). 4) IKKI TO'LDIRUVCHILI FE'LLAR ('give', 'send', 'show', 'bring'): 'give someone something' ('give me the book'), lekin to'ldiruvchi 'IT' yoki 'THEM' bo'lsa ko'pincha 'give + it/them + to + someone' ('Give it to me!') ishlatiladi.",
    formula: "1) Already: Ega + have/has + ALREADY + V3  |  Ega + ALREADY + V1/V2  ||  2) Yet: Inkor/Savol gap oxirida + YET  ||  3) Still: Ega + STILL + Fe'l  |  Ega + be + STILL + V-ing/Sifat  ||  4) To'ldiruvchi: give + shaxs + narsa  |  give + it/them + to + shaxs",
    compare: "O'zbek tilida «hali» so'zi ham inkorda («hali kelmadi» = 'yet'), ham davomiy holatda («hali ham kelyapti» = 'still') ishlatiladi. Ingliz tilida esa 'yet' (inkor/savol oxirida) va 'still' (fe'ldan oldin, davom etayotgan ishda) aniq ajratiladi; shuningdek, 'give me it' o'rniga 'give it to me' aytish tabiiy.",
    exceptions: [
      { word: "'Yet' darak gapda ishlatilmaydi — faqat INKOR va SAVOL oxirida!", sound: "I haven't eaten lunch yet. / Have you seen him yet? ('I have eaten yet' XATO — darak gapda 'already' ishlating).", note: "Inkor oxiridagi 'yet' o'zbekchada «hali (ham)» ma'nosini beradi." },
      { word: "'Still' odatda asosiy fe'ldan OLDIN, 'to be' dan KEYIN turadi!", sound: "She still works there. / They are still waiting. ('Works she still' yoki 'still is waiting' noto'g'ri tartib).", note: "Inkor gapda 'still' ko'pincha 'hasn't / haven't / doesn't' dan oldin keladi: 'He still hasn't replied'." },
      { word: "'Give it to me!' — 'it / them' kelganda 'to + shaxs' tartibi tabiiy!", sound: "To'g'ri: Can you send it to me? / Give it to her.  |  Kamroq tabiiy: 'Give me it'.", note: "Agar to'ldiruvchi oddiy ot bo'lsa ('the key'), 'Give me the key' ham, 'Give the key to me' ham to'g'ri." },
      { word: "Asosiy so'z tartibi: Ega + Fe'l + To'ldiruvchi + Joy + Vaqt!", sound: "I met Ali at the station yesterday. ('I met yesterday Ali at the station' — fe'l bilan to'ldiruvchi orasiga vaqt/joy qo'yilmaydi).", note: "Fe'l va uning to'ldiruvchisini bir-biridan ajratmang." }
    ],
    examples: [
      { en: "I have already done my homework for today.", uz: "Men bugungi uy vazifamni allaqachon bajarib bo'ldim." },
      { en: "Has the bus arrived yet? — No, not yet.", uz: "Avtobus allaqachon keldimi? — Yo'q, hali kelmadi." },
      { en: "He hasn't answered my message yet.", uz: "U hali mening xabarimga javob bermadi." },
      { en: "It is still raining outside, so take an umbrella.", uz: "Tashqarida hali ham yomg'ir yog'yapti, shuning uchun soyabon oling." },
      { en: "Please pass it to me when you finish reading.", uz: "O'qib bo'lganingizda uni menga uzatib yuboring." },
      { en: "She sent an email to her manager this morning.", uz: "U bugun ertalab rahbariga elektron xat yubordi." },
      { en: "We studied English in the library yesterday evening.", uz: "Biz kecha kechqurun kutubxonada ingliz tilini o'rgandik." }
    ],
    mistake: { wrong: "I have yet finished. / He didn't arrive still. / Give me it! / I read every day books.", right: "I have already finished (yoki I've already finished). / He hasn't arrived yet. / Give it to me! / I read books every day.", note: "Darakda 'already', inkor/savol oxirida 'yet' ishlating; 'it' bilan 'give it to me' deng; fe'l va to'ldiruvchi ('read books') orasini buzmang." },
    exercises: [
      { uz: "Men bu kitobni allaqachon o'qib bo'lganman.", answers: ["I have already read this book.", "I've already read this book."], hint: "have + already + read (V3)" },
      { uz: "U (qiz bola) hali ishini tugatgani yo'q.", answers: ["She hasn't finished her work yet.", "She has not finished her work yet."], hint: "hasn't + finished + her work + yet" },
      { uz: "U (o'g'il bola) hali ham uyda uxlayapti.", answers: ["He is still sleeping at home.", "He's still sleeping at home."], hint: "is + still + sleeping" },
      { uz: "Kalitni menga bering (Uni menga bering).", answers: ["Give me the key.", "Give the key to me.", "Give it to me."], hint: "Give it to me / Give me the key" },
      { uz: "Biz kecha parkda ko'p suratga tushdik.", answers: ["We took many photos in the park yesterday.", "We took a lot of photos in the park yesterday."], hint: "Ega + Fe'l + To'ldiruvchi + Joy + Vaqt" }
    ]
  },
  {
    id: "a2-prepositions-common-phrasal-verbs-during-while", level: "A2", title: "Prepositions & Common Phrasal Verbs (During vs While, Good At -ing, Put On, Take Off, Look For)", uz: "Predloglar va Keng tarqalgan frazal fe'llar: During vs While, Good at + V-ing hamda Put on, Take off, Look for",
    situation: "Siz biror ishning davomiyligi, qobiliyatlaringiz va kundalik harakatlaringiz haqida aniq aytyapsiz: «Ta'til paytida kitob o'qidim. Men kod yozayotgan paytda musiqa eshitaman. Men ingliz tilida gapirishda yaxshiman. Kalitimni qidiryapman.»",
    rule: "A2 bosqichida predloglar va kundalik frazal fe'llar nutqni tabiiy va aniq qiladi: 1) DURING vs WHILE («davomida / paytida»): 'DURING' — PREDLOG bo'lib, undan keyin OT keladi ('during the lesson', 'during the summer', 'during the night'). 'WHILE' — BOG'LOVCHI bo'lib, undan keyin EGA + FE'L (gap) keladi ('while I was waiting', 'while she studies'). 2) SIFAT + PREDLOG + V-ING: 'good at + V-ing' («...da yaxshi bo'lmoq»: 'good at solving problems'), 'interested in + V-ing' («...ga qiziqmoq»), 'afraid of + V-ing' («...dan qo'rqmoq»). Predlogdan keyin fe'l kelsa, DOIM '-ing' (gerund) shakli qo'llanadi ('to + V1' emas!). 3) KUNDALIK FRAZAL FE'LLAR: 'put on' (kiymoq), 'take off' (yechmoq / samolyot uchishi), 'look for' (qidirmoq / izlamoq), 'look after' (qarab turmoq).",
    formula: "1) During + OT (during the holiday)  |  While + Ega + Fe'l (while he was sleeping)  ||  2) Sifat + predlog + V-ing (good at doing, interested in learning)  ||  3) Frazal fe'llar: put on / take off + kiyim (olmosh o'rtada: put it on)  |  look for + narsa",
    compare: "O'zbek tilida «imtihon paytida» va «men o'qiyotgan paytda» bir xil «paytida» so'zi bilan yasaladi. Ingliz tilida esa 'during' faqat ot oldida ('during the exam'), 'while' esa gap oldida ('while I was taking the exam') ishlatiladi. Shuningdek, predlogdan keyin 'to + V1' emas, 'V-ing' ('good at swimming', 'good to swim' emas) keladi.",
    exceptions: [
      { word: "'During' dan keyin gap (ega + fe'l) KELMAYDI — faqat OT!", sound: "To'g'ri: During the summer, I worked hard.  |  XATO: 'During I was working...' (buning o'rniga 'While I was working...' ishlating).", note: "'During' = vaqt oralig'i oti; 'while' = davom etayotgan harakat gapi." },
      { word: "Predlogdan ('at', 'in', 'of', 'for', 'without') keyin fe'l DOIM '-ing' bo'ladi!", sound: "She is good at speaking English. / Thank you for helping me. ('good at speak' yoki 'for to help' QAT'IYAN XATO!).", note: "Faqat 'to' o'zi infinitiv belgisi bo'lsa V1 keladi ('want to go'); lekin 'look forward to + V-ing' kabi birikmalarda 'to' predlog sanaladi." },
      { word: "'Look for' (qidirmoq) vs 'Find' (topmoq) ma'no farqi!", sound: "I am looking for my keys (hali qidiryapman — jarayon).  |  I found my keys (topdim — natija).", note: "'Look for' o'rniga 'search for' ham ba'zan ishlatiladi, lekin 'look for' eng kundalik shakldir." },
      { word: "'Take off' kiyimni yechish bilan birga samolyotning HAVOGA KO'TARILISHINI ham bildiradi!", sound: "Please take off your shoes.  |  The plane took off on time.", note: "Kontekstga qarab ma'nosini tez farqlang." }
    ],
    examples: [
      { en: "We visited Samarkand during our winter holiday.", uz: "Biz qishki ta'til davomida Samarqandga bordik." },
      { en: "My phone rang while I was having breakfast.", uz: "Men nonushta qilayotgan paytda telefonim jiringladi." },
      { en: "He is very good at remembering English vocabulary.", uz: "U inglizcha so'zlarni eslab qolishda juda yaxshi." },
      { en: "Are you interested in learning web development?", uz: "Siz veb-dasturlashni o'rganishga qiziqasizmi?" },
      { en: "It's cold — put on your sweater before going out.", uz: "Sovuq — tashqariga chiqishdan oldin sviteringizni kiyib oling." },
      { en: "He took off his coat and sat down at the desk.", uz: "U paltosini yechdi va stolga o'tirdi." },
      { en: "What are you looking for? — I'm looking for my charger.", uz: "Nimani qidiryapsiz? — Zaryadlovchimni qidiryapman." }
    ],
    mistake: { wrong: "During I was sleeping, the phone rang. / She is good at swim. / Thank you for help me. / I am looking my keys (qidirmoq ma'nosida).", right: "While I was sleeping, the phone rang. / She is good at swimming. / Thank you for helping me. / I am looking for my keys.", note: "Gap oldida 'while', ot oldida 'during' ishlating; predlogdan keyin '-ing' qo'ying; 'qidirmoq' uchun 'look for' deng." },
    exercises: [
      { uz: "Men dars qilayotgan paytda ukam/singlim uxlayotgan edi.", answers: ["While I was studying, my brother was sleeping.", "While I was studying, my sister was sleeping.", "While I was studying, my younger brother was sleeping."], hint: "While + I was studying, ..." },
      { uz: "Yoz davomida men ko'p kitob o'qidim.", answers: ["During the summer, I read a lot of books.", "During summer, I read many books.", "During the summer I read a lot of books."], hint: "During + the summer, ..." },
      { uz: "U (qiz bola) ingliz tilida yozishda yaxshi.", answers: ["She is good at writing in English.", "She's good at writing English."], hint: "good at + writing (-ing)" },
      { uz: "Men kalitimni qidiryapman.", answers: ["I am looking for my keys.", "I'm looking for my keys.", "I am looking for my key."], hint: "look for + my keys" },
      { uz: "Iltimos, xonaga kirishdan oldin poyabzalingizni yeching.", answers: ["Please take off your shoes before entering the room.", "Please take off your shoes before you enter the room."], hint: "take off + your shoes" }
    ]
  },
  {
    id: "a2-conditionals-type-0", level: "A2", title: "Conditionals: Type 0 (General Truths & Scientific Facts)", uz: "Shart gaplar: 0-tur (Umumiy haqiqatlar, tabiat qonunlari va odatiy natijalar)",
    situation: "Siz har doim bir xil natija beradigan haqiqiy qonuniyat yoki shaxsiy odat haqida aytyapsiz: «Agar muzni isitsangiz, u eriydi. Agar ko'p choy ichsam, kechasi uxlay olmayman.»",
    rule: "Zero Conditional (0-tur shart gap) har doim rost bo'ladigan umumiy haqiqatlar, ilmiy/tabiiy qonuniyatlar va shaxsiy odatiy natijalarni ifodalaydi. Ikkala qismda ham (ham 'if' qismida, ham asosiy qismda) PRESENT SIMPLE (Hozirgi oddiy zamon) ishlatiladi. 'If' o'rnida ko'pincha «qachonki / har safar» ma'nosida 'WHEN' qo'llash ham mumkin ('When you heat ice, it melts').",
    formula: "If / When + Ega + Present Simple (V1 / Vs), Ega + Present Simple (V1 / Vs)  |  (Yoki: Ega + Present Simple + if/when + Ega + Present Simple)",
    compare: "O'zbek tilida shart gapda «agar ...-sa» qo'shimchasi ishlatiladi («Agar yomg'ir yog'sa, yer ho'l bo'ladi»). Ingliz tilida esa 0-tur shart gapda kelasi zamon ('will') emas, ikkala gapda ham Present Simple ('If it rains, the ground gets wet') qo'llanadi, chunki bu kelajakdagi taxmin emas, balki doimiy haqiqatdir.",
    exceptions: [
      { word: "0-turda ikkala qismda ham 'WILL' ishlatilmaydi!", sound: "To'g'ri: If you heat water to 100°C, it boils.  |  XATO: 'If you heat water to 100°C, it will boil' (bu umumiy haqiqatda 0-tur qoidasiga zid).", note: "'Will' kelajakdagi aniq holat yoki bashorat uchun (1-tur); 0-turda faqat Present Simple." },
      { word: "3-shaxs birlikda ('it', 'he', 'she') '-s / -es' ni unutmang!", sound: "If it rains, I stay at home. / If metal gets hot, it expands. ('If it rain' yoki 'it melt' XATO!).", note: "Ikkala qismdagi fe'llarni ham ega shaxsiga moslab o'zgartiring." },
      { word: "'If' gap boshida kelsa vergul (,) qo'yiladi, o'rtada kelsa vergul qo'yilmaydi!", sound: "If you mix blue and yellow, you get green.  |  You get green if you mix blue and yellow.", note: "Ma'no o'zgarmaydi, faqat tinish belgisi ('vergul') o'zgaradi." },
      { word: "Buyruq/maslahat ohangida asosiy qismda buyruq mayli ham uchrashi mumkin", sound: "If you feel tired, take a short break. / If the light is red, stop.", note: "Sof 0-turda esa ikkala qism ham darak gapdagi Present Simple shaklida bo'ladi." }
    ],
    examples: [
      { en: "If you heat ice, it melts.", uz: "Agar muzni isitsangiz, u eriydi." },
      { en: "Water freezes if the temperature drops below zero.", uz: "Agar harorat noldan pastga tushsa, suv muzlaydi." },
      { en: "If I drink coffee late at night, I don't sleep well.", uz: "Agar kechasi kech payt qahva ichsam, yaxshi uxlay olmayman." },
      { en: "When babies are hungry, they cry.", uz: "Chaaloqlar och qolganda, ular yig'laydi." },
      { en: "If you press this button, the screen turns off.", uz: "Agar bu tugmani bossangiz, ekran o'chadi." },
      { en: "Plants die if they don't get enough water.", uz: "Agar o'simliklar yetarli suv olmasa, nobud bo'ladi." },
      { en: "If I forget my glasses, I can't read small text.", uz: "Agar ko'zoynagimni unutib qoldirsam, mayda matnni o'qiy olmayman." }
    ],
    mistake: { wrong: "If you heat ice, it will melt (umumiy qonunda). / If it rain, I stay home. / If I don't sleep enough, I am tired (ko'pincha 'get tired' / 'am tired' — fe'l shaklini to'g'ri tanlang). / You get green, if you mix blue and yellow.", right: "If you heat ice, it melts. / If it rains, I stay home. / If I don't sleep enough, I feel tired. / You get green if you mix blue and yellow.", note: "0-turda 'will' qo'ymang; 'it/he/she' bilan '-s' qo'shing; 'if' gap o'rtasida kelganda vergul yozmang." },
    exercises: [
      { uz: "Agar suvni 100 darajagacha qizdirsangiz, u qaynaydi.", answers: ["If you heat water to 100 degrees, it boils.", "If you heat water to 100°C, it boils."], hint: "If + Present Simple, + Present Simple (boils)" },
      { uz: "Agar qizil va sariq rangni aralashtirsangiz, to'q sariq (orange) rang hosil bo'ladi.", answers: ["If you mix red and yellow, you get orange."], hint: "If you mix..., you get orange." },
      { uz: "Agar men ertalab nonushta qilmasam, och qolaman.", answers: ["If I don't have breakfast in the morning, I get hungry.", "If I don't eat breakfast in the morning, I feel hungry.", "If I don't have breakfast in the morning, I feel hungry."], hint: "If I don't have breakfast..., I get/feel hungry." },
      { uz: "Quyosh botganda, havo soviydi.", answers: ["When the sun sets, it gets cold.", "When the sun goes down, it gets cold.", "If the sun sets, it gets cold."], hint: "When/If the sun sets, it gets cold." },
      { uz: "Agar telefon batareyasi tugasa, u o'chadi.", answers: ["If the phone battery dies, it turns off.", "If the battery dies, it switches off.", "If a phone battery runs out, it turns off."], hint: "If the battery dies, it turns/switches off." }
    ]
  },
  {
    id: "a2-conditionals-type-1", level: "A2", title: "Conditionals: Type 1 (Real Future Possibilities)", uz: "Shart gaplar: 1-tur (Kelajakdagi real shart va uning natijasi: If + Present Simple, will + V1)",
    situation: "Siz kelajakda yuz berishi mumkin bo'lgan real shart va uning kutilayotgan natijasi haqida aytyapsiz: «Agar hozir tayyorlansam, imtihondan yaxshi o'taman. Agar yomg'ir yog'sa, uyda qolamiz.»",
    rule: "First Conditional (1-tur shart gap) kelajakda ro'y berishi mumkin bo'lgan real vaziyat va uning ehtimoliy natijasini ifodalaydi. Muhim qoida: 'IF' bilan boshlanadigan shart qismida kelajak zamon ('will') ISHLATILMAYDI — uning o'rniga PRESENT SIMPLE (Hozirgi oddiy zamon) keladi ('If it rains...'). Natija qismida esa 'WILL / WON'T + V1' ('we will stay', 'I won't go') yoki ehtimollikni yumshatish uchun 'MIGHT / MAY / CAN + V1' ishlatiladi.",
    formula: "If + Ega + Present Simple (V1 / Vs), Ega + will / won't / might / can + V1  |  (Yoki: Ega + will + V1 + if + Ega + Present Simple)",
    compare: "O'zbek tilida shart va natija qismlarining ikkalasida ham kelajak ma'nosi seziladi («Agar ertaga vaqt topsam, senga yordam beraman»). Ingliz tilida esa 'if' qismida 'will' qo'yish QAT'IYAN XATO ('If I will have time...' emas, 'If I have time, I will help you' deyiladi).",
    exceptions: [
      { word: "'IF' qismida HECH QACHON 'WILL' ishlatilmaydi!", sound: "To'g'ri: If I finish early, I will call you.  |  XATO: 'If I will finish early, I will call you.'", note: "Shart qismida hozirgi zamon (Present Simple), natija qismida 'will + V1' turadi." },
      { word: "Natija qismida 100% ishonch shart emas — 'MIGHT' yoki 'CAN' ham tabiiy!", sound: "If you practice every day, you can improve fast.  |  If she is busy, she might come later.", note: "'Might' («balki / ehtimol») va 'can' («...a oladi») kelajakdagi natijani aniqroq soyalantiradi." },
      { word: "'Unless' = 'If ... not' («agar ...masa»)", sound: "We will go for a walk unless it rains. (= ...if it does not rain).", note: "A2/B1 bosqichida 'if ... not' asosiy qolip bo'lib, 'unless' ni tanishib borish foydali." },
      { word: "'If' gap boshida kelsa vergul (,) qo'yiladi, o'rtada kelsa qo'yilmaydi!", sound: "If you study hard, you will pass.  |  You will pass if you study hard.", note: "Ma'no bir xil, tinish belgisi o'zgaradi." }
    ],
    examples: [
      { en: "If I finish my work on time, I will go for a walk.", uz: "Agar ishimni o'z vaqtida tugatsam, sayrga chiqaman." },
      { en: "If it rains tomorrow, we won't go to the park.", uz: "Agar ertaga yomg'ir yog'sa, biz parkka bormaymiz." },
      { en: "You will miss the bus if you don't hurry.", uz: "Agar shoshmasangiz, avtobusga kech qolasiz (avtobusni o'tkazib yuborasiz)." },
      { en: "If she practices speaking every day, her English will improve.", uz: "Agar u har kuni gapirishni mashq qilsa, ingliz tili yaxshilanadi." },
      { en: "What will you do if you lose your key?", uz: "Agar kalitingizni yo'qotib qo'ysangiz, nima qilasiz?" },
      { en: "If they arrive early, we can start the meeting at nine.", uz: "Agar ular erta yetib kelsalar, majlisni soat to'qqizda boshlashimiz mumkin." },
      { en: "I might stay at home tonight if I feel tired.", uz: "Agar charchaganimni his qilsam, bu kecha uyda qolishim mumkin." }
    ],
    mistake: { wrong: "If I will see Ali, I will tell him. / If it doesn't rain, we will to go. / If he don't study, he won't pass. / You will pass, if you study.", right: "If I see Ali, I will tell him. / If it doesn't rain, we will go. / If he doesn't study, he won't pass. / You will pass if you study.", note: "'If' dan keyin 'will' qo'ymang; 'will go' da 'to' ishlatmang; 'he' bilan 'doesn't' yozing; 'if' o'rtada kelganda vergul qo'ymang." },
    exercises: [
      { uz: "Agar ertaga havo yaxshi bo'lsa, biz tog'ga boramiz.", answers: ["If the weather is good tomorrow, we will go to the mountains.", "If it is nice tomorrow, we'll go to the mountains.", "If the weather is nice tomorrow, we will go to the mountains."], hint: "If the weather is..., we will/we'll go..." },
      { uz: "Agar men hozir chiqmasam, poezdga kech qolaman.", answers: ["If I don't leave now, I will miss the train.", "If I don't leave now, I'll miss the train.", "If I don't go now, I will miss the train."], hint: "If I don't leave/go now, I will/I'll miss..." },
      { uz: "Agar u (qiz bola) ko'p o'qisa, imtihondan o'tadi.", answers: ["If she studies hard, she will pass the exam.", "If she studies a lot, she will pass the exam.", "If she studies hard, she'll pass the test."], hint: "If she studies..., she will/she'll pass..." },
      { uz: "Agar yomg'ir yog'sa, men uyda qolaman.", answers: ["If it rains, I will stay at home.", "If it rains, I'll stay at home."], hint: "If it rains, I will/I'll stay at home." },
      { uz: "Agar vaqtingiz bo'lsa, menga yordam bera olasizmi?", answers: ["Can you help me if you have time?", "Will you be able to help me if you have time?", "Could you help me if you have time?"], hint: "...if you have time?" }
    ]
  },
  {
    id: "a2-relative-clauses-basics-who-which-that", level: "A2", title: "Relative Clauses Basics: Who, Which & That", uz: "Aniqlovchi ergash gaplar asoslari: Who (kim/qaysi odam), Which (qaysi narsa/hayvon) va That",
    situation: "Siz qaysi odam yoki qaysi narsa haqida gapirayotganingizni aniq ko'rsatyapsiz: «Menga ingliz tilini o'rgatgan o'qituvchi juda yaxshi. Men kecha sotib olgan kitob juda qiziqarli. Menga yordam beradigan odam kerak.»",
    rule: "Relative clause (aniqlovchi ergash gap) oldingi otni aniqlab, qo'shimcha ma'lumot beradi. Odamlarga ishora qilish uchun 'WHO' yoki 'THAT' ('The man who/that helped me...'), narsalar, hayvonlar yoki g'oyalarga ishora qilish uchun esa 'WHICH' yoki 'THAT' ('The book which/that I bought...') ishlatiladi. A2 bosqichida 'that' odamlar uchun ham, narsalar uchun ham keng qo'llanadi, lekin 'who' (odam) va 'which' (narsa) farqini aniq bilish juda muhim.",
    formula: "1) Odamlarga: ... + [odam oti] + WHO / THAT + Fe'l / Ega + Fe'l  ||  2) Narsalarga: ... + [narsa oti] + WHICH / THAT + Fe'l / Ega + Fe'l",
    compare: "O'zbek tilida «meni kutayotgan yigit» yoki «siz o'qigan kitob» kabi sifatdoshli/aniqlovchili birikmalar otdan OLDIN turadi. Ingliz tilida esa aniqlovchi ergash gap otdan KEYIN qo'yiladi va 'who', 'which' yoki 'that' bog'lovchi so'zi bilan boshlanadi ('The boy who is waiting for me...', 'The book that you read...').",
    exceptions: [
      { word: "Odamlar uchun 'WHICH' ishlatilmaydi — faqat 'WHO' yoki 'THAT'!", sound: "To'g'ri: The teacher who helps us is kind.  |  XATO: 'The teacher which helps us...'", note: "'Which' faqat narsalar, hayvonlar va hodisalar uchun ishlatiladi." },
      { word: "Ergash gap ichida takroriy olmosh ('he/she/it/them') QO'YILMAYDI!", sound: "To'g'ri: That is the man who lives next door.  |  XATO: 'That is the man who he lives next door.'", note: "'Who' allaqachon o'sha odam o'rnida turibdi, shuning uchun 'he/she' ortiqcha." },
      { word: "A2 darajasida 'that' odam ham, narsa ham uchun mos keladi", sound: "She is the girl that won the prize. (= who won).  |  This is the phone that I bought. (= which I bought).", note: "Lekin rasmiy va aniq uslubda odam uchun 'who', narsa uchun 'which' tanlash eng yaxshi odat." },
      { word: "Agar 'who/which/that' dan keyin yangi ega kelsa ('the book I bought'), 'which/that' tushib qolishi ham mumkin", sound: "The book (which/that) I read yesterday was great.", note: "Levin A2 mashqlari va aniq gap tuzishda 'who / which / that' ni yozib ko'rsatish qoidani mustahkamlaydi." }
    ],
    examples: [
      { en: "I know a person who speaks four languages.", uz: "Men to'rt tilda gapiradigan odamni bilaman." },
      { en: "She bought a laptop which is very fast.", uz: "U juda tez ishlaydigan noutbuk sotib oldi." },
      { en: "The student that sits near the window is my cousin.", uz: "Deraza yonida o'tiradigan o'quvchi mening amakimning/xolamning/tog'amning/ammamning farzandi (qarindoshim)." },
      { en: "This is the film that everyone is talking about.", uz: "Bu hamma gapirayotgan film." },
      { en: "Do you know the man who called this morning?", uz: "Bugun ertalab qo'ng'iroq qilgan odamni taniysizmi?" },
      { en: "I lost the key which opens the front door.", uz: "Kirish eshigini ochadigan kalitni yo'qotib qo'ydim." },
      { en: "We visited a museum that has old manuscripts.", uz: "Biz qadimiy qo'lyozmalari bor muzeyga bordik." }
    ],
    mistake: { wrong: "The boy which helped me is my friend. / That is the man who he works here. / I bought a book who is interesting. / The car that it is red is mine.", right: "The boy who helped me is my friend. / That is the man who works here. / I bought a book which is interesting. / The car that is red is mine.", note: "Odam uchun 'who/that', narsa uchun 'which/that' ishlating; 'who he' yoki 'that it' kabi ortiqcha olmosh qo'ymang." },
    exercises: [
      { uz: "Menga yordam bergan odam juda mehribon edi.", answers: ["The person who helped me was very kind.", "The man who helped me was very kind.", "The person that helped me was very kind."], hint: "The person/man + who/that + helped me..." },
      { uz: "Men kecha ko'rgan film juda qiziqarli edi.", answers: ["The film that I watched yesterday was very interesting.", "The movie which I watched yesterday was very interesting.", "The film which I saw yesterday was very interesting."], hint: "The film/movie + which/that + I watched/saw yesterday..." },
      { uz: "Ingliz tilini o'rgatadigan o'qituvchi darsni yaxshi tushuntiradi.", answers: ["The teacher who teaches English explains the lesson well.", "The teacher that teaches English explains lessons well."], hint: "The teacher + who/that + teaches English..." },
      { uz: "Bu siz yozgan dasturmi?", answers: ["Is this the program that you wrote?", "Is this the programme which you wrote?", "Is this the app that you made?"], hint: "...the program/app + which/that + you wrote/made?" },
      { uz: "Biz yashaydigan uy katta emas.", answers: ["The house that we live in is not big.", "The house which we live in isn't big.", "The house that we live in isn't big."], hint: "The house + which/that + we live in..." }
    ]
  },
  {
    id: "b1-present-continuous-vs-present-simple", level: "B1", title: "Present Continuous vs Present Simple: Habits, Facts, Temporary Actions & Change", uz: "Hozirgi davomli va Hozirgi oddiy zamon: Doimiy odat, umumiy haqiqat hamda vaqtinchalik jarayon yoki o'zgarishlar farqi",
    situation: "Siz kundalik tartibingiz, doimiy haqiqatlar va hozirgi vaqtinchalik yoki o'zgaruvchan holatlaringiz haqida aniq farqlab gapiryapsiz: «Men har kuni soat 8 da ishga boraman, lekin bu hafta qishloqdagi uyimizda ishlayapman. Kunlar kundan-kunga qisqaryapti.»",
    rule: "B1 bosqichida Present Simple va Present Continuous shunchaki 'har kuni' va 'hozir' so'zlariga bog'lanib qolmasdan, ma'no va nuqta-nazar farqi bilan qo'llanadi: 1) PRESENT SIMPLE — doimiy odatlar, takrorlanadigan ishlar, umumiy/ilmiy haqiqatlar va o'zgarmas holatlar ('I work at night', 'Water boils at 100°C'). 2) PRESENT CONTINUOUS — ayni gapirilayotgan paytdagi harakat ('I'm writing code right now'), hozirgi davrdagi VAQTINCHALIK holat ('I am staying with my grandparents this week', garchi ayni shu soniyada uxlamayotgan bo'lsangiz ham), hamda davom etayotgan O'ZGARISH / RIVOJLANISH ('English is becoming more important', 'The weather is getting colder').",
    formula: "1) Present Simple: Ega + V1 / Vs  |  do/does not + V1  |  Do/Does + Ega + V1?  ||  2) Present Continuous: Ega + am/is/are + V-ing  |  am/is/are not + V-ing  |  Am/Is/Are + Ega + V-ing?",
    compare: "O'zbek tilida «Men dasturlashni o'rganyapman» degan gap ham doimiy/hozirgi jarayonni, ham shu oylardagi umumiy mashg'ulotni bildirishi mumkin. Ingliz tilida esa doimiy/odatdagi ishda Present Simple ('I study every day'), vaqtinchalik yoki o'zgarayotgan jarayonda esa Present Continuous ('I'm working on a new project this month', 'My speaking is improving') aniq farqlanadi.",
    exceptions: [
      { word: "Vaqtinchalik holat ('this week / these days') uchun Present Continuous ishlating!", sound: "I usually live in the city, but I am staying in the village this week. ('I stay in the village this week' vaqtinchalik farqni susaytiradi).", note: "Oddiy odat va vaqtinchalik istisnoni yonma-yon qo'yish B1 nutqini tabiiy qiladi." },
      { word: "O'zgarish va rivojlanish ('get, become, improve, change, grow') ko'pincha Continuous da keladi!", sound: "Your English is getting better. / Prices are rising. / The city is changing fast.", note: "Jarayon endi kechayotganini ko'rsatish uchun 'is/are + V-ing' juda mos." },
      { word: "Holat fe'llari ('know, want, like, believe, need, understand') odatda Continuous da kelmaydi!", sound: "I understand the rule now. ('I am understanding' QAT'IYAN XATO!).", note: "Agar holat fe'li Continuous da kelsa ('I'm thinking about it'), ma'nosi o'zgarib, faol jarayonga aylanadi." },
      { word: "'Always + Present Continuous' — ba'zida takrorlanishdan norozilik yoki hayrat ohangini beradi", sound: "He is always losing his keys! (Deyarli har kuni — biroz g'ashga tegadigan odat).", note: "Oddiy neytral odat uchun esa Present Simple ('He always loses his keys') ishlating." }
    ],
    examples: [
      { en: "I usually drink tea in the morning, but I'm drinking coffee today.", uz: "Men odatda ertalab choy ichaman, lekin bugun qahva ichyapman." },
      { en: "The earth goes around the sun, and the climate is changing.", uz: "Yer quyosh atrofida aylanadi va iqlim o'zgaryapti." },
      { en: "She is working from home this week because the office is being repaired.", uz: "Ofis ta'mirlanayotgani uchun u bu hafta uydan ishlayapti." },
      { en: "More and more students are studying online these days.", uz: "Bu kunlarda tobora ko'proq o'quvchilar onlayn o'qimoqda." },
      { en: "I don't know the exact answer, but I'm checking it right now.", uz: "Aniq javobni bilmayman, lekin hozir tekshirib ko'ryapman." },
      { en: "He speaks English fluently, and he is learning German too.", uz: "U ingliz tilida ravon gapiradi va nemis tilini ham o'rganyapti." },
      { en: "It's getting dark earlier every evening in winter.", uz: "Qishda har oqshom qorong'i ertaroq tushyapti." }
    ],
    mistake: { wrong: "I am understanding what you mean. / I work in Tashkent this week (vaqtinchalik). / Water is boiling at 100°C (umumiy haqiqat). / My English get better.", right: "I understand what you mean. / I'm working in Tashkent this week. / Water boils at 100°C. / My English is getting better.", note: "Holat fe'lini ('understand') Continuous qilmang; vaqtinchalik va o'zgarish jarayoniga 'am/is/are + V-ing', umumiy haqiqatga esa Present Simple ishlating." },
    exercises: [
      { uz: "Men odatda ertalab yuguraman, lekin bugun yomg'ir yog'yapti.", answers: ["I usually run in the morning, but it is raining today.", "I usually run in the morning, but it's raining today."], hint: "usually run (Simple) ... is raining (Continuous)" },
      { uz: "U (qiz bola) bu oy yangi loyiha ustida ishlayapti.", answers: ["She is working on a new project this month.", "She's working on a new project this month."], hint: "vaqtinchalik jarayon -> is working ... this month" },
      { uz: "Sizning ingliz tilingiz tobora yaxshilanyapti.", answers: ["Your English is getting better.", "Your English is improving."], hint: "o'zgarish -> is getting better / is improving" },
      { uz: "Men bu so'zning ma'nosini tushunmayman.", answers: ["I don't understand the meaning of this word.", "I do not understand the meaning of this word."], hint: "understand -> don't understand" },
      { uz: "Havo kundan-kunga sovib boryapti.", answers: ["The weather is getting colder day by day.", "It is getting colder day by day.", "It's getting colder day by day."], hint: "o'zgarish -> is getting colder" }
    ]
  },
  {
    id: "b1-stative-vs-dynamic-verbs", level: "B1", title: "Stative vs Dynamic Verbs: States, Feelings & Dual-Meaning Verbs", uz: "Holat va Harakat fe'llari: Holat fe'llari, his-tuyg'ular hamda ikki xil ma'noda keladigan fe'llar (think, have, look, taste, feel)",
    situation: "Siz fikringizni, ishonchingizni va ayni paytdagi harakatingizni farqlab aytyapsiz: «Men bu fikrga qo'shilaman. Men hozir bu kodni qanday ishlashini o'ylab ko'ryapman. Tushlik qilyapman — keyinroq qo'ng'iroq qilaman.»",
    rule: "B1 bosqichida fe'llar ikki asosiy turga bo'linadi: 1) STATIVE VERBS (holat fe'llari) — davom etayotgan harakatni emas, balki fikr, his-tuyg'u, egalik yoki holatni bildiradi ('know, believe, understand, want, like, love, hate, need, belong, seem, own'). Ular odatda Continuous ('-ing') da ishlatilmaydi. 2) DYNAMIC VERBS (harakat fe'llari) — jismoniy yoki faol jarayonni bildiradi ('run, write, build, study, cook') va Continuous da erkin ishlatiladi. 3) IKKI MA'NOLI FE'LLAR ('think, have, look, taste, smell, feel') — holat bildirsa Present Simple ('I think you're right' = fikrimcha), faol jarayon yoki tajriba bildirsa esa Present Continuous ('I'm thinking about the exam' = o'ylayapman; 'I'm having dinner' = kechki ovqat yeyapman) shaklida keladi.",
    formula: "1) Holat ma'nosi -> Present Simple: Ega + V1/Vs (I think / I have / It tastes)  ||  2) Jarayon/Harakat ma'nosi -> Present Continuous: Ega + am/is/are + V-ing (I'm thinking / I'm having / I'm tasting)",
    compare: "O'zbek tilida «Men hozir o'ylayapman» ham, «Menimcha, bu to'g'ri» ham «o'yla-» o'zagi bilan aytiladi. Ingliz tilida esa fikr bildirishda 'I think...' (Simple), hozir fikr yuritish jarayonida esa 'I am thinking...' (Continuous) ishlatiladi; 'have' esa egalikda ('I have two brothers') Continuous bo'lmaydi, lekin ovqatlanish/dam olish/dush olishda ('I'm having lunch / a shower') Continuous bo'ladi.",
    exceptions: [
      { word: "'Think': fikr bildirishda Simple, o'ylash jarayonida Continuous!", sound: "I think this plan works. (Fikrim)  |  I'm thinking about buying a new laptop. (Hozir shu haqda o'ylayapman).", note: "Ayniqsa gapirish va yozishda 'I think' ni 'I'm thinking' bilan aralashtirmang." },
      { word: "'Have': egalikda Continuous YO'Q, hodisa/harakatda BOR!", sound: "She has a lot of books. ('She is having a lot of books' XATO!).  |  She is having a break right now. (Tanaffus qilyapti).", note: "'Have breakfast/lunch/dinner/tea/a rest/a bath' iboralari jarayon sifatida '-ing' oladi." },
      { word: "'Look / Taste / Smell': holatni ko'rsatganda Simple, sinab ko'rish/qarash jarayonida Continuous!", sound: "The soup tastes good. (Mazasini bildiradi).  |  The chef is tasting the soup. (Mazasini tatib ko'ryapti).", note: "Shuningdek, 'You look tired' (ko'rinishingiz) ham, 'You're looking tired today' (bugungi ko'rinish) ham uchraydi, lekin 'look at' (qaramoq) doim faol fe'l." },
      { word: "'Feel': o'zini his qilishda Simple ham, Continuous ham deyarli bir xil ma'noda ishlatiladi!", sound: "I feel tired. / I'm feeling tired today. (Ikkalasi ham tabiiy).", note: "'Feel' holat fe'llari ichida eng moslashuvchan fe'llardan biri." }
    ],
    examples: [
      { en: "I don't believe what he said yesterday.", uz: "Men uning kecha aytganiga ishonmayman." },
      { en: "Be quiet — I'm thinking about how to solve this problem.", uz: "Jim bo'ling — bu masalani qanday yechish haqida o'ylayapman." },
      { en: "She has two brothers, and she is having lunch with them now.", uz: "Uning ikkita akasi/ukasi bor va u hozir ular bilan tushlik qilyapti." },
      { en: "This coffee smells amazing, and it tastes very strong.", uz: "Bu qahvaning hidi ajoyib va ta'mi juda quyuq/o'tkir." },
      { en: "The cook is tasting the sauce to check the salt.", uz: "Oshpaz tuzini tekshirish uchun qaylani tatib ko'ryapti." },
      { en: "Whose phone does this belong to? — It belongs to me.", uz: "Bu telefon kimga tegishli? — Menga tegishli." },
      { en: "I need a few minutes to finish this task.", uz: "Bu vazifani tugatish uchun menga bir necha daqiqa kerak." }
    ],
    mistake: { wrong: "I am knowing the answer. / She is having a red car. / I'm thinking you are right. / This soup is tasting salty (holatni aytganda).", right: "I know the answer. / She has a red car. / I think you are right. / This soup tastes salty.", note: "'Know', 'have' (egalik), 'think' (fikr), 'taste' (holat) kabi holatlarda Present Simple ishlating." },
    exercises: [
      { uz: "Menimcha (fikrimcha), bugun dars juda foydali bo'ladi.", answers: ["I think the lesson will be very useful today.", "I think today's lesson will be very useful.", "I think the class will be very useful today."], hint: "fikr bildirish -> I think..." },
      { uz: "Hozir javob bera olmayman — men nonushta qilyapman.", answers: ["I can't answer right now — I'm having breakfast.", "I can't answer now — I am having breakfast.", "I cannot answer right now; I'm having breakfast."], hint: "jarayon -> I'm having breakfast" },
      { uz: "Bu kitob kimga tegishli?", answers: ["Who does this book belong to?", "Whose book is this?"], hint: "belong to -> Who does this book belong to?" },
      { uz: "U (qiz bola) hozir yangi reja haqida o'ylayapti.", answers: ["She is thinking about a new plan right now.", "She's thinking about a new plan now.", "She is thinking about a new plan."], hint: "o'ylash jarayoni -> is thinking about" },
      { uz: "Menga yordamingiz juda kerak.", answers: ["I really need your help.", "I need your help very much.", "I need your help a lot."], hint: "need (holat fe'li) -> I need..." }
    ]
  },
  {
    id: "b1-past-simple-vs-past-continuous", level: "B1", title: "Past Simple vs Past Continuous: Completed Actions & Background Processes", uz: "O'tgan oddiy va O'tgan davomli zamon: O'tmishdagi yakunlangan voqealar hamda davomli fon yoki parallel jarayonlar",
    situation: "Siz o'tmishdagi bir voqea sodir bo'lgan paytda nima davom etayotganini yoki bir-biriga bog'liq ketma-ket ishlarni aniq aytyapsiz: «Men kod yozayotganimda, internet uzilib qoldi. U kelganida, biz dars qilayotgan edik. Men uyga kirdim, choy damladim va o'qidim.»",
    rule: "B1 bosqichida Past Simple va Past Continuous o'tmishdagi voqealarning o'zaro munosabatini ko'rsatadi: 1) PAST SIMPLE — o'tmishda boshlanib, o'tmishda yakunlangan aniq ish yoki birin-ketin sodir bo'lgan voqealar zanjiri ('I arrived, opened my laptop, and started working'). 2) PAST CONTINUOUS — o'tmishdagi ma'lum bir lahzada yoki boshqa bir voqea sodir bo'lgan paytda DAVOM ETAYOTGAN jarayon/fon ('I was writing code when the power went out') yoki bir vaqtda kechayotgan ikki jarayon ('While I was studying, she was reading').",
    formula: "1) Past Simple: Ega + V2 (-ed / noto'g'ri shakl)  |  didn't + V1  |  Did + Ega + V1?  ||  2) Past Continuous: Ega + was/were + V-ing  |  wasn't/weren't + V-ing  |  Was/Were + Ega + V-ing?  ||  Bog'lanish: Past Continuous + when/while + Past Simple (yoki While + Past Continuous, Past Simple)",
    compare: "O'zbek tilida «Men dars qilayotganimda, u qo'ng'iroq qildi» gapida davomli jarayon («qilayotganimda») va tugallangan ish («qo'ng'iroq qildi») tabiiy ajralib turadi, lekin oddiy ketma-ket voqealarda ham ba'zan o'zbekcha tarjima oxirida bir xil ohang sezilishi mumkin. Ingliz tilida esa fon/jarayon uchun 'was/were + V-ing', yakunlangan yoki ketma-ket voqea uchun esa Past Simple (V2 / didn't + V1) aniq ishlatiladi.",
    exceptions: [
      { word: "Ketma-ket sodir bo'lgan voqealarda Past Continuous emas, PAST SIMPLE ishlating!", sound: "When I saw him, I smiled and said hello. (Ko'rdim -> jilmaydim -> salomlashdim — ketma-ketlik).", note: "Agar voqealar birin-ketin bo'lsa, 'was smiling / was saying' noto'g'ri." },
      { word: "Holat fe'llari ('know, want, believe, like, need, have' = egalik) o'tmishda ham Continuous da kelmaydi!", sound: "I knew the answer yesterday. ('I was knowing' XATO!).  |  We were at home when he called.", note: "O'tmishdagi holat uchun 'was/were' yoki Past Simple ishlating." },
      { word: "'When' va 'While' farqi: 'while' ko'pincha davomli jarayon oldida, 'when' esa ikkala holatda ham keladi!", sound: "While we were walking, it started to rain.  |  When the phone rang, I was sleeping.", note: "'While' dan keyin odatda 'was/were + V-ing' keladi." },
      { word: "O'tmishdagi aniq vaqtda ('at 10 p.m. last night') davom etayotgan ish uchun Past Continuous mos!", sound: "At 10 p.m. last night, I was still working on my notes.", note: "Bu aniq soatda jarayon boshlangan va hali tugamagan edi." }
    ],
    examples: [
      { en: "I was reading a book when the electricity went out.", uz: "Elektr o'chib qolganida, men kitob o'qiyotgan edim." },
      { en: "While she was preparing dinner, her brother was fixing the bike.", uz: "U kechki ovqat tayyorlayotgan paytda, akasi/ukasi velosipedni tuzatayotgan edi." },
      { en: "He opened the door, walked into the room, and sat down.", uz: "U eshikni ochdi, xonaga kirdi va o'tirdi." },
      { en: "What were you doing at eight o'clock yesterday evening?", uz: "Kecha kechqurun soat sakkizda nima qilayotgan edingiz?" },
      { en: "They didn't hear the doorbell because they were listening to music.", uz: "Musiqa eshitayotganlari uchun ular eshik qo'ng'irog'ini eshitmadilar." },
      { en: "The train arrived on time while we were waiting on the platform.", uz: "Biz perronda kutib turgan paytimizda, poyezd o'z vaqtida keldi." },
      { en: "I saw a lot of old photos when I cleaned my desk.", uz: "Stolimni tozalayotganimda, ko'plab eski suratlarni ko'rdim." }
    ],
    mistake: { wrong: "When I was arriving home, I was cooking dinner (ketma-ket/oddiy ishda). / While I walked in the park, it rained (jarayon fonida). / I was knowing him for years. / Did you went there yesterday?", right: "When I arrived home, I cooked dinner. / While I was walking in the park, it started to rain. / I knew him for years. / Did you go there yesterday?", note: "Ketma-ket va oddiy o'tmish ishiga V2 ('arrived, cooked, went'), davomli fonga esa 'was/were + V-ing' ishlating; holat fe'llarini Continuous qilmang." },
    exercises: [
      { uz: "Men uxlayotganimda, telefonim jiringladi.", answers: ["When I was sleeping, my phone rang.", "While I was sleeping, my phone rang.", "My phone rang while I was sleeping."], hint: "was sleeping (fon) ... rang (oddiy o'tgan)" },
      { uz: "Kecha soat to'qqizda siz nima qilayotgan edingiz?", answers: ["What were you doing at nine o'clock yesterday?", "What were you doing at 9 p.m. yesterday?", "What were you doing at nine yesterday evening?"], hint: "What were you doing at nine...?" },
      { uz: "U (o'g'il bola) dars tayyorlayotgan paytda, ukasi/singlisi o'ynayotgan edi.", answers: ["While he was studying, his brother was playing.", "While he was studying, his sister was playing.", "He was studying while his brother was playing."], hint: "While he was studying, ... was playing." },
      { uz: "Biz kecha kutubxonaga bordik va ikki soat o'qidik.", answers: ["We went to the library yesterday and studied for two hours.", "Yesterday we went to the library and studied for two hours."], hint: "ketma-ket/tugallangan ish -> went ... and studied" },
      { uz: "Men yomg'ir yog'ayotganida uyga qaytdim.", answers: ["I returned home while it was raining.", "I went back home when it was raining.", "I came home while it was raining."], hint: "returned/went/came home ... while it was raining" }
    ]
  },
  {
    id: "b1-present-perfect-simple-core-meanings", level: "B1", title: "Present Perfect Simple: Core Meanings (Result, Experience & Unfinished Time)", uz: "Hozirgi tugallangan zamon (Present Perfect Simple): Asosiy ma'nolari — Hozirgi natija, Hayotiy tajriba va Tugallanmagan vaqt",
    situation: "Siz o'tmishda boshlangan yoki sodir bo'lgan ishning hozirgi kunga ta'sirini, tajribangizni va hali tugamagan davrni aniq aytyapsiz: «Men kalitimni yo'qotib qo'ydim — hozir ichkariga kira olmayman. Men hech qachon bunday qiyin masala ko'rmaganman. Bugun ikkita darsni tugatdim.»",
    rule: "B1 bosqichida Present Perfect Simple ('have/has + V3') o'tmishdagi aniq vaqtni aytmasdan, ishning HOZIRGI holat bilan aloqasini ko'rsatadi: 1) HOZIRGI NATIJA — o'tmishda qilingan ish natijasi hozir ko'rinib turibdi ('I have lost my key' = hozir menda kalit yo'q). 2) HAYOTIY TAJRIBA — butun hayot davomida biror ishni qilgan yoki qilmaganingiz ('Have you ever visited Samarkand?', 'I have never eaten sushi'). 3) TUGALLANMAGAN VAQT / YAQIINDA YAKUNLANGAN ISH — hali o'tib ketmagan vaqt oralig'i ('today', 'this week', 'this year') yoki yaqindagi natija ('just', 'already', 'yet', 'recently').",
    formula: "Darak: Ega + have/has + V3 (past participle)  |  Inkor: Ega + haven't/hasn't + V3  |  Savol: Have/Has + Ega + V3?  |  Kalit so'zlar: ever, never, just, already, yet, today, this week, recently",
    compare: "O'zbek tilida «Men kalitimni yo'qotdim» yoki «Bugun ikki sahifa o'qidim» gaplarida o'tgan zamon qo'shimchasi ishlatiladi, lekin hozirgi natija yoki tugallanmagan kun hissi kontekstdan bilinadi. Ingliz tilida esa o'tmishdagi aniq vaqt ('yesterday', 'in 2024', 'two days ago') aytilmasa va natija/tajriba/bugungi kun muhim bo'lsa, Present Perfect Simple ('I have lost...', 'I have read...') qo'llanadi.",
    exceptions: [
      { word: "Aniq o'tmish vaqt ('yesterday, last night, two days ago, in 2023') bilan Present Perfect ISHLATILMAYDI!", sound: "To'g'ri: I finished the task yesterday.  |  XATO: 'I have finished the task yesterday.'", note: "Aniq o'tmish vaqt aytilsa, har doim Past Simple ('finished') ishlating." },
      { word: "'Gone to' vs 'Been to' — borib kelish va hali qaytmaslik farqi!", sound: "He has gone to Tashkent. (Hozir u yerda — hali qaytmadi).  |  He has been to Tashkent. (Borgan va qaytib kelgan — tajriba).", note: "'I have been to...' sayohat tajribasini aytishda juda tabiiy." },
      { word: "'Ever' savol va ba'zi kuchaytiruv gaplarda, 'Never' esa ijobiy fe'l bilan ishlatiladi!", sound: "Have you ever tried this?  |  I have never forgotten your advice. ('I haven't never' XATO — qo'sh inkor bo'lmaydi).", note: "'Never' o'zi inkor ma'no beradi." },
      { word: "'Yet' savol va inkor gap oxirida, 'Just' va 'Already' esa ko'pincha 'have/has' va 'V3' o'rtasida turadi!", sound: "She has just arrived. / Have you finished yet? / I haven't sent it yet.", note: "Amerika inglizchasida ba'zan 'Did you finish yet?' ham uchraydi, lekin standart B1 qolipda 'Have you finished yet?' asosiy." }
    ],
    examples: [
      { en: "I have forgotten my password, so I can't log in right now.", uz: "Parolimni unutib qo'ydim, shuning uchun hozir tizimga kira olmayapman." },
      { en: "Have you ever worked on a night shift?", uz: "Siz hech tungi smenada ishlaganmisiz?" },
      { en: "She has never failed an exam in her life.", uz: "U hayotida biror marta ham imtihondan yiqilmagan." },
      { en: "We have already completed three units this week.", uz: "Biz bu hafta allaqachon uchta unitni tugatdik." },
      { en: "He hasn't replied to my message yet.", uz: "U hali mening xabarimga javob bermadi." },
      { en: "I have just written the first draft of the note.", uz: "Men qaydning birinchi qoralamasini hozirgina yozib tugatdim." },
      { en: "I have been to Bukhara twice.", uz: "Men Buxoroda ikki marta bo'lganman." }
    ],
    mistake: { wrong: "I have saw that movie last week. / She has went to the market (hali qaytmagan). / I haven't never seen him. / Have you finished already? (savolda ko'pincha 'yet' tabiiy).", right: "I saw that movie last week. / She has gone to the market. / I have never seen him. / Have you finished yet?", note: "Aniq o'tmish vaqt ('last week') bilan Past Simple ('saw') ishlating; 'go' ning V3 shakli 'gone' ('went' emas); qo'sh inkor ('haven't never') qo'ymang." },
    exercises: [
      { uz: "Men kalitimni yo'qotib qo'ydim — uni topa olmayapman.", answers: ["I have lost my key — I can't find it.", "I've lost my key; I can't find it.", "I have lost my keys — I can't find them."], hint: "have lost (V3) -> hozirgi natija" },
      { uz: "Siz hech qachon samolyotda uchganmisiz?", answers: ["Have you ever flown on an airplane?", "Have you ever flown in a plane?", "Have you ever travelled by plane?"], hint: "Have you ever + flown (V3)..." },
      { uz: "U (qiz bola) hali nonushta qilmagan.", answers: ["She hasn't had breakfast yet.", "She has not had breakfast yet.", "She hasn't eaten breakfast yet."], hint: "hasn't + had/eaten + ... + yet" },
      { uz: "Biz bu hafta ikkita yangi loyiha boshladik.", answers: ["We have started two new projects this week.", "We've started two new projects this week."], hint: "have/we've started ... this week" },
      { uz: "Men hozirgina yangi so'zlarni qoralamaga yozib qo'ydim.", answers: ["I have just written the new words in my notebook.", "I've just written the new words in my notebook.", "I have just noted down the new words."], hint: "have/I've just + written (V3)" }
    ]
  },
  {
    id: "b1-present-perfect-vs-past-simple", level: "B1", title: "Present Perfect vs Past Simple: Finished Time vs Present Relevance", uz: "Hozirgi tugallangan (Present Perfect) va O'tgan oddiy (Past Simple) zamon farqi: Tugallangan o'tmish vaqt hamda hozirgi natija",
    situation: "Siz bir xil voqeani ikki xil nuqtai nazardan — hozirgi natija yoki tugallangan vaqt nuqtai nazaridan aniq aytyapsiz: «Men mashqni tugatdim — mana tayyor. Men mashqni kecha kechqurun tugatgan edim. Siz qachon keldingiz?»",
    rule: "B1 bosqichida Present Perfect ('have/has + V3') va Past Simple ('V2 / didn't + V1') o'rtasidagi asosiy chegara VAQTNING TUGALLANGAN-TUGALLANMAGANLIGINDA va HOZIRGI NATIJA / TAJRIBA urg'usidadir: 1) PRESENT PERFECT — aniq o'tmish vaqt aytilmaydi; gapning diqqat markazida HOZIRGI holat, natija, tajriba yoki hali yakunlanmagan davr turadi ('I have sent the file', 'Have you ever been there?'). 2) PAST SIMPLE — o'tmishdagi tugallangan payt yoki aniq vaqt ('yesterday', 'at 7 p.m.', 'two days ago', 'when I was a child', 'in 2024') ko'rsatilganda yoki oddiy o'tmish voqeani/savolni ('When did you arrive?') aytganda ishlatiladi.",
    formula: "1) Present Perfect (hozirgi natija / vaqtsiz tajriba): Ega + have/has + V3  ||  2) Past Simple (aniq o'tmish vaqt / tugallangan voqea): Ega + V2 (didn't + V1) + yesterday/ago/last.../in [year]",
    compare: "O'zbek tilida «Men kecha keldim» ham, «Men keldim» ham «-di» qo'shimchasi bilan aytiladi va qaysi holatda hozirgi natija yoki o'tmish vaqt asosiy ekanligi ohang/kontekstdan anglashiladi. Ingliz tilida esa 'yesterday / last week / ago' kabi aniq o'tmish ishorasi bo'lsa, 'have/has + V3' emas, faqat Past Simple ('I arrived yesterday', 'We finished last night') qo'llanadi.",
    exceptions: [
      { word: "'When did ...?' savoli DOIM Past Simple bilan boshlanadi!", sound: "When did you start learning English? ('When have you started...?' XATO!).", note: "Qachonligini ('when') so'raganda, javob o'tmishdagi aniq vaqtga qaratilgan bo'ladi." },
      { word: "Savol Present Perfect da boshlanib, tafsilot Past Simple ga o'tishi juda tabiiy!", sound: "Have you ever visited Bukhara? — Yes, I went there two years ago.", note: "Avval umumiy tajriba (Present Perfect), keyin qachon borgani (Past Simple) aytiladi." },
      { word: "'Today / this morning / this week' vaqt tugagan yoki tugamaganiga qarab o'zgaradi!", sound: "I haven't seen him today. (Bugun hali tugamadi).  |  I didn't see him this morning (hozir kechqurun — ertalab tugagan).", note: "Agar aytilayotgan vaqt oralig'i allaqachon o'tib ketgan bo'lsa, Past Simple ishlating." },
      { word: "'Ago' har doim Past Simple bilan ishlatiladi!", sound: "I finished the book three days ago. ('I have finished... three days ago' XATO!).", note: "'Ago' o'tmishdagi aniq masofani ko'rsatadi." }
    ],
    examples: [
      { en: "I have lost my notes, so I can't review them right now.", uz: "Qaydlarimni yo'qotib qo'ydim, shuning uchun hozir ularni takrorlay olmayapman." },
      { en: "I lost my notes at the library yesterday afternoon.", uz: "Men kecha tushdan keyin kutubxonada qaydlarimni yo'qotdim." },
      { en: "When did you buy that new keyboard?", uz: "Siz o'sha yangi klaviaturani qachon sotib oldingiz?" },
      { en: "She has worked on three projects this month.", uz: "U bu oy uchta loyiha ustida ishladi (oy hali davom etmoqda)." },
      { en: "We finished the meeting an hour ago.", uz: "Biz majlisni bir soat oldin tugatdik." },
      { en: "Have you finished your homework? — Yes, I finished it ten minutes ago.", uz: "Uy vazifangizni tugatdingizmi? — Ha, o'n daqiqa oldin tugatdim." },
      { en: "He didn't come to work last night.", uz: "U kecha tunda ishga kelmadi." }
    ],
    mistake: { wrong: "I have bought this phone last year. / When have you arrived? / She has went home two hours ago. / Did you ever seen that film?", right: "I bought this phone last year. / When did you arrive? / She went home two hours ago. / Have you ever seen that film?", note: "'last year', 'two hours ago' va 'When...?' bilan Past Simple ('bought, arrived, went') ishlating; umumiy tajribada esa 'Have you ever seen...?' qo'llang." },
    exercises: [
      { uz: "Men bu vazifani kecha kechqurun bajardim.", answers: ["I did this task last night.", "I completed this task yesterday evening.", "I finished this task last night."], hint: "last night / yesterday evening -> Past Simple (did/completed/finished)" },
      { uz: "Men bu vazifani bajarib bo'ldim — tekshirib ko'rishingiz mumkin.", answers: ["I have finished this task — you can check it.", "I've finished this task; you can check it.", "I have completed this task — you can check it."], hint: "hozirgi natija -> have finished / I've finished" },
      { uz: "Siz o'sha kitobni qachon o'qidingiz?", answers: ["When did you read that book?", "When did you read the book?"], hint: "When did you + V1...?" },
      { uz: "U (o'g'il bola) ikki kun oldin Toshkentga ketdi.", answers: ["He went to Tashkent two days ago."], hint: "two days ago -> went" },
      { uz: "Siz hech qachon bu shaharda bo'lganmisiz?", answers: ["Have you ever been to this city?", "Have you ever been in this city?"], hint: "Have you ever been to...?" }
    ]
  },
  {
    id: "b1-present-perfect-continuous-vs-present-perfect-simple", level: "B1", title: "Present Perfect Continuous vs Present Perfect Simple: Duration, Process & Result", uz: "Hozirgi tugallangan davomli va Hozirgi tugallangan oddiy zamon: Harakat davomiyligi, jarayon hamda natija farqi",
    situation: "Siz biror ishning qanchadan beri davom etayotganini, jarayonni yoki erishilgan aniq natijani farqlab aytyapsiz: «Men ikki soatdan beri ingliz tili grammatikasini mashq qilyapman. Bugun uchta unitni tugatdim. Qo'llarim kir — mashinani tuzatayotgan edim.»",
    rule: "B1 bosqichida Present Perfect Continuous ('have/has been + V-ing') va Present Perfect Simple ('have/has + V3') o'rtasidagi farq JARAYON/DAVOMIYLIK va YAKUNLANGAN NATIJA o'rtasidadir: 1) PRESENT PERFECT CONTINUOUS — hozirgacha davom etayotgan yoki yaqinda to'xtagan jarayonning DAVOMIYLIGINI ('how long', 'for', 'since') va faoliyatni ta'kidlaydi ('I have been studying for two hours', 'It has been snowing since morning'). 2) PRESENT PERFECT SIMPLE — erishilgan NATIJA, miqdor yoki sonni ('how many / how much / how many times') ta'kidlaydi ('I have read 15 pages', 'She has visited the museum three times'), shuningdek holat fe'llarida ('know, have, be, want') davomiylikni ifodalash uchun ham ishlatiladi ('I have known him for five years').",
    formula: "1) Present Perfect Continuous (jarayon / davomiylik): Ega + have/has been + V-ing + for/since  ||  2) Present Perfect Simple (natija / miqdor / holat): Ega + have/has + V3",
    compare: "O'zbek tilida «Men ikki soatdan beri ishlayapman» ham, «Men ikki vazifani bajardim» ham tabiiy eshitiladi, lekin ingliz tilida jarayon davomiyligiga urg'u berganda 'have/has been + V-ing' ('I have been working for two hours'), aniq bajarilgan hajm/natijani aytganda esa 'have/has + V3' ('I have finished two tasks') qo'llanadi.",
    exceptions: [
      { word: "Miqdor yoki necha marta bajarilganini aytganda Present Perfect SIMPLE ishlating!", sound: "I have written five emails today. ('I have been writing five emails' odatda tabiiy emas — miqdor tugallangan natijani bildiradi).", note: "'How many / How much' savollari ko'pincha Present Perfect Simple bilan keladi." },
      { word: "Holat fe'llari ('know, believe, own, belong, like') Continuous da kelmaydi!", sound: "I have known him since 2022. ('I have been knowing' QAT'IYAN XATO!).", note: "Davomiylik ('since 2022') bo'lsa ham, holat fe'li Present Perfect Simple da turadi." },
      { word: "'Live' va 'Work' fe'llarida ikkala shakl ham ko'pincha deyarli bir xil ma'noda ishlatiladi!", sound: "She has lived here for three years. / She has been living here for three years.", note: "B1 darajasida ikkalasi ham to'g'ri, lekin jarayon/vaqtinchalik hissida '-ing' ko'proq ko'rinadi." },
      { word: "Hozir ko'rinib turgan alomat/iz (natija) uchun Continuous juda tabiiy!", sound: "Why are you tired? — I have been working all night.", note: "Ishning o'zi hozirgina tugagan bo'lsa ham, uning ta'siri hozir seziladi." }
    ],
    examples: [
      { en: "I have been practicing English for an hour and a half.", uz: "Men bir yarim soatdan beri ingliz tilini mashq qilyapman." },
      { en: "She has written four articles this week.", uz: "U bu hafta to'rtta maqola yozdi (tugallangan natija/miqdor)." },
      { en: "It has been raining since early this morning.", uz: "Bugun erta tongdan beri yomg'ir yog'yapti." },
      { en: "We have known each other for more than five years.", uz: "Biz besh yildan ortiq vaqtdan beri bir-birimizni taniymiz." },
      { en: "He is out of breath because he has been running.", uz: "Yugurgani uchun uning nafasi qisib qolgan." },
      { en: "How many books have you read this month?", uz: "Bu oy nechta kitob o'qidingiz?" },
      { en: "They have been building that house since last spring.", uz: "Ular o'tgan bahordan beri o'sha uyni qurishyapti." }
    ],
    mistake: { wrong: "I have been knowing her for two years. / I have been reading three chapters today (son/miqdor). / How long have you studied? — Since three hours ('since' emas 'for'). / She has been finish the work.", right: "I have known her for two years. / I have read three chapters today. / How long have you been studying? — For three hours. / She has been finishing the work (yoki She has finished the work).", note: "'Know' bilan 'have known' ishlating; tugallangan son/miqdorga 'have read three chapters' deng; uch soatlik davomiylik oldida 'for three hours' qo'llang." },
    exercises: [
      { uz: "Men ikki soatdan beri shu vazifa ustida ishlayapman.", answers: ["I have been working on this task for two hours.", "I've been working on this task for two hours.", "I have been working on this assignment for two hours."], hint: "have/I've been working ... for two hours" },
      { uz: "Men bugun allaqachon uchta mashqni bajardim.", answers: ["I have already done three exercises today.", "I've already done three exercises today.", "I have completed three exercises today."], hint: "miqdor/natija -> have/I've ... done three exercises" },
      { uz: "U (qiz bola) ertalabdan beri dars tayyorlayapti.", answers: ["She has been studying since morning.", "She's been studying since this morning.", "She has been studying since early morning."], hint: "has/She's been studying since morning" },
      { uz: "Biz ularni o'tgan yildan beri taniymiz.", answers: ["We have known them since last year.", "We've known them since last year."], hint: "know -> have/We've known ... since last year" },
      { uz: "Siz bu oy nechta yangi so'z o'rgandingiz?", answers: ["How many new words have you learned this month?", "How many new words have you learnt this month?"], hint: "How many new words have you learned...?" }
    ]
  },
  {
    id: "b1-past-perfect-simple", level: "B1", title: "Past Perfect Simple: Actions Before Another Past Event (Had + V3)", uz: "O'tgan tugallangan zamon (Past Perfect Simple): O'tmishdagi boshqa voqeadan oldin sodir bo'lgan ish (had + V3)",
    situation: "Siz o'tmishdagi ikki voqeadan qaysi biri oldinroq bo'lganini aniq ko'rsatyapsiz: «Men vokzalga yetib borganimda, poyezd allaqachon ketib bo'lgan edi. Imtihon boshlanishidan oldin men barcha qoidalarni takrorlab qo'ygan edim.»",
    rule: "Past Perfect Simple ('had + V3') o'tmishdagi ma'lum bir nuqta yoki voqeadan OLDIN sodir bo'lib, yakunlangan ish-harakatni ifodalaydi. Agar gapda ikkita o'tmishdagi ish bo'lsa, oldinroq sodir bo'lgani uchun 'had + V3' (Past Perfect), keyinroq sodir bo'lgani yoki fon bo'lgani uchun esa Past Simple (V2) ishlatiladi ('When I arrived, the train had already left'). Agar voqealar shunchaki birin-ketin bo'lsa va 'oldinroq tugagan' urg'usi bo'lmasa, ikkalasida ham Past Simple yetarli ('I arrived and bought a ticket').",
    formula: "Darak: Ega + had + V3  |  Inkor: Ega + hadn't + V3  |  Savol: Had + Ega + V3?  |  Bog'lanish: Past Simple + when/before + Past Perfect (yoki By the time + Past Simple, Past Perfect)",
    compare: "O'zbek tilida «Men kelganimda, u ketib bo'lgan edi» gapida «ketib bo'lgan edi» birikmasi ishning oldinroq tugaganini aniq ko'rsatadi, lekin oddiy suhbatda ba'zan ikkala fe'l ham oddiy o'tgan zamonda aytilishi mumkin. Ingliz tilida esa o'tmish ichidagi «o'tmishdan ham oldingi» vaqtni ko'rsatish uchun 'had + V3' ('had left', 'had finished') aniq vosita hisoblanadi.",
    exceptions: [
      { word: "Har bir o'tmish gapda 'had + V3' shart emas — faqat 'undan ham oldinroq bo'lgan' ishda ishlating!", sound: "Yesterday I woke up, had breakfast, and went to work. (Oddiy ketma-ketlik — Past Simple yetarli).", note: "Sababsiz 'had + V3' qo'llash gapni og'irlashtiradi." },
      { word: "'Before' va 'After' bilan Past Simple ham, Past Perfect ham ko'pincha mumkin!", sound: "Before we left, we had locked the door. / Before we left, we locked the door.", note: "'Before' yoki 'after' ning o'zi vaqt ketma-ketligini ko'rsatib turadi." },
      { word: "'By the time' («...ga kelib / ...gacha») ko'pincha Past Perfect bilan tabiiy keladi!", sound: "By the time the lesson started, everyone had sat down.", note: "'By the time' o'tmishdagi chegarani belgilaydi." },
      { word: "Noto'g'ri fe'llarning V3 shaklini ('gone, seen, written, taken, eaten') aniq tekshiring!", sound: "She had already gone home when I called. ('had went' QAT'IYAN XATO!).", note: "'Had + V2' emas, har doim 'had + V3'." }
    ],
    examples: [
      { en: "When I reached the station, the train had already left.", uz: "Men stansiyaga yetib borganimda, poyezd allaqachon ketib bo'lgan edi." },
      { en: "She felt tired because she hadn't slept well the night before.", uz: "Oldingi kecha yaxshi uxlamagani uchun u o'zini charchagan his qildi." },
      { en: "By the time we arrived at the hall, the talk had started.", uz: "Biz zalga yetib borgunga qadar, chiqish/nutq boshlanib bo'lgan edi." },
      { en: "I didn't recognize him because I hadn't seen him for years.", uz: "Men uni yillar davomida ko'rmaganim uchun tanimadim." },
      { en: "Had you studied that topic before the test began?", uz: "Test boshlanishidan oldin siz o'sha mavzuni o'rganganmidingiz?" },
      { en: "He realized he had left his charger at home.", uz: "U zaryadlovchisini uyda qoldirib ketganini angladi." },
      { en: "They had finished all the tasks before five o'clock.", uz: "Ular soat beshdan oldin barcha vazifalarni tugatib bo'lgan edilar." }
    ],
    mistake: { wrong: "When I arrived, he has already left (hozirgi emas, o'tmishdagi oldingi ish). / She had went home before I came. / By the time I got there, the class finishes. / I didn't know her because I didn't see her before (oldingi holatda ko'pincha 'hadn't seen').", right: "When I arrived, he had already left. / She had gone home before I came. / By the time I got there, the class had finished. / I didn't know her because I hadn't seen her before.", note: "O'tmishdagi undan ham oldingi ishga 'had + V3' ('had left, had gone, had finished, hadn't seen') ishlating." },
    exercises: [
      { uz: "Men kelganimda, u allaqachon ketib bo'lgan edi.", answers: ["When I arrived, he had already left.", "When I arrived, she had already left.", "When I got there, he had already left."], hint: "When I arrived, ... had already left" },
      { uz: "U (o'g'il bola) kalitini yo'qotib qo'ygani uchun eshikni ocha olmadi.", answers: ["He couldn't open the door because he had lost his key.", "He could not open the door because he had lost his keys."], hint: "couldn't open ... because he had lost..." },
      { uz: "Dars boshlanishiga kelib, men uy vazifamni tugatib bo'lgan edim.", answers: ["By the time the lesson started, I had finished my homework.", "By the time the class began, I had finished my homework."], hint: "By the time ..., I had finished..." },
      { uz: "Biz undan oldin hech qachon bunday holatni ko'rmagan edik.", answers: ["We had never seen such a situation before that.", "We had never seen anything like that before.", "We'd never seen such a situation before."], hint: "had never seen ... before" },
      { uz: "Imtihon boshlanishidan oldin siz barcha so'zlarni takrorlaganmidingiz?", answers: ["Had you reviewed all the words before the exam started?", "Had you revised all the words before the test began?"], hint: "Had you reviewed/revised ... before...?" }
    ]
  },
  {
    id: "b1-future-forms-will-going-to-present-continuous", level: "B1", title: "Future Forms: Will, Going To & Present Continuous (Decisions, Plans, Intentions & Predictions)", uz: "Kelajak shakllari: Will, Be Going To va Present Continuous — Qaror, reja, niyat hamda bashorat farqi",
    situation: "Siz kelajakdagi ishlaringizni aniq ma'noga qarab farqlab aytyapsiz: «Men ertaga soat 9 da uchrashuvga boryapman. Bu yil yangi dastur yaratmoqchiman. Ko'chada qora bulutlar ko'rinyapti — tez orada yomg'ir yog'adi. Hozir senga yordam beraman.»",
    rule: "B1 bosqichida kelajakni ifodalashda bitta universal 'will' o'rniga vaziyatga mos shakl tanlanadi: 1) PRESENT CONTINUOUS ('am/is/are + V-ing') — aniq kelishilgan yoki vaqti/joyi belgilangan REJA ('I'm meeting Ali at 5 p.m. tomorrow'). 2) BE GOING TO ('am/is/are going to + V1') — oldindan o'ylangan NIYAT/REJA ('I'm going to study harder this month') yoki HOZIRGI DALILGA asoslangan bashorat ('Look at the sky — it's going to rain'). 3) WILL ('will / won't + V1') — gapirish paytida qabul qilingan QAROR ('I'll answer the phone'), va'da/taklif/yordam ('I will help you') yoki shaxsiy fikr/taxmin ('I think he will pass').",
    formula: "1) Present Continuous (kelishilgan reja): Ega + am/is/are + V-ing + kelajak vaqt  ||  2) Going To (niyat / dalilli bashorat): Ega + am/is/are going to + V1  ||  3) Will (shu paytdagi qaror / va'da / fikr): Ega + will/won't + V1",
    compare: "O'zbek tilida «Ertaga uchrashaman», «Ertaga uchrashmoqchiman» va «Ertaga uchrashyapman» bir xil fe'l o'zagida aytilishi mumkin. Ingliz tilida esa vaqti kelishilgan reja uchun Present Continuous ('I'm meeting him tomorrow'), shunchaki niyat/reja uchun 'going to' ('I'm going to practice more'), va shu lahzadagi qaror yoki fikr uchun esa 'will' ('I'll check it right now') ishlatiladi.",
    exceptions: [
      { word: "Hozir ko'rib/sezib turgan dalil ('evidence') bo'lsa, bashoratda 'GOING TO' tabiiyroq!", sound: "The box is heavy — it's going to fall. (Dalil bor).  |  I think it will rain tomorrow. (Shaxsiy fikr/taxmin).", note: "Ikkalasida ham ma'no farqi nozik, lekin ko'rinib turgan alomatda 'going to' juda aniq." },
      { word: "Gapirish paytida paydo bo'lgan qarorda 'I'LL' ishlating, 'I'M GOING TO' emas!", sound: "Someone is at the door. — I'll open it! ('I'm going to open it' oldindan rejalashtirilgandek eshitiladi).", note: "Spontan harakat va yordam taklifida 'I'll / We'll' eng tabiiy." },
      { word: "Shart ('if') va vaqt ('when, before, after') gaplarida kelajak ma'nosi bo'lsa ham 'WILL' qo'ymang!", sound: "I will call you when I finish. ('when I will finish' XATO!).", note: "Vaqt va shart ergash gaplarida hozirgi zamon kelajakni bildiradi." },
      { word: "Aniq jadval/vaqt ('schedule') bo'lsa, Present Simple ham uchraydi", sound: "The train leaves at 7:30 tomorrow morning.", note: "B1 da asosiy uchlik — Present Continuous, Going To va Will — ni to'g'ri farqlash birinchi o'rinda turadi." }
    ],
    examples: [
      { en: "I'm meeting my mentor at four o'clock tomorrow afternoon.", uz: "Men ertaga tushdan keyin soat to'rtda ustozim/murabbiyim bilan uchrashyapman (kelishilgan reja)." },
      { en: "I'm going to finish this unit before I go to sleep.", uz: "Men uxlashdan oldin bu unitni tugatmoqchiman (niyat/reja)." },
      { en: "Don't worry about the heavy bag — I'll carry it for you.", uz: "Og'ir sumkadan tashvishlanmang — men uni siz uchun ko'tarib beraman (shu paytdagi yordam/qaror)." },
      { en: "Look at those dark clouds — it's going to rain soon.", uz: "Ana o'sha qora bulutlarga qarang — tez orada yomg'ir yog'adi (hozirgi dalil)." },
      { en: "I think she will do very well on the test.", uz: "Menimcha, u testni juda yaxshi topshiradi (shaxsiy fikr/bashorat)." },
      { en: "We aren't going to stay late tonight because we have an early start.", uz: "Biz bu kecha kechgacha qolmoqchi emasmiz, chunki erta boshlashimiz kerak." },
      { en: "I'm tired — I think I'll have a short rest.", uz: "Charchadim — menimcha, biroz dam olaman (shu paytdagi qaror)." }
    ],
    mistake: { wrong: "Look! That glass falls! (dalilli bashorat). / Someone is calling — I'm going to answer it (shu paytdagi qaror). / I will call you when I will arrive. / I am going to meet him at 6 tomorrow (aniq kelishilgan uchrashuvda ko'pincha 'I'm meeting').", right: "Look! That glass is going to fall! / Someone is calling — I'll answer it! / I will call you when I arrive. / I'm meeting him at 6 tomorrow.", note: "Dalil bo'lsa 'is going to fall', shu paytdagi qarorda 'I'll answer', 'when' dan keyin esa 'arrive' ishlating." },
    exercises: [
      { uz: "Men ertaga soat o'nda shifokorga boryapman (vaqti belgilangan reja).", answers: ["I'm seeing the doctor at ten tomorrow.", "I am seeing the doctor at 10 tomorrow.", "I'm going to see the doctor at ten o'clock tomorrow."], hint: "kelishilgan reja -> I'm seeing / am seeing ... at ten tomorrow" },
      { uz: "Men bu yil ingliz tilidagi lug'at boyligimni oshirmoqchiman.", answers: ["I'm going to improve my English vocabulary this year.", "I am going to build my English vocabulary this year.", "I'm going to expand my English vocabulary this year."], hint: "niyat -> I'm going to improve/build..." },
      { uz: "Eshik taqillayapti — men borib ochaman.", answers: ["Someone is knocking — I'll open it.", "Someone's knocking — I'll open the door.", "There's someone at the door — I'll open it."], hint: "shu paytdagi qaror -> I'll open it" },
      { uz: "Qarang, u yiqilib tushmoqchi (dalil ko'rinib turibdi)!", answers: ["Look, he's going to fall!", "Look! He is going to fall!", "Look, he's going to fall down!"], hint: "hozirgi dalil -> is going to fall" },
      { uz: "Menimcha, bugun havo unchalik sovuq bo'lmaydi.", answers: ["I don't think it will be very cold today.", "I think it won't be very cold today."], hint: "fikr/bashorat -> I don't think it will be... / I think it won't be..." }
    ]
  },
  {
    id: "b1-modal-verbs-of-deduction-must-might-could-cant", level: "B1", title: "Modal Verbs of Deduction: Must, Might, Could & Can't (Present & Past)", uz: "Taxmin va Xulosa modal fe'llari: Must, Might, Could va Can't — Hozirgi hamda o'tmish holatlar bo'yicha mantiqiy taxmin",
    situation: "Siz dalillarga tayangan holda hozirgi yoki o'tmishdagi holat haqida xulosa chiqaryapsiz: «U tun bo'yi ishlagan — hozir juda charchagan bo'lishi kerak. U uyda bo'lmasligi aniq — chiroqlar o'chiq. Balki u kutubxonada qolgandir.»",
    rule: "B1 bosqichida 'must', 'might', 'could' va 'can't' faqat majburiyat yoki qobiliyat emas, balki MANTIQIY TAXMIN / XULOSA (deduction) darajasini ifodalaydi: 1) HOZIRGI TAXMIN: 'must + V1 / be + V-ing' (dalilga asoslangan kuchli taxmin — «bo'lishi kerak»), 'might / could + V1 / be + V-ing' (ehtimol — «balki / bo'lishi mumkin»), 'can't + V1 / be + V-ing' (mantiqan mumkin emas — «bo'lishi mumkin emas»). 2) O'TMISH TAXMIN: 'must have + V3', 'might / could have + V3', 'can't have + V3' (o'tmishdagi voqea haqida taxmin/xulosa).",
    formula: "1) Hozirgi taxmin: Ega + must / might / could / can't + V1 (yoki be + V-ing)  ||  2) O'tmish taxmin: Ega + must / might / could / can't + have + V3",
    compare: "O'zbek tilida «U uyda bo'lmasligi kerak / mumkin emas» iborasida inkor fe'lning o'zida («bo'lmasligi») ifodalanadi. Ingliz tilida esa «bo'lishi mumkin emas» (inkor xulosa) uchun 'mustn't' emas, balki 'CAN'T' ('He can't be at home' / 'He can't have forgotten') ishlatiladi; 'mustn't' esa taqiqni («mumkin emas — qoidaga ko'ra») bildiradi.",
    exceptions: [
      { word: "Taxmindagi inkor xulosa uchun 'MUSTN'T' emas, 'CAN'T' ishlating!", sound: "She can't be tired — she just slept for eight hours. ('She mustn't be tired' XATO!).", note: "'Mustn't' taqiq uchun ('You mustn't smoke here'), 'can't' esa mantiqiy inkor taxmin uchun." },
      { word: "O'tmish taxminda 'HAVE + V3' qo'ying — 'must + V2' QAT'IYAN XATO!", sound: "He must have missed the bus. ('He must missed' XATO!).", note: "Modal fe'ldan keyin har doim asosiy shakl ('have'), undan keyin V3 ('missed, gone, been')." },
      { word: "Davom etayotgan jarayon taxminida 'must/might/can't be + V-ing' juda tabiiy!", sound: "Don't call him now — he might be sleeping.", note: "Ayni shu paytda qanday ish davom etayotganini taxmin qilishda ishlatiladi." },
      { word: "'Couldn't have + V3' ham o'tmishda sodir bo'lishi imkonsiz ko'ringan xulosani bildiradi", sound: "She couldn't have said that — she is very polite.", note: "'Can't have + V3' va 'couldn't have + V3' o'tmishdagi inkor xulosada yaqin ma'noda keladi." }
    ],
    examples: [
      { en: "He has been studying for six hours — he must be exhausted.", uz: "U olti soatdan beri dars qilyapti — u juda charchagan bo'lishi kerak." },
      { en: "The lights are off and the door is locked — they can't be at home.", uz: "Chiroqlar o'chiq va eshik qulflangan — ular uyda bo'lishi mumkin emas." },
      { en: "Where is Ali? — I'm not sure; he might be in the library.", uz: "Ali qayerda? — Aniq bilmayman; balki kutubxonadadir." },
      { en: "She looks happy — she must have passed the exam.", uz: "U xursand ko'rinyapti — imtihondan o'tgan bo'lishi kerak." },
      { en: "He didn't answer his phone — he might have gone to sleep early.", uz: "U telefoniga javob bermadi — ehtimol erta uxlab qolgandir." },
      { en: "You can't have finished the whole book in twenty minutes!", uz: "Siz butun kitobni yigirma daqiqada tugatgan bo'lishingiz mumkin emas!" },
      { en: "It could rain later, so take an umbrella just in case.", uz: "Keyinroq yomg'ir yog'ishi mumkin, shuning uchun ehtiyot shart soyabon oling." }
    ],
    mistake: { wrong: "He mustn't be at home (uyda emasligi aniq xulosa). / She must forgot her key. / They can't has arrived yet. / He might sleeps right now.", right: "He can't be at home. / She must have forgotten her key. / They can't have arrived yet. / He might be sleeping right now.", note: "Inkor xulosada 'can't / can't have + V3', o'tmishda 'have + V3', hozirgi jarayonda esa 'be + V-ing' ishlating." },
    exercises: [
      { uz: "U butun kecha uxlamagan — hozir juda uyqusirayotgan bo'lishi kerak.", answers: ["He didn't sleep all night — he must be very sleepy now.", "He stayed up all night — he must be feeling sleepy now.", "He didn't sleep all night; he must be tired now."], hint: "kuchli hozirgi xulosa -> must be..." },
      { uz: "Uning mashinasi tashqarida turibdi — u uyda bo'lishi kerak.", answers: ["His car is outside — he must be at home.", "Her car is outside — she must be at home."], hint: "must be at home" },
      { uz: "U (o'g'il bola) xabarni hali ko'rmagan bo'lishi mumkin (ehtimol).", answers: ["He might not have seen the message yet.", "He could not have seen the message yet.", "He might not have read the message yet."], hint: "o'tmishdagi ehtimol inkori -> might not have seen..." },
      { uz: "Bu imkonsiz — u xatoni ataylab qilgan bo'lishi mumkin emas.", answers: ["That's impossible — he can't have made the mistake on purpose.", "It's impossible — he couldn't have done it on purpose.", "That can't be true — he can't have made the mistake on purpose."], hint: "o'tmishdagi inkor xulosa -> can't have made/done..." },
      { uz: "Balki ular hozir yo'lda ketayotgandir.", answers: ["They might be on their way right now.", "They could be driving right now.", "They might be traveling right now."], hint: "hozirgi ehtimolli jarayon -> might be + V-ing / on their way" }
    ]
  },
  {
    id: "b1-obligation-advice-necessity-have-to-must-should-had-better", level: "B1", title: "Obligation, Advice & Necessity: Have To, Must, Should & Had Better", uz: "Majburiyat, Tavsiya va Zarurat modal fe'llari: Have To, Must, Should hamda Had Better",
    situation: "Siz qoidalar, maslahatlar va kutilmagan oqibatlar haqida aniq aytyapsiz: «Men ertalab soat 7 da turishim shart. Siz bu mavzuni qayta takrorlashingiz kerak. Yaxshisi, hozir chiqing — aks holda kech qolasiz.»",
    rule: "B1 bosqichida zarurat, majburiyat va tavsiya darajalari aniq farqlanadi: 1) HAVE TO / MUST — zarurat yoki majburiyat ('have to' ko'proq tashqi qoida, jadval yoki sharoitni bildiradi; 'must' esa kuchli ichki qaror yoki rasmiy/qat'iy talabni). E'tibor bering: 'DON'T HAVE TO' = «shart emas» (zarurat yo'q), 'MUSTN'T' = «mumkin emas / taqiqlangan». 2) SHOULD — do'stona tavsiya yoki nima to'g'ri ekanini aytish ('You should take a break'). 3) HAD BETTER ('d better) — ma'lum bir vaziyatda foydali yoki xavfsizroq bo'lgan kuchli tavsiya/ogohlantirish ('You'd better save your work now' — aks holda muammo bo'lishi mumkin).",
    formula: "1) Zarurat/Majburiyat: Ega + have to / has to / must + V1  |  Inkor zarurat: don't/doesn't have to + V1  |  Taqiq: mustn't + V1  ||  2) Tavsiya: Ega + should / shouldn't + V1  ||  3) Ogohlantiruvchi tavsiya: Ega + had better ('d better) + (not) + V1",
    compare: "O'zbek tilida «borishing shart emas» va «borishing mumkin emas» farqi ba'zan kontekstga bog'liq bo'ladi, lekin ingliz tilida 'DON'T HAVE TO' («majbur emassan / shart emas») va 'MUSTN'T' («qat'iyan mumkin emas / taqiq») mutlaqo boshqa ma'no bildiradi. Shuningdek, 'had better' o'tgan zamon emas, balki hozirgi/kelajakdagi tavsiya yoki ogohlantirishdir.",
    exceptions: [
      { word: "'Don't have to' (shart emas) bilan 'Mustn't' (taqiqlangan) ni HECH QACHON almashtirmang!", sound: "You don't have to hurry — we have plenty of time.  |  You mustn't share your password with anyone.", note: "'Don't have to' tanlov erkinligini bildiradi, 'mustn't' esa taqiqni." },
      { word: "'Had better' dan keyin 'TO' ishlatilmaydi — faqat V1!", sound: "You'd better go now. ('You'd better to go' XATO!).", note: "Qisqa shakli 'I'd better, you'd better, she'd better' ko'p qo'llanadi." },
      { word: "'Have to' o'tmish va kelajakda o'zgaradi ('had to', 'will have to'), 'must' esa faqat hozirgi/kelajak uchun!", sound: "Yesterday I had to work late. / Tomorrow I will have to wake up early.", note: "O'tmishdagi majburiyatda 'must' emas, 'had to' ishlating." },
      { word: "'Had better not + V1' — biror ishni qilmaslik haqida jiddiy maslahat!", sound: "You'd better not drink too much coffee before sleep.", note: "Odatda oqibati noxush bo'lishi mumkin bo'lgan holatlarda ishlatiladi." }
    ],
    examples: [
      { en: "I have to finish this report before the shift ends.", uz: "Smena tugashidan oldin bu hisobotni tugatishim kerak/shart." },
      { en: "You don't have to pay today — you can pay next week.", uz: "Bugun to'lashingiz shart emas — keyingi hafta to'lashingiz mumkin." },
      { en: "Students mustn't use their phones during the exam.", uz: "Imtihon paytida o'quvchilar telefon ishlatishi mumkin emas (taqiqlangan)." },
      { en: "You should read the rule again carefully before doing the exercise.", uz: "Mashqni bajarishdan oldin qoidani yana bir bor diqqat bilan o'qishingiz kerak." },
      { en: "It's getting late — we'd better head home soon.", uz: "Kech bo'lyapti — yaxshisi, tezroq uyga yo'l olaylik." },
      { en: "He had to walk because the bus didn't come.", uz: "Avtobus kelmagani uchun u piyoda yurishga majbur bo'ldi." },
      { en: "You'd better not stay up too late tonight.", uz: "Yaxshisi, bu kecha juda kech uxlamang." }
    ],
    mistake: { wrong: "You mustn't pay today (to'lash shart emas ma'nosida). / You'd better to start now. / Yesterday I musted go to the office. / She don't have to come.", right: "You don't have to pay today. / You'd better start now. / Yesterday I had to go to the office. / She doesn't have to come.", note: "'Shart emas' uchun 'don't/doesn't have to', 'had better' dan keyin to'g'ridan-to'g'ri V1, o'tmishda esa 'had to' ishlating." },
    exercises: [
      { uz: "Siz bugun kelishingiz shart emas — uyda mashq qilishingiz mumkin.", answers: ["You don't have to come today — you can practice at home.", "You do not have to come today; you can practice at home."], hint: "shart emas -> don't have to come" },
      { uz: "Yaxshisi, hozir faylni saqlab qo'ying (aks holda yo'qolishi mumkin).", answers: ["You'd better save the file now.", "You had better save the file now.", "You'd better save your work now."], hint: "ogohlantiruvchi tavsiya -> You'd better save..." },
      { uz: "Kecha men erta turishga majbur bo'ldim.", answers: ["Yesterday I had to wake up early.", "I had to get up early yesterday."], hint: "o'tmish majburiyat -> had to wake up / get up" },
      { uz: "Siz muntazam ravishda xatolaringizni tahlil qilishingiz kerak (tavsiya).", answers: ["You should analyze your mistakes regularly.", "You should review your mistakes regularly.", "You should check your mistakes regularly."], hint: "tavsiya -> You should analyze/review..." },
      { uz: "Bu yerda chekish qat'iyan mumkin emas.", answers: ["You mustn't smoke here.", "You must not smoke here."], hint: "taqiq -> mustn't smoke here" }
    ]
  },
  {
    id: "b1-past-habits-situations-used-to-vs-would", level: "B1", title: "Past Habits & Situations: Used To vs Would", uz: "O'tmishdagi odatlar va holatlar: Used To va Would o'rtasidagi farq",
    situation: "Siz bolaligingizdagi yoki avvalgi yillardagi odat va holatlarni eslayapsiz: «Bolaligimda biz har yoz qishloqda dam olardik. Ilgari bu yerda kichik kutubxona bor edi. Men avval bu mavzuni tushunmasdim.»",
    rule: "B1 bosqichida o'tmishda muntazam bo'lgan, lekin hozir o'zgargan yoki davom etmayotgan ishlarni aytishda 'used to' va 'would' ishlatiladi: 1) USED TO + V1 — ham o'tmishdagi TAKRORLANADIGAN ODATLAR ('I used to ride my bike every evening'), ham o'tmishdagi DAVOMLI HOLATLAR ('I used to live in the city', 'There used to be a park here') uchun ishlatiladi. 2) WOULD + V1 — faqat o'tmishdagi TAKRORLANADIGAN HARAKATLAR / ODATLAR uchun ishlatiladi, HOLAT fe'llari ('be, have, know, live, like, love') bilan ishlatilmaydi! 3) Agar ish hozir ham davom etayotgan oddiy odat bo'lsa, 'used to' emas, Present Simple ishlatiladi.",
    formula: "1) Odat yoki holat: Ega + used to + V1  |  Inkor: didn't use to + V1  |  Savol: Did + Ega + use to + V1?  ||  2) Faqat takrorlanadigan harakat: Ega + would ('d) + V1 (holat fe'llarisiz)",
    compare: "O'zbek tilida «Men ilgari erta turardim» ham, «Men ilgari shu uyda yashardim» ham «-r/-ar edi» shakli bilan aytiladi. Ingliz tilida esa takrorlanadigan harakatda ham 'used to', ham 'would' ('I used to wake up early' / 'I would wake up early') qo'llanadi, lekin holatni ('yashardim', 'bilardim', 'bor edi') aytishda faqat 'used to' ('I used to live...') to'g'ri, 'would' esa xato bo'ladi.",
    exceptions: [
      { word: "Holat fe'llari ('be, have, know, live, love, want') bilan 'WOULD' ISHLATILMAYDI!", sound: "To'g'ri: I used to have a bicycle.  |  XATO: 'I would have a bicycle' (o'tmish odati ma'nosida).", note: "Holatda har doim 'used to' yoki Past Simple ('I had a bicycle') ishlating." },
      { word: "Savol va inkorda 'DID / DIDN'T USE TO' yozing ('used' emas, 'use')!", sound: "Did you use to play chess?  |  I didn't use to drink coffee.", note: "Yozuvda 'use to' shakli 'did/didn't' dan keyin eng to'g'ri va standart ko'rinishdir." },
      { word: "'Be used to + V-ing' («...ga ko'nikkan bo'lmoq») bilan 'Used to + V1' («ilgari ...ardi») ni aralashtirmang!", sound: "I used to work at night (ilgari ishlardim).  |  I am used to working at night (tungi ishga ko'nikkanman).", note: "Biri o'tmishdagi odat/holat, ikkinchisi hozirgi ko'nikma." },
      { word: "Hozirgi odat uchun 'used to' emas, Present Simple ishlating!", sound: "I usually study at night now. ('I used to study at night now' XATO).", note: "'Used to' har doim o'tmishdagi o'zgargan holat/odatni ko'rsatadi." }
    ],
    examples: [
      { en: "When I was younger, I used to spend my summer holidays in the village.", uz: "Yoshligimda yozgi ta'tillarni qishloqda o'tkazardim." },
      { en: "On warm evenings, we would sit outside and talk for hours.", uz: "Iliq oqshomlarda biz tashqarida o'tirib, soatlab suhbatlashardik." },
      { en: "There used to be a small shop near the school, but it closed last year.", uz: "Maktab yaqinida ilgari kichik do'kon bo'lardi, lekin o'tgan yili yopildi." },
      { en: "She didn't use to like spicy food, but she eats it now.", uz: "U ilgari achchiq ovqatni yoqtirmasdi, lekin hozir yeydi." },
      { en: "Did you use to walk to school when you were ten?", uz: "O'n yoshligingizda maktabga piyoda borarmidingiz?" },
      { en: "My grandfather would tell us interesting stories before bed.", uz: "Bobom uyqudan oldin bizga qiziqarli hikoyalar aytib berardilar." },
      { en: "I used to know the answer, but I forgot it.", uz: "Men ilgari javobni bilardim, lekin unutib qo'ydim." }
    ],
    mistake: { wrong: "I would live in Fergana when I was a child (holatda). / Did you used to go there? / I didn't used to drink tea. / I am used to play football every day (ilgari o'ynardim ma'nosida).", right: "I used to live in Fergana when I was a child. / Did you use to go there? / I didn't use to drink tea. / I used to play football every day.", note: "Holatda 'used to' ishlating; 'did/didn't' dan keyin 'use to' yozing; o'tmishdagi odat uchun 'used to + V1' qo'llang." },
    exercises: [
      { uz: "Men ilgari ertalab qahva ichmasdim.", answers: ["I didn't use to drink coffee in the morning.", "I used not to drink coffee in the morning.", "I didn't use to drink coffee."], hint: "didn't use to + drink coffee..." },
      { uz: "Bolaligimizda biz ko'chada tez-tez futbol o'ynardik.", answers: ["When we were children, we used to play football in the street often.", "We used to play football outside when we were kids.", "We would play football in the street when we were children."], hint: "used to / would + play football..." },
      { uz: "Ilgari bu yerda daraxtlar ko'p edi.", answers: ["There used to be many trees here.", "There used to be a lot of trees here."], hint: "holat -> There used to be..." },
      { uz: "Siz ilgari tez-tez kitob o'qirmidingiz?", answers: ["Did you use to read books often?", "Did you use to read a lot of books?"], hint: "Did you use to + read...?" },
      { uz: "U (qiz bola) ilgari ingliz tilini unchalik yaxshi bilmasdi.", answers: ["She didn't use to know English very well.", "She didn't use to speak English very well."], hint: "didn't use to + know/speak..." }
    ]
  },
  {
    id: "b1-passive-voice-basics-present-past-future", level: "B1", title: "Passive Voice Basics: Present, Past & Future", uz: "Majhul nisbat asoslari (Passive Voice): Hozirgi, O'tgan va Kelajak zamonlarda majhul shakl",
    situation: "Siz harakatni kim bajarganidan ko'ra ishning o'zi, jarayon yoki natijaga e'tibor qaratib aytyapsiz: «Bu dastur har kuni yangilanadi. Bu matn kecha tarjima qilindi. Natijalar ertaga e'lon qilinadi.»",
    rule: "Passive Voice (majhul nisbat) ega harakatni bajarganda emas, balki harakat EGA USTIDA BAJARILGANDA ishlatiladi ('be + V3'). B1 bosqichida asosiy zamonlarda qolip quyidagicha tuziladi: 1) PRESENT SIMPLE PASSIVE ('am/is/are + V3') — doimiy jarayon, odatiy ish yoki umumiy tartib ('English is spoken in many countries'). 2) PAST SIMPLE PASSIVE ('was/were + V3') — o'tmishda bajarilgan ish ('The message was sent yesterday'). 3) FUTURE SIMPLE PASSIVE ('will be + V3') — kelajakda bajariladigan ish ('The results will be announced tomorrow'). Agar kim bajarganini aytish muhim bo'lsa, 'by + shaxs/manba' qo'shiladi.",
    formula: "1) Present Simple Passive: Ega + am/is/are + V3  ||  2) Past Simple Passive: Ega + was/were + V3  ||  3) Future Simple Passive: Ega + will be + V3  ||  Bajaruvchi: + by + ...",
    compare: "O'zbek tilida «Bu kitob o'qildi» yoki «Xabar yuborildi» kabi majhul/noaniq shaxslik gaplar ko'p uchraydi. Ingliz tilida esa majhul ma'no uchun 'be' fe'li zamonga moslanib ('am/is/are', 'was/were', 'will be'), undan keyin fe'lning 3-shakli (V3 — past participle) qo'yiladi; o'zbekchadagi kabi shunchaki asosiy fe'lning o'zi ishlatilmaydi.",
    exceptions: [
      { word: "Majhul nisbatda DOIM 'be + V3' qo'ying — 'be + V1' yoki 'be + V2' QAT'IYAN XATO!", sound: "The room is cleaned every day. ('is clean' yoki 'is cleaning' majhul ma'noda XATO).", note: "Noto'g'ri fe'llarning V3 shaklini ('written, built, taken, made, sent') aniq yozing." },
      { word: "O'timsiz fe'llar ('happen, arrive, go, sleep, die, occur') majhul nisbatga o'tmaydi!", sound: "The accident happened last night. ('The accident was happened' XATO!).", note: "Faqat to'ldiruvchi oladigan (transitive) fe'llar tabiiy majhul shakliga ega." },
      { word: "Ko'plikdagi ega bilan 'ARE / WERE', birlik yoki sanalmaydigan ot bilan 'IS / WAS' ishlating!", sound: "These files are updated weekly.  |  This information is checked carefully.", note: "Sanalmaydigan otlar ('information, water, software, advice') odatda birlikda ('is/was') keladi." },
      { word: "Bajaruvchi noma'lum yoki ahamiyatsiz bo'lsa, 'by ...' ni qo'shmang!", sound: "My phone was stolen yesterday. (Kim o'g'irlagani noma'lum — 'by someone' shart emas).", note: "Diqqat markazida harakat va natija turadi." }
    ],
    examples: [
      { en: "New lessons are added to the platform every week.", uz: "Platformaga har hafta yangi darslar qo'shiladi." },
      { en: "This bridge was built more than fifty years ago.", uz: "Bu ko'prik ellik yildan ko'proq vaqt oldin qurilgan." },
      { en: "The final schedule will be sent to all students tomorrow.", uz: "Yakuniy jadval ertaga barcha o'quvchilarga yuboriladi." },
      { en: "Rice is grown in many parts of Uzbekistan.", uz: "O'zbekistonning ko'plab hududlarida sholi yetishtiriladi." },
      { en: "The error was fixed before the meeting started.", uz: "Yig'ilish boshlanishidan oldin xato tuzatildi." },
      { en: "The new feature won't be released until next month.", uz: "Yangi funksiya keyingi oygacha chiqarilmaydi." },
      { en: "These exercises were written for self-study learners.", uz: "Bu mashqlar mustaqil o'rganuvchilar uchun yozilgan." }
    ],
    mistake: { wrong: "This app update every day (majhul ma'noda). / The letter was wrote yesterday. / The event was happened at 6 p.m. / The report will send tomorrow.", right: "This app is updated every day. / The letter was written yesterday. / The event happened at 6 p.m. / The report will be sent tomorrow.", note: "Majhulda 'am/is/are + V3', 'was/were + V3', 'will be + V3' ishlating; 'happen' kabi fe'llarni majhul qilmang." },
    exercises: [
      { uz: "Bu xonalar har kuni tozalanadi.", answers: ["These rooms are cleaned every day.", "The rooms are cleaned every day."], hint: "are cleaned every day" },
      { uz: "Bu mashqlar kecha yozilgan.", answers: ["These exercises were written yesterday.", "The exercises were written yesterday."], hint: "were written yesterday" },
      { uz: "Javoblar ertaga e'lon qilinadi.", answers: ["The answers will be announced tomorrow.", "The results will be announced tomorrow."], hint: "will be announced tomorrow" },
      { uz: "Uning velosipedi o'tgan hafta o'g'irlandi.", answers: ["His bicycle was stolen last week.", "Her bike was stolen last week.", "His bike was stolen last week."], hint: "was stolen last week" },
      { uz: "Yangi versiya kelasi oy chiqariladi.", answers: ["The new version will be released next month.", "The new version will come out next month."], hint: "will be released next month" }
    ]
  },
  {
    id: "b1-passive-voice-extended-present-perfect-modals", level: "B1", title: "Passive Voice Extended: Present Perfect & Modals", uz: "Majhul nisbat kengaytmasi (Passive Voice Extended): Present Perfect va Modal fe'llar bilan majhul shakl",
    situation: "Siz hozirgi natijani yoki qoidalar/majburiyatlarni harakatning o'ziga e'tibor qaratib aytyapsiz: «Bu xato allaqachon tuzatildi. Barcha qoidalar diqqat bilan o'qilishi kerak. Yangi versiyani bugun yuklab olish mumkin.»",
    rule: "Majhul nisbatning kengaytirilgan shakllari B1 bosqichida ikki asosiy guruhda qo'llanadi: 1) PRESENT PERFECT PASSIVE ('have/has been + V3') — o'tmishda boshlangan yoki bajarilgan ishning HOZIRGI natijasini ko'rsatadi ('The task has been completed', 'Three new units have been added'). 2) MODAL PASSIVE ('modal + be + V3', masalan 'can be + V3', 'must be + V3', 'should be + V3', 'will/might be + V3') — imkoniyat, majburiyat, tavsiya yoki taxminni majhul ma'noda ifodalaydi ('This problem can be solved easily', 'Errors must be checked carefully').",
    formula: "1) Present Perfect Passive: Ega + have/has been + V3  |  Inkor: haven't/hasn't been + V3  |  Savol: Have/Has + Ega + been + V3?  ||  2) Modal Passive: Ega + modal (can/must/should/might) + be + V3",
    compare: "O'zbek tilida «Fayl yuborildi» yoki «Qoida o'qilishi kerak» gaplarida fe'l shakli o'zbekcha qo'shimchalar bilan tuziladi. Ingliz tilida esa Present Perfect majhulda 'have/has been + V3' ('has been sent'), modal fe'llarda esa 'modal + be + V3' ('must be sent', 'can be seen') qolipi qat'iy saqlanadi — 'have/has' dan keyin 'been', modaldan keyin esa 'be' tushirib qoldirilmaydi.",
    exceptions: [
      { word: "Present Perfect majhulda 'BEEN' ni tushirib qoldirmang!", sound: "The lesson has been updated. ('The lesson has updated' majhul ma'noda XATO).", note: "Ega birlik bo'lsa 'has been + V3', ko'plik yoki I/you/we/they bo'lsa 'have been + V3'." },
      { word: "Modal fe'ldan keyin 'BE + V3' ishlating ('modal + V3' emas)!", sound: "This task should be finished today. ('should finished' QAT'IYAN XATO!).", note: "'Can, could, must, should, might, will' dan keyin har doim 'be + V3'." },
      { word: "Inkor shaklda 'not' odatda birinchi yordamchi/modal fe'ldan keyin keladi!", sound: "The problem hasn't been solved yet.  |  This rule mustn't be ignored.", note: "'Haven't been + V3' va 'mustn't be + V3' tabiiy va aniq." },
      { word: "Sanalmaydigan ot ('information, work, progress, data') bilan 'has been' ishlating!", sound: "All the progress has been saved.", note: "'Progress' va 'data' ko'pincha birlikdagi fe'l bilan ('has been') keladi." }
    ],
    examples: [
      { en: "The bug has been fixed, so the page works properly now.", uz: "Xato tuzatildi, shuning uchun sahifa endi to'g'ri ishlayapti." },
      { en: "Several new examples have been added to this unit.", uz: "Bu unitga bir nechta yangi misollar qo'shildi." },
      { en: "Every mistake must be checked before you submit the answer.", uz: "Javobni yuborishdan oldin har bir xato tekshirilishi kerak." },
      { en: "This rule can be understood easily if you read the examples.", uz: "Misolarni o'qisangiz, bu qoidani oson tushunish mumkin." },
      { en: "The meeting might be postponed until tomorrow.", uz: "Uchrashuv ertagacha qoldirilishi mumkin." },
      { en: "The draft hasn't been reviewed yet.", uz: "Qoralama hali ko'rib chiqilmadi." },
      { en: "All instructions should be followed step by step.", uz: "Barcha ko'rsatmalarga bosqichma-bosqich amal qilinishi kerak." }
    ],
    mistake: { wrong: "The file has sent already. / All rules must checked carefully. / The messages has been deleted. / This can be solve easily.", right: "The file has been sent already. / All rules must be checked carefully. / The messages have been deleted. / This can be solved easily.", note: "Present Perfect majhulda 'has/have been + V3', modal majhulda esa 'modal + be + V3' (V3 shakli 'solved') ishlating." },
    exercises: [
      { uz: "Bu muammo allaqachon hal qilindi.", answers: ["This problem has already been solved.", "This issue has already been resolved.", "This problem has been solved already."], hint: "has already been solved/resolved" },
      { uz: "Barcha xatolar diqqat bilan tuzatilishi kerak (majburiyat).", answers: ["All mistakes must be corrected carefully.", "All errors must be fixed carefully.", "All the mistakes must be corrected carefully."], hint: "must be corrected/fixed carefully" },
      { uz: "Yangi darslar hali yuklanmagan.", answers: ["The new lessons haven't been uploaded yet.", "New lessons have not been uploaded yet."], hint: "haven't been uploaded yet" },
      { uz: "Bu vazifani bir soat ichida bajarish mumkin.", answers: ["This task can be completed within an hour.", "This task can be finished in an hour.", "This assignment can be completed within an hour."], hint: "can be completed/finished..." },
      { uz: "Qoidalar har bir o'quvchi tomonidan tushunilishi kerak (tavsiya).", answers: ["The rules should be understood by every learner.", "The rules should be understood by every student."], hint: "should be understood by..." }
    ]
  },
  {
    id: "b1-have-something-done-causative", level: "B1", title: "Have Something Done (Causative): Getting Services or Actions Completed", uz: "Boshqaga bajartirish qolipi (Have Something Done): Biror ishni o'zingiz emas, mutaxassis yoki boshqa birovga bajartirish",
    situation: "Siz biror ishni o'zingiz qilmaganingizni, balki usta, shifokor yoki boshqa birov bajarganini aniq aytyapsiz: «Men kecha sochimni oldirdim. Biz uyning tomini ta'mirlatdik. U ko'zoynagini tekshirtirishi kerak.»",
    rule: "'Have + object + V3' (shuningdek, norasmiy/kundalik nutqda ko'pincha 'get + object + V3') qolipi siz biror ishni o'zingiz bajarmaganingizni, balki boshqa birov (usta, sartarosh, texnik, shifokor) siz uchun bajarib berganini bildiradi. Bunda 'have' fe'li zamonga moslanadi ('have/has had', 'had', 'am/is/are having', 'will have'), narsa/obyekt o'rtada turadi, asosiy harakat esa V3 (past participle) shaklida keladi ('I had my laptop repaired' = men noutbukimni ta'mirlatdim).",
    formula: "Ega + have (zamonga mos) + obyekt (narsa/shaxs) + V3  ||  Norasmiy muqobil: Ega + get (zamonga mos) + obyekt + V3  ||  So'z tartibi: I + had + my phone + fixed",
    compare: "O'zbek tilida «Sochimni oldirdim» yoki «Kompyuterni tuzattirdim» gaplarida qo'shimcha (-dir/-t) orqali ishni boshqa bajargani darrov seziladi. Ingliz tilida esa 'I cut my hair' deyilsa, o'zingiz kesib olganingizdek eshitiladi; boshqa birovga bajartirganingizni aniq aytish uchun 'I had my hair cut' ('have + obyekt + V3') ishlatiladi.",
    exceptions: [
      { word: "Obyekt ('my hair, my car, the screen') ni 'HAVE' va 'V3' O'RTASIGA qo'ying!", sound: "I had my hair cut. ('I had cut my hair' boshqa ma'no beradi).", note: "So'z tartibi: had + [narsa] + [V3]." },
      { word: "O'zingiz bajargan ish bilan boshqaga bajartirgan ishni farqlang!", sound: "I cleaned my room yesterday. (O'zim tozalandim).  |  I had my room cleaned yesterday. (Boshqa birov tozalandi).", note: "Farq aynan shu 'have + obyekt + V3' tuzilmasida yotadi." },
      { word: "V3 shaklini ('cut, fixed, checked, cleaned, repaired, painted') to'g'ri yozing!", sound: "She is going to have her eyes tested tomorrow. ('test' emas, 'tested').", note: "'Cut' ning V1, V2 va V3 shakllari bir xil — 'cut'." },
      { word: "Ba'zida kutilmagan noxush hodisada ham 'have + obyekt + V3' uchraydi", sound: "He had his bag stolen on the bus.", note: "Bunda u buni xohlamagan, lekin harakat uning narsasi ustida sodir bo'lgan." }
    ],
    examples: [
      { en: "I had my hair cut yesterday afternoon.", uz: "Men kecha tushdan keyin sochimni oldirdim." },
      { en: "We are having the roof repaired this week.", uz: "Biz bu hafta tomini ta'mirlatyapmiz." },
      { en: "She has had her laptop cleaned and checked.", uz: "U noutbukini tozalatdi va tekshirtirdi." },
      { en: "You should have your eyesight tested if your eyes get tired.", uz: "Ko'zlaringiz charchasa, ko'rish qobiliyatingizni tekshirtirishingiz kerak." },
      { en: "He is going to have his bike fixed tomorrow.", uz: "U ertaga velosipedini tuzattirmoqchi." },
      { en: "They had the house painted last summer.", uz: "Ular o'tgan yoz uyni bo'yatishdi." },
      { en: "I haven't had my phone screen replaced yet.", uz: "Men hali telefonim ekranini almashtirtirmadim." }
    ],
    mistake: { wrong: "I cut my hair yesterday (sartaroshda oldirgan ma'nosida). / I had fixed my phone yesterday (so'z tartibi adashgan). / She is having her room clean. / We had our car repair.", right: "I had my hair cut yesterday. / I had my phone fixed yesterday. / She is having her room cleaned. / We had our car repaired.", note: "Boshqaga bajartirishda 'have + obyekt + V3' tartibini saqlang ('had my phone fixed', 'having her room cleaned')." },
    exercises: [
      { uz: "Men kecha sochimni oldirdim.", answers: ["I had my hair cut yesterday.", "I got my hair cut yesterday."], hint: "had/got my hair cut yesterday" },
      { uz: "U (qiz bola) bu hafta kompyuterini tuzattiryapti.", answers: ["She is having her computer fixed this week.", "She's having her computer repaired this week.", "She is getting her computer fixed this week."], hint: "is having/getting her computer fixed/repaired..." },
      { uz: "Biz o'tgan oy uyimizni bo'yatdik.", answers: ["We had our house painted last month.", "We got our house painted last month."], hint: "had/got our house painted last month" },
      { uz: "Siz tishlaringizni har olti oyda tekshirtirishingiz kerak.", answers: ["You should have your teeth checked every six months.", "You should get your teeth checked every six months."], hint: "should have/get your teeth checked..." },
      { uz: "Men hali telefonimni ta'mirlatmadim.", answers: ["I haven't had my phone fixed yet.", "I haven't had my phone repaired yet.", "I haven't got my phone fixed yet."], hint: "haven't had/got my phone fixed/repaired yet" }
    ]
  },
  {
    id: "b1-conditionals-type-1", level: "B1", title: "Conditionals: Type 1 (Real & Likely Future Situations)", uz: "1-tur Shart gaplar (Conditional Type 1): Hozirgi yoki kelajakdagi real va ehtimoli yuqori shartlar",
    situation: "Siz real shart bajarilsa, kelajakda nima sodir bo'lishini aniq aytyapsiz: «Agar bugun ikkita unitni tugatsam, ertaga yangi bo'limga o'taman. Agar yomg'ir yog'sa, biz uyda qolamiz. Agar vaqtingiz bo'lsa, menga yordam bering.»",
    rule: "Conditional Type 1 (1-tur shart gap) hozirgi yoki kelajakdagi REAL va sodir bo'lish ehtimoli yuqori bo'lgan shartni hamda uning natijasini ifodalaydi. Shart qismida ('if' bilan keladigan gapda) kelajak ma'nosi bo'lsa ham PRESENT SIMPLE (V1/Vs) ishlatiladi; natija qismida esa ko'pincha 'will / won't + V1' (shuningdek 'can/may/might + V1' yoki buyruq gap) qo'llanadi. Agar 'if' qismi gap boshida kelsa, ikki qism o'rtasiga vergul (,) qo'yiladi; natija qismi oldinda kelsa, vergul qo'yilmaydi.",
    formula: "If + Present Simple (V1/Vs), Ega + will / won't / can / may / might + V1  ||  Yoki: Ega + will/won't + V1 + if + Present Simple",
    compare: "O'zbek tilida «Agar erta tursam, darsni vaqtida boshlayman» gapida «tursam» va «boshlayman» shakllari kelajakdagi real shart va natijani ko'rsatadi. Ingliz tilida esa 'if' gap ichida kelajak zamon ('will') emas, balki Present Simple ('If I wake up early, I will start...') ishlatiladi.",
    exceptions: [
      { word: "'IF' qismida HECH QACHON 'WILL' qo'ymang!", sound: "If it rains tomorrow, we will stay at home. ('If it will rain tomorrow' QAT'IYAN XATO!).", note: "Shart ('if') va vaqt ('when, before, after, until') gaplarida Present Simple kelajakni anglatadi." },
      { word: "'UNLESS' («agar ...masa») ko'pincha 'IF ... NOT' o'rnida keladi!", sound: "We'll be late unless we leave now. (= ...if we don't leave now).", note: "'Unless' ning o'zi inkor ma'no bergani uchun uning yoniga yana 'don't/doesn't' qo'ymang." },
      { word: "Natija qismida 'WILL' o'rniga 'CAN, MAY, MIGHT' yoki buyruq shakl ham kelishi mumkin!", sound: "If you finish early, you can rest.  |  If you need help, tell me.", note: "Ehtimol yoki ruxsat/ko'rsatma urg'usiga qarab modal yoki buyruq gap ishlatiladi." },
      { word: "Vergul qoidasi: 'If' gap boshida bo'lsa vergul BOR, o'rtada bo'lsa YO'Q!", sound: "If you study hard, you will improve.  |  You will improve if you study hard.", note: "Yozuvda punktuatsiya aniqligi uchun bu qoidaga e'tibor bering." }
    ],
    examples: [
      { en: "If I finish my work early tonight, I will read a book.", uz: "Agar bugun kechqurun ishimni erta tugatsam, kitob o'qiyman." },
      { en: "If she doesn't hurry, she will miss the bus.", uz: "Agar u shoshilmasa, avtobusga kech qoladi (avtobusni o'tkazib yuboradi)." },
      { en: "We won't go out if it rains heavily.", uz: "Agar kuchli yomg'ir yog'sa, tashqariga chiqmaymiz." },
      { en: "What will you do if you don't find the answer?", uz: "Agar javobni topmasangiz, nima qilasiz?" },
      { en: "You can pass the test if you practice every day.", uz: "Agar har kuni mashq qilsangiz, testdan o'ta olasiz." },
      { en: "I'll call you as soon as I get home.", uz: "Uyga yetib borishim bilanoq sizga qo'ng'iroq qilaman." },
      { en: "Unless you save your progress, you might lose it.", uz: "Agar jarayonni saqlab qo'ymasangiz, uni yo'qotib qo'yishingiz mumkin." }
    ],
    mistake: { wrong: "If it will rain, I will stay home. / If he won't come, we will start without him. / Unless you don't hurry, you'll be late. / If you will study, you pass.", right: "If it rains, I will stay home. / If he doesn't come, we will start without him. / Unless you hurry, you'll be late. / If you study, you will pass.", note: "'If' gapda 'will/won't' ishlatmang; 'unless' bilan qo'sh inkor ('unless you don't') qo'ymang." },
    exercises: [
      { uz: "Agar hozir chiqsangiz, vaqtida yetib borasiz.", answers: ["If you leave now, you will arrive on time.", "If you go now, you'll arrive on time.", "You will arrive on time if you leave now."], hint: "If you leave/go now, you will / you'll arrive..." },
      { uz: "Agar yomg'ir yog'masa, biz sayrga chiqamiz.", answers: ["If it doesn't rain, we will go for a walk.", "If it does not rain, we'll go for a walk.", "We will go for a walk if it doesn't rain."], hint: "If it doesn't rain, we will / we'll go..." },
      { uz: "Agar u (o'g'il bola) kech kelsa, darsni o'tkazib yuboradi.", answers: ["If he arrives late, he will miss the lesson.", "If he is late, he'll miss the class."], hint: "If he arrives / is late, he will / he'll miss..." },
      { uz: "Agar vaqt topsam, bu xatoni bugunoq tuzataman.", answers: ["If I find time, I will fix this mistake today.", "If I have time, I'll fix this error today."], hint: "If I find/have time, I will / I'll fix..." },
      { uz: "Agar mashq qilmasangiz, natija sekinlashadi.", answers: ["If you don't practice, your progress will be slow.", "Unless you practice, your progress will slow down.", "If you don't practice, you won't make fast progress."], hint: "If you don't practice / Unless you practice..." }
    ]
  },
  {
    id: "b1-conditionals-type-2", level: "B1", title: "Conditionals: Type 2 (Unreal Present, Hypothetical & Unlikely Situations)", uz: "2-tur Shart gaplar (Conditional Type 2): Hozirgi yoki kelajakdagi xayoliy, faraziy hamda ehtimoli kam holatlar",
    situation: "Siz hozirgi voqelikka zid bo'lgan faraziy yoki ehtimoli kam holat haqida aytyapsiz: «Agar ko'proq bo'sh vaqtim bo'lganida, yana bitta chet tilini o'rgangan bo'lar edim. Agar uning o'rnida bo'lganimda, bu qarorni boshqacha qabul qilgan bo'lar edim.»",
    rule: "Conditional Type 2 (2-tur shart gap) HOZIRGI yoki KELAJAKDAGI xayoliy, faraziy, haqiqatga zid yoki ehtimoli kam holatni hamda uning faraziy natijasini ifodalaydi. Muhim jihati: shart qismida ('if' gapda) PAST SIMPLE (V2 / didn't + V1 / were) ishlatiladi, lekin ma'nosi O'TMISH emas, balki HOZIRGI yoki KELAJAKDAGI farazdir! Natija qismida esa ko'pincha 'would / wouldn't + V1' (shuningdek 'could / might + V1') qo'llanadi.",
    formula: "If + Past Simple (V2 / were), Ega + would / wouldn't / could / might + V1  ||  Yoki: Ega + would/wouldn't + V1 + if + Past Simple",
    compare: "O'zbek tilida «Agar vaqtim bo'lganida, borar edim» iborasida faraziy/noaniq ohang («bo'lganida ... borar edim») ifodalanadi. Ingliz tilida esa bu faraziy ma'no shart qismida Past Simple ('If I had time...') va natija qismida 'would + V1' ('...I would go') orqali tuziladi — garchi gap hozir yoki kelajak haqida bo'lsa ham, 'would' 'if' ichida ishlatilmaydi.",
    exceptions: [
      { word: "'IF' qismida 'WOULD' qo'ymang — Past Simple (V2) ishlating!", sound: "If I knew the answer, I would tell you. ('If I would know' QAT'IYAN XATO!).", note: "'Would' faqat natija qismida (yoki alohida muloyim iltimosda) keladi." },
      { word: "'I / he / she / it' bilan 'WERE' ishlatish ham rasmiy/adabiy, ham 'If I were you' qolipida juda tabiiy!", sound: "If I were you, I would start today.  |  If he were here, he would help us.", note: "Kundalik nutqda 'If I was...' ham ko'p uchraydi, lekin 'If I were you' eng standart maslahat qolipidir." },
      { word: "Type 1 va Type 2 farqi: REAL/MUMKIN bo'lsa Type 1, XAYOLIY/EHTIMOLI KAM bo'lsa Type 2!", sound: "If I have time tonight, I'll call you. (Real reja/imkon).  |  If I had 24 extra hours a day, I'd build ten apps. (Xayoliy).", note: "Matn kontekstiga qarab so'zlovchi holatni real ko'ryaptimi yoki faraz qilyaptimi, shuni aniqlang." },
      { word: "Natija qismida 'COULD' qobiliyat/imkoniyatni, 'MIGHT' esa ehtimolni bildiradi", sound: "If we lived closer, we could visit more often.", note: "'Would' o'rniga 'could' yoki 'might' qo'yish ma'no nozikligini boyitadi." }
    ],
    examples: [
      { en: "If I had more free time, I would practice speaking every day.", uz: "Agar bo'sh vaqtim ko'proq bo'lganida, har kuni gapirishni mashq qilgan bo'lar edim." },
      { en: "If I were you, I would review my mistakes before sleeping.", uz: "Agar sizning o'rningizda bo'lganimda, uxlashdan oldin xatolarimni takrorlagan bo'lar edim." },
      { en: "She would travel more if she didn't have to work so much.", uz: "Agar shuncha ko'p ishlashga majbur bo'lmaganida, u ko'proq sayohat qilgan bo'lar edi." },
      { en: "What would you do if you won a full scholarship?", uz: "Agar to'liq grant yutib olsangiz, nima qilgan bo'lar edingiz?" },
      { en: "We could finish faster if we had a better internet connection.", uz: "Agar internet aloqamiz yaxshiroq bo'lganida, tezroq tugata olgan bo'lar edik." },
      { en: "He wouldn't make that error if he checked the rule carefully.", uz: "Agar qoidani diqqat bilan tekshirganida, u bu xatoni qilmagan bo'lar edi." },
      { en: "If I lived closer to the library, I would go there every day.", uz: "Agar kutubxonaga yaqinroq yashaganimda, u yerga har kuni borgan bo'lar edim." }
    ],
    mistake: { wrong: "If I would have more time, I would study more. / If I am you, I would take that chance. / If he knew, he will tell us. / If I don't have work today, I would sleep all day (faraziy ohangda 'didn't have' mos).", right: "If I had more time, I would study more. / If I were you, I would take that chance. / If he knew, he would tell us. / If I didn't have work today, I would sleep all day.", note: "'If' gapda 'would' va hozirgi zamon ('am, will') o'rniga Past Simple ('had, were, knew, didn't have') ishlating." },
    exercises: [
      { uz: "Agar sizning o'rningizda bo'lganimda, bu imkoniyatni qo'ldan boy bermasdim.", answers: ["If I were you, I wouldn't miss this opportunity.", "If I were you, I would not miss this chance.", "If I were you, I wouldn't lose this opportunity."], hint: "If I were you, I wouldn't miss/lose..." },
      { uz: "Agar ko'proq vaqtim bo'lganida, yangi loyiha boshlagan bo'lar edim.", answers: ["If I had more time, I would start a new project.", "If I had more time, I'd start a new project."], hint: "If I had more time, I would / I'd start..." },
      { uz: "Agar u (o'g'il bola) tilni yaxshiroq bilganida, bu matnni tarjima qila olgan bo'lar edi.", answers: ["If he knew the language better, he could translate this text.", "If he spoke English better, he could translate this passage."], hint: "If he knew/spoke ... better, he could translate..." },
      { uz: "Agar yomg'ir yog'maganida, biz tashqarida sayr qilgan bo'lar edik.", answers: ["If it didn't rain, we would walk outside.", "If it wasn't raining, we would go for a walk outside.", "If it weren't raining, we'd walk outside."], hint: "If it didn't rain / wasn't raining, we would..." },
      { uz: "Agar siz ko'proq mashq qilsangiz (faraziy/maslahat), natijangiz tezroq o'sadi.", answers: ["If you practiced more, your results would improve faster.", "If you practiced more, you would see faster results."], hint: "If you practiced more, ... would improve/see..." }
    ]
  },
  {
    id: "b1-wish-if-only-present-situations", level: "B1", title: "Wish & If Only for Present Situations: Unreal Wishes, Ability & Annoyance", uz: "Hozirgi holatni o'zgartirish istagi (Wish & If Only): Xayoliy tilak, imkoniyat hamda norozilik",
    situation: "Siz hozirgi vaziyat boshqacha bo'lishini xohlayotganingizni aytyapsiz: «Koshki hozir ko'proq vaqtim bo'lsa! Koshki mashinani hayday olsam! Koshki u shunchalik kech kelmasa!»",
    rule: "B1 bosqichida 'wish' va 'if only' ('if only' biroz kuchliroq yoki hissiyroq ohang beradi) HOZIRGI holatga zid bo'lgan istakni bildiradi: 1) Ega + wish / if only + PAST SIMPLE (V2 / didn't + V1 / were) — hozirgi holat yoki fakt boshqacha bo'lishini xohlash ('I wish I had more time' = hozir vaqtim kam, lekin ko'proq bo'lishini xohlayman). 2) Ega + wish / if only + COULD + V1 — biror ishni qilish qobiliyati/imkoni hozir bo'lishini xohlash ('I wish I could speak fluent Japanese'). 3) Ega + wish / if only + WOULD + V1 — boshqa birovning odati/harakati yoki tashqi holat o'zgarishini xohlash ('I wish it would stop raining', 'I wish he would listen').",
    formula: "1) Hozirgi holat: Ega + wish / if only + Past Simple (V2 / were)  ||  2) Qobiliyat/imkon: Ega + wish / if only + could + V1  ||  3) Boshqa shaxs/holat o'zgarishi: Ega + wish / if only + would(n't) + V1",
    compare: "O'zbek tilida «Koshki bo'sh vaqtim ko'p bo'lsa» yoki «Qani endi yomg'ir to'xtasa» gaplarida istak va afsus/xohish ohanggi yaqqol seziladi. Ingliz tilida esa hozirgi vaqt haqida gapirilsa ham, 'wish' dan keyin hozirgi zamon ('have, can, will') emas, balki Past Simple ('had'), 'could' yoki 'would' qo'llanadi.",
    exceptions: [
      { word: "Hozirgi tilakda 'WISH + PRESENT SIMPLE / WILL' QAT'IYAN XATO!", sound: "I wish I knew the answer. ('I wish I know' XATO!).  |  I wish it would stop raining. ('I wish it will stop' XATO).", note: "Zamonni bir pog'ona orqaga surish (backshift) hozirgi voqelikka zidlikni ko'rsatadi." },
      { word: "O'zingizning doimiy holatingizda 'WOULD' o'rniga 'PAST SIMPLE' yoki 'COULD' ishlating!", sound: "I wish I could swim faster. (O'zim haqimda qobiliyat).  |  I wish he would stop talking. (Boshqa odamning harakati).", note: "O'zingizga nisbatan 'I wish I would...' odatda tabiiy emas (faqat 'could' yoki Past Simple)." },
      { word: "Tabiiy holatda 'WERE' ishlatish juda mos ('I wish I were...')", sound: "If only I were taller. / I wish I were there right now.", note: "Og'zaki nutqda 'was' ham uchraydi, lekin 'were' grammatik jihatdan juda toza." },
      { word: "Oddiy xohish/tilakda ('I want to go' yoki 'Good luck') 'wish + to + V1' ishlatilmaydi!", sound: "I want to learn more. ('I wish to learn' rasmiy/kam uchraydi; 'I wish I could learn' tabiiyroq).", note: "B1 darajasida 'I wish I + Past Simple / could / would' asosiy qolipdir." }
    ],
    examples: [
      { en: "I wish I had more free time to read every day.", uz: "Koshki har kuni o'qish uchun bo'sh vaqtim ko'proq bo'lsa." },
      { en: "If only I lived closer to the university!", uz: "Qani endi universitetga yaqinroq yashasam!" },
      { en: "I wish I could play the piano.", uz: "Koshki pianino chala olsam." },
      { en: "She wishes she didn't have to work on weekends.", uz: "U dam olish kunlari ishlashga majbur bo'lmaslikni xohlaydi (koshki majbur bo'lmasa)." },
      { en: "I wish it would stop raining so we could go out.", uz: "Koshki yomg'ir to'xtasa-yu, tashqariga chiqa olsak." },
      { en: "He wishes he were taller.", uz: "U bo'yi balandroq bo'lishini xohlaydi." },
      { en: "If only they would reply to my message quickly!", uz: "Qani endi ular xabarimga tezroq javob berishsa!" }
    ],
    mistake: { wrong: "I wish I have more money now. / If only I can drive a car. / I wish it will stop raining. / She wishes she is here.", right: "I wish I had more money now. / If only I could drive a car. / I wish it would stop raining. / She wishes she were here.", note: "'Wish / If only' dan keyin hozirgi holatda Past Simple ('had, were'), qobiliyatda 'could', boshqa harakat/holat o'zgarishida 'would' ishlating." },
    exercises: [
      { uz: "Koshki hozir ko'proq bo'sh vaqtim bo'lsa!", answers: ["I wish I had more free time now.", "If only I had more free time right now.", "I wish I had more time right now."], hint: "wish / if only + I had more..." },
      { uz: "Koshki ingliz tilida xatosiz yoza olsam!", answers: ["I wish I could write in English without mistakes.", "If only I could write English without mistakes.", "I wish I could write accurately in English."], hint: "wish / if only + I could write..." },
      { uz: "Koshki u (o'g'il bola) darsga kechikmasa!", answers: ["I wish he wouldn't be late for class.", "If only he wouldn't arrive late for the lesson.", "I wish he didn't come late to class."], hint: "wish / if only + he wouldn't be/arrive..." },
      { uz: "U (qiz bola) hozir uyda bo'lishni xohlaydi.", answers: ["She wishes she were at home right now.", "She wishes she was at home now."], hint: "wishes she were/was at home..." },
      { uz: "Qani endi internet tezroq ishlasa!", answers: ["If only the internet worked faster!", "I wish the internet would work faster.", "If only the internet were faster!"], hint: "If only / I wish + worked / would work / were..." }
    ]
  },
  {
    id: "b1-reported-speech-statements-questions", level: "B1", title: "Reported Speech: Statements & Questions (Backshift, Pronouns & Word Order)", uz: "O'zlashtirma gaplar (Reported Speech): Darak va So'roq gaplarni ko'chirish qoidalari",
    situation: "Siz boshqa birov aytgan gap yoki bergan savolni keyinroq o'z so'zlaringiz bilan yetkazayotganingizni aytyapsiz: «U darsni bugun tugatishini aytdi. U mendan imtihonga tayyormisan deb so'radi. U mashqni qachon boshlaganimni so'radi.»",
    rule: "B1 bosqichida Reported Speech (o'zlashtirma gap) da gapiruvchi ('he said', 'she told me', 'he asked') o'tgan zamonda kelsa, asosiy fe'l zamoni odatda bir pog'ona orqaga suriladi ('am/is/are -> was/were', 'V1/Vs -> V2', 'will -> would', 'can -> could', 'have/has + V3 -> had + V3'). 1) DARAK GAPLAR: 'say + (that) + gap' yoki 'tell + shaxs + (that) + gap' ishlatiladi; olmoshlar ('I -> he/she', 'my -> his/her', 'we -> they') va vaqt/joy so'zlari ('today -> that day', 'tomorrow -> the next day', 'here -> there') vaziyatga qarab moslashtiriladi. 2) SO'ROQ GAPLAR: 'ask + (shaxs)' ishlatiladi, so'z tartibi DARAK GAP tartibiga ('Ega + Fe'l') o'zgaradi va savol belgisi (?) qo'yilmaydi; 'Yes/No' savollarda 'if' yoki 'whether', 'Wh-' savollarda esa o'sha so'roq so'zi ('where, when, why, how') bog'lovchi bo'ladi.",
    formula: "1) Darak: Ega + said (that) / told + shaxs + (that) + zamon siljigan gap  ||  2) Yes/No so'roq: Ega + asked + (shaxs) + if/whether + Ega + Fe'l  ||  3) Wh- so'roq: Ega + asked + (shaxs) + Wh-so'z + Ega + Fe'l",
    compare: "O'zbek tilida «U «Men ertaga kelaman» dedi» ko'chirma gapida shaxs va zamon ko'pincha o'zgarishsiz ham keltiriladi yoki «U ertaga kelishini aytdi» shaklida aytiladi. Ingliz tilida esa o'tmishdagi 'said / told / asked' dan keyin zamon siljishi ('will -> would', 'is -> was'), olmosh moslashuvi va so'roq gapda to'g'ri darak tartib ('asked where I lived', 'asked where did I live' emas) muhimdir.",
    exceptions: [
      { word: "'TELL' dan keyin tinglovchi (shaxs/olmoq) SHART, 'SAY' dan keyin esa shaxs to'g'ridan-to'g'ri kelmaydi!", sound: "She told me that she was busy. ('She told that...' XATO; 'She said me...' XATO).", note: "'Say to me' mumkin, lekin 'tell me' eng tabiiy va ko'p ishlatiladigan shakl." },
      { word: "O'zlashtirma so'roq gapda SO'ROQ TARTIBI ('did I live / is she') ISHLATILMAYDI!", sound: "He asked where I lived. ('He asked where did I live' QAT'IYAN XATO!).", note: "Yordamchi fe'l ('do/does/did') darak gapda tushib qoladi va fe'l mos zamonga o'tadi." },
      { word: "Hozir ham dolzarb bo'lgan haqiqat yoki holatda zamon o'zgarmasligi ham mumkin!", sound: "He said he lives in Fergana. / He said he lived in Fergana.", note: "Ikkalasi ham tushunarli; o'tmish siljishi ('lived') standart qoidaga eng mos." },
      { word: "O'zlashtirma gap oxirida SO'ROQ BELGISI (?) qo'yilmaydi!", sound: "She asked if I had finished the task. (? belgisisiz).", note: "Chunki asosiy gap darak ('She asked...') shaklda." }
    ],
    examples: [
      { en: "He said that he was tired after the night shift.", uz: "U tungi smenadan keyin charchaganini aytdi." },
      { en: "She told me she would finish the project the next day.", uz: "U menga loyihani ertasi kuni tugatishini aytdi." },
      { en: "He asked me if I had ever visited Samarkand.", uz: "U mendan hech Samarqandda bo'lgan-bo'lmaganimni so'radi." },
      { en: "She asked where I lived and what I was studying.", uz: "U qayerda yashashimni va nimani o'rganayotganimni so'radi." },
      { en: "They said they hadn't seen the new message yet.", uz: "Ular hali yangi xabarni ko'rmaganliklarini aytishdi." },
      { en: "He asked whether I could help him with the grammar rule.", uz: "U grammatika qoidasida yordam bera olish-olmasligimni so'radi." },
      { en: "She told us that she had already completed the exercise.", uz: "U bizga mashqni allaqachon tugatib bo'lganini aytdi." }
    ],
    mistake: { wrong: "She said me that she was ready. / He asked where did I live. / She asked if I am tired (o'tmish ko'chirishda 'was' tabiiy). / He told that he will come.", right: "She told me that she was ready. / He asked where I lived. / She asked if I was tired. / He told me that he would come.", note: "'Tell' yoniga shaxs ('me') qo'ying; so'roq gapda 'where did I live' emas, 'where I lived' tartibini ishlating; 'will -> would'." },
    exercises: [
      { uz: "U (o'g'il bola) menga ertaga qo'ng'iroq qilishini aytdi.", answers: ["He told me that he would call me the next day.", "He told me he would call me tomorrow.", "He told me that he would call me the following day."], hint: "told me + (that) + he would call..." },
      { uz: "U (qiz bola) mendan qayerda ishlashimni so'radi.", answers: ["She asked me where I worked.", "She asked where I worked."], hint: "asked (me) where I worked (darak tartib)" },
      { uz: "Ular vazifani allaqachon tugatganliklarini aytishdi.", answers: ["They said that they had already finished the task.", "They said they had already completed the task."], hint: "said (that) they had already finished/completed..." },
      { uz: "U (o'g'il bola) mashqni tushungan-tushunmaganimni so'radi.", answers: ["He asked if I understood the exercise.", "He asked whether I understood the exercise.", "He asked me if I had understood the exercise."], hint: "asked if/whether I understood..." },
      { uz: "U (qiz bola) bizga charchaganini aytdi.", answers: ["She told us that she was tired.", "She told us she was tired."], hint: "told us (that) she was tired" }
    ]
  },
  {
    id: "b1-relative-clauses-who-which-that-whose-where", level: "B1", title: "Relative Clauses: Who, Which, That, Whose & Where (Defining vs Non-Defining)", uz: "Nisbiy aniqlovchi ergash gaplar (Relative Clauses): Who, Which, That, Whose va Where — Defining hamda Non-Defining farqi",
    situation: "Siz qaysi odam, narsa yoki joy haqida gapirayotganingizni aniq ko'rsatyapsiz yoki qo'shimcha ma'lumot beryapsiz: «Xatolarini muntazam tekshiradigan o'quvchi tez rivojlanadi. Men kecha boshlagan dars juda foydali. Samarqand — tarixiy obidalari juda ko'p bo'lgan shahar.»",
    rule: "Relative clauses (nisbiy ergash gaplar) otdan keyin kelib, o'sha odam, narsa, joy yoki egalikni aniqlaydi yoki unga qo'shimcha ma'lumot beradi: 1) WHO — odamlar uchun ('the student who studies...'); 2) WHICH — narsalar va hayvonlar uchun ('the book which explains...'); 3) THAT — defining (zaruriy) gaplarda odamlar va narsalar uchun ('the app that I built'); 4) WHOSE — egalik ma'nosida ('the writer whose book...'); 5) WHERE — joy uchun ('the town where I grew up'). FARQ: DEFINING (cheklovchi/zaruriy) gap ma'noni aniqlash uchun shart — vergul qo'yilmaydi va 'that' ishlatish mumkin; NON-DEFINING (qo'shimcha ma'lumot beruvchi) gap esa ot allaqachon aniq bo'lganda qo'shimcha fakt beradi — vergul (,) bilan ajratiladi va 'THAT' ishlatilmaydi!",
    formula: "Defining (vergulsiz): Ot + who/which/that/whose/where + ergash gap  ||  Non-Defining (vergulli): Aniq Ot, + who/which/whose/where + ergash gap, (+ davomi)",
    compare: "O'zbek tilida aniqlovchi ko'pincha otdan OLDIN keladi («Men kecha o'qigan kitob», «Xatolarini tahlil qiladigan talaba»). Ingliz tilida esa nisbiy ergash gap otdan KEYIN keladi ('the book that I read yesterday', 'the student who analyzes mistakes'), shuningdek qo'shimcha ma'lumot berganda vergullar va 'that' o'rniga 'which/who' qo'llanadi.",
    exceptions: [
      { word: "NON-DEFINING (vergulli) gaplarda 'THAT' QAT'IYAN ISHLATILMAYDI!", sound: "My laptop, which I bought last year, works fast. ('which' o'rniga 'that' qo'ymang).", note: "Vergullar ichida 'who' (odam) va 'which' (narsa/fakt) ishlating." },
      { word: "Defining gapda nisbiy olmosh ('who/which/that') ergash gapning OBYEKTI bo'lsa, tushirib qoldirilishi mumkin!", sound: "The notes (that) I wrote yesterday are very clear.", note: "Lekin nisbiy olmosh EGA bo'lsa ('The student who wrote this...'), tushirib qoldirilmaydi." },
      { word: "'WHOSE' («uning ...si») odam ham, ba'zan narsa/tashkilot ham egaligini bildiradi", sound: "The learner whose notebook was lost found it today.", note: "'Who's' = 'who is/has', 'whose' = egalik ('kimning / qaysi birining')." },
      { word: "Joyning o'zi emas, undagi hodisa/harakat bo'lsa 'WHERE' ishlating!", sound: "That is the village where I grew up. (Agar joyni shunchaki narsa sifatida tasvirlasangiz, 'which' keladi).", note: "Ko'pincha 'where + Ega + Fe'l' ('where I live', 'where we met') shakli uchraydi." }
    ],
    examples: [
      { en: "A learner who checks every mistake makes steady progress.", uz: "Har bir xatoni tekshiradigan o'quvchi barqaror natijaga erishadi." },
      { en: "The grammar unit that we studied yesterday was very clear.", uz: "Biz kecha o'rgangan grammatika uniti juda tushunarli edi." },
      { en: "This is the quiet room where I study in the morning.", uz: "Bu ertalab dars tayyorlaydigan tinch xona." },
      { en: "The student whose notes are well-organized saves a lot of time.", uz: "Qaydlari yaxshi tartiblangan talaba ko'p vaqt tejaydi." },
      { en: "My new keyboard, which has quiet keys, is great for night work.", uz: "Tugmalari shovqinsiz bo'lgan yangi klaviaturam tungi ish uchun juda qulay." },
      { en: "The article that you sent me helped a lot.", uz: "Siz menga yuborgan maqola juda katta yordam berdi." },
      { en: "Samarkand, which attracts visitors from around the world, is famous for its history.", uz: "Dunyo bo'ylab sayyohlarni jalb qiladigan Samarqand tarixi bilan mashhur." }
    ],
    mistake: { wrong: "The person which helped me was very kind. / My phone, that I bought two months ago, is fast. / That is the house which I was born. / The writer who's book I read.", right: "The person who/that helped me was very kind. / My phone, which I bought two months ago, is fast. / That is the house where I was born. / The writer whose book I read.", note: "Odamga 'who/that', vergulli gapda 'which', joyga 'where', egalikka esa 'whose' ishlating." },
    exercises: [
      { uz: "Menga har kuni yordam beradigan odamga minnatdorman.", answers: ["I am grateful to the person who helps me every day.", "I'm thankful to the person that helps me every day.", "I am grateful to the person who helps me daily."], hint: "the person who/that helps me..." },
      { uz: "Men kecha yozgan mashq juda foydali bo'ldi.", answers: ["The exercise that I wrote yesterday was very useful.", "The exercise I wrote yesterday was very helpful.", "The exercise which I wrote yesterday was very useful."], hint: "The exercise (that/which) I wrote yesterday..." },
      { uz: "Bu men ko'p vaqt o'tkazadigan joy.", answers: ["This is the place where I spend a lot of time.", "This is the place where I spend much time."], hint: "the place where I spend..." },
      { uz: "O'g'li chet elda o'qiydigan ayol juda faxrlanadi.", answers: ["The woman whose son studies abroad is very proud.", "The woman whose son is studying abroad feels very proud."], hint: "The woman whose son studies..." },
      { uz: "Kecha yangilangan dastur endi tez ishlayapti.", answers: ["The app that was updated yesterday works fast now.", "The program which was updated yesterday runs fast now.", "The app updated yesterday works fast now."], hint: "The app/program that/which was updated yesterday..." }
    ]
  },
  {
    id: "b1-defining-vs-non-defining-relative-clauses", level: "B1", title: "Defining vs Non-Defining Relative Clauses: Essential Meaning vs Extra Information", uz: "Defining va Non-Defining nisbiy ergash gaplar: Ma'noni aniqlash uchun zarur gaplar hamda qo'shimcha ma'lumot beruvchi vergulli gaplar",
    situation: "Siz biror narsa yoki shaxs haqida gapirganda, bu ma'lumot qaysi birini ajratib ko'rsatish uchun zarurmi yoki shunchaki qo'shimcha faktmi, shuni ajratib aytyapsiz: «Siz menga yuborgan maqola juda foydali bo'ldi. Mening yangi kompyuterim, qaysiki kecha yangilandi, juda tez ishlayapti.»",
    rule: "B1 bosqichida nisbiy ergash gaplar ikki vazifaga bo'linadi: 1) DEFINING RELATIVE CLAUSES (zaruriy / aniqlovchi) — otning qaysi birini nazarda tutayotganingizni ko'rsatadi; usiz gapning ma'nosi chala yoki noaniq bo'ladi ('The student who practices every day improves fast'). Vergul qo'yilmaydi, odam/narsa uchun 'that' ishlatish mumkin, va nisbiy olmosh obyekt bo'lsa ko'pincha tushirib qoldiriladi ('The notes I wrote...'). 2) NON-DEFINING RELATIVE CLAUSES (qo'shimcha ma'lumot beruvchi) — ot allaqachon aniq bo'lganda (masalan, atoqli ot, yagona narsa yoki aniq ko'rsatilgan obyekt) qo'shimcha izoh beradi ('My older brother, who lives in Tashkent, is visiting us'). Vergul (,) bilan ajratiladi, 'THAT' ishlatilmaydi va nisbiy olmosh tushirib qoldirilmaydi.",
    formula: "Defining (vergulsiz): Ot + who/which/that/whose/where + gap (obyekt olmosh tushishi mumkin)  ||  Non-Defining (vergulli): Aniq Ot, + who/which/whose/where + gap, (+ davomi) ('that' yo'q)",
    compare: "O'zbek tilida «Kecha o'qigan kitobim qiziqarli edi» gapida aniqlovchi otning qaysi kitobligini bildiradi, «Mening yangi telefonim — uni kecha oldim — juda qulay» gapida esa qo'shimcha ma'lumot qo'shiladi. Ingliz tilida bu farq punktuatsiya (vergul bor-yo'qligi) va 'that' ishlatish mumkin yoki mumkin emasligi bilan aniq belgilanadi.",
    exceptions: [
      { word: "Non-defining (vergulli) gaplarda HECH QACHON 'THAT' qo'ymang!", sound: "Fergana, which is famous for its traditions, is my home region. ('which' o'rniga 'that' QAT'IYAN XATO).", note: "Vergullar orasida faqat 'who, which, whose, where, when' kabi so'zlar qo'llanadi." },
      { word: "Non-defining gapda nisbiy olmoshni ('who, which') TUSHIRIB QOLDIRMANG!", sound: "This book, which I finished last night, is very clear. ('which' tushirib qoldirilmaydi).", note: "Tushirib qoldirish faqat defining gapda obyekt olmoshi uchun tabiiy." },
      { word: "Vergul ma'noni o'zgartirishi mumkin: defining va non-defining farqini sezing!", sound: "The students who passed the test got certificates. (Faqat o'tganlar).  |  The students, who passed the test, got certificates. (Barchasi o'tgan va barchasi oldi).", note: "Vergul qo'yish-qo'ymaslik qaysi guruhga tegishliligini o'zgartiradi." },
      { word: "Non-defining gap gap o'rtasida kelsa, ikki tomoniga ham VERGUL qo'ying!", sound: "My notebook, which is full of grammar rules, is on the desk.", note: "Boshida ham, oxirida ham vergul qo'yish gap tuzilishini aniq qiladi." }
    ],
    examples: [
      { en: "The notebook that I keep my grammar rules in is always on my desk.", uz: "Grammatika qoidalarini yozib boradigan daftarim har doim stolim ustida turadi (defining — qaysi daftarligini aniqlaydi)." },
      { en: "My English notebook, which has a green cover, is full of notes.", uz: "Yashil muqovali ingliz tili daftarim qaydlar bilan to'la (non-defining — qo'shimcha ma'lumot)." },
      { en: "People who review their mistakes regularly make faster progress.", uz: "Xatolarini muntazam takrorlaydigan odamlar tezroq rivojlanadi (defining)." },
      { en: "Ray Murphy's English Grammar in Use, which many learners use for self-study, is very practical.", uz: "Ko'plab o'rganuvchilar mustaqil o'qishda foydalanadigan Ray Murphyning 'English Grammar in Use' kitobi juda amaliy (non-defining)." },
      { en: "The village where I grew up is very peaceful.", uz: "Men ulg'aygan qishloq juda tinch (defining)." },
      { en: "Our local library, where I often read in the afternoon, closes at eight.", uz: "Tushdan keyin ko'pincha kitob o'qiydigan mahalliy kutubxonamiz sakkizda yopiladi (non-defining)." },
      { en: "The solution that you suggested worked really well.", uz: "Siz taklif qilgan yechim haqiqatan ham yaxshi ishladi (defining)." }
    ],
    mistake: { wrong: "My new laptop, that I bought last month, works great. / The book, I read yesterday, was interesting (vergulli non-definingda tushirib qoldirilgan). / The person which helped me was polite. / My brother who lives abroad called me (faqat bitta akasi bor va shunchaki qo'shimcha fakt aytilayotgan bo'lsa vergulsiz noaniq bo'ladi).", right: "My new laptop, which I bought last month, works great. / The book I read yesterday was interesting. / The person who/that helped me was polite. / My brother, who lives abroad, called me.", note: "Vergulli gapda 'which/who' ishlating va 'that' qo'ymang; defining gapda odamga 'who/that', narsaga 'which/that' qo'llang." },
    exercises: [
      { uz: "Siz kecha yuborgan fayl juda foydali bo'ldi (qaysi faylligini aniqlovchi gap).", answers: ["The file that you sent yesterday was very useful.", "The file you sent yesterday was very helpful.", "The file which you sent yesterday was very useful."], hint: "defining gap -> The file (that/which) you sent yesterday..." },
      { uz: "Mening yangi telefonim, qaysiki kecha sotib olindi, juda yaxshi ishlayapti.", answers: ["My new phone, which was bought yesterday, works very well.", "My new phone, which I bought yesterday, works really well."], hint: "non-defining -> My new phone, which ..., works..." },
      { uz: "Xatolarni tahlil qiladigan o'quvchi tez o'rganadi.", answers: ["A learner who analyzes mistakes learns fast.", "A student who analyzes errors learns quickly.", "The learner who analyzes mistakes learns fast."], hint: "defining -> A learner/student who analyzes mistakes..." },
      { uz: "Farg'ona vodiysi, qaysiki juda unumdor o'lka, ko'plab shaharlarni birlashtiradi.", answers: ["The Fergana Valley, which is a very fertile region, connects many cities.", "The Fergana Valley, which is very fertile, brings together many cities."], hint: "non-defining -> The Fergana Valley, which ..., ..." },
      { uz: "Men har kuni mashq qiladigan dastur juda qulay.", answers: ["The app that I practice with every day is very convenient.", "The app I practice on every day is very easy to use.", "The program that I practice with every day is very useful."], hint: "defining -> The app/program (that) I practice ... every day..." }
    ]
  },
  {
    id: "b1-question-tags", level: "B1", title: "Question Tags: Checking Information, Confirming & Inviting Agreement", uz: "Tasdiqlovchi qisqa savollar (Question Tags): Gap oxirida fikrni tasdiqlash, aniqlashtirish yoki suhbatdoshdan rozilik so'rash",
    situation: "Siz suhbatdoshning fikrini tasdiqlash yoki ma'lumotni aniqlashtirish uchun gap oxiriga qisqa savol qo'shyapsiz: «Siz bugun bo'shsiz, shunday emasmi? U kecha darsga kelmadi-a? Biz vaqtida tugatamiz, to'g'rimi?»",
    rule: "Question tag — darak yoki buyruq gap oxiriga qo'yiladigan qisqa savol bo'lib, ko'pincha suhbatdoshdan tasdiq/rozilik olish yoki biror narsani aniqlashtirish uchun ishlatiladi. Asosiy qoida: 1) Gap IJOBIY bo'lsa, tag INQOR bo'ladi ('You are ready, aren't you?'). 2) Gap INQOR bo'lsa, tag IJOBIY bo'ladi ('She didn't call, did she?'). 3) Tagda asosiy gapdagi yordamchi yoki modal fe'l ('be, have, will, can, should') ishlatiladi; oddiy Present/Past Simple da yordamchi fe'l bo'lmasa, 'do/does/did' qo'llanadi ('He works at night, doesn't he?'). 4) Ohang (intonation) muhim: pastga tushuvchi ohang ('falling') tasdiq kutishni, ko'tariluvchi ohang ('rising') esa haqiqiy savol/aniqlashtirishni bildiradi.",
    formula: "Ijobiy gap + inkor tag: Ega + Fe'l..., yordamchi/modal + not + olmosh?  ||  Inkor gap + ijobiy tag: Ega + inkor Fe'l..., yordamchi/modal + olmosh?",
    compare: "O'zbek tilida gap oxirida «...shunday emasmi?», «...to'g'rimi?», «...-a?» yoki «...-mi?» kabi universal qo'shimchalar ko'p ishlatiladi. Ingliz tilida esa tag har doim gapdagi zamon va yordamchi fe'lga ('aren't you', 'doesn't she', 'did they', 'won't he') qarab moslashtiriladi.",
    exceptions: [
      { word: "'I AM ...' gapining tasdiqlovchi tag shakli 'AREN'T I?' ('am not I?' emas)!", sound: "I'm on time, aren't I?  |  I'm not late, am I?", note: "Inkor shaklda 'aren't I' eng standart va tabiiy ko'rinishdir." },
      { word: "'LET'S ...' taklif gapining tag shakli har doim 'SHALL WE?'!", sound: "Let's review this unit together, shall we?", note: "Boshqa buyruq gaplarda ko'pincha 'will you?' yoki 'won't you?' qo'llanadi." },
      { word: "Tagda har doim OLMOSH ('he, she, it, they, we, you, I') ishlating — otning o'zini takrorlamang!", sound: "Ali knows the answer, doesn't he? ('doesn't Ali' XATO).", note: "Gap boshida 'Ali' bo'lsa ham, tagda 'he' ishlatiladi." },
      { word: "'NEVER, NOBODY, NOTHING' kabi inkor so'zli gaplar INQOR hisoblanadi — tag IJOBIY bo'ladi!", sound: "He never makes that mistake, does he?  |  Nobody called, did they?", note: "Gapda 'not' ko'rinmasa ham, ma'nosi inkor bo'lsa tag ijobiy ('does he', 'did they') keladi." }
    ],
    examples: [
      { en: "You finished the exercises already, didn't you?", uz: "Siz mashqlarni allaqachon tugatib qo'ydingiz, shunday emasmi?" },
      { en: "She isn't coming to the meeting today, is she?", uz: "U bugun uchrashuvga kelmayapti, to'g'rimi?" },
      { en: "He speaks English very clearly, doesn't he?", uz: "U ingliz tilida juda ravon/aniq gapiradi, shunday emasmi?" },
      { en: "They haven't sent the file yet, have they?", uz: "Ular faylni hali yuborishmadi-a?" },
      { en: "We'll be able to finish on time, won't we?", uz: "Biz vaqtida tugata olamiz, to'g'rimi?" },
      { en: "Let's take a short break before the next section, shall we?", uz: "Keyingi bo'limdan oldin qisqa tanaffus qilaylik, xo'pmi?" },
      { en: "You never skip your daily review, do you?", uz: "Siz kundalik takrorlashni hech qachon o'tkazib yubormaysiz, shunday emasmi?" }
    ],
    mistake: { wrong: "You like coffee, isn't it? (universal 'isn't it' noto'g'ri). / He went home, didn't he went? (fe'l takrorlangan). / I am right, amn't I? / She doesn't know, doesn't she?", right: "You like coffee, don't you? / He went home, didn't he? / I am right, aren't I? / She doesn't know, does she?", note: "Tagda gapdagi yordamchi/do/does/did fe'lini ishlating, asosiy fe'lni qaytarmang va qarama-qarshi ijobiy/inkor qoidasiga amal qiling." },
    exercises: [
      { uz: "Siz bu qoidani yaxshi tushundingiz, shunday emasmi?", answers: ["You understood this rule well, didn't you?", "You understood this rule clearly, didn't you?"], hint: "understood ... -> didn't you?" },
      { uz: "U (qiz bola) bugun kech qolmaydi, to'g'rimi?", answers: ["She won't be late today, will she?", "She isn't going to be late today, is she?"], hint: "won't be ... -> will she?" },
      { uz: "Ular har kuni mashq qilishadi, shunday emasmi?", answers: ["They practice every day, don't they?", "They practice daily, don't they?"], hint: "practice ... -> don't they?" },
      { uz: "Keling, hozir boshlaymiz, xo'pmi?", answers: ["Let's start now, shall we?", "Let's begin right now, shall we?"], hint: "Let's start ... -> shall we?" },
      { uz: "Siz hali javobni ko'rmadingiz, to'g'rimi?", answers: ["You haven't seen the answer yet, have you?", "You haven't checked the answer yet, have you?"], hint: "haven't seen ... -> have you?" }
    ]
  },
  {
    id: "b1-conjunctions-contrast-reason-purpose", level: "B1", title: "Conjunctions of Contrast, Reason & Purpose: Although, Though, Even Though, Despite/In Spite Of, Because, So That & In Order To", uz: "Ziddiyat, Sabab va Maqsad bog'lovchilari: Although, Though, Even Though, Despite/In Spite Of, Because, So That hamda In Order To",
    situation: "Siz fikrlar o'rtasidagi ziddiyatni, ishning sababini yoki biror harakatni nima maqsadda qilayotganingizni aniq bog'lab aytyapsiz: «Garchi kechqurun charchagan bo'lsam ham, bir unitni tugatdim. Ko'p mashq qilganim uchun natijam yaxshilandi. Xatolarni kamaytirish uchun qoidalarni yozib boraman.»",
    rule: "B1 bosqichida gaplarni mantiqiy bog'lashda bog'lovchidan keyin QANDAY TUZILMA (gapmi, ot/gerundmi yoki fe'lning asosiy shaklimi) kelishini bilish juda muhim: 1) ZIDDIYAT (contrast): 'although / though / even though' dan keyin TO'LIQ GAP ('Ega + Fe'l') keladi ('Although it was late, I kept studying'; 'even though' eng kuchli ziddiyatni bildiradi). 'Despite / in spite of' dan keyin esa TO'LIQ GAP EMAS, balki OT, OLMOSH yoki 'V-ing' (gerund) keladi ('Despite feeling tired...', 'In spite of the rain...'). 2) SABAB (reason): 'because' dan keyin TO'LIQ GAP ('Ega + Fe'l') keladi ('I stayed home because I had work'). 3) MAQSAD (purpose): 'in order to + V1' (yoki oddiy 'to + V1') harakat maqsadini bildiradi ('I take notes in order to remember rules'); 'so that + Ega + can/could/will/would + V1' esa natija/maqsad gapini bog'laydi ('I write examples down so that I won't forget them').",
    formula: "1) Although/Even though/Though + Ega + Fe'l  ||  Despite/In spite of + Ot / V-ing / the fact that + gap  ||  2) Because + Ega + Fe'l  ||  3) In order to + V1  ||  So that + Ega + can/could/will/would + V1",
    compare: "O'zbek tilida «Garchi kech bo'lsa ham», «Charchaganim uchun» va «Tushunish uchun» birikmalarida gap tuzilishi ko'pincha bitta tizimli tartibda keladi. Ingliz tilida esa 'although + gap' bilan 'despite + ot/V-ing' tuzilmalari farqlanadi ('Although I was tired' to'g'ri, 'Although my tiredness' esa xato; aksincha 'Despite my tiredness' to'g'ri, 'Despite I was tired' esa xato).",
    exceptions: [
      { word: "'DESPITE / IN SPITE OF' dan keyin to'g'ridan-to'g'ri 'Ega + Fe'l' qo'ymang — 'V-ing', ot yoki 'the fact that' ishlating!", sound: "Despite feeling tired, he finished the task. ('Despite he felt tired' QAT'IYAN XATO; 'Despite the fact that he felt tired' mumkin).", note: "'Despite of' degan birikma YO'Q — faqat 'despite' yoki 'in spite of'." },
      { word: "'ALTHOUGH / EVEN THOUGH' dan keyin faqat ot yoki 'V-ing' emas, to'liq gap kelsin!", sound: "Even though it rained, we went out. ('Even though the rain' XATO).", note: "Agar ot kelsa 'despite/in spite of the rain' ishlating." },
      { word: "'THOUGH' gap oxirida ham («lekin / baribir» ma'nosida) qo'llanishi mumkin!", sound: "The exercise was difficult. I finished it, though.", note: "Og'zaki nutqda gap oxiridagi 'though' fikrni yumshoq qarama-qarshi qo'yishda ko'p uchraydi." },
      { word: "'IN ORDER TO' dan keyin har doim V1 (asosiy shakl), 'SO THAT' dan keyin esa Ega + modal/fe'l keladi!", sound: "I set an alarm in order to wake up on time.  |  I set an alarm so that I wouldn't oversleep.", note: "Maqsad inkorida 'in order not to + V1' ('in order not to forget') juda tabiiy." }
    ],
    examples: [
      { en: "Although I was tired after the shift, I reviewed my vocabulary.", uz: "Smenadan keyin charchagan bo'lsam ham, lug'atlarimni takrorladim." },
      { en: "Even though she had little time, she answered every question carefully.", uz: "Garchi vaqti kam bo'lsa ham, u har bir savolga diqqat bilan javob berdi." },
      { en: "Despite the heavy rain, they arrived on time.", uz: "Kuchli yomg'irga qaramay, ular vaqtida yetib kelishdi." },
      { en: "In spite of making a few mistakes, he spoke with confidence.", uz: "Bir nechta xato qilganiga qaramay, u ishonch bilan gapirdi." },
      { en: "I stayed home today because I wanted to finish this grammar block.", uz: "Bugun uyda qoldim, chunki ushbu grammatika blokini tugatmoqchi edim." },
      { en: "She writes down new collocations in order to use them naturally.", uz: "U yangi birikmalarni ulardan tabiiy foydalanish uchun yozib boradi." },
      { en: "I save my notes in a separate file so that I can find them easily later.", uz: "Keyinroq oson topishim uchun qaydlarimni alohida faylda saqlayman." }
    ],
    mistake: { wrong: "Despite of the traffic, we arrived early. / Although being tired, he kept working. / Because of I was busy, I didn't reply. / I read examples so that to remember them.", right: "Despite the traffic, we arrived early. / Although he was tired, he kept working. / Because I was busy, I didn't reply. / I read examples so that I can remember them.", note: "'Despite' yoniga 'of' qo'shmang; 'although' dan keyin gap bering; sababda 'because + gap' ('because of + ot/V-ing'); maqsadda 'so that + Ega + can/will...' ishlating." },
    exercises: [
      { uz: "Garchi qoida oddiy ko'rinsa ham, unga diqqat bilan rioya qilish kerak.", answers: ["Although the rule seems simple, you should follow it carefully.", "Even though the rule looks simple, you must follow it carefully.", "Although the rule seems easy, it should be followed carefully."], hint: "Although / Even though + Ega + Fe'l..." },
      { uz: "Yomg'ir yog'ayotganiga qaramay, biz mashg'ulotni bekor qilmadik.", answers: ["Despite the rain, we didn't cancel the session.", "In spite of it raining, we didn't cancel the practice.", "Despite the rain, we did not cancel the class."], hint: "Despite / In spite of + Ot / V-ing..." },
      { uz: "Men xatolarni tahlil qilaman, chunki ular menga o'sishga yordam beradi.", answers: ["I analyze my mistakes because they help me improve.", "I analyze mistakes because they help me grow.", "I review my mistakes because they help me improve."], hint: "...because + Ega + Fe'l" },
      { uz: "U (o'g'il bola) so'zlarni unutmaslik uchun ularni yozib qo'ydi.", answers: ["He wrote the words down in order not to forget them.", "He wrote down the words so that he wouldn't forget them.", "He wrote the words down in order to not forget them."], hint: "in order not to forget / so that he wouldn't forget..." },
      { uz: "Misollar aniq bo'lishi uchun men ularni sodda tuzdim.", answers: ["I made the examples simple so that they would be clear.", "I kept the examples simple so that they are clear.", "I made the examples simple in order to make them clear."], hint: "...so that they would be / are clear" }
    ]
  },
  {
    id: "b1-verb-ing-vs-to-infinitive", level: "B1", title: "Verb + -ing vs To + Infinitive: Meaning Shifts & Common Patterns", uz: "Fe'l + -ing hamda To + Infinitive: Stop, Remember, Forget, Try kabi fe'llarning ma'no farqi va asosiy qoliplar",
    situation: "Siz bir xil fe'ldan keyin '-ing' yoki 'to + V1' kelganda gapning ma'nosi qanday o'zgarishini aniq ko'rsatyapsiz: «Men dars qilishni to'xtatdim (boshqa ishga o'tdim). Men chiroqni o'chirishni unutibman. Men dasturdagi xatoni tuzatishga urinib ko'rdim.»",
    rule: "B1 bosqichida ayrim fe'llardan keyin '-ing' ham, 'to + V1' ham kelishi mumkin, lekin ma'nosi keskin farq qiladi: 1) STOP + V-ing = biror ishni qilishni TO'XTATMOQ ('stop smoking / stop talking'); STOP + to + V1 = boshqa bir ishni qilish uchun TO'XTAMOQ ('stop to rest'). 2) REMEMBER / FORGET + V-ing = o'tmishda sodir bo'lgan ishni ESLASH / UNUTISH ('I remember locking the door'); REMEMBER / FORGET + to + V1 = bajarilishi kerak bo'lgan VAZIFANI ESLASH / UNUTISH ('Don't forget to save the file'). 3) TRY + V-ing = natijasini ko'rish uchun BIROR USULNI SINAB KO'RISH ('try restarting the app'); TRY + to + V1 = qiyinchilikka qaramay HARAKAT QILISH / URINISH ('try to stay calm'). Shuningdek, 'enjoy, finish, avoid, suggest + V-ing' va 'decide, plan, promise, need, want + to + V1' kabi barqaror qoliplarni yodda tuting.",
    formula: "Stop/Remember/Forget/Try + V-ing (jarayon/o'tmish/sinov)  ||  Stop/Remember/Forget/Try + to + V1 (maqsad/vazifa/urinish)",
    compare: "O'zbek tilida «yozishni to'xtatdi» va «yozish uchun to'xtadi» kabi farqlar qo'shimcha yoki ko'makchi fe'l bilan ifodalanadi. Ingliz tilida esa aynan '-ing' (gerund) va 'to + V1' (infinitive) shakllari o'rtasidagi tanlov gapning mantiqiy ma'nosini belgilaydi.",
    exceptions: [
      { word: "'STOP' dan keyin maqsad uchun 'to + V1' kelganda, aslida biror boshqa ish to'xtab, yangi ish boshlanadi!", sound: "He stopped to drink water. (Suv ichish uchun ishini vaqtincha to'xtatdi).  |  He stopped drinking soda. (Gazli ichimlik ichishni tashladi).", note: "Ikkala gap ham grammatik jihatdan to'g'ri, lekin ma'nosi mutlaqo boshqa." },
      { word: "'REMEMBER / FORGET + to + V1' kelajakdagi/rejalashtirilgan vazifaga qaratiladi!", sound: "Did you remember to send the email?  |  I forgot to lock the door this morning.", note: "Ish hali bajarilmagan yoki bajarilishi kerak bo'lgan vazifa haqida gap ketadi." },
      { word: "'ENJOY, MIND, AVOID, FINISH' fe'llaridan keyin faqat '-ing' ishlating ('to + V1' emas)!", sound: "I enjoy reading at night. ('enjoy to read' XATO!).", note: "Bu fe'llar faqat '-ing' shakli bilan birga qo'llanadi." },
      { word: "'DECIDE, HOPE, PROMISE, REFUSE, MANAGE' fe'llaridan keyin 'to + V1' ishlating!", sound: "She decided to start a new routine. ('decided starting' B1 darajasida tabiiy emas).", note: "Ushbu fe'llar 'to + infinitive' qolipini afzal ko'radi." }
    ],
    examples: [
      { en: "He stopped looking at his phone and focused on the lesson.", uz: "U telefoniga qarashni to'xtatdi va darsga e'tibor qaratdi." },
      { en: "On the way home, she stopped to buy some fruit.", uz: "Uyga qaytayotganda u biroz meva sotib olish uchun to'xtadi." },
      { en: "I clearly remember writing that rule in my notebook.", uz: "O'sha qoidani daftarimga yozganimni aniq eslayman." },
      { en: "Don't forget to back up your files before closing the app.", uz: "Dasturni yopishdan oldin fayllaringizning zaxira nusxasini olishni unutmang." },
      { en: "Try restarting the browser if the page doesn't load.", uz: "Agar sahifa yuklanmasa, brauzerni qayta ishga tushirib ko'ring." },
      { en: "I always try to review my mistakes every evening.", uz: "Men har kecha xatolarimni takrorlashga harakat qilaman." },
      { en: "They finished preparing the materials before midnight.", uz: "Ular yarim tundan oldin materiallarni tayyorlab bo'lishdi." }
    ],
    mistake: { wrong: "I forgot locking the door this morning (bugun ertalab qulflashni unutgan vazifa ma'nosida). / I enjoy to study with examples. / He stopped to smoke (chekish odatini tashlash ma'nosida). / She decided starting early.", right: "I forgot to lock the door this morning. / I enjoy studying with examples. / He stopped smoking. / She decided to start early.", note: "Bajarilishi kerak bo'lgan ishda 'forget to + V1', odatni tashlashda 'stop + V-ing', 'enjoy' dan keyin esa '-ing' ishlating." },
    exercises: [
      { uz: "Kalitni olishni unutmang (vazifa).", answers: ["Don't forget to take the key.", "Don't forget to get the key.", "Do not forget to take your key."], hint: "Don't forget to + take/get..." },
      { uz: "Men bu kitobni avval o'qiganimni eslayman (o'tmish tajriba).", answers: ["I remember reading this book before.", "I remember having read this book before.", "I remember reading this book earlier."], hint: "I remember + reading this book..." },
      { uz: "U (o'g'il bola) kechqurun ortiqcha telefon ko'rishni to'xtatdi.", answers: ["He stopped checking his phone late at night.", "He stopped looking at his phone at night.", "He stopped using his phone late at night."], hint: "stopped + V-ing (checking/looking/using)..." },
      { uz: "Agar xato chiqsa, sahifani yangilab ko'ring (sinov).", answers: ["Try refreshing the page if an error appears.", "Try reloading the page if there is an error."], hint: "Try + refreshing/reloading..." },
      { uz: "Biz yangi bo'limni ertaga boshlashga qaror qildik.", answers: ["We decided to start the new section tomorrow.", "We decided to begin the new unit tomorrow."], hint: "decided to + start/begin..." }
    ]
  },
  {
    id: "b1-countable-uncountable-quantifiers", level: "B1", title: "Countable, Uncountable Nouns & Quantifiers: Much, Many, A Lot Of, Few, A Few, Little & A Little", uz: "Sanaladigan va Sanalmaydigan otlar hamda Miqdor bildiruvchilar: Much, Many, A Lot Of, Few, A Few, Little va A Little",
    situation: "Siz narsalar, ma'lumotlar yoki vaqt miqdorini aniq aytyapsiz: «Menda bugun juda ko'p savol bor. Bizda hali ko'p vaqt bor. Men bir nechta yangi so'z yozdim va ozgina qahva ichdim.»",
    rule: "B1 bosqichida miqdor so'zlari (quantifiers) otning sanaladigan (countable — birlik/ko'plik shakli bor, masalan 'book/books, mistake/mistakes') yoki sanalmaydigan (uncountable — faqat birlik shakli bor, masalan 'information, advice, water, time, progress') ekaniga qarab tanlanadi: 1) MANY + ko'plik sanaladigan ot ('many examples'); MUCH + sanalmaydigan ot ('much time', 'much information' — asosan savol va inkorda, ijobiy gapda ko'proq 'a lot of'). 2) A LOT OF / LOTS OF — ikkala turdagi ot bilan ham ishlatiladi ('a lot of mistakes', 'a lot of practice'). 3) A FEW + ko'plik sanaladigan ot = «bir nechta / ozgina» (ijobiy/yetarli ohang: 'I have a few notes'). FEW = «juda kam / deyarli yo'q» (salbiy/yetishmovchilik ohangi: 'Few people know this'). 4) A LITTLE + sanalmaydigan ot = «biroz / ozgina» (ijobiy ohang: 'I need a little help'). LITTLE = «juda kam / deyarli yo'q» (salbiy ohang: 'We have little time left').",
    formula: "Sanaladigan (ko'plik): many / (a) few / a lot of + ko'plik ot  ||  Sanalmaydigan: much / (a) little / a lot of + birlik ot",
    compare: "O'zbek tilida «ko'p» so'zi 'many', 'much' va 'a lot of' o'rnida, «ozgina/kam» esa 'few', 'a few', 'little' va 'a little' o'rnida keng qo'llanadi. Ingliz tilida esa otning sanaladigan/sanalmaydiganligi va gapning ijobiy/salbiy ma'no ohangi qat'iy farqlanadi; masalan 'information, advice, furniture, equipment, luggage, progress' ingliz tilida sanalmaydigan ot hisoblanadi.",
    exceptions: [
      { word: "'INFORMATION, ADVICE, PROGRESS, EQUIPMENT, FURNITURE, LUGGAGE' ingliz tilida SANALMAYDIGAN otlardir!", sound: "She gave me some useful advice. ('some useful advices' yoki 'many advices' QAT'IYAN XATO!).", note: "Ularni sanash uchun 'a piece of advice / two pieces of information' kabi birliklar ishlatiladi." },
      { word: "'A FEW / A LITTLE' (biroz bor) bilan 'FEW / LITTLE' (deyarli yo'q / kam) ohang farqini adashtirmang!", sound: "I have a few minutes — let's review. (Vaqtim bor).  |  I have few minutes — I must hurry. (Vaqtim juda kam).", note: "'A' artikli bo'lsa — yetarliroq/ijobiy; 'a' bo'lmasa — kam/yetishmayotgan ohang." },
      { word: "Ijobiy darak gaplarda ko'pincha 'MUCH' o'rniga 'A LOT OF' tabiiyroq eshitiladi!", sound: "I have a lot of work today. (Ijobiy gapda 'a lot of' tabiiy; savol/inkorda 'Do you have much time?').", note: "Rasmiy yoki akademik uslubda ba'zan 'much' ijobiy gapda ham uchraydi." },
      { word: "Sanalmaydigan otlar bilan 'A / AN' yoki ko'plik '-S' qo'ymang!", sound: "We made good progress. ('a good progress' yoki 'progresses' XATO).", note: "Otning tabiatini tekshirib, keyin artikl va miqdor so'zini tanlang." }
    ],
    examples: [
      { en: "How many new collocations did you learn this week?", uz: "Bu hafta nechta yangi kollokatsiya (so'z birikmasi) o'rgandingiz?" },
      { en: "We don't have much time left before the session starts.", uz: "Mashg'ulot boshlanishigacha bizda unchalik ko'p vaqt qolmadi." },
      { en: "I made a lot of progress after reviewing my past mistakes.", uz: "Avvalgi xatolarimni takrorlaganimdan keyin katta natijaga erishdim (ko'p rivojlandim)." },
      { en: "I have a few questions about this grammar unit.", uz: "Ushbu grammatika uniti bo'yicha menda bir nechta savol bor." },
      { en: "Few learners check every single irregular verb form consistently.", uz: "Juda kam o'rganuvchi har bir noto'g'ri fe'l shaklini muntazam tekshiradi." },
      { en: "Could you give me a little help with this sentence?", uz: "Shu gapda menga biroz yordam bera olasizmi?" },
      { en: "There is little hope of finishing without a clear plan.", uz: "Aniq rejasiz tugatish umidi juda kam." }
    ],
    mistake: { wrong: "She gave me many advices. / How much mistakes did you make? / I have few time today (ozgina vaqtim bor ma'nosida). / We need a lot of informations.", right: "She gave me a lot of advice. / How many mistakes did you make? / I have a little time today. / We need a lot of information.", note: "'Advice' va 'information' sanalmaydi; 'mistakes' sanaladi (many); ozgina borligida 'a little / a few' ishlating." },
    exercises: [
      { uz: "Bugun nechta yangi so'z o'rgandingiz?", answers: ["How many new words did you learn today?", "How many new words have you learned today?"], hint: "How many new words..." },
      { uz: "Menda bugun ortiqcha vaqt unchalik ko'p emas.", answers: ["I don't have much spare time today.", "I don't have much free time today."], hint: "don't have much spare/free time..." },
      { uz: "Menda sizga beradigan bir nechta foydali maslahat bor.", answers: ["I have a few useful tips for you.", "I have a few helpful suggestions for you."], hint: "a few useful tips / helpful suggestions..." },
      { uz: "Bugun dars tayyorlash uchun vaqtimiz juda kam.", answers: ["We have little time to study today.", "We have very little time to prepare lessons today."], hint: "little time to study/prepare..." },
      { uz: "U (qiz bola) bu mavzu bo'yicha ko'p foydali ma'lumot topdi.", answers: ["She found a lot of useful information on this topic.", "She found lots of helpful information about this topic."], hint: "a lot of / lots of useful/helpful information..." }
    ]
  },
  {
    id: "b1-adjectives-ed-vs-ing-and-adverbs", level: "B1", title: "Adjectives (-Ed vs -Ing) & Adverbs: Feelings vs Causes, Word Order & Forms", uz: "Sifatdosh sifatlar (-Ed va -Ing) hamda Ravishlar: His-tuyg'u va sabab farqi (bored/boring, interested/interesting) hamda ravishlarning o'rni va shakli",
    situation: "Siz biror narsadan ta'sirlangan his-tuyg'uingizni, o'sha hisni uyg'otgan sababni va ishning qanday bajarilishini aniq aytyapsiz: «Bu mavzu juda qiziqarli — men unga chin dildan qiziqaman. U murakkab qoidalarni diqqat bilan tahlil qiladi.»",
    rule: "B1 bosqichida sifatdosh sifatlar va ravishlar ikki asosiy qoidaga tayanadi: 1) -ED vs -ING SIFATLAR: '-ed' bilan tugaydigan sifatlar ('bored, interested, tired, surprised, confused') SHAXSNING ICHKI HIS-TUYG'USI yoki holatini bildiradi ('I am interested in grammar'); '-ing' bilan tugaydigan sifatlar ('boring, interesting, tiring, surprising, confusing') esa shu hisni keltirib chiqaradigan OB'YEKT, HODISA yoki VAZIYAT xususiyatini bildiradi ('The explanation is clear and interesting'). 2) RAVISHLAR (ADVERBS): Ko'pincha sifatga '-ly' qo'shib yasaladi ('careful -> carefully, clear -> clearly, slow -> slowly'), lekin 'good -> well', 'fast -> fast', 'hard -> hard' kabi istisnolar bor. Ravishlar odatda fe'ldan keyin ('speaks clearly'), to'ldiruvchi bo'lsa to'ldiruvchidan keyin ('checks mistakes carefully'), chastota ravishlari ('always, often, never') esa asosiy fe'ldan oldin yoki 'to be' dan keyin keladi.",
    formula: "1) His-tuyg'u: Ega + be + -ed sifat  ||  Sabab/Xususiyat: Ega/Narsa + be + -ing sifat  ||  2) Ravish o'rni: Ega + Fe'l (+ To'ldiruvchi) + Ravish (-ly / well / fast / hard)  ||  Chastota: Ega + always/often/never + V1",
    compare: "O'zbek tilida «zerikarli kitob» va «zerikkan o'quvchi» so'zlarida o'zak o'zgarmasdan qo'shimcha farqlanadi. Ingliz tilida esa '-ed' («qanday his qilyapti?») va '-ing' («qanday ta'sir qilyapti?») qo'shimchalari farqlanadi; shuningdek, 'hard' («qattiq / astoydil») va 'hardly' («deyarli yo'q») bir xil so'z emas, balki mutlaqo boshqa ma'no bildiradi.",
    exceptions: [
      { word: "Narsa/mavzuni ta'riflashda 'BORING / INTERESTING / TIRING' ishlating ('bored / interested' emas)!", sound: "This task is tiring. ('This task is tired' — vazifada charchash hissi bo'lmaydi!).", note: "Faqat jonli/hissiyotga ega shaxs 'tired' bo'lishi mumkin." },
      { word: "'GOOD' sifatining ravishi 'WELL' ('goodly' emas)!", sound: "He explains grammar well. ('explains grammar good' og'zaki nutqda uchrasa ham, yozuv va B1 standartida 'well' to'g'ri).", note: "Lekin 'I feel good' gapida 'good' sifat bo'lib, holatni bildiradi." },
      { word: "'HARD' («qattiq / astoydil») va 'HARDLY' («deyarli yo'q») ni adashtirmang!", sound: "She studies hard every day. (Ko'p/astoydil o'qiydi).  |  I hardly have time today. (Vaqtim deyarli yo'q).", note: "'Hardly' inkor ma'noga yaqin keladi." },
      { word: "Ravishni fe'l va to'ldiruvchi O'RTASIGA ('checks carefully mistakes') qo'ymang!", sound: "She writes her notes carefully. ('writes carefully her notes' noqulay/tabiiy emas).", note: "To'ldiruvchi kelganda ravishni to'ldiruvchidan keyin qo'ying." }
    ],
    examples: [
      { en: "I am really interested in how clear grammar rules are structured.", uz: "Grammatika qoidalari qanchalik aniq tuzilganiga chin dildan qiziqaman." },
      { en: "That explanation was so confusing that I had to read it twice.", uz: "O'sha tushuntirish shunchalik chalkash ediki, uni ikki marta o'qishga to'g'ri keldi." },
      { en: "Night shifts can be exhausting if you don't rest well.", uz: "Agar yaxshi dam olmasangiz, tungi smenalar juda holdan toygizadigan bo'lishi mumkin." },
      { en: "He reviews his irregular verbs carefully every week.", uz: "U har hafta noto'g'ri fe'llarini diqqat bilan takrorlaydi." },
      { en: "She speaks English fluently and answers questions clearly.", uz: "U ingliz tilida ravon gapiradi va savollarga aniq javob beradi." },
      { en: "We worked hard on the project and finished it on time.", uz: "Biz loyiha ustida astoydil ishladik va uni o'z vaqtida tugatdik." },
      { en: "I hardly ever skip my daily practice session.", uz: "Men kundalik mashq mashg'ulotini deyarli hech qachon o'tkazib yubormayman." }
    ],
    mistake: { wrong: "I am boring in this lesson. / The movie was very bored. / She checks quickly her answers. / He works hardly every day (astoydil ma'nosida).", right: "I am bored in this lesson. / The movie was very boring. / She checks her answers quickly. / He works hard every day.", note: "His-tuyg'uda '-ed', sabab/narsada '-ing'; ravishni to'ldiruvchidan keyin qo'ying va 'hard' bilan 'hardly' ni farqlang." },
    exercises: [
      { uz: "Men bu yangi mavzuga juda qiziqaman.", answers: ["I am very interested in this new topic.", "I'm really interested in this new topic.", "I am quite interested in this new topic."], hint: "interested in this new topic" },
      { uz: "Bu tushuntirish juda qiziqarli va tushunarli.", answers: ["This explanation is very interesting and clear.", "That explanation is really interesting and clear."], hint: "interesting and clear" },
      { uz: "U (qiz bola) xatolarini diqqat bilan tahlil qiladi.", answers: ["She analyzes her mistakes carefully.", "She reviews her errors carefully."], hint: "analyzes/reviews her mistakes carefully" },
      { uz: "U (o'g'il bola) ingliz tilida juda yaxshi gapiradi.", answers: ["He speaks English very well.", "He speaks English really well."], hint: "speaks English very well" },
      { uz: "Men bugun kechqurun juda charchadim.", answers: ["I got very tired tonight.", "I am very tired tonight.", "I felt very tired this evening."], hint: "tired (his-tuyg'u)" }
    ]
  },
  {
    id: "b1-so-and-such-emphasis-and-result", level: "B1", title: "So & Such: Expressing Emphasis & Result (so + adj/adv vs such + (a/an) + adj + noun)", uz: "So va Such: Kuchaytiruv va natija ifodalash (so + sifat/ravish hamda such + (a/an) + sifat + ot)",
    situation: "Siz biror narsaning kuchli darajasini ta'kidlab, uning qanday natijaga olib kelganini aytyapsiz: «Bu mavzu shunchalik aniqki, uni tezda o'zlashtirish mumkin. U shunchalik foydali maslahat berdiki, ishimiz ancha osonlashdi.»",
    rule: "B1 bosqichida 'so' va 'such' kuchaytiruv ma'nosini beradi va ko'pincha 'that + natija gap' ('shunchalik ...ki, natijada...') bilan birga keladi: 1) SO + SIFAT yoki RAVISH (otsiz) — 'so clear', 'so quickly', 'so tired'. 2) SUCH + (A/AN) + SIFAT + OT (ot bo'lishi shart!) — birlik sanaladigan ot oldida 'a/an' keladi ('such a clear rule', 'such an interesting book'); ko'plik yoki sanalmaydigan ot oldida artiklsiz keladi ('such helpful advice', 'such difficult exercises').",
    formula: "1) So + Sifat / Ravish (+ that + Natija gap)  ||  2) Such + (a/an) + Sifat + Ot (+ that + Natija gap)",
    compare: "O'zbek tilida «shunchalik qiziqarki...» yoki «shunday yaxshi kitobki...» kabi gaplarda ot bor-yo'qligidan qat'i nazar «shunchalik / shunday» so'zi ishlatiladi. Ingliz tilida esa gapda ot bor-yo'qligiga qarab 'so' (sifat/ravish oldida) yoki 'such' (ot bilan keladigan sifat oldida) tanlanadi.",
    exceptions: [
      { word: "Sifatdan keyin OT kelmasa 'SUCH' emas, 'SO' ishlating!", sound: "The rule is so clear. ('The rule is such clear' XATO!).", note: "'Such' o'zidan keyin ot ('a clear rule') talab qiladi." },
      { word: "'SUCH' bilan birlik sanaladigan ot kelganda 'A/AN' ni tushirib qoldirmang!", sound: "It was such a useful lesson. ('such useful lesson' XATO).", note: "Ko'plik yoki sanalmaydigan otda esa 'a/an' qo'yilmaydi ('such useful tips', 'such good advice')." },
      { word: "'SO MANY / SO MUCH / SO FEW / SO LITTLE' miqdor so'zlari bilan 'SO' ishlatiladi!", sound: "I have so many notes and so little time today.", note: "Miqdor bildiruvchilar oldida 'such' o'rniga 'so' tabiiy." },
      { word: "'THAT' natija qismi ixtiyoriy, lekin gapni mantiqan bog'lashda juda foydali!", sound: "She explained it so well that everyone understood.", note: "Natija qismida zamon gapning umumiy mazmuniga mos keladi." }
    ],
    examples: [
      { en: "The explanation was so clear that I understood it on the first read.", uz: "Tushuntirish shunchalik aniq ediki, men uni birinchi o'qishdayoq tushundim." },
      { en: "He spoke so fast that I missed the last word.", uz: "U shunchalik tez gapirdiki, oxirgi so'zni eshitmay qoldim." },
      { en: "She gave us such practical advice that we changed our plan.", uz: "U bizga shunchalik amaliy maslahat berdiki, rejamizni o'zgartirdik." },
      { en: "It was such a long shift that I needed extra rest.", uz: "Bu shunchalik uzun smena ediki, menga qo'shimcha dam olish kerak bo'ldi." },
      { en: "They made such good progress that everyone was surprised.", uz: "Ular shunchalik yaxshi natijaga erishdilarki, hamma hayron qoldi." },
      { en: "Why are you working so late tonight?", uz: "Nima uchun bu kecha shunchalik kech ishlayapsiz?" },
      { en: "It was such an easy exercise that I finished it in five minutes.", uz: "Bu shunchalik oson mashq ediki, uni besh daqiqada tugatdim." }
    ],
    mistake: { wrong: "The task was such difficult. / It was so good book. / She gave me so helpful advice (boshqa ot bo'lmaganda 'such helpful advice' tabiiyroq). / Such a many mistakes.", right: "The task was so difficult. / It was such a good book. / She gave me such helpful advice. / So many mistakes.", note: "Otsiz sifatda 'so', sifat + ot birikmasida 'such (a/an)', miqdorda esa 'so many/much/few/little' ishlating." },
    exercises: [
      { uz: "Bu qoida shunchalik oddiyki, uni oson eslab qolish mumkin.", answers: ["This rule is so simple that you can remember it easily.", "The rule is so simple that it is easy to remember.", "This rule is so clear that it is easy to remember."], hint: "so simple/clear that..." },
      { uz: "Bu shunchalik foydali maslahat ediki, men uni yozib oldim.", answers: ["It was such useful advice that I wrote it down.", "That was such helpful advice that I noted it down."], hint: "such useful/helpful advice that..." },
      { uz: "U (o'g'il bola) shunchalik ehtiyotkorlik bilan tekshirdiki, birorta ham xato qolmadi.", answers: ["He checked it so carefully that no mistakes were left.", "He checked the work so carefully that not a single mistake remained."], hint: "so carefully that..." },
      { uz: "Bugun shunchalik ko'p vazifa borki, hammasini bir kunda tugatib bo'lmaydi.", answers: ["There are so many tasks today that we can't finish them all in one day.", "I have so many tasks today that I can't finish them all today."], hint: "so many tasks that..." },
      { uz: "Bu shunchalik yaxshi imkoniyat ediki, uni rad etib bo'lmasdi.", answers: ["It was such a good opportunity that it couldn't be refused.", "That was such a great opportunity that I couldn't turn it down."], hint: "such a good/great opportunity that..." }
    ]
  },
  {
    id: "b1-too-and-enough-adjectives-adverbs-nouns", level: "B1", title: "Too & Enough with Adjectives, Adverbs & Nouns: Excess vs Sufficiency", uz: "Too va Enough: Ortiqchalik hamda Yetarlilikni sifat, ravish va otlar bilan ifodalash",
    situation: "Siz biror narsaning me'yordan ortiqchaligini yoki aksincha, yetarli ekanini aniq aytyapsiz: «Bu matn hozir juda murakkab (keragidan ortiq). Menda bu vazifani bajarish uchun yetarli vaqt va yetarli misol bor.»",
    rule: "B1 bosqichida 'too' me'yordan ortiq (ko'pincha muammo yoki salbiy natija keltiradigan) darajani, 'enough' esa yetarli miqdor yoki darajani bildiradi. So'z tartibi qat'iy: 1) TOO + Sifat / Ravish (+ for + shaxs + to + V1) — 'too difficult', 'too fast', 'too tired to continue'. 2) Sifat / Ravish + ENOUGH ('enough' sifat/ravishdan KEYIN keladi!) — 'clear enough', 'early enough', 'strong enough to lift'. 3) ENOUGH + Ot ('enough' otdan OLDIN keladi!) — 'enough time', 'enough examples', 'enough practice'.",
    formula: "1) Too + Sifat/Ravish (+ to + V1)  ||  2) Sifat/Ravish + enough (+ to + V1)  ||  3) Enough + Ot (+ to + V1)",
    compare: "O'zbek tilida «juda tez» va «yetarlicha tez» kabi birikmalarda so'z o'zgarmasdan qo'shimcha yoki so'z bilan farqlanadi. Ingliz tilida esa 'enough' ning o'rni o'zgaradi: sifat/ravishdan KEYIN ('fast enough'), otdan esa OLDIN ('enough speed') qo'yiladi; 'too' esa har doim sifat/ravishdan OLDIN keladi ('too fast'), 'very' dan farqli o'laroq ko'pincha me'yordan ortiq/muammoli darajani bildiradi.",
    exceptions: [
      { word: "'ENOUGH' ni sifat/ravishdan KEYIN, otdan esa OLDIN qo'ying!", sound: "The explanation is clear enough. ('enough clear' XATO).  |  I have enough notes. ('notes enough' XATO).", note: "Tartibni aralashtirmang: adj/adv + enough, lekin enough + noun." },
      { word: "'TOO' va 'VERY' ma'nosini farqlang!", sound: "She speaks very fast. (Tez gapiradi — neytral/ijobiy).  |  She speaks too fast for me to follow. (Haddan tashqari tez — tushunishga to'sqinlik qilyapti).", note: "'Too' me'yordan oshganini, 'very' esa kuchli darajani bildiradi." },
      { word: "Inkor shaklda 'NOT ... ENOUGH' («yetarli emas») keng qo'llanadi!", sound: "I didn't have enough time to finish. / This rule isn't simple enough yet.", note: "'Not enough + noun' yoki 'not + adj/adv + enough' shakli juda tabiiy." },
      { word: "'TOO MUCH / TOO MANY' bilan 'TOO' qoidasini adashtirmang!", sound: "I made too many mistakes tonight. (Sanaladigan).  |  There is too much noise here. (Sanalmaydigan).", note: "'Too + adj/adv' bilan 'too much/many + noun' alohida qoliplar." }
    ],
    examples: [
      { en: "This grammar rule is too difficult to memorize without practice.", uz: "Bu grammatika qoidasi mashqsiz yodlash uchun haddan tashqari murakkab." },
      { en: "You explained the concept clearly enough for everyone to understand.", uz: "Siz tushunchani hamma tushuna oladigan darajada aniq tushuntirdingiz." },
      { en: "I don't have enough time to review all five units tonight.", uz: "Menda bugun kechqurun barcha beshta unitni takrorlash uchun yetarli vaqt yo'q." },
      { en: "He arrived early enough to prepare his notes calmly.", uz: "U qaydlarini xotirjam tayyorlash uchun yetarlicha erta keldi." },
      { en: "The shift was too long, so I went straight to sleep.", uz: "Smena haddan tashqari uzun bo'ldi, shuning uchun to'g'ri uxlashga yotdim." },
      { en: "Do you have enough examples to test this rule?", uz: "Ushbu qoidani tekshirish uchun yetarli misollaringiz bormi?" },
      { en: "She isn't practicing enough to reach her target score quickly.", uz: "U maqsadli baliga tez erishish uchun yetarlicha mashq qilmayapti." }
    ],
    mistake: { wrong: "This rule isn't enough clear. / I have time enough to finish. / It is very late to start (ortiqcha kech ma'nosida 'too late' mos). / She works enough hard.", right: "This rule isn't clear enough. / I have enough time to finish. / It is too late to start. / She works hard enough.", note: "Sifat/ravishdan keyin 'enough' ('clear enough, hard enough'), otdan oldin 'enough' ('enough time'), ortiqchalikda esa 'too' ishlating." },
    exercises: [
      { uz: "Bugun bu bo'limni boshlash uchun juda kech.", answers: ["It is too late to start this section today.", "It's too late to begin this unit today."], hint: "too late to start/begin..." },
      { uz: "Menda barcha misollarni yozish uchun yetarli vaqt bor.", answers: ["I have enough time to write all the examples.", "I've got enough time to write down all the examples."], hint: "enough time to write..." },
      { uz: "Bu tushuntirish hali yetarlicha aniq emas.", answers: ["This explanation isn't clear enough yet.", "The explanation is not clear enough yet."], hint: "isn't / is not clear enough yet" },
      { uz: "U (o'g'il bola) bu vazifani mustaqil bajarishga yetarlicha tayyor.", answers: ["He is prepared enough to do this task independently.", "He is ready enough to complete this task on his own."], hint: "prepared/ready enough to..." },
      { uz: "Siz yetarlicha ko'p xatolarni tahlil qildingiz.", answers: ["You have analyzed enough mistakes.", "You've reviewed enough mistakes."], hint: "enough mistakes" }
    ]
  },
  {
    id: "b1-comparative-and-superlative-structures", level: "B1", title: "Comparative & Superlative Structures: Degrees, As...As & Intensifiers", uz: "Qiyosiy va Orttirma darajalar: Taqqoslash, As...As hamda Farqni kuchaytiruvchi so'zlar (much, far, a bit)",
    situation: "Siz ikki narsa yoki usulni taqqoslayapsiz, eng yuqori natijani aytyapsiz yoki farq qanchalik katta/kichikligini aniq ko'rsatyapsiz: «Xatolarni tahlil qilish shunchaki yodlashdan ancha samaraliroq. Bu usul avvalgidek murakkab emas. Bu yilgi natija eng yaxshisi bo'ldi.»",
    rule: "B1 bosqichida taqqoslash qoidalari qisqa va uzun sifatlarga qarab farqlanadi: 1) QIYOSIY DARAJA (comparative): qisqa sifatlarga '-er' qo'shiladi ('faster, easier, harder'), uzun sifatlarga (odatda 2+ bo'g'inli, '-ly' bilan tugaydigan ravishlar ham) 'more ... than' qo'llanadi ('more effective than', 'more carefully than'); ko'pincha 'than' («...ga qaraganda») keladi. 2) ORTTIRMA DARAJA (superlative): 'the + sifat-est' ('the fastest, the easiest') yoki 'the most + uzun sifat' ('the most practical') ishlatiladi. 3) TENG / TENG EMAS DARAJA: '(not) as + sifat/ravish + as' ('as clear as', 'not as difficult as'). 4) FARQNI KUCHAYTIRUVCHILAR: qiyosiy daraja oldida 'much / far / a lot' («ancha/juda») yoki 'a bit / slightly' («biroz») qo'llanadi ('much better', 'a bit later').",
    formula: "Qiyosiy: sifat-er / more + sifat + than  ||  Orttirma: the + sifat-est / the most + sifat  ||  As...As: as + sifat/ravish + as  ||  Kuchaytiruv: much / far / a bit + qiyosiy shakl",
    compare: "O'zbek tilida qiyosiy daraja ko'pincha «...roq» qo'shimchasi yoki «...ga qaraganda ko'proq/kamroq» iborasi bilan, orttirma daraja esa «eng ...» so'zi bilan ifodalanadi. Ingliz tilida esa sifatning uzunligi va imlo qoidalari ('easy -> easier -> the easiest', 'good -> better -> the best', 'bad -> worse -> the worst') hamda 'than / as' bog'lovchilari muhim rol o'ynaydi.",
    exceptions: [
      { word: "Noto'g'ri (irregular) sifat va ravishlarning shakllarini yod oling!", sound: "good -> better -> the best  |  bad -> worse -> the worst  |  far -> farther/further -> the farthest/furthest.", note: "'Gooder' yoki 'more better' QAT'IYAN XATO!" },
      { word: "Bir vaqtning o'zida '-ER' va 'MORE' (yoki '-EST' va 'MOST') qo'ymang!", sound: "She is smarter than him. ('more smarter' XATO).  |  It is the easiest way. ('the most easiest' XATO).", note: "Faqat bitta usulni tanlang: yo qo'shimcha (-er/-est), yo 'more/most'." },
      { word: "'AS ... AS' o'rtasida QIYOSIY SHAKL ('-er' yoki 'more') ishlatilmaydi!", sound: "This task is as easy as the first one. ('as easier as' XATO).", note: "'As ... as' orasiga sifat yoki ravishning asl shakli qo'yiladi." },
      { word: "Qiyosiy darajada 'VERY' emas, 'MUCH / FAR / A LOT / A BIT' ishlating!", sound: "This method is much more efficient. ('very more efficient' XATO).", note: "'Very' oddiy sifat/ravish oldida keladi ('very efficient')." }
    ],
    examples: [
      { en: "Analyzing your mistakes is much more effective than just rereading notes.", uz: "Xatolaringizni tahlil qilish shunchaki qaydlarni qayta o'qishdan ancha samaraliroq." },
      { en: "This is the most practical grammar unit in the whole section.", uz: "Bu butun bo'limdagi eng amaliy grammatika unitidir." },
      { en: "Today's exercise wasn't as difficult as yesterday's test.", uz: "Bugungi mashq kechagi testchalik qiyin bo'lmadi." },
      { en: "He finished the task a bit earlier than we expected.", uz: "U vazifani biz kutgandan biroz ertaroq tugatdi." },
      { en: "She speaks English much more fluently than she did last year.", uz: "U o'tgan yilgiga qaraganda ingliz tilida ancha ravonroq gapiradi." },
      { en: "That was the worst mistake I made during the week.", uz: "Bu hafta davomida qilgan eng yomon xatom shu edi." },
      { en: "My new workflow is far faster than my old one.", uz: "Yangi ish jarayonim avvalgisidan ancha tezroq." }
    ],
    mistake: { wrong: "This rule is more easier than that one. / She is the most smartest student. / He is not as taller as his brother. / Today is very colder than yesterday.", right: "This rule is easier than that one. / She is the smartest student. / He is not as tall as his brother. / Today is much colder than yesterday.", note: "'More easier' va 'most smartest' qo'llamang; 'as...as' orasiga asl sifat ('tall') qo'ying; qiyosiy oldida 'much' ishlating." },
    exercises: [
      { uz: "Bu usul avvalgisidan ancha samaraliroq.", answers: ["This method is much more effective than the previous one.", "This way is far more effective than the earlier one.", "This method is a lot more effective than the previous one."], hint: "much / far / a lot + more effective than..." },
      { uz: "Bu eng muhim qoidalardan biri.", answers: ["This is one of the most important rules.", "That is one of the most important rules."], hint: "one of the most important rules" },
      { uz: "Bugungi mashq kechagidek qiyin emas.", answers: ["Today's exercise isn't as difficult as yesterday's.", "Today's exercise is not as hard as yesterday's exercise."], hint: "isn't / is not as difficult/hard as..." },
      { uz: "U (o'g'il bola) kechagiga qaraganda biroz kechroq keldi.", answers: ["He arrived a bit later than yesterday.", "He came a little later than he did yesterday."], hint: "arrived/came a bit/little later than..." },
      { uz: "Bu mening eng yaxshi natijam edi.", answers: ["That was my best result.", "This was my best score.", "That was my best outcome."], hint: "my best result/score/outcome" }
    ]
  },
  {
    id: "b1-prepositions-time-place-movement", level: "B1", title: "Prepositions of Time, Place & Movement: At, On, In, To, Into, Onto, Through & Across", uz: "Vaqt, O'rin va Harakat predloglari: At, On, In hamda To, Into, Onto, Through, Across",
    situation: "Siz aniq vaqt, joy yoki bir nuqtadan ikkinchi nuqtaga harakatni aniq aytyapsiz: «Men mashg'ulotni soat 9 da boshlayman. Dars dushanba kuni ertalab bo'ladi. Men xonaga kirib, stol ustiga daftar qo'ydim va ko'chaning narigi tomoniga o'tdim.»",
    rule: "B1 bosqichida predloglar vaqt, joy va harakat yo'nalishini aniq ko'rsatadi: 1) VAQT: 'at' aniq soat/payt ('at 8 a.m., at midnight, at night'); 'on' aniq kun va sana ('on Monday, on December 1st, on Friday morning'); 'in' uzunroq davr — oy, yil, fasl, asr ('in December, in 2026, in winter') va 'in the morning/afternoon/evening'. 2) O'RIN: 'at' aniq nuqta/joy ('at the desk, at the station, at home'); 'in' yopiq joy yoki hudud ichi ('in the room, in Fergana, in the bag'); 'on' yuza ustida ('on the table, on the wall, on the screen'). 3) HARAKAT: 'to' yo'nalish/manzil ('go to work/home' — 'home' oldida 'to' tushadi); 'into' ichkariga kirish ('walk into the room'); 'onto' yuza ustiga chiqish ('put the book onto the table'); 'through' biror narsaning ichidan/orasidan o'tish ('walk through the park / tunnel'); 'across' bir tomondan ikkinchi tomonga kesib o'tish ('walk across the street / bridge').",
    formula: "Vaqt: at (soat/night) / on (kun/sana) / in (oy/yil/fasl/morning)  ||  O'rin: at (nuqta) / in (ichida) / on (ustida)  ||  Harakat: to / into / onto / through / across",
    compare: "O'zbek tilida vaqt, o'rin va harakat ko'pincha kelishik qo'shimchalari (-da, -ga, -dan, -ni) yoki ko'makchilar (ichida, ustida, orqali, bo'ylab) bilan ifodalanadi. Ingliz tilida esa holat ('in/on/at') va harakat ('into/onto/through/across/to') predloglari farqlanadi; masalan, 'in the room' (ichida turish) bilan 'into the room' (ichkariga kirish) ikki xil vaziyatni bildiradi.",
    exceptions: [
      { word: "'IN THE MORNING / AFTERNOON / EVENING', lekin 'AT NIGHT' va 'ON + KUN + MORNING/EVENING'!", sound: "in the evening  |  at night  |  on Monday evening.", note: "Kun nomi qo'shilsa 'in' emas, 'on' ishlating ('on Sunday morning')." },
      { word: "'GO HOME / COME HOME / GET HOME' oldida 'TO' qo'ymang!", sound: "I went home after the shift. ('went to home' XATO).", note: "Lekin 'go to school / go to work / go to bed' da 'to' ishlatiladi." },
      { word: "'IN' (turgan joy) bilan 'INTO' (kirish harakati) ni adashtirmang!", sound: "She is in the room. (Xonada).  |  She walked into the room. (Xonaga kirdi).", note: "Harakat yo'nalishida 'into' ('in + to') eng aniq." },
      { word: "'THROUGH' (ichidan/orasidan) va 'ACROSS' (ko'ndalang/bir tomondan ikkinchisiga) farqini saqlang!", sound: "We walked through the forest and across the bridge.", note: "'Through' ichki makon/muhitni, 'across' esa yuza/yo'l/maydon bo'ylab o'tishni bildiradi." }
    ],
    examples: [
      { en: "I usually start my study session at 9 a.m. on weekdays.", uz: "Men odatda ish kunlari soat 9 da o'qish mashg'ulotini boshlayman." },
      { en: "We finished the project in November and planned the next steps for December.", uz: "Biz loyihani noyabrda tugatdik va keyingi bosqichlarni dekabrga rejalashtirdik." },
      { en: "He opened the door and walked quietly into the study room.", uz: "U eshikni ochib, o'quv xonasiga sekin kirib bordi." },
      { en: "Please put your notebook onto the desk before we begin.", uz: "Boshlashimizdan oldin daftaringizni stol ustiga qo'ying." },
      { en: "They walked through the quiet park in the late afternoon.", uz: "Ular tushdan keyin kech paytda tinch bog' ichidan yurib o'tishdi." },
      { en: "Be careful when you walk across the main road.", uz: "Asosiy yo'ldan kesib o'tayotganda ehtiyot bo'ling." },
      { en: "The key is on the table, and the charger is in my bag.", uz: "Kalit stol ustida, zaryadlovchi esa sumkamning ichida." }
    ],
    mistake: { wrong: "I will meet you in Monday at 5 p.m. / He went to home late. / She is walking into the room (allaqachon ichida bo'lsa 'in' mos). / We walked across the tunnel.", right: "I will meet you on Monday at 5 p.m. / He went home late. / She is in the room. / We walked through the tunnel.", note: "Kun oldida 'on', soat oldida 'at', 'home' oldida 'to' siz, ichki o'tishda esa 'through' ishlating." },
    exercises: [
      { uz: "Biz darsni juma kuni soat uchda boshlaymiz.", answers: ["We start the lesson on Friday at three o'clock.", "We begin the class on Friday at 3 p.m."], hint: "on Friday at three / 3 p.m." },
      { uz: "U (o'g'il bola) xonaga kirdi va kitobni stol ustiga qo'ydi.", answers: ["He walked into the room and put the book onto the table.", "He went into the room and placed the book on the table."], hint: "into the room ... onto/on the table" },
      { uz: "Biz bog' ichidan o'tib, ko'chaning narigi tomoniga o'tdik.", answers: ["We walked through the park and crossed the street.", "We went through the park and walked across the street."], hint: "through the park ... across the street" },
      { uz: "Men kechqurun uyga soat o'nda qaytdim.", answers: ["I returned home at ten in the evening.", "I came home at 10 p.m."], hint: "returned/came home at ten / 10 p.m." },
      { uz: "U (qiz bola) 2026-yilning dekabr oyida yangi reja boshladi.", answers: ["She started a new plan in December 2026.", "She began a new plan in December, 2026."], hint: "in December 2026" }
    ]
  },
  {
    id: "b1-prepositions-with-adjectives-and-verbs", level: "B1", title: "Prepositions with Adjectives & Verbs: Fixed Collocations (interested in, good at, depend on, wait for, listen to)", uz: "Sifat va Fe'llar bilan keladigan Predloglar: Barqaror birikmalar (interested in, good at, depend on, wait for, listen to)",
    situation: "Siz biror narsaga qiziqishingizni, nimada kuchli ekaningizni yoki biror shaxs/hodisaga tayanyotganingizni aniq aytyapsiz: «Men grammatika qoidalarini tahlil qilishga qiziqaman. U ingliz tilida yozishda juda kuchli. Natija bizning muntazam mashq qilishimizga bog'liq.»",
    rule: "B1 bosqichida ko'plab sifat va fe'llar o'zidan keyin QAT'IY BELGILANGAN PREDLOG (preposition) talab qiladi; agar predlogdan keyin fe'l kelsa, u '-ing' (gerund) shaklida yoziladi ('interested in learning', 'good at explaining'). Asosiy birikmalar: 1) SIFAT + PREDLOG: 'interested in' («...ga qiziqqan»), 'good at / bad at' («...da kuchli/kuchsiz»), 'afraid of' («...dan qo'rqadigan»), 'different from' («...dan farqli»), 'tired of' («...dan charchagan/bezor»), 'responsible for' («...uchun mas'ul»). 2) FE'L + PREDLOG: 'depend on' («...ga bog'liq bo'lmoq»), 'wait for' («...ni kutmoq»), 'listen to' («...ni tinglamoq»), 'look for' («...ni qidirmoq»), 'think about / of' («...haqida o'ylamoq»), 'apologize for' («...uchun kechirim so'ramoq»).",
    formula: "Sifat + Predlog + Ot / V-ing  ||  Fe'l + Predlog + Ot / V-ing",
    compare: "O'zbek tilida «nimaga qiziqish» (-ga), «nimani kutish» (-ni), «nimani tinglash» (-ni) va «nimadan qo'rqish» (-dan) kabi ma'nolar kelishik qo'shimchalari orqali ifodalanadi. Ingliz tilida esa har bir sifat yoki fe'lning o'ziga xos predlogi bor ('interested in', 'good at', 'wait for', 'listen to', 'depend on') va uni so'zma-so'z tarjima qilmasdan bir butun birikma sifatida o'rganish kerak.",
    exceptions: [
      { word: "'GOOD AT' va 'INTERESTED IN' predloglarini adashtirmang!", sound: "She is good at writing. ('good in writing' XATO).  |  He is interested in web design. ('interested on/at' XATO).", note: "Ko'nikma/qobiliyatda 'at', qiziqishda esa 'in' qo'llanadi." },
      { word: "'DEPEND ON' da 'OF' emas, 'ON' ishlating!", sound: "Progress depends on daily practice. ('depends of' QAT'IYAN XATO).", note: "'Rely on' ham 'on' bilan keladi." },
      { word: "'WAIT FOR', 'LISTEN TO' va 'LOOK FOR' fe'llarida predlogni tushirib qoldirmang!", sound: "I am waiting for your reply. ('waiting your reply' XATO).  |  Listen to the audio carefully. ('Listen the audio' XATO).", note: "Bu fe'llar obyekt oldida o'z predlogini saqlaydi." },
      { word: "Predlogdan keyin fe'l kelsa, '-ING' shaklini ('-ing') qo'ying ('to + V1' emas)!", sound: "Thank you for helping me. ('for help' emas, 'for helping').", note: "'To' predlog sifatida kelgan holatlardan tashqari, predlog ortidan gerund (-ing) keladi." }
    ],
    examples: [
      { en: "I am really interested in building clean and practical study tools.", uz: "Men sodda va amaliy o'quv vositalarini yaratishga chin dildan qiziqaman." },
      { en: "He is very good at spotting small grammar mistakes.", uz: "U kichik grammatik xatolarni payqashda juda kuchli." },
      { en: "Our final result depends on how consistently we practice.", uz: "Yakuniy natijamiz qanchalik muntazam mashq qilishimizga bog'liq." },
      { en: "I'm waiting for the new exercise file to load.", uz: "Yangi mashq fayli yuklanishini kutyapman." },
      { en: "Listen to the pronunciation carefully before repeating the phrase.", uz: "Iborani takrorlashdan oldin talaffuzni diqqat bilan tinglang." },
      { en: "She isn't afraid of making mistakes when speaking English.", uz: "U ingliz tilida gapirganda xato qilishdan qo'rqmaydi." },
      { en: "They apologized for being late to the study session.", uz: "Ular o'quv mashg'ulotiga kechikkanliklari uchun uzr so'rashdi." }
    ],
    mistake: { wrong: "She is good in English. / I am interested on history. / It depends of the weather. / Please listen me carefully. / I'm waiting your message.", right: "She is good at English. / I am interested in history. / It depends on the weather. / Please listen to me carefully. / I'm waiting for your message.", note: "To'g'ri predlog birikmalarini saqlang: good at, interested in, depend on, listen to, wait for." },
    exercises: [
      { uz: "Men yangi grammatika qoidalarini o'rganishga juda qiziqaman.", answers: ["I am very interested in learning new grammar rules.", "I'm really interested in learning new grammar rules."], hint: "interested in learning..." },
      { uz: "U (qiz bola) murakkab mavzularni tushuntirishda juda kuchli.", answers: ["She is very good at explaining complex topics.", "She is really good at explaining difficult topics."], hint: "good at explaining..." },
      { uz: "Muvaffaqiyat har kunlik takrorlashga bog'liq.", answers: ["Success depends on daily review.", "Success depends on practicing every day."], hint: "depends on..." },
      { uz: "Men sizning javobingizni kutyapman.", answers: ["I am waiting for your reply.", "I'm waiting for your answer."], hint: "waiting for your reply/answer" },
      { uz: "Iltimos, audio yozuvni diqqat bilan tinglang.", answers: ["Please listen to the audio recording carefully.", "Please listen carefully to the audio."], hint: "listen to the audio..." }
    ]
  },
  {
    id: "b1-phrasal-verbs-everyday-contexts", level: "B1", title: "Phrasal Verbs in Everyday Contexts: Separable, Inseparable & High-Frequency Verbs", uz: "Kundalik nutqdagi Frazali fe'llar (Phrasal Verbs): Ajraladigan, ajralmaydigan va eng ko'p ishlatiladigan fe'llar",
    situation: "Siz kundalik hayot, o'qish va ish jarayonida ko'p uchraydigan harakatlarni tabiiy inglizcha birikmalar bilan aytyapsiz: «Men yangi so'zlarning ma'nosini lug'atdan tekshirib ko'raman. Biz muammoni hal qilish yo'lini topdik. Iltimos, ovozni biroz balandroq qiling yoki dasturni yoqing.»",
    rule: "B1 bosqichida phrasal verb — asosiy fe'lga qo'shimcha ravish yoki predlog ('up, down, out, off, on, in, away, after') qo'shilishi orqali yangi yoki aniqroq ma'no beradigan barqaror birikmadir. Muhim jihat: 1) AJRALADIGAN (separable) frazali fe'llarda ('turn on/off, write down, look up, pick up, give up') obyekt ot bo'lsa o'rtada ham ('turn the light off'), oxirida ham ('turn off the light') kelishi mumkin; lekin obyekt OLMOSH ('it, them, me, us') bo'lsa, faqat O'RTADA turadi ('turn it off', 'write them down'). 2) AJRALMAYDIGAN (inseparable) frazali fe'llarda ('look for, look after, run out of, get on with') esa obyekt har doim fe'l + qo'shimchadan KEYIN keladi ('look for the file', 'look after your health').",
    formula: "Ajraladigan: Fe'l + Ot + Zarracha (yoki Fe'l + Zarracha + Ot), lekin Fe'l + OLMOSH (it/them) + Zarracha  ||  Ajralmaydigan: Fe'l + Zarracha + Ot/Olmosh",
    compare: "O'zbek tilida ko'p ma'nolar alohida fe'l yoki qo'shma fe'l bilan («tekshirib ko'rmoq», «tashlab qo'ymoq», «g'amxo'rlik qilmoq») aytiladi. Ingliz tilida esa kichik bir qo'shimcha ('up, off, out, after') fe'l ma'nosini o'zgartiradi ('look' = qaramoq, 'look up' = ma'lumot qidirib topmoq, 'look after' = g'amxo'rlik qilmoq) va olmoshning o'rni ('turn it on') qat'iy tartibga bo'ysunadi.",
    exceptions: [
      { word: "Obyekt OLMOSH ('it, them') bo'lsa, ajraladigan frazali fe'lda uni HECH QACHON oxirga qo'ymang!", sound: "Write it down. ('Write down it' QAT'IYAN XATO).  |  Turn it off. ('Turn off it' XATO).", note: "Olmosh har doim fe'l va qo'shimcha orasida turadi." },
      { word: "'LOOK UP' (lug'at/manbadan topmoq) va 'LOOK FOR' (qidirmoq) ni farqlang!", sound: "I looked up the word in my dictionary.  |  I am looking for my lost notebook.", note: "'Look up' ko'pincha so'z, raqam yoki ma'lumot topishda ishlatiladi." },
      { word: "Ajralmaydigan fe'llarda ('look after, run out of') zarracha va obyekt orasiga so'z kiritmang!", sound: "She looks after her younger relatives. ('looks her younger relatives after' XATO).", note: "Uch qismli 'run out of' («tugab qolmoq») ham ajralmaydigan tartibda keladi." },
      { word: "Bir xil phrasal verb turli kontekstda bir nechta ma'no berishi mumkin!", sound: "Give up (taslim bo'lmoq / odatni tashlamoq).  |  Pick up (ko'tarib olmoq / olib ketmoq / tez o'rganmoq).", note: "Gapning umumiy ma'nosi qaysi ma'no qo'llanayotganini aniqlaydi." }
    ],
    examples: [
      { en: "I always write new collocations down in my notebook.", uz: "Men har doim yangi birikmalarni daftarimga yozib qo'yaman." },
      { en: "If you don't know a word, look it up carefully.", uz: "Agar so'zni bilmasangiz, uni diqqat bilan tekshirib (qidirib) toping." },
      { en: "Don't give up when a grammar rule feels difficult at first.", uz: "Grammatika qoidasi avvaliga qiyin tuyulganda taslim bo'lmang." },
      { en: "We ran out of time before finishing the last exercise.", uz: "Oxirgi mashqni tugatishdan oldin vaqtimiz tugab qoldi." },
      { en: "Please turn the sound off before the recording starts.", uz: "Yozuv boshlanishidan oldin ovozni o'chirib qo'ying." },
      { en: "She looks after her family members whenever they need help.", uz: "U oila a'zolariga yordam kerak bo'lganda g'amxo'rlik qiladi." },
      { en: "They figured out how to solve the problem quickly.", uz: "Ular muammoni qanday hal qilishni tezda aniqlashdi (topishdi)." }
    ],
    mistake: { wrong: "I wrote down it in my notebook. / Please turn off it. / She looks her little brother after. / We run out time yesterday.", right: "I wrote it down in my notebook. / Please turn it off. / She looks after her little brother. / We ran out of time yesterday.", note: "'It/them' olmoshini o'rtaga qo'ying ('wrote it down, turn it off'), 'look after' ni ajratmang, 'run out of' predlogini tushirib qoldirmang." },
    exercises: [
      { uz: "Yangi so'zni yozib qo'ying (uni — 'it' — o'rtaga qo'ying).", answers: ["Write it down.", "Write it down in your notebook."], hint: "Write it down..." },
      { uz: "Bizda vaqt tugab qoldi.", answers: ["We ran out of time.", "We have run out of time."], hint: "ran / have run out of time" },
      { uz: "Qiyin mavzu oldida taslim bo'lmang.", answers: ["Don't give up on a difficult topic.", "Don't give up when a topic is difficult.", "Do not give up."], hint: "Don't give up..." },
      { uz: "U (qiz bola) ukasiga g'amxo'rlik qiladi.", answers: ["She looks after her younger brother.", "She looks after her little brother."], hint: "looks after her ... brother" },
      { uz: "Ular yechimni topishdi.", answers: ["They figured out the solution.", "They worked out the answer.", "They figured the solution out."], hint: "figured out / worked out..." }
    ]
  },
  {
    id: "b1-block-4-review-mixed-practice", level: "B1", title: "Block 4 Review & Mixed Practice: Verb Patterns, Quantifiers, Adjectives/Adverbs & Prepositions", uz: "4-Blok Takrorlash va Aralash mashqlar: Fe'l qoliplari, Miqdor, Sifat/Ravish va Predloglarni mustahkamlash",
    situation: "Siz 4-blokdagi barcha mavzularni (fe'l qoliplari, miqdor bildiruvchilar, -ed/-ing sifatlar, ravishlar, so/such, too/enough, qiyosiy/orttirma darajalar, vaqt/joy/harakat predloglari, sifat/fe'l predloglari va frazali fe'llar) bitta amaliy tizimda sinovdan o'tkazyapsiz: «Men bugun kechqurun bir nechta qoidani takrorladim, chunki tushuntirish shunchalik aniq ediki, yangi so'zlarni yozib qo'yish va ulardan to'g'ri foydalanish osonlashdi.»",
    rule: "4-blok mavzularida muvaffaqiyat har bir so'zning GRAMMATIK KONTEKSTI va SO'Z TARTIBINI tekshirishga bog'liq: 1) Fe'l qoliplari va frazali fe'llarda ma'no va olmosh o'rnini tekshiring ('forget to do' vs 'forget doing', 'write it down' vs 'look after'). 2) Miqdor so'zlarida otning sanaladigan/sanalmaydiganligini ('many/a few' vs 'much/a little') va ijobiy/salbiy ohangni ('a few/a little' vs 'few/little') ajrating. 3) Sifat va ravishlarda his-tuyg'u ('-ed') bilan sabab ('-ing') ni, ravish o'rnini, 'so + adj/adv' bilan 'such + (a/an) + adj + noun' ni, 'adj/adv + enough' bilan 'enough + noun' ni hamda qiyosiy/orttirma shakllarni ('much more ... than', 'the most ...', 'as ... as') to'g'ri qo'llang. 4) Predloglarda vaqt/joy/harakat ('at/on/in', 'into/onto/through/across') va barqaror birikmalarni ('good at', 'interested in', 'depend on', 'listen to', 'wait for') adashtirmang.",
    formula: "1) V-ing / to+V1 & Phrasal (it o'rtada)  ||  2) Countable (many/a few) vs Uncountable (much/a little)  ||  3) -ed/-ing, so/such, too/enough, -er/more  ||  4) at/on/in, into/through, good at / depend on",
    compare: "O'zbek tilida gap bo'laklari va qo'shimchalar ko'pincha bitta umumiy mantiqqa bo'ysunsa, ingliz tilida har bir guruhning ('quantifiers', 'adjectives/adverbs', 'prepositions', 'phrasal verbs') o'ziga xos qat'iy joylashuv va moslashuv qoidasi bor. Ularni birgalikda mashq qilish yozuv va nutqda avtomatik to'g'ri tanlov qilishga yordam beradi.",
    exceptions: [
      { word: "Aralash mashqlarda bir nechta qoidani bir gap ichida tekshiring!", sound: "She is good at explaining rules so clearly that everyone understands.", note: "'Good at + V-ing' hamda 'so + adverb + that' bitta gapda birga kelgan." },
      { word: "Olmoshli frazali fe'l va predlogli fe'l tartibini farqlang!", sound: "Look it up in the dictionary, then listen to the example carefully.", note: "'Look it up' ajraladi, 'listen to' esa predlogini saqlaydi." },
      { word: "Sanalmaydigan otlar bilan 'MUCH / A LITTLE / SUCH + OT' qoidasini saqlang!", sound: "We didn't have much time, but we got such useful advice.", note: "'Advice' va 'time' sanalmaydi." },
      { word: "Taqqoslashda 'MUCH MORE ... THAN' va 'ENOUGH' tartibini tekshiring!", sound: "This method is much more practical and clear enough for self-study.", note: "'Much more practical' va 'clear enough' qoidalari bir xil aniqlikda saqlangan." }
    ],
    examples: [
      { en: "Don't forget to write new words down so that you can review them on Friday.", uz: "Juma kuni takrorlay olishingiz uchun yangi so'zlarni yozib qo'yishni unutmang." },
      { en: "I have a few questions about the rule, because the explanation wasn't clear enough.", uz: "Qoida bo'yicha menda bir nechta savol bor, chunki tushuntirish yetarlicha aniq bo'lmadi." },
      { en: "She is very good at solving problems quickly and calmly.", uz: "U muammolarni tez va xotirjam hal qilishda juda kuchli." },
      { en: "We walked through the park at 8 a.m. and arrived much earlier than expected.", uz: "Biz soat 8 da bog' ichidan o'tib, kutilganidan ancha ertaroq yetib keldik." },
      { en: "It was such a tiring shift that I went straight home and fell asleep.", uz: "Bu shunchalik holdan toyg'izadigan smena ediki, to'g'ri uyga borib uxlab qoldim." },
      { en: "Success depends on how much consistent practice you do every day.", uz: "Muvaffaqiyat har kuni qanchalik ko'p muntazam mashq qilishingizga bog'liq." },
      { en: "He stopped checking his phone and started listening to the lesson carefully.", uz: "U telefonini tekshirishni to'xtatdi va darsni diqqat bilan tinglay boshladi." }
    ],
    mistake: { wrong: "She is good in writing, so she writes down it and doesn't have many time. / It was so good tip that I didn't forget locking the door (vazifa ma'nosida). / We walked across the forest in Monday at 5 p.m.", right: "She is good at writing, so she writes it down and doesn't have much time. / It was such a good tip that I didn't forget to lock the door. / We walked through the forest on Monday at 5 p.m.", note: "Har bir bo'lakni alohida tekshiring: 'good at', 'writes it down', 'much time', 'such a good tip', 'forget to lock', 'through the forest on Monday at 5 p.m.'." },
    exercises: [
      { uz: "Yangi so'zni yozib qo'yishni unutmang, chunki bizga uning aniq ma'nosi kerak.", answers: ["Don't forget to write the new word down, because we need its exact meaning.", "Do not forget to write it down, because we need its exact meaning."], hint: "forget to write ... down, because..." },
      { uz: "U (qiz bola) darslarni tushuntirishda juda kuchli va dushanba kuni soat o'nda boshlaydi.", answers: ["She is very good at explaining lessons and starts on Monday at ten.", "She is really good at explaining lessons and begins on Monday at 10 a.m."], hint: "good at explaining ... on Monday at ten / 10 a.m." },
      { uz: "Menda bugun ko'p vaqt yo'q, lekin sizga bir nechta foydali maslahat bera olaman.", answers: ["I don't have much time today, but I can give you a few useful tips.", "I haven't got much time today, but I can give you a few helpful suggestions."], hint: "don't have much time ... a few useful tips" },
      { uz: "Bu mashq shunchalik qiziqarli ediki, men uni bir soat ichida tugatdim.", answers: ["This exercise was so interesting that I finished it within an hour.", "That exercise was so interesting that I finished it in an hour."], hint: "so interesting that..." },
      { uz: "Bu usul avvalgisidan ancha samaraliroq va bugun kechqurun boshlash uchun yetarlicha sodda.", answers: ["This method is much more effective than the previous one and simple enough to start tonight.", "This way is far more effective than the old one and easy enough to start this evening."], hint: "much more effective than ... simple/easy enough to start..." }
    ]
  },
  /* ===================== B1 ===================== */

  /* ===================== B2 ===================== */
  stub("B2", "third-conditional", "Third Conditional", "Shart gaplar (3-tur)"),
];
