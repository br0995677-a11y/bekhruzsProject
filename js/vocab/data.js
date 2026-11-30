/*----------------navbar-start---------------*/
const SITE_DATA = {

};

/*--------------------navbar-end---------------------*/
/*--------------------section-1-start----------------------*/
const vocabularyData = [
  {
    id: "a1-family",
    level: "A1",
    icon: "👨‍👩‍👧‍👦",
    title: "1) The family",
    uzTitle: "Oila va qarindoshlar",
    words: [
      { en: "relatives", uz: "qarindoshlar" },
      { en: "relations", uz: "qarindosh-urug‘lar / yaqinlar" },
      { en: "children", uz: "bolalar / farzandlar" },
      { en: "husband", uz: "er (turmush o‘rtoq)" },
      { en: "father", uz: "ota" },
      { en: "wife", uz: "xotin (turmush o‘rtoq)" },
      { en: "mother", uz: "ona" },
      { en: "parents", uz: "ota-ona" },
      { en: "daughter", uz: "qiz farzand" },
      { en: "son", uz: "o‘g‘il farzand" },
      { en: "sister", uz: "opa / singil" },
      { en: "brother", uz: "aka / uka" },
      { en: "grandfather", uz: "bobo" },
      { en: "grandmother", uz: "buvi" },
      { en: "grandparents", uz: "bobo va buvi" },
      { en: "granddaughter", uz: "qiz nabira" },
      { en: "grandson", uz: "o‘g‘il nabira" },
      { en: "uncle", uz: "amaki / tog‘a" },
      { en: "aunts", uz: "ammalar / xolalar" },
      { en: "niece", uz: "qiz jiyan" },
      { en: "nephew", uz: "o‘g‘il jiyan" },
      { en: "cousins", uz: "amakivachcha / xolavachchalar" }
    ]
  },
  {
    id: "a1-body",
    level: "A1",
    icon: "🧍",
    title: "2) Parts of the body",
    uzTitle: "Tana a'zolari",
    words: [
      { en: "hair", uz: "soch" },
      { en: "eye", uz: "ko'z" },
      { en: "nose", uz: "burun" },
      { en: "tooth/teeth", uz: "tish/tishlar" },
      { en: "ear", uz: "quloq" },
      { en: "mouth", uz: "og'iz" },
      { en: "lip", uz: "lab" },
      { en: "neck", uz: "bo'yin" },
      { en: "shoulder", uz: "yelka" },
      { en: "nail", uz: "tirnoq" },
      { en: "thumb", uz: "bosh barmoq" },
      { en: "finger", uz: "barmoq (qo'l barmog'i)" },
      { en: "hand", uz: "qo'l (kaft qismi)" },
      { en: "arm", uz: "qo'l (yelkadan kaftgacha)" },
      { en: "leg", uz: "oyoq (son va boldir qismi)" },
      { en: "knee", uz: "tizza" },
      { en: "foot / feet", uz: "oyoq (tovon qismi) / oyoqlar" },
      { en: "toe", uz: "oyoq barmog'i" },
      { en: "skin", uz: "teri" },
      { en: "chest", uz: "ko'krak qafasi" },
      { en: "side", uz: "yonbosh / biqin" },
      { en: "stomach", uz: "oshqozon / qorin" },
      { en: "back", uz: "orqa / bel" },
      { en: "waist", uz: "bel (ingichka qismi)" },
      { en: "hip", uz: "son / bo'ksa" },
      { en: "heart", uz: "yurak" },
      { en: "brain", uz: "miyya" },
      { en: "blood", uz: "qon" }
    ]
  },
  {
    id: "a1-clothes",
    level: "A1",
    icon: "👕",
    title: "3) Clothes",
    uzTitle: "Kiyimlar",
    words: [
      { en: "hat", uz: "shlyapa / bosh kiyim" },
      { en: "cap", uz: "kepka" },
      { en: "coat", uz: "palto" },
      { en: "jacket", uz: "kurtka / jaket" },
      { en: "scarf", uz: "sharf" },
      { en: "gloves", uz: "qo'lqop" },
      { en: "shoes", uz: "tufli / poyabzal" },
      { en: "trainers", uz: "krossovka" },
      { en: "boots", uz: "etik / botinka" },
      { en: "suit", uz: "kostyum-shim" },
      { en: "socks", uz: "paypoq" },
      { en: "skirt", uz: "yubka" },
      { en: "tie", uz: "galstuk" },
      { en: "T-shirt", uz: "futbolka" },
      { en: "watch", uz: "qo'l soati" },
      { en: "shirt", uz: "ko'ylak (erkaklar ko'ylagi)" },
      { en: "dress", uz: "ko'ylak (ayollar ko'ylagi)" },
      { en: "ring", uz: "uzuk" },
      { en: "belt", uz: "kamar" },
      { en: "sweater / jumper", uz: "sviter / jemfer" },
      { en: "trousers", uz: "shim" },
      { en: "jeans", uz: "jinsi shim" },
      { en: "shorts", uz: "shortik" },
      { en: "tights", uz: "kolgotka" },
      { en: "glasses", uz: "ko'zoynak" },
      { en: "sunglasses", uz: "quyosh ko'zoynagi" },
      { en: "pyjamas", uz: "pijama" },
      { en: "wear", uz: "kiymoq / taqmoq" },
      { en: "carry", uz: "ko'tarib yurmoq / olib yurmoq" },
      { en: "suitcase", uz: "chamadon" },
      { en: "handbag", uz: "ayollar sumkasi" },
      { en: "bag", uz: "sumka" },
      { en: "umbrella", uz: "soyabon" },
      { en: "pocket", uz: "cho'ntak" },
      { en: "get dressed / put on", uz: "kiyinmoq" },
      { en: "get undressed / take off", uz: "yechinmoq" }
    ]
  },
  {
    id: "a1-describing-people",
    level: "A1",
    icon: "👤",
    title: "4) Describing people",
    uzTitle: "Odamlarni tasvirlash",
    words: [
      { en: "height", uz: "bo'y / balandlik" },
      { en: "weight", uz: "vazn / og'irlik" },
      { en: "tall", uz: "bo'yi baland / uzun" },
      { en: "short", uz: "bo'yi past / kalta" },
      { en: "medium height", uz: "o'rta bo'yli" },
      { en: "slim", uz: "xushbichim / nozik (ozg'in)" },
      { en: "thin", uz: "ozg'in / oriq" },
      { en: "overweight", uz: "ortiqcha vaznli" },
      { en: "fat", uz: "semiz" },
      { en: "dark skin", uz: "qorachadan kelgan teri" },
      { en: "dark hair", uz: "qora / to'q rangli soch" },
      { en: "brown eyes", uz: "jigarrang / qo'y ko'zlar" },
      { en: "blonde / fair hair", uz: "sariq / och rangli soch" },
      { en: "fair skin", uz: "oq / och rangli teri" },
      { en: "blue eyes", uz: "ko'k ko'zlar" },
      { en: "beard", uz: "soqol" },
      { en: "long hair", uz: "uzun soch" },
      { en: "green eyes", uz: "yashil ko'zlar" },
      { en: "moustache", uz: "mo'ylov" },
      { en: "short hair", uz: "kalta soch" },
      { en: "beautiful", uz: "go'zal / chiroyli" },
      { en: "good-looking", uz: "kelishgan / xushro'y" },
      { en: "pretty", uz: "chiroyli / yoqimtoy (ayollar/qizlarga)" },
      { en: "ugly", uz: "xunuk / badbashara" },
      { en: "average-looking", uz: "o'rtacha ko'rinishga ega" },
      { en: "age", uz: "yosh" },
      { en: "old", uz: "qari / keksa" },
      { en: "young", uz: "yosh" },
      { en: "middle-aged", uz: "o'rta yoshli" },
      { en: "elderly", uz: "keksa / yoshi ulug' (muloyim shakli)" },
      { en: "How tall is ...?", uz: "...ning bo'yi qancha?" },
      { en: "How heavy are you? / How much do you weigh?", uz: "Vazningiz qancha?" },
      { en: "weigh", uz: "vaznga ega bo'lmoq / tortmoq" },
      { en: "How old is ...?", uz: "... necha yoshda?" },
      { en: "What does ... look like?", uz: "...ning tashqi ko'rinishi qanday?" }
    ]
  },
  {
    id: "a1-feelings",
    level: "A1",
    icon: "😊",
    title: "5) Feelings",
    uzTitle: "His-tuyg'ular",
    words: [
      { en: "love", uz: "juda yaxshi ko'rmoq / sevmoq" },
      { en: "like", uz: "yoqtirmoq" },
      { en: "don't like", uz: "yoqtirmaslik" },
      { en: "hate", uz: "yomon ko'rmoq / nafratlanmoq" },
      { en: "happy", uz: "xursand / baxtli" },
      { en: "sad", uz: "xafa / g'amgin" },
      { en: "angry", uz: "jahli chiqqan / g'azablangan" },
      { en: "upset", uz: "ranjigan / ko'ngli og'rigan" },
      { en: "cold", uz: "sovqotgan / sovuq" },
      { en: "hot", uz: "isib ketgan / issiq" },
      { en: "thirsty", uz: "chanqagan" },
      { en: "hungry", uz: "och qolgan" },
      { en: "well", uz: "yaxshi / sog'lom" },
      { en: "ill", uz: "kasal / betob" },
      { en: "tired", uz: "charchagan" },
      { en: "surprised", uz: "hayron qolgan" },
      { en: "hope", uz: "umid qilmoq" },
      { en: "want", uz: "xohlamoq / istamoq" },
      { en: "would like", uz: "xohlar edim (muloyim shakli)" },
      { en: "really like", uz: "juda yoqtirmoq" },
    ]
  },
  {
    id: "a1-greetings-and-wishes",
    level: "A1",
    icon: "👋",
    title: "6) Conversations 1: Greetings and wishes",
    uzTitle: "Suhbatlar 1: Salomlashish va tilaklar",
    words: [
      { en: "good morning", uz: "xayrli tong" },
      { en: "good afternoon", uz: "xayrli kun" },
      { en: "good evening", uz: "xayrli kech" },
      { en: "Hello", uz: "Salom" },
      { en: "Hi", uz: "Salom (norasmiy)" },
      { en: "How are you?", uz: "Qalaysiz? / Ahvollaringiz qanday?" },
      { en: "Fine, thanks. And you?", uz: "Yaxshi, rahmat. O'zingiz-chi?" },
      { en: "Not too bad, thanks.", uz: "Yomon emas, rahmat." },
      { en: "Goodbye", uz: "Xayr" },
      { en: "See you soon!", uz: "Tez orada ko'rishguncha!" },
      { en: "Goodnight", uz: "Xayrli tun" },
      { en: "Sleep well.", uz: "Yaxshi dam oling / Shirin tushlar ko'ring." },
      { en: "Please", uz: "Iltimos / Marhamat" },
      { en: "Thank you", uz: "Rahmat" },
      { en: "Cheers", uz: "Rahmat (norasmiy) / Sog'liq uchun!" },
      { en: "Excuse me!", uz: "Kechirasiz! (e'tibor tortish yoki o'tib ketish uchun)" },
      { en: "Sorry!", uz: "Uzr! / Kechirasiz! (xato yoki noqulaylik uchun)" },
      { en: "Bless you!", uz: "Sog' bo'ling! (aksirganda aytiladi)" },
      { en: "birthday", uz: "tug'ilgan kun" },
      { en: "Happy Birthday!", uz: "Tug'ilgan kuningiz bilan!" },
      { en: "Happy New Year!", uz: "Yangi yilingiz bilan!" },
      { en: "Good luck!", uz: "Omad! / Omad tilayman!" },
      { en: "Congratulations!", uz: "Tabriklayman!" },
      { en: "Well done!", uz: "Barakalla! / Qoyil!" }
    ]
  },
  {
    id: "a1-food-and-drink",
    level: "A1",
    icon: "🥗",
    title: "7) Food and drink",
    uzTitle: "Oziq-ovqat va ichimliklar",
    words: [
      { en: "fruits", uz: "mevalar" },
      { en: "apple", uz: "olma" },
      { en: "banana", uz: "banan" },
      { en: "orange", uz: "apelsin" },
      { en: "peach", uz: "shaftoli" },
      { en: "pear", uz: "nok" },
      { en: "melon", uz: "qovun" },
      { en: "watermelon", uz: "tarvuz" },
      { en: "pear", uz: "nok" },
      { en: "grapes", uz: "uzum" },
      { en: "strawberry", uz: "qulupnay" },
      { en: "pineapple", uz: "ananas" },
      { en: "vegetables", uz: "sabzavotlar" },
      { en: "onion", uz: "piyoz" },
      { en: "garlic", uz: "sarimsoqpiyoz" },
      { en: "potato", uz: "kartoshka" },
      { en: "tomato", uz: "pomidor" },
      { en: "cucumber", uz: "bodring" },
      { en: "carrots", uz: "sabzi" },
      { en: "pepper", uz: "qalampir / murch" },
      { en: "mushroom", uz: "qo'ziqorin" },
      { en: "beans", uz: "loviya / dukkaklilar" },
      { en: "peas", uz: "no'xat" },
      { en: "bread", uz: "non" },
      { en: "rice", uz: "guruch" },
      { en: "meat", uz: "go'sht" },
      { en: "pasta", uz: "makaron / pasta" },
      { en: "sugar", uz: "shakar" },
      { en: "salt", uz: "tuz" },
      { en: "fish", uz: "baliq" },
      { en: "fast food", uz: "tez tayyor bo'ladigan taom" },
      { en: "hamburger", uz: "gamburger" },
      { en: "sushi", uz: "sushi" },
      { en: "hot dog", uz: "xot-dog" },
      { en: "pizza", uz: "pitssa" },
      { en: "chips", uz: "kartoshka fri / chips" },
      { en: "drink", uz: "ichimlik" },
      { en: "fruit juice", uz: "meva sharbati" },
      { en: "tea", uz: "choy" },
      { en: "coffee", uz: "qahva" },
      { en: "milk", uz: "sut" },
      { en: "beer", uz: "pivo" },
      { en: "wine", uz: "vino / sharob" },
      { en: "mineral water", uz: "mineral suv" }
    ]
  },
  {
    id: "a1-in-the-kitchen",
    level: "A1",
    icon: "🍳",
    title: "8) In the kitchen",
    uzTitle: "Oshxonada",
    words: [
      { en: "fridge", uz: "muzlatkich" },
      { en: "freezer", uz: "muzlatkichning muzxona qismi" },
      { en: "tap", uz: "jo'mrak / kran" },
      { en: "sink", uz: "rakovina" },
      { en: "bin", uz: "axlat qutisi" },
      { en: "washing machine", uz: "kir yuvish mashinasi" },
      { en: "microwave", uz: "mikroto'lqinli pech" },
      { en: "cooker", uz: "oshxona plitasi / pech" },
      { en: "cupboard", uz: "shkaf / javon" },
      { en: "dishwasher", uz: "idish yuvish mashinasi" },
      { en: "shelf", uz: "tokcha" },
      { en: "worktop", uz: "ish stoli / yuzasi" },
      { en: "washing-up liquid", uz: "idish yuvish suyuqligi" },
      { en: "tea towel", uz: "idish artish sochig'i" },
      { en: "saucepan", uz: "kastryulka" },
      { en: "frying pan", uz: "tova" },
      { en: "teapot", uz: "choynak" },
      { en: "cloth", uz: "latta / sochiq" },
      { en: "coffee maker", uz: "qahva qaynatgich" },
      { en: "kitchen roll", uz: "oshxona qog'oz sochig'i" },
      { en: "cup", uz: "piyola / finjon" },
      { en: "plate", uz: "likopcha" },
      { en: "bowl", uz: "kosa" },
      { en: "fork", uz: "sanchqi" },
      { en: "knife", uz: "pichoq" },
      { en: "chopsticks", uz: "tayoqchalar (ovqat yeyish uchun)" },
      { en: "spoon", uz: "qoshiq" },
      { en: "mug", uz: "krujka (chashka)" },
      { en: "glass", uz: "stakan / qadah" },
      { en: "washing-up", uz: "idish yuvish" },
      { en: "cooking", uz: "ovqat pishirish" },
      { en: "dry", uz: "quritmoq / artmoq" },
      { en: "cook", uz: "pishirmoq" }
    ]
  },
  {
    id: "a1-bedroom-and-bathroom",
    level: "A1",
    icon: "🛏️",
    title: "9) In the bedroom and bathroom",
    uzTitle: "Yotoqxona va hammomda",
    words: [
      { en: "bed", uz: "karavot / yotoq" },
      { en: "bedside lamp", uz: "tungi chiroq" },
      { en: "alarm clock", uz: "budilnik" },
      { en: "pyjamas", uz: "pijama" },
      { en: "dressing table", uz: "pardoz stoli / tryumo" },
      { en: "chest of drawers", uz: "tortmali shkaf / komod" },
      { en: "mirror", uz: "oyna / ko'zgu" },
      { en: "wardrobe", uz: "kiyim shkafi" },
      { en: "bedside table", uz: "tumbochka" },
      { en: "comb", uz: "taroq" },
      { en: "hairbrush", uz: "soch cho'tkasi" },
      { en: "shower", uz: "dush" },
      { en: "soap", uz: "sovun" },
      { en: "shampoo", uz: "shampun" },
      { en: "shower gel", uz: "dush geli" },
      { en: "toothpaste", uz: "tish pastasi" },
      { en: "razor", uz: "ustara / britva" },
      { en: "toothbrush", uz: "tish cho'tkasi" },
      { en: "toilet", uz: "hojatxona / unitaz" },
      { en: "shelf", uz: "tokcha" },
      { en: "basin", uz: "qo'l yuvish rakovinasi" },
      { en: "towel", uz: "sochiq" },
      { en: "go to bed", uz: "uxlashga yotmoq" },
      { en: "get undressed", uz: "yechinmoq" },
      { en: "get into bed", uz: "karavotga yotmoq" },
      { en: "fall asleep", uz: "uyquga ketmoq" },
      { en: "wake up", uz: "uyg'onmoq" },
      { en: "get up", uz: "o'rindan turmoq" },
      { en: "have a shower", uz: "dush qabul qilmoq" },
      { en: "clean teeth", uz: "tishlarni tozalamoq / yuvmoq" },
      { en: "get dressed", uz: "kiyinmoq" },
    ]
  },
  {
    id: "a1-in-the-living-room",
    level: "A1",
    icon: "🛋️",
    title: "10) In the living room",
    uzTitle: "Mehmonxonada",
    words: [
      { en: "book", uz: "kitob" },
      { en: "bookshelf", uz: "kitob javoni / tokchasi" },
      { en: "light", uz: "yorug'lik / chiroq" },
      { en: "light switch", uz: "chiroq o'chirgich / tugmasi" },
      { en: "tv", uz: "televizor" },
      { en: "picture", uz: "rasm / surat" },
      { en: "lamp", uz: "chiroq / lampa" },
      { en: "window", uz: "deraza / oyna" },
      { en: "curtain", uz: "parda" },
      { en: "hi fi", uz: "musiqiy markaz / audio tizim" },
      { en: "socket", uz: "rozetka" },
      { en: "phone", uz: "telefon" },
      { en: "armchair", uz: "kreslo" },
      { en: "coffee table", uz: "jurnal stoli" },
      { en: "remote control", uz: "pult" },
      { en: "carpet", uz: "gilam" },
      { en: "rug", uz: "polik / kichik gilamcha" },
      { en: "chair", uz: "stul" },
      { en: "table", uz: "stol" },
      { en: "sofa", uz: "divan" }
    ]
  },
  {
    id: "a2-holidays",
    level: "A1",
    icon: "✈️",
    title: "11) Holidays",
    uzTitle: "Ta'til va sayohat",
    words: [
      // Types of holidays (Ta'til va sayohat turlari)
      { en: "holiday", uz: "ta'til / dam olish" },
      { en: "package holiday", uz: "turpaket (yo'l, mehmonxona va ovqat ichiga olgan sayohat)" },
      { en: "winter holiday", uz: "qishki ta'til" },
      { en: "camping", uz: "chodirda dam olish / kemping" },
      { en: "walking holiday", uz: "piyoda sayohat ta'tili" },
      { en: "coach tour", uz: "sayyohlik avtobusida sayohat" },

      // Transport and ways of travelling (Transport va sayohat usullari)
      { en: "flight", uz: "parvoz / aviareys" },
      { en: "fly", uz: "uchmoq (samolyotda)" },
      { en: "ferry", uz: "parom (kemada tashish)" },
      { en: "by plane", uz: "samolyotda" },
      { en: "by train", uz: "poyezdda" },
      { en: "by car", uz: "mashinada" },
      { en: "by coach", uz: "shaharlararo / sayyohlik avtobusida" },
      { en: "by ferry", uz: "paromda" },

      // Travel documents and essentials (Sayohat hujjatlari va kerakli narsalar)
      { en: "passport", uz: "pasport" },
      { en: "visa", uz: "viza" },
      { en: "ticket", uz: "chipta" },
      { en: "currency", uz: "valyuta / pul birligi" },
      { en: "luggage", uz: "yuk / bagaj" },
      { en: "suitcase", uz: "chamadon" },
      { en: "rucksack", uz: "ryukzak / yelka sumka" },
      { en: "camera", uz: "fotoapparat / kamera" },

      // Holiday activities and accommodation (Ta'tildagi mashg'ulotlar va turar joy)
      { en: "book a hotel / flight", uz: "mehmonxona / reys band qilmoq" },
      { en: "go sightseeing", uz: "diqqatga sazovor joylarni tomosha qilmoq" },
      { en: "try the local food", uz: "mahalliy taomlardan tatib ko'rmoq" },
      { en: "enjoy the nightlife", uz: "tungi hayotdan (ko'ngilochar joylardan) zavqlanmoq" },
      { en: "buy souvenirs", uz: "esdalik sovg'alari sotib olmoq" }
    ]
  },
  {
    id: "a1-countries-and-nationalities",
    level: "A1",
    icon: "🌍",
    title: "12) Countries and nationalities",
    uzTitle: "Davlatlar va millatlar",
    words: [
      { en: "American", uz: "amerikalik" },
      { en: "Brazilian", uz: "braziliyalik" },
      { en: "Canadian", uz: "kanadalik" },
      { en: "German", uz: "nemis" },
      { en: "Indian", uz: "hind / hindistonlik" },
      { en: "Italian", uz: "italiyalik" },
      { en: "British", uz: "britaniyalik" },
      { en: "English", uz: "ingliz" },
      { en: "Polish", uz: "polyak" },
      { en: "Spanish", uz: "ispaniyalik" },
      { en: "Chinese", uz: "xitoylik" },
      { en: "Japanese", uz: "yapon / yaponiyalik" },
      { en: "Pakistani", uz: "pokistonlik" },
      { en: "Uzbek", uz: "o'zbek" },
      { en: "language", uz: "til" },
      { en: "foreign", uz: "xorijiy / chet" }
    ]
  },
  {
    id: "a1-weather",
    level: "A1",
    icon: "🌤️",
    title: "13) Weather",
    uzTitle: "Ob-havo",
    words: [
      { en: "sun", uz: "quyosh" },
      { en: "sunny", uz: "quyoshli" },
      { en: "rain", uz: "yomg'ir" },
      { en: "rainy", uz: "yomg'irli" },
      { en: "wind", uz: "shamol" },
      { en: "windy", uz: "shamolli" },
      { en: "cloud", uz: "bulut" },
      { en: "cloudy", uz: "bulutli" },
      { en: "snow", uz: "qor" },
      { en: "snowy", uz: "qorli" },
      { en: "fog", uz: "tuman" },
      { en: "foggy", uz: "tumanli" },
      { en: "thunder", uz: "momaqaldiroq gumburlashi" },
      { en: "thundery", uz: "momaqaldiroqli" },
      { en: "lightning", uz: "chaqmoq" },
      { en: "hot", uz: "issiq" },
      { en: "cold", uz: "sovuq" },
      { en: "wet", uz: "ho'l / nam" },
      { en: "dry", uz: "quruq" },
      { en: "hurricane", uz: "dovul / to'fon" },
      { en: "storm", uz: "bo'ron" },
      { en: "thunderstorm", uz: "chaqmoqli bo'ron / momaqaldiroq" }
    ]
  },
  {
    id: "a1-in-the-town",
    level: "A1",
    icon: "🏙️",
    title: "14) In the town",
    uzTitle: "Shaharda",
    words: [
      { en: "city", uz: "katta shahar" },
      { en: "town", uz: "shahar / shaharcha" },
      { en: "town centre", uz: "shahar markazi" },
      { en: "quiet", uz: "tinch / sokin" },
      { en: "busy", uz: "gavjum / band" },
      { en: "safe", uz: "xavfsiz" },
      { en: "dangerous", uz: "xavfli" },
      { en: "dirty", uz: "iflos / kir" },
      { en: "clean", uz: "toza" },
      { en: "street", uz: "ko'cha" },
      { en: "train", uz: "poyezd" },
      { en: "road", uz: "yo'l / ko'cha" },
      { en: "square", uz: "maydon" },
      { en: "bridge", uz: "ko'prik" },
      { en: "hospital", uz: "shifoxona" },
      { en: "police station", uz: "politsiya bo'limi" },
      { en: "train station", uz: "temir yo'l vokzali / poyezd bekati" },
      { en: "railway station", uz: "temir yo'l vokzali" },
      { en: "bus", uz: "avtobus" },
      { en: "bus station", uz: "avtovokzal / avtobus bekati" },
      { en: "shop", uz: "do'kon" },
      { en: "shopping centre", uz: "savdo markazi" },
      { en: "tourist information office", uz: "sayyohlik axborot markazi / byurosi" },
      { en: "museum", uz: "muzey" },
      { en: "bank", uz: "bank" },
      { en: "cafe", uz: "kafe" },
      { en: "hotel", uz: "mehmonxona" },
      { en: "a cash machine", uz: "bankomat" },
      { en: "post office", uz: "pochta bo'limi" },
      { en: "market", uz: "bozor" },
      { en: "library", uz: "kutubxona" },
      { en: "town hall", uz: "shahar hokimiyati / meriya binosi" },
      { en: "car park", uz: "avtoturargoh" },
      { en: "pedestrian area", uz: "piyodalar yo'lagi" },
      { en: "traffic light", uz: "svetofor" },
      { en: "airport", uz: "aeroport" },
      { en: "cinema", uz: "kinoteatr" },
      { en: "theatre", uz: "teatr" }
    ]
  },
  {
    id: "a1-animals",
    level: "A1",
    icon: "🐾",
    title: "15) Animals",
    uzTitle: "Hayvonlar",
    words: [
      { en: "animal", uz: "hayvon" },
      { en: "farm animal", uz: "firma hayvoni" },
      { en: "horse", uz: "ot" },
      { en: "foal", uz: "qulun (ot bolasi)" },
      { en: "hair", uz: "yol / jun (ot jungi)" },
      { en: "meat", uz: "go'sht" },
      { en: "cow", uz: "sigir" },
      { en: "calf", uz: "buzoq" },
      { en: "milk", uz: "sut" },
      { en: "leather", uz: "charma / teri" },
      { en: "beef", uz: "mol go'shti" },
      { en: "sheep", uz: "qo'y" },
      { en: "lamb", uz: "qo'zi / qo'zi go'shti" },
      { en: "wool", uz: "jung / yung" },
      { en: "lamb (meat)", uz: "qo'zi go'shti" },
      { en: "pig", uz: "cho'chqa" },
      { en: "piglet", uz: "cho'chqa bolasi" },
      { en: "pork", uz: "cho'chqa go'shti" },
      { en: "bacon", uz: "bekon (dudlangan cho'chqa go'shti)" },
      { en: "ham", uz: "vetchina (cho'chqa son go'shti)" },
      { en: "chicken / hen", uz: "tovuq" },
      { en: "chick", uz: "jo'ja" },
      { en: "egg", uz: "tuxum" },
      { en: "chicken (meat)", uz: "tovuq go'shti" },
      { en: "goat", uz: "echki" },
      { en: "kid", uz: "uloqcha (echki bolasi)" },
      { en: "goat milk", uz: "echki suti" },
      { en: "goat meat", uz: "echki go'shti" },
      { en: "wild animal", uz: "yovvoyi hayvon" },
      { en: "lion", uz: "sher / arslon" },
      { en: "tiger", uz: "yo'lbars" },
      { en: "elephant", uz: "fil" },
      { en: "giraffe", uz: "jirafa" },
      { en: "monkey", uz: "maymun" },
      { en: "snake", uz: "ilon" },
      { en: "pet", uz: "uy hayvoni" },
      { en: "dog", uz: "it" },
      { en: "cat", uz: "mushuk" },
      { en: "rabbit", uz: "quyon" },
      { en: "parrot", uz: "to'ti" },
      { en: "tortoise", uz: "toshbaqa" },
      { en: "fish", uz: "baliq" }
    ]
  },
  {
    id: "a2-free-time-at-home",
    level: "A1",
    icon: "🏡",
    title: "16) Free time at home",
    uzTitle: "Uydagi bo'sh vaqt",
    words: [
      // TV, radio, music and film (Televizor, radio, musiqa va film)
      { en: "watch TV", uz: "televizor ko'rmoq" },
      { en: "programme", uz: "teledastur / ko'rsatuv" },
      { en: "watch / see a film", uz: "film ko'rmoq" },
      { en: "watch a DVD", uz: "DVD diskda film ko'rmoq" },
      { en: "listen to music / the radio", uz: "musiqa / radio tinglamoq" },
      { en: "headphones", uz: "quloqchinlar (naushnik)" },

      // Reading (O'qish va mutolaa)
      { en: "read a book", uz: "kitob o'qimoq" },
      { en: "novel", uz: "roman (badiiy asar)" },
      { en: "comic", uz: "komiks / rasmli hikoya jurnali" },
      { en: "magazine", uz: "jurnal" },
      { en: "newspaper", uz: "gazeta" },

      // Home hobbies and digital activities (Uy xobbilari va raqamli mashg'ulotlar)
      { en: "play video games", uz: "videoo'yinlar o'ynamoq" },
      { en: "download from the internet", uz: "internetdan yuklab olmoq (musiqa, film va h.k.)" },
      { en: "chat online", uz: "onlayn suhbatlashmoq / yozishmoq" },
      { en: "cook / cooking", uz: "ovqat pishirmoq / pazandachilik" },
      { en: "garden / gardening", uz: "bog'dorchilik qilmoq / bog'dorchilik" },
      { en: "grow flowers / vegetables", uz: "gul / sabzavot o'stirmoq (yetishtirmoq)" },

      // Guests and socialising at home (Mehmonlar va uydagi muloqot)
      { en: "have friends round", uz: "do'stlarni uyga mehmonga chaqirmoq" },
      { en: "have friends to dinner", uz: "do'stlarni kechki ovqatga taklif qilmoq" },
      { en: "come to stay", uz: "bir necha kunga mehmonga kelmoq (tunab qolishga)" },
      { en: "talk to someone on the phone", uz: "kim bilandir telefonda gaplashmoq" },

      // Resting and relaxing (Dam olish va hordiq chiqarish)
      { en: "do nothing", uz: "hech narsa qilmaslik (shunchaki dam olish)" },
      { en: "have a sleep / nap", uz: "biroz uxlab olmoq / mizg'ib olmoq" },
      { en: "stay in", uz: "uyda qolmoq (ko'chaga chiqmaslik)" }
    ]
  },
  {
    id: "a2-in-the-countryside",
    level: "A1",
    icon: "🏞️",
    title: "17) In the countryside",
    uzTitle: "Qishloq joylarda va tabiat qo'ynida",
    words: [
      // Landscape and relief (Tabiat manzarasi va relyef: tog'lar, o'rmonlar va suv havzalari)
      { en: "countryside", uz: "qishloq joylar / shahar tashqarisidagi tabiat" },
      { en: "mountain", uz: "tog'" },
      { en: "hill", uz: "tepalik / adir" },
      { en: "forest", uz: "o'rmon (katta)" },
      { en: "wood", uz: "kichik o'rmon / o'rmonzor (ko'pincha ko'plikda: woods)" },
      { en: "river", uz: "daryo" },
      { en: "lake", uz: "ko'l" },
      { en: "field", uz: "dala / ekin maydoni" },

      // Roads, villages and living in the countryside (Yo'llar, qishloq va u yerda yashash)
      { en: "country road", uz: "qishloq yo'li / shahar tashqarisidagi yo'l" },
      { en: "path", uz: "so'qmoq / piyodalar yo'lakchasi" },
      { en: "village", uz: "qishloq" },
      { en: "cottage", uz: "kottej / kichik qishloq uyi" },
      { en: "farm", uz: "ferma / xo'jalik" },
      { en: "on a farm", uz: "fermada (ingliz tilida \"on\" predlogi bilan ishlatiladi)" },
      { en: "farmer", uz: "fermer / dehqon" },

      // Nature and conservation (Tabiat va uni muhofaza qilish)
      { en: "nature", uz: "tabiat" },
      { en: "wildlife", uz: "yovvoyi tabiat (hayvonot va o'simlik dunyosi)" },
      { en: "conservation area", uz: "qo'riqxona / tabiatni muhofaza qilish hududi" },
      { en: "national park", uz: "milliy bog'" },

      // Things to do in the countryside (Tabiat qo'ynidagi mashg'ulotlar)
      { en: "have a picnic", uz: "piknik qilmoq / tabiat qo'ynida ovqatlanmoq" },
      { en: "go walking / hiking", uz: "piyoda sayr qilmoq / tog' yoki tabiat bo'ylab yurmoq" },
      { en: "go skiing", uz: "chang'ida uchmoq" },
      { en: "fresh air", uz: "toza havo" },
      { en: "peaceful / quiet", uz: "tinch / osoyishta" },

      { en: "season", uz: "fasl" },
      { en: "spring", uz: "bahor" },
      { en: "summer", uz: "yoz" },
      { en: "autumn", uz: "kuz" },
      { en: "winter", uz: "qish" },
      { en: "tree", uz: "daraxt" },
      { en: "leaves", uz: "barglar (birlikda: leaf)" },
      { en: "grass", uz: "maysa / o't" },
      { en: "ground", uz: "yer / tuproq / zamin" },
      { en: "plant", uz: "o'simlik (ot) yoki ekmok / o'tqazmoq (fe'l)" },
    ]
  },
  {
    id: "a1-describing-character",
    level: "A1",
    icon: "🎭",
    title: "18) Describing character",
    uzTitle: "Xarakter va shaxsiyatni tasvirlash",
    words: [
      { en: "nice", uz: "yaxshi / yoqimli (odam)" },
      { en: "friendly", uz: "do'stona / kirishimli / ochiqko'ngil" },
      { en: "kind", uz: "mehribon / rahmdil" },
      { en: "funny", uz: "quvnoq / kulgili / hazilkash" },
      { en: "clever", uz: "aqlli / ziyrak" },
      { en: "lazy", uz: "dangasa / erinchoq" },
      { en: "shy", uz: "uyatchan / tortinchoq" }
    ]
  },
  {
    id: "a1-basic-feelings",
    level: "A1",
    icon: "❤️",
    title: "19) Basic feelings",
    uzTitle: "Asosiy his-tuyg'ular",
    words: [
      { en: "feeling", uz: "his / tuyg'u" },
      { en: "happy", uz: "xursand / baxtli" },
      { en: "sad", uz: "xafa / g'amgin" },
      { en: "excited", uz: "hayajonlangan / zavqlangan (yaxshi ma'noda)" },
      { en: "scared", uz: "qo'rqqan / cho'chigan" },
      { en: "angry", uz: "jahli chiqqan / g'azablangan" },
      { en: "tired", uz: "charchagan" },
      { en: "bored", uz: "zerikkan" }
    ]
  },
  {
    id: "a1-life-stages-basics",
    level: "A1",
    icon: "👶",
    title: "20) Basic life stages",
    uzTitle: "Asosiy yosh bosqichlari)",
    words: [
      { en: "baby", uz: "chaqaloq / go'dak" },
      { en: "childhood", uz: "bolalik / bolalik davri" },
      { en: "adult", uz: "katta yoshli odam / voyaga yetgan shaxs" },
      { en: "elderly", uz: "keksa / yoshi ulug' (odamlarga nisbatan hurmatliroq ifoda)" },
      { en: "dead", uz: "vafot etgan / o'lgan" }
    ]
  },
  {
    id: "a1-family-and-wedding-basics",
    level: "A1",
    icon: "❤️",
    title: "21) Love and wedding basics",
    uzTitle: "Sevgi va to'yga oid asosiy so'zlar",
    words: [
      { en: "love", uz: "sevgi / sevmoq" },
      { en: "boyfriend / girlfriend", uz: "yigit / qiz (sevgan inson)" },
      { en: "wedding", uz: "to'y / nikoh to'yi" },
      { en: "husband / wife", uz: "er / xotin" },
      { en: "married", uz: "uylangan / turmushga chiqqan (oilali)" }
    ]
  },
  {
    id: "a1-basic-money-words",
    level: "A1",
    icon: "🪙",
    title: "22) Basic money words",
    uzTitle: "Pulga oid eng asosiy so'zlar",
    words: [
      { en: "money", uz: "pul" },
      { en: "dollar", uz: "dollar" },
      { en: "coins", uz: "tangalar (mayda metall pullar)" },
      { en: "price", uz: "narx / baho" },
      { en: "pay", uz: "to'lamoq / haq to'lamoq" },
      { en: "spend", uz: "sarflamoq (pul yoki vaqt)" }
    ]
  },
  {
    id: "a1-basic-health-words",
    level: "A1",
    icon: "🩺",
    title: "23) Basic health and illness words",
    uzTitle: "Salomatlik va kasallikka oid asosiy so'zlar",
    words: [
      { en: "headache", uz: "bosh og'rig'i" },
      { en: "pain", uz: "og'riq" },
      { en: "hurt", uz: "og'rimoq / og'ritmoq" },
      { en: "illness", uz: "kasallik / betoblik" },
      { en: "medicine", uz: "dori / dori-darmon" },
      { en: "patient", uz: "bemor" },
      { en: "doctor", uz: "shifokor" },
      { en: "hospital", uz: "shifoxona / kasalxona" }
    ]
  },
  {
    id: "a1-basic-clothes-shopping",
    level: "A1",
    icon: "🛒",
    title: "24) Basic clothes shopping",
    uzTitle: "Kiyim xaridiga oid asosiy so'zlar",
    words: [
      { en: "wear", uz: "kiymoq / kiyib yurmoq" },
      { en: "buy", uz: "sotib olmoq" },
      { en: "size", uz: "o'lcham / razmer" },
      { en: "cheap", uz: "arzon" },
      { en: "expensive", uz: "qimmat" },
      { en: "shop", uz: "do'kon / xarid qilmoq" }
    ]
  },
  {
    id: "a1-basic-cooking-and-taste",
    level: "A1",
    icon: "🥧",
    title: "25) Basic kitchen and taste words",
    uzTitle: "Oshxona va ta'mga oid asosiy so'zlar",
    words: [
      { en: "cook", uz: "ovqat pishirmoq / oshpaz" },
      { en: "cut", uz: "kesmoq / to'g'ramoq" },
      { en: "pie", uz: "pirog" },
      { en: "sweet", uz: "shirin" },
      { en: "salty", uz: "sho'r / tuzli" },
      { en: "hot", uz: "issiq / achchiq" },
      { en: "cold", uz: "sovuq" }
    ]
  },
  {
    id: "a1-basic-transport-words",
    level: "A1",
    icon: "🚲",
    title: "26) Basic transport words",
    uzTitle: "Transportga oid eng asosiy so'zlar",
    words: [
      { en: "bus", uz: "avtobus" },
      { en: "bicycle", uz: "velosiped" },
      { en: "ride a bike", uz: "velosiped haydamoq" },
      { en: "train", uz: "poyezd" },
      { en: "get the train", uz: "poyezdda bormoq / poyezdga chiqmoq" },
      { en: "taxi driver", uz: "taksi haydovchisi" },
      { en: "airport", uz: "aeroport / havo bandargohi" },
      { en: "fly", uz: "uchmoq / samolyotda uchmoq" }
    ]
  },
  {
    id: "a1-basic-road-words",
    level: "A1",
    icon: "🚦",
    title: "27) Basic road and traffic words",
    uzTitle: "Yo'l va harakatga oid asosiy so'zlar",
    words: [
      { en: "traffic lights", uz: "svetofor / yo'l chiroqlari" },
      { en: "bridge", uz: "ko'prik" },
      { en: "accident", uz: "baxtsiz hodisa / avariya" },
      { en: "road", uz: "yo'l / avtomobil yo'li" },
      { en: "street", uz: "ko'cha" },
      { en: "cross the road", uz: "yo'ldan o'tmoq / kesib o'tmoq" }
    ]
  },
  {
    id: "a1-basic-signs-and-warnings",
    level: "A1",
    icon: "🚫",
    title: "28) Basic signs and warnings",
    uzTitle: "Eng asosiy belgi va ogohlantirishlar",
    words: [
      { en: "no parking", uz: "to'xtash yoki mashina qo'yish taqiqlangan" },
      { en: "no entry", uz: "kirish taqiqlangan" },
      { en: "no exit", uz: "chiqish mumkin emas / bu yer chiqish yo'li emas" },
      { en: "out of order", uz: "ishlamayapti / nosoz (apparat, lift, telefon haqida)" },
      { en: "fragile", uz: "mo'rt / sinuvchan (ehtiyotlab olib yurish kerak)" },
      { en: "push / pull", uz: "itaring (push) / torting (pull — eshiklarda)" }
    ]
  },
  {
    id: "a1-basic-school-and-subjects",
    level: "A1",
    icon: "✏️",
    title: "29) Basic school words and subjects",
    uzTitle: "Maktab va asosiy fanlar",
    words: [
      { en: "pupils", uz: "o'quvchilar (maktab o'quvchilari)" },
      { en: "study", uz: "o'qimoq / o'rganmoq" },
      { en: "wear", uz: "kiymoq (masalan: wear a school uniform)" },
      { en: "dress", uz: "kiyinmoq (masalan: dress smartly)" },

      // A1 school subjects (A1 maktab fanlari)
      { en: "maths", uz: "matematika" },
      { en: "english", uz: "ingliz tili" },
      { en: "science", uz: "tabiiy fanlar" },
      { en: "history", uz: "tarix" },
      { en: "art", uz: "tasviriy san'at / rasm" },
      { en: "music", uz: "musiqa" }
    ]
  },
  {
    id: "a1-basic-study-and-exam-words",
    level: "A1",
    icon: "🔤",
    title: "30) Basic study and exam words",
    uzTitle: "O'qish va imtihonga oid asosiy so'zlar",
    words: [
      { en: "alphabet", uz: "alifbo" },
      { en: "basic", uz: "asosiy / boshlang'ich" },
      { en: "pass", uz: "imtihondan o'tmoq" },
      { en: "fail", uz: "imtihondan yiqilmoq" },
      { en: "mark", uz: "baho / ball (imtihon yoki vazifa uchun)" },
      { en: "grammar", uz: "grammatika" }
    ]
  },
  {
    id: "a1-basic-university-words",
    level: "A1",
    icon: "📖",
    title: "31) Basic university and study words",
    uzTitle: "Universitet va o'qishga oid asosiy so'zlar",
    words: [
      { en: "university", uz: "universitet / oliy o'quv yurti" },
      { en: "science", uz: "fan / tabiiy fanlar" },
      { en: "art", uz: "san'at / tasviriy san'at" },
      { en: "library", uz: "kutubxona" },
      { en: "essay", uz: "insho / esse" },
      { en: "student", uz: "talaba / o'quvchi" },
      { en: "professor", uz: "professor" }
    ]
  },
  {
    id: "a1-basic-jobs",
    level: "A1",
    icon: "👮",
    title: "32) Basic jobs and simple actions",
    uzTitle: "Eng asosiy kasblar va sodda harakatlar",
    words: [
      { en: "police officer", uz: "politsiya xodimi" },
      { en: "pilot", uz: "uchuvchi / pilot" },
      { en: "doctor", uz: "shifokor" },
      { en: "nurse", uz: "hamshira" },
      { en: "teacher", uz: "o'qituvchi" },
      { en: "farmer", uz: "fermer / dehqon" },
      { en: "driver", uz: "haydovchi" },
      { en: "fix", uz: "tuzatmoq / to'g'rilamoq" }
    ]
  },
  {
    id: "a1-basic-work-words",
    level: "A1",
    icon: "🏢",
    title: "33) Basic work words",
    uzTitle: "Ishga oid eng asosiy so'zlar",
    words: [
      { en: "work", uz: "ish / ishlamoq" },
      { en: "job", uz: "ish / kasb / lavozim" },
      { en: "office", uz: "ofis / idora" },
      { en: "company", uz: "kompaniya / firma" },
      { en: "start", uz: "boshlamoq" },
      { en: "hours", uz: "soatlar (masalan: working hours — ish soatlari)" },
      { en: "holiday", uz: "ta'til / dam olish kuni" }
    ]
  },
  {
    id: "a1-basic-career-and-work-status",
    level: "A1",
    icon: "🗓️",
    title: "34) Basic work status and career words",
    uzTitle: "Ish holati va karyeraga oid asosiy so'zlar",
    words: [
      { en: "have a job", uz: "ishga ega bo'lmoq / ishlamoq" },
      { en: "full time", uz: "to'liq stavkada / to'liq ish kunida" },
      { en: "part time", uz: "yarim stavkada / to'liq bo'lmagan ish vaqtida" },
      { en: "abroad", uz: "chet elda / xorijda" },
      { en: "unemployed", uz: "ishsiz" },
      { en: "retired", uz: "nafaqaga chiqqan / pensioner" },
      { en: "successful", uz: "muvaffaqiyatli / omadli" }
    ]
  },
  {
    id: "a1-basic-office-words",
    level: "A1",
    icon: "📎",
    title: "35) Basic office words",
    uzTitle: "Ofisga oid eng asosiy so'zlar",
    words: [
      { en: "diary", uz: "kundalik daftar / reja daftarchasi" },
      { en: "file", uz: "papka / hujjatlar jildi (yoki kompyuter fayli)" },
      { en: "rubbish bin", uz: "axlat qutisi (BrE: rubbish bin, AmE: trash can)" },
      { en: "type", uz: "klaviaturada yozmoq / matn termoq" },
      { en: "desk", uz: "ish stoli / yozuv stoli" },
      { en: "printer", uz: "printer / chop etish qurilmasi" },
      { en: "meeting", uz: "majlis / ish uchrashuvi" }
    ]
  },
  {
    id: "a1-basic-company-words",
    level: "A1",
    icon: "🤝",
    title: "36) Basic company and business words",
    uzTitle: "Kompaniya va biznesga oid asosiy so'zlar ",
    words: [
      { en: "company", uz: "kompaniya / shirkat" },
      { en: "daily", uz: "har kungi / kundalik" },
      { en: "contact", uz: "bog'lanmoq / aloqaga chiqmoq (yoki aloqa ma'lumoti)" },
      { en: "customer", uz: "xaridor / mijoz" },
      { en: "team", uz: "jamoa / guruh" },
      { en: "sell", uz: "sotmoq" }
    ]
  },
  {
    id: "a1-basic-sales-and-numbers",
    level: "A1",
    icon: "🏷️",
    title: "37) Basic sales and money movement",
    uzTitle: "Sotuv va narx o'zgarishiga oid asosiy so'zlar",
    words: [
      { en: "sale", uz: "sotuv / savdo (yoki chegirma)" },
      { en: "go up", uz: "ko'tarilmoq / oshmoq" },
      { en: "go down", uz: "tushmoq / pasaymoq" },
      { en: "from ... to", uz: "...dan ...gacha (masalan: from 10 to 15)" },
      { en: "bank", uz: "bank" },
      { en: "price", uz: "narx" }
    ]
  },
  {
    id: "a1-basic-sports-and-actions",
    level: "A1",
    icon: "⚽",
    title: "38) Basic sports, equipment & actions",
    uzTitle: "Sport, jihozlar va asosiy harakatlar",
    words: [
      { en: "football", uz: "futbol" },
      { en: "footballer", uz: "futbolchi" },
      { en: "swimming", uz: "suzish" },
      { en: "swimmer", uz: "suzuvchi" },
      { en: "swimming costume", uz: "cho'milish kiyimi / suzish kiyimi (BrE)" },
      { en: "basketball", uz: "basketbol" },
      { en: "basketball player", uz: "basketbolchi" },
      { en: "golf", uz: "golf" },
      { en: "golfer", uz: "golfchi" },
      { en: "boxing", uz: "boks" },
      { en: "boxer", uz: "bokschi" },
      { en: "net", uz: "to'r / setka (darvoza yoki tennis to'ri)" },
      { en: "run", uz: "yugurmoq" },
      { en: "jump", uz: "sakramoq" },
      { en: "play", uz: "o'ynamoq (sport yoki o'yin)" },
      { en: "exercise", uz: "jismoniy mashq / mashq qilmoq" }
    ]
  },
  {
    id: "a1-basic-competition-words",
    level: "A1",
    icon: "🎯",
    title: "39) Basic game and score words",
    uzTitle: "O'yin va hisobga oid asosiy so'zlar",
    words: [
      { en: "win", uz: "yutmoq / g'alaba qozonmoq (o'yin yoki sovrinni)" },
      { en: "lose", uz: "yutqazmoq / mag'lub bo'lmoq" },
      { en: "team", uz: "jamoa / komanda" },
      { en: "score", uz: "hisob / ochko (yoki gol/ochko olmoq)" },
      { en: "winner", uz: "g'olib" },
      { en: "player", uz: "o'yinchi" }
    ]
  },
  {
    id: "a1-basic-books-and-films",
    level: "A1",
    icon: "🍿",
    title: "40) Basic book and film words",
    uzTitle: "Kitob va filmga oid asosiy so'zlar",
    words: [
      { en: "actor", uz: "aktyor" },
      { en: "star", uz: "kino yoki musiqa yulduzi" },
      { en: "comedy", uz: "komediya / kulgili film yoki spektakl" },
      { en: "story", uz: "hikoya / voqea" },
      { en: "character", uz: "qahramon / personaj (kitob yoki filmda)" },
      { en: "cinema", uz: "kinoteatr" }
    ]
  },
  {
    id: "a1-basic-music-words",
    level: "A1",
    icon: "🎵",
    title: "41) Basic music words",
    uzTitle: "Musiqaga oid eng asosiy so'zlar",
    words: [
      { en: "pop music", uz: "pop musiqa / ommabop zamonaviy musiqa" },
      { en: "classical music", uz: "klassik / mumtoz musiqa" },
      { en: "piano", uz: "pianino / fortepiano" },
      { en: "guitar", uz: "gitara" },
      { en: "drums", uz: "barabanlar / zarbli cholg'ular (birlikda: drum)" },
      { en: "band", uz: "musiqiy guruh (ayniqsa rok yoki pop guruh)" },
      { en: "group", uz: "guruh / musiqiy jamoa" },
      { en: "singer", uz: "xonanda / qo'shiqchi" },
      { en: "song", uz: "qo'shiq / ashula" }
    ]
  },
  {
    id: "a1-basic-special-event-words",
    level: "A1",
    icon: "🎉",
    title: "42) Basic festival and holiday words",
    uzTitle: "Bayram va tadbirga oid asosiy so'zlar",
    words: [
      { en: "festival", uz: "festival / bayram sayli" },
      { en: "fireworks", uz: "mushakbozlik / salyut" },
      { en: "popular", uz: "mashhur / ko'pchilikka yoqadigan" },
      { en: "all over", uz: "hamma joyda / butun bo'ylab (masalan: all over the country)" },
      { en: "celebrate", uz: "nishonlamoq / bayram qilmoq" },
      { en: "party", uz: "ziyofat / bayram kechasi" }
    ]
  },
  {
    id: "a1-basic-travel-booking-words",
    level: "A1",
    icon: "🏨",
    title: "43) Basic hotel and holiday words",
    uzTitle: "Mehmonxona va sayohatga oid asosiy so'zlar",
    words: [
      { en: "hotel", uz: "mehmonxona" },
      { en: "holiday", uz: "ta'til / sayohat" },
      { en: "book", uz: "band qilmoq / oldindan buyurtma bermoq" },
      { en: "single room", uz: "bir kishilik xona" },
      { en: "double room", uz: "ikki kishilik xona" },
      { en: "ticket", uz: "chipta / bilet" },
      { en: "passport", uz: "pasport" }
    ]
  },
  {
    id: "a1-basic-air-travel-words",
    level: "A1",
    icon: "✈️",
    title: "44) Basic airport and plane words",
    uzTitle: "Aeroport va samolyotga oid asosiy so'zlar",
    words: [
      { en: "aircraft", uz: "samolyot / havo kemasi (plane so'zining rasmiyroq shakli)" },
      { en: "flight", uz: "parvoz / avia reys" },
      { en: "passenger", uz: "yo'lovchi" },
      { en: "luggage", uz: "yuk / bagaj" },
      { en: "suitcase", uz: "chamadon" },
      { en: "gate", uz: "chiqish darvozasi / samolyotga chiqish eshigi (masalan: Gate 12)" },
      { en: "pay", uz: "to'lamoq / pul to'lamoq" }
    ]
  },
  {
    id: "a1-basic-hotel-and-restaurant-words",
    level: "A1",
    icon: "🏨",
    title: "45) Basic hotel and restaurant words",
    uzTitle: "Mehmonxona va restoranga oid asosiy so'zlar",
    words: [
      { en: "hotel", uz: "mehmonxona" },
      { en: "restaurant", uz: "restoran" },
      { en: "room", uz: "xona" },
      { en: "table", uz: "stol" },
      { en: "key", uz: "kalit" },
      { en: "breakfast", uz: "nonushta" },
      { en: "dinner", uz: "kechki ovqat" }
    ]
  },
  {
    id: "a1-basic-cafe-words",
    level: "A1",
    icon: "🧁",
    title: "46) Basic cafe words",
    uzTitle: "Kafega oid eng asosiy so'zlar",
    words: [
      { en: "cafe", uz: "kafe / qahvaxona" },
      { en: "hot chocolate", uz: "issiq shokolad" },
      { en: "milkshake", uz: "sutli kokteyl (muzqaymoq va sutli ichimlik)" },
      { en: "sandwich", uz: "sendvich / buterbrod" },
      { en: "cake", uz: "tort / pirojniy" },
      { en: "napkin", uz: "salfetka / qo'l artadigan qog'oz yoki mato" },
      { en: "tray", uz: "patnis (ovqat va ichimliklarni ko'tarib olib borish uchun)" }
    ]
  },
  {
    id: "a1-basic-sightseeing-words",
    level: "A1",
    icon: "🏰",
    title: "47) Basic sightseeing and city place words",
    uzTitle: "Sayohat va shahar joylariga oid asosiy so'zlar",
    words: [
      { en: "palace", uz: "saroy / qasr" },
      { en: "castle", uz: "qal'a / qo'rg'on" },
      { en: "mosque", uz: "masjid" },
      { en: "market", uz: "bozor" },
      { en: "place", uz: "joy / maskan" },
      { en: "go out", uz: "aylangani chiqmoq / tashqariga chiqmoq" },
      { en: "take photos", uz: "suratga olmoq / rasmga tushirmoq" }
    ]
  },
  {
    id: "a1-basic-sea-and-beach-words",
    level: "A1",
    icon: "☀️",
    title: "48) Basic sea and beach words",
    uzTitle: "Dengiz va plyajga oid asosiy so'zlar",
    words: [
      { en: "beach", uz: "plyaj / dengiz bo'yidagi dam olish sohili" },
      { en: "sand", uz: "qum" },
      { en: "wave", uz: "to'lqin" },
      { en: "rock", uz: "tosh / katta qoya toshi" },
      { en: "sunshine", uz: "quyosh nuri / oftobli havo" },
      { en: "spend", uz: "vaqt o'tkazmoq (masalan: spend a week by the sea)" },
      { en: "towel", uz: "sochiq / plyaj sochig'i" }
    ]
  },
  {
    id: "a1-basic-news-and-tv-words",
    level: "A1",
    icon: "📺",
    title: "49) Basic newspaper and television words",
    uzTitle: "Gazeta va televideniyega oid asosiy so'zlar",
    words: [
      { en: "paper", uz: "gazeta (newspaper so'zining qisqa shakli)" },
      { en: "daily", uz: "har kungi / kundalik (har kuni chiqadigan gazeta)" },
      { en: "weekly", uz: "haftalik / har haftada chiqadigan" },
      { en: "monthly", uz: "oylik / har oyda chiqadigan" },
      { en: "the news", uz: "yangiliklar / axborot dasturi" },
      { en: "channel", uz: "telekanal" },
      { en: "TV programme", uz: "teledastur / ko'rsatuv" }
    ]
  },
  {
    id: "a1-basic-phoning-and-texting-words",
    level: "A1",
    icon: "📱",
    title: "50) Basic phoning and texting words",
    uzTitle: "Telefon va SMSga oid eng asosiy so'zlar",
    words: [
      { en: "phone", uz: "telefon / qo'ng'iroq qilmoq" },
      { en: "mobile number", uz: "mobil telefon raqami" },
      { en: "home phone number", uz: "uy telefoni raqami" },
      { en: "text", uz: "SMS yozmoq yoki matnli xabar" },
      { en: "texting", uz: "SMS yozish / matnli xabar almashish" },
      { en: "ring", uz: "jiringlamoq yoki telefon qilmoq" },
      { en: "on the phone", uz: "telefonda / telefon orqali gaplashayotgan holatda" }
    ]
  },
  {
    id: "a1-basic-computer-words",
    level: "A1",
    icon: "⌨️",
    title: "51) Basic computer words",
    uzTitle: "Kompyuterga oid eng asosiy so'zlar",
    words: [
      { en: "PC", uz: "shaxsiy kompyuter" },
      { en: "laptop", uz: "noutbuk / ko'chma kompyuter" },
      { en: "screen", uz: "ekran / monitor" },
      { en: "keyboard", uz: "klaviatura" },
      { en: "mouse", uz: "kompyuter sichqonchasi" },
      { en: "printer", uz: "printer" },
      { en: "file", uz: "fayl" },
      { en: "document", uz: "hujjat" },
      { en: "save", uz: "saqlamoq (faylni xotiraga)" },
      { en: "print", uz: "chop etmoq / qog'ozga chiqarmoq" },
      { en: "switch on", uz: "yoqmoq (kompyuter yoki qurilmani)" },
      { en: "password", uz: "parol / maxfiy kalit so'z" }
    ]
  },
  {
    id: "a1-basic-email-and-internet-words",
    level: "A1",
    icon: "📧",
    title: "52) Basic email and internet words",
    uzTitle: "Elektron pochta va internetga oid asosiy so'zlar",
    words: [
      { en: "check your email", uz: "elektron pochtani tekshirmoq" },
      { en: "delete", uz: "o'chirmoq / yo'q qilmoq (xat yoki faylni)" },
      { en: "website", uz: "veb-sayt" },
      { en: "link", uz: "havola / boshqa sahifaga o'tkazuvchi bosma manzil" },
      { en: "click", uz: "bosmoq / sichqoncha yoki ekranda bitta bosish" },
      { en: "search", uz: "qidirmoq / qidiruv" },
      { en: "download", uz: "yuklab olmoq (internetdan qurilmaga)" },
      { en: "upload", uz: "yuklamoq / internetga joylamoq (fayl yoki rasmni)" },
      { en: "post", uz: "post qoldirmoq / sayt yoki tarmoqqa yozuv joylamoq" }
    ]
  },
  {
    id: "a1-basic-politics-words",
    level: "A1",
    icon: "⚖️",
    title: "53) Basic politics and government words",
    uzTitle: "Siyosat va davlat boshqaruviga oid asosiy so'zlar",
    words: [
      { en: "government", uz: "hukumat" },
      { en: "leader", uz: "rahbar / yetakchi" },
      { en: "vote for", uz: "...ga ovoz bermoq (nomzod yoki partiyani qo'llab-quvvatlab)" },
      { en: "believe", uz: "ishonmoq / deb hisoblamoq" },
      { en: "president", uz: "prezident" },
      { en: "law", uz: "qonun" },
      { en: "citizen", uz: "fuqaro" }
    ]
  },
  {
    id: "a1-basic-climate-and-nature-care-words",
    level: "A1",
    icon: "🌱",
    title: "54) Basic climate change and nature care words",
    uzTitle: "Iqlim o'zgarishi va tabiatni asrashga oid asosiy so'zlar",
    words: [
      { en: "climate change", uz: "iqlim o'zgarishi" },
      { en: "flood", uz: "suv toshqini / sel" },
      { en: "plant trees", uz: "daraxt ekmoq" },
      { en: "switch off", uz: "o'chirmoq (chiroq, televizor yoki elektr jihozni)" },
      { en: "tap", uz: "jo'mrak / suv krani" },
      { en: "throw away", uz: "tashlab yubormoq / axlatga otmoq" }
    ]
  },
  {
    id: "a1-basic-war-and-army-words",
    level: "A1",
    icon: "🪖",
    title: "55) Basic war and army words",
    uzTitle: "Urush va armiyaga oid asosiy so'zlar",
    words: [
      { en: "war", uz: "urush" },
      { en: "army", uz: "armiya / qurolli kuchlar" },
      { en: "soldier", uz: "askar" },
      { en: "fight", uz: "jang qilmoq / urushmoq" },
      { en: "kill", uz: "o'ldirmoq" },
      { en: "die", uz: "vafot etmoq / halok bo'lmoq" },
      { en: "peace", uz: "tinchlik" }
    ]
  },
  {
    id: "a1-basic-time-words",
    level: "A1",
    icon: "⌚",
    title: "56) Basic time words and units",
    uzTitle: "Vaqtga oid asosiy so'zlar va birliklar",
    words: [
      { en: "time", uz: "vaqt / payt" },
      { en: "second", uz: "soniya" },
      { en: "minute", uz: "daqiqa / minut" },
      { en: "hour", uz: "soat (60 daqiqa)" },
      { en: "for", uz: "davomida (vaqt miqdori bilan, masalan: for two hours)" },
      { en: "until", uz: "...gacha / qadar (masalan: until 6 o'clock)" },
      { en: "one day", uz: "bir kuni / kelajakda yoki o'tmishda bir kun" }
    ]
  },
  {
    id: "a1-basic-large-numbers-and-dates",
    level: "A1",
    icon: "🔢",
    title: "57) Large numbers, ordinal numbers & dates",
    uzTitle: "Katta sonlar, tartib sonlar va sanalar",
    words: [
      { en: "hundred", uz: "yuz (100)" },
      { en: "thousand", uz: "ming (1,000)" },
      { en: "ten thousand", uz: "million (10,000)" },
      { en: "million", uz: "million (1,000,000)" },
      { en: "billion", uz: "milliard (1,000,000,000)" },
      { en: "fourth", uz: "to'rtinchi (4th)" },
      { en: "seventh", uz: "yettinchi (7th)" },
      { en: "4 June / June 4th / the fourth of June", uz: "to'rtinchi iyun (sanani yozish va aytish usullari)" },
      { en: "21 May / May 21st", uz: "yigirma birinchi may (sanani yozish usullari)" }
    ]
  },
  {
    id: "a1-basic-size-and-distance-words",
    level: "A1",
    icon: "📦",
    title: "58) Basic size, thickness and distance words",
    uzTitle: "Hajm, qalinlik va masofaga oid asosiy so'zlar",
    words: [
      { en: "tall", uz: "baland bo'yli / uzun (odam, daraxt yoki bino haqida)" },
      { en: "high", uz: "baland / yuqori (tog', devor yoki narx haqida)" },
      { en: "wide", uz: "keng / enli" },
      { en: "narrow", uz: "tor / ensiz" },
      { en: "thick", uz: "qalin (kitob, devor yoki kiyim haqida)" },
      { en: "thin", uz: "yupqa / ingichka (yoki ozg'in)" },
      { en: "away", uz: "uzoqda / narida (masalan: two miles away)" },
      { en: "nearest", uz: "eng yaqin (masalan: the nearest station)" }
    ]
  },
  {
    id: "a1-basic-materials-shapes-and-colours",
    level: "A1",
    icon: "🔷",
    title: "59) Basic materials, shapes and colour words",
    uzTitle: "Asosiy materiallar, shakllar va ranglarga oid so'zlar",
    words: [
      { en: "wood", uz: "yog'och / taxta" },
      { en: "paper", uz: "qog'oz" },
      { en: "plastic", uz: "plastmassa / plastik" },
      { en: "metal", uz: "metall / temir" },
      { en: "glass", uz: "shisha / oyna" },
      { en: "circle", uz: "doira / aylana" },
      { en: "square", uz: "kvadrat / to'rtburchak (yoki kvadrat shaklidagi)" },
      { en: "star", uz: "yulduz / yulduzcha shakli" },
      { en: "heart", uz: "yurak / yurakcha shakli" },
      { en: "round", uz: "yumaloq / doira shaklidagi" },
      { en: "toy", uz: "o'yinchoq" },
      { en: "colour", uz: "rang / tus" }
    ]
  },
  {
    id: "a1-basic-containers-and-quantities",
    level: "A1",
    icon: "🛍️",
    title: "60) Basic containers and quantity phrases",
    uzTitle: "Eng asosiy idishlar va miqdor birikmalari",
    words: [
      { en: "a bag of", uz: "bir xalta / bir paket ... (olma, shakar yoki guruch)" },
      { en: "a bottle of", uz: "bir shisha / bir butilka ... (suv, sut yoki yog')" },
      { en: "a box of", uz: "bir quti ... (shokolad, gugurt yoki o'yinchoq)" },
      { en: "a piece of", uz: "bir bo'lak / bir parcha ... (tort, qog'oz yoki pishloq)" },
      { en: "a pair of", uz: "bir juft ... (oyoq kiyim, paypoq yoki ko'zoynak)" },
      { en: "a cup of", uz: "bir finjon / bir chashka ... (choy yoki qahva)" },
      { en: "a glass of", uz: "bir stakan ... (suv yoki sharbat)" }
    ]
  },
  {
    id: "a1-basic-apologies-and-thanks",
    level: "A1",
    icon: "🤝",
    title: "61) Basic apologies and thanks phrases",
    uzTitle: "Kechirim so'rash va minnatdorchilikka oid asosiy iboralar",
    words: [
      { en: "sorry", uz: "kechirasiz / afsusdaman" },
      { en: "OK", uz: "yaxshi / ma'qul / hammasi joyida" },
      { en: "all right", uz: "yaxshi / zarari yo'q / hammasi tuzuk" },
      { en: "excuse me", uz: "kechirasiz / bir daqiqaga (o'tib ketishda yoki gap boshlashda)" },
      { en: "do not worry", uz: "xavotir olmang / tashvishlanmang" },
      { en: "thanks", uz: "rahmat / tashakkur" },
      { en: "thank", uz: "minnatdorchilik bildirmoq / rahmat aytmoq" },
      { en: "no problem", uz: "muammo emas / bemalol" }
    ]
  },
  {
    id: "a1-basic-requests-and-suggestions",
    level: "A1",
    icon: "🙋",
    title: "62) Basic requests and suggestions phrases",
    uzTitle: "Iltimos va taklifga oid eng asosiy iboralar",
    words: [
      { en: "Could you", uz: "...qila olasizmi? (muloyim iltimos)" },
      { en: "sure", uz: "albatta / bemalol" },
      { en: "of course", uz: "albatta / shubhasiz" },
      { en: "shall we", uz: "qilaylikmi? / yurishaylikmi? (birgalikda ish qilishga taklif)" },
      { en: "how about", uz: "...bo'lsa-chi? / ...haqida nima deysiz? (taklif kiritish)" },
      { en: "great idea", uz: "ajoyib g'oya / zo'r fikr" }
    ]
  },
  {
    id: "a1-basic-opinion-phrases",
    level: "A1",
    icon: "💡",
    title: "63) Basic opinion and agreement words",
    uzTitle: "Fikr bildirishga oid eng asosiy so'z va iboralar",
    words: [
      { en: "What do you think of", uz: "...haqida nima deb o'ylaysiz? / sizga qanday tuyuldi?" },
      { en: "What do you think about", uz: "...to'g'risida fikringiz qanday?" },
      { en: "I think", uz: "menimcha / men o'ylaymanki" },
      { en: "say", uz: "aytmoq / ta'kidlamoq (masalan: The article says...)" },
      { en: "at all", uz: "umuman / sira (inkor gaplarda, masalan: I do not agree at all)" }
    ]
  },
  {
    id: "a1-basic-likes-dislikes-and-preferences",
    level: "A1",
    icon: "❤️",
    title: "64) Basic likes, dislikes and preference words",
    uzTitle: "Yoqtirish, yoqtirmaslik va afzal ko'rishga oid asosiy so'zlar",
    words: [
      { en: "I love", uz: "men ...ni juda yaxshi ko'raman" },
      { en: "hate", uz: "yomon ko'rmoq / nafratlanmoq" },
      { en: "prefer", uz: "afzal ko'rmoq / ustun qo'ymoq" },
      { en: "interested in", uz: "...ga qiziquvchi / ...ga qiziqmoq" },
      { en: "really", uz: "haqiqatan ham / juda" },
      { en: "at all", uz: "umuman / sira" }
    ]
  },
  {
    id: "a1-basic-greetings-and-farewells",
    level: "A1",
    icon: "👋",
    title: "65) Basic greetings, farewells and polite words",
    uzTitle: "Salomlashish, xayrlashish va xushmuomalalikka oid asosiy iboralar",
    words: [
      { en: "Hello, nice to meet you", uz: "Salom, tanishganimdan xursandman" },
      { en: "goodbye", uz: "xayr / alvido" },
      { en: "bye", uz: "xayr (qisqa va norasmiy)" },
      { en: "see you", uz: "ko'rishguncha" },
      { en: "good luck", uz: "omad yor bo'lsin / omad tilayman" },
      { en: "excuse me", uz: "kechirasiz / uzr (yo'l so'rash yoki o'tib ketish uchun)" },
      { en: "once", uz: "bir marta" },
      { en: "twice", uz: "ikki marta" }
    ]
  },
  /*---------------------------------------------a-1-end------------------------------------------------*/
  /*---------------------------------------------a-2-start------------------------------------------------*/
  {
    id: "a2-birth-marriage-and-death",
    level: "A2",
    icon: "🕊️",
    title: "1) Birth, marriage and death",
    uzTitle: "Tug'ilish, nikoh va o'lim",
    words: [
      { en: "birth", uz: "tug'ilish" },
      { en: "be born", uz: "tug'ilmoq" },
      { en: "birthday", uz: "tug'ilgan kun" },
      { en: "pregnant", uz: "homilador" },
      { en: "give birth", uz: "farzand ko'rmoq / tug'moq" },
      { en: "single", uz: "turmush qurmagan / bo'ydoq" },
      { en: "get engaged / engaged", uz: "unashtirilmoq / unashtirilgan" },
      { en: "marriage", uz: "nikoh / turmush qurish" },
      { en: "get married / married", uz: "turmush qurmoq / turmush qurgan" },
      { en: "wedding", uz: "to'y / nikoh marosimi" },
      { en: "bride", uz: "kelin" },
      { en: "groom", uz: "kuyov" },
      { en: "honeymoon", uz: "asal oyi" },
      { en: "get separated / separated", uz: "alohida yashamoq / ajrashgan (rasmiy emas)" },
      { en: "get divorced / divorced", uz: "ajrashmoq / ajrashgan (rasmiy)" },
      { en: "widowed", uz: "beva qolgan (umr yo'ldoshi vafot etgan)" },
      { en: "widow / widower", uz: "beva ayol / beva erkak" },
      { en: "ill", uz: "kasal / betob" },
      { en: "die", uz: "vafot etmoq / o'lmoq" },
      { en: "death", uz: "o'lim / vafot" },
      { en: "dead", uz: "vafot etgan / o'lgan" },
      { en: "funeral", uz: "dafn marosimi / janoza" },
      { en: "grave / cemetery", uz: "qabr / qabriston" }
    ]
  },
  {
    id: "a2-health-and-illness",
    level: "A2",
    icon: "🩺",
    title: "2) Health and illness",
    uzTitle: "Salomatlik va kasalliklar",
    words: [
      { en: "headache", uz: "bosh og'rig'i" },
      { en: "toothache", uz: "tish og'rig'i" },
      { en: "backache", uz: "bel og'rig'i" },
      { en: "sore throat", uz: "tomoq og'rig'i / tomoq achishishi" },
      { en: "feel sick", uz: "ko'ngli aynimoq yoki o'zini yomon his qilmoq" },
      { en: "stomach ache", uz: "oshqozon / qorin og'rig'i" },
      { en: "sore throat", uz: "tomoq og'rig'i" },
      { en: "cough", uz: "yo'tal / yo'talmoq" },
      { en: "sneeze", uz: "aksirmoq / aksirish" },
      { en: "cold", uz: "shamollash" },
      { en: "flu", uz: "gripp" },
      { en: "hay fever", uz: "gul changidan allergiya (pollinoz)" },
      { en: "asthma", uz: "astma / nafas qisishi" },
      { en: "malaria", uz: "bezgak (malyariya)" },
      { en: "cholera", uz: "vabo" },
      { en: "cancer", uz: "saraton" },
      { en: "heart attack", uz: "yurak xuruji / infarkt" },
      { en: "doctor", uz: "shifokor" },
      { en: "dentist", uz: "tish shifokori / stomatolog" },
      { en: "hospital", uz: "shifoxona" },
      { en: "medicine", uz: "dori / dori-darmon" },
      { en: "get better / recover", uz: "tuzalmoq / sog'aymoq" },
      { en: "healthy", uz: "sog'lom" },
      { en: "diet", uz: "parhez / ovqatlanish tartibi" },
      { en: "exercise", uz: "jismoniy mashq / mashq qilmoq" },
      { en: "stress", uz: "stress / asabiylashish" },
      { en: "painful", uz: "og'riqli / og'riq beradigan" },
      { en: "relax", uz: "dam olmoq / bo'shashmoq" },
      { en: "rest", uz: "dam olish / hordiq chiqarmoq" },
      { en: "tablet", uz: "tabletka / hapdori" },
      { en: "pill", uz: "dori tabletkasi / hap (ko'proq so'zlashuvda)" },
      { en: "bandage", uz: "bint / bog'lam (jarohatni bog'lash uchun)" },
      { en: "operation", uz: "operatsiya / jarrohlik amaliyoti" }
    ]
  },
  {
    id: "a2-conversations",
    level: "A2",
    icon: "💬",
    title: "3) Conversations",
    uzTitle: "Suhbatlar",
    words: [
      // Discourse markers and useful words (Nutq bog'lovchilari va foydali so'zlar)
      { en: "actually", uz: "aslida / ochig'ini aytganda" },
      { en: "really", uz: "rostdanmi? / haqiqatan ham" },
      { en: "else", uz: "boshqa / yana (something else, anyone else)" },
      { en: "around", uz: "taxminan / atrofida" },
      { en: "anyway", uz: "har holda / baribir" },

      // Suggestions and preferences (Taklif bildirish va tanlov)
      { en: "why don't we ...?", uz: "... qilsak-chi? / nega ...maymiz?" },
      { en: "let's ...", uz: "keling ... / ...aylik" },
      { en: "how about ...?", uz: "... haqida nima deysiz? / ...chi?" },
      { en: "what about ...?", uz: "...-chi? / ... haqida-chi?" },
      { en: "I don't mind", uz: "menga farqi yo'q / mayli" },
      { en: "It's up to you", uz: "o'zingiz bilasiz / sizga bog'liq" },

      // Reactions: sympathy, comfort and praise (Munosabat: achinish, taskin va maqtov)
      { en: "oh dear", uz: "voy bechora / voy-ey (achinish yoki hayrat)" },
      { en: "what a pity", uz: "qanday achinarli / attang" },
      { en: "it doesn't matter", uz: "hechqisi yo'q / ahamiyati yo'q" },
      { en: "never mind", uz: "hechqisi yo'q / xavotir olmang" },
      { en: "well done", uz: "barakalla / ofarin" },

      // Warnings and urgency (Ogohlantirish va shoshilish)
      { en: "hurry up", uz: "shoshiling / tezroq bo'ling" },
      { en: "look out", uz: "ehtiyot bo'ling / qarang (xavfdan ogohlantirish)" },
      { en: "be careful", uz: "ehtiyot bo'ling / diqqat qiling" },

      // Agreement and disagreement (Rozilik va norozilik)
      { en: "I agree", uz: "qo'shilaman / fikringizga qo'shilaman" },
      { en: "I don't agree", uz: "qo'shilmayman / fikringizga qo'shilmayman" },
      { en: "absolutely", uz: "mutlaqo to'g'ri / albatta" },
      { en: "of course", uz: "albatta / tabiiyki" }
    ]
  },
  {
    id: "a2-jobs",
    level: "A2",
    icon: "💼",
    title: "4) Jobs",
    uzTitle: "Kasblar",
    words: [
      // Healthcare and education (Tibbiyot va ta'lim)
      { en: "doctor", uz: "shifokor" },
      { en: "nurse", uz: "hamshira" },
      { en: "teacher", uz: "o'qituvchi" },
      { en: "librarian", uz: "kutubxonachi" },

      // Office, finance and technology (Ofis, moliya va texnologiya)
      { en: "engineer", uz: "muhandis" },
      { en: "secretary", uz: "kotib / kotiba" },
      { en: "bank clerk", uz: "bank xodimi" },
      { en: "receptionist", uz: "qabulxona xodimi / administrator" },

      // Service, retail and hospitality (Xizmat ko'rsatish va savdo)
      { en: "shop assistant", uz: "sotuvchi / do'kon maslahatchisi" },
      { en: "hairdresser", uz: "sartarosh" },
      { en: "waiter / waitress", uz: "ofitsiant / ofitsiantka" },
      { en: "chef / cook", uz: "oshpaz" },

      // Public safety and transport (Jamoat xavfsizligi va transport)
      { en: "police officer", uz: "politsiya xodimi" },
      { en: "traffic warden", uz: "yo'l harakati nazoratchisi / parkovka nazoratchisi" },
      { en: "firefighter", uz: "o't o'chiruvchi" },
      { en: "driver", uz: "haydovchi" },

      // Trades and agriculture (Hunarmandchilik va qishloq xo'jaligi)
      { en: "mechanic", uz: "mexanik / avtochilangar" },
      { en: "builder", uz: "quruvchi" },
      { en: "farmer", uz: "fermer / dehqon" },

      // Useful job-related verbs and phrases (Kasbga oid muhim fe'l va iboralar)
      { en: "work as a ...", uz: "... bo'lib ishlamoq" },
      { en: "earn", uz: "pul ishlab topmoq" },
      { en: "unemployed", uz: "ishsiz" }
    ]
  },
  {
    id: "a2-at-school-and-university",
    level: "A2",
    icon: "🎓",
    title: "5) At school and university",
    uzTitle: "Maktab va universitetda",
    words: [
      // School and university subjects (O'quv fanlari)
      { en: "subject", uz: "o'quv fani" },
      { en: "English", uz: "ingliz tili" },
      { en: "maths", uz: "matematika" },
      { en: "history", uz: "tarix" },
      { en: "geography", uz: "geografiya" },
      { en: "biology", uz: "biologiya" },
      { en: "chemistry", uz: "kimyo" },
      { en: "physics", uz: "fizika" },
      { en: "ICT", uz: "axborot-kommunikatsiya texnologiyalari (informatika)" },
      { en: "modern languages", uz: "zamonaviy chet tillari" },
      { en: "art", uz: "tasviriy san'at" },
      { en: "music", uz: "musiqa" },
      { en: "PE", uz: "jismoniy tarbiya (Physical Education)" },

      // Classroom furniture and display equipment (Sinf jihozlari va doskalar)
      { en: "desk", uz: "parta / stol" },
      { en: "board", uz: "doska" },
      { en: "whiteboard", uz: "oq doska (marker bilan yoziladigan)" },
      { en: "board pen", uz: "doska markeri" },
      { en: "board rubber", uz: "doska o'chirgichi" },
      { en: "noticeboard", uz: "e'lonlar taxtasi" },
      { en: "drawing pin", uz: "knopka (qog'oz qadash uchun)" },
      { en: "OHP", uz: "kodoskop / proyektor (Overhead Projector)" },
      { en: "DVD player", uz: "DVD pleyer" },
      { en: "computer", uz: "kompyuter" },

      // Stationery and study materials (Kanselyariya va o'quv qurollari)
      { en: "pen", uz: "ruchka" },
      { en: "pencil", uz: "qalam" },
      { en: "rubber", uz: "o'chirgich" },
      { en: "ruler", uz: "chizg'ich" },
      { en: "pencil sharpener", uz: "qalam o'tkirlagich" },
      { en: "notebook", uz: "daftar / bloknot" },
      { en: "piece of paper", uz: "bir varaq qog'oz" },
      { en: "textbook", uz: "darslik" },

      // Learning process and academic milestones (O'qish jarayoni va o'quv bosqichlari)
      { en: "learn to read and write", uz: "o'qish va yozishni o'rganmoq" },
      { en: "study maths", uz: "matematikani o'qimoq / o'rganmoq" },
      { en: "teach maths", uz: "matematikadan dars bermoq" },
      { en: "do an English course", uz: "ingliz tili kursida o'qimoq" },
      { en: "take / do an exam", uz: "imtihon topshirmoq" },
      { en: "pass your exams", uz: "imtihonlardan muvaffaqiyatli o'tmoq" },
      { en: "fail your exams", uz: "imtihondan yiqilmoq / o'ta olmaslik" },
      { en: "go to university", uz: "universitetga o'qishga kirmoq / bormoq" },
      { en: "get a degree", uz: "daraja / diplom olmoq (bakalavr, magistr)" },

      // Useful A2 verbs and nouns for school/university (A2 uchun foydali so'zlar)
      { en: "homework", uz: "uy vazifasi" },
      { en: "lesson / class", uz: "dars" },
      { en: "grade / mark", uz: "baho" },
      { en: "revise", uz: "takrorlamoq (imtihonga tayyorlanishda)" }
    ]
  },
  {
    id: "a2-communications",
    level: "A2",
    icon: "📱",
    title: "6) Communications",
    uzTitle: "Aloqa va muloqot vositalari",
    words: [
      // Letters and post (Xatlar va pochta)
      { en: "letter", uz: "xat" },
      { en: "address", uz: "manzil" },
      { en: "date", uz: "sana" },
      { en: "envelope", uz: "konvert" },
      { en: "stamp", uz: "pochta markasi" },
      { en: "post", uz: "pochta / xat jo'natmoq" },
      { en: "letter box", uz: "pochta qutisi" },

      // Email and internet (Elektron pochta va internet)
      { en: "computer", uz: "kompyuter" },
      { en: "laptop", uz: "noutbuk" },
      { en: "screen", uz: "ekran" },
      { en: "keyboard", uz: "klaviatura" },
      { en: "mouse", uz: "kompyuter sichqonchasi" },
      { en: "memory stick", uz: "fleshka / xotira qurilmasi" },
      { en: "online", uz: "onlayn / internetga ulangan" },
      { en: "email", uz: "elektron pochta / elektron xat" },
      { en: "email address", uz: "elektron pochta manzili" },
      { en: "send an email", uz: "elektron xat yubormoq" },

      // Telephones and mobile devices (Telefonlar va mobil qurilmalar)
      { en: "telephone", uz: "telefon" },
      { en: "phone box", uz: "telefon budkasi" },
      { en: "mobile / mobile device", uz: "mobil telefon / mobil qurilma" },
      { en: "phone number", uz: "telefon raqami" },
      { en: "phone call", uz: "telefon qo'ng'irog'i" },
      { en: "call someone", uz: "kimgadir qo'ng'iroq qilmoq" },
      { en: "voicemail", uz: "ovozli pochta / ovozli xabar" },
      { en: "text / text message", uz: "SMS / matnli xabar" },
      { en: "send a text (message)", uz: "SMS / matnli xabar yubormoq" }
    ]
  },
  {
    id: "a2-your-phone",
    level: "A2",
    icon: "📲",
    title: "7) Your phone",
    uzTitle: "Telefoningiz",
    words: [
      // Parts of a phone and accessories (Telefon qismlari va aksessuarlar)
      { en: "screen", uz: "ekran" },
      { en: "camera", uz: "kamera" },
      { en: "power button", uz: "quvvat tugmasi / yoqish-o'chirish tugmasi" },
      { en: "volume button", uz: "ovoz balandligi tugmasi" },
      { en: "battery", uz: "batareya / quvvat" },
      { en: "charger", uz: "quvvatlagich / zaryadlovchi" },
      { en: "SIM card", uz: "SIM-karta" },
      { en: "phone case", uz: "telefon g'ilofi / chexol" },
      { en: "memory", uz: "xotira" },

      // Security and screen actions (Xavfsizlik va ekrandagi harakatlar)
      { en: "lock", uz: "qulflamoq / qulf" },
      { en: "PIN", uz: "PIN-kod" },
      { en: "unlock", uz: "qulfdan chiqarmoq" },
      { en: "swipe", uz: "ekranni surmoq / sirg'altirmoq" },
      { en: "tap", uz: "bosmoq / tegmoq (ekranga)" },

      // Apps, camera and messages (Ilovalar, kamera va xabarlar)
      { en: "app", uz: "ilova (dastur)" },
      { en: "download an app", uz: "ilova yuklab olmoq" },
      { en: "selfie", uz: "selfi" },
      { en: "take a selfie", uz: "selfi olmoq / rasmga tushmoq" },
      { en: "leave a voicemail", uz: "ovozli xabar qoldirmoq" },
      { en: "ring", uz: "jiringlamoq" },
      { en: "silent / vibrate", uz: "ovozsiz / vibratsiya rejimi" },

      // Managing data and battery (Ma'lumotlar va quvvat bilan ishlash)
      { en: "save", uz: "saqlamoq" },
      { en: "delete", uz: "o'chirmoq" },
      { en: "charge your phone", uz: "telefonni quvvatlantirmoq" },
      { en: "run out of battery", uz: "quvvati tugab qolmoq" }
    ]
  },
  {
    id: "a2-shops-and-shopping",
    level: "A2",
    icon: "🛍️",
    title: "8) Shops and shopping",
    uzTitle: "Do'konlar va xarid qilish",
    words: [
      // Types of shops (Do'kon turlari)
      { en: "shop", uz: "do'kon" },
      { en: "supermarket", uz: "supermarket" },
      { en: "department store", uz: "univermag / ko'p bo'limli savdo markazi" },
      { en: "butcher", uz: "qassobxona / go'sht do'koni" },
      { en: "baker", uz: "novvoyxona / non do'koni" },
      { en: "chemist", uz: "dorixona" },
      { en: "bookshop", uz: "kitob do'koni" },
      { en: "newsagent", uz: "gazeta-jurnal va mayda-chuyda do'koni" },
      { en: "gift shop", uz: "sovg'alar do'koni" },
      { en: "post office", uz: "pochta bo'limi" },

      // Floors and departments in a store (Do'kon qavatlari va bo'limlari)
      { en: "basement", uz: "yerto'la / pastki qavat" },
      { en: "ground floor", uz: "birinchi qavat" },
      { en: "floor", uz: "qavat" },
      { en: "food", uz: "oziq-ovqat bo'limi" },
      { en: "men's wear", uz: "erkaklar kiyimlari bo'limi" },
      { en: "women's wear", uz: "ayollar kiyimlari bo'limi" },
      { en: "children's department", uz: "bolalar bo'limi" },
      { en: "toys", uz: "o'yinchoqlar bo'limi" },
      { en: "beauty", uz: "go'zallik va parfyumeriya bo'limi" },
      { en: "electricals", uz: "maishiy texnika va elektr jihozlari bo'limi" },
      { en: "furniture", uz: "mebel bo'limi" },
      { en: "restaurant", uz: "restoran / ovqatlanish joyi" },

      // Fashion and fit (Moda va o'lcham mosligi)
      { en: "fashion", uz: "moda / urf" },
      { en: "fit", uz: "o'lchami to'g'ri kelmoq / loyiq kelmoq" },
      { en: "tight", uz: "tor / siqib turadigan" },
      { en: "loose", uz: "keng / bo'sh turadigan" },

      // Actions in a clothes shop (Kiyim do'konidagi harakatlar)
      { en: "try on", uz: "kiyib ko'rmoq (sotib olishdan oldin)" },
      { en: "changing room", uz: "kiyim kiyib ko'rish xonasi" },
      { en: "receipt", uz: "chek / xarid kvitansiyasi" },

      // Signs in shops (Do'konlardagi yozuvlar va belgilar)
      { en: "open", uz: "ochiq" },
      { en: "closed", uz: "yopiq" },
      { en: "cash desk: please pay here", uz: "kassa: iltimos, shu yerda to'lang" },
      { en: "push", uz: "itaring (eshikka yozilgan belgi)" },
      { en: "pull", uz: "torting (eshikka yozilgan belgi)" },

      // Paying, money and shopping items (To'lov, pul va xarid narsalari)
      { en: "pay", uz: "to'lamoq" },
      { en: "cash", uz: "naqd pul" },
      { en: "note", uz: "kupyura / qog'oz pul" },
      { en: "credit card", uz: "kredit karta / bank kartasi" },
      { en: "cheque", uz: "chek (bank cheki)" },
      { en: "change", uz: "qaytim / mayda pul" },
      { en: "receipt", uz: "kassa cheki / kvitansiya" },
      { en: "(carrier) bag", uz: "paket / xarid sumkasi" },

      // Useful A2 shopping verbs and phrases (A2 uchun foydali xarid fe'l va iboralari)
      { en: "go shopping", uz: "xaridga bormoq / bozorlik qilmoq" },
      { en: "pay by card / in cash", uz: "karta orqali / naqd pulda to'lamoq" },
      { en: "how much does it cost?", uz: "bu qancha turadi?" },
      { en: "try on", uz: "kiyib ko'rmoq (o'lchamini tekshirmoq)" }
    ]
  },
  {
    id: "a2-online-shopping",
    level: "A2",
    icon: "🛒",
    title: "9) Online shopping",
    uzTitle: "Onlayn xarid",
    words: [
      // Browsing and product options (Mahsulot qidirish va tanlash)
      { en: "shop online", uz: "onlayn xarid qilmoq" },
      { en: "shop by product", uz: "mahsulot turi bo'yicha qidirmoq" },
      { en: "reviews / online reviews", uz: "sharhlar / onlayn fikr-mulohazalar" },
      { en: "colour", uz: "rang" },
      { en: "size", uz: "o'lcham" },
      { en: "price", uz: "narx" },
      { en: "in stock / out of stock", uz: "sotuvda bor / sotuvda tugagan" },

      // Basket and checkout (Savat va buyurtmani rasmiylashtirish)
      { en: "add to basket", uz: "savatga qo'shmoq" },
      { en: "item", uz: "mahsulot / buyum" },
      { en: "total", uz: "umumiy summa / jami" },
      { en: "checkout", uz: "to'lov sahifasi / buyurtmani rasmiylashtirish" },
      { en: "place an order", uz: "buyurtma bermoq" },

      // Order details and delivery options (Buyurtma ma'lumotlari va yetkazib berish)
      { en: "your order", uz: "sizning buyurtmangiz" },
      { en: "order number", uz: "buyurtma raqami" },
      { en: "today's date", uz: "bugungi sana" },
      { en: "delivery", uz: "yetkazib berish" },
      { en: "free delivery", uz: "bepul yetkazib berish" },
      { en: "next day delivery", uz: "ertasi kuni yetkazib berish" },

      // Delivery address and contact details (Yetkazib berish manzili va aloqa ma'lumotlari)
      { en: "delivery address", uz: "yetkazib berish manzili" },
      { en: "name", uz: "ism-familiya" },
      { en: "house number", uz: "uy raqami" },
      { en: "street", uz: "ko'cha" },
      { en: "city", uz: "shahar" },
      { en: "post code (zip code)", uz: "pochta indeksi" },
      { en: "country", uz: "davlat / mamlakat" },
      { en: "phone number", uz: "telefon raqami" },
      { en: "email", uz: "elektron pochta" },

      // After-sales actions (Buyurtmadan keyingi jarayonlar)
      { en: "track an order", uz: "buyurtmani kuzatib bormoq" },
      { en: "return", uz: "qaytarib bermoq (mahsulotni)" }
    ]
  },
  {
    id: "a2-in-a-hotel",
    level: "A2",
    icon: "🏨",
    title: "10) In a hotel",
    uzTitle: "Mehmonxonada",
    words: [
      // Arrival, reception and booking (Mehmonxonaga kelish, qabulxona va band qilish)
      { en: "reception", uz: "qabulxona / resepshn" },
      { en: "reservation", uz: "oldindan band qilish / bron" },
      { en: "book a room", uz: "xona band qilmoq" },
      { en: "check in", uz: "mehmonxonaga ro'yxatdan o'tib joylashmoq" },
      { en: "single room", uz: "bir kishilik xona" },
      { en: "double room", uz: "ikki kishilik xona" },
      { en: "room with a view", uz: "chiroyli manzarali xona" },
      { en: "form", uz: "anketa / blanka" },
      { en: "fill in this form", uz: "ushbu anketani to'ldiring" },
      { en: "sign", uz: "imzo chekmoq / qo'l qo'ymoq" },
      { en: "key / key card", uz: "kalit / elektron kalit karta" },
      { en: "luggage", uz: "yuk / bagaj" },

      // Moving around the hotel (Mehmonxona ichida harakatlanish)
      { en: "first floor", uz: "ikkinchi qavat (Britaniya inglizchasida; AQSHda — birinchi qavat)" },
      { en: "lift", uz: "lift" },
      { en: "take the lift", uz: "liftga chiqmoq / liftdan foydalanmoq" },
      { en: "over there", uz: "ana u yerda / u tomonda" },

      // In the hotel room (Mehmonxona xonasida)
      { en: "bathroom", uz: "hammom / yuvinish xonasi" },
      { en: "shower", uz: "dush" },
      { en: "hairdryer", uz: "soch quritgich / fen" },
      { en: "TV", uz: "televizor" },
      { en: "phone", uz: "telefon" },
      { en: "mini-bar", uz: "mini-bar (xonadagi kichik muzlatkich)" },
      { en: "air conditioning", uz: "konditsioner" },
      { en: "Wi-Fi password", uz: "Wi-Fi paroli" },

      // Hotel services and phone calls (Mehmonxona xizmatlari va qo'ng'iroqlar)
      { en: "room service", uz: "xonaga xizmat ko'rsatish (ovqat yoki ichimlik buyurtma qilish)" },
      { en: "get an outside line", uz: "tashqi liniyaga ulanmoq (shahar/xalqaro raqamga qo'ng'iroq qilish uchun)" },
      { en: "code", uz: "kod / shahar yoki mamlakat kodi" },
      { en: "exchange some money", uz: "pul almashtirmoq" },
      { en: "breakfast included", uz: "nonushta narx ichiga kiritilgan" },

      // Checking out and payment (Chiqib ketish va to'lov)
      { en: "bill", uz: "hisob / to'lov varaqasi" },
      { en: "check your bill", uz: "hisobingizni tekshirmoq" },
      { en: "check out", uz: "hisob-kitob qilib mehmonxonadan chiqmoq" }
    ]
  },
  {
    id: "a2-eating-out",
    level: "A2",
    icon: "🍽️",
    title: "11) Eating out",
    uzTitle: "Ko'chada / restoranda ovqatlanish",
    words: [
      // Places to eat and drink (Ovqatlanish va ichimlik joylari)
      { en: "cafe", uz: "kafe" },
      { en: "restaurant", uz: "restoran" },
      { en: "fast food restaurant", uz: "tez ovqatlanish restorani (fast-fud)" },
      { en: "bar / pub", uz: "bar / pab" },
      { en: "takeaway", uz: "olib ketishga ovqat (restorandan uyda yeyish uchun)" },

      // Menu sections and courses (Menyu bo'limlari va taomlar ketma-ketligi)
      { en: "menu", uz: "menyu / taomnoma" },
      { en: "starter", uz: "birinchi yengil taom / salat (asosiy ovqatdan oldin)" },
      { en: "main course", uz: "asosiy taom" },
      { en: "dessert", uz: "shirinlik / desert" },
      { en: "snack", uz: "yengil tamaddi / gazak" },

      // Drinks (Ichimliklar)
      { en: "cup of tea / coffee", uz: "bir finjon choy / qahva" },
      { en: "soft drink", uz: "alkogolsiz salqin ichimlik (kola, sharbat va h.k.)" },
      { en: "alcohol", uz: "alkogol / spirtli ichimlik" },

      // Ordering and cooking preferences (Buyurtma berish va pishirish darajasi)
      { en: "book a table", uz: "stol band qilmoq" },
      { en: "order", uz: "buyurtma bermoq / buyurtma" },
      { en: "Are you ready to order?", uz: "Buyurtma berishga tayyormisiz?" },
      { en: "What would you like to drink?", uz: "Nima ichishni xohlaysiz?" },
      { en: "rare", uz: "kam pishirilgan / chala qovurilgan (go'sht / steyk haqida)" },
      { en: "medium", uz: "o'rtacha pishirilgan (go'sht haqida)" },
      { en: "well-done", uz: "yaxshi pishirilgan / to'liq qovurilgan (go'sht haqida)" },

      // Describing food and paying (Taomga baho berish va hisob-kitob)
      { en: "all right", uz: "yaxshi / bo'ladi / joyida" },
      { en: "delicious", uz: "juda mazali" },
      { en: "bill", uz: "hisob / chek" },
      { en: "tip", uz: "choychaqa (ofitsiantga beriladigan qo'shimcha pul)" }
    ]
  },
  {
    id: "a2-sports",
    level: "A2",
    icon: "⚽",
    title: "12) Sports",
    uzTitle: "Sport turlari",
    words: [
      // Ball sports (To'p bilan o'ynaladigan sport turlari — odatda "play" fe'li bilan)
      { en: "football", uz: "futbol" },
      { en: "rugby", uz: "regbi" },
      { en: "American football", uz: "amerika futboli" },
      { en: "basketball", uz: "basketbol" },
      { en: "volleyball", uz: "voleybol" },
      { en: "baseball", uz: "beysbol" },
      { en: "tennis", uz: "tennis" },
      { en: "table tennis", uz: "stol tennisi" },
      { en: "badminton", uz: "badminton" },

      // Individual, water and winter sports (Yakka tartibdagi, suv va qishki sportlar — odatda "go + -ing" bilan)
      { en: "running", uz: "yugurish" },
      { en: "swimming", uz: "suzish" },
      { en: "sailing", uz: "yelkanli kema sporti" },
      { en: "kayaking", uz: "baydarkada eshkak eshish" },
      { en: "skiing", uz: "chang'i uchish" },
      { en: "snowboarding", uz: "snoubordda uchish" },

      // Racing and martial arts (Poyga va yakkakurash sport turlari)
      { en: "motor racing", uz: "avtopoyga" },
      { en: "horse racing", uz: "ot poygasi" },
      { en: "judo / karate", uz: "dzyudo / karate (odatda \"do\" fe'li bilan)" },

      // Sports places (Sport maydonlari va inshootlari)
      { en: "sports centre", uz: "sport majmuasi / sport markazi" },
      { en: "football / rugby pitch", uz: "futbol / regbi maydoni" },
      { en: "tennis / badminton / volleyball / basketball court", uz: "tennis / badminton / voleybol / basketbol korti (maydonchasi)" },
      { en: "swimming pool", uz: "suzish havzasi / basseyn" },

      // Useful A2 verbs and people (A2 uchun foydali fe'l va shaxslar)
      { en: "play / go / do (sport)", uz: "sport bilan shug'ullanmoq (play football, go swimming, do karate)" },
      { en: "win / lose", uz: "yutmoq / yutqazmoq" },
      { en: "team", uz: "jamoa" },
      { en: "player", uz: "o'yinchi" },
      { en: "match / game", uz: "o'yin / musobaqa" }
    ]
  },
  {
    id: "a2-cinema",
    level: "A2",
    icon: "🎬",
    title: "13) Cinema",
    uzTitle: "Kinoteatr va filmlar",
    words: [
      // Types of films (Film janrlari)
      { en: "comedy", uz: "komediya (kulgili film)" },
      { en: "romantic comedy", uz: "romantik komediya (sevgi va hazil uyg'unligi)" },
      { en: "romantic film", uz: "romantik film (sevgi haqidagi film)" },
      { en: "action film", uz: "jangari film (ko'p harakat, quvish va jang sahnalari)" },
      { en: "thriller", uz: "triller (hayajonli, keskin syujetli film)" },
      { en: "horror film", uz: "qo'rqinchli film (uyg'otuvchi qo'rquv/vahima)" },
      { en: "science fiction film (sci-fi)", uz: "ilmiy-fantastik film (kelajak, kosmos, texnologiya)" },
      { en: "western", uz: "vestern (Yovvoyi G'arb / kovboylar haqidagi film)" },
      { en: "musical", uz: "myuzikl (qo'shiq va raqslar ko'p bo'lgan film)" },
      { en: "cartoon", uz: "multfilm / animatsion film" },

      // People and roles in films (Filmdagi shaxslar va rollar)
      { en: "director", uz: "rejissyor (filmni boshqaruvchi va suratga oluvchi shaxs)" },
      { en: "film star", uz: "kino yulduzi (juda mashhur aktyor yoki aktrisa)" },
      { en: "actor / actress", uz: "aktyor / aktrisa" },
      { en: "play a part / role", uz: "rol o'ynamoq" },

      // Watching and cinema places (Ko'rish jarayoni va joylar)
      { en: "cinema", uz: "kinoteatr" },
      { en: "watch a film", uz: "film ko'rmoq" },
      { en: "see a film", uz: "film ko'rmoq (odatda kinoteatrda yoki yaqinda)" },
      { en: "on TV", uz: "televizorda" },
      { en: "subtitles", uz: "taglavhalar / subtitrlar" },

      // Opinions and reactions (Film haqida fikr va taassurotlar)
      { en: "love / enjoy a film", uz: "filmni juda yoqtirmoq / undan zavqlanmoq" },
      { en: "boring", uz: "zerikarli" },
      { en: "exciting", uz: "qiziqarli / hayajonli" },
      { en: "funny", uz: "kulgili / hazilomuz" }
    ]
  },
  {
    id: "a2-music",
    level: "A2",
    icon: "🎵",
    title: "14) Music",
    uzTitle: "Musiqa",
    words: [
      // Core music words (Musiqaga oid asosiy so'zlar)
      { en: "music", uz: "musiqa" },
      { en: "musical", uz: "musiqiy (sifat) / myuzikl (ot)" },
      { en: "musician", uz: "musiqachi" },
      { en: "musical instrument", uz: "musiqa asbobi" },

      // Musical instruments (Musiqa asboblari — guruhlar bo'yicha)
      { en: "piano", uz: "pianino / fortepiano" },
      { en: "guitar", uz: "gitara" },
      { en: "violin", uz: "skripka" },
      { en: "cello", uz: "violonchel (katta skripkasimon cholg'u)" },
      { en: "flute", uz: "fleyta (nayga o'xshash puflama cholg'u)" },
      { en: "clarinet", uz: "klarnet (puflama cholg'u)" },
      { en: "trumpet", uz: "truba / karnay (mis puflama cholg'u)" },
      { en: "drums", uz: "barabanlar / do'mbira to'plami" },

      // Playing instruments and musicians (Cholg'u chalish va ijrochilar)
      { en: "play a musical instrument", uz: "musiqa asbobini chalmoq" },
      { en: "play the clarinet / drums", uz: "klarnet / baraban chalmoq (ingliz tilida cholg'u oldidan \"the\" qo'yiladi)" },
      { en: "learn the guitar", uz: "gitara chalishni o'rganmoq" },
      { en: "have piano lessons", uz: "pianino darslariga qatnamoq / o'rganmoq" },
      { en: "pianist", uz: "pianinochi" },
      { en: "guitarist / violinist", uz: "gitarachi / skripkachi" },
      { en: "flute-player", uz: "fleytachi (fleyta chaluvchi)" },
      { en: "trumpet-player", uz: "trubachi (truba chaluvchi)" },
      { en: "orchestra", uz: "orkestr" },
      { en: "play in an orchestra", uz: "orkestrda chalmoq" },

      // Music genres (Musiqa janrlari)
      { en: "classical music", uz: "klassik (mumtoz) musiqa" },
      { en: "opera", uz: "opera" },
      { en: "folk music", uz: "xalq musiqasi / milliy qo'shiqlar" },
      { en: "jazz", uz: "jaz" },
      { en: "pop", uz: "pop musiqa" },
      { en: "rock", uz: "rok musiqa" },

      // Listening, songs and live performances (Musiqa tinglash, qo'shiqlar va konsertlar)
      { en: "song", uz: "qo'shiq" },
      { en: "singer", uz: "qo'shiqchi / xonanda" },
      { en: "band", uz: "musiqiy guruh" },
      { en: "concert", uz: "konsert" },
      { en: "download some new songs", uz: "yangi qo'shiqlarni yuklab olmoq" },
      { en: "listen to music", uz: "musiqa tinglamoq" }
    ]
  },
  {
    id: "a2-travelling",
    level: "A2",
    icon: "🚆",
    title: "15) Travelling",
    uzTitle: "Sayohat va transport",
    words: [
      // Types of transport (Transport turlari — yer usti, yer osti, suv va havo)
      { en: "car", uz: "yengil avtomobil / mashina" },
      { en: "taxi", uz: "taksi" },
      { en: "bus", uz: "avtobus" },
      { en: "train", uz: "poyezd" },
      { en: "underground", uz: "metro (Britaniya inglizchasida; AQSHda — subway)" },
      { en: "bicycle / bike", uz: "velosiped" },
      { en: "motorbike / motorcycle", uz: "mototsikl" },
      { en: "boat", uz: "qayiq / kichik kema" },
      { en: "ship", uz: "katta kema" },
      { en: "(aero)plane", uz: "samolyot (AQSHda — airplane)" },
      { en: "helicopter", uz: "vertolyot" },

      // General travel preparation and tickets (Sayohatga tayyorgarlik va chiptalar)
      { en: "map", uz: "xarita" },
      { en: "timetable", uz: "qatnov jadvali" },
      { en: "passport", uz: "pasport" },
      { en: "luggage", uz: "yuk / bagaj" },
      { en: "single / return ticket", uz: "bir tomonlama / borish-kelish chiptasi" },
      { en: "book / reserve a seat in advance", uz: "oldindan joy band qilmoq" },

      // Travelling by train (Poyezdda sayohat qilish — ketma-ketlikda)
      { en: "railway station", uz: "temir yo'l vokzali" },
      { en: "platform", uz: "perron / platforma" },
      { en: "depart / leave from", uz: "...dan jo'namoq (poyezd yoki samolyot)" },
      { en: "direct train", uz: "to'g'ridan-to'g'ri poyezd (boshqa poyezdga o'tmasdan)" },
      { en: "change trains", uz: "boshqa poyezdga o'tmoq (peresadka qilmoq)" },
      { en: "restaurant car", uz: "vagon-restoran" },
      { en: "arrive at / in", uz: "...ga yetib kelmoq (stansiyaga — at, shaharga — in)" },

      // Travelling by plane (Samolyotda sayohat qilish — aeroport jarayoni ketma-ketligida)
      { en: "airport", uz: "aeroport" },
      { en: "check in", uz: "ro'yxatdan o'tmoq (aeroportda)" },
      { en: "online check-in", uz: "onlayn ro'yxatdan o'tish" },
      { en: "boarding card / pass", uz: "samolyotga chiqish taloni" },
      { en: "flight", uz: "parvoz / aviareys" },
      { en: "flight attendant", uz: "styuardessa / bortkuzatuvchi" },
      { en: "take off", uz: "havoga ko'tarilmoq / uchib ketmoq (samolyot)" },
      { en: "land", uz: "qo'nmoq / yerga tushmoq (samolyot)" },
      { en: "customs", uz: "bojxona" },
      { en: "go through customs", uz: "bojxona nazoratidan o'tmoq" },

      // Travelling by car (Avtomobilda sayohat qilish)
      { en: "hire / rent a car", uz: "mashina ijaraga olmoq" },
      { en: "fill up with petrol", uz: "benzin quyib to'ldirmoq (AQSHda petrol = gas)" },
      { en: "give someone a lift", uz: "kimnidir mashinada eltib qo'ymoq (yo'l-yo'lakay)" },
      { en: "traffic jam", uz: "tirbandlik (yo'ldagi probka)" }
    ]
  },
  {
    id: "a2-uk-culture",
    level: "A2",
    icon: "🇬🇧",
    title: "16) UK culture",
    uzTitle: "Buyuk Britaniya madaniyati",
    words: [
      // Special days and celebrations in a calendar year (Yil davomidagi maxsus kunlar va bayramlar)
      { en: "New Year's Eve / Hogmanay", uz: "Yangi yil arafasi / Shotlandiyada Yangi yil kechasi (Hogmanay)" },
      { en: "New Year's Day", uz: "Yangi yil kuni (1-yanvar)" },
      { en: "Valentine's Day", uz: "Sevishganlar kuni (14-fevral)" },
      { en: "Easter", uz: "Pasxa bayrami (bahorgi bayram)" },
      { en: "Easter egg", uz: "Pasxa tuxumi (odatda shokoladdan yasalgan)" },
      { en: "bank holiday", uz: "davlat dam olish kuni (ko'pchilik ishxona va banklar yopiq bo'ladi)" },
      { en: "Halloween", uz: "Xellouin (31-oktabr kechasi)" },
      { en: "Bonfire Night", uz: "Gulxan kechasi (5-noyabr, mushakbozlik va gulxan bayrami)" },
      { en: "bonfire", uz: "katta gulxan" },
      { en: "firework", uz: "mushak / salyut" },
      { en: "Christmas", uz: "Rojdestvo bayrami (25-dekabr)" },
      { en: "Christmas tree", uz: "Rojdestvo archasi" },
      { en: "Boxing Day", uz: "Boks-dey / Sovg'alar kuni (26-dekabr)" },

      // Traditional and popular UK food (An'anaviy va mashhur Britaniya taomlari)
      { en: "fish and chips", uz: "qovurilgan baliq va kartoshka fri (eng mashhur taom)" },
      { en: "roast beef and roast potatoes", uz: "dimlangan/qovurilgan mol go'shti va qovurilgan kartoshka (yakshanba tushligida)" },
      { en: "Yorkshire pudding", uz: "Yorkshir pudingi (xamirdan pishirilgan an'anaviy garnir; shirin emas)" },
      { en: "chicken tikka masala", uz: "tovuq tikka masala (Britaniyada juda mashhur ziravorli taom)" },
      { en: "curry", uz: "karri (ziravorli sousli taom)" },
      { en: "afternoon tea", uz: "tushdan keyingi choy (choy, sendvich va shirinliklar)" },

      // Education system in the UK (Buyuk Britaniyadagi ta'lim tizimi — yosh ketma-ketligida)
      { en: "nursery school", uz: "bog'cha / maktabgacha ta'lim (3–4 yosh)" },
      { en: "primary school", uz: "boshlang'ich maktab (5–11 yosh)" },
      { en: "secondary school", uz: "o'rta maktab (11–16 yoki 18 yosh)" },
      { en: "state school", uz: "davlat maktabi (bepul ta'lim)" },
      { en: "private school", uz: "xususiy maktab (pulli ta'lim)" },

      // Politics and the monarchy (Siyosat va monarxiya)
      { en: "royal family", uz: "qirollik oilasi" },
      { en: "King or Queen", uz: "Qirol yoki Qirolicha (davlat boshlig'i)" },
      { en: "Houses of Parliament", uz: "Parlament binolari (Britaniya qonun chiqaruvchi organi)" },
      { en: "prime minister", uz: "bosh vazir (hukumat rahbari)" },
      { en: "election", uz: "saylov" }
    ]
  },
  {
    id: "b1-crime",
    level: "A2",
    icon: "⚖️",
    title: "17) Crime and law",
    uzTitle: "Jinoyat va huquq",
    words: [
      // Core crime vocabulary (Jinoyat va huquqqa oid asosiy so'zlar)
      { en: "crime", uz: "jinoyat" },
      { en: "criminal", uz: "jinoyatchi (umumiy so'z)" },
      { en: "victim", uz: "jabrlanuvchi / jabrdiyda" },
      { en: "witness", uz: "guvoh" },

      // Crimes and criminals — property & violence (Jinoyatlar va jinoyatchilar — mulk va zo'ravonlik)
      { en: "burglary", uz: "o'g'irlikka kirish / uyni tunash (odatda binoga noqonuniy kirib)" },
      { en: "burglar", uz: "uyni tunovchi o'g'ri" },
      { en: "break into a house / building", uz: "uyga / binoga noqonuniy bostirib kirish (o'g'irlash maqsadida)" },
      { en: "robbery", uz: "bosqinchilik / talonchilik (kuch ishlatib yoki tahdid qilib tortib olish)" },
      { en: "robber", uz: "bosqinchi / talonchi" },
      { en: "rob somebody", uz: "birovni tunash / birovga bosqinchilik qilish" },
      { en: "mugging", uz: "ko'chada talonchilik / hujum qilib narsa tortib olish" },
      { en: "mugger", uz: "ko'chada hujum qilib narsa tortib oluvchi shaxs" },
      { en: "mug somebody", uz: "ko'chada birovga hujum qilib narsasini tortib olish" },
      { en: "shoplifting", uz: "do'kondan o'g'irlik qilish" },
      { en: "shoplifter", uz: "do'kon o'g'risi" },
      { en: "steal", uz: "o'g'irlash (biror narsani)" },
      { en: "car theft", uz: "mashina o'g'irlash" },
      { en: "car thief", uz: "mashina o'g'risi" },
      { en: "steal a car", uz: "mashina o'g'irlash" },
      { en: "murder", uz: "qotillik / odam o'ldirish" },
      { en: "murderer", uz: "qotil" },
      { en: "murder somebody", uz: "birovni qasddan o'ldirish" },
      { en: "attack", uz: "hujum qilish / hujum" },

      // Serious & organized crimes (Og'ir va uyushgan jinoyatlar)
      { en: "drug dealing", uz: "giyohvand moddalar savdosi" },
      { en: "drug dealer", uz: "giyohvand moddalar sotuvchisi" },
      { en: "sell drugs", uz: "giyohvand modda sotish" },
      { en: "terrorism", uz: "terrorizm" },
      { en: "terrorist", uz: "terrorchi" },

      // The law, police, and court process (Qonun, politsiya va sud jarayoni)
      { en: "the police", uz: "politsiya" },
      { en: "police officer", uz: "politsiya xodimi" },
      { en: "investigate", uz: "tergov qilish / surishtirish" },
      { en: "arrest somebody for ...", uz: "birovni ... (biror ayb) bilan hibsga olish" },
      { en: "charge somebody with ...", uz: "birovga ... ayblov qo'yish" },
      { en: "go to court", uz: "sudga borish / sudlanish" },
      { en: "trial", uz: "sud jarayoni" },
      { en: "judge", uz: "sudya" },
      { en: "guilty", uz: "aybdor" },
      { en: "innocent", uz: "aybsiz / begunoh" },
      { en: "punishment", uz: "jazo" },
      { en: "sentence", uz: "sud hukmi / jazo muddati" },
      { en: "pay a fine", uz: "jarima to'lash" },
      { en: "go to prison", uz: "qamoqqa tushish / qamalish" },

      // Public disorder & damage (Jamoat tartibini buzish va mol-mulkka zarar yetkazish)
      { en: "vandalism", uz: "vandallik (jamoat yoki birovning mulkini ataylab buzish)" },
      { en: "vandal", uz: "vandal (mulkni ataylab buzuvchi shaxs)" },
      { en: "football hooliganism", uz: "futbol muxlislarining ommaviy tartibsizligi / mushtlashuvi" }
    ]
  },
  {
    id: "b1-the-media",
    level: "A2",
    icon: "📺",
    title: "18) The media",
    uzTitle: "Ommaviy axborot vositalari (OAV)",
    words: [
      // Core media concepts (OAVga oid asosiy tushunchalar)
      { en: "the media", uz: "ommaviy axborot vositalari (gazeta, TV, radio, internet)" },
      { en: "radio", uz: "radio" },
      { en: "television / TV", uz: "televideniye / televizor" },
      { en: "channel", uz: "telekanal / kanal" },
      { en: "programme", uz: "teledastur / radio dastur" },

      // Radio and TV programmes (Radio va televideniye dasturlari)
      { en: "the news", uz: "yangiliklar (axborot dasturi)" },
      { en: "soap opera / soap", uz: "serial / teleserial (odatda kundalik yoki maishiy mavzuda)" },
      { en: "nature programme", uz: "tabiat haqidagi ko'rsatuv" },
      { en: "documentary", uz: "hujjatli film" },
      { en: "talk show", uz: "tok-shou (mehmonlar bilan suhbat ko'rsatuvi)" },
      { en: "cartoon", uz: "multfilm" },
      { en: "reality TV", uz: "realiti-shou (oddiy odamlar hayoti yoki sinovlari haqida)" },
      { en: "sports programme", uz: "sport ko'rsatuvi / dasturi" },

      // Newspapers and magazines (Gazetalar va jurnallar)
      { en: "newspaper / paper", uz: "gazeta" },
      { en: "morning paper", uz: "ertalabki gazeta" },
      { en: "evening paper", uz: "kechki gazeta" },
      { en: "magazine", uz: "jurnal" },
      { en: "women's magazine", uz: "ayollar jurnali" },
      { en: "news magazine", uz: "yangiliklar jurnali" },
      { en: "sports magazine", uz: "sport jurnali" },
      { en: "computer magazine", uz: "kompyuter va texnologiya jurnali" },
      { en: "teenage magazine", uz: "o'smirlar jurnali" },
      { en: "advertisement / advert", uz: "reklama / e'lon" },
      { en: "article", uz: "maqola (gazeta yoki jurnalda)" },
      { en: "headline", uz: "sarlavha (gazeta maqolasining katta sarlavhasi)" },

      // People and the media (OAV xodimlari va jarayonlar)
      { en: "journalist", uz: "jurnalist" },
      { en: "reporter", uz: "muxbir / reportyor" },
      { en: "editor", uz: "muharrir" },
      { en: "interview", uz: "intervyu / suhbat olish" },
      { en: "podcast", uz: "podkast (audio yoki video dastur)" },

      // Useful expressions with TV and media (TV va media bilan bog'liq foydali iboralar)
      { en: "favourite TV programme", uz: "sevimli teledastur" },
      { en: "watch TV online", uz: "televizorni onlayn ko'rish" },
      { en: "change the channel", uz: "kanalni almashtirish" },
      { en: "turn on / turn off the TV", uz: "televizorni yoqish / o'chirish" }
    ]
  },
  {
    id: "b1-problems-at-home-and-work",
    level: "A2",
    icon: "🛠️",
    title: "19) Problems at home and work",
    uzTitle: "Uydagi va ishdagi muammolar",
    words: [
      // Broken things and repairs at home (Uyda buzilgan narsalar va ta'mirlash)
      { en: "broken", uz: "singan / buzilgan" },
      { en: "not working", uz: "ishlamayapti (jihoz yoki qurilma haqida)" },
      { en: "repair", uz: "ta'mirlash / tuzatish (rasmiyroq yoki murakkabroq narsani)" },
      { en: "mend", uz: "tuzatish / yamash (kiyim, poyabzal yoki oddiyroq narsani)" },
      { en: "the plants are dying", uz: "o'simliklar so'liyapti / qurib boryapti" },

      // Tidiness and losing things at home (Tartibsizlik va uyda narsa yo'qotish)
      { en: "untidy", uz: "tartibsiz (xona, stol yoki kiyim)" },
      { en: "messy", uz: "iflos / pala-partish / tartibsiz" },
      { en: "tidy / tidy up", uz: "tartibga keltirish / yig'ishtirish" },
      { en: "lose a key", uz: "kalitni yo'qotish" },
      { en: "look for", uz: "qidirmoq / izlamoq" },
      { en: "forget", uz: "unutmoq / esdan chiqarmoq" },

      // Minor injuries and arguments at home (Kichik jarohatlar va uydagi kelishmovchiliklar)
      { en: "cut yourself", uz: "o'zini kesib olish (masalan, barmoq yoki qo'lni)" },
      { en: "put on a plaster", uz: "leykoplastir yopishtirish (kichik kesilgan joyga)" },
      { en: "have a row", uz: "janjallashmoq / qattiq tortishmoq (oilada yoki yaqinlar bilan)" },
      { en: "apologise", uz: "kechirim so'ramoq / uzr so'ramoq" },

      // Bad days, delays, and workload at work (Ishda yomon kun, kechikish va ish ko'pligi)
      { en: "have a bad day", uz: "kuni yaxshi o'tmaslik / omadsiz kun bo'lishi" },
      { en: "be in a bad mood", uz: "kayfiyati yomon bo'lishi / asabiylashgan bo'lishi" },
      { en: "be late for work", uz: "ishga kechikish" },
      { en: "miss the bus / train", uz: "avtobusga / poyezdga kechikib qolish" },
      { en: "too much work", uz: "haddan tashqari ko'p ish" },

      // Equipment and office problems at work (Ishda texnika va jihozlar bilan bog'liq muammolar)
      { en: "the computer crashed", uz: "kompyuter o'chib qoldi / tizimi ishlamay qoldi (kutilmaganda)" },
      { en: "out of order", uz: "ishdan chiqqan / nosoz (lift, printer, avtomat haqida)" }
    ]
  },
  {
    id: "a2-describing-appearance",
    level: "A2",
    icon: "🧑",
    title: "20) Describing appearance",
    uzTitle: "Tashqi ko'rinishni tasvirlash",
    words: [
      // General appearance and impression (Umumiy ko'rinish va taassurot)
      { en: "appearance", uz: "tashqi ko'rinish" },
      { en: "beauty", uz: "go'zallik / husn" },
      { en: "attractive", uz: "jozibali / o'ziga tortuvchi (erkak va ayolga)" },
      { en: "good-looking", uz: "ko'rkam / chiroyli ko'rinishli" },
      { en: "pretty", uz: "yoqimtoy / chiroyli (odatda ayollar, qizlar yoki bolalarga)" },
      { en: "gorgeous", uz: "juda chiroyli / maftunkor (kuchli maqtov)" },
      { en: "handsome", uz: "kelishgan / ko'rkam (odatda erkaklarga)" },
      { en: "ordinary", uz: "oddiy / o'rtacha ko'rinishli (ko'zga uncha tashlanmaydigan)" },
      { en: "ugly", uz: "xunuk / yoqimsiz ko'rinishli (qo'polroq so'z, ehtiyotkorlik bilan ishlatiladi)" },

      // Height, weight, and approximate figures (Bo'y, vazn va taxminiy ko'rsatkichlar)
      { en: "medium height", uz: "o'rta bo'yli" },
      { en: "overweight", uz: "ortiqcha vaznli / to'laroq (neytralroq ifoda)" },
      { en: "average", uz: "o'rtacha / me'yoriy" },
      { en: "roughly", uz: "taxminan / chamasi (so'zlashuvda ko'p ishlatiladi)" },
      { en: "approximately", uz: "taxminan / qariyb (biroz rasmiyroq)" },

      // Build and body shape (Tana tuzilishi va gavda)
      { en: "broad", uz: "keng / barzangi (masalan: broad shoulders — keng yelka)" },
      { en: "narrow", uz: "tor / ingichka (masalan: a narrow face — ingichka yuz)" },
      { en: "athletic", uz: "kelishgan / sportcha gavdali (baquvvat va epchil)" },
      { en: "smart", uz: "ozoda / saranjom / didli kiyingan (ko'rinishga nisbatan)" },

      // Hair type, length, and color (Soch turi, uzunligi va rangi)
      { en: "longish", uz: "biroz uzunchoq / o'rtachadan uzunroq (masalan: longish hair)" },
      { en: "straight", uz: "tekis / silliq (soch)" },
      { en: "wavy", uz: "to'lqinsimon (soch)" },
      { en: "curly", uz: "jingalak (soch)" },
      { en: "blonde", uz: "malla / och sariq (soch)" },
      { en: "fair", uz: "och rangli (soch yoki teri)" },
      { en: "brown", uz: "jigarrang / qo'ng'ir" },
      { en: "dark", uz: "to'q / qoramtir (soch yoki ko'z)" },
      { en: "black", uz: "qora" }
    ]
  },
  {
    id: "a2-describing-character",
    level: "A2",
    icon: "🎭",
    title: "21) Describing character (Everyday traits)",
    uzTitle: "Xarakterni tasvirlash (Kundalik sifatlar)",
    words: [
      // Effort and patience (Mehnatsevarlik va sabr)
      { en: "hard-working", uz: "mehnatsevar / tirishqoq" },
      { en: "patient", uz: "sabrli / toqatli" },
      { en: "impatient", uz: "sabrsiz / shoshqaloq" },

      // Honesty and kindness (Halollik va mehribonlik)
      { en: "honest", uz: "halol / rostgo'y" },
      { en: "unkind", uz: "mehribon bo'lmagan / beshafqat / ko'ngil og'ritadigan" },
      { en: "unfriendly", uz: "do'stona bo'lmagan / sovuqqon" },

      // Mood and calmness (Kayfiyat va bosiqlik)
      { en: "serious", uz: "jiddiy / kam kuladigan" },
      { en: "calm", uz: "bosiq / xotirjam" },
      { en: "nervous", uz: "asabiy / hayajonlangan / cho'chib turadigan" },

      // Creativity and intellect (Ijodkorlik va aql)
      { en: "creative", uz: "ijodkor / yangilik yaratuvchi" },
      { en: "talented", uz: "iste'dodli / qobiliyatli" },
      { en: "silly", uz: "ahmoqona / yengiltak / kulgili darajada sodda" },
      { en: "stupid", uz: "ahmoq / kaltafahm (qo'polroq so'z)" }
    ]
  },
  {
    id: "a2-feelings-and-moods",
    level: "A2",
    icon: "🎭",
    title: "22) Moods and everyday feelings",
    uzTitle: "Kayfiyat va kundalik tuyg'ular",
    words: [
      // Mood and positive reactions (Kayfiyat va ijobiy holatlar)
      { en: "mood", uz: "kayfiyat (masalan: in a good / bad mood)" },
      { en: "proud", uz: "faxrlangan / g'ururlangan (masalan: proud of you)" },
      { en: "relaxed", uz: "xotirjam / dam olgan / bo'shashgan (qo'shimcha A2)" },
      { en: "surprised", uz: "hayron qolgan / ajablangan (qo'shimcha A2)" },

      // Upset, confusion, and disappointment (Xafalik, sarosima va hafsalasi pir bo'lish)
      { en: "upset", uz: "xafa / ko'ngli og'rigan / bezovta" },
      { en: "disappointed", uz: "hafsalasi pir bo'lgan / umidi uzilgan" },
      { en: "confused", uz: "dovdirab qolgan / tushunmay qolgan / chalkashib ketgan" },
      { en: "worried", uz: "xavotir olgan / tashvishlangan (qo'shimcha A2)" }
    ]
  },
  {
    id: "a2-growing-up-and-retirement",
    level: "A2",
    icon: "🌱",
    title: "23) Growing up, youth & retirement",
    uzTitle: "Ulg'ayish, o'smirlik va nafaqa",
    words: [
      // Beginning of life and growing process (Hayot boshlanishi va o'sish jarayoni)
      { en: "birth", uz: "tug'ilish / dunyoga kelish" },
      { en: "grow up", uz: "ulg'aymoq / katta bo'lmoq (qo'shimcha A2)" },
      { en: "teenager", uz: "o'smir (13–19 yosh oralig'idagi yigit-qiz)" },

      // Approximate age and later life (Taxminiy yosh va nafaqa davri)
      { en: "nearly / almost eighty", uz: "sakson yoshga yaqin / qariyb sakson" },
      { en: "retirement", uz: "nafaqaga chiqish (jarayon yoki davr)" },
      { en: "retired", uz: "nafaqadagi / nafaqaga chiqqan" }
    ]
  },
  {
    id: "a2-love-wedding-and-family",
    level: "A2",
    icon: "💐",
    title: "24) Love, weddings and family events",
    uzTitle: "Sevgi, to'y va oilaviy marosimlar",
    words: [
      // Dating and falling in love (Tanishuv va sevgi)
      { en: "fall in love", uz: "sevib qolmoq (qo'shimcha A2)" },
      { en: "couple", uz: "juftlik / er-xotin (qo'shimcha A2)" },

      // Wedding and celebration (To'y va bayram qilish)
      { en: "get married", uz: "turmush qurmoq / uylanmoq / erga tegmoq" },
      { en: "celebrate", uz: "nishonlamoq / bayram qilmoq (fe'l)" },
      { en: "celebration", uz: "bayram / tantana / nishonlash (ot)" },

      // Having a baby and divorce basics (Farzand kutish va ajrashish)
      { en: "pregnant", uz: "homilador (sifat)" },
      { en: "get pregnant", uz: "homilador bo'lmoq" },
      { en: "get divorced", uz: "ajrashmoq (rasmiy nikohni bekor qilmoq)" }
    ]
  },
  {
    id: "a2-money-and-everyday-finance",
    level: "A2",
    icon: "🏧",
    title: "25) Money, bank & everyday spending",
    uzTitle: "Pul, bank va kundalik moliyaviy ishlar",
    words: [
      // Currencies and bank access (Valyuta va bank xizmatlari)
      { en: "the euro", uz: "yevro (Yevropa ittifoqi valyutasi)" },
      { en: "bank account", uz: "bank hisobvarag'i / hisob raqami" },
      { en: "cashpoint", uz: "bankomat (ATM — naqd pul yechish apparati, Britaniyacha)" },

      // Saving and repaying (Jamg'arish va qarzni qaytarish)
      { en: "save up", uz: "pul yig'moq / jamg'armoq (biror maqsad uchun)" },
      { en: "pay back", uz: "qarzni qaytarib bermoq / to'lamoq" },

      // Renting and hiring basics (Ijara asoslari)
      { en: "rent", uz: "ijara haqi (ot) yoki ijaraga olmoq / bermoq (fe'l: uy-joy, xona)" },
      { en: "borrow / lend", uz: "qarz olmoq / qarz bermoq" }
    ]
  },
  {
    id: "a2-cooking-and-taste-basics",
    level: "A2",
    icon: "🥘",
    title: "26) Cooking, kitchen & taste",
    uzTitle: "Ovqat pishirish, oshxona va ta'mlar",
    words: [
      // Basic cooking methods and appliances (Asosiy pishirish usullari va jihozlar)
      { en: "boil", uz: "qaynatmoq / suvda pishirmoq" },
      { en: "fry", uz: "yog'da qovurmoq" },
      { en: "grill", uz: "panjarada yoki grilda pishirmoq" },
      { en: "bake", uz: "duxovkada pishirmoq (non, pirog, pishiriq)" },
      { en: "oven", uz: "duxovka / pech" },
      { en: "barbecue", uz: "barbekyu / ochiq olovda kabob pishirish" },

      // People and recipes (Oshpaz va retsept)
      { en: "chef", uz: "bosh oshpaz / professional oshpaz" },
      { en: "recipe", uz: "retsept (taom tayyorlash yo'riqnomasi)" },

      // Taste and food quality (Ta'm va taom sifati)
      { en: "taste", uz: "ta'm / tatib ko'rmoq" },
      { en: "tasty", uz: "mazali / shirintam" },
      { en: "delicious", uz: "juda mazali / og'izda eriydigan" },
      { en: "horrible", uz: "juda yomon / bemaza / yoqimsiz" },
      { en: "spicy", uz: "achchiq / ziravorlarga boy" }
    ]
  },
  {
    id: "a2-city-transport-and-environment",
    level: "A2",
    icon: "🚦",
    title: "27) City transport, crowds & environment",
    uzTitle: "Shahar transporti, gavjumlik va muhit",
    words: [
      // Movement and traffic (Harakat va tirbandlik)
      { en: "hurry", uz: "shoshilmoq (fe'l) / shoshilish (ot: in a hurry)" },
      { en: "traffic jams", uz: "yo'l tirbandliklari / probkalar" },
      { en: "car park", uz: "avtoturargoh / parkovka (BrE: car park, AmE: parking lot)" },
      { en: "public transport", uz: "jamoat transporti (avtobus, metro, tramvay)" },

      // Crowds, culture, and pollution (Odamlar gavjumligi, madaniyat va ifloslanish)
      { en: "crowd", uz: "olomon / ko'p odamlar to'plami" },
      { en: "culture", uz: "madaniyat" },
      { en: "pollution", uz: "ifloslanish (havo yoki atrof-muhit ifloslanishi)" },
      { en: "noisy", uz: "shovqinli / sershovqin" }
    ]
  },
  {
    id: "a2-countryside-and-farming",
    level: "A2",
    icon: "🌾",
    title: "28) Countryside, farming & daily nature",
    uzTitle: "Qishloq joy, dehqonchilik va tabiat",
    words: [
      // Countryside and farming (Qishloq joy va dehqonchilik)
      { en: "countryside", uz: "qishloq joy / shahardan tashqari tabiat qo'yni" },
      { en: "farming", uz: "dehqonchilik / qishloq xo'jaligi" },
      { en: "farm", uz: "ferma / xo'jalik" },

      // Owning, keeping, and branches (Egalik qilish, boqish va shoxlar)
      { en: "own", uz: "egalik qilmoq / o'zining bo'lmoq (yer, uy yoki mol-mulk)" },
      { en: "keep", uz: "boqmoq / saqlamoq (masalan: keep animals / keep bees)" },
      { en: "branches", uz: "shoxlar (daraxt shoxlari)" },

      // Time of day in nature (Tabiatda vaqt holati)
      { en: "sunset", uz: "quyosh botishi / shom" },
      { en: "sunrise", uz: "quyosh chiqishi / tong otishi" }
    ]
  },
  {
    id: "a2-everyday-transport-and-fares",
    level: "A2",
    icon: "🚌",
    title: "29) Everyday transport, stops & fares",
    uzTitle: "Kundalik transport, bekatlar va yo'l haqi",
    words: [
      // Vehicles and cycling (Transport vositalari va velosipedda yurish)
      { en: "lorry / truck", uz: "yuk mashinasi / fura" },
      { en: "van", uz: "furgon / kichik yuk yoki yo'lovchi mashinasi" },
      { en: "motorbike", uz: "mototsikl (so'zlashuvda ko'p ishlatiladi)" },
      { en: "go by bike", uz: "velosipedda bormoq / velosipedda yurmoq" },

      // Boarding, stops, and journeys (Chiqish/tushish, bekatlar va safar)
      { en: "get on / off", uz: "avtobus, poyezd yoki samolyotga chiqmoq (get on) / tushmoq (get off)" },
      { en: "bus stop / bus station", uz: "avtobus bekati (bus stop) / avtovokzal (bus station)" },
      { en: "platform", uz: "platforma / perron (poyezd kutish joyi)" },
      { en: "journey", uz: "safar / yo'l yurish jarayoni" },
      { en: "flight", uz: "parvoz / samolyot reysi" },

      // Fares and taking transport (Yo'l haqi va transportdan foydalanish)
      { en: "fare", uz: "yo'l haqi / transport chiptasi narxi" },
      { en: "bus fare", uz: "avtobus yo'l haqi" },
      { en: "train fare", uz: "poyezd chiptasi narxi" },
      { en: "get / take", uz: "transportga minmoq / foydalanmoq (masalan: take a taxi, get the train)" }
    ]
  },
  {
    id: "a2-road-signs-junctions-and-pavements",
    level: "A2",
    icon: "🚸",
    title: "30) Road signs, junctions & crossings",
    uzTitle: "Yo'l belgilari, chorrahalar va o'tish joylari",
    words: [
      // Junctions, crossings, and walkways (Chorraha, o'tish joyi va yo'lak)
      { en: "(road) junction", uz: "yo'l chorrahasi / tutashgan joy" },
      { en: "pedestrian crossing", uz: "piyodalar o'tish joyi" },
      { en: "pavement", uz: "piyodalar yo'lagi / trotuar" },

      // Signs, speed limits, and directions (Yo'l belgilari, tezlik va yo'l)
      { en: "road signs", uz: "yo'l belgilari" },
      { en: "speed limit", uz: "tezlik chegarasi" },
      { en: "sign", uz: "belgi / ishora (yoki imzo qo'ymoq)" },
      { en: "way", uz: "yo'l / yo'nalish / usul" },

      // Condition after an incident (Hodisadan keyingi holat)
      { en: "damaged", uz: "shikastlangan / buzilgan (transport yoki mulk haqida)" }
    ]
  },
  {
    id: "a2-public-notices-and-requests",
    level: "A2",
    icon: "📢",
    title: "31) Public notices, signs & polite requests",
    uzTitle: "Jamoat joylaridagi e'lonlar va so'rovlar",
    words: [
      // Availability and admission notices (Bo'sh joy, chipta va kirish haqida)
      { en: "no vacancies", uz: "bo'sh xona yoki bo'sh o'rin yo'q (mehmonxona yoki ish haqida)" },
      { en: "sold out", uz: "barcha chiptalar yoki mahsulotlar sotilib bo'lgan" },
      { en: "museum free admission", uz: "muzeyga kirish bepul" },

      // Courtesy, parks, and queues (Odob-axloq, bog'lar va navbat e'lonlari)
      { en: "please do not disturb", uz: "iltimos, bezovta qilmang" },
      { en: "please do not feed the animals", uz: "iltimos, hayvonlarga yemish bermang" },
      { en: "keep off the grass", uz: "maysazorga kirmang / o't ustida yurmang" },
      { en: "please queue other side", uz: "iltimos, boshqa tomondan navbatga turing" }
    ]
  },
  {
    id: "a2-school-life-exams-and-subjects",
    level: "A2",
    icon: "📚",
    title: "32) School life, exams & core subjects",
    uzTitle: "Maktab hayoti, imtihonlar va asosiy fanlar",
    words: [
      // School levels and paths (Maktab bosqichlari va yo'llar)
      { en: "primary school", uz: "boshlang'ich maktab (odatda 5–11 yosh)" },
      { en: "secondary school", uz: "o'rta maktab (odatda 11–16 yoki 18 yosh)" },
      { en: "stay at school", uz: "maktabda o'qishni davom ettirmoq" },
      { en: "leave school", uz: "maktabni bitirmoq yoki maktabdan ketmoq" },
      { en: "get a job", uz: "ishga kirmoq / ish topmoq" },

      // Attending, exams, and returning (Davomat, imtihon va o'qishga qaytish)
      { en: "attend", uz: "qatnashmoq / bormoq (darsga yoki maktabga)" },
      { en: "take / do an exam", uz: "imtihon topshirmoq" },
      { en: "go back", uz: "qaytib bormoq (ta'tildan keyin maktabga)" },

      // A2 school subjects (A2 maktab fanlari)
      { en: "subjects", uz: "o'quv fanlari" },
      { en: "geography", uz: "geografiya" },
      { en: "information technology (IT)", uz: "axborot texnologiyalari / informatika" },
      { en: "physical education (PE)", uz: "jismoniy tarbiya" },
      { en: "foreign languages", uz: "chet tillari" }
    ]
  },
  {
    id: "a2-english-study-and-exams",
    level: "A2",
    icon: "📝",
    title: "33) Language study, effort & exams",
    uzTitle: "Til o'rganish, harakat va imtihon jarayoni",
    words: [
      // Pronunciation, growth, and study habits (Talaffuz, o'sish va o'qish odatlari)
      { en: "accent", uz: "talaffuz / aksent (masalan: American yoki British accent)" },
      { en: "pronunciation", uz: "talaffuz qilish tarzi" },
      { en: "increase", uz: "oshirmoq / ko'paytirmoq (masalan: increase your vocabulary)" },
      { en: "work on", uz: "ustida ishlash / biror ko'nikmani rivojlantirish" },
      { en: "try your best", uz: "qo'lidan kelganicha harakat qilmoq / bor kuchini bermoq" },
      { en: "get things wrong", uz: "xato qilmoq / noto'g'ri bajarmoq" },

      // Taking exams, essays, and grades (Imtihon topshirish, insho va baholar)
      { en: "take / do an exam", uz: "imtihon topshirmoq" },
      { en: "do / write an essay", uz: "insho yozmoq" },
      { en: "grade", uz: "baho / daraja (masalan: A, B, C yoki imtihon natijasi)" },
      { en: "do well", uz: "yaxshi natija ko'rsatmoq / muvaffaqiyatli bajarmoq" }
    ]
  },
  {
    id: "a2-university-courses-lectures-and-results",
    level: "A2",
    icon: "🏛️",
    title: "34) University courses, lectures & results",
    uzTitle: "Universitet yo'nalishlari, ma'ruzalar va natijalar",
    words: [
      // Business, law, and degrees (Biznes, huquq va daraja)
      { en: "business studies", uz: "biznes boshqaruvi / tadbirkorlik fani" },
      { en: "businessman", uz: "tadbirkor / biznesmen" },
      { en: "go into business", uz: "biznesga kirishmoq / o'z ishini boshlamoq" },
      { en: "law", uz: "huquq / yurisprudensiya" },
      { en: "degree", uz: "oliy ta'lim darajasi / bakalavr diplomi" },
      { en: "certificate", uz: "sertifikat / guvohnoma" },

      // Lectures, grades, and success (Ma'ruzalar, baholar va muvaffaqiyat)
      { en: "lecture", uz: "ma'ruza (universitet darsi)" },
      { en: "grade", uz: "baho / daraja" },
      { en: "success", uz: "muvaffaqiyat / yutuq" },
      { en: "succeed", uz: "muvaffaqiyat qozonmoq / maqsadga erishmoq" }
    ]
  },
  {
    id: "a2-jobs-services-healthcare-and-repairs",
    level: "A2",
    icon: "🩺",
    title: "35) Everyday jobs, healthcare & repairs",
    uzTitle: "Kundalik kasblar, tibbiyot va ta'mirlash",
    words: [
      // Building and repairing (Qurilish va ta'mirlash)
      { en: "builder", uz: "quruvchi / bino quruvchi usta" },
      { en: "brick", uz: "g'isht" },
      { en: "mechanic", uz: "mexanik / avtochilangar" },
      { en: "repair", uz: "ta'mirlamoq / tuzatmoq (mashina, jihoz, yo'l)" },
      { en: "mend", uz: "yamoq / tuzatmoq (ko'proq kiyim, paypoq yoki kichik buyum)" },

      // Healthcare and animals (Tibbiyot va veterinariya)
      { en: "dentist", uz: "tish shifokori / stomatolog" },
      { en: "vet", uz: "veterinar / hayvonlar shifokori" },
      { en: "treat", uz: "davolamoq / muolaja qilmoq (bemor yoki hayvonni)" },

      // Uniformed, service, and office roles (Harbiy/xavfsizlik, xizmat va boshqaruv)
      { en: "soldier", uz: "askar / harbiy xizmatchi" },
      { en: "sailor", uz: "dengizchi / matros" },
      { en: "fireman / firefighter", uz: "o't o'chiruvchi" },
      { en: "waiter / waitress", uz: "ofitsiant (erkak / ayol)" },
      { en: "shop assistant", uz: "do'kon sotuvchisi / maslahatchi" },
      { en: "cleaner", uz: "farrosh / tozalovchi" },
      { en: "manager", uz: "menejer / boshqaruvchi" }
    ]
  },
  {
    id: "a2-everyday-work-pay-and-schedule",
    level: "A2",
    icon: "📋",
    title: "36) Everyday work, pay & schedule",
    uzTitle: "Kundalik ish, maosh va ish tartibi",
    words: [
      // Jobs, starting a business, and running work (Kasblar, ish boshlash va yuritish)
      { en: "hairdresser", uz: "sartarosh (soch kesadigan va turmaklaydigan usta)" },
      { en: "set up", uz: "tashkil qilmoq / ish boshlamoq (masalan: set up a business)" },
      { en: "run", uz: "boshqarmoq / yuritmoq (kompaniya, do'kon yoki loyihani)" },
      { en: "secretary", uz: "kotib / kotiba (ish yuritish va uchrashuvlarga yordam beruvchi xodim)" },

      // Earning and making money (Pul topish)
      { en: "earn", uz: "mehnat qilib pul topmoq (maosh yoki daromad olmoq)" },
      { en: "make", uz: "pul topmoq / ishlab topmoq (masalan: make money)" },

      // Hours and time away from work (Ish soatlari va dam olish)
      { en: "fixed hours", uz: "belgilangan aniq ish soatlari" },
      { en: "extra time", uz: "qo'shimcha vaqt" },
      { en: "paid holiday", uz: "haq to'lanadigan ta'til" }
    ]
  },
  {
    id: "a2-applying-for-jobs-and-work-changes",
    level: "A2",
    icon: "📝",
    title: "37) Applying for jobs, pay rises & leaving work",
    uzTitle: "Ishga kirish, maosh oshishi va ish o'zgarishlari",
    words: [
      // Job applications, interviews, and people (Ariza, suhbat va xodim)
      { en: "apply for", uz: "ishga yoki o'ringa ariza topshirmoq (masalan: apply for a job)" },
      { en: "application", uz: "ariza / murojaat (ishga kirish arizasi)" },
      { en: "interview", uz: "suhbat / ishga kirish intervyusi" },
      { en: "employee", uz: "xodim / ishchi (kompaniyada ishlovchi odam)" },
      { en: "employer", uz: "ish beruvchi (odamlarni ishga oluvchi shaxs yoki kompaniya)" },

      // Experience, pay rise, and success (Tajriba, maosh oshishi va muvaffaqiyat)
      { en: "experience", uz: "ish tajribasi yoki hayotiy tajriba" },
      { en: "pay rise", uz: "maoshning oshirilishi (BrE: pay rise, AmE: raise)" },
      { en: "owner", uz: "ega / xo'jayin (biznes yoki mulk egasi)" },
      { en: "succeed", uz: "muvaffaqiyatga erishmoq / maqsadiga yetmoq" },

      // Quitting and being out of work (Ishdan ketish va ishsiz qolish)
      { en: "quit a job", uz: "ishni tashlamoq / ishdan ketmoq" },
      { en: "out of work", uz: "ishsiz / vaqtincha ishsiz yurgan" }
    ]
  },
  {
    id: "a2-office-equipment-colleagues-and-tasks",
    level: "A2",
    icon: "🖨️",
    title: "38) Office equipment, colleagues & daily tasks",
    uzTitle: "Ofis texnikasi, hamkasblar va kundalik vazifalar",
    words: [
      // Office machines and boards (Ofis texnikasi va e'lon taxtasi)
      { en: "noticeboard", uz: "e'lonlar taxtasi (devorga osiladigan)" },
      { en: "photocopier", uz: "nusxa ko'chirish apparati / kseroks" },
      { en: "calculator", uz: "kalkulyator / hisoblagich" },

      // People and attendance (Hamkasblar va davomat)
      { en: "colleagues", uz: "hamkasblar / birga ishlaydigan odamlar" },
      { en: "absent", uz: "kelmagan / ishda yoki darsda yo'q" },

      // Organising work, appointments, and paperwork (Ishni tashkil qilish va hujjatlar)
      { en: "arrange", uz: "rejalashtirmoq / kelishib qo'ymoq (uchrashuv yoki tadbirni)" },
      { en: "make appointments", uz: "uchrashuv yoki qabul vaqtini belgilamoq" },
      { en: "attend", uz: "qatnashmoq / ishtirok etmoq (majlis yoki tadbirda)" },
      { en: "organise", uz: "tashkil qilmoq / tartibga solmoq" },
      { en: "paperwork", uz: "qog'ozbozlik / hujjatlar bilan ishlash (sanalmaydigan ot)" },
      { en: "loads of", uz: "juda ko'p / bir talay (norasmiy: loads of work / emails)" }
    ]
  },
  {
    id: "a2-company-operations-clients-and-goals",
    level: "A2",
    icon: "🏢",
    title: "39) Company operations, staff & clients",
    uzTitle: "Kompaniya faoliyati, xodimlar va mijozlar",
    words: [
      // Setting up and staff (Tashkil etish va mutaxassislar)
      { en: "firm", uz: "firma / kompaniya (ko'proq huquq, moliya yoki xizmat sohasida)" },
      { en: "set up", uz: "tashkil etmoq / asos solmoq (kompaniya yoki biznesni)" },
      { en: "employee", uz: "xodim / ishchi" },
      { en: "accountants", uz: "buxgalterlar / hisobchilar" },
      { en: "experts", uz: "mutaxassislar / ekspertlar" },

      // Quality, delivery, and clients (Sifat, yetkazib berish va mijozlar)
      { en: "quality", uz: "sifat" },
      { en: "deliver", uz: "yetkazib bermoq (tovar yoki xizmatni mijozga)" },
      { en: "client", uz: "mijoz (xizmat ko'rsatiladigan shaxs yoki tashkilot)" },

      // Aims, achievements, and attention (Maqsad, erishish va e'tibor)
      { en: "aim", uz: "maqsad (ot) / maqsad qilib qo'ymoq (fe'l)" },
      { en: "achieve", uz: "erishmoq / qo'lga kiritmoq (maqsad yoki natijaga)" },
      { en: "attention", uz: "e'tibor / diqqat (masalan: attract attention — e'tiborni tortmoq)" }
    ]
  },
  {
    id: "a2-business-numbers-profit-and-loss",
    level: "A2",
    icon: "💰",
    title: "40) Sales changes, profit & loss",
    uzTitle: "Sotuv o'zgarishlari, foyda va zarar",
    words: [
      // Rising, falling, and staying steady (O'sish, pasayish va o'zgarmaslik)
      { en: "rise", uz: "ko'tarilmoq / oshmoq (yoki o'sish)" },
      { en: "increase", uz: "oshmoq / ko'paytirmoq (yoki o'sish)" },
      { en: "fall", uz: "tushmoq / pasaymoq (yoki pasayish)" },
      { en: "decrease", uz: "kamaymoq / kamaytirmoq (yoki kamayish)" },
      { en: "stay the same", uz: "o'zgarmay qolmoq / bir xil darajada turmoq" },
      { en: "by", uz: "...ga (farq miqdorini ko'rsatadi: rose by 5%)" },

      // Profit, loss, and payments (Foyda, zarar va to'lovlar)
      { en: "profit", uz: "foyda / sof daromad" },
      { en: "make a profit", uz: "foyda ko'rmoq / daromad qilmoq" },
      { en: "make a loss", uz: "zarar ko'rmoq / foydadan kam pul topmoq" },
      { en: "percentage", uz: "foiz / ulush" },
      { en: "charge", uz: "haq olmoq / narx belgilamoq (xizmat yoki kredit uchun)" },
      { en: "pay back", uz: "qarzni qaytarmoq / to'lab bermoq" }
    ]
  },
  {
    id: "a2-skiing-sailing-and-fitness",
    level: "A2",
    icon: "⛷️",
    title: "41) Skiing, sailing, fitness & outdoor leisure",
    uzTitle: "Chang'i, yelkanli sport, fitnes va tabiatda dam olish",
    words: [
      // Skiing and sailing (Chang'i uchish va yelkanli suzish)
      { en: "skiing", uz: "chang'i sporti / chang'ida uchish" },
      { en: "skier", uz: "chang'ichi" },
      { en: "skis", uz: "chang'ilar (birlikda: ski)" },
      { en: "ski slopes", uz: "chang'i trassalari / tog' nishablari" },
      { en: "sailing", uz: "yelkanli qayiqda suzish / yelkanli sport" },
      { en: "sailor", uz: "dengizchi / yelkanli qayiq boshqaruvchisi" },
      { en: "sail", uz: "yelkanli qayiqda suzmoq" },

      // Leisure, gym, and staying fit (Faol hordiq, zal va jismoniy shakl)
      { en: "jogging", uz: "sekin yugurish / yugurib mashq qilish" },
      { en: "camping", uz: "chodirda yashash / tabiatda lager qurib dam olish" },
      { en: "tent", uz: "chodir / palatka" },
      { en: "going to the gym", uz: "sport zaliga borish" },
      { en: "work out", uz: "sport bilan shug'ullanmoq / zalda mashq qilmoq" },
      { en: "keep fit", uz: "jismoniy formada bo'lmoq / sog'lom va tetik yurmoq" },
      { en: "yoga", uz: "yoga" },

      // Match roles (O'yin rollari)
      { en: "goalkeeper", uz: "darvozabon" },
      { en: "match", uz: "o'yin / musobaqa" }
    ]
  },
  {
    id: "a2-competitions-matches-and-results",
    level: "A2",
    icon: "🏅",
    title: "42) Competitions, matches & results",
    uzTitle: "Musobaqalar, uchrashuvlar va natijalar",
    words: [
      // Participating and competing (Qatnashish va bellashish)
      { en: "competition", uz: "musobaqa / bellashuv" },
      { en: "individual", uz: "yakka tartibdagi / shaxsiy (masalan: individual sport)" },
      { en: "take part in", uz: "qatnashmoq / ishtirok etmoq (musobaqa yoki tadbirda)" },
      { en: "play against", uz: "qarshi o'ynamoq (raqib jamoa yoki o'yinchiga)" },

      // Results, trophies, and roles (Natijalar, kubok va rollar)
      { en: "beat", uz: "yutmoq / ustun kelmoq (raqibni: beat the other team)" },
      { en: "result", uz: "natija / o'yin yakuni" },
      { en: "cup", uz: "kubok (g'olibga beriladigan sovrin yoki musobaqa)" },
      { en: "final", uz: "final / hal qiluvchi oxirgi o'yin" },
      { en: "captain", uz: "sardor / jamoa kapitani" },
      { en: "champion", uz: "chempion / musobaqa g'olibi" },
      { en: "loser", uz: "mag'lub / yutqazgan tomon" },
      { en: "goal", uz: "gol / darvozaga kiritilgan to'p" }
    ]
  },
  {
    id: "a2-books-films-creators-and-genres",
    level: "A2",
    icon: "📚",
    title: "43) Books, films, creators & genres",
    uzTitle: "Kitoblar, filmlar, ijodkorlar va janrlar",
    words: [
      // Creators, poetry, and history (Muallif, rejissyor, she'riyat va davr)
      { en: "author", uz: "muallif / yozuvchi" },
      { en: "film director", uz: "kinorejissyor / filmni suratga oluvchi bosh rahbar" },
      { en: "novel", uz: "roman (uzun badiiy kitob)" },
      { en: "poet", uz: "shoir" },
      { en: "poem", uz: "she'r" },
      { en: "century", uz: "asr / yuz yillik davr (masalan: 19th century)" },

      // Film genres, entertainment, and preferences (Kino janrlari, hordiq va istak)
      { en: "horror film", uz: "qo'rqinchli film / dahshatli kino" },
      { en: "romantic comedy", uz: "romantik komediya (ham kulgili, ham sevgi haqidagi film)" },
      { en: "entertainment", uz: "ko'ngilochar mashg'ulot / o'yin-kulgi va tomosha" },
      { en: "fancy", uz: "xohlamoq / ko'ngli tusamoq (norasmiy: Do you fancy watching a film?)" },
      { en: "main character", uz: "bosh qahramon" }
    ]
  },
  {
    id: "a2-music-tastes-players-and-releases",
    level: "A2",
    icon: "🎸",
    title: "44) Music tastes, players, stage arts & albums",
    uzTitle: "Musiqa didi, sozandalar, sahna san'ati va albomlar",
    words: [
      // Taste and genres (Musiqiy did va janrlar)
      { en: "taste in", uz: "...borasidagi did (masalan: taste in music — musiqiy did)" },
      { en: "folk music", uz: "xalq musiqasi / milliy an'anaviy musiqa" },

      // Everyday players and instruments (Kundalik sozandalar va cholg'ular)
      { en: "pianist", uz: "pianinochi" },
      { en: "guitarist", uz: "gitarachi" },
      { en: "drummer", uz: "barabanchi / nog'orachi" },
      { en: "keyboard", uz: "sintezator / elektron klavishli cholg'u" },
      { en: "keyboard player", uz: "sintezatorchi / klavishchi" },
      { en: "violin", uz: "skripka" },
      { en: "violinist", uz: "skripkachi" },

      // Opera and ballet (Opera va balet)
      { en: "opera", uz: "opera (musiqali teatr asari)" },
      { en: "opera singer", uz: "opera xonandasi" },
      { en: "ballet", uz: "balet (klassik raqs san'ati)" },
      { en: "ballet dancer", uz: "balet raqqosi / balerina" },

      // Releases and digital music (Albomlar va raqamli musiqa)
      { en: "album", uz: "albom (bir nechta qo'shiqlardan iborat to'plam)" },
      { en: "single", uz: "singl / alohida chiqarilgan bitta qo'shiq" },
      { en: "track", uz: "trek / albomdagi alohida musiqa yoki qo'shiq" },
      { en: "download", uz: "yuklab olmoq (internetdan musiqa yoki faylni)" },
      { en: "concert", uz: "konsert" }
    ]
  },
  {
    id: "a2-parades-displays-and-dressing-up",
    level: "A2",
    icon: "🎭",
    title: "45) Parades, displays & festive traditions",
    uzTitle: "Paradlar, namoyishlar va bayramona odatlar",
    words: [
      // Public shows, locations, and scale (Namoyishlar, joy va ko'lam)
      { en: "display", uz: "namoyish / tomosha (masalan: a fireworks display — mushakbozlik tomoshasi)" },
      { en: "parade", uz: "parad / ko'cha bo'ylab tantanali yurish" },
      { en: "harbour", uz: "bandargoh / port (kemalar to'xtaydigan ko'rfaz)" },
      { en: "up to", uz: "...gacha (son yoki miqdor chegarasi: up to 10,000 people)" },
      { en: "crowd", uz: "olomon / ko'p sonli odamlar to'plami" },

      // Traditions, outfits, and good luck (An'ana, maxsus kiyim va omad)
      { en: "traditional", uz: "an'anaviy / milliy" },
      { en: "dress up", uz: "bayramona yoki maxsus libos kiymoq / yasanmoq" },
      { en: "costume", uz: "maxsus libos / milliy yoki bayram kiyimi" },
      { en: "bring luck", uz: "omad keltirmoq (masalan: bring them luck — ularga omad keltirmoq)" }
    ]
  },
  {
    id: "a2-holiday-types-online-booking-and-facilities",
    level: "A2",
    icon: "🏖️",
    title: "46) Holiday types, online booking & hotel facilities",
    uzTitle: "Ta'til turlari, onlayn band qilish va mehmonxona qulayliklari",
    words: [
      // Holiday types (Ta'til va hordiq turlari)
      { en: "family holiday", uz: "oilaviy ta'til / oila bilan dam olish" },
      { en: "beach holiday", uz: "sohilbo'yi ta'tili / dengiz bo'yida dam olish" },
      { en: "skiing holiday", uz: "chang'i ta'tili / tog'da chang'i uchish safari" },
      { en: "adventure holiday", uz: "sarguzashtli ta'til (tog'ga chiqish, rafting va faol sayohat)" },
      { en: "weekend break", uz: "dam olish kunlaridagi qisqa sayohat" },

      // Online booking, reviews, and hotel stay (Onlayn bron, sharhlar va mehmonxona)
      { en: "book online", uz: "internet orqali band qilmoq / bron qilmoq" },
      { en: "reviews", uz: "sharhlar / avvalgi mehmonlarning fikr va baholari" },
      { en: "central heating", uz: "markaziy isitish tizimi" },
      { en: "air conditioning", uz: "konditsioner / havo sovutish tizimi" },
      { en: "reception", uz: "qabulxona / mehmonxonada ro'yxatga olish joyi" },
      { en: "check in", uz: "mehmonxonaga joylashmoq / ro'yxatdan o'tmoq" },
      { en: "check out", uz: "mehmonxonadan chiqib ketmoq / kalitni topshirib hisob-kitob qilmoq" },
      { en: "guest", uz: "mehmon (mehmonxonada yashovchi mijoz)" }
    ]
  },
  {
    id: "a2-airport-check-in-boarding-and-flight",
    level: "A2",
    icon: "🛂",
    title: "47) Airport check-in, boarding & flight process",
    uzTitle: "Aeroportda ro'yxatdan o'tish, chiqish va parvoz jarayoni",
    words: [
      // Departures, check-in, and luggage (Jo'nash jadvali, ro'yxatdan o'tish va yuk)
      { en: "departures board", uz: "jo'nashlar tablosi / reyslar jadvali ekrani" },
      { en: "flight number", uz: "reys raqami (masalan: HY 101)" },
      { en: "destination", uz: "boriladigan manzil / parvoz nuqtasi" },
      { en: "check-in / check-in desk", uz: "ro'yxatdan o'tish / yo'lovchi va yukni ro'yxatga olish peshtaxtasi" },
      { en: "weigh", uz: "tarozida tortmoq / og'irligini o'lchamoq (yukni)" },
      { en: "hand luggage", uz: "qo'l yuki (samolyot saloniga olib chiqiladigan kichik sumka)" },
      { en: "trolley", uz: "yuk aravachasi (aeroport yoki supermarket aravachasi)" },

      // Security, boarding, and flight stages (Nazorat, samolyotga chiqish va parvoz)
      { en: "boarding card", uz: "samolyotga chiqish taloni" },
      { en: "passport control", uz: "pasport nazorati" },
      { en: "check your passport", uz: "pasportingizni tekshirmoq" },
      { en: "duty free", uz: "bojsiz savdo do'koni (aeroportdagi soliqsiz do'kon)" },
      { en: "board the plane", uz: "samolyotga chiqmoq / bortga ko'tarilmoq" },
      { en: "announcement", uz: "e'lon / aeroport yoki samolyotdagi ovozli xabar" },
      { en: "delays", uz: "kechikishlar (reysning belgilangan vaqtdan kech qolishi)" },
      { en: "take off", uz: "havoga ko'tarilmoq / uchib ketmoq (samolyot haqida)" },
      { en: "land", uz: "yerga qo'nmoq (samolyot haqida)" }
    ]
  },
  {
    id: "a2-hotels-check-in-and-restaurant-orders",
    level: "A2",
    icon: "🛎️",
    title: "48) Hotels, check-in & restaurant dining",
    uzTitle: "Mehmonxonalar, ro'yxatdan o'tish va restoranda ovqatlanish",
    words: [
      // Hotel amenities and rooms (Mehmonxona sharoitlari va xonalar)
      { en: "internet access", uz: "internetga ulanish imkoniyati / Wi-Fi" },
      { en: "parking", uz: "avtoturargoh / mashina qo'yish joyi" },
      { en: "single", uz: "bir kishilik xona (single room)" },
      { en: "double", uz: "ikki kishilik bitta katta karavotli xona (double room)" },
      { en: "available", uz: "bo'sh / mavjud (foydalanish uchun tayyor)" },

      // Reception, check-in, and stay (Qabulxona, joylashish va qolish)
      { en: "at reception", uz: "qabulxonada / mehmonxonada ro'yxatga olish joyida" },
      { en: "check in", uz: "mehmonxonaga kelib joylashmoq / ro'yxatdan o'tmoq" },
      { en: "stay", uz: "mehmonxonada qolmoq / yashamoq" },
      { en: "check out", uz: "mehmonxonadan ketishda hisob-kitob qilib kalitni topshirmoq" },
      { en: "buffet", uz: "shved stoli / o'z-o'ziga xizmat ko'rsatish dasturxoni" },

      // Restaurants and ordering (Restoran va buyurtma berish)
      { en: "book a table", uz: "restorandan stol band qilmoq" },
      { en: "menu", uz: "taomnoma / menyu" },
      { en: "order", uz: "buyurtma bermoq (taom yoki ichimlik)" },
      { en: "bill", uz: "hisob varaqasi / to'lov cheki" }
    ]
  },
  {
    id: "a2-cafes-drinks-pastries-and-sizes",
    level: "A2",
    icon: "☕",
    title: "49) Cafes: drinks, pastries & serving options",
    uzTitle: "Kafelar: ichimliklar, shirinliklar va buyurtma turlari",
    words: [
      // Popular cafe drinks (Ommabop kafe ichimliklari)
      { en: "cappuccino", uz: "kapuchino (ustida ko'pikli sut bo'lgan qahva)" },
      { en: "latte", uz: "latte (ko'p sutli yumshoq qahva)" },
      { en: "black coffee", uz: "qora qahva (sutsiz va qaymoqsiz)" },
      { en: "smoothie", uz: "smuzi (meva va sut yoki yogurt bilan tayyorlangan quyuq ichimlik)" },

      // Snacks and sweet treats (Yengil tamaddilar va shirinliklar)
      { en: "crisps", uz: "chips / qarsildoq kartoshka bo'laklari" },
      { en: "muffin", uz: "maffin (yumshoq kichik keks)" },
      { en: "cupcake", uz: "kapkeyk (usti kremli kichik pirojniy)" },
      { en: "croissant", uz: "kruassan (yarim oy shaklidagi qatlama fransuz bulochkasi)" },

      // Sizes, dietary options, and eating in/out (Hajm, parhez va buyurtma usuli)
      { en: "regular", uz: "o'rtacha hajmdagi (ichimlik yoki porsiya o'lchami)" },
      { en: "large", uz: "katta hajmdagi" },
      { en: "take away", uz: "o'zi bilan olib ketish (kafeda o'tirmasdan)" },
      { en: "to have in", uz: "kafening o'zida o'tirib yeyish yoki ichish uchun" },
      { en: "vegetarian", uz: "vegetarian / go'shtsiz (faqat o'simlik va sut mahsulotlaridan)" },
      { en: "counter", uz: "peshtaxta / buyurtma beriladigan va to'lanadigan joy" }
    ]
  },
  {
    id: "a2-sightseeing-places-and-activities",
    level: "A2",
    icon: "🗺️",
    title: "50) Sightseeing, landmarks & holiday activities",
    uzTitle: "Diqqatga sazovor joylar va sayohat mashg'ulotlari",
    words: [
      // Landmarks, guidebooks, and souvenirs (Obidalar, yo'lko'rsatkich va esdaliklar)
      { en: "sightseeing", uz: "diqqatga sazovor joylarni tomosha qilish / shahar aylanish" },
      { en: "fountain", uz: "favvora / fontan" },
      { en: "statue", uz: "haykal / monument" },
      { en: "guidebook", uz: "sayyohlar uchun yo'lko'rsatkich kitob" },
      { en: "souvenir", uz: "esdalik sovg'asi / suvenir (sayohatdan olinadigan)" },

      // Exploring and enjoying the trip (Kezish va ta'tildan zavqlanish)
      { en: "explore", uz: "o'rganmoq / yangi joylarni aylanib kashf qilmoq" },
      { en: "have a look round", uz: "atrofni aylanib ko'zdan kechirmoq / tomosha qilmoq" },
      { en: "get lost", uz: "adashib qolmoq / yo'lni yo'qotib qo'ymoq" },
      { en: "have a lovely time", uz: "vaqtni juda maroqli va ajoyib o'tkazmoq" },
      { en: "tourist", uz: "sayyoh / turist" }
    ]
  },
  {
    id: "a2-seaside-resorts-activities-and-sunbathing",
    level: "A2",
    icon: "🏖️",
    title: "51) Seaside resorts, beach activities & sunbathing",
    uzTitle: "Dengiz kurortlari, sohil o'yinlari va quyoshda toblanish",
    words: [
      // Seaside places and beaches (Sohilbo'yi joylari)
      { en: "coast", uz: "dengiz qirg'og'i / sohilbo'yi hududi" },
      { en: "seaside resort", uz: "dengiz bo'yidagi dam olish maskani / kurort shaharcha" },
      { en: "sandy", uz: "qumli / qum bilan qoplangan (masalan: a sandy beach)" },

      // Water sports and beach activities (Suv sporti va plyaj mashg'ulotlari)
      { en: "surfing", uz: "serfing (maxsus taxtada katta to'lqinlar ustida uchish)" },
      { en: "diving", uz: "suv ostiga sho'ng'ish / dayving" },
      { en: "play volleyball", uz: "voleybol o'ynamoq (masalan: beach volleyball)" },
      { en: "go for a swim", uz: "cho'milgani bormoq / bir oz suzib kelmoq" },

      // Sunbathing and essentials (Quyoshda toblanish va kerakli buyumlar)
      { en: "sunbathe", uz: "quyoshda toblanmoq / oftobda yotmoq" },
      { en: "sunbathing", uz: "quyoshda toblanish jarayoni" },
      { en: "suntan", uz: "quyoshda qorayish / badanga tushgan qoramtir rang" },
      { en: "sun cream", uz: "quyoshdan saqlovchi krem" },
      { en: "sunglasses", uz: "quyoshdan saqlovchi ko'zoynak" }
    ]
  },
  {
    id: "a2-press-articles-and-tv-programmes",
    level: "A2",
    icon: "📰",
    title: "52) Press, articles, reporters & TV programmes",
    uzTitle: "Matbuot, maqolalar, muxbirlar va teledasturlar",
    words: [
      // Newspapers, articles, and journalists (Gazetalar, maqolalar va jurnalistlar)
      { en: "article", uz: "maqola (gazeta, jurnal yoki saytdagi yozma material)" },
      { en: "headline", uz: "sarlavha (gazeta maqolasining katta harflar bilan yozilgan nomi)" },
      { en: "reporter", uz: "muxbir / voqea joyidan xabar tayyorlovchi jurnalist" },
      { en: "journalist", uz: "jurnalist / matbuot, TV yoki radio uchun yangilik yozuvchi mutaxassis" },
      { en: "advert", uz: "reklama / qisqa e'lon" },

      // TV programmes, channels, and celebrities (Teledasturlar, kanallar va mashhurlar)
      { en: "the weather forecast", uz: "ob-havo ma'lumoti / ob-havo bashorati" },
      { en: "documentary", uz: "hujjatli film / haqiqiy voqealar, tabiat yoki tarix haqidagi ko'rsatuv" },
      { en: "a series", uz: "serial / bir necha qismdan iborat teledastur yoki kino" },
      { en: "celebrity", uz: "mashhur shaxs / kino, sport yoki musiqa yulduzi" },
      { en: "well-known", uz: "taniqli / ko'pchilikka yaxshi ma'lum" },
      { en: "station", uz: "radiostansiya yoki telekanal" },
      { en: "podcast", uz: "podkast / internetdan tinglanadigan audio dastur yoki suhbat" },
      { en: "interview", uz: "intervyu / savol-javob tarzidagi suhbat" }
    ]
  },
  {
    id: "a2-phoning-etiquette-availability-and-opinions",
    level: "A2",
    icon: "📲",
    title: "53) Phone conversations, availability & opinions",
    uzTitle: "Telefon suhbati, mavjudlik va fikr bildirish",
    words: [
      // Starting and identifying a call (Qo'ng'iroqni boshlash va o'zini tanishtirish)
      { en: "could I speak to", uz: "...bilan gaplashsam maylimi? (muloyim murojaat)" },
      { en: "who's calling", uz: "kim qo'ng'iroq qilyapti? / kim bilan gaplashyapman?" },
      { en: "my name is", uz: "mening ismim ... (o'zini tanishtirish)" },
      { en: "is that ...", uz: "bu ...mi? (telefonda suhbatdoshni aniqlash)" },
      { en: "it's ...", uz: "bu menman / bu ... (telefonda o'zini aytish)" },

      // Returning calls, busy lines, and numbers (Qayta qo'ng'iroq, bandlik va raqamlar)
      { en: "phone back", uz: "qaytib qo'ng'iroq qilmoq" },
      { en: "engaged", uz: "band / liniya boshqa suhbat bilan band" },
      { en: "out", uz: "uyda yoki joyida yo'q / tashqariga chiqib ketgan" },
      { en: "emergency number", uz: "favqulodda yordam raqami (tez yordam, o't o'chirish, politsiya)" },

      // Frequency and stating opinions (Takroriylik va fikr bildirish)
      { en: "mostly", uz: "ko'pincha / asosan" },
      { en: "mainly", uz: "asosan / eng ko'p darajada" },
      { en: "in my opinion", uz: "mening fikrimcha / menimcha" }
    ]
  },
  {
    id: "a2-computer-actions-keys-and-peripherals",
    level: "A2",
    icon: "🖱️",
    title: "54) Computer keys, actions, menus & accessories",
    uzTitle: "Klaviatura tugmalari, kompyuter amallari, menyu va qurilmalar",
    words: [
      // Logging in and out (Tizimga kirish va chiqish)
      { en: "username", uz: "foydalanuvchi nomi / login" },
      { en: "log in / on", uz: "tizimga kirmoq / akkauntga kirish" },
      { en: "log out / off", uz: "tizimdan chiqmoq / akkauntdan chiqish" },
      { en: "exit", uz: "dastur yoki oynadan chiqmoq" },

      // Keys, mouse, and interface (Tugmalar, sichqoncha va interfeys)
      { en: "enter", uz: "Enter tugmasi / buyruqni tasdiqlash yoki yangi qatorga o'tish" },
      { en: "escape key", uz: "Escape (Esc) tugmasi / amalni bekor qilish tugmasi" },
      { en: "spacebar", uz: "probel tugmasi / so'zlar orasida bo'sh joy qoldiruvchi tugma" },
      { en: "mouse mat", uz: "sichqoncha gilamchasi / tagligi" },
      { en: "double-click", uz: "ikki marta bosmoq (sichqoncha tugmasini tez ikki marta bosish)" },
      { en: "icon", uz: "belgi / ekrandagi kichik rasm-yorliq" },
      { en: "file menu", uz: "Fayl menyusi" },

      // Editing files and devices (Fayllarni tahrirlash va qo'shimcha qurilmalar)
      { en: "create", uz: "yaratmoq / yangi fayl yoki papka ochmoq" },
      { en: "cut", uz: "kesib olmoq (matn yoki faylni boshqa joyga ko'chirish uchun)" },
      { en: "copy", uz: "nusxa olmoq" },
      { en: "paste", uz: "joylashtirmoq / qo'ymoq (nusxa olingan yoki kesilgan narsani)" },
      { en: "memory stick", uz: "fleshka / USB xotira qurilmasi" },
      { en: "webcam", uz: "veb-kamera / videoaloqa kamerasi" },
      { en: "microphone", uz: "mikrofon" }
    ]
  },
  {
    id: "a2-email-browsing-online-shopping-and-blogs",
    level: "A2",
    icon: "🛒",
    title: "55) Email replies, browsing, online shopping & blogs",
    uzTitle: "Xatlarga javob berish, saytlar, onlayn xarid va bloglar",
    words: [
      // Email habits and attachments (Pochta odatlari va biriktirilgan fayllar)
      { en: "reply to", uz: "javob bermoq / javob yozmoq (xat yoki xabarga)" },
      { en: "regularly", uz: "muntazam ravishda / doimiy" },
      { en: "attachment", uz: "biriktirilgan fayl (elektron xatga qo'shib yuboriladigan hujjat yoki rasm)" },
      { en: "dot", uz: "nuqta (veb-manzil yoki elektron pochtada, masalan: .com)" },

      // Going online, searching, and media (Internetga chiqish, qidiruv va media)
      { en: "on the internet", uz: "internetda / internet tarmog'ida" },
      { en: "go online", uz: "internetga kirmoq / tarmoqqa ulanmoq" },
      { en: "browser", uz: "brauzer (saytlarni ochuvchi dastur, masalan: Chrome, Safari)" },
      { en: "do an internet search", uz: "internetda qidiruv o'tkazmoq / biror narsani qidirib topmoq" },
      { en: "video clip", uz: "videorolik / qisqa video" },

      // Online shopping and blogging (Onlayn savdo va blog yuritish)
      { en: "item", uz: "mahsulot / buyum (sayt yoki savatdagi alohida narsa)" },
      { en: "add to basket / bag", uz: "savatga qo'shmoq (onlayn do'konda)" },
      { en: "checkout", uz: "to'lov va buyurtmani rasmiylashtirish bo'limi" },
      { en: "blog", uz: "blog / shaxsiy yoki mavzuli onlayn kundalik sayt" },
      { en: "blogger", uz: "bloger / blog yurituvchi muallif" }
    ]
  },
  {
    id: "a2-politics-parties-leaders-and-government-actions",
    level: "A2",
    icon: "🗳️",
    title: "56) Political parties, leaders & government actions",
    uzTitle: "Siyosiy partiyalar, rahbarlar va hukumat faoliyati",
    words: [
      // Elections, parties, and leadership (Saylov, partiya va boshqaruv)
      { en: "general election", uz: "umumxalq saylovi (butun mamlakat bo'ylab o'tkaziladigan saylov)" },
      { en: "elect", uz: "saylamoq / ovoz berib tanlamoq" },
      { en: "political party", uz: "siyosiy partiya" },
      { en: "Prime Minister", uz: "Bosh vazir / hukumat rahbari" },
      { en: "power", uz: "hokimiyat / siyosiy kuch va vakolat" },
      { en: "powerful", uz: "kuchli / katta ta'sir va hokimiyatga ega" },
      { en: "in power", uz: "hokimiyat tepasida / davlatni boshqarayotgan holatda" },

      // Beliefs, public services, and fairness (Qarashlar, ta'minot va adolat)
      { en: "believe in", uz: "...ga ishonmoq / biror g'oya yoki qadriyat tarafdori bo'lmoq" },
      { en: "provide", uz: "ta'minlamoq / yetkazib bermoq (ta'lim, tibbiyot yoki yordam bilan)" },
      { en: "unfair", uz: "adolatsiz / nohaq" },
      { en: "cut", uz: "qisqartirmoq / kamaytirmoq (byudjet, xarajat yoki soliqlarni)" },
      { en: "equally", uz: "teng ravishda / bir xilda va adolatli tarzda" }
    ]
  },
  {
    id: "a2-global-warming-drought-and-energy-saving",
    level: "A2",
    icon: "♻️",
    title: "57) Global warming, drought, recycling & saving energy",
    uzTitle: "Global isish, qurg'oqchilik, qayta ishlash va energiyani tejash",
    words: [
      // Warming, drought, and environment (Isish, qurg'oqchilik va atrof-muhit)
      { en: "global warming", uz: "global isish (yer yuzida o'rtacha haroratning ko'tarilishi)" },
      { en: "drought", uz: "qurg'oqchilik (uzoq muddat yog'ingarchilik bo'lmasligi va suv tanqisligi)" },
      { en: "environment", uz: "atrof-muhit / tabiat" },
      { en: "pollution", uz: "ifloslanish (havo, suv yoki tuproqning ifloslanishi)" },

      // Recycling, waste, and energy efficiency (Qayta ishlash, chiqindi va energiya tejamkorligi)
      { en: "recycle", uz: "qayta ishlamoq (qog'oz, shisha, plastmassa kabi chiqindilarni)" },
      { en: "waste", uz: "isrof qilmoq yoki chiqindi (suv, energiya yoki ortiqcha narsalar)" },
      { en: "save energy", uz: "energiyani tejamoq (elektr yoki issiqlikni kamroq sarflamoq)" },
      { en: "light bulb", uz: "lampochka / yoritish chirog'i" },
      { en: "energy-efficient", uz: "energiya tejaydigan / kam energiya sarflaydigan" }
    ]
  },
  {
    id: "a2-conflict-attack-defence-and-escape",
    level: "A2",
    icon: "🛡️",
    title: "58) Conflict: attack, defence, weapons & escape",
    uzTitle: "To'qnashuv: hujum, mudofaa, qurollar va qochish",
    words: [
      // Attack, defence, and enemies (Hujum, himoya va dushman)
      { en: "attack", uz: "hujum qilmoq / hamla qilmoq (yoki hujum)" },
      { en: "defend", uz: "mudofaa qilmoq / hujumdan himoya qilmoq" },
      { en: "protect", uz: "himoya qilmoq / xavf-xatardan asramoq" },
      { en: "enemy", uz: "dushman / qarshi tomondagi raqib kuchlar" },

      // Weapons, shooting, and hiding (Qurol, otishma va yashirinish)
      { en: "carry a gun", uz: "qurol ko'tarib yurmoq / qurollangan bo'lmoq" },
      { en: "bomb", uz: "bomba / portlovchi qurilma" },
      { en: "shoot", uz: "o'q uzmoq / otmoq (quroldan)" },
      { en: "hide", uz: "yashirinmoq / berkinmoq" },
      { en: "escape", uz: "qochmoq / asirlik yoki xavfdan qutulib chiqmoq" },
      { en: "search", uz: "qidirmoq / tintuv qilmoq (odam yoki binoni tekshirmoq)" }
    ]
  },
  {
    id: "a2-time-prepositions-duration-and-punctuality",
    level: "A2",
    icon: "🕰️",
    title: "59) Time prepositions, duration & being on time",
    uzTitle: "Vaqt predloglari, davomiylik va o'z vaqtida bo'lish",
    words: [
      // Being on time and time expressions (O'z vaqtida bo'lish va vaqt iboralari)
      { en: "on time", uz: "o'z vaqtida / belgilangan aniq daqiqada (kechikmasdan)" },
      { en: "in time", uz: "vaqtida / kech qolmasdan, ulgurib (masalan: in time for the train)" },
      { en: "have time for", uz: "...uchun vaqti bo'lmoq" },
      { en: "the next time", uz: "keyingi safar / kelasi gal" },
      { en: "the last time", uz: "oxirgi marta / so'nggi safar" },
      { en: "at the same time", uz: "bir vaqtning o'zida / ayni paytda" },

      // Time prepositions and duration (Vaqt predloglari va davomiylik)
      { en: "since", uz: "...dan beri (ma'lum bir vaqt nuqtasidan boshlab, masalan: since 2020)" },
      { en: "during", uz: "davomida / mobaynida (masalan: during the lesson)" },
      { en: "by", uz: "...gacha / ko'pi bilan o'sha vaqtgacha (masalan: by Friday)" },
      { en: "take", uz: "vaqt olmoq / ketmoq (masalan: It takes us 20 minutes)" },
      { en: "last", uz: "davom etmoq (masalan: The film lasts for two hours)" },
      { en: "last long", uz: "uzoq davom etmoq / ko'pga cho'zilmoq" },

      // Past, present, and century (O'tgan, hozirgi va asr)
      { en: "recently", uz: "yaqinda / yaqin orada" },
      { en: "nowadays", uz: "hozirgi kunda / bugungi zamonda" },
      { en: "century", uz: "asr / yuz yillik davr" }
    ]
  },
  {
    id: "a2-fractions-percentages-zero-and-arithmetic",
    level: "A2",
    icon: "➗",
    title: "60) Fractions, percentages, zero & basic arithmetic",
    uzTitle: "Kasrlar, foizlar, nol va asosiy arifmetik amallar",
    words: [
      // Zero, negative numbers, and repeating digits (Nol, manfiy sonlar va juft raqam)
      { en: "zero", uz: "nol (harorat, hisob va matematikada)" },
      { en: "oh", uz: "nol (telefon raqamlari va xona raqamlarini aytishda)" },
      { en: "nought", uz: "nol (o'nlik kasrlarda, masalan: nought point five — 0.5)" },
      { en: "minus", uz: "minus / manfiy (harorat yoki ayirishda, masalan: minus five)" },
      { en: "double", uz: "ikki barobar / raqam aytishda ikkita bir xil raqam (masalan: double seven)" },

      // Fractions, decimals, and percentages (Kasrlar, o'nlik kasr va foiz)
      { en: "a half", uz: "yarim / ikkidan bir qism (1/2)" },
      { en: "quarter", uz: "chorak / to'rtdan bir qism (1/4)" },
      { en: "three quarters", uz: "to'rtdan uch qism (3/4)" },
      { en: "point", uz: "butun / o'nlik kasrlardagi nuqta (masalan: three point five — 3.5)" },
      { en: "per cent", uz: "foiz (yuzdan bir ulush, %)" },

      // Spoken arithmetic and calculator (Og'zaki arifmetika va kalkulyator)
      { en: "plus / and", uz: "qo'shuv / plyus (masalan: four plus two)" },
      { en: "equals / is", uz: "teng / bo'ladi (masalan: four plus two equals six)" },
      { en: "multiplied by / times", uz: "ko'paytirilgan (masalan: three times four)" },
      { en: "divided by", uz: "bo'lingan (masalan: ten divided by two)" },
      { en: "calculator", uz: "kalkulyator / hisoblagich" }
    ]
  },
  {
    id: "a2-distance-expressions-units-and-extreme-sizes",
    level: "A2",
    icon: "📏",
    title: "61) Distance phrases, units & extreme sizes",
    uzTitle: "Masofa iboralari, birliklar va juda katta/kichik hajmlar",
    words: [
      // Units of distance and length (Masofa va uzunlik birliklari)
      { en: "mile", uz: "milya (taxminan 1.6 kilometrga teng masofa birligi)" },
      { en: "foot", uz: "fut (taxminan 30.5 santimetrga teng uzunlik birligi)" },
      { en: "inch", uz: "dyuym (taxminan 2.54 santimetrga teng uzunlik birligi)" },

      // Everyday distance and direction expressions (Kundalik masofa va yo'nalish iboralari)
      { en: "ten minutes' walk", uz: "o'n daqiqalik piyoda yo'l" },
      { en: "just around the corner", uz: "juda yaqin joyda / burilishning shundoq orqasida" },
      { en: "(quite) a long way", uz: "ancha uzoq yo'l / olis masofa" },
      { en: "up / down", uz: "ko'cha yoki yo'l bo'ylab yuqoriga yoki pastga (masalan: just up the road)" },

      // Extreme size adjectives (Juda katta va juda kichik hajm sifatlari)
      { en: "huge", uz: "bahaybat / juda katta" },
      { en: "enormous", uz: "ulkan / nihoyatda katta" },
      { en: "giant", uz: "gigant / ulkan hajmdagi" },
      { en: "tiny", uz: "mitti / juda kichkina" }
    ]
  },
  {
    id: "a2-materials-patterns-and-object-descriptions",
    level: "A2",
    icon: "🧣",
    title: "62) Materials, patterns, styles & object descriptions",
    uzTitle: "Materiallar, chiziqlar, uslub va buyumlarni tasvirlash",
    words: [
      // Fabrics, metals, and derived adjectives (Matolar, metallar va yasama sifatlar)
      { en: "cotton", uz: "paxta / paxta matosi" },
      { en: "leather", uz: "charm / teri (sumka, poyabzal yoki kurtka materiali)" },
      { en: "wooden", uz: "yog'ochdan yasalgan / taxta" },
      { en: "gold", uz: "oltin / tilla (yoki tillarang)" },
      { en: "silver", uz: "kumush (yoki kumushrang)" },

      // Patterns, style, and authenticity (Naqsh, uslub va haqiqiylik)
      { en: "stripes", uz: "yo'l-yo'l chiziqlar (kiyim yoki matodagi)" },
      { en: "stylish", uz: "zamonaviy va didli / bejirim" },
      { en: "real", uz: "haqiqiy / sun'iy yoki o'yinchoq bo'lmagan (masalan: real leather)" },
      { en: "national", uz: "milliy (masalan: national dress / national flag)" },

      // Additional shapes and colour shades (Qo'shimcha shakl va rang tuslari)
      { en: "triangle", uz: "uchburchak" },
      { en: "light", uz: "och (rang haqida, masalan: light blue)" },
      { en: "dark", uz: "to'q (rang haqida, masalan: dark green)" }
    ]
  },
  {
    id: "a2-containers-packaging-slices-and-quantities",
    level: "A2",
    icon: "🥫",
    title: "63) Packaging, slices, bunches & everyday quantities",
    uzTitle: "Qadoqlar, bo'laklar, dasta va kundalik miqdorlar",
    words: [
      // Food packaging and containers (Oziq-ovqat qadoqlari va idishlar)
      { en: "a jar of", uz: "bir banka ... (murabbo, asal yoki qahva)" },
      { en: "a bowl of", uz: "bir kosa / bir piyola ... (sho'rva, guruch yoki salat)" },
      { en: "a packet of", uz: "bir pachka / bir o'ram ... (pechenye, choy yoki chips)" },
      { en: "a can of", uz: "bir tunuka banka ... (gazli ichimlik yoki pivo)" },
      { en: "a carton of", uz: "bir quti ... (sharbat yoki sut uchun karton qadoq)" },
      { en: "a tin of", uz: "bir konserva banka ... (baliq, loviya yoki pomidor)" },
      { en: "a bar of", uz: "bir plitka yoki bir bo'lak ... (shokolad yoki sovun)" },

      // Slices, bunches, and small/indefinite quantities (Bo'laklar, dasta va noaniq miqdor)
      { en: "a slice of", uz: "bir tilim / bir bo'lak ... (non, pishloq, tort yoki pitsa)" },
      { en: "a bunch of", uz: "bir dasta / bir shingil ... (gul, uzum, banan yoki kalit)" },
      { en: "a bit of", uz: "bir oz / bir chimdim ... (maslahat, vaqt yoki ovqat)" },
      { en: "a couple of", uz: "bir-ikkita / bir juft (taxminan ikkita)" },
      { en: "several", uz: "bir nechta (uch-to'rtta yoki undan ko'proq)" }
    ]
  },
  {
    id: "a2-excuses-cancelling-and-warm-thanks",
    level: "A2",
    icon: "🙏",
    title: "64) Excuses, cancelling, oversleeping & warm thanks",
    uzTitle: "Uzr keltirish, bekor qilish, uxlab qolish va samimiy minnatdorchilik",
    words: [
      // Excuses, cancelling, and oversleeping (Uzr, bekor qilish va uxlab qolish)
      { en: "excuse", uz: "uzr / bahona (kechikish yoki kelmaslik sababi)" },
      { en: "cancel", uz: "bekor qilmoq (uchrashuv, reja yoki buyurtmani)" },
      { en: "overslept", uz: "uyqudan kech turib qolgan / uxlab qolgan (kechikish sababi)" },

      // Responding to thanks and informal thanks (Minnatdorchilikka javob va norasmiy rahmat)
      { en: "not at all", uz: "hechqisi yo'q / arzimaydi (minnatdorchilikka muloyim javob)" },
      { en: "cheers", uz: "rahmat / tashakkur (do'stona va norasmiy shaklda)" },
      { en: "that is very kind of you", uz: "bu sizning juda olijanobligingiz / juda mehribonsiz" }
    ]
  },
  {
    id: "a2-granting-permission-accepting-and-preferences",
    level: "A2",
    icon: "💬",
    title: "65) Asking/granting permission, responding to ideas & preferences",
    uzTitle: "Ruxsat so'rash/berish, taklifga munosabat va afzal ko'rish",
    words: [
      // Permission and welcoming someone (Ruxsat va bemalollik bildirish)
      { en: "May / could I", uz: "...mumkinmi? (ruxsat so'rash)" },
      { en: "go ahead", uz: "marhamat / davom etavering / bemalol boshlang" },
      { en: "help yourself", uz: "bemalol oling / tortinmang (ovqat, ichimlik yoki narsaga nisbatan)" },

      // Suggestions, agreement, and preference (Taklif, qo'shilish va afzal ko'rish)
      { en: "we could", uz: "biz ... qilishimiz mumkin (yumshoq taklif)" },
      { en: "sounds good", uz: "yaxshi eshitilyapti / zo'r fikr (taklifga ijobiy javob)" },
      { en: "If you like", uz: "xohlasangiz / agar sizga ma'qul bo'lsa" },
      { en: "I do not mind", uz: "farqi yo'q / menga baribir (ixtiyorni suhbatdoshga qoldirish)" },
      { en: "I would rather", uz: "men ...ni afzal ko'raman / ...ganim yaxshiroq" }
    ]
  },
  {
    id: "a2-expressing-opinions-agreeing-and-countering",
    level: "A2",
    icon: "💭",
    title: "66) Giving opinions, agreeing & polite counter-arguments",
    uzTitle: "Fikr bildirish, rozi bo'lish va muloyim e'tiroz",
    words: [
      // Asking and stating personal opinions (Fikr so'rash va shaxsiy fikr aytish)
      { en: "How do you feel about", uz: "...ga munosabatingiz qanday? / ...haqida qanday fikrdasiz?" },
      { en: "I feel", uz: "meningcha / men shunday his qilamanki..." },
      { en: "in my opinion", uz: "mening fikrimcha / menimcha" },
      { en: "personally", uz: "shaxsan o'zim / menga kelsak" },
      { en: "I do not think it is", uz: "menimcha unday emas / bu to'g'ri deb o'ylamayman" },
      { en: "according to", uz: "...ga ko'ra / ...ning fikricha" },

      // Agreeing and polite disagreement (Rozi bo'lish va muloyim qarshi fikr)
      { en: "I totally agree (with you)", uz: "men (sizga) to'liq qo'shilaman / yuz foiz fikringizga qo'shilaman" },
      { en: "that is true, but", uz: "bu to'g'ri, lekin... (muloyim e'tiroz boshlash)" },
      { en: "I see what you mean", uz: "nima demoqchi ekanligingizni tushunib turibman" },
      { en: "absolutely right / wrong", uz: "mutlaqo haq / mutlaqo noto'g'ri" }
    ]
  },
  {
    id: "a2-preferences-agreement-responses-and-past-habits",
    level: "A2",
    icon: "⚖️",
    title: "67) Preferences, agreeing/disagreeing responses, interests & used to",
    uzTitle: "Afzal ko'rish, qo'shilish/qo'shilmaslik javoblari, qiziqishlar va o'tgan odat",
    words: [
      // Preferences and neutrality (Afzal ko'rish va befarqlik)
      { en: "would you prefer", uz: "...ni afzal ko'rasizmi? / qaysi birini ma'qul ko'rasiz?" },
      { en: "I would prefer to", uz: "men ...ni afzal ko'raman / ...ganim ma'qulroq" },
      { en: "I would rather", uz: "men ...ni ma'qul ko'raman / ...ganim yaxshiroq" },
      { en: "I do not mind", uz: "farqi yo'q / menga baribir" },

      // Short agreement and disagreement responses (Qisqa qo'shilish va qarshi javoblar)
      { en: "me too", uz: "men ham shunday / menga ham" },
      { en: "so do I", uz: "men ham (oddiy fe'llar bilan ijobiy javob)" },
      { en: "so am I", uz: "men ham (to be yoki davomiy shakllar bilan ijobiy javob)" },
      { en: "me neither", uz: "men ham emas / menga ham yo'q (inkor javob)" },
      { en: "neither am I", uz: "men ham emasman (to be bilan inkor javob)" },
      { en: "neither can I", uz: "men ham qila olmayman (can bilan inkor javob)" },

      // Interests and past habits (Qiziqishlar va o'tmishdagi odat)
      { en: "interests", uz: "qiziqishlar / mashg'ulotlar" },
      { en: "used to", uz: "ilgari ... qilardi / avvalgi odat yoki holat" }
    ]
  },
  {
    id: "a2-informal-greetings-farewells-and-special-phrases",
    level: "A2",
    icon: "🙌",
    title: "68) Informal greetings, farewells & everyday special expressions",
    uzTitle: "Norasmiy salom-alik, xayrlashuv va maxsus tabrik iboralari",
    words: [
      // Informal greetings and responses (Norasmiy hol-ahvol so'rash va javoblar)
      { en: "How is it going?", uz: "Ishlar qalay? / Ahvollar yaxshimi? (norasmiy)" },
      { en: "How are things?", uz: "Ishlar qanday ketyapti? / Nima gaplar?" },
      { en: "not (so) bad", uz: "yomon emas / tuzuk / bo'ladi" },
      { en: "How about you?", uz: "O'zingizda-chi? / Sizda ahvollar qalay?" },

      // Farewells and polite replies (Xayrlashish va javob qaytarish)
      { en: "take care", uz: "o'zingizni ehtiyot qiling / sog' bo'ling (xayrlashganda)" },
      { en: "cheers", uz: "xayr / rahmat (norasmiy xayrlashuv yoki minnatdorlik)" },
      { en: "same to you", uz: "sizga ham shunday / o'zingizga ham (tilak yoki tabrikka javoban)" },

      // Special occasion phrases and general terms (Maxsus vaziyat iboralari va umumiy so'zlar)
      { en: "congratulations", uz: "tabriklayman! / muborak bo'lsin!" },
      { en: "bless you", uz: "sog' bo'ling! / salomat bo'ling! (kimdir aksirganda aytiladi)" },
      { en: "stranger", uz: "notanish odam / begona kishi" },
      { en: "male", uz: "erkak / erkak jinsiga mansub" },
      { en: "female", uz: "ayol / ayol jinsiga mansub" }
    ]
  },
  /*---------------------------------------------a-2-end------------------------------------------------*/
  /*---------------------------------------------b-1-start------------------------------------------------*/
  {
    id: "b1-describing-character",
    level: "B1",
    icon: "🎭",
    title: "1) Describing character",
    uzTitle: "Xarakter va shaxsiyatni tasvirlash",
    words: [
      // General attitude and outlook (Umumiy qarash va munosabat)
      { en: "positive", uz: "ijobiy / nekbin (yaxshi narsalarga e'tibor qaratadigan)" },
      { en: "negative", uz: "salbiy / tushkun (ko'proq yomon tomonini ko'radigan)" },
      { en: "pleasant", uz: "yoqimli / xushmuomala (muloqotda huzur bag'ishlaydigan)" },
      { en: "unpleasant", uz: "yoqimsiz / qo'pol (odamga xush kelmaydigan)" },

      // Reliability and trust (Ishonchlilik va halollik)
      { en: "reliable", uz: "ishonchli / so'zida turadigan" },
      { en: "unreliable", uz: "ishonchsiz / beqaror (va'dasini bajarmaydigan)" },
      { en: "trust", uz: "ishonmoq / ishonch (masalan: I trust him completely)" },
      { en: "dishonest", uz: "vijdonsiz / yolg'onchi / halol bo'lmagan" },

      // Confidence, stress, and emotional balance (O'ziga ishonch va hissiy holat)
      { en: "confident", uz: "o'ziga ishongan / dadil" },
      { en: "anxious", uz: "xavotirli / bezovta / ich-etini yeydigan" },
      { en: "sense of humour", uz: "hazil-mutoyiba hissi (hazilni tushunish va kuldira olish)" },

      // Judgment and intelligence (Aql-idrok va mulohazakorlik)
      { en: "sensible", uz: "mulohazali / aqli raso / oqilona ish tutadigan" },
      { en: "intelligent", uz: "zakovatli / o'tkir zehnli / bilimli" },

      // Generosity and selfishness (Saxiylik va xudbinlik — qo'shimcha)
      { en: "generous", uz: "saxiy / qo'li ochiq / bag'rikeng" },
      { en: "mean", uz: "xasis / qizg'anchiq (yoki bag'ritosh)" }
    ]
  },
  {
    id: "b1-feelings-and-emotions",
    level: "B1",
    icon: "💭",
    title: "2) Feelings and emotions",
    uzTitle: "His-tuyg'ular va hissiy holatlar",
    words: [
      // Core concept (Asosiy tushuncha)
      { en: "emotion", uz: "hissiyot / emotsiya (kuchli ichki kechinma)" },

      // Positive and forward-looking feelings (Ijobiy va umidbaxsh tuyg'ular)
      { en: "cheerful", uz: "quvnoq / xushchaqchaq / ko'tarinki kayfiyatdagi" },
      { en: "hopeful", uz: "umidvor / yaxshilikdan umid qilayotgan" },
      { en: "curious", uz: "qiziquvchan / bilishga ishtiyoqmand" },
      { en: "relieved", uz: "yengil tortgan / xavotiri arigan (qo'shimcha B1)" },

      // Worry, jealousy, and social discomfort (Xavotir, hasad va noqulaylik)
      { en: "anxious", uz: "xavotirlangan / bezovta (biror voqea oldidan)" },
      { en: "jealous", uz: "hasadgo'y / rashkchi / ichi qora" },
      { en: "embarrassed", uz: "uyalib qolgan / xijolat tortgan (qo'shimcha B1)" },
      { en: "guilty", uz: "aybdorlik hissini tuyayotgan (qo'shimcha B1)" },

      // Deep sadness and anger (Chuqur tushkunlik va kuchli g'azab)
      { en: "miserable", uz: "juda baxtsiz / ezilgan / abgor ahvoldagi" },
      { en: "depressed", uz: "tushkunlikka tushgan / ruhan ezilgan (depressiyada)" },
      { en: "furious", uz: "nihoyatda g'azablangan / jahli chiqqan (qo'shimcha B1)" }
    ]
  },
  {
    id: "b1-romance-marriage-and-divorce",
    level: "B1",
    icon: "💍",
    title: "3) Romance, marriage and divorce",
    uzTitle: "Romantika, nikoh va ajrashish",
    words: [
      // Romance and relationship stages (Romantika va munosabat bosqichlari)
      { en: "relationship", uz: "munosabat / sevgi-muhabbat aloqasi (qo'shimcha B1)" },
      { en: "propose", uz: "turmush qurishni taklif qilmoq (qo'shimcha B1)" },
      { en: "engaged", uz: "unashtirilgan (sifat: get engaged — unashtirilmoq)" },
      { en: "engagement", uz: "unashtiruv / unashtirilganlik davri (ot)" },

      // Wedding ceremony and celebrations (To'y marosimi va tantanalar)
      { en: "ceremony", uz: "marosim / tantana (masalan: wedding ceremony — nikoh marosimi)" },
      { en: "reception", uz: "to'y ziyofati / mehmonlarni kutib olish bazmi" },
      { en: "honeymoon", uz: "asal oyi (to'ydan keyingi sayohat)" },
      { en: "anniversary", uz: "yillik / yubiley (masalan: wedding anniversary — to'y yubileyi)" },

      // Marriage and family nouns vs. verbs (Nikoh va oila: ot va fe'l shakllari)
      { en: "marry", uz: "uylanmoq / turmushga chiqmoq (fe'l: marry someone — 'with' ishlatilmaydi)" },
      { en: "marriage", uz: "nikoh / turmush (ot)" },
      { en: "pregnancy", uz: "homiladorlik (ot)" },

      // Separation and divorce (Ajralish va ajrashish — mavzu to'liqligi uchun)
      { en: "break up", uz: "munosabatlarni tugatmoq / ajralishmoq (qo'shimcha B1)" },
      { en: "separate", uz: "alohida yashay boshlamoq / ajralmoq (qo'shimcha B1)" },
      { en: "divorce", uz: "ajrashish (ot) / ajrashmoq (fe'l: get divorced)" }
    ]
  },
  {
    id: "b1-money-banking-and-renting",
    level: "B1",
    icon: "💷",
    title: "4) Money, currency, banking & renting",
    uzTitle: "Pul, valyuta, bank amaliyotlari va ijara",
    words: [
      // Currency and specific denominations (Valyuta va aniq pul birliklari)
      { en: "currency", uz: "valyuta / pul birligi (masalan: local currency — mahalliy valyuta)" },
      { en: "sterling", uz: "funt sterling (Buyuk Britaniya rasmiy valyutasi)" },
      { en: "a ten-pound note", uz: "10 funtlik banknota / qog'oz pul (chiziqcha '-'- bilan yoziladi)" },
      { en: "a twenty-euro note", uz: "20 yevrolik banknota / qog'oz pul" },
      { en: "a fifty-pence piece", uz: "50 penslik tanga (Britaniya tangasi)" },
      { en: "a one-pound coin", uz: "1 funtlik tanga" },

      // Banking, loans, and debts (Bank, kredit va qarz)
      { en: "credit", uz: "kredit / qarzga olish imkoniyati / hisobdagi mablag'" },
      { en: "check", uz: "tekshirmoq (masalan: check your balance) yoki chek (bank/hisob-kitob)" },
      { en: "student loan", uz: "talabalik krediti / o'qish uchun olingan qarz" },
      { en: "owe", uz: "qarz bo'lmoq (birovga pul yoki minnatdorlikdan qarzdor bo'lish)" },

      // Earning, spending, and amounts (Daromad, sarflash va miqdorlar)
      { en: "earn", uz: "mehnat qilib pul topmoq / maosh olmoq" },
      { en: "waste money", uz: "pulni behuda sarflamoq / ko'kka sovurmoq" },
      { en: "reasonable amount", uz: "maqbul / o'rtacha / o'rinli miqdor (qimmat ham, arzonga ham ketmaydigan)" },
      { en: "a large amount", uz: "katta miqdor (masalan: a large amount of money)" },

      // Renting, deposits, value, and charges (Ijara, depozit, qiymat va to'lov olish)
      { en: "renting", uz: "ijaraga olish / ijara jarayoni (odatda uy, kvartira yoki ofis)" },
      { en: "deposit", uz: "depozit / garov puli yoki bankka qo'yilgan omonat" },
      { en: "good value for money", uz: "narxiga yarasha yaxshi / pulga arziydigan (sifat va narx mutanosibligi)" },
      { en: "charging", uz: "haq olmoq / narx belgilamoq (masalan: How much are they charging?)" },
      { en: "hire", uz: "ijaraga olmoq / yollamoq (Britaniya inglizchasida ko'proq mashina, kostyum, uskuna uchun)" }
    ]
  },
  {
    id: "b1-health-illnesses-and-medical-care",
    level: "B1",
    icon: "🏥",
    title: "5) Health, serious conditions & medical care",
    uzTitle: "Salomatlik, jiddiy kasalliklar va tibbiy yordam",
    words: [
      // Bleeding and deeper pain nuances (Qon ketishi va og'riqning nozik jihatlari)
      { en: "bleeding", uz: "qon ketishi / qon oqishi (masalan: jarrohlikda)" },
      { en: "ache", uz: "sanchib og'rimoq" },
      { en: "symptom", uz: "belgi / alomat (kasallik alomati)" },
      { en: "injury", uz: "jarohat / shikastlanish" },

      // Serious medical conditions and diseases (Jiddiy kasalliklar va tibbiy atamalar)
      { en: "disease", uz: "kasallik" },
      { en: "heart attack", uz: "yurak xuruji / infarkt" },
      { en: "lung cancer", uz: "o'pka saratoni" },

      // Surgeons and recovery (Jarrohlar va sog'ayish jarayoni)
      { en: "surgeons", uz: "jarrohlar" },
      { en: "prescription", uz: "retsept / shifokor yozib bergan dori buyurmasi" },
      { en: "recover", uz: "tuzalmoq / sog'aymoq / o'ziga kelmoq" }
    ]
  },
  {
    id: "b1-clothes-details-and-accessories",
    level: "B1",
    icon: "🧥",
    title: "6) Clothes: details, parts & accessories",
    uzTitle: "Kiyim qismlari, detallari va aksessuarlar",
    words: [
      // Parts and fastenings of clothes (Kiyim qismlari va furnitura)
      { en: "collar", uz: "yoqa (ko'ylak, kurtka yoki palto yoqasi)" },
      { en: "sleeve", uz: "yeng" },
      { en: "zip", uz: "zamok" },
      { en: "button", uz: "tugma" },
      { en: "hood", uz: "kapyushon (kurtka yoki xudining bosh kiyim qismi)" },

      // Jewellery and fine accessories (Zargarlik buyumlari va mayda aksessuarlar)
      { en: "earring", uz: "sirg'a (ko'plikda: earrings)" },
      { en: "necklace", uz: "marjon / zanjir" },
      { en: "bracelet", uz: "bilaguzuk / braslet" },

      // Style and fitting verbs/adjectives (Uslub va kiyim yarashishi — qo'shimcha B1)
      { en: "fit", uz: "o'lchami to'g'ri kelmoq / loyiq kelmoq" },
      { en: "match", uz: "mos tushmoq / rangi yoki uslubi uyg'unlashmoq" },
      { en: "casual", uz: "kundalik / erkin uslubdagi kiyim" }
    ]
  },
  {
    id: "b1-fashion-and-buying-clothes",
    level: "B1",
    icon: "🛍️",
    title: "7) Fashion and buying clothes",
    uzTitle: "Moda va kiyim xarid qilish",
    words: [
      // Fashion, style, and brands (Moda, uslub va brendlar)
      { en: "fashionable", uz: "modadagi / urf bo'lgan / zamonaviy" },
      { en: "out of fashion", uz: "modadan qolgan / eski uslubdagi" },
      { en: "designer labels", uz: "mashhur brend kiyimlar / dizaynerlik liboslari" },
      { en: "wardrobe", uz: "kiyim shkafi yoki kishining barcha kiyimlari to'plami" },

      // How clothes look and price value (Kiyimning yarashishi va maqbul narx)
      { en: "suit me", uz: "menga yarashmoq (rangi yoki uslubi)" },
      { en: "reasonable", uz: "maqbul / o'rtacha / hamyonbop (narx haqida)" },
      { en: "smart-casual", uz: "ham ozoda, ham erkin uslub (juda rasmiy ham, sportcha ham emas)" },

      // Returning or changing items (Kiyimni almashtirish yoki qaytarish)
      { en: "exchange", uz: "almashtirmoq (boshqa o'lcham yoki rangga)" },
      { en: "refund", uz: "pulni qaytarib berish (tovar qaytarilganda)" }
    ]
  },
  {
    id: "b1-food-seafood-and-specific-ingredients",
    level: "B1",
    icon: "🦐",
    title: "8) Food: vegetables, meat types & seafood",
    uzTitle: "Oziq-ovqat: maxsus sabzavotlar, go'sht turlari va dengiz mahsulotlari",
    words: [
      // Specific vegetables, greens, and fruits (Maxsus sabzavot, ko'kat va mevalar)
      { en: "courgette", uz: "qovoqcha / kabachki" },
      { en: "peas", uz: "yashil no'xat" },
      { en: "spinach", uz: "ismaloq" },
      { en: "lettuce", uz: "salat bargi" },
      { en: "olives", uz: "zaytun mevalari" },
      { en: "bunch of grapes", uz: "bir shingil uzum" },
      { en: "coconut", uz: "kokos yong'og'i" },

      // Animals vs. meat distinctions (Hayvon va go'sht nomlari farqi)
      { en: "calf", uz: "buzoq (yosh sigir)" },
      { en: "veal", uz: "buzoq go'shti" },
      { en: "pig", uz: "cho'chqa (hayvon)" },
      { en: "pork", uz: "cho'chqa go'shti" },

      // Fish and seafood (Baliq turlari va dengiz mahsulotlari)
      { en: "seafood", uz: "dengiz mahsulotlari" },
      { en: "salmon", uz: "losos / qizil baliq" },
      { en: "prawns", uz: "qisqichbaqa / krevetka" },
      { en: "mussels", uz: "midiya (chig'anoqli dengiz mahsuloti)" },
      { en: "crab", uz: "krab / dengiz qisqichbaqasi" }
    ]
  },
  {
    id: "b1-cooking-methods-and-flavours",
    level: "B1",
    icon: "🍳",
    title: "9) Cooking: methods, preparation & flavours",
    uzTitle: "Pishirish usullari, tayyorlash va ta'm xususiyatlari",
    words: [
      // Cooking equipment and methods (Oshxona idishlari va pishirish usullari)
      { en: "saucepan", uz: "kastryulka / chuqur qozoncha" },
      { en: "frying pan", uz: "tova (qovurish uchun)" },
      { en: "roast", uz: "duxovkada yoki olovda qizartirib pishirmoq (go'sht, kartoshka)" },
      { en: "raw", uz: "xom / pishmagan" },

      // Food preparation actions (Masalliqlarni tayyorlash harakatlari)
      { en: "peel", uz: "po'stini archmoq (kartoshka, meva)" },
      { en: "chop", uz: "maydalab to'g'ramoq (piyoz, sabzavot)" },
      { en: "stir", uz: "aralashtirmoq / kovlamoq (qoshiq bilan)" },
      { en: "ingredient", uz: "masalliq / tarkibiy qism (taom tayyorlash uchun)" },

      // Flavour and texture descriptions (Ta'm va tuzilish sifatlari)
      { en: "flavour", uz: "ta'm / maza / hid (ovqatning o'ziga xos mazasi)" },
      { en: "sour", uz: "nordon / achchiq (limon yoki qatiq kabi)" },
      { en: "bitter", uz: "taxir / achchiq (achchiq shokolad yoki qahva kabi)" },
      { en: "smooth", uz: "silliq / bir tekis / mayin (qumoqsiz krem yoki sous)" },
      { en: "crunchy", uz: "qarsildoq / tishlaganda qirsillaydigan" }
    ]
  },
  {
    id: "b1-city-life-and-urban-living",
    level: "B1",
    icon: "🏙️",
    title: "10) City life: energy, crowds & challenges",
    uzTitle: "Shahar hayoti: jo'shqinlik, tirbandlik va muammolar",
    words: [
      // Traffic, rush, and fatigue (Tirbandlik, shoshilish va charchoq)
      { en: "get stuck", uz: "tiqilib qolmoq / turib qolmoq (masalan: get stuck in traffic)" },
      { en: "rush hour", uz: "tig'iz vaqt (ertalab va kechqurun yo'llar eng gavjum payt)" },
      { en: "stressful", uz: "asabiy / zo'riqtiruvchi / stressli" },
      { en: "exhausted", uz: "holdan toygan / nihoyatda charchagan" },

      // Energy, culture, and social life (Jo'shqinlik, madaniyat va tungi hayot)
      { en: "lively", uz: "jo'shqin / gavjum / hayot qaynagan (ko'cha, shahar yoki kafe)" },
      { en: "dull", uz: "zerikarli / jonli emas / xira ('lively'ning aksi)" },
      { en: "cultural activities", uz: "madaniy tadbirlar (teatr, ko'rgazma, konsertlar)" },
      { en: "nightlife", uz: "tungi hayot (kechki ko'ngilochar joylar, kafe va tadbirlar)" },
      { en: "mix", uz: "aralashma / xilma-xillik (turli madaniyat yoki uslublar uyg'unligi)" },

      // Safety, crime, and living costs (Xavfsizlik, jinoyatchilik va xarajatlar)
      { en: "crime rate", uz: "jinoyatchilik darajasi" },
      { en: "good value for money", uz: "narxiga yarasha arziydigan / pulga munosib" }
    ]
  },
  {
    id: "b1-countryside-nature-and-landscape",
    level: "B1",
    icon: "🌲",
    title: "11) Life in the country: landscape & nature",
    uzTitle: "Qishloq hayoti: tabiat manzarasi, o'simliklar va ekinlar",
    words: [
      // Landscape, air, and surroundings (Manzara, toza havo va atrof-muhit)
      { en: "scenery", uz: "tabiat manzarasi / ko'rinishi" },
      { en: "open spaces", uz: "keng ochiq joylar / bo'shliqlar" },
      { en: "fresh air", uz: "toza havo / musaffo havo" },
      { en: "surrounded", uz: "o'ralgan / qurshalgan" },
      { en: "banks", uz: "qirg'oqlar / sohillar (river banks — daryo qirg'oqlari)" },
      { en: "wood", uz: "o'rmoncha / kichik o'rmon" },

      // Plant structure and crops (O'simlik qismlari va ekinlar)
      { en: "roots", uz: "ildizlar (daraxt yoki o'simlik ildizi)" },
      { en: "crop", uz: "ekin / hosil (bug'doy, paxta yoki sabzavot ekini)" },
      { en: "harvest", uz: "hosil yig'ish / o'rim-terim (yoki yig'ilgan hosil)" },
      { en: "field", uz: "dala / ekin maydoni" }
    ]
  },
  {
    id: "b1-transport-tickets-stations-and-travel",
    level: "B1",
    icon: "🚆",
    title: "12) Transport: coaches, tickets, stations & getting around",
    uzTitle: "Transport: shaharlararo avtobus, chiptalar, bekatlar va harakatlanish",
    words: [
      // Long-distance road transport and cycling (Shaharlararo transport va velosport)
      { en: "coach", uz: "shaharlararo yoki sayyohlik qulay avtobusi" },
      { en: "cyclist", uz: "velosipedchi / velosiped haydaydigan odam" },
      { en: "cycle", uz: "velosiped uchmoq / velosipedda yurmoq" },

      // Getting into and out of cars/taxis (Yengil mashina yoki taksiga kirish va chiqish)
      { en: "get in / out (of)", uz: "mashinaga kirmoq (get in) / mashinadan tushmoq (get out of)" },
      { en: "taxi rank", uz: "taksilar to'xtab turadigan maxsus bekat / turargoh" },

      // Fares, tickets, and queues (Yo'l haqi, abonement chiptasi va navbat)
      { en: "airfare", uz: "samolyot chiptasi narxi / aviachipta haqi" },
      { en: "season ticket", uz: "muddatli abonement chiptasi (bir oy yoki yilga mo'ljallangan)" },
      { en: "wait in a queue", uz: "navbatda kutmoq" },
      { en: "miss a train / bus", uz: "poyezd yoki avtobusga kechikib qolmoq" }
    ]
  },
  {
    id: "b1-on-the-road-lanes-and-driving",
    level: "B1",
    icon: "🛣️",
    title: "13) On the road: lanes, signs & driving actions",
    uzTitle: "Yo'lda: yo'l polosalari, belgilar va haydash harakatlari",
    words: [
      // Road layout, bends, and lanes (Yo'l burilishlari, magistrallar va polosa turlari)
      { en: "a bend in the road", uz: "yo'ldagi burilish / egri joy" },
      { en: "motorway", uz: "avtomagistral / tezkor katta yo'l" },
      { en: "inside / slow lane", uz: "ichki / sekin yurish polosasi" },
      { en: "outside / fast lane", uz: "tashqi / tez yurish (quvib o'tish) polosasi" },
      { en: "no overtaking", uz: "quvib o'tish taqiqlangan (boshqa mashinani oldindan o'tib ketish mumkin emas)" },

      // Route and direction words (Yo'nalish va yo'l ko'rsatish)
      { en: "via", uz: "orqali / ...dan o'tib (masalan: travel via Tashkent)" },
      { en: "direct", uz: "to'g'ridan-to'g'ri / to'g'ri yo'naltirmoq" },

      // Driving reactions and collisions (Haydovchi harakatlari va to'qnashuv)
      { en: "brake", uz: "tormoz bosmoq / sekinlasmoq" },
      { en: "swerve", uz: "keskin chetga burilmoq / to'qnashuvdan qochib yon tomonga burilmoq" },
      { en: "crash into", uz: "urilmoq / to'qnashmoq" }
    ]
  },
  {
    id: "b1-notices-warnings-and-safety",
    level: "B1",
    icon: "⚠️",
    title: "14) Notices and warnings: safety, rules & directions",
    uzTitle: "E'lonlar va ogohlantirishlar: xavfsizlik, tartib va ko'rsatmalar",
    words: [
      // Personal safety and movement warnings (Xavfsizlik va ehtiyotkorlik ogohlantirishlari)
      { en: "mind your head", uz: "boshingizni ehtiyot qiling / past shift yoki to'singa urilmang" },
      { en: "mind the step", uz: "zinapoya yoki pog'onaga ehtiyot bo'ling" },
      { en: "do not lean out of the window", uz: "derazadan tashqariga egilib qaramang" },

      // Security and quiet rules (Xavfsizlik va sukunat qoidalari)
      { en: "please do not leave bags unattended", uz: "iltimos, sumkalarni qarovsiz qoldirmang" },
      { en: "silence examination in progress", uz: "sukunat saqlang, imtihon ketmoqda" },

      // Direction and lane instructions (Yo'nalish ko'rsatmalari)
      { en: "keep right", uz: "o'ng tomondan yuring / o'ngda turing" }
    ]
  },
  {
    id: "b1-school-education-system-and-atmosphere",
    level: "B1",
    icon: "🎓",
    title: "15) School education: stages, rules, subjects & atmosphere",
    uzTitle: "Maktab ta'limi: bosqichlar, qoidalar, fanlar va muhit",
    words: [
      // School stages and structure (Ta'lim bosqichlari va tuzilmasi)
      { en: "nursery school", uz: "maktabgacha ta'lim / bog'cha (3–5 yosh)" },
      { en: "vocational training", uz: "kasb-hunar ta'limi / amaliy tayyorgarlik" },
      { en: "divided into", uz: "ga bo'lingan (masalan: classes divided into groups)" },

      // Study flow, rules, and dress code (O'qish jarayoni, qoidalar va tashqi ko'rinish)
      { en: "terms", uz: "o'quv choraklari / semestrlar" },
      { en: "break up", uz: "ta'tilga chiqmoq (maktab o'quv yili yoki choragi tugashi)" },
      { en: "break the rules", uz: "qoidalarni buzmoq" },
      { en: "punish", uz: "jazolamoq (intizomni buzgani uchun)" },
      { en: "get into trouble", uz: "ko'ngilsizlikka yoki muammoga tushmoq" },
      { en: "smart", uz: "ozoda / tartibli / ko'rkam kiyingan" },
      { en: "strict", uz: "qattiqqo'l / talabchan (o'qituvchi yoki qoida)" },
      { en: "relaxed", uz: "erkin / samimiy / ortiqcha zo'riqishsiz" },
      { en: "atmosphere", uz: "muhit / kayfiyat (sinf yoki maktabdagi muhit)" },

      // B1 school subjects (B1 maktab fanlari)
      { en: "literature", uz: "adabiyot" },
      { en: "biology", uz: "biologiya" },
      { en: "chemistry", uz: "kimyo" },
      { en: "physics", uz: "fizika" },
      { en: "citizenship", uz: "fuqarolik / huquq va jamiyatshunoslik" }
    ]
  },
  {
    id: "b1-studying-english-and-exams",
    level: "B1",
    icon: "🎯",
    title: "16) Studying English and taking exams: fluency & exam results",
    uzTitle: "Ingliz tilini o'rganish va imtihonlar: ravonlik, tayyorgarlik va natija",
    words: [
      // Vocabulary, pronunciation, and language aptitude (Lug'at boyligi, talaffuz va til qobiliyati)
      { en: "wide vocabulary", uz: "keng so'z boyligi" },
      { en: "accurately", uz: "aniq / xatosiz / to'g'ri (gapirish yoki yozish haqida)" },
      { en: "fluent", uz: "ravon (tilni qiynalmay, erkin gapiradigan)" },
      { en: "consonants", uz: "undosh tovushlar" },
      { en: "vowels", uz: "unli tovushlar (a, e, i, o, u va boshqalar)" },
      { en: "have a good ear for language", uz: "tilni tez ilg'ab oladigan / tovushlarni yaxshi ajrata oladigan qobiliyatga ega bo'lmoq" },

      // Attitude and learning strategies (Yondashuv va o'rganish usullari)
      { en: "willing to", uz: "biror ishga tayyor / rozi bo'lgan (masalan: willing to practise)" },
      { en: "experiment", uz: "sinab ko'rmoq / tajriba qilmoq (yangi usul yoki so'zlarni)" },

      // Revision, preparation, and exam outcomes (Takrorlash, tayyorgarlik va imtihon natijalari)
      { en: "revise for", uz: "imtihonga tayyorlanib takrorlamoq" },
      { en: "revision", uz: "takrorlash / imtihonga tayyorgarlik ko'rish" },
      { en: "exam preparation", uz: "imtihonga tayyorgarlik" },
      { en: "retake", uz: "imtihonni qayta topshirmoq (yoki qayta topshirish)" },
      { en: "get through", uz: "imtihondan muvaffaqiyatli o'tmoq / yiqilmay o'tmoq" },
      { en: "candidate", uz: "nomzod / imtihon topshiruvchi shaxs" }
    ]
  },
  {
    id: "b1-university-subjects-degrees-and-research",
    level: "B1",
    icon: "🎓",
    title: "17) University education: majors, degrees & research",
    uzTitle: "Universitet ta'limi: mutaxassisliklar, ilmiy darajalar va tadqiqot",
    words: [
      // Academic disciplines and professionals (Mutaxassisliklar va soha vakillari)
      { en: "medicine", uz: "tibbiyot / shifokorlik ishi" },
      { en: "engineering", uz: "muhandislik" },
      { en: "economics", uz: "iqtisodiyot (fan sifatida)" },
      { en: "economist", uz: "iqtisodchi" },
      { en: "architecture", uz: "arxitektura / me'morchilik" },
      { en: "architect", uz: "arxitektor / me'mor" },
      { en: "psychology", uz: "psixologiya" },
      { en: "psychologist", uz: "psixolog" },
      { en: "laboratory", uz: "laboratoriya (tajriba va tadqiqot xonasi)" },

      // Admission, degree programmes, and duration (O'qishga kirish, bosqichlar va davomiylik)
      { en: "get a place", uz: "universitetga o'qishga kirmoq / o'rin olmoq" },
      { en: "study for / do a degree", uz: "bakalavr yoki ilmiy daraja uchun o'qimoq" },
      { en: "last", uz: "davom etmoq (masalan: The course lasts three years)" },
      { en: "undergraduates", uz: "bakalavriat talabalari (birinchi daraja oluvchilar)" },
      { en: "graduates", uz: "bitiruvchilar (universitetni tamomlaganlar)" },
      { en: "postgraduate degrees", uz: "magistratura va doktorantura darajalari" },

      // Teaching, research, qualification, and success (O'qitish, tadqiqot, malaka va muvaffaqiyat)
      { en: "teaching", uz: "o'qitish / dars berish jarayoni" },
      { en: "professor", uz: "professor (universitetdagi yuqori ilmiy/akademik unvon)" },
      { en: "do research", uz: "ilmiy tadqiqot olib bormoq" },
      { en: "qualification", uz: "malaka / diplom yoki rasmiy mutaxassislik hujjati" },
      { en: "qualify", uz: "mutaxassis sifatida tayyorlanmoq / malaka olmoq" },
      { en: "qualified", uz: "malakali / tegishli diplom yoki ruxsatga ega" },
      { en: "successfully", uz: "muvaffaqiyatli / yaxshi natija bilan" }
    ]
  },
  {
    id: "b1-jobs-skilled-trades-and-professions",
    level: "B1",
    icon: "🛠️",
    title: "18) Jobs: skilled trades, specialists & professions",
    uzTitle: "Kasblar: maxsus hunarlar, mutaxassislar va kasbiy sohalar",
    words: [
      // Skilled trades and technical tools (Ustachilik, texnik kasblar va vositalar)
      { en: "carpenter", uz: "duradgor (yog'ochdan mebel, eshik va boshqa buyum yasovchi usta)" },
      { en: "wood", uz: "yog'och / taxta (duradgorlik materiali)" },
      { en: "plumber", uz: "santexnik (suv va isitish quvurlarini o'rnatuvchi usta)" },
      { en: "pipes", uz: "quvurlar / trubalar" },
      { en: "electrician", uz: "elektrik (elektr simlari va jihozlarini ulovchi usta)" },
      { en: "socket", uz: "rozetka (elektr toki ulanadigan joy)" },

      // Medicine, law, finance, and academia (Tibbiyot, huquq, moliya va oliy ta'lim)
      { en: "surgeon", uz: "jarroh (operatsiya qiluvchi shifokor)" },
      { en: "surgery", uz: "jarrohlik operatsiyasi yoki shifokor qabulxonasi" },
      { en: "lawyer", uz: "advokat / huquqshunos / yurist" },
      { en: "accountant", uz: "buxgalter / hisobchi" },
      { en: "engineer", uz: "muhandis" },
      { en: "architect", uz: "arxitektor / me'mor" },
      { en: "university lecturer", uz: "universitet o'qituvchisi / lektor" },

      // Media, tech, and office professions (OAV, IT va boshqa keng tarqalgan kasblar)
      { en: "journalist", uz: "jurnalist / muxbir" },
      { en: "software developer", uz: "dasturchi / dasturiy ta'minot ishlab chiquvchi" },
      { en: "designer", uz: "dizayner" },
      { en: "pharmacist", uz: "farmatsevt / dorixona mutaxassisi" },
      { en: "receptionist", uz: "qabulxona xodimi / administrator" }
    ]
  },
  {
    id: "b1-talking-about-work-duties-pay-and-conditions",
    level: "B1",
    icon: "💼",
    title: "19) Talking about your work: duties, pay & conditions",
    uzTitle: "Ish haqida gapirish: vazifalar, maosh va ish sharoiti",
    words: [
      // Asking about jobs and describing duties (Kasb haqida so'rash va vazifalarni aytish)
      { en: "what do you do for a living?", uz: "tirikchilik uchun nima ish qilasiz? / kasbingiz nima?" },
      { en: "involve", uz: "o'z ichiga olmoq / talab qilmoq (masalan: My job involves travel)" },
      { en: "business consultant", uz: "biznes maslahatchisi" },
      { en: "advise", uz: "maslahat bermoq (fe'l; ot shakli: advice)" },
      { en: "deal with", uz: "bilan shug'ullanmoq / hal qilmoq (masalan: deal with marketing)" },
      { en: "be responsible for", uz: "uchun javobgar bo'lmoq / boshqarmoq" },
      { en: "in charge of", uz: "boshqaruvida bo'lmoq / mas'ul bo'lmoq" },
      { en: "products", uz: "mahsulotlar (ishlab chiqariladigan yoki sotiladigan narsalar)" },
      { en: "day-to-day", uz: "kundalik / har kungi (masalan: day-to-day work)" },
      { en: "admin", uz: "ma'muriy ishlar / hujjat va tashkiliy yumushlar" },
      { en: "complaints", uz: "shikoyatlar / noroziliklar" },

      // Pay, wages, salary, and taxes (Maosh, ish haqi, daromad va soliq)
      { en: "salary", uz: "oylik maosh (odatda har oy bank hisobiga tushadigan doimiy maosh)" },
      { en: "wages", uz: "ish haqi (odatda soat, kun yoki hafta hisobida to'lanadigan haq)" },
      { en: "income", uz: "daromad (yillik yoki oylik umumiy tushum)" },
      { en: "income tax", uz: "daromad solig'i" },
      { en: "minimum wage", uz: "eng kam ish haqi (qonun bilan belgilangan eng past haq)" },

      // Working conditions and hours (Ish sharoiti va ish vaqti)
      { en: "working conditions", uz: "ish sharoiti (xona, jihoz, ta'til va qulayliklar)" },
      { en: "nine-to-five job", uz: "odatiy kunduzgi ish (taxminan ertalab 9 dan kechki 5 gacha)" },
      { en: "do / work overtime", uz: "qo'shimcha soat ishlash / ishdan tashqari ishlash" },
      { en: "time off", uz: "ishdan bo'sh vaqt / ruxsat yoki dam olish kuni" }
    ]
  },
  {
    id: "b1-making-a-career-growth-and-leaving-work",
    level: "B1",
    icon: "📈",
    title: "20) Making a career: CV, training, promotion & leaving a job",
    uzTitle: "Karyera qurish: rezyume, o'qish, lavozim o'sishi va ishdan ketish",
    words: [
      // CV, training, and career path (Rezyume, malaka oshirish va karyera yo'li)
      { en: "career", uz: "karyera / kasbiy rivojlanish yo'li" },
      { en: "CV / resume", uz: "rezyume / tarjimai hol" },
      { en: "training", uz: "kasbiy tayyorgarlik / malaka oshirish" },
      { en: "go on / do a training course", uz: "malaka oshirish kursiga qatnashmoq yoki o'qimoq" },

      // Promotion and employment status (Lavozim ko'tarilishi va ish holati)
      { en: "get promoted", uz: "lavozimi ko'tarilmoq (yuqoriroq vazifaga o'tmoq)" },
      { en: "promotion", uz: "lavozimning ko'tarilishi" },
      { en: "self-employed", uz: "o'ziga o'zi ishlovchi / yakka tartibdagi tadbirkor" },

      // Resigning and being dismissed (O'z xohishi bilan ketish va ishdan bo'shatish)
      { en: "resign", uz: "iste'foga chiqmoq / o'z arizasi bilan ishdan ketmoq" },
      { en: "sack / fire", uz: "ishdan bo'shatmoq / haydamoq (so'zlashuvda ko'p ishlatiladi)" },
      { en: "redundancy", uz: "shtat qisqarishi sababli ishdan bo'shash" }
    ]
  },
  {
    id: "b1-working-in-an-office-operations-and-word-building",
    level: "B1",
    icon: "🗂️",
    title: "21) Working in an office: equipment, operations & word families",
    uzTitle: "Ofisda ishlash: jihozlar, jarayonlar va so'z yasalishi",
    words: [
      // Office furniture and supplies (Ofis mebeli va ta'minoti)
      { en: "filing cabinet", uz: "hujjatlar saqlanadigan maxsus tortmali shkaf" },
      { en: "run out of", uz: "tugab qolmoq / qolmaslik (masalan: run out of paper)" },
      { en: "deadline", uz: "oxirgi muddat / ishni topshirish chegarasi" },
      { en: "schedule", uz: "ish jadvali / kun tartibi" },

      // Operations and production (Ishlab chiqarish va jarayonlar)
      { en: "produce", uz: "ishlab chiqarmoq / yaratmoq" },
      { en: "production", uz: "ishlab chiqarish / mahsulot tayyorlash jarayoni" },
      { en: "involve", uz: "o'z ichiga olmoq / talab qilmoq" },

      // Verb-to-noun word families in office work (Ofis ishiga oid fe'l va ot juftliklari)
      { en: "arrangement", uz: "kelishuv / tayyorgarlik / rejalashtirish (arrange fe'lidan)" },
      { en: "organisation", uz: "tashkilot yoki tashkillashtirish (organise fe'lidan)" },
      { en: "attendance", uz: "davomat / qatnashish (attend fe'lidan)" }
    ]
  },
  {
    id: "b1-running-a-company-growth-and-strategy",
    level: "B1",
    icon: "📊",
    title: "22) Running a company: growth, structure & strategy",
    uzTitle: "Kompaniyani boshqarish: o'sish, tuzilma va strategiya",
    words: [
      // Company structure, history, and timeline (Kompaniya tuzilmasi, tarixi va vaqt)
      { en: "headquarters", uz: "bosh qarorgoh / markaziy ofis" },
      { en: "branch", uz: "filial / mahalliy bo'lim (bank, do'kon yoki kompaniya bo'limi)" },
      { en: "currently", uz: "hozirgi vaqtda / ayni paytda" },
      { en: "former", uz: "sobiq / avvalgi (masalan: a former manager)" },
      { en: "formerly", uz: "ilgari / avvallari" },
      { en: "generation", uz: "avlod / nasl (masalan: third-generation family business)" },

      // Market demand, expansion, and workload (Bozor talabi, kengayish va ish hajmi)
      { en: "variety", uz: "xilma-xillik / turli-tumanlik (mahsulot yoki xizmat turlari)" },
      { en: "growing demand", uz: "o'sib borayotgan talab / ehtiyoj" },
      { en: "expand", uz: "kengaymoq / kengaytirmoq (biznesni yangi hudud yoki bozorga)" },
      { en: "take up", uz: "vaqt yoki joyni egallamoq (yoki yangi ish boshlamoq)" },
      { en: "a great deal", uz: "juda ko'p / katta miqdorda (sanalmaydigan otlar bilan)" },

      // Success, customers, and business goals (Yutuq, mijozlarni jalb qilish va maqsad)
      { en: "achievement", uz: "yutuq / erishilgan katta natija" },
      { en: "attract", uz: "jalb qilmoq / o'ziga tortmoq (masalan: attract new clients)" },
      { en: "ambition", uz: "katta maqsad / intilish / orzu-havas" },
      { en: "profit", uz: "foyda / sof daromad (xarajatlardan tashqari qolgan pul)" },
      { en: "competitors", uz: "raqobatchilar (bir xil bozorda ishlaydigan boshqa kompaniyalar)" }
    ]
  },
  {
    id: "b1-business-and-finance-trends-and-economy",
    level: "B1",
    icon: "📉",
    title: "23) Business and finance: trends, economy & banking",
    uzTitle: "Biznes va moliya: tendensiyalar, iqtisodiyot va bank ishi",
    words: [
      // Trends and adverbs of degree (Tendensiyalar va o'zgarish darajalari)
      { en: "trend", uz: "tendensiya / umumiy yo'nalish (o'sish yoki pasayish moyilligi)" },
      { en: "slightly", uz: "biroz / ozgina (o'zgarish haqida)" },
      { en: "gradually", uz: "asta-sekin / bosqichma-bosqich" },
      { en: "sharply", uz: "keskin / tez sur'atda" },

      // Noun + preposition collocations for charts (Grafik va hisobot iboralari)
      { en: "gradual rise in", uz: "...da asta-sekin o'sish (masalan: a gradual rise in prices)" },
      { en: "sharp fall in sales", uz: "sotuvlarning keskin pasayishi" },
      { en: "slight increase in profit", uz: "foydaning biroz oshishi" },
      { en: "decrease of", uz: "...ga kamayish (aniq son yoki foiz bilan: a decrease of 10%)" },

      // Economy, inflation, and banking (Iqtisodiyot, inflyatsiya va bank tizimi)
      { en: "inflation", uz: "inflyatsiya (narxlarning umumiy oshishi va pul qadrsizlanishi)" },
      { en: "interest rate", uz: "foiz stavkasi (kredit yoki omonat foizi)" },
      { en: "value of", uz: "...ning qiymati / qadri (pul, uy yoki kompaniya qiymati)" },
      { en: "quarter", uz: "chorak (yilning uch oylik moliyaviy davri)" },
      { en: "raise", uz: "oshirmoq / ko'tarmoq (narx, soliq yoki foiz stavkasini)" },
      { en: "in a row", uz: "ketma-ket / uzluksiz (masalan: three quarters in a row)" },
      { en: "recession", uz: "iqtisodiy pasayish / turg'unlik davri" },
      { en: "growing fear", uz: "ortib borayotgan xavotir / qo'rquv" },
      { en: "loan", uz: "kredit / qarz pul" }
    ]
  },
  {
    id: "b1-sport-venues-equipment-and-competitions",
    level: "B1",
    icon: "🏆",
    title: "24) Sport and leisure: venues, equipment & competitions",
    uzTitle: "Sport va bo'sh vaqt: maydonlar, jihozlar va musobaqalar",
    words: [
      // Track, motor racing, and ice hockey (Yengil atletika, avtopoyga va xokkey)
      { en: "athletics", uz: "yengil atletika (yugurish, sakrash va uloqtirish turlari)" },
      { en: "athlete", uz: "yengil atletikachi / sportchi" },
      { en: "track", uz: "yugurish yo'lakchasi (stadionda) yoki poyga trassasi" },
      { en: "throw", uz: "uloqtirmoq / otmoq (nayza, disk yoki yadro kabi)" },
      { en: "motor racing", uz: "avtopoyga / avtomobil sporti" },
      { en: "racing driver", uz: "poygachi / avtopoygachi" },
      { en: "ice hockey", uz: "muz xokkeyi" },
      { en: "ice hockey player", uz: "xokkeychi" },
      { en: "hockey stick", uz: "xokkey klyushkasi (shoxli tayoq)" },
      { en: "ice hockey rink", uz: "xokkey maydonchasi / muz maydoni" },

      // Pitches, courses, courts, and rings (Sport maydonlari va ringlar)
      { en: "pitch", uz: "futbol yoki regbi maydoni (stadionda)" },
      { en: "golf course", uz: "golf maydoni" },
      { en: "basketball court", uz: "basketbol maydonchasi" },
      { en: "boxing ring", uz: "boks ringi" },

      // Outdoor adventure and competition results (Sarguzasht sporti va natijalar)
      { en: "rock climbing", uz: "qoyaga chiqish / alpinizm" },
      { en: "champion", uz: "chempion / g'olib" },
      { en: "win / lose", uz: "yutmoq / g'alaba qozonmoq (win) — yutqazmoq (lose)" }
    ]
  },
  {
    id: "b1-competitive-sport-tournaments-and-outcomes",
    level: "B1",
    icon: "🥇",
    title: "25) Competitive sport: tournaments, outcomes & performance",
    uzTitle: "Musobaqa sporti: turnirlar, natijalar va o'yin mahorati",
    words: [
      // Tournaments, leagues, and rivals (Turnirlar, ligalar va raqiblar)
      { en: "competitive sport", uz: "raqobatli sport / professional musobaqa sporti" },
      { en: "tournament", uz: "turnir (bir nechta bosqichdan iborat musobaqa)" },
      { en: "league", uz: "liga / chempionat jadvali (mavsum davomidagi musobaqa)" },
      { en: "opponent", uz: "raqib / qarshi tomondagi o'yinchi yoki jamoa" },
      { en: "referee", uz: "hakam / sudya (sport o'yinini boshqaruvchi)" },
      { en: "spectator", uz: "tomoshabin (stadionda o'yinni kuzatuvchi odam)" },

      // Defeating, drawing, leading, and giving up (Yengish, durang, ustunlik va taslim bo'lish)
      { en: "defeat", uz: "mag'lub etmoq / yengmoq" },
      { en: "draw", uz: "durang o'ynamoq / teng natija qayd etmoq (o'tgan zamoni: drew)" },
      { en: "lead", uz: "oldinda bormoq / hisobda ustunlik qilmoq (yoki yetakchilik)" },
      { en: "give up", uz: "taslim bo'lmoq / kurashni to'xtatmoq" },

      // Praising top performance (Ajoyib o'yinni baholash)
      { en: "superb", uz: "ajoyib / benuqson / juda yuqori darajadagi" },
      { en: "incredible", uz: "aql bovar qilmaydigan / hayratlanarli darajada zo'r" }
    ]
  },
  {
    id: "b1-books-and-films-genres-reviews-and-craft",
    level: "B1",
    icon: "🎬",
    title: "26) Books and films: genres, plot, reviews & word families",
    uzTitle: "Kitoblar va filmlar: janrlar, syujet, taqrizlar va so'z yasalishi",
    words: [
      // Literary and film genres (Adabiyot va kino janrlari)
      { en: "literature", uz: "adabiyot / badiiy asarlar" },
      { en: "fiction", uz: "badiiy adabiyot / to'qima hikoya va romanlar (non-fiction aksinchasi)" },
      { en: "thriller", uz: "triller / hayajonli va keskin syujetli kitob yoki film" },
      { en: "science fiction", uz: "ilmiy fantastika (kosmos, kelajak yoki texnologiya haqida)" },
      { en: "biography", uz: "tarjimai hol / mashhur odamlar hayoti haqidagi kitob" },

      // Plot, reviews, and film elements (Syujet, taqriz va kino unsurlari)
      { en: "complicated", uz: "murakkab / tushunish qiyin yoki chigal (syujet haqida)" },
      { en: "plot", uz: "syujet / asar yoki filmning asosiy voqealar rivoji" },
      { en: "review", uz: "taqriz / kitob, film yoki spektakl haqidagi tanqidiy baho" },
      { en: "special effect", uz: "maxsus effekt (kinodagi kompyuter va vizual sahnalar)" },
      { en: "subtitle", uz: "subtitr (ekran ostidagi tarjima yoki matn)" },

      // Word families: craft and people (Ijod jarayoni va kasb egalari)
      { en: "acting", uz: "aktyorlik mahorati / rol ijro etish" },
      { en: "directing", uz: "rejissyorlik / film yoki sahnani boshqarish" },
      { en: "entertainer", uz: "tomoshabinlarni xursand qiluvchi artist (xonanda, qiziqchi)" },
      { en: "reviewer", uz: "taqrizchi / kitob va filmlarga baho beruvchi tanqidchi" }
    ]
  },
  {
    id: "b1-music-instruments-orchestra-and-recording",
    level: "B1",
    icon: "🎼",
    title: "27) Music: instruments, orchestra, performance & studio",
    uzTitle: "Musiqa: cholg'ular, orkestr, jonli ijro va studiya yozuvi",
    words: [
      // Orchestral, wind, and bass instruments + musicians (Cholg'u asboblari va ijrochilar)
      { en: "cello", uz: "violonchel (katta torli cholg'u asbobi)" },
      { en: "cellist", uz: "violonchelchi" },
      { en: "saxophone", uz: "saksofon" },
      { en: "saxophonist", uz: "saksofonchi" },
      { en: "trumpet", uz: "truba / karnay (mis puflama cholg'u)" },
      { en: "trumpeter", uz: "trubachi / karnaychi" },
      { en: "flute", uz: "fleyta / nay" },
      { en: "flautist", uz: "fleytachi / naychi" },
      { en: "bass guitar", uz: "bas-gitara (past tovushli gitara)" },
      { en: "bass guitarist", uz: "bas-gitarachi" },

      // Composers, orchestra, and live performance (Kompozitor, orkestr va sahna ijrosi)
      { en: "composer", uz: "kompozitor / bastakor (ayniqsa klassik musiqa muallifi)" },
      { en: "songwriter", uz: "qo'shiq muallifi (ham musiqasi, ham matnini yozuvchi)" },
      { en: "orchestra", uz: "orkestr (ko'p musiqachilardan iborat katta jamoa)" },
      { en: "conduct", uz: "dirijyorlik qilmoq / orkestrni boshqarmoq" },
      { en: "conductor", uz: "dirijyor" },
      { en: "solo artist", uz: "yakka ijrochi / guruhsiz ijod qiluvchi xonanda" },
      { en: "perform", uz: "ijro etmoq / sahnada chiqish qilmoq" },
      { en: "live performance", uz: "jonli ijro (yozuv emas, to'g'ridan-to'g'ri sahnada)" },
      { en: "tune", uz: "kuy / ohang / melodiya" },
      { en: "lyrics", uz: "qo'shiq matni / so'zlari" },

      // Recording, releases, and promotion (Ovoz yozish va reklama)
      { en: "record", uz: "ovoz yoki qo'shiq yozmoq (fe'l) / plastinka yoki yozuv (ot)" },
      { en: "recording studio", uz: "ovoz yozish studiyasi" },
      { en: "advertise", uz: "reklama qilmoq / targ'ib qilmoq" },
      { en: "advert", uz: "reklama / e'lon" }
    ]
  },
  {
    id: "b1-special-events-festivals-and-traditions",
    level: "B1",
    icon: "🎆",
    title: "28) Special events: festivals, customs & celebrations",
    uzTitle: "Maxsus tadbirlar: festivallar, urf-odatlar va tantanalar",
    words: [
      // Organising, timing, and participation (Tadbir o'tkazish, davriylik va ishtirok)
      { en: "hold", uz: "o'tkazmoq / tashkil qilmoq (tadbir yoki festivalni)" },
      { en: "take place", uz: "bo'lib o'tmoq / sodir bo'lmoq (rejalashtirilgan tadbir haqida)" },
      { en: "annual", uz: "yillik / har yili o'tkaziladigan (masalan: an annual festival)" },
      { en: "gather", uz: "yig'ilmoq / to'planmoq (ko'p odamlarning bir joyga yig'ilishi)" },
      { en: "involved", uz: "jalb qilingan / ishtirok etayotgan (tadbir yoki ishda)" },
      { en: "consists of", uz: "...dan iborat bo'lmoq (tarkibiy qismlarni sanashda)" },
      { en: "celebration", uz: "bayram / tantana / nishonlash marosimi" },

      // Spectacular atmosphere and customs (Ta'sirchan manzara va urf-odatlar)
      { en: "spectacular", uz: "ajoyib / hayratlanarli / juda tomoshabop" },
      { en: "custom", uz: "urf-odat / an'ana (jamiyat yoki hududga xos odat)" },
      { en: "tradition", uz: "an'ana / avloddan avlodga o'tib kelayotgan odat" },
      { en: "customary", uz: "odat tusiga kirgan / an'anaviy (rasmiy yoki odatiy)" }
    ]
  },
  {
    id: "b1-travel-bookings-packages-and-accommodation",
    level: "B1",
    icon: "🧳",
    title: "29) Travel bookings: destinations, packages & accommodation",
    uzTitle: "Sayohat band qilish: manzillar, turpaketlar va turar joy turlari",
    words: [
      // Destinations and specialist holidays (Manzil va maxsus sayohat turlari)
      { en: "destination", uz: "boriladigan manzil / sayohat nuqtasi" },
      { en: "package holiday", uz: "turpaket / parvoz, mehmonxona va transferni o'z ichiga olgan tayyor sayohat" },
      { en: "city break", uz: "boshqa shaharga qisqa muddatli sayohat (odatda 2–4 kunlik)" },
      { en: "go on a cruise", uz: "kruizga chiqmoq / katta kemada dengiz sayohatiga bormoq" },
      { en: "brochure", uz: "sayohat bukleti / turistik katalog" },

      // Accommodation types and meal plans (Turar joy va ovqatlanish turlari)
      { en: "accommodation", uz: "turar joy / yashash joyi (mehmonxona, kvartira)" },
      { en: "B&B (bed and breakfast)", uz: "tunash va nonushtani o'z ichiga olgan kichik mehmonxona yoki uy" },
      { en: "youth hostel", uz: "yoshlar xosteli / sayohatchilar uchun arzon umumiy yotoqxona" },
      { en: "self-catering", uz: "o'zi ovqat tayyorlaydigan turar joy (oshxonasi bor kvartira yoki kottej)" },
      { en: "all-inclusive", uz: "hamma narsa ichida (turar joy, barcha ovqatlar va ichimliklar narxga kirgan)" },
      { en: "half board", uz: "yarim pansion (narxga faqat nonushta va kechki ovqat kiradi)" },
      { en: "full board", uz: "to'liq pansion (nonushta, tushlik va kechki ovqat narxga kiradi)" },

      // Booking conditions, payments, and availability (Band qilish shartlari va to'lov)
      { en: "reservation", uz: "oldindan band qilish / bron (xona, stol yoki chipta uchun)" },
      { en: "in advance", uz: "oldindan / vaqtliroq (masalan: book a flight in advance)" },
      { en: "deposit", uz: "oldindan to'lanadigan garov puli / boshlang'ich to'lov" },
      { en: "cancellation", uz: "bekor qilish (band qilingan joy yoki safarni)" },
      { en: "fully booked", uz: "to'liq band qilingan / bo'sh xona yoki joy qolmagan" }
    ]
  },
  {
    id: "b1-air-travel-cabin-crew-runway-and-customs",
    level: "B1",
    icon: "🛫",
    title: "30) Air travel: cabin safety, crew, runway & customs",
    uzTitle: "Havo transporti: samolyot saloni, ekipaj, uchish yo'lagi va bojxona",
    words: [
      // Terminal, excess luggage, and seating (Terminal, ortiqcha yuk va o'rindiqlar)
      { en: "terminal building", uz: "aeroport terminali / yo'lovchilar binosi" },
      { en: "excess baggage", uz: "ortiqcha yuk (ruxsat etilgan og'irlikdan oshgan bagaj)" },
      { en: "window seat", uz: "oyna oldidagi o'rindiq" },
      { en: "aisle seat", uz: "yo'lak tomondagi o'rindiq (o'tish yo'lagi cheti)" },

      // On board: cabin, crew, and runway (Samolyot bortida, ekipaj va uchish yo'lagi)
      { en: "overhead locker", uz: "tepadagi yuk javoni (qo'l yuki qo'yiladigan yopiq javon)" },
      { en: "fasten your seat belt", uz: "xavfsizlik kamarini taqmoq / mahkamlamoq" },
      { en: "cabin crew", uz: "bort kuzatuvchilari / styuard va styuardessalar jamoasi" },
      { en: "runway", uz: "uchish-qo'nish yo'lagi (samolyot tezlanib uchadigan va qo'nadigan yo'l)" },
      { en: "turbulence", uz: "turbulentlik / havo oqimi sababli samolyotning silkinishi" },

      // Arrival, luggage claim, and customs (Qo'nish, yukni olish va bojxona)
      { en: "baggage reclaim", uz: "bagaj olish bo'limi (qo'ngandan keyin yuklar chiqadigan lenta)" },
      { en: "go through customs", uz: "bojxona nazoratidan o'tmoq (yuklarni tekshirtirmoq)" }
    ]
  },
  {
    id: "b1-hotels-and-restaurants-facilities-and-dining",
    level: "B1",
    icon: "🍽️",
    title: "31) Hotels and restaurants: facilities, reservations & dining",
    uzTitle: "Mehmonxonalar va restoranlar: qulayliklar, band qilish va ovqatlanish",
    words: [
      // Hotel location, rooms, and facilities (Mehmonxona joylashuvi, xonalar va qulayliklar)
      { en: "heart", uz: "markaz / shaharning qoq o'rtasi (masalan: in the heart of the city)" },
      { en: "facilities", uz: "qulayliklar / xizmatlar va sharoitlar (basseyn, sport zali va boshqalar)" },
      { en: "twin", uz: "ikki kishilik alohida karavotli xona (twin room)" },
      { en: "satellite TV", uz: "sun'iy yo'ldosh televideniyesi" },
      { en: "mini bar", uz: "mini-bar (xona ichidagi kichik muzlatkich va ichimliklar)" },
      { en: "safe", uz: "seyf (qimmatbaho buyumlar saqlanadigan qulf quti)" },
      { en: "room service", uz: "xonaga ovqat va ichimlik yetkazib berish xizmati" },
      { en: "housekeeping", uz: "xonalarni tozalash va tartibga keltirish xizmati" },

      // Booking and availability (Band qilish va bo'sh joylar)
      { en: "book a room in advance", uz: "xonani oldindan band qilmoq" },
      { en: "reserve", uz: "band qilmoq / bron qilmoq (xona yoki stolni)" },
      { en: "fully booked", uz: "to'liq band qilingan / bo'sh xona yoki joy qolmagan" },
      { en: "make a reservation", uz: "oldindan joy band qilmoq" },

      // Restaurant courses, tips, and bills (Restoran taomlari, choychaqa va hisob)
      { en: "three-course meal", uz: "uch taomli tushlik yoki kechki ovqat (salat, asosiy taom va shirinlik)" },
      { en: "starter", uz: "birinchi yengil taom / ishtaha ochuvchi taom (salat yoki sho'rva)" },
      { en: "main course", uz: "asosiy taom" },
      { en: "dessert", uz: "desert / shirinlik (ovqatdan keyin yeyiladigan)" },
      { en: "include", uz: "o'z ichiga olmoq (masalan: Service is included — xizmat haqi narxga kiritilgan)" },
      { en: "tip", uz: "choychaqa (ofitsiant yoki xodimga beriladigan qo'shimcha pul)" },
      { en: "service charge", uz: "xizmat ko'rsatish haqi (hisobga qo'shiladigan foiz)" }
    ]
  },
  {
    id: "b1-cafes-specialist-drinks-and-snacks",
    level: "B1",
    icon: "🥐",
    title: "32) Cafes: specialist coffees, bakery items & ordering",
    uzTitle: "Kafelar: maxsus ichimliklar, pishiriqlar va buyurtma jarayoni",
    words: [
      // Specialist hot drinks (Maxsus issiq ichimliklar)
      { en: "herbal tea", uz: "o'tli choy / dorivor giyohlardan tayyorlangan choy" },
      { en: "decaf tea / coffee", uz: "kofeinsiz choy yoki qahva" },
      { en: "espresso", uz: "espresso (juda achchiq va quyuq kichik qahva)" },

      // Cafe sandwiches, breads, and pastries (Kafe sendvichlari, nonlar va pishiriqlar)
      { en: "waffle", uz: "vafli (katak-katak naqshli yumshoq yoki qarsildoq pishiriq)" },
      { en: "toastie", uz: "tosterda qizdirilgan pishloqli yoki nachinkali issiq sendvich" },
      { en: "panini", uz: "panini (grilda bosib qizdirilgan italyan sendvichi)" },
      { en: "bagel", uz: "beygl (o'rtasi teshik yumshoq bulochka yoki sendvich)" },
      { en: "wrap", uz: "lavashga o'ralgan yengil taom / rulet-sendvich" },
      { en: "baguette", uz: "baget (uzunchoq va qarsildoq fransuz noni)" },

      // Cafe actions and extras (Kafedagi harakatlar va qo'shimchalar)
      { en: "heat up", uz: "isitib bermoq / qizdirmoq (ovqat yoki pishiriqni)" },
      { en: "loyalty card", uz: "sodiqlik kartasi (har bir xaridga muhr bosilib bepul ichimlik beradigan karta)" }
    ]
  },
  {
    id: "b1-sightseeing-monuments-atmosphere-and-recommendations",
    level: "B1",
    icon: "🏛️",
    title: "33) Sightseeing holidays: monuments, atmosphere & reviews",
    uzTitle: "Sayohat ta'tillari: tarixiy obidalar, muhit va tavsiyalar",
    words: [
      // Religious and historic landmarks (Diniy va tarixiy obidalar)
      { en: "cathedral", uz: "sobor / bosh cherkov (shahardagi eng katta va asosiy cherkov)" },
      { en: "temple", uz: "ibodatxona / ma'bad (turli dinlarga oid tarixiy yoki diniy bino)" },
      { en: "historic monument", uz: "tarixiy yodgorlik / obida" },
      { en: "attraction", uz: "diqqatga sazovor joy / sayyohlarni jalb qiluvchi maskan" },
      { en: "ancient", uz: "qadimiy / juda ko'hna" },

      // Describing places and atmosphere (Joylarni va muhitni tasvirlash)
      { en: "magnificent", uz: "muhtasham / nihoyatda chiroyli va hayratlanarli" },
      { en: "packed", uz: "odamlar bilan liq to'la / juda gavjum" },
      { en: "lively", uz: "jonli / quvnoq va harakatga boy (ko'cha, bozor yoki shahar haqida)" },
      { en: "plenty", uz: "mo'l-ko'l / yetarlicha ko'p (masalan: plenty of things to see)" },

      // Recommendations and travel experiences (Tavsiyalar va sayohat tajribasi)
      { en: "worth", uz: "arziydigan / ko'rishga loyiq (masalan: It's well worth visiting)" },
      { en: "guided tour", uz: "gid hamrohligidagi ekskursiya" }
    ]
  },
  {
    id: "b1-holidays-by-the-sea-coastline-and-sun-safety",
    level: "B1",
    icon: "🌊",
    title: "34) Holidays by the sea: coastline, water sports & sun safety",
    uzTitle: "Dengiz bo'yida ta'til: qirg'oq relyefi, suv sporti va quyoshdan himoya",
    words: [
      // Coastline features, weather, and sea conditions (Qirg'oq tuzilishi, havo va dengiz holati)
      { en: "cliff", uz: "tik qoya / dengiz bo'yidagi baland jarlik" },
      { en: "shore", uz: "qirg'oq / dengiz yoki ko'lning suv bilan tutashgan cheti" },
      { en: "breeze", uz: "shabada / mayin va salqin dengiz shamoli" },
      { en: "rough", uz: "to'lqinli / notinch va shamolli (dengiz haqida)" },
      { en: "tide", uz: "dengiz suvining ko'tarilishi va pasayishi" },

      // Strolling and windsurfing (Sayr va vindserfing)
      { en: "stroll", uz: "sayr / shoshilmasdan aylanib yurish (yoki sayr qilmoq)" },
      { en: "windsurfing", uz: "vindserfing (yelkanli taxtada suv ustida uchish sporti)" },

      // Sun protection, risks, and advice (Quyoshdan himoyalanish, xavf va tavsiya)
      { en: "shade", uz: "soya / salqin joy (quyosh nuri tushmaydigan joy)" },
      { en: "sunscreen", uz: "quyoshdan himoyalovchi krem yoki losyon" },
      { en: "sunblock", uz: "quyosh nurlarini to'suvchi kuchli himoya kremi" },
      { en: "protection", uz: "himoya / saqlanish (masalan: sun protection)" },
      { en: "sunburn", uz: "quyoshda kuyish (terining qizarib achishishi)" },
      { en: "at risk of", uz: "...xavfi ostida bo'lmoq (masalan: at risk of skin cancer)" },
      { en: "recommend", uz: "tavsiya qilmoq / maslahat bermoq" }
    ]
  },
  {
    id: "b1-newspaper-and-television-publishing-and-broadcasting",
    level: "B1",
    icon: "📡",
    title: "35) Newspaper and television: publishing, TV genres & digital media",
    uzTitle: "Gazeta va televideniye: nashriyot, teledastur janrlari va raqamli media",
    words: [
      // Publishing, editions, and reach (Nashr etish, nashr turlari va qamrov)
      { en: "come out", uz: "nashrdan chiqmoq / sotuvga chiqmoq (gazeta, jurnal yoki kitob haqida)" },
      { en: "publish", uz: "nashr etmoq / chop etmoq (gazeta, maqola yoki kitobni)" },
      { en: "national", uz: "umummilliy / butun mamlakat bo'ylab tarqaladigan" },
      { en: "regional", uz: "mintaqaviy / ma'lum bir viloyat yoki hududga oid" },
      { en: "e-paper", uz: "elektron gazeta / gazetaning internetdagi raqamli nusxasi" },
      { en: "mobile edition", uz: "mobil nashr / telefon va planshetlar uchun moslashtirilgan son" },

      // Journalism, reports, and sources (Jurnalistika, hisobotlar va manbalar)
      { en: "report", uz: "reportaj / yangiliklar xabari yoki rasmiy hisobot (yoki xabar bermoq)" },
      { en: "review", uz: "taqriz / film, kitob yoki ko'rsatuv haqidagi tanqidiy sharh" },
      { en: "advertisement", uz: "reklama / e'lon (advert so'zining to'liq rasmiy shakli)" },
      { en: "according to", uz: "...ga ko'ra / ...ning ma'lumotiga qaraganda" },

      // Specialist TV genres, broadcasting, and forums (Maxsus telejanrlar, efir va forum)
      { en: "chat show", uz: "tok-shou / boshlovchi mashhur mehmonlar bilan suhbatlashadigan ko'rsatuv" },
      { en: "soap opera", uz: "teleserial / kundalik hayot va oilaviy voqealar haqidagi ko'p qismli serial" },
      { en: "reality TV show", uz: "realiti-shou / oddiy odamlarning haqiqiy hayoti va bellashuvi ko'rsatiladigan dastur" },
      { en: "forum", uz: "internet forumi / foydalanuvchilar fikr almashadigan onlayn muhokama maydoni" },
      { en: "broadcast", uz: "efirga uzatmoq / televideniye yoki radio orqali namoyish qilmoq" }
    ]
  },
  {
    id: "b1-phoning-and-texting-connections-codes-and-messages",
    level: "B1",
    icon: "☎️",
    title: "36) Phoning and texting: connections, codes & messages",
    uzTitle: "Telefon va SMS: ulanish, kodlar va xabar qoldirish",
    words: [
      // Dialling, getting through, and transferring calls (Raqam terish, ulanish va o'tkazish)
      { en: "dial", uz: "raqam termoq (telefon tugmalari yoki ekranida raqam bosmoq)" },
      { en: "the wrong number", uz: "noto'g'ri raqam (boshqa odamga tushib qolish holati)" },
      { en: "get through", uz: "bog'lana olmoq / liniyaga tushmoq" },
      { en: "I'm putting you through", uz: "sizni ulab beryapman / kerakli odamga o'tkazyapman" },
      { en: "hang up", uz: "go'shakni qo'ymoq / qo'ng'iroqni yakunlamoq" },

      // Voicemails, landlines, and dialling codes (Ovozli xabar, statsionar telefon va kodlar)
      { en: "leave a message", uz: "xabar qoldirmoq (og'zaki yoki yozma)" },
      { en: "answerphone", uz: "avtojavob beruvchi / ovozli xabar qoldirish xizmati" },
      { en: "landline", uz: "statsionar telefon / simli uy yoki ofis telefoni" },
      { en: "dialling code", uz: "shahar yoki hudud telefon kodi" },

      // Texting shorthand (Matn xabarlaridagi qisqartmalar)
      { en: "abbreviation", uz: "qisqartma (SMS yoki yozishmalardagi qisqa yozuv)" }
    ]
  },
  {
    id: "b1-computers-software-system-backups-and-issues",
    level: "B1",
    icon: "💻",
    title: "37) Computers: software, operating systems, backups & issues",
    uzTitle: "Kompyuterlar: dasturlar, operatsion tizim, zaxira va nosozliklar",
    words: [
      // Software, operating system, and storage hardware (Dasturlar, tizim va xotira)
      { en: "software", uz: "dasturiy ta'minot / kompyuter dasturlari to'plami" },
      { en: "application", uz: "ilova / amaliy dastur" },
      { en: "operating system", uz: "operatsion tizim (masalan: macOS, Windows, Linux)" },
      { en: "hard drive", uz: "qattiq disk / asosiy ichki xotira diski" },
      { en: "cd-rom", uz: "optik disk yurituvchi / CD-ROM diski" },

      // Installing, running, and backing up data (O'rnatish, ishga tushirish va zaxiralash)
      { en: "install", uz: "o'rnatmoq / kompyuterga dastur yoki tizimni yuklab o'rnatmoq" },
      { en: "running", uz: "ishlab turgan / faol holatda bo'lgan (dastur yoki jarayon)" },
      { en: "store", uz: "saqlamoq / xotirada tutmoq (ma'lumot yoki fayllarni)" },
      { en: "back up", uz: "zaxira nusxa olmoq / ma'lumotlarni xavfsiz joyga ko'chirib qo'ymoq" },
      { en: "make a backup", uz: "zaxira nusxa yaratmoq" },

      // Printouts, crashes, and protection (Chop etilgan nusxa, qotib qolish va himoya)
      { en: "hard copy", uz: "qog'oz nusxa / chop etilgan hujjat" },
      { en: "a printout", uz: "printerdan chiqarilgan qog'oz nusxa" },
      { en: "crash", uz: "ishdan chiqmoq / keskin qotib qolib o'chib ketmoq (tizim yoki dastur)" },
      { en: "anti-virus", uz: "antivirus / zararli dasturlardan himoya vositasi" },
      { en: "out", uz: "ishlamayotgan / vaqtincha yaroqsiz (masalan: The printer is out)" }
    ]
  },
  {
    id: "b1-email-and-the-internet-access-security-and-social-media",
    level: "B1",
    icon: "🌐",
    title: "38) Email and the internet: access, security, blogs & social media",
    uzTitle: "Elektron pochta va internet: kirish, xavfsizlik, bloglar va ijtimoiy tarmoqlar",
    words: [
      // Access, connection, and browsing (Kirish, ulanish va ko'rib chiqish)
      { en: "essential", uz: "zarur / juda muhim (kundalik hayot yoki ish uchun)" },
      { en: "immediately", uz: "darhol / zudlik bilan" },
      { en: "access", uz: "kirish / foydalanish imkoniyati (yoki sayt/tizimga kirmoq)" },
      { en: "ISP", uz: "internet-provayder (internet xizmatini taqdim etuvchi kompaniya)" },
      { en: "connect", uz: "ulanmoq / internet yoki tarmoqqa bog'lanmoq" },
      { en: "browse", uz: "ko'rib chiqmoq / sayt yoki kataloglarni varaqlamoq" },
      { en: "load", uz: "yuklanmoq / ochilmoq (sahifa yoki fayl haqida)" },
      { en: "surfing the web", uz: "internetda sayr qilish / saytlarni ketma-ket ko'rish" },

      // Security, spam, and social platforms (Xavfsizlik, spam va ijtimoiy aloqa)
      { en: "spam", uz: "spam / keraksiz ommaviy elektron xabarlar" },
      { en: "junk mail", uz: "keraksiz pochta / reklama va shubhali xatlar" },
      { en: "anti-virus software", uz: "antivirus dasturi" },
      { en: "social networking site", uz: "ijtimoiy tarmoq sayti" },
      { en: "instant messaging", uz: "tezkor xabar almashish / chat orqali yozishish" }
    ]
  },
  {
    id: "b1-politics-elections-parliament-and-policies",
    level: "B1",
    icon: "🏛️",
    title: "39) Politics: elections, parliament, constitution & policies",
    uzTitle: "Siyosat: saylovlar, parlament, konstitutsiya va siyosiy dasturlar",
    words: [
      // Elections, constituencies, and parliament (Saylovlar, okruglar va parlament)
      { en: "secret ballot", uz: "yashirin ovoz berish (har kim o'z tanlovini sir saqlagan holda ovoz berishi)" },
      { en: "hold", uz: "o'tkazmoq / tashkil qilmoq (masalan: hold an election — saylov o'tkazmoq)" },
      { en: "constituency", uz: "saylov okrugi (bitta deputat saylanadigan ma'muriy hudud)" },
      { en: "MP", uz: "parlament a'zosi / deputat" },
      { en: "parliament", uz: "parlament / oliy qonun chiqaruvchi organ" },
      { en: "opposition", uz: "muxolifat / hukumat siyosatiga qarshi turuvchi partiya yoki guruh" },

      // Constitution, policies, and reductions (Konstitutsiya, siyosat va qisqartirishlar)
      { en: "constitution", uz: "konstitutsiya / davlatning asosiy qonuni" },
      { en: "policies", uz: "siyosiy yo'nalishlar / hukumat yoki partiyaning harakat dasturlari" },
      { en: "reduce", uz: "kamaytirmoq / qisqartirmoq (soliq, xarajat yoki ishsizlikni)" },
      { en: "reduction", uz: "kamayish / qisqartirish" },
      { en: "democracy", uz: "demokratiya / xalq hokimiyatiga asoslangan boshqaruv tizimi" }
    ]
  },
  {
    id: "b1-climate-change-greenhouse-effect-and-action",
    level: "B1",
    icon: "🌍",
    title: "40) Climate change: greenhouse effect, causes, impacts & action",
    uzTitle: "Iqlim o'zgarishi: issiqxona effekti, sabablar, oqibatlar va harakat",
    words: [
      // Greenhouse gases, fuel, and causes (Issiqxona gazlari, yoqilg'i va sabablar)
      { en: "greenhouse gases", uz: "issiqxona gazlari (yer atmosferasida issiqlikni ushlab qoluvchi gazlar)" },
      { en: "the greenhouse effect", uz: "issiqxona effekti (gazlar tufayli sayyoraning isib ketish jarayoni)" },
      { en: "fossil fuel", uz: "qazib olinadigan yoqilg'i (ko'mir, neft va tabiiy gaz)" },
      { en: "excessive", uz: "haddan tashqari ko'p / me'yordan ortiq" },
      { en: "exist", uz: "mavjud bo'lmoq / bor bo'lmoq" },
      { en: "create", uz: "yaratmoq / vujudga keltirmoq" },
      { en: "support", uz: "qo'llab-quvvatlamoq / dalil yoki ma'lumot bilan tasdiqlamoq" },

      // Results, records, suffering, and taking action (Natijalar, qaydlar, azob va chora ko'rish)
      { en: "result", uz: "natija / oqibat (yoki biror narsaga olib kelmoq)" },
      { en: "record", uz: "qayd etmoq / ro'yxatga olmoq (masalan: record temperatures)" },
      { en: "occur", uz: "sodir bo'lmoq / yuz bermoq" },
      { en: "suffering", uz: "azoblanish / qiyinchilik va og'riq chekish" },
      { en: "reduce", uz: "kamaytirmoq / qisqartirmoq" },
      { en: "take action", uz: "chora ko'rmoq / amaliy harakatga o'tmoq" },
      { en: "act", uz: "harakat qilmoq / chora ko'rmoq" }
    ]
  },
  {
    id: "b1-war-and-violence-battles-destruction-and-casualties",
    level: "B1",
    icon: "⚔️",
    title: "41) War and violence: battles, destruction & casualties",
    uzTitle: "Urush va zo'ravonlik: janglar, vayronagarchilik va talafotlar",
    words: [
      // Battles, violence, and explosions (Janglar, zo'ravonlik va portlashlar)
      { en: "battle", uz: "jang / urush davomidagi yirik qurolli to'qnashuv" },
      { en: "violence", uz: "zo'ravonlik / kuch ishlatish va shafqatsizlik" },
      { en: "violent", uz: "zo'ravon / shafqatsiz va kuch ishlatishga asoslangan" },
      { en: "explode", uz: "portlamoq (bomba, snaryad yoki gaz haqida)" },
      { en: "destroy", uz: "vayron qilmoq / butunlay yakson qilmoq" },
      { en: "the heart of", uz: "...ning qoq markazi (masalan: in the heart of the city)" },
      { en: "take place", uz: "sodir bo'lmoq / bo'lib o'tmoq (jang yoki hujum haqida)" },

      // Fleeing, losses, and outcomes (Qochish, yo'qotishlar va oqibatlar)
      { en: "get away", uz: "qochib qutulmoq / xavfli joydan chiqib ketmoq" },
      { en: "missing", uz: "bedarak yo'qolgan (tirik yoki o'likligi noma'lum bo'lgan odam)" },
      { en: "death", uz: "o'lim / halok bo'lish holati" },
      { en: "civilian", uz: "tinch aholi vakili (harbiy bo'lmagan oddiy fuqaro)" },
      { en: "ceasefire", uz: "o't ochishni to'xtatish / vaqtinchalik sulh" }
    ]
  },
  {
    id: "b1-time-units-and-idiomatic-expressions",
    level: "B1",
    icon: "⏳",
    title: "42) Time: larger time units & idiomatic time expressions",
    uzTitle: "Vaqt: yirik vaqt birliklari va tabiiy vaqt iboralari",
    words: [
      // Larger units of time (Yirik vaqt o'lchovlari)
      { en: "fortnight", uz: "ikki hafta / o'n to'rt kunlik muddat" },
      { en: "decade", uz: "o'n yillik / o'n yil davom etadigan davr" },

      // Natural time phrases and idioms (Tabiiy vaqt iboralari)
      { en: "it is time (for / to)", uz: "...vaqti keldi / biror ishni qilish payti bo'ldi" },
      { en: "for ages", uz: "anchadan beri / juda uzoq vaqtdan beri" },
      { en: "ages ago", uz: "ancha oldin / ko'p vaqt muqaddam" },
      { en: "lately", uz: "so'nggi paytlarda / oxirgi kunlarda" },
      { en: "the other day", uz: "shu kunlarda / bir necha kun oldin" },
      { en: "these days", uz: "hozirgi kunlarda / shu davrda" },
      { en: "for the time being", uz: "hozircha / vaqtinchalik (vaziyat o'zgargunicha)" }
    ]
  },
  {
    id: "b1-numbers-calculations-and-proportions",
    level: "B1",
    icon: "📊",
    title: "43) Numbers: calculations, math operations & majority/minority",
    uzTitle: "Sonlar: hisob-kitoblar, matematik amallar va ko'pchilik/ozchilik",
    words: [
      // Mathematical operations and solving (Matematik amallar va hisoblash)
      { en: "addition", uz: "qo'shish amali" },
      { en: "subtraction", uz: "ayirish amali" },
      { en: "multiplication", uz: "ko'paytirish amali" },
      { en: "division", uz: "bo'lish amali" },
      { en: "calculate", uz: "hisoblamoq / hisob-kitob qilmoq" },
      { en: "work out", uz: "yechmoq / hisoblab topmoq (masala yoki javobni)" },
      { en: "add up", uz: "qo'shib chiqmoq / jami summani hisoblamoq" },
      { en: "get stuck", uz: "qiynalib to'xtab qolmoq / yechimini topa olmay qolmoq" },

      // Proportions, majority, and minority (Ulushlar, ko'pchilik va ozchilik)
      { en: "majority of", uz: "...ning ko'pchiligi / katta qismi" },
      { en: "vast majority", uz: "mutlaq ko'pchilik / juda katta qismi" },
      { en: "minority", uz: "ozchilik / kichik qism" },
      { en: "small minority", uz: "juda ozchilik / nihoyatda kichik guruh yoki ulush" },
      { en: "figure", uz: "raqam / statistik ko'rsatkich" }
    ]
  },
  {
    id: "b1-distance-dimensions-and-measurements",
    level: "B1",
    icon: "📐",
    title: "44) Distance, dimensions & size: measurements & depth",
    uzTitle: "Masofa, o'lchamlar va hajm: aniq o'lchov otlari va chuqurlik",
    words: [
      // Dimension nouns and imperial unit (O'lcham otlari va o'lchov birligi)
      { en: "length", uz: "uzunlik (narsaning bir uchidan ikkinchi uchigacha bo'lgan o'lchov)" },
      { en: "width", uz: "kenglik / eni" },
      { en: "height", uz: "balandlik / bo'y" },
      { en: "depth", uz: "chuqurlik" },
      { en: "yard", uz: "yard (taxminan 91 santimetrga teng uzunlik birligi)" },

      // Pool depth and measuring (Chuqurlik va o'lchash)
      { en: "shallow end", uz: "sayoz qism (basseynning suvi uncha chuqur bo'lmagan tomoni)" },
      { en: "deep end", uz: "chuqur qism (basseynning suvi chuqur bo'lgan tomoni)" },
      { en: "distance", uz: "masofa / ikki nuqta orasidagi uzoqlik" },
      { en: "dimension", uz: "o'lcham / parametr (uzunlik, kenglik va balandlik)" },
      { en: "measure", uz: "o'lchamoq (uzunlik, og'irlik yoki hajmni)" }
    ]
  },
  {
    id: "b1-objects-materials-shapes-and-antiques",
    level: "B1",
    icon: "🏺",
    title: "45) Objects, materials & shapes: specialist fabrics, forms & antiques",
    uzTitle: "Buyumlar, materiallar va shakllar: maxsus matolar, geometrik shakllar va antikvariat",
    words: [
      // Specialist materials and fabrics (Maxsus materiallar va matolar)
      { en: "fur", uz: "mo'yna (hayvon terisi va juni, masalan: sun'iy yoki tabiiy mo'yna)" },
      { en: "rubber", uz: "rezina / kauchuk (koptok, shina yoki etik materiali)" },
      { en: "cloth", uz: "mato / gazlama (yoki latta)" },
      { en: "silk", uz: "ipak / shoyi mato" },
      { en: "material", uz: "material / xomashyo" },

      // Geometric shapes, antiques, and patterns (Geometrik shakllar, qadimiy buyumlar va naqsh)
      { en: "semi-circle", uz: "yarim doira" },
      { en: "pointed", uz: "uchli / uchi o'tkir va ingichka (masalan: pointed shoes)" },
      { en: "antique", uz: "antikvar / juda qadimiy va qimmatbaho buyum" },
      { en: "pattern", uz: "naqsh / gul (mato yoki buyum yuzasidagi bezak)" }
    ]
  },
  {
    id: "b1-containers-and-quantities-specialist-and-amounts",
    level: "B1",
    icon: "🧪",
    title: "46) Containers and quantities: specialist vessels & precise amounts",
    uzTitle: "Idishlar va miqdorlar: maxsus idishlar va aniq miqdor iboralari",
    words: [
      // Specialist containers and sheets (Maxsus idishlar va varaqlar)
      { en: "a jug of", uz: "bir ko'za / bir grafin ... (suv, sut yoki sharbat)" },
      { en: "a tube of", uz: "bir tyubik ... (tish pastasi, krem yoki bo'yoq)" },
      { en: "a vase of", uz: "bir vaza / bir guldonda ... (gullar)" },
      { en: "a sheet of", uz: "bir varaq / bir list ... (qog'oz yoki metall)" },

      // Small measurements, dozens, and large amounts (Kichik o'lchovlar, dyujina va katta miqdor)
      { en: "a drop of", uz: "bir tomchi ... (suv, yomg'ir yoki dori)" },
      { en: "a spoonful of", uz: "bir qoshiq ... (shakar, tuz yoki asal)" },
      { en: "dozen", uz: "o'n ikkita / bir dyujina (12 dona)" },
      { en: "half a dozen", uz: "oltita / yarim dyujina (6 dona)" },
      { en: "plenty of", uz: "mo'l-ko'l / yetarlicha ko'p" },
      { en: "in large quantities", uz: "katta miqdorda / ko'p hajmda" }
    ]
  },
  {
    id: "b1-apologies-excuses-and-thanks-formal-and-delays",
    level: "B1",
    icon: "⏱️",
    title: "47) Apologies, excuses & thanks: formal apologies, interrupting & delays",
    uzTitle: "Uzr so'rash, bahonalar va minnatdorchilik: rasmiy uzr, gap bo'lish va kechikishlar",
    words: [
      // Formal apologies and interrupting (Rasmiy uzr so'rash va gap bo'lish)
      { en: "I must apologise for", uz: "...uchun uzr so'rashim kerak (biroz rasmiyroq va samimiy uzr)" },
      { en: "interrupt", uz: "gapini bo'lmoq / suhbatga aralashmoq" },

      // Delays and hold-ups (Kechikish va ushlanib qolish)
      { en: "delay / hold-up", uz: "kechikish / to'xtalish (transport, uchrashuv yoki ishda)" }
    ]
  },
  {
    id: "b1-requests-permission-and-suggestions-nuance-and-refusal",
    level: "B1",
    icon: "🎩",
    title: "48) Requests, permission & suggestions: nuance, informality & refusal",
    uzTitle: "Iltimos, ruxsat va takliflar: nozik ifoda, norasmiy taklif va rad etish",
    words: [
      // Polite requests, hesitations, and subtle permission (Muloyim iltimos, mulohaza va ruxsat)
      { en: "I wonder if you could", uz: "...qila olarmidingiz? (juda muloyim va ehtiyotkor iltimos)" },
      { en: "I am afraid", uz: "afsuski / uzr, lekin ... (rad etish yoki noxush xabarni yumshoq aytish)" },
      { en: "polite", uz: "muloyim / odobli" },
      { en: "Could I possibly", uz: "...mumkinmi? / iloji bormikin? (ehtiyotkor ruxsat so'rash)" },

      // Informal suggestions and declining politely (Norasmiy taklif va xohlamaslikni bildirish)
      { en: "Why do not we", uz: "nega biz ... qilmaymiz? / keling ... qilaylik (taklif kiritish)" },
      { en: "do you fancy", uz: "...xohlaysizmi? / ko'nglingiz tusayaptimi? (norasmiy taklif)" },
      { en: "I do not fancy that", uz: "bu menga uncha ma'qul emas / buni uncha xohlamayman" }
    ]
  },
  {
    id: "b1-opinions-partial-agreement-and-strong-views",
    level: "B1",
    icon: "🗣️",
    title: "49) Opinions: nuanced views, partial agreement & strong disagreement",
    uzTitle: "Fikrlar: nuqtai nazar, qisman rozi bo'lish va keskin e'tiroz",
    words: [
      // Expressing perspective and partial agreement (Nuqtai nazar va qisman rozi bo'lish)
      { en: "my view / feeling is", uz: "mening nuqtai nazarim / qarashim shuki..." },
      { en: "I partly agree (with you)", uz: "men (sizga) qisman qo'shilaman" },
      { en: "I agree (with you) to a certain extent", uz: "men (sizga) ma'lum darajada qo'shilaman" },
      { en: "I agree to some extent, but", uz: "ma'lum ma'noda qo'shilaman, lekin..." },
      { en: "point", uz: "fikr / asosiy dalil yoki muhim jihat" },
      { en: "I take your point", uz: "fikringizni tushundim va inobatga olaman (lekin o'z qarashim bor)" },

      // Strong opinions and complete disagreement (Qat'iy fikr va mutlaq rozi bo'lmaslik)
      { en: "I feel very strongly about", uz: "men bu masala bo'yicha juda qat'iy fikrdaman / menga bu juda muhim" },
      { en: "disagree completely", uz: "mutlaqo qo'shilmaslik / butunlay qarshi fikrda bo'lmoq" }
    ]
  },
  {
    id: "b1-likes-dislikes-attitudes-and-getting-used-to",
    level: "B1",
    icon: "🎯",
    title: "50) Likes, dislikes, attitudes, common ground & getting used to",
    uzTitle: "Yoqtirish/yoqtirmaslik, munosabat, o'xshash jihatlar va odatlanish",
    words: [
      // Expressing stronger likes and dislikes (Kuchliroq yoqtirish va yoqtirmaslik)
      { en: "I'm really into", uz: "men ...ga juda qiziqaman / ...ni juda yaxshi ko'raman (norasmiy)" },
      { en: "I quite like / enjoy", uz: "men ...ni ancha yoqtiraman / xush ko'raman" },
      { en: "not very keen on", uz: "...ga uncha ishtiyoqi yo'q / uncha yoqtirmaslik" },
      { en: "can not stand", uz: "umuman chiday olmaslik / juda yomon ko'rmoq" },

      // Attitudes, interest, common ground, and adapting (Munosabat, qiziqish, umumiy jihat va ko'nikish)
      { en: "attitude to", uz: "...ga nisbatan munosabat yoki qarash" },
      { en: "do not interest", uz: "qiziqtirmaslik / e'tiborini tortmaslik" },
      { en: "have a lot in common", uz: "umumiy jihatlari juda ko'p bo'lmoq (qiziqish, fikr yoki xarakterda)" },
      { en: "have nothing in common", uz: "umumiy jihati bo'lmaslik / umuman o'xshamaslik" },
      { en: "get used to", uz: "odatlanmoq / ko'nikmoq (yangi sharoit yoki odatga)" }
    ]
  },
  {
    id: "b1-greetings-customs-and-special-exclamations",
    level: "B1",
    icon: "🥂",
    title: "51) Greetings, farewells & special expressions: customs & reactions",
    uzTitle: "Salomlashish, xayrlashish va maxsus iboralar: odob-axloq va hissiy iboralar",
    words: [
      // Introductions, greeting customs, and situations (Tanishtirish, ko'rishish odobi va vaziyatlar)
      { en: "introduce (someone) to", uz: "...bilan tanishtirmoq (bir odamni ikkinchi odamga)" },
      { en: "greet", uz: "salomlashmoq / qarshi olmoq" },
      { en: "situation", uz: "vaziyat / holat (rasmiy yoki norasmiy sharoit)" },
      { en: "cheek", uz: "yonoq (masalan: kiss on the cheek — yonoqdan o'pib ko'rishmoq)" },
      { en: "get past", uz: "yonidan o'tib ketmoq (tor joyda odamlardan uzr so'rab o'tish)" },

      // Special expressions of relief (Yengil tortish va shukronalik iboralari)
      { en: "thank goodness", uz: "xayriyat / ming shukur (xavotir yoki muammo bartaraf bo'lganda)" },
      { en: "thank God", uz: "Xudoga shukur / xayriyat (norasmiy yengil tortish ifodasi)" }
    ]
  },
  /*---------------------------------------------b-1-end------------------------------------------------*/
];
/*--------------------section-1-end----------------------*/