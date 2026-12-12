/* =========================================================
   KITOBLAR OLAMI — TO'LIQ INTERAKTIV JAVASCRIPT LOGIKASI
   ========================================================= */

// 1. 45 TA HAQIQIY KITOB MA'LUMOTLARI BAZASI
const booksData = [
    // BADIIY ADABIYOT
    {
        id: 1,
        title: "O‘tkan kunlar",
        author: "Abdulla Qodiriy",
        category: "Badiiy adabiyot",
        price: 58000,
        oldPrice: 72000,
        rating: 5.0,
        reviews: 342,
        pages: 416,
        year: 2024,
        isBestseller: true,
        isNew: false,
        image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=600&q=80",
        description: "O‘zbek romanchilik maktabining asoschisi Abdulla Qodiriyning shoh asari. Otabek va Kumushbibining sof muhabbati hamda XIX asr Turkiston tarixiy voqealari mahorat bilan tasvirlangan."
    },
    {
        id: 2,
        title: "Mehrobdan chayon",
        author: "Abdulla Qodiriy",
        category: "Badiiy adabiyot",
        price: 52000,
        oldPrice: null,
        rating: 4.9,
        reviews: 215,
        pages: 368,
        year: 2023,
        isBestseller: false,
        isNew: false,
        image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=600&q=80",
        description: "Qo‘qon xonligi davridagi saroy fitnalari, adolatsizlik va Anvar bilan Ra'noning sadoqatli sevgisi haqida hikoya qiluvchi o‘lmas roman."
    },
    {
        id: 3,
        title: "Ikki eshik orasi",
        author: "O‘tkir Hoshimov",
        category: "Badiiy adabiyot",
        price: 64000,
        oldPrice: 78000,
        rating: 5.0,
        reviews: 410,
        pages: 544,
        year: 2025,
        isBestseller: true,
        isNew: false,
        image: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&w=600&q=80",
        description: "Inson umrining ikki eshik — tug‘ilish va o‘lim orasidagi murakkab sinovlari, urush davri mashaqqatlari va o‘zbek xalqining matonati haqidagi teran falsafiy roman."
    },
    {
        id: 4,
        title: "Dunyoning ishlari",
        author: "O‘tkir Hoshimov",
        category: "Badiiy adabiyot",
        price: 45000,
        oldPrice: null,
        rating: 4.9,
        reviews: 298,
        pages: 272,
        year: 2024,
        isBestseller: false,
        isNew: false,
        image: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&w=600&q=80",
        description: "Ona mehri va fidoyiligiga bag‘ishlangan eng ta'sirli qissalar to‘plami. Har bir hikoya o‘quvchini o‘z onasi haqida chuqur o‘ylashga chorlaydi."
    },
    {
        id: 5,
        title: "Yulduzli tunlar",
        author: "Pirimqul Qodirov",
        category: "Badiiy adabiyot",
        price: 69000,
        oldPrice: 85000,
        rating: 4.9,
        reviews: 276,
        pages: 528,
        year: 2025,
        isBestseller: true,
        isNew: false,
        image: "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=600&q=80",
        description: "Zahiriddin Muhammad Boburning bolaligidan to Hindistonda buyuk saltanat barpo etguniga qadar bo‘lgan shonli va mashaqqatli hayot yo‘li."
    },
    {
        id: 6,
        title: "Alkimyogar",
        author: "Paulo Koelo",
        category: "Badiiy adabiyot",
        price: 48000,
        oldPrice: 60000,
        rating: 4.8,
        reviews: 520,
        pages: 208,
        year: 2025,
        isBestseller: true,
        isNew: false,
        image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80",
        description: "O‘z taqdiri va orzulari ortidan safarga chiqqan cho‘pon yigit Santyagoning hayotiy saboqlarga boy sarguzashtlari."
    },
    {
        id: 7,
        title: "Jinoyat va jazo",
        author: "Fyodor Dostoyevskiy",
        category: "Badiiy adabiyot",
        price: 75000,
        oldPrice: null,
        rating: 4.9,
        reviews: 315,
        pages: 640,
        year: 2024,
        isBestseller: false,
        isNew: false,
        image: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=600&q=80",
        description: "Inson ruhiyati, vijdon azobi va axloqiy tanlovlar haqidagi jahon adabiyotining eng kuchli psixologik romani."
    },
    {
        id: 8,
        title: "1984",
        author: "Jorj Oruell",
        category: "Badiiy adabiyot",
        price: 51000,
        oldPrice: 63000,
        rating: 4.8,
        reviews: 412,
        pages: 336,
        year: 2025,
        isBestseller: false,
        isNew: true,
        image: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=600&q=80",
        description: "Totalitar tuzum, fikr erkinligi va inson shaxsining nazorat ostiga olinishi haqidagi mashhur antiutopik asar."
    },
    {
        id: 9,
        title: "Shum bola",
        author: "G‘afur G‘ulom",
        category: "Badiiy adabiyot",
        price: 38000,
        oldPrice: null,
        rating: 4.9,
        reviews: 190,
        pages: 224,
        year: 2023,
        isBestseller: false,
        isNew: false,
        image: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=600&q=80",
        description: "O‘zbek hajviy adabiyotining durdonasi. Qoravoyning quvnoq va shu bilan birga hayotiy sinovlarga boy sarguzashtlari."
    },
    {
        id: 10,
        title: "Usta va Margarita",
        author: "Mixail Bulgakov",
        category: "Badiiy adabiyot",
        price: 68000,
        oldPrice: 80000,
        rating: 4.8,
        reviews: 245,
        pages: 480,
        year: 2025,
        isBestseller: false,
        isNew: true,
        image: "https://images.unsplash.com/photo-1519682337058-a94d519337bc?auto=format&fit=crop&w=600&q=80",
        description: "Ezgu va yovuz kuchlar kurashi, haqiqiy san'at va boqiy muhabbat haqida mistik va falsafiy roman."
    },

    // BIZNES VA MOTIVATSIYA
    {
        id: 11,
        title: "Atom odatlar",
        author: "Jeyms Klir",
        category: "Biznes va motivatsiya",
        price: 65000,
        oldPrice: 82000,
        rating: 5.0,
        reviews: 615,
        pages: 320,
        year: 2026,
        isBestseller: true,
        isNew: false,
        image: "https://images.unsplash.com/photo-1553729459-efe14ef6055d?auto=format&fit=crop&w=600&q=80",
        description: "Kichik o‘zgarishlar orqali ulkan natijalarga erishish sirlari. Yomon odatlardan voz kechish va foydali odatlarni shakllantirish bo‘yicha amaliy qo‘llanma."
    },
    {
        id: 12,
        title: "Boy ota, kambag‘al ota",
        author: "Robert Kiyosaki",
        category: "Biznes va motivatsiya",
        price: 55000,
        oldPrice: 68000,
        rating: 4.8,
        reviews: 490,
        pages: 288,
        year: 2025,
        isBestseller: true,
        isNew: false,
        image: "https://images.unsplash.com/photo-1554774853-aae0a22c8aa4?auto=format&fit=crop&w=600&q=80",
        description: "Moliyaviy savodxonlik, aktiv va passivlar farqi hamda pulni o‘zingiz uchun ishlashga majbur qilish haqidagi dunyoga mashhur bestseller."
    },
    {
        id: 13,
        title: "Muvaffaqiyatli insonlarning 7 ko‘nikmasi",
        author: "Stiven Kovi",
        category: "Biznes va motivatsiya",
        price: 72000,
        oldPrice: null,
        rating: 4.9,
        reviews: 330,
        pages: 432,
        year: 2024,
        isBestseller: false,
        isNew: false,
        image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=600&q=80",
        description: "Shaxsiy va kasbiy hayotda samaradorlikka erishish uchun zarur bo‘lgan yettita fundamental tamoyil."
    },
    {
        id: 14,
        title: "Noldan birga (Zero to One)",
        author: "Piter Til",
        category: "Biznes va motivatsiya",
        price: 59000,
        oldPrice: 70000,
        rating: 4.7,
        reviews: 185,
        pages: 240,
        year: 2026,
        isBestseller: false,
        isNew: true,
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80",
        description: "Startap yaratish, innovatsiyalar va kelajak biznesini qurish bo‘yicha PayPal asoschisidan noyob tavsiyalar."
    },
    {
        id: 15,
        title: "O‘yla va boy bo‘l",
        author: "Napoleon Xill",
        category: "Biznes va motivatsiya",
        price: 49000,
        oldPrice: null,
        rating: 4.8,
        reviews: 370,
        pages: 304,
        year: 2024,
        isBestseller: false,
        isNew: false,
        image: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?auto=format&fit=crop&w=600&q=80",
        description: "Maqsad qo‘yish, qat'iyatlilik va boylikka erishish psixologiyasi haqidagi klassik motivatsion asar."
    },
    {
        id: 16,
        title: "Diqqat: Chalg‘ituvchi dunyoda muvaffaqiyat sirlari",
        author: "Kel Nyuport",
        category: "Biznes va motivatsiya",
        price: 62000,
        oldPrice: 75000,
        rating: 4.8,
        reviews: 210,
        pages: 288,
        year: 2026,
        isBestseller: false,
        isNew: true,
        image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=600&q=80",
        description: "Chuqur fikrlash (Deep Work) qobiliyatini rivojlantirish va qisqa vaqt ichida yuqori sifatli natija ko‘rsatish usullari."
    },
    {
        id: 17,
        title: "Vavilonlik eng boy odam",
        author: "Jorj Kleyson",
        category: "Biznes va motivatsiya",
        price: 42000,
        oldPrice: 52000,
        rating: 4.9,
        reviews: 430,
        pages: 192,
        year: 2024,
        isBestseller: false,
        isNew: false,
        image: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=600&q=80",
        description: "Jamg‘arish, investitsiya va shaxsiy byudjetni boshqarish bo‘yicha qadimgi Vavilon hikmatlari asosidagi sodda va ta'sirli maslahatlar."
    },

    // PSIXOLOGIYA
    {
        id: 18,
        title: "Sekin va tez fikrlash",
        author: "Daniel Kaneman",
        category: "Psixologiya",
        price: 84000,
        oldPrice: 99000,
        rating: 4.9,
        reviews: 260,
        pages: 560,
        year: 2025,
        isBestseller: true,
        isNew: false,
        image: "https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&w=600&q=80",
        description: "Nobel mukofoti laureati Daniel Kaneman inson miyasi qanday qaror qabul qilishini ikki xil fikrlash tizimi orqali tushuntirib beradi."
    },
    {
        id: 19,
        title: "Ta'sir psixologiyasi",
        author: "Robert Chaldini",
        category: "Psixologiya",
        price: 67000,
        oldPrice: null,
        rating: 4.8,
        reviews: 280,
        pages: 352,
        year: 2024,
        isBestseller: false,
        isNew: false,
        image: "https://images.unsplash.com/photo-1516534775068-ba3e7458af70?auto=format&fit=crop&w=600&q=80",
        description: "Odamlar nega 'Ha' deyishadi? Ishontirish va muloqot psixologiyasining 6 ta asosiy tamoyili haqidagi ilmiy-ommabop kitob."
    },
    {
        id: 20,
        title: "Emotsional intellekt",
        author: "Daniel Goulman",
        category: "Psixologiya",
        price: 69000,
        oldPrice: 82000,
        rating: 4.8,
        reviews: 230,
        pages: 416,
        year: 2025,
        isBestseller: false,
        isNew: false,
        image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=600&q=80",
        description: "Nima uchun EQ (emotsional intellekt) hayotdagi muvaffaqiyatda IQ dan ko‘ra muhimroq rol o‘ynaydi? His-tuyg‘ularni boshqarish san'ati."
    },
    {
        id: 21,
        title: "O‘zingizga bo‘lgan ishonchni oshiring",
        author: "Brayan Treysi",
        category: "Psixologiya",
        price: 47000,
        oldPrice: null,
        rating: 4.7,
        reviews: 195,
        pages: 224,
        year: 2024,
        isBestseller: false,
        isNew: false,
        image: "https://images.unsplash.com/photo-1519834785169-98be25ec3f84?auto=format&fit=crop&w=600&q=80",
        description: "Qo‘rquv va ikkilanishlarni yengib, har qanday vaziyatda qat'iyatli harakat qilish bo‘yicha amaliy mashqlar."
    },
    {
        id: 22,
        title: "Inson hayot mazmunini izlab",
        author: "Viktor Frankl",
        category: "Psixologiya",
        price: 53000,
        oldPrice: 64000,
        rating: 5.0,
        reviews: 390,
        pages: 216,
        year: 2025,
        isBestseller: true,
        isNew: false,
        image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=600&q=80",
        description: "Eng og‘ir sinovlar sharoitida ham insonni tirik tutib turuvchi kuch — hayot mazmunini topish haqidagi psixoterapevt xotiralari."
    },
    {
        id: 23,
        title: "Nozik san'at: Beparvolik",
        author: "Mark Menson",
        category: "Psixologiya",
        price: 56000,
        oldPrice: null,
        rating: 4.6,
        reviews: 310,
        pages: 224,
        year: 2024,
        isBestseller: false,
        isNew: false,
        image: "https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?auto=format&fit=crop&w=600&q=80",
        description: "Hayotdagi haqiqiy qadriyatlarni ajrata bilish va keraksiz tashvishlardan xalos bo‘lish haqida zamonaviy psixologik qarash."
    },

    // TARIX
    {
        id: 24,
        title: "Temur tuzuklari",
        author: "Amir Temur",
        category: "Tarix",
        price: 78000,
        oldPrice: 95000,
        rating: 5.0,
        reviews: 340,
        pages: 320,
        year: 2025,
        isBestseller: true,
        isNew: false,
        image: "https://images.unsplash.com/photo-1461360370896-922624d12aa1?auto=format&fit=crop&w=600&q=80",
        description: "Buyuk sarkarda va davlat arbobi Sohibqiron Amir Temurning davlat boshqaruvi, harbiy strategiya va adolat tamoyillari bayon etilgan noyob tarixiy manba."
    },
    {
        id: 25,
        title: "Boburnoma",
        author: "Zahiriddin Muhammad Bobur",
        category: "Tarix",
        price: 82000,
        oldPrice: null,
        rating: 4.9,
        reviews: 270,
        pages: 496,
        year: 2024,
        isBestseller: false,
        isNew: false,
        image: "https://images.unsplash.com/photo-1524578271613-d550eacf6090?auto=format&fit=crop&w=600&q=80",
        description: "Jahon memuar adabiyotining shoh asari. XV–XVI asrlar Markaziy Osiyo, Afg‘oniston va Hindiston tarixi, geografiyasi va madaniyati."
    },
    {
        id: 26,
        title: "Sapiens: Insoniyatning qisqacha tarixi",
        author: "Yuval Noy Xarari",
        category: "Tarix",
        price: 89000,
        oldPrice: 105000,
        rating: 4.9,
        reviews: 480,
        pages: 512,
        year: 2026,
        isBestseller: true,
        isNew: true,
        image: "https://images.unsplash.com/photo-1505664194779-8beaceb93744?auto=format&fit=crop&w=600&q=80",
        description: "Homo sapiens turining ibtidoiy davrdan tortib zamonaviy texnologik inqiloblargacha bosib o‘tgan yo‘li haqida qiziqarli tahlil."
    },
    {
        id: 27,
        title: "Ipak yo‘li: Yangi dunyo tarixi",
        author: "Piter Frankopan",
        category: "Tarix",
        price: 92000,
        oldPrice: null,
        rating: 4.8,
        reviews: 165,
        pages: 608,
        year: 2025,
        isBestseller: false,
        isNew: false,
        image: "https://images.unsplash.com/photo-1535905557558-afc4877a26fc?auto=format&fit=crop&w=600&q=80",
        description: "Jahon sivilizatsiyasi markazida turgan Buyuk Ipak yo‘li va Markaziy Osiyoning global tarixdagi o‘rni haqida mukammal tadqiqot."
    },
    {
        id: 28,
        title: "Jaloliddin Manguberdi",
        author: "Mirkarim Osim",
        category: "Tarix",
        price: 49000,
        oldPrice: 59000,
        rating: 4.9,
        reviews: 225,
        pages: 256,
        year: 2024,
        isBestseller: false,
        isNew: false,
        image: "https://images.unsplash.com/photo-1476275466078-4007374efbbe?auto=format&fit=crop&w=600&q=80",
        description: "Vatan ozodligi yo‘lida Chingizxon qo‘shinlariga qarshi mardonavor kurashgan jasur sarkarda haqida tarixiy qissa."
    },

    // DINIY ADABIYOT
    {
        id: 29,
        title: "Tafsiri Hilol (1-juz)",
        author: "Shayx Muhammad Sodiq Muhammad Yusuf",
        category: "Diniy adabiyot",
        price: 95000,
        oldPrice: null,
        rating: 5.0,
        reviews: 540,
        pages: 624,
        year: 2025,
        isBestseller: true,
        isNew: false,
        image: "https://images.unsplash.com/photo-1585036156171-384164a8c675?auto=format&fit=crop&w=600&q=80",
        description: "Qur'oni Karim ma'nolarining o‘zbek tilidagi tafsiri va sharhi. Har bir xonadon uchun qimmatli ma'naviy xazina."
    },
    {
        id: 30,
        title: "Baxtiyor oila",
        author: "Shayx Muhammad Sodiq Muhammad Yusuf",
        category: "Diniy adabiyot",
        price: 68000,
        oldPrice: 80000,
        rating: 5.0,
        reviews: 495,
        pages: 528,
        year: 2025,
        isBestseller: true,
        isNew: false,
        image: "https://images.unsplash.com/photo-1519791883288-dc8bd696e667?auto=format&fit=crop&w=600&q=80",
        description: "Islomda oila qurish, er-xotin huquqlari, farzand tarbiyasi va oilaviy totuvlikni saqlash odoblari haqidagi keng qamrovli asar."
    },
    {
        id: 31,
        title: "Ruhiy tarbiya (1-juz: Poklanish)",
        author: "Shayx Muhammad Sodiq Muhammad Yusuf",
        category: "Diniy adabiyot",
        price: 65000,
        oldPrice: null,
        rating: 5.0,
        reviews: 380,
        pages: 480,
        year: 2024,
        isBestseller: false,
        isNew: false,
        image: "https://images.unsplash.com/photo-1544716278-e513176f20b5?auto=format&fit=crop&w=600&q=80",
        description: "Qalbni poklash, go‘zal axloq bilan ziynatlanish va nafs tarbiyasi bo‘yicha mo‘tabar manbalar asosidagi kitob."
    },
    {
        id: 32,
        title: "Saodat asri qissalari (1-kitob)",
        author: "Ahmad Lutfiy Qozonchi",
        category: "Diniy adabiyot",
        price: 62000,
        oldPrice: 74000,
        rating: 5.0,
        reviews: 460,
        pages: 448,
        year: 2025,
        isBestseller: false,
        isNew: false,
        image: "https://images.unsplash.com/photo-1513001900722-370f803f498d?auto=format&fit=crop&w=600&q=80",
        description: "Payg‘ambarimiz Muhammad (s.a.v.) hayotlari va saodat asri voqealari badiiy uslubda, ravon tilda bayon etilgan."
    },
    {
        id: 33,
        title: "Tarixi Muhammadiy",
        author: "Alixonto‘ra Sog‘uniy",
        category: "Diniy adabiyot",
        price: 79000,
        oldPrice: null,
        rating: 5.0,
        reviews: 310,
        pages: 688,
        year: 2024,
        isBestseller: false,
        isNew: false,
        image: "https://images.unsplash.com/photo-1532153975070-2e9ab71f1b14?auto=format&fit=crop&w=600&q=80",
        description: "O‘zbek tilida bitilgan eng go‘zal siyrat kitoblaridan biri. Payg‘ambarimiz siyratlari va islom tarixi haqida batafsil ma'lumot."
    },

    // BOLALAR KITOBLARI
    {
        id: 34,
        title: "Kichkina shahzoda",
        author: "Antuan de Sent-Ekzyuperi",
        category: "Bolalar kitoblari",
        price: 39000,
        oldPrice: 48000,
        rating: 4.9,
        reviews: 510,
        pages: 128,
        year: 2025,
        isBestseller: true,
        isNew: false,
        image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=600&q=80",
        description: "Bolalar uchun ertak, kattalar uchun esa chuqur falsafiy hikmatlarga boy do‘stlik, mehr-oqibat va mas'uliyat haqidagi asar."
    },
    {
        id: 35,
        title: "Sariq devni minib",
        author: "Xudoyberdi To‘xtaboyev",
        category: "Bolalar kitoblari",
        price: 44000,
        oldPrice: null,
        rating: 4.9,
        reviews: 365,
        pages: 288,
        year: 2024,
        isBestseller: false,
        isNew: false,
        image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=600&q=80",
        description: "Hoshimjonning sehrli qalpoqcha bilan boshidan kechirgan ajoyib va kulgili sarguzashtlari."
    },
    {
        id: 36,
        title: "Garri Potter va hikmatlar toshi",
        author: "Joan Rouling",
        category: "Bolalar kitoblari",
        price: 74000,
        oldPrice: 88000,
        rating: 5.0,
        reviews: 590,
        pages: 384,
        year: 2026,
        isBestseller: true,
        isNew: true,
        image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80",
        description: "Xogvarts sehrgarlik maktabi, sodiq do‘stlar va sehrli olam sirlari haqidagi dunyoga mashhur fantastik roman."
    },
    {
        id: 37,
        title: "O‘zbek xalq ertaklari (Oltin to‘plam)",
        author: "Xalq og‘zaki ijodi",
        category: "Bolalar kitoblari",
        price: 48000,
        oldPrice: null,
        rating: 4.8,
        reviews: 215,
        pages: 240,
        year: 2024,
        isBestseller: false,
        isNew: false,
        image: "https://images.unsplash.com/photo-1535572290543-960a8046f5af?auto=format&fit=crop&w=600&q=80",
        description: "Zumrad va Qimmat, Ur to‘qmoq, Susambil kabi eng sara o‘zbek xalq ertaklarining rangli suratlar bilan bezatilgan nashri."
    },
    {
        id: 38,
        title: "Alisa mo‘jizalar mamlakatida",
        author: "Lyuis Kerroll",
        category: "Bolalar kitoblari",
        price: 41000,
        oldPrice: 50000,
        rating: 4.7,
        reviews: 180,
        pages: 176,
        year: 2025,
        isBestseller: false,
        isNew: false,
        image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=600&q=80",
        description: "Oq quyon ortidan ergashib g‘aroyib mamlakatga tushib qolgan Alisaning tasavvurga boy sarguzashtlari."
    },

    // ILMIY KITOBLAR
    {
        id: 39,
        title: "Vaqtning qisqacha tarixi",
        author: "Stiven Xoking",
        category: "Ilmiy kitoblar",
        price: 63000,
        oldPrice: 76000,
        rating: 4.9,
        reviews: 310,
        pages: 256,
        year: 2025,
        isBestseller: false,
        isNew: false,
        image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80",
        description: "Koinotning paydo bo‘lishi, qora tuynuklar, vaqt va makon nazariyasi haqida mashhur fizik olimning sodda tildagi tushuntirishlari."
    },
    {
        id: 40,
        title: "Kosmos",
        author: "Karl Sagan",
        category: "Ilmiy kitoblar",
        price: 85000,
        oldPrice: null,
        rating: 5.0,
        reviews: 245,
        pages: 432,
        year: 2026,
        isBestseller: false,
        isNew: true,
        image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=600&q=80",
        description: "Yulduzlar, galaktikalar va insoniyatning koinotni o‘rganish tarixi haqidagi ilhomlantiruvchi ilmiy-ommabop asar."
    },
    {
        id: 41,
        title: "Sun'iy intellekt: Kelajak arxitekturasi",
        author: "Kay-Fu Li",
        category: "Ilmiy kitoblar",
        price: 76000,
        oldPrice: 90000,
        rating: 4.8,
        reviews: 175,
        pages: 336,
        year: 2026,
        isBestseller: false,
        isNew: true,
        image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=600&q=80",
        description: "Sun'iy intellekt texnologiyalari yaqin o‘n yillikda iqtisodiyot, ta'lim va kundalik hayotimizni qanday o‘zgartirishi haqida tahlil."
    },
    {
        id: 42,
        title: "Xudbin gen",
        author: "Richard Dokinz",
        category: "Ilmiy kitoblar",
        price: 71000,
        oldPrice: null,
        rating: 4.7,
        reviews: 160,
        pages: 384,
        year: 2024,
        isBestseller: false,
        isNew: false,
        image: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=600&q=80",
        description: "Biologiya va evolyutsiya nazariyasiga yangicha nigoh. Tirik organizmlar xatti-harakatida genlarning o‘rni."
    },
    {
        id: 43,
        title: "Fizika mo‘jizalari",
        author: "Uolter Lyuin",
        category: "Ilmiy kitoblar",
        price: 66000,
        oldPrice: 79000,
        rating: 4.8,
        reviews: 190,
        pages: 320,
        year: 2025,
        isBestseller: false,
        isNew: false,
        image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=600&q=80",
        description: "Kundalik hayotimizdagi fizik hodisalar — kamalakdan tortib elektr toki va yulduzlargacha qiziqarli ilmiy tushuntirishlar."
    },
    {
        id: 44,
        title: "Yashil chiroqlar (Greenlights)",
        author: "Metyu Makkonaxi",
        category: "Biznes va motivatsiya",
        price: 68000,
        oldPrice: 82000,
        rating: 4.8,
        reviews: 230,
        pages: 304,
        year: 2026,
        isBestseller: true,
        isNew: true,
        image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=600&q=80",
        description: "Oskar mukofoti sovrindorining shaxsiy kundaliklari asosida yozilgan hayotiy saboqlar, muvaffaqiyatsizliklardan kuch olish san'ati."
    },
    {
        id: 45,
        title: "Pul psixologiyasi",
        author: "Morgan Xauzel",
        category: "Biznes va motivatsiya",
        price: 61000,
        oldPrice: 75000,
        rating: 4.9,
        reviews: 445,
        pages: 256,
        year: 2026,
        isBestseller: true,
        isNew: true,
        image: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&w=600&q=80",
        description: "Boylik, ochko‘zlik va baxt haqida mangu saboqlar. Moliyaviy qarorlarimizga his-tuyg‘ularimiz qanday ta'sir qilishini ochib beruvchi bestseller."
    }
];

