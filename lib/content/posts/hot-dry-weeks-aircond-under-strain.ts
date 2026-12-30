import type { BlogPost } from "@/lib/content/types";

/**
 * Seasonal cluster, 6 of 8 — the hot, dry weeks.
 *
 * The angle is the honest one: in a heatwave a healthy unit also cannot hold
 * 20°C at 3pm, so the question is not "is it broken" but "how do I tell the
 * difference between a unit at its limit and a unit that has a fault".
 */
const post: BlogPost = {
  slug: "hot-dry-weeks-aircond-under-strain",
  categoryKey: "troubleshooting",
  category: { en: "Troubleshooting", ms: "Mengatasi masalah", zh: "故障排查" },
  title: {
    en: "In a hot spell, a healthy air-cond also cannot hold 20°C — here is how to tell the difference",
    ms: "Dalam cuaca panas, aircond yang sihat juga tidak dapat kekal 20°C — begini cara bezakannya",
    zh: "热浪里，一台正常的冷气也压不住 20°C —— 这样分辨是到了极限还是真的坏了",
  },
  excerpt: {
    en: "One measurement with a cheap thermometer tells you whether the unit is working at its limit or has a fault. What to check before you call anyone, and what a hot spell genuinely breaks.",
    ms: "Satu ukuran dengan termometer murah memberitahu anda sama ada unit bekerja pada hadnya atau ada kerosakan. Apa perlu diperiksa sebelum menghubungi sesiapa, dan apa yang benar-benar rosak dalam cuaca panas.",
    zh: "用一个便宜的温度计做一次测量，就能知道机器是在极限上工作，还是真的故障。在联络任何人之前该查什么，以及热浪真正会弄坏什么。",
  },
  date: "2026-12-01",
  pricesChecked: "2026-12-01",
  readingMinutes: 5,
  image: {
    src: "/blog/hot-dry-weeks-aircond-under-strain.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "An outdoor air-cond condenser unit on a sunlit ledge with dry plants and heat haze, seen from a window",
      ms: "Unit kondenser aircond luar di birai yang disinar matahari dengan pokok kering dan kabus haba, dilihat dari tingkap",
      zh: "从窗内看出去，阳光直射的台上一台室外冷凝器，旁边是干枯的植物与热浪",
    },
  },
  body: {
    en: [
      {
        heading: "What a hot spell actually changes",
        paragraphs: [
          "An air-cond does not cool a room, it moves heat out of it. Every degree hotter the outdoor air gets, the harder that job is: the condenser has less of a temperature difference to work with, the head pressure rises, and the unit's effective capacity falls.",
          "That is why the same machine that held 22°C in January holds 26°C in a dry April afternoon. It is not a fault, it is physics, and no brand escapes it. What a hot spell does do is expose the units that were already marginal — a slightly dirty condenser, a filter that has not been washed since December, a unit that is undersized for the room.",
        ],
      },
      {
        heading: "The one measurement worth taking",
        paragraphs: [
          "Put a thermometer in the middle of the room, away from the window and above the floor by a metre. Run the unit on its coldest setting with the fan on high for twenty minutes. Then hold the same thermometer in the air coming out of the flap for a minute.",
          "The air leaving the unit should be roughly 8–10°C colder than the room. If the room is 28°C and the air out is 19–20°C, the unit is cooling and the problem is the heat load, the room's insulation or the size of the machine. If the air out is only 3–4°C colder, the unit has a fault — most often airflow, sometimes charge.",
          "This single number separates \"it cannot keep up\" from \"it is broken\", and it is the difference between a wash and a repair. Do it before you call anyone; it also makes the call shorter.",
        ],
      },
      {
        heading: "The four things that make it worse, in order of how much they matter",
        paragraphs: [
          "Deal with these in order. The first is the biggest factor and also the one nobody checks.",
        ],
        bullets: [
          "A dirty outdoor condenser. In a heatwave the unit is already fighting a small temperature difference; a coated coil takes away most of what is left. This is the biggest single factor and the one nobody checks.",
          "A filter that has not been washed since the last cool month. Airflow is capacity — a blocked filter is a unit running at half its rated air volume.",
          "The condenser in direct afternoon sun on a west-facing ledge, with no shade and no air gap behind it. Shade it without boxing it in; a unit in a closed box is worse than one in the sun.",
          "Setting 16°C. It does not cool faster, it just never reaches setpoint, never idles, and runs flat out for the whole afternoon.",
        ],
      },
      {
        heading: "What a hot spell genuinely breaks",
        paragraphs: [
          "Heat is hard on the parts that carry current. A compressor that has been running at high head pressure for two weeks is a compressor working near its limit, and a capacitor that was near the end of its life fails in exactly this weather — the symptom is a unit that starts, runs for a minute and stops, or hums and does not start at all.",
          "Tripping is the other one. If the breaker goes when the unit has been running for an hour on a hot afternoon, that is an overload or a failing capacitor, not a ghost. Reset once; if it happens again, stop resetting and get it looked at.",
          "Icing is the third, and it is misunderstood. A frozen coil in a hot, humid country is almost always low airflow — blocked filter, dirty blower, blocked drain — and only sometimes a charge problem. Thaw it, wash it, and see whether it comes back before anyone touches the refrigerant.",
        ],
      },
      {
        heading: "What it costs to find out",
        paragraphs: [
          "A diagnostic visit is RM 120 and is absorbed into the repair if the fault is fixed on the same visit. A no-cooling diagnosis is the same RM 120; a PCB diagnosis is RM 150, an advanced electrical diagnosis RM 150, and an inverter fault diagnosis RM 180, because those need measuring rather than looking.",
          "A wash, if the answer turns out to be airflow, is RM 160 for a 1.0–1.5 HP wall unit, RM 210 at 2.0–2.5 HP and RM 250 at 3.0–3.5 HP. Gas is RM 3 per PSI for R32 and R410A.",
          "And if the answer is a failing capacitor or board, those are quoted after the diagnosis rather than guessed at on the phone, because the same symptom can be either.",
        ],
        table: {
          head: ["What it is", "Price"],
          rows: [
            ["Diagnostic visit, absorbed into a same-visit repair", "RM 120"],
            ["No-cooling diagnosis", "RM 120"],
            ["PCB diagnosis", "RM 150"],
            ["Inverter fault diagnosis", "RM 180"],
            ["Chemical wash, wall unit 1.0–1.5 HP", "RM 160"],
            ["Gas top-up, R32 / R410A per PSI", "RM 3"],
          ],
        },
      },
      {
        heading: "What to do this week, in order",
        paragraphs: [
          "Wash every filter. Then look at the outdoor unit from a metre away: is the coil silver or furred, is there 10–15 cm of free space behind and above it, and does the fan discharge feel hot and strong? A weak, cool discharge on a hot day means the condenser is choked.",
          "Then set 24–25°C and use a fan. In a heatwave the honest target is a room 5°C below the outside air, not 18°C inside a 36°C afternoon. A unit asked to do the impossible runs continuously and costs more than one asked to do the possible.",
          "If the outdoor unit is on a west-facing ledge, give it shade — a proper sun cover with open sides, or a shade cloth above it. Not a box, and not a cabinet: a condenser needs to breathe out.",
        ],
      },
    ],
    ms: [
      {
        heading: "Apa yang cuaca panas sebenarnya ubah",
        paragraphs: [
          "Aircond tidak menyejukkan bilik, ia memindahkan haba keluar daripadanya. Setiap darjah udara luar lebih panas, kerja itu lebih sukar: kondenser mempunyai perbezaan suhu yang lebih kecil untuk bekerja, tekanan kepala naik, dan kapasiti berkesan unit menurun.",
          "Sebab itulah mesin yang sama yang kekal 22°C pada Januari kekal 26°C pada petang April yang kering. Ia bukan kerosakan, ia fizik, dan tiada jenama terlepas daripadanya. Apa yang cuaca panas lakukan ialah mendedahkan unit yang memang sudah marginal — kondenser sedikit kotor, penapis yang tidak dicuci sejak Disember, unit yang kurang saiz untuk biliknya.",
        ],
      },
      {
        heading: "Satu ukuran yang berbaloi diambil",
        paragraphs: [
          "Letakkan termometer di tengah bilik, jauh dari tingkap dan satu meter dari lantai. Jalankan unit pada tetapan paling sejuk dengan kipas laju selama dua puluh minit. Kemudian pegang termometer yang sama di udara yang keluar dari flap selama seminit.",
          "Udara yang keluar sepatutnya kira-kira 8–10°C lebih sejuk daripada bilik. Jika bilik 28°C dan udara keluar 19–20°C, unit sedang menyejukkan dan masalahnya ialah beban haba, penebat bilik atau saiz mesin. Jika udara keluar hanya 3–4°C lebih sejuk, unit ada kerosakan — selalunya aliran udara, kadangkala cas.",
          "Nombor tunggal ini memisahkan \"ia tidak mampu mengejar\" daripada \"ia rosak\", dan itulah perbezaan antara cucian dan pembaikan. Buat sebelum menghubungi sesiapa; ia juga memendekkan panggilan.",
        ],
      },
      {
        heading: "Empat perkara yang memburukkannya, mengikut kepentingan",
        paragraphs: [
          "Tangani mengikut urutan ini. Yang pertama ialah faktor terbesar dan juga yang tiada siapa periksa.",
        ],
        bullets: [
          "Kondenser luar yang kotor. Dalam cuaca panas unit sudah bertarung dengan perbezaan suhu kecil; gegelung bersalut mengambil sebahagian besar yang tinggal. Ini faktor terbesar dan yang tiada siapa periksa.",
          "Penapis yang tidak dicuci sejak bulan sejuk terakhir. Aliran udara ialah kapasiti — penapis tersumbat ialah unit yang berjalan pada separuh isipadu udara kadarnya.",
          "Kondenser di bawah matahari petang langsung di birai menghala barat, tanpa teduhan dan tanpa ruang udara di belakangnya. Teduhkan tanpa mengurungnya; unit dalam kotak tertutup lebih buruk daripada unit di bawah matahari.",
          "Menetapkan 16°C. Ia tidak menyejuk lebih cepat, ia hanya tidak pernah mencapai suhu tetapan, tidak pernah berehat, dan berjalan habis tenaga sepanjang petang.",
        ],
      },
      {
        heading: "Apa yang cuaca panas benar-benar rosakkan",
        paragraphs: [
          "Haba keras pada bahagian yang membawa arus. Kompressor yang berjalan pada tekanan kepala tinggi selama dua minggu ialah kompressor yang bekerja hampir pada hadnya, dan kapasitor yang sudah hampir tamat hayatnya gagal tepat dalam cuaca ini — gejalanya unit yang hidup, berjalan seminit dan berhenti, atau berdengung dan tidak mula.",
          "Terpelantik ialah yang kedua. Jika pemutus terpelantik selepas unit berjalan sejam pada petang panas, itu beban lampau atau kapasitor yang hampir rosak, bukan hantu. Set semula sekali; jika berlaku lagi, berhenti dan dapatkan pemeriksaan.",
          "Ais ialah yang ketiga, dan ia sering disalah faham. Gegelung beku di negara panas dan lembap hampir selalu aliran udara rendah — penapis tersumbat, blower kotor, saliran tersumbat — dan hanya kadangkala masalah cas. Cairkannya, cucinya, dan lihat sama ada ia kembali sebelum sesiapa menyentuh refrigeran.",
        ],
      },
      {
        heading: "Berapa kos untuk mengetahui",
        paragraphs: [
          "Lawatan diagnostik ialah RM 120 dan diserap ke pembaikan jika kerosakan dibaiki pada lawatan yang sama. Diagnostik tidak sejuk juga RM 120; diagnostik PCB RM 150, diagnostik elektrik lanjutan RM 150, dan diagnostik kerosakan inverter RM 180, kerana yang itu perlu diukur dan bukan dilihat.",
          "Cucian, jika jawapannya aliran udara, ialah RM 160 untuk unit dinding 1.0–1.5 HP, RM 210 pada 2.0–2.5 HP dan RM 250 pada 3.0–3.5 HP. Gas ialah RM 3 per PSI untuk R32 dan R410A.",
          "Dan jika jawapannya kapasitor atau papan yang hampir rosak, ia disebut selepas diagnostik dan bukan diteka di telefon, kerana gejala yang sama boleh jadi kedua-duanya.",
        ],
        table: {
          head: ["Apa", "Harga"],
          rows: [
            ["Lawatan diagnostik, diserap ke pembaikan lawatan sama", "RM 120"],
            ["Diagnostik tidak sejuk", "RM 120"],
            ["Diagnostik PCB", "RM 150"],
            ["Diagnostik kerosakan inverter", "RM 180"],
            ["Cuci kimia, unit dinding 1.0–1.5 HP", "RM 160"],
            ["Tambahan gas, R32 / R410A per PSI", "RM 3"],
          ],
        },
      },
      {
        heading: "Apa yang perlu dibuat minggu ini, mengikut urutan",
        paragraphs: [
          "Cuci setiap penapis. Kemudian lihat unit luar dari jarak satu meter: adakah gegelung perak atau berbulu, adakah ada ruang lapang 10–15 cm di belakang dan atasnya, dan adakah hembusan kipas terasa panas dan kuat? Hembusan lemah dan sejuk pada hari panas bermakna kondenser tersekat.",
          "Kemudian set 24–25°C dan guna kipas. Dalam cuaca panas sasaran jujurnya ialah bilik 5°C di bawah udara luar, bukan 18°C di dalam petang 36°C. Unit yang diminta melakukan yang mustahil berjalan berterusan dan menelan lebih banyak daripada unit yang diminta melakukan yang mungkin.",
          "Jika unit luar berada di birai menghala barat, beri teduhan — penutup matahari yang sisinya terbuka, atau kain teduh di atasnya. Bukan kotak, dan bukan almari: kondenser perlu bernafas keluar.",
        ],
      },
    ],
    zh: [
      {
        heading: "热浪到底改变了什么",
        paragraphs: [
          "空调不是把房间变冷，它把热搬出去。室外空气每热一度，这件事就更难一点：冷凝器可用的温差变小、排气压力升高、机器的有效冷量下降。",
          "这就是为什么一月能压在 22°C 的那台机器，四月干燥的下午只能压到 26°C。那不是故障，是物理，没有哪个品牌躲得过。热浪真正的做用，是把本来就在边线上的机器照出来 —— 冷凝器有点脏、滤网从十二月没洗、匹数本来就不够。",
        ],
      },
      {
        heading: "唯一值得做的测量",
        paragraphs: [
          "把温度计放在房间中间、离窗远一点、离地一米。机器调到最冷、风速最高，跑二十分钟。然后把同一支温度计举在出风口的气流里一分钟。",
          "出风应该比室温低大约 8–10°C。房间 28°C、出风 19–20°C，说明机器在制冷，问题在热负荷、房间隔热或匹数。出风只比室温低 3–4°C，说明机器有故障 —— 多半是风量，有时是冷媒量。",
          "这一个数字，分开了「它追不上」和「它坏了」，也分开了「一次清洗」和「一次维修」。在联络任何人之前先做，电话也会短很多。",
        ],
      },
      {
        heading: "会加重它的四件事，按影响排序",
        paragraphs: [
          "按这个顺序处理。第一项影响最大，也正好是没人会去查的那一项。",
        ],
        bullets: [
          "室外冷凝器脏。热浪里机器本来就在跟很小的温差较劲，一片有涂层的盘管会把剩下的余量也拿走。这是最大的因素，也是没人会去看的。",
          "从上一个凉月之后就没洗过的滤网。风量就是冷量 —— 堵了的滤网，就是一台只跑一半额定风量的机器。",
          "冷凝器在朝西的台子上被午后太阳直晒，背后没有空隙也没有遮阴。遮阴就好，不要罩起来；装在封闭箱子里的机器，比晒着的还惨。",
          "把温度设到 16°C。它不会冷得更快，只会永远到不了设定、永远不歇、整个下午满负荷跑。",
        ],
      },
      {
        heading: "热浪真正会弄坏的东西",
        paragraphs: [
          "热对带电的零件最狠。连续两周在高排气压力下运行的压缩机，是在极限附近工作的压缩机；而一个本来快到寿命的电容，就是在这种天气里失效的 —— 症状是机器启动、跑一分钟就停，或者嗡嗡响却起不来。",
          "第二个是跳闸。如果机器在炎热下午跑了一个小时才跳，那是过载或电容衰退，不是灵异事件。复位一次；再发生就别再按，安排检查。",
          "第三个是结冰，而它最常被误解。在又热又湿的国家，盘管结冰几乎都是风量不足 —— 滤网堵、风轮脏、排水堵 —— 只有时候才是冷媒量的问题。化冰、清洗，然后看它会不会回来，再让人碰冷媒。",
        ],
      },
      {
        heading: "查清楚要多少钱",
        paragraphs: [
          "检查上门 RM 120，当天修好就并入维修费。不冷的检查同样是 RM 120；电路板检查 RM 150、进阶电路检查 RM 150、变频故障检查 RM 180 —— 那几项要量，不是看的。",
          "如果答案落在风量上，清洗是壁挂机 1.0–1.5 匹 RM 160、2.0–2.5 匹 RM 210、3.0–3.5 匹 RM 250。加气 R32 与 R410A 每 PSI RM 3。",
          "如果答案是电容或电路板衰退，那是在检查之后才报的，不在电话里猜 —— 因为同一个症状，可能是其中任何一个。",
        ],
        table: {
          head: ["项目", "价格"],
          rows: [
            ["检查上门，当天修好即并入维修费", "RM 120"],
            ["不冷检查", "RM 120"],
            ["电路板检查", "RM 150"],
            ["变频故障检查", "RM 180"],
            ["壁挂机化学清洗 1.0–1.5 匹", "RM 160"],
            ["加气，R32 / R410A 每 PSI", "RM 3"],
          ],
        },
      },
      {
        heading: "这一周该做的，按顺序",
        paragraphs: [
          "把所有滤网洗一遍。然后站到一米外看室外机：翅片是银的还是长毛的、背后和上方有没有 10–15 厘米空隙、风扇吹出来的风热不热、强不强？大热天里吹出来又弱又凉，说明冷凝器被堵住了。",
          "然后把温度设到 24–25°C，开风扇。热浪里诚实的标准是「比室外低 5°C」，不是在 36°C 的午后把屋里压到 18°C。被要求做不可能的事的机器会一直跑，花掉的钱比被要求做可能的事的机器多。",
          "室外机在朝西的台子上，就给它遮阴 —— 侧面敞开的遮阳罩，或者上方拉一块遮阳布。不要箱子、不要柜子：冷凝器是需要往外呼吸的。",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "My air-cond was fine in January and now it cannot get cold. Has it broken?",
        answer:
          "Not necessarily. Higher outdoor temperature lowers the capacity of every unit. Measure the air coming out of the flap: 8–10°C below room temperature means it is working and the heat load is the problem; 3–4°C below means there is a fault.",
      },
      {
        question: "Will gas top-up help in hot weather?",
        answer:
          "Only if the system is genuinely short of gas, which is a leak. Adding refrigerant to a correctly charged system in a heatwave raises pressure without adding cooling, and the condenser is already struggling with pressure.",
      },
      {
        question: "The outdoor unit is in full afternoon sun. Can I build a cover over it?",
        answer:
          "Shade it, do not enclose it. A cover with open sides, or a shade cloth above, helps. A box or a cabinet traps the hot air it is trying to get rid of and makes the problem worse.",
      },
      {
        question: "The breaker trips on very hot afternoons. Should I keep resetting it?",
        answer:
          "No. One reset is reasonable. A repeat during a heatwave points to an overload, a failing capacitor or a compressor working beyond its limit, and repeated resets are how a cheap part becomes an expensive one.",
      },
      {
        question: "The indoor coil froze in hot weather. Is that low gas?",
        answer:
          "Usually it is low airflow — a blocked filter, a dirty blower wheel or a restricted drain. Thaw it, clean it, and watch. Only if it refreezes with clean airflow is charge the likely cause.",
      },
    ],
    ms: [
      {
        question: "Aircond saya elok pada Januari dan sekarang tidak sejuk. Rosak?",
        answer:
          "Belum tentu. Suhu luar yang lebih tinggi menurunkan kapasiti setiap unit. Ukur udara yang keluar dari flap: 8–10°C di bawah suhu bilik bermakna ia bekerja dan beban haba masalahnya; 3–4°C di bawah bermakna ada kerosakan.",
      },
      {
        question: "Adakah tambahan gas membantu dalam cuaca panas?",
        answer:
          "Hanya jika sistem benar-benar kekurangan gas, yang bermakna kebocoran. Menambah refrigeran pada sistem yang casnya betul dalam cuaca panas menaikkan tekanan tanpa menambah penyejukan, dan kondenser sudah bergelut dengan tekanan.",
      },
      {
        question: "Unit luar di bawah matahari petang penuh. Boleh saya bina penutup di atasnya?",
        answer:
          "Teduhkan, jangan kurung. Penutup dengan sisi terbuka, atau kain teduh di atas, membantu. Kotak atau almari memerangkap udara panas yang cuba dibuangnya dan menjadikan masalah lebih teruk.",
      },
      {
        question: "Pemutus terpelantik pada petang yang sangat panas. Patut saya terus set semula?",
        answer:
          "Tidak. Satu set semula wajar. Ulangan dalam cuaca panas menunjukkan beban lampau, kapasitor yang hampir rosak atau kompressor bekerja melebihi hadnya, dan set semula berulang ialah cara alat murah menjadi mahal.",
      },
      {
        question: "Gegelung dalaman beku dalam cuaca panas. Itu gas kurang?",
        answer:
          "Selalunya aliran udara rendah — penapis tersumbat, roda blower kotor atau saliran tersekat. Cairkan, cuci, dan perhatikan. Hanya jika ia membeku semula dengan aliran udara bersih, cas menjadi punca yang mungkin.",
      },
    ],
    zh: [
      {
        question: "一月还好好的，现在冷不下来。是坏了吗？",
        answer:
          "不一定。室外温度越高，任何一台机器的冷量都会下降。量出风：比室温低 8–10°C，说明它在工作、问题在热负荷；只低 3–4°C，才是故障。",
      },
      {
        question: "大热天加气会有帮助吗？",
        answer:
          "只有当系统真的缺气 —— 也就是有漏。热浪里给一个本来充注量正确的系统加冷媒，只会让压力升高，不会多一点冷；而冷凝器本来就已经在跟压力较劲。",
      },
      {
        question: "室外机整个下午都在太阳下，可以给它加个罩吗？",
        answer:
          "遮阴可以，罩起来不行。侧面敞开的遮阳罩、或者上方拉一块遮阳布，都有帮助。箱子和柜子会把它想排掉的热气闷住，问题更严重。",
      },
      {
        question: "很热的下午会跳闸，要一直复位吗？",
        answer:
          "不要。复位一次是合理的。热浪里反复跳，指向过载、电容衰退或压缩机超限运行 —— 反复复位，是把便宜的零件变成昂贵的零件。",
      },
      {
        question: "大热天室内盘管结冰，是缺气吗？",
        answer:
          "通常是风量不足 —— 滤网堵、风轮脏、排水受阻。化冰、清洗、再观察。只有在风量干净的情况下再次结冰，冷媒量才可能是原因。",
      },
    ],
  },
  related: {
    services: ["repair", "servicing", "chemicalWash"],
    problems: ["notCooling", "tripping", "freezing"],
    posts: ["reduce-aircond-electricity-bill", "wall-mounted-aircond-freezing-up", "aircond-tripping-breaker"],
  },
};

export default post;
