import type { BlogPost } from "@/lib/content/types";

/**
 * Seasonal cluster, 4 of 8 — Deepavali.
 *
 * The angle: it is the last comfortable window before the north-east monsoon.
 * A wash done in late October means the wet season starts with a clean, dry,
 * tested machine instead of one that has been idle since the previous year.
 */
const post: BlogPost = {
  slug: "deepavali-aircond-service-before-the-rains",
  categoryKey: "maintenance",
  category: { en: "Maintenance", ms: "Penyelenggaraan", zh: "保养" },
  title: {
    en: "Deepavali is the last good week to service an air-cond before the rains",
    ms: "Deepavali ialah minggu terakhir yang baik untuk servis aircond sebelum musim hujan",
    zh: "屠妖节是雨季前最后一个适合保养冷气的星期",
  },
  excerpt: {
    en: "Lamp soot, a month of festival cooking, and then four months of rain. Why late October is the one window where a wash buys you the whole wet season — and what the soot actually does.",
    ms: "Jelaga lampu, sebulan memasak perayaan, dan kemudian empat bulan hujan. Mengapa lewat Oktober ialah satu-satunya tetingkap di mana cucian membeli seluruh musim basah — dan apa sebenarnya jelaga itu lakukan.",
    zh: "油灯的烟灰、一个月的节庆做饭，然后是四个月的雨。为什么十月下旬是唯一一个「洗一次就撑过整个雨季」的窗口，以及那些烟灰到底做了什么。",
  },
  date: "2026-12-01",
  pricesChecked: "2026-12-01",
  readingMinutes: 5,
  image: {
    src: "/blog/deepavali-aircond-service-before-the-rains.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A row of small clay oil lamps on a balcony ledge at dusk, with a wall-mounted air-cond unit above and rain clouds gathering",
      ms: "Barisan diya tanah liat kecil di birai balkoni waktu senja, dengan unit aircond dinding di atasnya dan awan hujan berhimpun",
      zh: "黄昏时阳台边缘一排小陶土油灯，上方是一台壁挂冷气，天上聚着雨云",
    },
  },
  body: {
    en: [
      {
        heading: "Why this window and not the next one",
        paragraphs: [
          "The north-east monsoon runs from about November to March. That is the season this site writes about most, because it is the season drains block, ceilings stain and outdoor units stand in water. The wash you do in late October is what decides how that season goes.",
          "A unit that goes into the rains clean and dry has a clear drain, an unrestricted coil and a condenser that can reject heat on a humid night. A unit that goes in carrying a year of dust starts the season already losing capacity, and the first heavy storm finds the drain that was only half-passing.",
          "Deepavali 2027 falls on 28 October. If you are reading this around the festival, you are inside the window. After the first week of November, the calendar fills with leaks and the wash waits until January.",
        ],
      },
      {
        heading: "What a month of lamps does to a coil",
        paragraphs: [
          "Oil lamps, candles and the incense that goes with them produce fine soot, and soot plus cooking vapour plus a humid room makes a sticky film rather than a loose dust. It goes past the filter, because the filter is a mesh for fibres, not for smoke.",
          "On the blower wheel it shows up as a black ring you can wipe with a finger. On the coil it appears as a grey haze in the fins. Both reduce airflow in the same way, and neither is removed by rinsing the filter.",
          "The practical symptom is a unit that smells of cold soot for the first few minutes after it is switched on, and then seems fine. That first few minutes is the film warming up. Left alone, the same film becomes the musty smell that starts in January and gets blamed on the rain.",
        ],
      },
      {
        heading: "The open house load",
        paragraphs: [
          "Deepavali open houses are shorter and denser than the other festivals: a lot of people, a lot of food, three or four hours at a time, often in a living room whose unit was sized for the family that lives there.",
          "That is a load problem, and it is worth saying plainly because it is the most common thing we are asked to fix in November. A 1.5 HP unit in a room with twenty-five visitors will hold perhaps 26°C. It will not reach 20°C, and adding gas to a system that is not short of gas changes nothing except the invoice.",
          "What does help on the day: filters washed that morning, the outdoor unit clear of stacked boxes and plants, and the unit left running rather than switched off between groups of guests.",
        ],
      },
      {
        heading: "The three checks worth doing yourself",
        paragraphs: [
          "None of these needs a tool beyond a torch and a jug, and together they tell you whether the next booking should be a wash or a diagnostic.",
        ],
        bullets: [
          "Look at the blower wheel through the open flap with a torch. A clean wheel is grey-white plastic. A black ring means the soot has already bound, and a wash is the only thing that reaches it.",
          "Pour a litre of water into the drain pan. It should leave in under a minute. Slow means the wet season will find it, and a cleared drain during a service costs nothing extra.",
          "Wipe the outdoor unit's front grille with a cloth. If the cloth comes away grey-black, the condenser is coated, and that is the coil that decides how hard the compressor works on a humid night.",
        ],
      },
      {
        heading: "What it costs, from the published list",
        paragraphs: [
          "The festival does not change the price. A wall-unit chemical wash is RM 160 at 1.0–1.5 HP, RM 210 at 2.0–2.5 HP and RM 250 at 3.0–3.5 HP; the basic service, which cleans the filter, blower and drain but does not dissolve the soot film, is RM 120, RM 140 and RM 170.",
          "If the soot is heavy and the unit has not been washed in two years, the wash is still the right job — a chemical overhaul is for a unit that has lost capacity badly, and on a wall unit that is a much bigger visit than a festival-season clean needs to be.",
        ],
        table: {
          head: ["Job", "1.0–1.5 HP", "2.0–2.5 HP", "3.0–3.5 HP"],
          rows: [
            ["Basic service, wall unit", "RM 120", "RM 140", "RM 170"],
            ["Chemical wash, wall unit", "RM 160", "RM 210", "RM 250"],
            ["Basic service, cassette", "RM 160", "RM 200", "RM 230"],
            ["Chemical wash, cassette", "RM 190", "RM 230", "RM 270"],
            ["Diagnostic visit, absorbed into a same-visit repair", "RM 120", "RM 120", "RM 120"],
          ],
        },
      },
      {
        heading: "What to book in which order",
        paragraphs: [
          "If one thing can be done, do the wash on the unit you sleep under. It is the unit that runs eight hours a night for the next four months, and it is the one where a dirty coil costs the most electricity.",
          "If two things can be done, add the drain check on every other unit — including the ones in rooms nobody uses, because those are the ones whose drains dry out, crack and block unnoticed until a November storm sends the water through a ceiling.",
          "If the unit is making a noise it did not make last year, or taking longer to cool than it did in June, book a diagnostic visit instead of a wash. RM 120, absorbed into the repair if it is repaired on the same visit, and it stops a cheap job from being spent on the wrong problem.",
        ],
      },
    ],
    ms: [
      {
        heading: "Mengapa tetingkap ini dan bukan yang seterusnya",
        paragraphs: [
          "Monsun timur laut berjalan kira-kira dari November hingga Mac. Itulah musim yang paling banyak ditulis di laman ini, kerana itulah musim saliran tersumbat, siling berbintik dan unit luar berdiri dalam air. Cucian yang anda buat pada akhir Oktober yang menentukan bagaimana musim itu berjalan.",
          "Unit yang masuk musim hujan dalam keadaan bersih dan kering mempunyai saliran lapang, gegelung tanpa sekatan dan kondenser yang boleh membuang haba pada malam lembap. Unit yang masuk membawa setahun habuk mula musim itu dengan kapasiti yang sudah berkurang, dan ribut pertama menemui saliran yang hanya separuh mengalir.",
          "Deepavali 2027 jatuh pada 28 Oktober. Jika anda membaca ini sekitar perayaan, anda berada dalam tetingkap itu. Selepas minggu pertama November, kalendar penuh dengan kebocoran dan cucian menunggu hingga Januari.",
        ],
      },
      {
        heading: "Apa yang sebulan lampu lakukan pada gegelung",
        paragraphs: [
          "Lampu minyak, lilin dan colok yang menyertainya menghasilkan jelaga halus, dan jelaga bersama wap memasak dan bilik lembap membentuk filem melekit dan bukan habuk longgar. Ia melepasi penapis, kerana penapis ialah jaringan untuk gentian, bukan untuk asap.",
          "Pada roda blower ia muncul sebagai cincin hitam yang boleh disapu dengan jari. Pada gegelung ia kelihatan sebagai kabus kelabu dalam sirip. Kedua-duanya mengurangkan aliran udara dengan cara yang sama, dan tiada satu pun hilang dengan membilas penapis.",
          "Gejala praktikalnya ialah unit yang berbau jelaga sejuk untuk beberapa minit pertama selepas dihidupkan, kemudian kelihatan normal. Beberapa minit itu ialah filem yang sedang panas. Jika dibiarkan, filem yang sama menjadi bau hapak yang bermula pada Januari dan disalahkan pada hujan.",
        ],
      },
      {
        heading: "Beban rumah terbuka",
        paragraphs: [
          "Rumah terbuka Deepavali lebih pendek dan lebih padat daripada perayaan lain: banyak orang, banyak makanan, tiga atau empat jam pada satu masa, selalunya di ruang tamu yang unitnya disaizkan untuk keluarga yang tinggal di situ.",
          "Itu masalah beban, dan wajar dinyatakan terus kerana ia perkara paling kerap kami diminta baiki pada November. Unit 1.5 HP dalam bilik dengan dua puluh lima tetamu akan kekal sekitar 26°C. Ia tidak akan mencapai 20°C, dan menambah gas pada sistem yang tidak kekurangan gas tidak mengubah apa-apa melainkan invois.",
          "Yang membantu pada hari itu: penapis dicuci pagi itu, unit luar lapang daripada kotak dan pokok, dan unit dibiarkan berjalan dan bukan dimatikan antara kumpulan tetamu.",
        ],
      },
      {
        heading: "Tiga pemeriksaan yang wajar anda buat sendiri",
        paragraphs: [
          "Tiada satu pun memerlukan alat melebihi lampu suluh dan jag, dan bersama-sama ia memberitahu anda sama ada tempahan seterusnya patut cucian atau diagnostik.",
        ],
        bullets: [
          "Lihat roda blower melalui flap yang terbuka dengan lampu suluh. Roda bersih ialah plastik kelabu-putih. Cincin hitam bermakna jelaga sudah terikat, dan cucian sahaja yang mencapainya.",
          "Tuang satu liter air ke dalam dulang saliran. Ia patut keluar dalam masa kurang seminit. Perlahan bermakna musim hujan akan menemukannya, dan saliran yang dibersihkan semasa servis tidak dikenakan bayaran tambahan.",
          "Sapu gril hadapan unit luar dengan kain. Jika kain menjadi kelabu-hitam, kondenser bersalut, dan itulah gegelung yang menentukan berapa keras kompressor bekerja pada malam lembap.",
        ],
      },
      {
        heading: "Berapa kosnya, daripada senarai yang diterbitkan",
        paragraphs: [
          "Perayaan tidak mengubah harga. Cucian kimia unit dinding ialah RM 160 pada 1.0–1.5 HP, RM 210 pada 2.0–2.5 HP dan RM 250 pada 3.0–3.5 HP; servis biasa, yang mencuci penapis, blower dan saliran tetapi tidak melarutkan filem jelaga, ialah RM 120, RM 140 dan RM 170.",
          "Jika jelaga tebal dan unit tidak dicuci dua tahun, cucian masih kerja yang betul — baik pulih kimia ialah untuk unit yang kapasitinya banyak berkurang, dan pada unit dinding itu lawatan yang jauh lebih besar daripada yang diperlukan pembersihan musim perayaan.",
        ],
        table: {
          head: ["Kerja", "1.0–1.5 HP", "2.0–2.5 HP", "3.0–3.5 HP"],
          rows: [
            ["Servis biasa, unit dinding", "RM 120", "RM 140", "RM 170"],
            ["Cuci kimia, unit dinding", "RM 160", "RM 210", "RM 250"],
            ["Servis biasa, cassette", "RM 160", "RM 200", "RM 230"],
            ["Cuci kimia, cassette", "RM 190", "RM 230", "RM 270"],
            ["Lawatan diagnostik, diserap ke pembaikan lawatan sama", "RM 120", "RM 120", "RM 120"],
          ],
        },
      },
      {
        heading: "Apa yang perlu ditempah mengikut urutan",
        paragraphs: [
          "Jika satu perkara sahaja boleh dibuat, buat cucian pada unit yang anda tidur di bawahnya. Itulah unit yang berjalan lapan jam setiap malam selama empat bulan akan datang, dan di situlah gegelung kotor paling banyak menelan elektrik.",
          "Jika dua perkara boleh dibuat, tambah pemeriksaan saliran pada setiap unit lain — termasuk yang di bilik yang tiada orang guna, kerana itulah yang salirannya kering, merekah dan tersumbat tanpa disedari sehingga ribut November menghantar air menembusi siling.",
          "Jika unit berbunyi yang tidak ada tahun lalu, atau mengambil masa lebih lama untuk sejuk berbanding Jun, tempah lawatan diagnostik dan bukan cucian. RM 120, diserap ke pembaikan jika dibaiki pada lawatan yang sama, dan ia menghalang kerja murah daripada dibelanjakan pada masalah yang salah.",
        ],
      },
    ],
    zh: [
      {
        heading: "为什么是现在，而不是下一个窗口",
        paragraphs: [
          "东北季风大约从十一月到三月。本站写得最多的就是那个季节 —— 排水堵、天花板留渍、室外机泡水。而决定那个季节过得怎么样的，是您十月下旬做的那次清洗。",
          "干干净净、干干爽爽进雨季的机器，排水通畅、盘管没有被堵、冷凝器在潮湿的夜里还能把热排出去。带着一年灰尘进雨季的机器，一开始就已经少了一截冷量，而第一场大雨就会找到那条本来就只通一半的排水管。",
          "2027 年屠妖节是 10 月 28 日。如果读到这段时正在节日附近，您就在窗口里。进入十一月第一周之后，档期就会被漏水占满，清洗要等到一月。",
        ],
      },
      {
        heading: "一个月的油灯，对盘管做了什么",
        paragraphs: [
          "油灯、蜡烛，以及跟着来的香，产生的都是很细的烟灰；烟灰加上油烟和潮湿的空气，形成的是黏的薄膜，不是松散的灰尘。它会穿过滤网，因为滤网挡的是纤维，不是烟。",
          "在风轮上，它表现为一道可以用手指擦掉的黑圈。在盘管上，它是翅片之间的一层灰雾。两者减少风量的方式一样，而两者都不是「冲一下滤网」能解决的。",
          "实际症状是：开机头几分钟有一股冷烟灰味，之后好像就正常了。那几分钟是薄膜被加热。放着不管，同一层膜会变成一月开始、然后被怪在雨天头上的霉味。",
        ],
      },
      {
        heading: "开放门户那天的负荷",
        paragraphs: [
          "屠妖节的开放门户比其他节日短而密：人多、食物多、一次三四个小时，而且多半是在一台按常住户数配的客厅机上。",
          "那是负荷问题，值得直说，因为这是十一月我们最常被叫去「修」的东西。一台 1.5 匹的机器，房间里有二十五位客人，大概能压在 26°C。它到不了 20°C；而在系统不缺气时加气，唯一会变的只有账单。",
          "当天真正有用的是：早上洗一遍滤网、室外机周围别堆纸箱和花盆、机器连续开着，而不是在两批客人之间关掉。",
        ],
      },
      {
        heading: "三项值得自己做的检查",
        paragraphs: [
          "这三项都不需要手电筒和水壶以外的工具，而它们合起来会告诉您：下一次该约清洗，还是该约检查。",
        ],
        bullets: [
          "打开出风口，用灯照风轮。干净的风轮是灰白色的塑料。出现黑圈，说明烟灰已经咬住了，只有清洗才够得到。",
          "往接水盘倒一升水。一分钟内应该流走。慢，就表示雨季会找到它；而保养时顺带疏通排水，是不另收费的。",
          "用布擦一下室外机正面的格栅。布变灰黑，冷凝器就有涂层，而那正是决定压缩机在潮夜里多辛苦的那片盘管。",
        ],
      },
      {
        heading: "价目表上写的价钱",
        paragraphs: [
          "节日不改变价格。壁挂机化学清洗 1.0–1.5 匹 RM 160、2.0–2.5 匹 RM 210、3.0–3.5 匹 RM 250；普通保养清滤网、风轮与排水，但不溶掉烟灰膜，价格是 RM 120、RM 140、RM 170。",
          "如果烟灰很厚、两年没洗，化学清洗仍然是正确的那项 —— 化学大修是给冷量明显掉下来的机器，对壁挂机来说，那是比节庆保洁大得多的一次上门。",
        ],
        table: {
          head: ["工程", "1.0–1.5 匹", "2.0–2.5 匹", "3.0–3.5 匹"],
          rows: [
            ["壁挂机普通保养", "RM 120", "RM 140", "RM 170"],
            ["壁挂机化学清洗", "RM 160", "RM 210", "RM 250"],
            ["天花机普通保养", "RM 160", "RM 200", "RM 230"],
            ["天花机化学清洗", "RM 190", "RM 230", "RM 270"],
            ["检查上门，当天修好即并入维修费", "RM 120", "RM 120", "RM 120"],
          ],
        },
      },
      {
        heading: "按什么顺序预约",
        paragraphs: [
          "只能做一项，就洗您睡觉那台。接下来四个月它每晚要跑八个小时，脏盘管最烧电的也是它。",
          "能做两项，就把排水检查加上去，包括没人用的房间 —— 那种房间的排水最会干、裂、悄悄堵住，直到十一月的一场雨把水送进天花板。",
          "如果机器出现去年没有的声音，或者比六月更难冷下来，请约检查上门，而不是清洗。RM 120，当天修好就并入维修费 —— 这一次的作用，是避免把一次便宜的服务花在错的问题上。",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "When exactly should I book before the monsoon?",
        answer:
          "Late October to the first week of November. Deepavali 2027 is 28 October, and the useful idea is to be washed, dry and drain-tested before the first big storm rather than to fix a leak during it.",
      },
      {
        question: "Do oil lamps really damage the unit, or is it just the filter?",
        answer:
          "The filter stops fibres, not smoke. Soot passes it and binds with cooking vapour and condensation on the blower wheel and the coil. That film cuts airflow and later smells, and a chemical wash is what removes it.",
      },
      {
        question: "My living room cannot get cold during the open house. Is the gas low?",
        answer:
          "Almost never. Twenty-five visitors plus cooking heat is a load the unit was not sized for. Check the filters, clear the outdoor unit, keep the unit running, and expect about 26°C rather than 20°C.",
      },
      {
        question: "Is a chemical overhaul worth it on a wall unit before the rains?",
        answer:
          "Only if the unit has genuinely lost capacity and a wash has already been tried. For a unit that is dirty rather than degraded, the wash at RM 160–250 is the right job and the overhaul is a much larger visit than the problem requires.",
      },
      {
        question: "How do I know if the drain will survive the wet season?",
        answer:
          "Pour a litre of water into the pan and time it. Under a minute is fine; slower than that means the pipe is narrowing, and the time to deal with it is during a service, not after a ceiling stain appears.",
      },
    ],
    ms: [
      {
        question: "Bilakah sebenarnya saya patut tempah sebelum monsun?",
        answer:
          "Akhir Oktober hingga minggu pertama November. Deepavali 2027 ialah 28 Oktober, dan idea yang berguna ialah menjadi bersih, kering dan saliran diuji sebelum ribut besar pertama, bukan membaiki kebocoran semasa ia berlaku.",
      },
      {
        question: "Adakah lampu minyak benar-benar merosakkan unit, atau hanya penapis?",
        answer:
          "Penapis menahan gentian, bukan asap. Jelaga melepasinya dan terikat dengan wap memasak serta kondensasi pada roda blower dan gegelung. Filem itu mengurangkan aliran udara dan kemudian berbau, dan cucian kimia yang menghilangkannya.",
      },
      {
        question: "Ruang tamu saya tidak sejuk semasa rumah terbuka. Gas kurang?",
        answer:
          "Hampir tidak pernah. Dua puluh lima tetamu ditambah haba memasak ialah beban yang unit itu tidak direka untuknya. Periksa penapis, bersihkan unit luar, biarkan unit berjalan, dan jangkakan sekitar 26°C dan bukan 20°C.",
      },
      {
        question: "Adakah baik pulih kimia berbaloi untuk unit dinding sebelum musim hujan?",
        answer:
          "Hanya jika unit benar-benar kehilangan kapasiti dan cucian sudah dicuba. Untuk unit yang kotor dan bukan merosot, cucian pada RM 160–250 ialah kerja yang betul dan baik pulih ialah lawatan yang jauh lebih besar daripada masalahnya.",
      },
      {
        question: "Bagaimana saya tahu saliran akan bertahan musim basah?",
        answer:
          "Tuang satu liter air ke dalam dulang dan catat masanya. Bawah seminit tidak mengapa; lebih perlahan bermakna paip mengecil, dan masa untuk mengatasinya ialah semasa servis, bukan selepas kesan siling muncul.",
      },
    ],
    zh: [
      {
        question: "雨季前到底该什么时候预约？",
        answer:
          "十月下旬到十一月第一周。2027 年屠妖节是 10 月 28 日，有用的做法是在第一场大雷雨之前就洗好、吹干、试过排水，而不是在雨里修漏水。",
      },
      {
        question: "油灯真的会弄坏机器吗，还是只是滤网的问题？",
        answer:
          "滤网挡的是纤维，不是烟。烟灰穿过它，和油烟、冷凝水一起咬在风轮与盘管上。那层膜会减少风量、之后发臭，能去掉它的是化学清洗。",
      },
      {
        question: "开放门户时客厅冷不下来，是缺气吗？",
        answer:
          "几乎从来不是。二十五位客人加上做饭的热，是这台机器匹数没有覆盖的负荷。洗滤网、清室外机、让机器连续开，然后接受 26°C 左右，而不是 20°C。",
      },
      {
        question: "雨季前，壁挂机值得做化学大修吗？",
        answer:
          "只有在机器确实掉了冷量、而且已经洗过的情况下才值得。只是脏、不是老化的机器，RM 160–250 的清洗就是正确做法，大修是远比问题本身大的一次上门。",
      },
      {
        question: "怎么知道排水撑不撑得过雨季？",
        answer:
          "往接水盘倒一升水并计时。一分钟以内没问题；更慢就说明管子在变窄，处理它的时机是保养时，不是天花板出现水渍之后。",
      },
    ],
  },
  related: {
    services: ["chemicalWash", "servicing", "repair"],
    problems: ["badSmell", "waterLeaking", "weakAirflow"],
    posts: ["monsoon-aircond-preparation-malaysia", "chemical-wash-vs-basic-service", "wall-mounted-aircond-water-dripping"],
  },
};

export default post;