// Fallback rasm (agar tashqi rasm yuklanmasa avtomatik ishlaydi)
const FALLBACK_IMAGE = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" width="400" height="550" viewBox="0 0 400 550">
  <rect width="400" height="550" fill="#0F233C"/>
  <rect x="24" y="24" width="352" height="502" rx="12" fill="none" stroke="#C8963E" stroke-width="3"/>
  <text x="200" y="230" font-family="Georgia, serif" font-size="48" fill="#C8963E" text-anchor="middle">📚</text>
  <text x="200" y="290" font-family="Georgia, serif" font-size="24" font-weight="bold" fill="#FFFFFF" text-anchor="middle">Kitoblar Olami</text>
  <text x="200" y="325" font-family="sans-serif" font-size="14" fill="#F7F3EB" text-anchor="middle">Sifatli nashrlar to‘plami</text>
</svg>
`);

// 2. HOLAT (STATE) VA LOCALSTORAGE
let cart = JSON.parse(localStorage.getItem("kitoblar_olami_cart")) || [];
let wishlist = JSON.parse(localStorage.getItem("kitoblar_olami_wishlist")) || [];

let currentCategory = "all";
let currentSearch = "";
let currentSort = "default";

// 3. DOM ELEMENTLARI
const booksGrid = document.getElementById("booksGrid");
const bestsellersGrid = document.getElementById("bestsellersGrid");
const newArrivalsGrid = document.getElementById("newArrivalsGrid");
const discountsGrid = document.getElementById("discountsGrid");
const resultsCount = document.getElementById("resultsCount");
const emptyState = document.getElementById("emptyState");

const categoryPills = document.getElementById("categoryPills");
const catalogSearchInput = document.getElementById("catalogSearchInput");
const navSearchInput = document.getElementById("navSearchInput");
const clearSearchBtn = document.getElementById("clearSearchBtn");
const sortSelect = document.getElementById("sortSelect");
const resetFiltersBtn = document.getElementById("resetFiltersBtn");

const cartCount = document.getElementById("cartCount");
const wishlistCount = document.getElementById("wishlistCount");
const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");
const cartItemsContainer = document.getElementById("cartItemsContainer");
const cartTotalItems = document.getElementById("cartTotalItems");
const cartTotalPrice = document.getElementById("cartTotalPrice");
const cartFooter = document.getElementById("cartFooter");

const wishlistDrawer = document.getElementById("wishlistDrawer");
const wishlistOverlay = document.getElementById("wishlistOverlay");
const wishlistItemsContainer = document.getElementById("wishlistItemsContainer");

const bookModalOverlay = document.getElementById("bookModalOverlay");
const modalContent = document.getElementById("modalContent");

const checkoutModalOverlay = document.getElementById("checkoutModalOverlay");
const checkoutFinalAmount = document.getElementById("checkoutFinalAmount");

// 4. YORDAMCHI FUNKSIYALAR
function formatPrice(price) {
    return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " so‘m";
}

function generateStars(rating) {
    let starsHtml = "";
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 >= 0.5;
    for (let i = 0; i < fullStars; i++) {
        starsHtml += '<i class="fa-solid fa-star"></i>';
    }
    if (hasHalf) {
        starsHtml += '<i class="fa-solid fa-star-half-stroke"></i>';
    }
    const emptyStars = 5 - fullStars - (hasHalf ? 1 : 0);
    for (let i = 0; i < emptyStars; i++) {
        starsHtml += '<i class="fa-regular fa-star"></i>';
    }
    return starsHtml;
}

function showToast(message) {
    const container = document.getElementById("toastContainer");
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.innerHTML = `<i class="fa-solid fa-circle-check" style="color: #C8963E;"></i> <span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = "0";
        toast.style.transform = "translateX(100%)";
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

