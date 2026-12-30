import type { BlogPost } from "@/lib/content/types";

/**
 * Seasonal cluster, 7 of 8 — back to school.
 *
 * The angle: January changes the schedule, not the machine. Two hard runs a
 * day in a small room, a door that stays shut, and a unit that was switched off
 * for two weeks. That combination produces three specific complaints.
 */
const post: BlogPost = {
  slug: "school-reopens-aircond-in-the-study-room",
  categoryKey: "maintenance",
  category: { en: "Maintenance", ms: "Penyelenggaraan", zh: "保养" },
  title: {
    en: "School reopens: the study room's air-cond has three complaints, and one cause",
    ms: "Sekolah dibuka: aircond bilik belajar ada tiga aduan, dan satu punca",
    zh: "开学了：书房那台冷气有三个抱怨，只有一个成因",
  },
  excerpt: {
    en: "A room that ran all December and then sat switched off for two weeks, now asked to cool a 31°C room by 6:15am. The 6am problem, the 9pm rattle, and the smell that appears in the first week.",
    ms: "Bilik yang berjalan sepanjang Disember kemudian dimatikan dua minggu, kini diminta menyejukkan bilik 31°C menjelang 6:15 pagi. Masalah 6 pagi, bunyi 9 malam, dan bau yang muncul pada minggu pertama.",
    zh: "一间十二月天天开着、然后关了两周的房，现在被要求在早上 6:15 前把 31°C 的房间压下来。六点的难题、九点的响声，还有第一周出现的味道。",
  },
  date: "2026-12-01",
  pricesChecked: "2026-12-01",
  readingMinutes: 5,
  image: {
    src: "/blog/school-reopens-aircond-in-the-study-room.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A child's study desk with school books and a lamp under a wall-mounted air-cond, early morning light through the window",
      ms: "Meja belajar kanak-kanak dengan buku sekolah dan lampu di bawah unit aircond dinding, cahaya pagi melalui tingkap",
      zh: "一张儿童书桌，上面有课本和台灯，上方是壁挂冷气，窗外是清晨的光",
    },
  },
  body: {
    en: [
      {
        heading: "What changes in January is the schedule",
        paragraphs: [
          "Through December the rooms ran long and low. From the first week of school they run short and hard: twenty minutes at 6am, an hour at 5pm, and then eight hours overnight in a bedroom whose door is shut.",
          "That pattern is worse for the unit in one specific way: a machine that cools a hot room down from 31°C every morning spends its whole run at full load, and never gets the long idle it had in December. A dirty coil that was invisible at part load becomes obvious at full load.",
        ],
      },
      {
        heading: "The 6am problem",
        paragraphs: [
          "The complaint is always the same: \"I put it on at 6 and by 6:20 it is still not cold.\" The room has been closed all night, the walls are warm, and the unit is being asked to pull 4–5°C out of it in twenty minutes.",
          "Setting 16°C does not make it faster. The unit cools at its capacity, and 16°C just guarantees it never reaches setpoint and never idles. The practical answer is to start it at 5:45 at 24°C with the fan on high, and accept that a room is cooled in half an hour, not in five minutes.",
          "The second half of the answer is airflow: a filter that has not been washed since November halves the volume of cold air moving into the room, and at 6am that is the difference between 26°C and 28°C by the time the school shoes go on.",
        ],
      },
      {
        heading: "The 9pm rattle",
        paragraphs: [
          "A blower wheel collects dust unevenly — more on one side than the other — and an unbalanced wheel at high speed rattles. It is the most misdiagnosed noise in a home: people hear a rattle, assume the motor is going, and are relieved to be told it is a wash.",
          "If the rattle started this month rather than gradually, check the filter first. A collapsing or wrongly refitted filter can be drawn into the intake and flutter against the grille, and that sounds mechanical when it is not.",
          "If the noise is a steady hum or a tick that repeats, that is different — a tick is often the fan blade touching a distorted housing, and a hum with no airflow is a capacitor. Those are diagnostic visits at RM 120, absorbed into a same-visit repair, not washes.",
        ],
      },
      {
        heading: "The smell in the first week",
        paragraphs: [
          "Two weeks switched off in a closed house is enough for a damp drain pan and a filter to start smelling, particularly if the room had towels or a bathroom next to it. The first time the unit runs in January, that smell arrives with it.",
          "If it clears in ten minutes, air the room and leave it. If it stays for the whole study session, the film is on the coil and in the blower, and a chemical wash at RM 160 for a 1.0–1.5 HP wall unit is what removes it. An aerosol spray covers it for about a week, which is exactly long enough for you to stop noticing before it comes back.",
          "The mould question is worth taking seriously in a child's room: a unit that smells of damp is moving air across a surface that is growing something, and the fix is cleaning rather than fragrance.",
        ],
      },
      {
        heading: "The room that never got cold last year either",
        paragraphs: [
          "If this is the second January with the same complaint, the problem is probably size or siting, not dirt. A 1.0 HP unit in a 130 sq ft room with a west-facing window and a closed door is at the edge of what it can do at 5pm in March.",
          "Two cheap things help: close the curtain on the west window from 2pm, and leave the door open for the first ten minutes of the evening run so the hot air that has built up in the room has somewhere to go. If it is still short after that, the honest options are a bigger unit or a second one — and that is an installation conversation, at RM 360 for a 1.0–1.5 HP wall unit, not a repair.",
        ],
      },
      {
        heading: "The fifteen-minute version, for the first weekend of term",
        paragraphs: [
          "Four checks and one booking — which is what the first weekend of term is actually worth spending on the unit.",
        ],
        bullets: [
          "Wash every bedroom and study filter, dry them fully, refit them the right way round.",
          "Run each unit for twenty minutes and listen. A new rattle or tick is worth a phone call before it becomes a February emergency.",
          "Smell the air in the first two minutes. Musty-then-clear is the room; musty-and-staying is the coil.",
          "Look at the outdoor unit once. Term-time is when it runs the most, and it is the part nobody has looked at since the unit was installed.",
          "If you are booking anything, do it in the first week of January. From mid-January the calendar belongs to Chinese New Year.",
        ],
        table: {
          head: ["Job", "1.0–1.5 HP", "2.0–2.5 HP", "3.0–3.5 HP"],
          rows: [
            ["Basic service, wall unit", "RM 120", "RM 140", "RM 170"],
            ["Chemical wash, wall unit", "RM 160", "RM 210", "RM 250"],
            ["Diagnostic visit, absorbed into a same-visit repair", "RM 120", "RM 120", "RM 120"],
            ["Installation, wall unit", "RM 360", "RM 420", "RM 460"],
          ],
        },
      },
    ],
    ms: [
      {
        heading: "Yang berubah pada Januari ialah jadual",
        paragraphs: [
          "Sepanjang Disember bilik-bilik berjalan lama dan perlahan. Dari minggu pertama persekolahan ia berjalan singkat dan kuat: dua puluh minit pada 6 pagi, sejam pada 5 petang, dan kemudian lapan jam sepanjang malam di bilik tidur yang pintunya tertutup.",
          "Corak itu lebih teruk untuk unit dalam satu cara khusus: mesin yang menyejukkan bilik panas daripada 31°C setiap pagi menghabiskan seluruh operasinya pada beban penuh, dan tidak pernah mendapat masa melahu panjang seperti pada Disember. Gegelung kotor yang tidak kelihatan pada beban separa menjadi jelas pada beban penuh.",
        ],
      },
      {
        heading: "Masalah 6 pagi",
        paragraphs: [
          "Aduannya selalu sama: \"Saya pasang pada 6 dan pada 6:20 masih tidak sejuk.\" Bilik tertutup sepanjang malam, dinding sudah panas, dan unit diminta mengeluarkan 4–5°C daripadanya dalam dua puluh minit.",
          "Menetapkan 16°C tidak menjadikannya lebih cepat. Unit menyejukkan pada kapasitinya, dan 16°C hanya menjamin ia tidak pernah mencapai suhu tetapan dan tidak pernah berehat. Jawapan praktikalnya ialah mulakan pada 5:45 dengan 24°C dan kipas laju, dan terima bahawa bilik disejukkan dalam setengah jam, bukan lima minit.",
          "Separuh lagi jawapannya ialah aliran udara: penapis yang tidak dicuci sejak November memotong separuh isipadu udara sejuk yang masuk ke bilik, dan pada 6 pagi itulah perbezaan antara 26°C dan 28°C sebelum kasut sekolah dipakai.",
        ],
      },
      {
        heading: "Bunyi pada 9 malam",
        paragraphs: [
          "Roda blower mengumpul habuk secara tidak sekata — lebih pada satu sisi — dan roda yang tidak seimbang pada kelajuan tinggi berbunyi. Ia bunyi yang paling kerap salah didiagnosis di rumah: orang dengar gemeretak, sangka motor akan rosak, dan lega apabila diberitahu ia hanya perlu dicuci.",
          "Jika bunyi itu bermula bulan ini dan bukan beransur, periksa penapis dahulu. Penapis yang terlipat atau dipasang salah boleh tersedut ke bahagian masuk dan bergegar pada gril, dan bunyinya kedengaran mekanikal sedangkan ia bukan.",
          "Jika bunyinya dengung tetap atau tik yang berulang, itu lain — tik selalunya bilah kipas menyentuh selongsong yang herot, dan dengung tanpa aliran udara ialah kapasitor. Itu lawatan diagnostik RM 120, diserap ke pembaikan lawatan sama, bukan cucian.",
        ],
      },
      {
        heading: "Bau pada minggu pertama",
        paragraphs: [
          "Dua minggu dimatikan dalam rumah tertutup cukup untuk dulang saliran lembap dan penapis mula berbau, terutama jika bilik itu ada tuala atau bilik mandi di sebelahnya. Kali pertama unit berjalan pada Januari, bau itu datang bersamanya.",
          "Jika ia hilang dalam sepuluh minit, buka tingkap dan biarkan. Jika ia kekal sepanjang sesi belajar, filemnya ada pada gegelung dan dalam blower, dan cucian kimia RM 160 untuk unit dinding 1.0–1.5 HP yang menghilangkannya. Semburan aerosol menutupnya selama kira-kira seminggu, cukup lama untuk anda berhenti perasan sebelum ia kembali.",
          "Persoalan kulat wajar diambil serius di bilik kanak-kanak: unit yang berbau lembap sedang mengalirkan udara melintasi permukaan yang ditumbuhi sesuatu, dan penyelesaiannya ialah pembersihan dan bukan pewangi.",
        ],
      },
      {
        heading: "Bilik yang tahun lalu pun tidak sejuk",
        paragraphs: [
          "Jika ini Januari kedua dengan aduan yang sama, masalahnya mungkin saiz atau kedudukan, bukan kotoran. Unit 1.0 HP dalam bilik 130 kaki persegi dengan tingkap menghala barat dan pintu tertutup berada di pinggir kemampuannya pada 5 petang bulan Mac.",
          "Dua perkara murah membantu: tutup langsir tingkap barat dari 2 petang, dan biarkan pintu terbuka sepuluh minit pertama operasi petang supaya udara panas yang terkumpul dalam bilik ada tempat pergi. Jika masih kurang selepas itu, pilihan jujurnya ialah unit lebih besar atau unit kedua — dan itu perbualan pemasangan, pada RM 360 untuk unit dinding 1.0–1.5 HP, bukan pembaikan.",
        ],
      },
      {
        heading: "Versi lima belas minit, untuk hujung minggu pertama penggal",
        paragraphs: [
          "Empat pemeriksaan dan satu tempahan — itulah yang sebenarnya berbaloi dibelanjakan pada unit pada hujung minggu pertama penggal.",
        ],
        bullets: [
          "Cuci setiap penapis bilik tidur dan bilik belajar, keringkan sepenuhnya, pasang semula pada arah yang betul.",
          "Jalankan setiap unit dua puluh minit dan dengar. Bunyi atau tik baharu wajar dipanggil sebelum ia menjadi kecemasan Februari.",
          "Hidu udara pada dua minit pertama. Hapak-kemudian-segar ialah biliknya; hapak-dan-kekal ialah gegelungnya.",
          "Lihat unit luar sekali. Musim persekolahan ialah ketika ia paling banyak berjalan, dan ia bahagian yang tiada siapa pandang sejak dipasang.",
          "Jika anda hendak menempah apa-apa, buat pada minggu pertama Januari. Dari pertengahan Januari kalendar milik Tahun Baru Cina.",
        ],
        table: {
          head: ["Kerja", "1.0–1.5 HP", "2.0–2.5 HP", "3.0–3.5 HP"],
          rows: [
            ["Servis biasa, unit dinding", "RM 120", "RM 140", "RM 170"],
            ["Cuci kimia, unit dinding", "RM 160", "RM 210", "RM 250"],
            ["Lawatan diagnostik, diserap ke pembaikan lawatan sama", "RM 120", "RM 120", "RM 120"],
            ["Pemasangan, unit dinding", "RM 360", "RM 420", "RM 460"],
          ],
        },
      },
    ],
    zh: [
      {
        heading: "一月变的是时间表",
        paragraphs: [
          "整个十二月，房间里的机器是开得久、开得轻。开学第一周起，变成开得短、开得猛：早上六点二十分钟，下午五点一小时，然后是卧室门关着、整夜八小时。",
          "这种用法对机器有一样特别的伤害：每天早上把 31°C 的房间压下来，整个运行过程都在满负荷，再没有十二月那种长时间的空转。半负荷看不出来的脏盘管，在满负荷下就很明显。",
        ],
      },
      {
        heading: "六点的难题",
        paragraphs: [
          "抱怨永远一样：「我六点开了，到 6:20 还是不冷。」房间关了一整夜、墙是热的，而机器被要求二十分钟内从里面拿走 4–5°C。",
          "设 16°C 不会让它更快。机器是按它的冷量在制冷，16°C 唯一保证的是它永远到不了设定、也永远不歇。实际做法是 5:45 开、24°C、风速最高，然后接受「房间是半小时凉下来的，不是五分钟」。",
          "另一半答案是风量：从十一月没洗过的滤网，把送进房间的冷风砍掉一半，而在早上六点，这就是穿鞋出门前 26°C 和 28°C 的差别。",
        ],
      },
      {
        heading: "晚上的响声",
        paragraphs: [
          "风轮沾灰是不均匀的 —— 一边多一边少 —— 不平衡的风轮在高速下就会响。这是家里最常被误判的声音：听到响声，以为马达要坏，听到「只是要洗」才松一口气。",
          "如果响声是这个月才开始的、而不是慢慢出现，先看滤网。折了或者装反的滤网会被吸进进风口、拍着格栅，听起来像机械声，其实不是。",
          "如果是稳定的嗡嗡声、或者规律的嗒嗒声，那就不一样 —— 嗒嗒多半是扇叶碰到了变形的壳，嗡嗡而没有风是电容。那两项是 RM 120 的检查上门、当天修好并入维修费，不是清洗。",
        ],
      },
      {
        heading: "第一周的味道",
        paragraphs: [
          "关在密闭房子里两周，接水盘和滤网就足够开始发味，尤其那间房如果有毛巾、隔壁又是浴室。一月第一次开机，味道就跟着来了。",
          "十分钟内散掉，就开窗、放着。整个学习时段都留着，膜就在盘管和风轮上，壁挂机 1.0–1.5 匹 RM 160 的化学清洗才是去掉它的做法。气雾喷剂能盖大约一个星期 —— 刚好长到您不再注意，然后它又回来。",
          "小孩的房间，霉这件事值得认真：一台有潮湿味道的机器，是把空气吹过一个正在长东西的表面；解法是洗，不是香。",
        ],
      },
      {
        heading: "去年也不冷的那间房",
        paragraphs: [
          "如果这是第二个一月、抱怨还是一样，问题大概是匹数或位置，不是脏。1.0 匹装在 130 平方尺、窗户朝西、门又关着的房间，三月的下午五点，它就在能力的边缘上。",
          "两个便宜的做法：下午两点起把西窗的窗帘拉上；傍晚开机的前十分钟把门开着，让房间里积的热有地方去。做完还是不够，诚实的选择是换大一点、或者加一台 —— 那是安装的事，壁挂机 1.0–1.5 匹 RM 360，不是维修。",
        ],
      },
      {
        heading: "十五分钟的版本，开学第一个周末做",
        paragraphs: [
          "四项检查加一个预约 —— 开学第一个周末，真正值得花在机器上的就是这些。",
        ],
        bullets: [
          "把每间卧室和书房的滤网洗一遍，完全晾干，按正确方向装回。",
          "每台机器跑二十分钟、听一下。新的响声或嗒嗒声，值得在它变成二月急事之前打个电话。",
          "头两分钟闻一下出风。霉味之后散掉是房间；霉味一直留着是盘管。",
          "看一眼室外机。开学季是它跑得最多的时候，而它是装好之后没人看过的那一部分。",
          "如果要预约什么，放在一月第一周。一月中旬开始，档期就属于农历新年了。",
        ],
        table: {
          head: ["工程", "1.0–1.5 匹", "2.0–2.5 匹", "3.0–3.5 匹"],
          rows: [
            ["壁挂机普通保养", "RM 120", "RM 140", "RM 170"],
            ["壁挂机化学清洗", "RM 160", "RM 210", "RM 250"],
            ["检查上门，当天修好即并入维修费", "RM 120", "RM 120", "RM 120"],
            ["壁挂机安装", "RM 360", "RM 420", "RM 460"],
          ],
        },
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "Why does the study room take so long to cool in the morning?",
        answer:
          "The room has been closed all night and the walls are warm. A unit cools at its rated capacity regardless of the setpoint, so the useful change is to start it fifteen minutes earlier at 24°C with the fan on high, and to make sure the filter is clean.",
      },
      {
        question: "The unit rattles at night but is quiet in the day. Is the motor failing?",
        answer:
          "Usually not. An unevenly dusted blower wheel rattles at high fan speed, and that is a wash. A repeated tick can be a blade touching a distorted housing, and a hum with no airflow is more often a capacitor — those two are diagnostics, not cleaning.",
      },
      {
        question: "It smells musty for the first few minutes after school holidays. Do I need a wash?",
        answer:
          "Only if the smell stays. A few minutes of mustiness after a closed-up fortnight is the room airing out. A smell that lasts the whole study session is on the coil and in the blower, and a chemical wash at RM 160–250 is what removes it.",
      },
      {
        question: "The room has never been cold enough. Bigger unit or a second one?",
        answer:
          "Try the free things first — shade the west window from 2pm and open the door for the first ten minutes. If it is still short at 5pm in March, a correctly sized unit is the honest answer; a second unit is for when the room is genuinely two rooms' worth of load.",
      },
      {
        question: "When should I book so it is done before term gets busy?",
        answer:
          "The first week of January. From mid-January the calendar fills with Chinese New Year work, and a unit that only needed a wash in the first week can end up waiting until March.",
      },
    ],
    ms: [
      {
        question: "Mengapa bilik belajar mengambil masa lama untuk sejuk pada pagi?",
        answer:
          "Bilik tertutup sepanjang malam dan dinding sudah panas. Unit menyejukkan pada kapasiti kadarnya tanpa mengira suhu tetapan, jadi perubahan berguna ialah memulakannya lima belas minit lebih awal pada 24°C dengan kipas laju, dan memastikan penapis bersih.",
      },
      {
        question: "Unit berbunyi pada malam tetapi senyap pada siang. Motor akan rosak?",
        answer:
          "Biasanya tidak. Roda blower yang berhabuk tidak sekata berbunyi pada kelajuan kipas tinggi, dan itu cucian. Tik berulang boleh jadi bilah menyentuh selongsong herot, dan dengung tanpa aliran udara lebih kerap kapasitor — dua itu diagnostik, bukan pembersihan.",
      },
      {
        question: "Ia berbau hapak beberapa minit pertama selepas cuti sekolah. Perlukah cucian?",
        answer:
          "Hanya jika bau kekal. Beberapa minit hapak selepas dua minggu tertutup ialah bilik sedang berudara. Bau yang kekal sepanjang sesi belajar ada pada gegelung dan dalam blower, dan cucian kimia RM 160–250 yang menghilangkannya.",
      },
      {
        question: "Bilik itu tidak pernah cukup sejuk. Unit lebih besar atau unit kedua?",
        answer:
          "Cuba yang percuma dahulu — teduhkan tingkap barat dari 2 petang dan buka pintu sepuluh minit pertama. Jika masih kurang pada 5 petang bulan Mac, unit bersaiz betul ialah jawapan jujur; unit kedua untuk apabila bilik itu benar-benar membawa beban dua bilik.",
      },
      {
        question: "Bilakah patut saya tempah supaya siap sebelum penggal sibuk?",
        answer:
          "Minggu pertama Januari. Dari pertengahan Januari kalendar penuh dengan kerja Tahun Baru Cina, dan unit yang hanya perlukan cucian pada minggu pertama boleh tertunggu hingga Mac.",
      },
    ],
    zh: [
      {
        question: "书房早上为什么那么难凉下来？",
        answer:
          "房间关了一整夜，墙是热的。机器是按额定冷量在制冷，跟设定温度无关；真正有用的是提前十五分钟、24°C、风速最高，并且确保滤网干净。",
      },
      {
        question: "晚上响、白天不响，是马达要坏吗？",
        answer:
          "多半不是。积灰不均的风轮在高风速下会响，那是清洗。规律的嗒嗒声可能是扇叶碰到变形的壳，嗡嗡响却没有风更常是电容 —— 那两项是检查，不是清洁。",
      },
      {
        question: "假期后头几分钟有霉味，要清洗吗？",
        answer:
          "味道留着才要。关了两周之后几分钟的霉味，是房间在换气。整个学习时段都有味道，说明在盘管和风轮上，RM 160–250 的化学清洗才是去掉它的做法。",
      },
      {
        question: "那间房从来没够冷过，换大台还是加一台？",
        answer:
          "先做不用钱的那两件 —— 下午两点起给西窗遮阴、开机头十分钟把门开着。如果三月下午五点还是不够，匹数配对的机器才是诚实的答案；加第二台，是那间房真的带着两个房间的负荷时才做的事。",
      },
      {
        question: "什么时候预约，才不会撞上忙季？",
        answer:
          "一月第一周。一月中旬开始档期被农历新年占满，本来只需要洗一次的那台，可能就等到三月。",
      },
    ],
  },
  related: {
    services: ["servicing", "chemicalWash", "installation"],
    problems: ["noisy", "badSmell", "oneRoomNotCooling"],
    posts: ["aircond-noise-causes", "aircond-mould-prevention", "one-big-unit-vs-two-small-units"],
  },
};

export default post;
