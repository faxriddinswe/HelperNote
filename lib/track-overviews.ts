/** Plain-language introduction shown above each roadmap, keyed by track slug. */
export interface TrackOverview {
  /** What this direction is. */
  what: string
  /** Where it is used in practice. */
  uses: string[]
  /** Who it suits. */
  forWhom: string
  /** Skills worth having or building. */
  skills: string[]
  /** Interests that point to this direction. */
  interests: string[]
}

export const TRACK_OVERVIEWS: Record<string, TrackOverview> = {
  "software-engineering": {
    what: "Software Engineering — dasturiy taʼminot, ya'ni sayt, mobil ilova, server va tizimlarni yaratish kasbi. U ikki katta yoʻnalishga boʻlinadi: foydalanuvchi koʻradigan qism (Frontend) va uning orqasida ishlaydigan server qismi (Backend). Ularni bitta dasturlash tilini chuqur oʻrganish bilan birga olib borasiz.",
    uses: [
      "Veb-saytlar, onlayn doʻkon va ilovalar",
      "Bank, taksi, yetkazib berish va taʼlim platformalari",
      "Kompaniyalarning ichki tizimlari va avtomatlashtirish",
    ],
    forWhom:
      "Oʻzi biror narsa yaratishni, kodni yozib natijani koʻrishni yoqtiradiganlar uchun. Eng keng bozor va eng koʻp ish oʻrinlari shu yoʻnalishda.",
    skills: [
      "Mantiqiy fikrlash va masalani qismlarga boʻlish",
      "Kamida bitta dasturlash tilini yaxshi bilish",
      "Git va jamoada ishlash",
      "Inglizcha texnik matnni oʻqiy olish",
    ],
    interests: [
      "Ilova va saytlar qanday ishlashi qiziq",
      "Muammoni kod bilan hal qilishdan zavq olasiz",
      "Doimo yangi texnologiyani oʻrganishga tayyorsiz",
    ],
  },
  frontend: {
    what: "Frontend — veb-saytning foydalanuvchi koʻzi bilan koʻradigan va bosadigan qismi: sahifa tuzilishi, rang, tugma, animatsiya, forma. Brauzerda ishlaydigan hamma narsa frontend hisoblanadi. Asosiy vositalari: HTML, CSS va JavaScript.",
    uses: [
      "Kompaniya saytlari, onlayn doʻkon va bloglar",
      "Boshqaruv panellari va dashboardlar (admin panel)",
      "Brauzerda ishlaydigan murakkab ilovalar (chat, taqvim, muharrir)",
    ],
    forWhom:
      "Natijani darhol koʻzda koʻrishni yaxshi koʻradiganlar, dizayn va qulaylikka eʼtiborli talabalar uchun. Kirish uchun eng tushunarli yoʻnalishlardan biri.",
    skills: [
      "HTML va CSS: sahifani toʻgʻri qurish, moslashuvchan (responsive) dizayn",
      "JavaScript va keyin React kabi kutubxona",
      "Dizayn maketini (Figma) kodga aylantirish",
      "Eʼtiborlilik: har bir piksel va detalga",
    ],
    interests: [
      "Chiroyli va qulay interfeys sizga yoqadi",
      "Dizayn va texnologiya oʻrtasidagi ishni yoqtirasiz",
      "Qilgan ishingizni darhol brauzerda koʻrishni xohlaysiz",
    ],
  },
  backend: {
    what: "Backend — saytning koʻzga koʻrinmaydigan, server tomonidagi qismi: maʼlumotlar bazasi, foydalanuvchini tanish (login), hisob-kitob, API va xavfsizlik. Frontend nimanidir soʻrasa, backend uni topib, tekshirib, javob qaytaradi.",
    uses: [
      "Roʻyxatdan oʻtish, toʻlov va buyurtma jarayonlari",
      "Mobil ilova va saytlar uchun API",
      "Katta maʼlumotlarni saqlash va ishlash tizimlari",
    ],
    forWhom:
      "Mantiq, tartib va tizim qanday ishlashiga qiziqadigan, chiroyli ekrandan koʻra ishonchli ishlashga eʼtibor beradigan talabalar uchun.",
    skills: [
      "Bitta backend tili (Python, Java, C#, JavaScript/Node.js va h.k.)",
      "SQL va maʼlumotlar bazasi bilan ishlash",
      "API (REST) yaratish va xavfsizlik asoslari",
      "Server, Linux va Docker asoslari",
    ],
    interests: [
      "Tizim ichida nima sodir boʻlishi qiziq",
      "Algoritm va mantiqiy masalalar yoqadi",
      "Ishonchlilik va tezlik haqida oʻylashni yoqtirasiz",
    ],
  },
  java: {
    what: "Java — dunyodagi eng koʻp ishlatiladigan dasturlash tillaridan biri. U qatʼiy tuzilishi va ishonchliligi bilan katta tizimlarda sevib ishlatiladi. Backend, Android va korporativ dasturlarda uchraydi.",
    uses: [
      "Bank va moliya tizimlari",
      "Yirik kompaniyalarning backend xizmatlari",
      "Android ilovalar (Kotlin bilan birga)",
    ],
    forWhom:
      "Tartibli, obyektga yoʻnaltirilgan (OOP) yondashuvni yaxshi koʻradigan va kelajakda yirik kompaniya yoki bank tizimlarida ishlashni xohlaydiganlar uchun.",
    skills: [
      "OOP: class, meros, interfeys",
      "Maʼlumotlar tuzilmasi va algoritmlar",
      "Spring Boot kabi freymvorklar, SQL",
    ],
    interests: [
      "Katta va barqaror tizimlar qurish qiziq",
      "Qatʼiy qoidali tilda aniq yozishni yoqtirasiz",
    ],
  },
  javascript: {
    what: "JavaScript — veb-ning asosiy tili. Brauzerda saytni jonlantiradi, Node.js yordamida esa serverda ham ishlaydi. Bitta til bilan ham frontend, ham backend yozish mumkin.",
    uses: [
      "Interaktiv saytlar va veb-ilovalar",
      "Node.js asosidagi serverlar va API",
      "Mobil ilovalar (React Native) va oddiy skriptlar",
    ],
    forWhom:
      "Veb-ga qiziqadigan, tez natija koʻrishni va bitta til bilan turli ishlarni qilishni xohlaydigan boshlovchilar uchun juda qulay til.",
    skills: [
      "Til asoslari, funksiyalar, massivlar, obyektlar",
      "DOM, async/await va Fetch API",
      "Keyingi qadam: React, Node.js, TypeScript",
    ],
    interests: [
      "Veb va brauzerda ishlaydigan narsalar qiziq",
      "Tez sinab koʻrib, natijani darhol koʻrishni yoqtirasiz",
    ],
  },
  python: {
    what: "Python — oʻqilishi oson va juda koʻp sohada ishlatiladigan til. Sintaksisi sodda boʻlgani uchun boshlovchilar uchun eng yaxshi birinchi tillardan biri. Veb, avtomatlashtirish, maʼlumot tahlili va sunʼiy intellektda keng qoʻllanadi.",
    uses: [
      "Backend (Django, FastAPI)",
      "Maʼlumot tahlili va sunʼiy intellekt (AI/ML)",
      "Skriptlar, avtomatlashtirish, botlar",
    ],
    forWhom:
      "Dasturlashni yengil boshlashni xohlaydiganlar, shuningdek AI, data va avtomatlashtirishga qiziqqanlar uchun. 1-kursdagi Programming fani ham shu til bilan bogʻliq.",
    skills: [
      "Til asoslari, funksiyalar, OOP",
      "Kutubxonalar bilan ishlash (pip, venv)",
      "Maqsadga qarab: Django/FastAPI yoki pandas/NumPy",
    ],
    interests: [
      "Bir tilda koʻp ish qilishni xohlaysiz",
      "Maʼlumot, AI yoki avtomatlashtirish qiziq",
    ],
  },
  csharp: {
    what: "C# — Microsoft yaratgan zamonaviy dasturlash tili. Backend, oʻyinlar (Unity) va desktop dasturlarida keng ishlatiladi. Java ga oʻxshash qatʼiy tuzilishga ega, lekin qulay va tez rivojlanayotgan til.",
    uses: [
      "Backend: ASP.NET Core bilan veb-xizmatlar",
      "Unity bilan oʻyin yaratish",
      "Korxona va desktop dasturlari",
    ],
    forWhom:
      "Backend yoki oʻyin yaratishga qiziqadigan, tartibli va kuchli tipli tilni yoqtiradigan talabalar uchun.",
    skills: [
      "OOP va til asoslari",
      "ASP.NET Core, Entity Framework, SQL",
      "Oʻyin uchun: Unity asoslari",
    ],
    interests: ["Oʻyin yaratish yoki backend qiziq", "Aniq tuzilishli tilda yozishni yoqtirasiz"],
  },
  ai: {
    what: "AI (sunʼiy intellekt) — kompyuterni maʼlumotdan oʻrganishga va qaror qabul qilishga oʻrgatish. Bunda matematika, statistika va dasturlash (asosan Python) birga ishlatiladi: machine learning, deep learning va til modellari shu sohaga kiradi.",
    uses: [
      "Tavsiya tizimlari, tasvir va nutqni tanish",
      "Chatbotlar va til modellari bilan ishlash",
      "Bashorat qilish va avtomatlashtirish (tibbiyot, bank, savdo)",
    ],
    forWhom:
      "Matematika va tadqiqotni yaxshi koʻradigan, murakkab masalalarga sabr bilan yondashadigan talabalar uchun. Boshlash uchun asos tayyorgarlik talab qilinadi.",
    skills: [
      "Python va uning kutubxonalari (NumPy, pandas)",
      "Matematika: chiziqli algebra, ehtimollik, statistika",
      "Machine learning asoslari, model baholash",
      "Inglizcha maqola va hujjat oʻqish",
    ],
    interests: [
      "Mashina qanday “oʻylashi” qiziq",
      "Matematika va tajriba oʻtkazishni yoqtirasiz",
      "Uzoq oʻrganishga va sinab koʻrishga sabringiz bor",
    ],
  },
  "data-analytics": {
    what: "Data Analytics — maʼlumotni yigʻish, tozalash va tahlil qilib, undan xulosa chiqarish. Natija jadval, grafik va hisobot koʻrinishida tushunarli qilib beriladi, shunda qaror qabul qilish osonlashadi.",
    uses: [
      "Savdo, marketing va mijozlar xulq-atvorini tahlil qilish",
      "Hisobot va dashboardlar tayyorlash",
      "Bank, logistika va davlat sohalarida qaror qabul qilishga yordam",
    ],
    forWhom:
      "Raqamlar bilan ishlashni, naqsh qidirishni va topganini boshqalarga tushuntirib berishni yoqtiradiganlar uchun. Dasturlash chuqur boʻlishi shart emas, lekin SQL kerak.",
    skills: [
      "SQL va Excel",
      "Python (pandas) yoki R",
      "Vizualizatsiya: Power BI, Tableau yoki grafiklar",
      "Statistika asoslari va xulosani tushuntira olish",
    ],
    interests: [
      "Raqam ortidagi sababni topish qiziq",
      "Tartib va aniqlikni yoqtirasiz",
      "Hikoya qilib tushuntirishni xohlaysiz",
    ],
  },
  "business-analytics": {
    what: "Business Analytics — biznes savollariga maʼlumot bilan javob berish: qaysi mahsulot yaxshi sotilmoqda, mijoz nega ketmoqda, qayerda xarajat ortiqcha. Maʼlumot tahlili biznes tushunchasi bilan birlashadi.",
    uses: [
      "Kompaniya koʻrsatkichlari (KPI) va dashboardlari",
      "Narx, savdo va marketing qarorlari",
      "Jarayonlarni yaxshilash boʻyicha tavsiyalar",
    ],
    forWhom:
      "Texnologiya va biznesni birlashtirishni xohlaydigan, tahlil qilishni va rahbarlarga aniq tavsiya berishni yoqtiradigan talabalar uchun.",
    skills: [
      "SQL, Excel va BI vositalari (Power BI, Tableau)",
      "Biznes metrikalarini tushunish",
      "Taqdimot va muloqot: tahlilni oddiy tilda tushuntirish",
    ],
    interests: [
      "Kompaniyalar qanday pul topishi qiziq",
      "Tahlil va muloqotni birga qilishni yoqtirasiz",
    ],
  },
}