function saveToStorage() {
    localStorage.setItem("kitoblar_olami_cart", JSON.stringify(cart));
    localStorage.setItem("kitoblar_olami_wishlist", JSON.stringify(wishlist));
}

// 5. KITOB KARTASI SHABLONI
function createBookCardHTML(book) {
    const isLiked = wishlist.includes(book.id);
    const discountPercent = book.oldPrice
        ? Math.round(((book.oldPrice - book.price) / book.oldPrice) * 100)
        : 0;

    return `
        <article class="book-card" data-id="${book.id}">
            <div class="book-cover-wrap">
                <div class="book-badges">
                    ${discountPercent > 0 ? `<span class="tag-badge tag-discount">-${discountPercent}%</span>` : ""}
                    ${book.isNew ? `<span class="tag-badge tag-new">Yangi</span>` : ""}
                    ${book.isBestseller ? `<span class="tag-badge tag-bestseller">Bestseller</span>` : ""}
                </div>
                <button class="wishlist-card-btn ${isLiked ? "active" : ""}" onclick="toggleWishlist(${book.id})" aria-label="Sevimlilarga qo‘shish" title="Sevimlilarga qo‘shish">
                    <i class="${isLiked ? "fa-solid" : "fa-regular"} fa-heart"></i>
                </button>
                <img src="${book.image}" alt="${book.title}" class="book-cover" loading="lazy" onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';">
            </div>
            <div class="book-info">
                <span class="book-category">${book.category}</span>
                <h3 class="book-title" title="${book.title}">${book.title}</h3>
                <p class="book-author">${book.author}</p>
                <div class="book-rating">
                    ${generateStars(book.rating)}
                    <span>${book.rating.toFixed(1)} (${book.reviews})</span>
                </div>
                <div class="book-price-row">
                    <span class="current-price">${formatPrice(book.price)}</span>
                    ${book.oldPrice ? `<span class="old-price">${formatPrice(book.oldPrice)}</span>` : ""}
                </div>
                <div class="book-card-actions">
                    <button class="add-cart-btn" onclick="addToCart(${book.id})">
                        <i class="fa-solid fa-cart-plus"></i>
                        <span>Savatchaga</span>
                    </button>
                    <button class="details-btn" onclick="openBookModal(${book.id})" title="Batafsil ma'lumot">
                        Batafsil
                    </button>
                </div>
            </div>
        </article>
    `;
}

