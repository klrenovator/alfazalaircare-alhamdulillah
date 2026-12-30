import type { BlogPost } from "@/lib/content/types";

/**
 * Guide — the room, not the person, is the thing to measure.
 *
 * Deliberately not a health page: the machine keeps a room in a range, and a
 * thermometer is the instrument. When it stops being an air-cond question is
 * stated plainly.
 */
const post: BlogPost = {
  slug: "elderly-and-heat",
  categoryKey: "guides",
  category: { en: "Guides", ms: "Panduan", zh: "指南" },
  title: {
    en: "An older parent, a hot flat, and a thermometer on the wall",
    ms: "Ibu bapa tua, flat panas, dan termometer di dinding",
    zh: "年老的父母、闷热的公寓，和墙上的那个温度计",
  },
  excerpt: {
    en: "Older bodies notice heat later than younger ones, so \"I'm fine\" is not a measurement. The useful number is the room temperature — and the useful setting is a range, not a habit.",
    ms: "Tubuh yang lebih tua menyedari haba lebih lewat daripada yang lebih muda, jadi \"saya okay\" bukan ukuran. Angka berguna ialah suhu bilik — dan tetapan berguna ialah julat, bukan kebiasaan.",
    zh: "年纪大的身体对热的察觉来得更晚，所以「我没事」不是一个测量值。有用的数字是室内温度 —— 有用的设定是一个范围，不是一个习惯。",
  },
  date: "2026-11-30",
  pricesChecked: "2026-11-30",
  readingMinutes: 5,
  image: {
    src: "/blog/elderly-and-heat.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "An older woman sitting in a chair in a Malaysian living room beside a wall-mounted air-conditioner, with a small wall thermometer visible",
      ms: "Wanita tua duduk di kerusi di ruang tamu Malaysia di sebelah penghawa dingin dinding, dengan termometer dinding kecil kelihatan",
      zh: "一位年长女性坐在马来西亚客厅的椅子上，旁边是壁挂空调，墙上有一个小温度计",
    },
  },
  body: {
    en: [
      {
        heading: "Why the person is the wrong instrument",
        paragraphs: [
          "The body cools itself by sweating, and sweating works less well with age: the sweat glands respond more slowly, the blood vessels that carry heat to the skin are less flexible, and the sensation of thirst comes later than the need for water. A person can be too warm and not feel it.",
          "That is a physiological fact and it has a practical consequence: asking an older person whether the room is too hot is asking the wrong instrument. The room temperature is the measurement, and a cheap wall thermometer tells you more than any conversation.",
          "This page is not medical advice, and heat illness is a doctor's question. What we can talk about is what a room should read, and what the machine can and cannot be relied on to do.",
        ],
      },
      {
        heading: "The number that matters is the room, at the hour it is used",
        paragraphs: [
          "Put a thermometer where the person sits, at sitting height, out of the sun and away from the air-cond's direct airflow. Read it at the hours that matter: 3pm, 8pm, and 2am.",
          "In a Malaysian flat without air-conditioning, those three readings are usually very different — a living room that is 33 °C at 3pm can be 30 °C at 8pm and 29 °C at 2am, because the walls and floor are releasing the day's heat. The overnight reading is the one that gets ignored, and it is the one that matters most for sleep.",
          "If the room is above about 30 °C at the hour it is occupied, the conversation is about cooling it — with a machine, with shade, or with both. A fan above that temperature moves hot air.",
        ],
        table: {
          head: ["Room reading at sitting height", "What the fan can do", "What the air-cond can do", "What to do"],
          rows: [
            ["Below 28 °C", "Often enough on its own", "Unnecessary unless humid", "Fan, and a window on the vent position"],
            ["28–30 °C", "Makes it bearable", "Brings it to the setpoint comfortably", "Fan first; air-cond at 26 °C if humid or if the person is unwell"],
            ["30–33 °C", "Moves hot air around", "The only thing that will bring it down", "Air-cond at 25–26 °C, and shade the afternoon sun"],
            ["Above 33 °C", "Not adequate", "Needed, and the room may need more than one unit", "Air-cond, plus a plan for a power cut"],
          ],
        },
      },
      {
        heading: "The setpoint conversation",
        paragraphs: [
          "For an older person, 25–26 °C is usually a better setting than the 22 °C that younger households use, because the point is a room that is comfortably cool rather than cold, and because a big temperature difference between the bedroom and the corridor is a shock at 3am when somebody gets up.",
          "That is also the cheaper setting, and it is the one that lets the machine cycle rather than run all night. A room at 26 °C with a fan on low is comfortable for most people; a room at 22 °C is a room somebody will turn off because it is too cold, which defeats the purpose.",
          "The other setting that matters is the timer and the remote. If the remote is a puzzle, the machine will be used as an on/off switch at 22 °C, which is the worst of both. Set it, then leave it alone — and check the remote batteries, because a remote that fails at 2am means a hot room until morning.",
        ],
      },
      {
        heading: "The hours nobody thinks about",
        paragraphs: [
          "Mid-afternoon. In a flat with no air-cond in the living room and the sun on the wall, 3pm is the peak, and it is the hour an older person is most likely to be alone and indoors.",
          "Early evening. The sun is off the wall, the air outside has cooled, and the room has not — because the structure is still releasing heat. Opening the windows and running a fan is genuinely effective at this hour, and it costs nothing.",
          "Overnight. The bedroom is where the air-cond earns its place. A room that stays at 29 °C all night is a room somebody wakes up in at 4am, and the fix is a machine on a timer or a setpoint, not a heavier blanket.",
        ],
      },
      {
        heading: "When the power goes, and when the unit breaks",
        paragraphs: [
          "Both happen at the worst time, and both are worth a plan. A flat whose only cooling is one split unit has no fallback when the unit fails in a heatwave or the supply trips; a fan that runs on a small battery station, a room on the shaded side of the building, and a ground-floor common area are all real options.",
          "If a unit stops cooling in the afternoon, the diagnosis visit is RM 120–180 depending on the band, and a repair may be a capacitor at RM 180–230 or a board at RM 350–550 upwards. In a household with an older person, that is not a job to schedule for next week.",
          "And the maintenance that prevents the failure is the same maintenance as always: a clean filter monthly, a clean coil annually, and a check that the outdoor unit is not buried in laundry or plants. A machine that is starved of airflow fails on the hottest day, because that is the day it is working hardest.",
        ],
      },
      {
        heading: "What is not our business",
        paragraphs: [
          "Whether somebody is drinking enough water, whether their medication affects how they handle heat, and whether they are unwell — those are questions for a doctor, and they matter more than any setting on a remote.",
          "What we can do is make sure the machine holds the room at a setpoint, that it does not fail in the heat, and that the household knows what the room actually reads. If a room cannot be kept below 30 °C in the afternoon with the unit running, that is a capacity or a building problem, and we will say so rather than sell a service that cannot fix it.",
          "We will not sell an \"air purifier\" or an ioniser as a health measure for an older person. There is no row for it, and it would not change the room temperature by a single degree.",
        ],
      },
    ],
    ms: [
      {
        heading: "Mengapa orangnya ialah alat yang salah",
        paragraphs: [
          "Tubuh menyejukkan dirinya dengan berpeluh, dan berpeluh kurang berkesan dengan usia: kelenjar peluh bertindak balas lebih perlahan, saluran darah yang membawa haba ke kulit kurang anjal, dan rasa dahaga datang lebih lewat daripada keperluan air. Seseorang boleh terlalu panas dan tidak merasainya.",
          "Itu fakta fisiologi dan ia ada akibat praktikal: bertanya kepada orang tua sama ada bilik terlalu panas ialah bertanya kepada alat yang salah. Suhu bilik ialah ukurannya, dan termometer dinding murah memberitahu lebih daripada mana-mana perbualan.",
          "Halaman ini bukan nasihat perubatan, dan penyakit kepanasan ialah soalan doktor. Apa yang boleh kami bincangkan ialah apa yang sepatutnya dibaca oleh bilik, dan apa yang mesin boleh dan tidak boleh diharap lakukan.",
        ],
      },
      {
        heading: "Angka yang penting ialah bilik, pada jam ia digunakan",
        paragraphs: [
          "Letakkan termometer di tempat orang itu duduk, pada ketinggian duduk, jauh dari matahari dan dari aliran udara terus aircond. Bacanya pada jam yang penting: 3 petang, 8 malam, dan 2 pagi.",
          "Dalam flat Malaysia tanpa penghawa dingin, tiga bacaan itu biasanya sangat berbeza — ruang tamu 33 °C pada 3 petang boleh 30 °C pada 8 malam dan 29 °C pada 2 pagi, kerana dinding dan lantai melepaskan haba hari itu. Bacaan semalaman yang diabaikan, dan ia yang paling penting untuk tidur.",
          "Jika bilik melebihi kira-kira 30 °C pada jam ia diduduki, perbualannya tentang menyejukkan bilik — dengan mesin, dengan lorekan, atau kedua-duanya. Kipas di atas suhu itu hanya menggerakkan udara panas.",
        ],
        table: {
          head: ["Bacaan bilik pada ketinggian duduk", "Apa kipas boleh buat", "Apa aircond boleh buat", "Apa perlu dibuat"],
          rows: [
            ["Bawah 28 °C", "Sering memadai sendiri", "Tidak perlu kecuali lembap", "Kipas, dan tingkap pada kedudukan pengalihudaraan"],
            ["28–30 °C", "Menjadikannya tertahan", "Membawanya ke titik set dengan selesa", "Kipas dahulu; aircond 26 °C jika lembap atau orang itu kurang sihat"],
            ["30–33 °C", "Menggerakkan udara panas", "Satu-satunya yang akan menurunkannya", "Aircond 25–26 °C, dan lorekkan matahari petang"],
            ["Melebihi 33 °C", "Tidak memadai", "Diperlukan, dan bilik mungkin perlukan lebih daripada satu unit", "Aircond, ditambah pelan untuk gangguan bekalan"],
          ],
        },
      },
      {
        heading: "Perbualan tentang titik set",
        paragraphs: [
          "Bagi orang tua, 25–26 °C biasanya tetapan lebih baik daripada 22 °C yang digunakan rumah lebih muda, kerana matlamatnya bilik yang selesa sejuk dan bukan sejuk, dan kerana perbezaan suhu besar antara bilik tidur dan koridor ialah kejutan pada 3 pagi apabila seseorang bangun.",
          "Itu juga tetapan lebih murah, dan ia yang membolehkan mesin berhenti dan mula dan bukan berjalan sepanjang malam. Bilik pada 26 °C dengan kipas perlahan selesa bagi kebanyakan orang; bilik pada 22 °C ialah bilik yang akan dimatikan seseorang kerana terlalu sejuk, yang mengalahkan tujuannya.",
          "Tetapan lain yang penting ialah pemasa dan alat kawalan. Jika alat kawalan itu membingungkan, mesin akan digunakan sebagai suis hidup/mati pada 22 °C, iaitu yang paling teruk daripada kedua-duanya. Tetapkan, kemudian biarkan — dan periksa bateri alat kawalan, kerana alat kawalan yang gagal pada 2 pagi bermakna bilik panas hingga pagi.",
        ],
      },
      {
        heading: "Jam yang tidak difikirkan orang",
        paragraphs: [
          "Lewat petang. Dalam flat tanpa aircond di ruang tamu dan matahari pada dinding, 3 petang ialah puncaknya, dan ia jam orang tua paling mungkin bersendirian di dalam rumah.",
          "Awal malam. Matahari sudah lari dari dinding, udara di luar sudah sejuk, dan bilik belum — kerana strukturnya masih melepaskan haba. Membuka tingkap dan menjalankan kipas benar-benar berkesan pada jam ini, dan ia tidak berbelanja apa-apa.",
          "Semalaman. Bilik tidur tempat aircond membuktikan nilainya. Bilik yang kekal 29 °C sepanjang malam ialah bilik yang seseorang bangun pada 4 pagi, dan pembaikannya mesin pada pemasa atau titik set, bukan selimut lebih tebal.",
        ],
      },
      {
        heading: "Bila bekalan putus, dan bila unit rosak",
        paragraphs: [
          "Kedua-duanya berlaku pada masa paling teruk, dan kedua-duanya wajar ada pelan. Flat yang satu-satunya penyejukan ialah satu unit split tiada sandaran apabila unit gagal dalam gelombang panas atau bekalan tersekat; kipas yang berjalan pada stesen bateri kecil, bilik di sebelah bangunan yang berlorek, dan kawasan umum tingkat bawah semuanya pilihan sebenar.",
          "Jika unit berhenti menyejukkan pada waktu petang, lawatan diagnosis ialah RM 120–180 mengikut jalur, dan pembaikan mungkin kapasitor RM 180–230 atau papan RM 350–550 ke atas. Dalam rumah dengan orang tua, itu bukan kerja untuk dijadualkan minggu depan.",
          "Dan penyelenggaraan yang mencegah kegagalan itu penyelenggaraan biasa: penapis bersih bulanan, gegelung bersih tahunan, dan pemeriksaan bahawa unit luar tidak tertimbus kain atau pokok. Mesin yang kelaparan aliran udara gagal pada hari paling panas, kerana itulah hari ia bekerja paling kuat.",
        ],
      },
      {
        heading: "Apa yang bukan urusan kami",
        paragraphs: [
          "Sama ada seseorang minum air yang cukup, sama ada ubatnya menjejaskan cara tubuhnya mengendalikan haba, dan sama ada dia kurang sihat — itu soalan doktor, dan ia lebih penting daripada mana-mana tetapan pada alat kawalan.",
          "Apa yang kami boleh lakukan ialah memastikan mesin menahan bilik pada titik set, ia tidak gagal dalam panas, dan isi rumah tahu apa yang sebenarnya dibaca bilik. Jika bilik tidak boleh dikekalkan di bawah 30 °C pada waktu petang dengan unit berjalan, itu masalah kapasiti atau bangunan, dan kami akan berkata begitu dan bukan menjual servis yang tidak boleh membaikinya.",
          "Kami tidak akan menjual \"penulen udara\" atau pengion sebagai langkah kesihatan untuk orang tua. Tiada baris untuknya, dan ia tidak akan mengubah suhu bilik satu darjah pun.",
        ],
      },
    ],
    zh: [
      {
        heading: "为什么人是最不准的那支温度计",
        paragraphs: [
          "身体靠出汗降温，而出汗的能力随年龄下降：汗腺反应更慢、把热送到皮肤的血管不再那么有弹性、口渴的感觉来得比身体缺水更晚。人可以已经太热了，却没感觉到。",
          "这是一件生理事实，它有一个很实际的后果：问老人「房间热不热」，等于问了一支错的温度计。室内温度才是测量值，一个便宜的温度计比任何对话都说得清楚。",
          "这一页不是医疗建议，中暑是医生的问题。我们能谈的是：一个房间该读到多少，以及机器能做什么、不能指望它做什么。",
        ],
      },
      {
        heading: "要紧的数字是房间，而且是要紧的那个钟点",
        paragraphs: [
          "把温度计放在老人坐的位置、坐的高度，避开太阳，也避开空调的直吹。在该读的时间读：下午三点、晚上八点、凌晨两点。",
          "没有空调的马来西亚公寓，这三个读数通常差很远 —— 下午三点 33 °C 的客厅，晚上八点可能 30 °C、凌晨两点 29 °C，因为墙和地板在放白天的热。被忽略的是半夜那个读数，而它对睡觉最要紧。",
          "如果在人待在里面的那个钟点房间高于 30 °C 左右，要谈的是怎么降温 —— 用机器、用遮挡、或者两个都用。高于这个温度，风扇挪动的是一屋子热空气。",
        ],
        table: {
          head: ["坐高处的室温读数", "风扇能做到", "空调能做到", "该怎么做"],
          rows: [
            ["28 °C 以下", "通常自己就够了", "除非潮，不然没必要", "开风扇，窗留通风位"],
            ["28–30 °C", "让它变得能待", "舒服地拉到设定温度", "先风扇；潮或者人不舒服就开 26 °C"],
            ["30–33 °C", "只是搅动热空气", "唯一能把它压下来的", "空调 25–26 °C，并且把下午的太阳遮掉"],
            ["33 °C 以上", "不够", "需要，而且可能不止一台", "开空调，另外备一个停电方案"],
          ],
        },
      },
      {
        heading: "设定温度这件事",
        paragraphs: [
          "对老人来说，25–26 °C 通常比年轻家庭习惯的 22 °C 更合适：目标是「凉快」而不是「冷」，而且卧室和走廊之间温差太大，凌晨三点起来那一下是个冲击。",
          "那也是更省的设定，而且它让机器能停能起，而不是整夜跑。26 °C 配低档风扇对多数人是舒服的；22 °C 是一个会被人因为太冷而关掉的房间，那正好把目的弄反了。",
          "另外两个要紧的设定是定时和遥控器。遥控器如果是个谜，机器就会被当成一个 22 °C 的开关用 —— 两边都最差。设好就别动它；顺便查一下遥控器的电池，凌晨两点遥控器没电，意味着热到天亮。",
        ],
      },
      {
        heading: "没人想到的那几个小时",
        paragraphs: [
          "下午三四点。客厅没有空调、太阳晒在墙上的公寓，三点是峰值，而那正是老人最可能一个人待在屋里的钟点。",
          "傍晚。太阳已经从墙上走开、外面凉了、房间还没凉 —— 因为结构还在放热。这个钟点开窗加风扇其实很有效，而且不要钱。",
          "过夜。卧室是空调值回票价的地方。一整夜停在 29 °C 的房间，就是有人凌晨四点会醒的房间；解法是定时或者设定温度，不是换一床更厚的被子。",
        ],
      },
      {
        heading: "停电的时候，和机器坏的时候",
        paragraphs: [
          "两件事都在最糟的时候发生，两件都值得有个方案。唯一降温手段是一台分体机的公寓，机器在热浪里坏了、或者总闸跳了，就没有后备；一台能接小电池站的扇子、一个朝阴面的房间、楼下的大堂，都是真实可用的选项。",
          "机器下午不制冷了，按档位一次诊断上门 RM 120–180；维修可能是一颗电容 RM 180–230，或者一块板子 RM 350–550 起。家里有老人的话，这不是排到下周的活。",
          "而防住这种故障的保养，还是那些老事情：每月洗滤网、每年洗盘管、看一眼室外机有没有被衣物或者植物埋掉。缺风的机器总是在最热那天坏，因为那天它干得最狠。",
        ],
      },
      {
        heading: "哪些不归我们管",
        paragraphs: [
          "有没有喝够水、吃的药会不会影响身体散热、人是不是不舒服 —— 那是医生的问题，而且比遥控器上任何一个设定都要紧。",
          "我们能做的，是保证机器把房间稳在设定温度、在最热的时候不掉链子，以及让这个家知道房间到底读多少。如果一个房间开着机器下午也压不到 30 °C 以下，那是匹数或者房子的问题，我们会直说，而不是卖一个治不好的保养。",
          "我们不会把「空气净化器」或者负离子当成给老人的健康措施来卖。价目上没有这一行，而且它一个摄氏度都改变不了。",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "What temperature should I set for an elderly parent?",
        answer:
          "Usually 25–26 °C rather than 22 °C. The aim is a comfortably cool room, not a cold one, and a smaller difference between the bedroom and the rest of the flat matters when somebody gets up at night.",
      },
      {
        question: "Is a fan enough in a hot flat?",
        answer:
          "Below about 30 °C at sitting height, often yes. Above that it is moving hot air around. Put a thermometer where the person sits and read it at 3pm, 8pm and 2am — those three readings tell you more than any opinion.",
      },
      {
        question: "The air-cond is on but the room is still warm. What then?",
        answer:
          "Check the filter, then the setpoint, then whether the room is losing air through gaps — and if none of that helps, the unit may be under capacity for the room. A diagnosis visit is RM 120–180 by band.",
      },
      {
        question: "What if the unit fails in a heatwave?",
        answer:
          "Have a fallback before you need it: a fan that runs on a small battery station, a room on the shaded side, or a common area downstairs. In a household with an older person, a repair is not a next-week job.",
      },
      {
        question: "Can you advise on health or medication and heat?",
        answer:
          "No — that is a doctor's question and it matters more than any setting. We keep the machine working and the room at a setting; the rest is medical.",
      },
    ],
    ms: [
      {
        question: "Apakah suhu yang patut saya tetapkan untuk ibu bapa tua?",
        answer:
          "Biasanya 25–26 °C dan bukan 22 °C. Matlamatnya bilik yang selesa sejuk, bukan sejuk, dan perbezaan lebih kecil antara bilik tidur dan seluruh flat penting apabila seseorang bangun pada waktu malam.",
      },
      {
        question: "Adakah kipas mencukupi dalam flat panas?",
        answer:
          "Bawah kira-kira 30 °C pada ketinggian duduk, sering ya. Di atas itu ia menggerakkan udara panas. Letakkan termometer di tempat orang itu duduk dan baca pada 3 petang, 8 malam dan 2 pagi — tiga bacaan itu memberitahu lebih daripada mana-mana pendapat.",
      },
      {
        question: "Aircond menyala tetapi bilik masih hangat. Apa kemudian?",
        answer:
          "Periksa penapis, kemudian titik set, kemudian sama ada bilik kehilangan udara melalui celah — dan jika tiada yang membantu, unit mungkin kurang kapasiti untuk bilik itu. Lawatan diagnosis RM 120–180 mengikut jalur.",
      },
      {
        question: "Bagaimana jika unit gagal dalam gelombang panas?",
        answer:
          "Sediakan sandaran sebelum diperlukan: kipas yang berjalan pada stesen bateri kecil, bilik di sebelah berlorek, atau kawasan umum di tingkat bawah. Dalam rumah dengan orang tua, pembaikan bukan kerja minggu depan.",
      },
      {
        question: "Bolehkah anda menasihati tentang kesihatan atau ubat dan haba?",
        answer:
          "Tidak — itu soalan doktor dan ia lebih penting daripada mana-mana tetapan. Kami memastikan mesin berfungsi dan bilik pada satu tetapan; selebihnya perubatan.",
      },
    ],
    zh: [
      {
        question: "给年老的父母该设多少度？",
        answer:
          "通常是 25–26 °C，而不是 22 °C。目标是凉快的房间，不是冷的房间；卧室和屋里其他地方温差小一点，半夜起来的时候很要紧。",
      },
      {
        question: "闷热的公寓里，风扇够吗？",
        answer:
          "坐高处低于 30 °C 左右，常常够。高于这个就是搅动热空气。把温度计放在人坐的地方，下午三点、晚上八点、凌晨两点各读一次 —— 这三个数比任何意见都有用。",
      },
      {
        question: "空调开着房间还是热，怎么办？",
        answer:
          "先看滤网，再看设定温度，再看房间是不是从缝里漏风 —— 都没用，可能是匹数不够。按档位一次诊断上门 RM 120–180。",
      },
      {
        question: "热浪里机器坏了怎么办？",
        answer:
          "在需要之前先备好退路：一台能接小电池站的扇子、一个朝阴面的房间、或者楼下大堂。家里有老人的话，维修不是下周的事。",
      },
      {
        question: "关于健康、吃药和热，你们能给建议吗？",
        answer:
          "不能 —— 那是医生的问题，而且比任何设定都要紧。我们保证机器能转、房间停在一个设定上；剩下的属于医学。",
      },
    ],
  },
  related: {
    services: ["servicing", "repair"],
    problems: ["notCooling"],
    posts: ["attic-heat-and-upstairs-rooms", "sleep-mode-and-timer", "ceiling-fan-vs-aircond-cost"],
  },
};

export default post;
