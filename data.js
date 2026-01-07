const DATA = [
  {
    "en": "What’s new?",
    "mn": "Сонин юу байна?",
    "phon": "Sonin yuu bayna?",
    "src": "phrases"
  },
  {
    "en": "Nothing special.",
    "mn": "Тайвандаа.",
    "phon": "Tayvandaa.",
    "src": "phrases"
  },
  {
    "en": "Did you rest well?",
    "mn": "Сайхан амарсан уу?",
    "phon": "Saykhan amarsan uu?",
    "src": "phrases"
  },
  {
    "en": "I rested well.",
    "mn": "Сайхан амарсан.",
    "phon": "Saykhan amarsan.",
    "src": "phrases"
  },
  {
    "en": "Have a good rest.",
    "mn": "Сайхан амраарай.",
    "phon": "Saykhan amraaray.",
    "src": "phrases"
  },
  {
    "en": "See you later.",
    "mn": "Дараа уулзъя.",
    "phon": "Daraa uulzya.",
    "src": "phrases"
  },
  {
    "en": "See you tomorrow.",
    "mn": "Маргааш уулзъя.",
    "phon": "Margaash uulzya.",
    "src": "phrases"
  },
  {
    "en": "Do you get it?",
    "mn": "Ойлгосон уу?",
    "phon": "Oylgoson uu?",
    "src": "phrases"
  },
  {
    "en": "I got it.",
    "mn": "Ойлгосон.",
    "phon": "Oylgoson.",
    "src": "phrases"
  },
  {
    "en": "I don’t understand.",
    "mn": "Ойлгохгүй байна.",
    "phon": "Oylgokhgüy bayna.",
    "src": "phrases"
  },
  {
    "en": "What did you say?",
    "mn": "Юу гэнээ?",
    "phon": "Yuu genee?",
    "src": "phrases"
  },
  {
    "en": "Can you repeat it again?",
    "mn": "Дахиад хэлээрэй.",
    "phon": "Dakhiad kheleerey.",
    "src": "phrases"
  },
  {
    "en": "Could you speak slower?",
    "mn": "Удаан хэлээрэй.",
    "phon": "Udaan kheleerey.",
    "src": "phrases"
  },
  {
    "en": "How do you spell?",
    "mn": "Яаж бичих вэ?",
    "phon": "Yaaj bichikh ve?",
    "src": "phrases"
  },
  {
    "en": "How do say it in Mongolian?",
    "mn": "…монголоор юу вэ?",
    "phon": "…mongoloor yuu ve?",
    "src": "phrases"
  },
  {
    "en": "What’s your name?",
    "mn": "Чиний/Таны нэр хэн бэ?",
    "phon": "Chiniy/Tany ner khen be?",
    "src": "phrases"
  },
  {
    "en": "My name is …",
    "mn": "Миний нэр …",
    "phon": "Miniy ner …",
    "src": "phrases"
  },
  {
    "en": "Where are you from?",
    "mn": "Чи/Та хаанаас ирсэн бэ?",
    "phon": "Chi/Ta khaanaas irsen be?",
    "src": "phrases"
  },
  {
    "en": "Do you speak English?",
    "mn": "Чи/Та англи хэл мэдэх үү?",
    "phon": "Chi/Ta angli khel medekh üü?",
    "src": "phrases"
  },
  {
    "en": "I know Mongolian little bit.",
    "mn": "Би монгол хэл жаахан мэднэ.",
    "phon": "Bi mongol khel jaakhan medne.",
    "src": "phrases"
  },
  {
    "en": "I don’t know Mongolian.",
    "mn": "Би монгол хэл мэдэхгүй.",
    "phon": "Bi mongol khel medekhgüy.",
    "src": "phrases"
  },
  {
    "en": "What is it?",
    "mn": "Энэ юу вэ?",
    "phon": "Ene yuu ve?",
    "src": "phrases"
  },
  {
    "en": "Where is…?",
    "mn": "… хаана вэ?",
    "phon": "… khaana ve?",
    "src": "phrases"
  },
  {
    "en": "Where is the bathroom?",
    "mn": "Нойл хаана вэ?",
    "phon": "Noyl khaana ve?",
    "src": "phrases"
  },
  {
    "en": "Is there an ATM?",
    "mn": "ATM байгаа юу?",
    "phon": "ATM baygaa yuu?",
    "src": "phrases"
  },
  {
    "en": "Who are you?",
    "mn": "Та хэн бэ?",
    "phon": "Ta khen be?",
    "src": "phrases"
  },
  {
    "en": "Where can I get …?",
    "mn": "… хаанаас авах вэ?",
    "phon": "… khaanaas avakh ve?",
    "src": "phrases"
  },
  {
    "en": "How much is it?",
    "mn": "Энэ хэд вэ?",
    "phon": "Ene khed ve?",
    "src": "phrases"
  },
  {
    "en": "It’s too expensive.",
    "mn": "Үнэтэй байна.",
    "phon": "Ünetey bayna.",
    "src": "phrases"
  },
  {
    "en": "I am just looking.",
    "mn": "Би зүгээр үзэж байна.",
    "phon": "Bi zügeer üzej bayna.",
    "src": "phrases"
  },
  {
    "en": "Can you make it cheaper?",
    "mn": "Доошоо (хэд вэ?)",
    "phon": "Dooshoo (khed ve?)",
    "src": "phrases"
  },
  {
    "en": "Can I try it on?",
    "mn": "Өмсөж үзэж болох уу?",
    "phon": "Ömsöj üzej bolokh uu?",
    "src": "phrases"
  },
  {
    "en": "Do you have…?",
    "mn": "… байгаа юу?",
    "phon": "… baygaa yuu?",
    "src": "phrases"
  },
  {
    "en": "How long will it take?",
    "mn": "Хэр удах вэ?",
    "phon": "Kher udakh ve?",
    "src": "phrases"
  },
  {
    "en": "Check, please.",
    "mn": "Тооцоо (өгөөч).",
    "phon": "Tootsoo (ögööch).",
    "src": "phrases"
  },
  {
    "en": "No sugar.",
    "mn": "Сахаргүй.",
    "phon": "Sakhargüy.",
    "src": "phrases"
  },
  {
    "en": "One more.",
    "mn": "Дахиад нэг.",
    "phon": "Dakhiad neg.",
    "src": "phrases"
  },
  {
    "en": "Napkin, please!",
    "mn": "Сальфетка өгөөч.",
    "phon": "Salfetka ögööch.",
    "src": "phrases"
  },
  {
    "en": "I will get coffee.",
    "mn": "Кофе авъя.",
    "phon": "Kofe avya.",
    "src": "phrases"
  },
  {
    "en": "My treat.",
    "mn": "Би даая.",
    "phon": "Bi daaya.",
    "src": "phrases"
  },
  {
    "en": "Enjoy your meal.",
    "mn": "Сайхан хооллоорой.",
    "phon": "Saykhan khoollooroy.",
    "src": "phrases"
  },
  {
    "en": "It’s delicious.",
    "mn": "Амттай байна.",
    "phon": "Amttay bayna.",
    "src": "phrases"
  },
  {
    "en": "That’s awesome!",
    "mn": "Ямар гоё юм бэ!",
    "phon": "Yamar goyo yum be!",
    "src": "phrases"
  },
  {
    "en": "How about you?",
    "mn": "Харин чи?",
    "phon": "Kharin chi?",
    "src": "phrases"
  },
  {
    "en": "Let’s do that.",
    "mn": "Тэгье.",
    "phon": "Tege.",
    "src": "phrases"
  },
  {
    "en": "Me too.",
    "mn": "Би бас.",
    "phon": "Bi bas.",
    "src": "phrases"
  },
  {
    "en": "I know, right?",
    "mn": "Харин тийн.",
    "phon": "Kharin tiyn.",
    "src": "phrases"
  },
  {
    "en": "Not bad.",
    "mn": "Гайгүй ээ.",
    "phon": "Gaygüy ee.",
    "src": "phrases"
  },
  {
    "en": "So do I.",
    "mn": "Би ч гэсэн.",
    "phon": "Bi ch gesen.",
    "src": "phrases"
  },
  {
    "en": "Of course!",
    "mn": "Мэдээж.",
    "phon": "Medeej.",
    "src": "phrases"
  },
  {
    "en": "Let me see.",
    "mn": "Харъя даа.",
    "phon": "Kharya daa.",
    "src": "phrases"
  },
  {
    "en": "I don’t mind.",
    "mn": "Хамаагүй.",
    "phon": "Khamaagüy.",
    "src": "phrases"
  },
  {
    "en": "Okay, I am leaving.",
    "mn": "За. Би явлаа.",
    "phon": "Za. Bi yavlaa.",
    "src": "phrases"
  },
  {
    "en": "OMG!",
    "mn": "Яана аа!",
    "phon": "Yaana aa!",
    "src": "phrases"
  },
  {
    "en": "Just a minute.",
    "mn": "Одоохон.",
    "phon": "Odookhon.",
    "src": "phrases"
  },
  {
    "en": "Cheers!",
    "mn": "Төлөө!",
    "phon": "Tölöö!",
    "src": "phrases"
  },
  {
    "en": "I need …",
    "mn": "Надад … хэрэгтэй.",
    "phon": "Nadad … kheregtey.",
    "src": "phrases"
  },
  {
    "en": "I am full.",
    "mn": "Би цадсан.",
    "phon": "Bi tsadsan.",
    "src": "phrases"
  },
  {
    "en": "I am hungry.",
    "mn": "Би өлсөж байна.",
    "phon": "Bi ölsöj bayna.",
    "src": "phrases"
  },
  {
    "en": "It’s cold.",
    "mn": "Хүйтэн байна.",
    "phon": "Khüyten bayna.",
    "src": "phrases"
  },
  {
    "en": "It’s hot.",
    "mn": "Халуун байна.",
    "phon": "Khaluun bayna.",
    "src": "phrases"
  },
  {
    "en": "I don’t drink alcohol.",
    "mn": "Би уудаггүй.",
    "phon": "Bi uudaggüy.",
    "src": "phrases"
  },
  {
    "en": "Go away.",
    "mn": "Цаашаа бай.",
    "phon": "Tsaashaa bay.",
    "src": "phrases"
  },
  {
    "en": "Good morning",
    "mn": "Өглөөний мэнд",
    "phon": "Öglöönii mend",
    "src": "phrases"
  },
  {
    "en": "Good night",
    "mn": "Шөнийн мэнд",
    "phon": "Shöniin mend",
    "src": "phrases"
  },
  {
    "en": "How are you?",
    "mn": "Таныг сайн байна уу?",
    "phon": "Tanyg sain bain uu?",
    "src": "phrases"
  },
  {
    "en": "I’m fine, thank you",
    "mn": "Би сайн, баярлалаа",
    "phon": "Bi sain, bayarlalaa",
    "src": "phrases"
  },
  {
    "en": "OK / Alright",
    "mn": "За",
    "phon": "Za",
    "src": "phrases"
  },
  {
    "en": "I don’t understand",
    "mn": "Би ойлгохгүй",
    "phon": "Bi oilgokhgüi",
    "src": "phrases"
  },
  {
    "en": "How much is it?",
    "mn": "Ямар үнэ вэ?",
    "phon": "Yamar une ve?",
    "src": "phrases"
  },
  {
    "en": "Can you lower the price?",
    "mn": "Хямдруулах уу?",
    "phon": "Khymdruulakh uu?",
    "src": "phrases"
  },
  {
    "en": "I’ll take this",
    "mn": "Би энийг авъя",
    "phon": "Bi ene-g avya",
    "src": "phrases"
  },
  {
    "en": "That’s the wrong change",
    "mn": "Наад хариу нь буруу",
    "phon": "Naad khariu ni buruu",
    "src": "phrases"
  },
  {
    "en": "The food is delicious",
    "mn": "Хоол амттай байна",
    "phon": "Khool amttai baina",
    "src": "phrases"
  },
  {
    "en": "Can I have it to go?",
    "mn": "Сав хийж өгөөч",
    "phon": "Sav khiij uguuch",
    "src": "phrases"
  },
  {
    "en": "Sorry, I’m lost",
    "mn": "Уучлаарай, би төөрсөн байна",
    "phon": "Uuchlaarai, bi tosgoolgui baina",
    "src": "phrases"
  },
  {
    "en": "Where is the pharmacy?",
    "mn": "Эмийн сан хаана вэ?",
    "phon": "Emiin san khаana ve?",
    "src": "phrases"
  },
  {
    "en": "My phone is missing",
    "mn": "Миний утас алга болсон",
    "phon": "Minii utas alga bolson",
    "src": "phrases"
  },
  {
    "en": "Father",
    "mn": "Аав",
    "phon": "Aav",
    "src": "phrases"
  },
  {
    "en": "Mother",
    "mn": "Ээж",
    "phon": "Eej",
    "src": "phrases"
  },
  {
    "en": "Older brother",
    "mn": "Ахаа",
    "phon": "Akhaa",
    "src": "phrases"
  },
  {
    "en": "Older sister",
    "mn": "Эгц",
    "phon": "Egee",
    "src": "phrases"
  },
  {
    "en": "Younger sibling",
    "mn": "Дүүг",
    "phon": "Duug",
    "src": "phrases"
  },
  {
    "en": "Spouse / Partner",
    "mn": "Хань",
    "phon": "Khani",
    "src": "phrases"
  },
  {
    "en": "Could you open the door?",
    "mn": "Хаалга нээх үү",
    "phon": "Khaalga neekhüü",
    "src": "phrases"
  }
];