// 6. KATALOGNI FILTRLASH, SARALASH VA CHIZISH
function renderCatalog() {
    let filtered = [...booksData];

    // Kategoriya bo'yicha filter
    if (currentCategory !== "all") {
        if (currentCategory === "Bestsellerlar") {
            filtered = filtered.filter(b => b.isBestseller);
        } else {
            filtered = filtered.filter(b => b.category === currentCategory);
        }
    }

    // Qidiruv bo'yicha filter (nomi yoki muallif)
    if (currentSearch.trim() !== "") {
        const query = currentSearch.toLowerCase().trim();
        filtered = filtered.filter(b =>
            b.title.toLowerCase().includes(query) ||
            b.author.toLowerCase().includes(query)
        );
    }

    // Saralash
    switch (currentSort) {
        case "popular":
            filtered.sort((a, b) => b.reviews - a.reviews);
            break;
        case "price-asc":
            filtered.sort((a, b) => a.price - b.price);
            break;
        case "price-desc":
            filtered.sort((a, b) => b.price - a.price);
            break;
        case "title-asc":
            filtered.sort((a, b) => a.title.localeCompare(b.title, "uz"));
            break;
        default:
            break;
    }

    resultsCount.textContent = `${filtered.length} ta kitob topildi`;

    if (filtered.length === 0) {
        booksGrid.innerHTML = "";
        emptyState.classList.remove("hidden");
    } else {
        emptyState.classList.add("hidden");
        booksGrid.innerHTML = filtered.map(createBookCardHTML).join("");
    }
}

// Qo'shimcha bo'limlarni chizish
function renderHighlightSections() {
    const bestsellers = booksData.filter(b => b.isBestseller).slice(0, 4);
    bestsellersGrid.innerHTML = bestsellers.map(createBookCardHTML).join("");

    const newArrivals = booksData.filter(b => b.isNew).slice(0, 4);
    newArrivalsGrid.innerHTML = newArrivals.map(createBookCardHTML).join("");

    const discounted = booksData.filter(b => b.oldPrice !== null).slice(0, 4);
    discountsGrid.innerHTML = discounted.map(createBookCardHTML).join("");
}

// 7. SAVATCHA (CART) FUNKSIYALARI
function addToCart(bookId) {
    const book = booksData.find(b => b.id === bookId);
    if (!book) return;

    const existingItem = cart.find(item => item.id === bookId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ id: book.id, quantity: 1 });
    }

    saveToStorage();
    updateCartUI();
    showToast(`"${book.title}" savatchaga qo‘shildi!`);
}

function updateQuantity(bookId, delta) {
    const itemIndex = cart.findIndex(item => item.id === bookId);
    if (itemIndex === -1) return;

    cart[itemIndex].quantity += delta;
    if (cart[itemIndex].quantity <= 0) {
        cart.splice(itemIndex, 1);
    }

    saveToStorage();
    updateCartUI();
}

function removeFromCart(bookId) {
    cart = cart.filter(item => item.id !== bookId);
    saveToStorage();
    updateCartUI();
    showToast("Mahsulot savatchadan o‘chirildi");
}

function clearCart() {
    cart = [];
    saveToStorage();
    updateCartUI();
    showToast("Savatcha tozalandi");
}

function updateCartUI() {
    const totalQty = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalQty;
    cartTotalItems.textContent = `${totalQty} ta`;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="drawer-empty">
                <i class="fa-solid fa-bag-shopping"></i>
                <h4>Savatchangiz hozircha bo‘sh</h4>
                <p>Katalogdan o‘zingizga yoqqan kitoblarni tanlab savatchaga qo‘shing.</p>
            </div>
        `;
        cartFooter.classList.add("hidden");
        cartTotalPrice.textContent = "0 so‘m";
        return;
    }

    cartFooter.classList.remove("hidden");
    let totalSum = 0;

    cartItemsContainer.innerHTML = cart.map(item => {
        const book = booksData.find(b => b.id === item.id);
        if (!book) return "";
        const itemTotal = book.price * item.quantity;
        totalSum += itemTotal;

        return `
            <div class="cart-item">
                <img src="${book.image}" alt="${book.title}" onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';">
                <div class="cart-item-details">
                    <div class="cart-item-title">${book.title}</div>
                    <div class="cart-item-author">${book.author}</div>
                    <div class="cart-item-price">${formatPrice(itemTotal)}</div>
                    <div class="qty-controls">
                        <div class="qty-box">
                            <button class="qty-btn" onclick="updateQuantity(${book.id}, -1)" aria-label="Kamaytirish">-</button>
                            <span class="qty-value">${item.quantity}</span>
                            <button class="qty-btn" onclick="updateQuantity(${book.id}, 1)" aria-label="Oshirish">+</button>
                        </div>
                        <button class="remove-item-btn" onclick="removeFromCart(${book.id})" title="O‘chirish">
                            <i class="fa-solid fa-trash-can"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join("");

    cartTotalPrice.textContent = formatPrice(totalSum);
    checkoutFinalAmount.textContent = formatPrice(totalSum);
}

// 8. SEVIMLILAR (WISHLIST) FUNKSIYALARI
function toggleWishlist(bookId) {
    const book = booksData.find(b => b.id === bookId);
    if (!book) return;

    const index = wishlist.indexOf(bookId);
    if (index === -1) {
        wishlist.push(bookId);
        showToast(`"${book.title}" sevimlilarga qo‘shildi`);
    } else {
        wishlist.splice(index, 1);
        showToast(`"${book.title}" sevimlilardan olib tashlandi`);
    }

    saveToStorage();
    updateWishlistUI();
    renderCatalog();
    renderHighlightSections();
}

function updateWishlistUI() {
    wishlistCount.textContent = wishlist.length;

    if (wishlist.length === 0) {
        wishlistItemsContainer.innerHTML = `
            <div class="drawer-empty">
                <i class="fa-regular fa-heart"></i>
                <h4>Sevimli kitoblar ro‘yxati bo‘sh</h4>
                <p>Yoqtirgan kitoblaringizdagi yurakcha belgisini bosib saqlab qo‘ying.</p>
            </div>
        `;
        return;
    }

    wishlistItemsContainer.innerHTML = wishlist.map(id => {
        const book = booksData.find(b => b.id === id);
        if (!book) return "";
        return `
            <div class="cart-item">
                <img src="${book.image}" alt="${book.title}" onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';">
                <div class="cart-item-details">
                    <div class="cart-item-title">${book.title}</div>
                    <div class="cart-item-author">${book.author}</div>
                    <div class="cart-item-price">${formatPrice(book.price)}</div>
                    <div class="qty-controls">
                        <button class="btn btn-primary btn-sm" onclick="addToCart(${book.id})">
                            <i class="fa-solid fa-cart-plus"></i> Savatchaga
                        </button>
                        <button class="remove-item-btn" onclick="toggleWishlist(${book.id})" title="O‘chirish">
                            <i class="fa-solid fa-trash-can"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join("");
}

// 9. KITOB HAQIDA BATAFSIL MODAL OYNA
function openBookModal(bookId) {
    const book = booksData.find(b => b.id === bookId);
    if (!book) return;

    const isLiked = wishlist.includes(book.id);

    modalContent.innerHTML = `
        <div class="modal-book-grid">
            <img src="${book.image}" alt="${book.title}" class="modal-book-img" onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';">
            <div class="modal-book-info">
                <span class="book-category">${book.category}</span>
                <h2>${book.title}</h2>
                <p class="book-author" style="font-size: 1rem;">Muallif: <strong>${book.author}</strong></p>
                <div class="book-rating">
                    ${generateStars(book.rating)}
                    <span>${book.rating.toFixed(1)} (${book.reviews} ta fikr)</span>
                </div>
                <div class="modal-book-meta">
                    <span><i class="fa-solid fa-book-open"></i> ${book.pages} bet</span>
                    <span><i class="fa-regular fa-calendar"></i> ${book.year}-yil</span>
                    <span><i class="fa-solid fa-check-circle" style="color: #10B981;"></i> Sotuvda mavjud</span>
                </div>
                <p class="modal-book-desc">${book.description}</p>
                <div class="book-price-row" style="margin-bottom: 22px;">
                    <span class="current-price" style="font-size: 1.5rem;">${formatPrice(book.price)}</span>
                    ${book.oldPrice ? `<span class="old-price" style="font-size: 1.05rem;">${formatPrice(book.oldPrice)}</span>` : ""}
                </div>
                <div style="display: flex; gap: 12px; flex-wrap: wrap;">
                    <button class="btn btn-primary" onclick="addToCart(${book.id}); closeBookModal();">
                        <i class="fa-solid fa-bag-shopping"></i> Savatchaga qo‘shish
                    </button>
                    <button class="btn btn-outline" onclick="toggleWishlist(${book.id}); openBookModal(${book.id});">
                        <i class="${isLiked ? "fa-solid" : "fa-regular"} fa-heart" style="color: ${isLiked ? "#E11D48" : "inherit"};"></i>
                        ${isLiked ? "Sevimlilarda" : "Sevimlilarga"}
                    </button>
                </div>
            </div>
        </div>
    `;

    bookModalOverlay.classList.add("active");
    document.body.style.overflow = "hidden";
}

function closeBookModal() {
    bookModalOverlay.classList.remove("active");
    document.body.style.overflow = "";
}

// 10. EVENT LISTENERLAR VA INTERAKTIVLIK
document.addEventListener("DOMContentLoaded", () => {
    renderCatalog();
    renderHighlightSections();
    updateCartUI();
    updateWishlistUI();

    // Kategoriya tugmalari
    categoryPills.addEventListener("click", (e) => {
        const btn = e.target.closest(".cat-pill");
        if (!btn) return;

        document.querySelectorAll(".cat-pill").forEach(p => p.classList.remove("active"));
        btn.classList.add("active");
        currentCategory = btn.dataset.category;
        renderCatalog();
    });

    // Navbar va Footer kategoriya havolalari
    document.querySelectorAll("[data-cat], [data-filter-trigger]").forEach(link => {
        link.addEventListener("click", () => {
            const targetCat = link.dataset.cat || link.dataset.filterTrigger;
            currentCategory = targetCat;

            document.querySelectorAll(".cat-pill").forEach(p => {
                p.classList.toggle("active", p.dataset.category === targetCat);
            });
            renderCatalog();
            document.getElementById("navMenu").classList.remove("active");
        });
    });

    // Real vaqtda qidiruv (Katalog va Navbar)
    function handleSearchInput(value) {
        currentSearch = value;
        catalogSearchInput.value = value;
        navSearchInput.value = value;
        clearSearchBtn.classList.toggle("hidden", value.trim() === "");
        renderCatalog();
    }

    catalogSearchInput.addEventListener("input", (e) => {
        handleSearchInput(e.target.value);
    });

    navSearchInput.addEventListener("input", (e) => {
        handleSearchInput(e.target.value);
    });

    document.getElementById("navSearchBtn").addEventListener("click", () => {
        document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
        catalogSearchInput.focus();
    });

    clearSearchBtn.addEventListener("click", () => {
        handleSearchInput("");
    });

    // Saralash
    sortSelect.addEventListener("change", (e) => {
        currentSort = e.target.value;
        renderCatalog();
    });

    // Filtrlarni tozalash tugmasi
    resetFiltersBtn.addEventListener("click", () => {
        currentCategory = "all";
        currentSort = "default";
        sortSelect.value = "default";
        handleSearchInput("");
        document.querySelectorAll(".cat-pill").forEach(p => {
            p.classList.toggle("active", p.dataset.category === "all");
        });
    });

    // Savatcha Drawer ochish/yopish
    document.getElementById("cartToggleBtn").addEventListener("click", () => {
        cartDrawer.classList.add("active");
        cartOverlay.classList.add("active");
    });

    function closeCartDrawer() {
        cartDrawer.classList.remove("active");
        cartOverlay.classList.remove("active");
    }

    document.getElementById("closeCartBtn").addEventListener("click", closeCartDrawer);
    cartOverlay.addEventListener("click", closeCartDrawer);
    document.getElementById("clearCartBtn").addEventListener("click", clearCart);

    // Sevimlilar Drawer ochish/yopish
    document.getElementById("wishlistToggleBtn").addEventListener("click", () => {
        wishlistDrawer.classList.add("active");
        wishlistOverlay.classList.add("active");
    });

    function closeWishlistDrawer() {
        wishlistDrawer.classList.remove("active");
        wishlistOverlay.classList.remove("active");
    }

    document.getElementById("closeWishlistBtn").addEventListener("click", closeWishlistDrawer);
    wishlistOverlay.addEventListener("click", closeWishlistDrawer);

    // Modal yopish
    document.getElementById("closeModalBtn").addEventListener("click", closeBookModal);
    bookModalOverlay.addEventListener("click", (e) => {
        if (e.target === bookModalOverlay) closeBookModal();
    });

    // Checkout (Buyurtma) modali
    document.getElementById("checkoutBtn").addEventListener("click", () => {
        closeCartDrawer();
        checkoutModalOverlay.classList.add("active");
    });

    document.getElementById("closeCheckoutModalBtn").addEventListener("click", () => {
        checkoutModalOverlay.classList.remove("active");
    });

    document.getElementById("checkoutForm").addEventListener("submit", (e) => {
        e.preventDefault();
        checkoutModalOverlay.classList.remove("active");
        clearCart();
        e.target.reset();
        showToast("Buyurtmangiz qabul qilindi! Operatorimiz tez orada bog‘lanadi.");
    });

    // Mobil menyu
    const mobileMenuBtn = document.getElementById("mobileMenuBtn");
    const navMenu = document.getElementById("navMenu");
    mobileMenuBtn.addEventListener("click", () => {
        navMenu.classList.toggle("active");
        const icon = mobileMenuBtn.querySelector("i");
        icon.className = navMenu.classList.contains("active") ? "fa-solid fa-xmark" : "fa-solid fa-bars";
    });

    // Navbar scroll effekti
    window.addEventListener("scroll", () => {
        const navbar = document.getElementById("navbar");
        navbar.classList.toggle("scrolled", window.scrollY > 30);
    });

    // Newsletter validatsiyasi
    const newsletterForm = document.getElementById("newsletterForm");
    newsletterForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const emailInput = document.getElementById("newsletterEmail");
        const feedback = document.getElementById("newsletterFeedback");
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(emailInput.value.trim())) {
            feedback.style.color = "#FDA4AF";
            feedback.textContent = "Iltimos, to‘g‘ri elektron pochta manzilini kiriting.";
            return;
        }

        feedback.style.color = "#6EE7B7";
        feedback.textContent = "Rahmat! Siz muvaffaqiyatli obuna bo‘ldingiz. Promokod: KITOB15";
        emailInput.value = "";
        showToast("Yangiliklarga obuna bo‘ldingiz!");
    });

    // Aloqa formasi validatsiyasi
    const contactForm = document.getElementById("contactForm");
    contactForm.addEventListener("submit", (e) => {
        e.preventDefault();
        let isValid = true;

        const name = document.getElementById("contactName");
        const phone = document.getElementById("contactPhone");
        const email = document.getElementById("contactEmail");
        const message = document.getElementById("contactMessage");

        const nameError = document.getElementById("nameError");
        const phoneError = document.getElementById("phoneError");
        const emailError = document.getElementById("emailError");
        const messageError = document.getElementById("messageError");

        nameError.textContent = "";
        phoneError.textContent = "";
        emailError.textContent = "";
        messageError.textContent = "";

        if (name.value.trim().length < 3) {
            nameError.textContent = "Ism kamida 3 ta harfdan iborat bo‘lishi kerak.";
            isValid = false;
        }

        const phoneClean = phone.value.replace(/\D/g, "");
        if (phoneClean.length < 9) {
            phoneError.textContent = "To‘g‘ri telefon raqamini kiriting (kamida 9 ta raqam).";
            isValid = false;
        }

        if (email.value.trim() !== "") {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email.value.trim())) {
                emailError.textContent = "Email manzili noto‘g‘ri formatda.";
                isValid = false;
            }
        }

        if (message.value.trim().length < 10) {
            messageError.textContent = "Xabar matni kamida 10 ta belgidan iborat bo‘lishi kerak.";
            isValid = false;
        }

        if (isValid) {
            const successBanner = document.getElementById("contactSuccess");
            successBanner.classList.remove("hidden");
            contactForm.reset();
            showToast("Xabaringiz yuborildi!");
            setTimeout(() => successBanner.classList.add("hidden"), 5000);
        }
    });
});