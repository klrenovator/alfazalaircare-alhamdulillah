import type { BlogPost } from "@/lib/content/types";

const post: BlogPost = {
  slug: "aircond-gas-leak-check",
  categoryKey: "technical",
  category: { en: "Technical", ms: "Teknikal", zh: "技术" },
  title: {
    en: "Gas top-up with or without a leak check: what the difference actually buys",
    ms: "Tambah gas dengan atau tanpa ujian kebocoran: apa sebenarnya perbezaannya",
    zh: "加气查漏，还是不查漏：这个差别到底买到了什么",
  },
  excerpt: {
    en: "A sealed system does not use gas. If it is low, it is leaking — so a top-up without a search is a deposit on the next visit, not a repair.",
    ms: "Sistem tertutup tidak menggunakan gas. Jika ia rendah, ia bocor — jadi tambah gas tanpa mencari kebocoran ialah deposit untuk lawatan seterusnya, bukan pembaikan.",
    zh: "密闭系统不会「用掉」冷媒。压力低就是漏 —— 所以不查漏的加气，是替下一次上门付订金，不是维修。",
  },
  date: "2026-11-30",
  readingMinutes: 4,
  image: {
    src: "/blog/aircond-gas-leak-check.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A technician spraying soapy water on a flare joint of a copper pipe to look for bubbles",
      ms: "Juruteknik menyembur air sabun pada sambungan flare paip tembaga untuk mencari gelembung",
      zh: "技师在铜管喇叭口接头上喷肥皂水，观察有没有气泡",
    },
  },
  body: {
    en: [
      {
        heading: "The physics that makes this simple",
        paragraphs: [
          "Refrigerant circulates in a sealed loop. It does not burn, it does not get consumed, and it does not degrade at the rate that would explain a noticeable loss over a year. If the system is short, gas has left it through a hole.",
          "That hole is still there after a top-up. So the choice is not really \"top up or not\" — it is \"find the leak now, or pay for the same gas again in six months\".",
        ],
      },
      {
        heading: "How a leak is actually found",
        paragraphs: [
          "A pressure test: isolate the circuit, pressurise with dry nitrogen, and watch whether the pressure holds over time. It finds slow leaks that a quick gauge check misses.",
          "A soap solution or an electronic detector at the joints, which is fast when the leak is at a flare or a valve. And UV dye, added to the system and looked for with a torch after a week — useful for slow leaks in inaccessible pipework.",
        ],
      },
      {
        heading: "Where the leaks actually are",
        paragraphs: [
          "Most commonly at flare joints — the mechanical connections behind the indoor unit and at the outdoor valves. They work loose with vibration over years, and they are the easiest to repair.",
          "Next, brazed joints in a pipe run, especially where a pipe passes through a wall and has been rubbing. Then pinholes in the coil from corrosion, which on older units is often the beginning of the end.",
        ],
      },
      {
        heading: "What a proper repair involves",
        paragraphs: [
          "Isolate and recover the remaining refrigerant, repair or remake the joint, pressure test the repair, vacuum the system properly, then charge to the weight on the nameplate — adjusted for the pipe length if the run is longer than standard.",
          "A \"top-up\" that skips the vacuum and charges by feel is not the same job, and it leaves moisture in a system that is already sensitive to it.",
        ],
      },
      {
        heading: "The honest cost comparison",
        paragraphs: [
          "A top-up alone is cheap today and repeats. A leak search plus a repair costs more once and usually ends the cycle. If a unit needs gas twice within a year, the second top-up is almost always the more expensive choice in hindsight.",
          "There is one legitimate exception: a system that was recently installed and undercharged, or one that was opened for a repair and not fully recharged. That is not a leak, and it should be corrected by the installer at no cost.",
        ],
      },
      {
        heading: "When not to repair",
        paragraphs: [
          "A leak in the middle of an evaporator coil on a twelve-year-old R22 machine is often not worth repairing: the coil is a large part of the unit's value, and the gas is being phased out.",
          "In that case, ask for the finding in writing — pressure held or not, where it dropped — and put the repair money towards a replacement. A technician who tells you this is being straight with you, not lazy.",
        ],
      },
      {
        heading: "Where leaks actually are, and how each is found",
        paragraphs: [
          "A leak is not evenly distributed around a system. In residential splits in Malaysia, most of them are in four places, and each one is found with a different method — which is why a technician who only carries a soap bottle will miss two of them.",
        ],
        table: {
          head: ["Where", "How it is found", "What the repair is"],
          rows: [
            ["Flare joints at the indoor unit", "Soap solution, or an electronic sniffer with the joint exposed", "Re-flare and re-torque, then vacuum and recharge"],
            ["Coil pinholes (formicary corrosion)", "Nitrogen pressure hold, then a dye or sniffer on the coil face", "Coil replacement — a patched coil fails again"],
            ["Pipe under insulation, in a wall or ceiling", "Section isolation: pressure-test each run separately", "Cut and re-braze, or re-route the run"],
            ["Service valve stems on the outdoor unit", "Sniffer at the caps; look for oil staining", "Replace the valve core and cap seals"],
            ["Brazed joints made on site", "Nitrogen hold test after the repair, before charging", "Re-braze with a nitrogen purge"],
          ],
        },
      },
      {
        heading: "What a real leak test includes",
        paragraphs: [
          "Anyone can spray soap on two joints and call it a leak test. A test that will still be true in six months looks like this, and you are entitled to ask for each item on the invoice.",
        ],
        bullets: [
          "The system pressure recorded before anything is added, and the pressure it was held at.",
          "Nitrogen used for the hold test, not refrigerant — refrigerant alone tells you almost nothing about where the gas went.",
          "A minimum hold time stated in the report; fifteen minutes is a check, an hour is a test.",
          "The location of every leak found, written down, not pointed at.",
          "A vacuum and a leak check after the repair, before the system is charged again.",
        ],
      },
      {
        heading: "Three things that are not a leak",
        paragraphs: [
          "Half the units sent for a leak test do not have one. Before anyone opens a circuit, three ordinary explanations are worth ruling out, and all three are free to check.",
        ],
        bullets: [
          "A system that was never charged correctly at installation, so it has been slightly low since day one.",
          "A service valve cap left loose after the last visit, letting a tiny amount escape over months.",
          "A unit that was installed without extra gas for a long pipe run, which behaves like a slow leak forever.",
        ],
      },
    ],
    ms: [
      {
        heading: "Fizik yang menjadikannya mudah",
        paragraphs: [
          "Refrigeran beredar dalam gelung tertutup. Ia tidak terbakar, tidak dimakan, dan tidak merosot pada kadar yang boleh menjelaskan kehilangan ketara dalam setahun. Jika sistem kekurangan, gas telah keluar melaluinya lubang.",
          "Lubang itu masih ada selepas tambah gas. Jadi pilihannya bukan benar-benar \"tambah atau tidak\" — ia \"cari kebocoran sekarang, atau bayar gas yang sama lagi dalam enam bulan\".",
        ],
      },
      {
        heading: "Cara kebocoran sebenarnya dicari",
        paragraphs: [
          "Ujian tekanan: asingkan litar, beri tekanan dengan nitrogen kering, dan perhatikan sama ada tekanan bertahan dari semasa ke semasa. Ia menemui kebocoran perlahan yang terlepas oleh pemeriksaan tolok pantas.",
          "Larutan sabun atau pengesan elektronik pada sambungan, yang cepat apabila kebocoran berada di flare atau injap. Dan pewarna UV, ditambah ke sistem dan dicari dengan lampu suluh selepas seminggu — berguna untuk kebocoran perlahan dalam paip yang sukar dicapai.",
        ],
      },
      {
        heading: "Di mana kebocoran sebenarnya berada",
        paragraphs: [
          "Paling biasa pada sambungan flare — sambungan mekanikal di belakang unit dalaman dan pada injap unit luaran. Ia longgar dengan getaran bertahun-tahun, dan paling mudah dibaiki.",
          "Seterusnya, sambungan pateri dalam larian paip, terutama di tempat paip menembusi dinding dan bergesel. Kemudian lubang halus dalam gegelung akibat kakisan, yang pada unit lama selalunya permulaan penghujungnya.",
        ],
      },
      {
        heading: "Apa yang pembaikan betul melibatkan",
        paragraphs: [
          "Asingkan dan pulihkan refrigeran yang tinggal, baiki atau buat semula sambungan, uji tekanan pembaikan, vakum sistem dengan betul, kemudian isi mengikut berat pada plat nama — dilaraskan untuk panjang paip jika larian melebihi standard.",
          "\"Tambah gas\" yang melangkau vakum dan mengisi ikut rasa bukan kerja yang sama, dan ia meninggalkan kelembapan dalam sistem yang sudah sensitif kepadanya.",
        ],
      },
      {
        heading: "Perbandingan kos yang jujur",
        paragraphs: [
          "Tambah gas sahaja murah hari ini dan berulang. Carian kebocoran serta pembaikan berharga lebih sekali dan biasanya menamatkan kitaran itu. Jika unit memerlukan gas dua kali dalam setahun, tambah gas kedua hampir selalu pilihan yang lebih mahal apabila difikir semula.",
          "Ada satu pengecualian sah: sistem yang baru dipasang dan kurang cas, atau yang dibuka untuk pembaikan dan tidak diisi semula sepenuhnya. Itu bukan kebocoran, dan ia patut dibetulkan oleh pemasang tanpa kos.",
        ],
      },
      {
        heading: "Bila tidak wajar dibaiki",
        paragraphs: [
          "Kebocoran di tengah gegelung penyejat pada mesin R22 berusia dua belas tahun selalunya tidak wajar dibaiki: gegelung itu sebahagian besar nilai unit, dan gas itu sedang dihapuskan.",
          "Dalam kes itu, minta penemuan itu secara bertulis — tekanan bertahan atau tidak, di mana ia turun — dan gunakan wang pembaikan untuk penggantian. Juruteknik yang memberitahu anda perkara ini sedang berterus terang, bukan malas.",
        ],
      },
      {
        heading: "Di mana kebocoran sebenarnya, dan cara setiap satu ditemui",
        paragraphs: [
          "Kebocoran tidak bertaburan sama rata di seluruh sistem. Dalam unit split kediaman di Malaysia, kebanyakannya ada di empat tempat, dan setiap satu ditemui dengan kaedah berbeza — sebab itulah juruteknik yang hanya membawa botol sabun akan terlepas dua daripadanya.",
        ],
        table: {
          head: ["Di mana", "Cara menemuinya", "Apa pembaikannya"],
          rows: [
            ["Sambungan flare di unit dalaman", "Larutan sabun, atau pengesan elektronik dengan sambungan terdedah", "Flare semula dan ketatkan ikut tork, kemudian vakum dan isi semula"],
            ["Lubang halus gegelung (kakis formikari)", "Ujian tahan tekanan nitrogen, kemudian pewarna atau pengesan pada muka gegelung", "Ganti gegelung — gegelung yang ditampal akan bocor lagi"],
            ["Paip di bawah penebat, dalam dinding atau siling", "Pengasingan seksyen: uji tekanan setiap laluan secara berasingan", "Potong dan pateri semula, atau ubah laluan"],
            ["Batang injap servis pada unit luaran", "Pengesan pada penutup; cari kesan minyak", "Ganti teras injap dan kedap penutup"],
            ["Sambungan pateri yang dibuat di tapak", "Ujian tahan nitrogen selepas pembaikan, sebelum diisi", "Pateri semula dengan semburan nitrogen"],
          ],
        },
      },
      {
        heading: "Apa yang termasuk dalam ujian kebocoran sebenar",
        paragraphs: [
          "Sesiapa boleh menyembur sabun pada dua sambungan dan memanggilnya ujian kebocoran. Ujian yang masih benar enam bulan kemudian kelihatan seperti ini, dan anda berhak meminta setiap item pada invois.",
        ],
        bullets: [
          "Tekanan sistem direkod sebelum apa-apa ditambah, dan tekanan ia ditahan.",
          "Nitrogen digunakan untuk ujian tahan, bukan refrigeran — refrigeran sahaja tidak memberitahu hampir apa-apa tentang ke mana gas itu pergi.",
          "Tempoh tahan minimum dinyatakan dalam laporan; lima belas minit ialah pemeriksaan, sejam ialah ujian.",
          "Lokasi setiap kebocoran yang ditemui, ditulis, bukan ditunjuk.",
          "Vakum dan pemeriksaan kebocoran selepas pembaikan, sebelum sistem diisi semula.",
        ],
      },
      {
        heading: "Tiga perkara yang bukan kebocoran",
        paragraphs: [
          "Separuh daripada unit yang dihantar untuk ujian kebocoran sebenarnya tidak bocor. Sebelum sesiapa membuka litar, tiga penjelasan biasa patut disingkirkan, dan ketiga-tiganya percuma untuk diperiksa.",
        ],
        bullets: [
          "Sistem yang tidak pernah diisi dengan betul semasa pemasangan, jadi ia sedikit rendah sejak hari pertama.",
          "Penutup injap servis yang ditinggalkan longgar selepas lawatan terakhir, membenarkan sedikit gas keluar selama berbulan-bulan.",
          "Unit yang dipasang tanpa gas tambahan untuk laluan paip panjang, yang berkelakuan seperti kebocoran perlahan selamanya.",
        ],
      },
    ],
    zh: [
      {
        heading: "让它变得简单的那个物理常识",
        paragraphs: [
          "冷媒在密闭回路里循环。它不会烧掉、不会被「用掉」，也不会以「一年少一截」的速度自然退化。系统不足，就代表气从某个孔跑掉了。",
          "加完气，那个孔还在。所以真正的选择不是「加不加气」，而是「现在查漏，还是半年后再买一次同样的气」。",
        ],
      },
      {
        heading: "漏到底是怎样找出来的",
        paragraphs: [
          "打压测试：隔离回路，用干燥氮气加压，看压力在时间里能不能守住。它能找出一眼看不出的慢漏。",
          "接头上的肥皂水或电子检漏仪 —— 漏点在喇叭口、阀门上时，这两样最快。还有荧光示踪剂：加进系统，一周后用手电照 —— 对付够不着的管路慢漏很有效。",
        ],
      },
      {
        heading: "漏点通常在哪儿",
        paragraphs: [
          "最常见是喇叭口 —— 室内机背后和室外机阀门上的机械接头。多年震动会把它震松，也最好修。",
          "其次是管路里的焊口，尤其是穿墙、被磨着的那一段。然后是盘管上的腐蚀小孔 —— 在老机器上，那往往是「走到头了」的开始。",
        ],
      },
      {
        heading: "正规维修包含什么",
        paragraphs: [
          "回收剩余冷媒、修好或重做接头、对修好的地方打压、把系统认真抽真空、再按铭牌重量充填 —— 管长超过标准时按长度调整。",
          "跳过抽真空、凭手感加气的「补一点」，是另一份工，而且它会把水气留在一个本来就怕水气的系统里。",
        ],
      },
      {
        heading: "诚实的成本比较",
        paragraphs: [
          "只加气：今天便宜，但会重复。查漏加维修：一次贵一点，通常终结这个循环。一台机一年要加两次气的，事后看，第二次加气几乎一定是更贵的选择。",
          "有一种合理的例外：刚装好、当初就充少了；或者为维修开过系统、之后没补足。那不是漏，应该由安装方免费做对。",
        ],
      },
      {
        heading: "什么时候不该修",
        paragraphs: [
          "十二年的 R22 机器、漏点在蒸发器盘管中段 —— 通常不值得修：那片盘管占机器价值的一大块，而那种冷媒正在被淘汰。",
          "这种时候，请师傅把结论写在纸上 —— 保压有没有守住、在哪里掉 —— 然后把维修的钱留给换机。会这样告诉您的师傅是在说实话，不是在偷懒。",
        ],
      },
      {
        heading: "漏到底漏在哪里，每一处怎么找",
        paragraphs: [
          "漏点并不是均匀分布在系统各处的。在马来西亚的家用分体机里，大多数集中在四个位置，而每一处要用不同方法才找得到 —— 这也是只带一瓶肥皂水的师傅会漏掉其中两处的原因。",
        ],
        table: {
          head: ["位置", "怎么找", "怎么修"],
          rows: [
            ["室内机喇叭口", "肥皂水，或露出接头后用电子检漏仪", "重新做喇叭口并按扭力锁紧，再抽真空充注"],
            ["盘管沙眼（蚁穴腐蚀）", "氮气保压，再用显色剂或检漏仪扫盘管表面", "换盘管 —— 补过的盘管还会再漏"],
            ["保温层下的管路、墙内或天花内", "分段隔离：每段管路单独做压力测试", "切掉重新烧焊，或改走线"],
            ["室外机检修阀阀杆", "在阀帽处检漏；看有没有油渍", "换阀芯和阀帽密封"],
            ["现场烧的焊接头", "修好后、充注前做氮气保压", "带氮气保护重新烧焊"],
          ],
        },
      },
      {
        heading: "一次真正的检漏包含什么",
        paragraphs: [
          "谁都能在两个接头上喷点肥皂水，然后叫它检漏。半年后依然成立的测试长这样，而上面每一条，您都有权要求在单据上看到。",
        ],
        bullets: [
          "加任何冷媒之前记录的系统压力，以及保压时用的压力。",
          "保压用氮气，不用冷媒 —— 光靠冷媒几乎说明不了气跑到哪里去。",
          "报告里写明最短保压时间；十五分钟是看一眼，一小时才叫测试。",
          "找到的每个漏点都写下来，而不是用手指一下。",
          "修完之后、重新充注之前，抽真空并再做一次检漏。",
        ],
      },
      {
        heading: "三种情况根本不是漏",
        paragraphs: [
          "送去检漏的机器里，有一半其实没漏。在任何人打开回路之前，三种常见解释值得先排除，而且三种都是免费就能查的。",
        ],
        bullets: [
          "安装时本来就没充够，所以从第一天起就偏少。",
          "上一次上门之后检修阀阀帽没锁紧，几个月里慢慢跑掉一点。",
          "长管路安装时没有补足冷媒，表现就像永远在慢性漏气。",
        ],
      },
    ],
  },
  related: {
    services: ["gasTopUp", "repair"],
    problems: ["notCooling", "freezing"],
  },
  faqs: {
    en: [
      {
        question: "Why can a leak test not be done with refrigerant alone?",
        answer: "Because refrigerant only tells you the system is low, not where it left from. Nitrogen is used because it is cheap, dry, and holds a stable pressure that shows a slow leak over an hour; a refrigerant charge would have to be recovered and weighed to say the same thing, and it still would not point at a joint.",
      },
      {
        question: "My unit was topped up last year and is low again. Is it worth finding the leak?",
        answer: "Financially, yes — two top-ups usually cost more than one leak repair, and every recharge without a proper vacuum pulls moisture into the circuit that shortens the compressor life. The exception is a unit already past ten years on R22, where the honest advice is to put the money towards a replacement.",
      },
      {
        question: "How long should the repair itself take?",
        answer: "A flare joint is an hour to an hour and a half including the vacuum and recharge. A coil replacement is a four-to-six-hour job on a wall unit, because the coil comes out, the circuit is opened, brazed and then tested before anything is charged.",
      },
      {
        question: "Can a leak be found without taking the unit apart?",
        answer:
          "Sometimes. A pressure test and an electronic sniffer locate most leaks on the joints and valves without opening the coil. A leak inside the coil or a concealed pipe usually needs the system opened.",
      },
      {
        question: "The gas lasted three years the first time. Why only eight months now?",
        answer:
          "Because the first charge was the factory fill and the second was a top-up after a leak began. Time between charges shortens as the leak grows, which is why a repair is cheaper than a third top-up.",
      },
    ],
    ms: [
      {
        question: "Kenapa ujian kebocoran tidak boleh dibuat dengan refrigeran sahaja?",
        answer: "Kerana refrigeran hanya memberitahu sistem itu rendah, bukan dari mana ia keluar. Nitrogen digunakan kerana ia murah, kering dan mengekalkan tekanan stabil yang menunjukkan kebocoran perlahan dalam sejam; cas refrigeran perlu dikeluarkan dan ditimbang untuk menyatakan perkara yang sama, dan ia tetap tidak menunjuk kepada sambungan tertentu.",
      },
      {
        question: "Unit saya ditambah gas tahun lepas dan rendah semula. Berbaloikah mencari kebocoran?",
        answer: "Dari segi kewangan, ya — dua kali tambah gas biasanya lebih mahal daripada satu pembaikan kebocoran, dan setiap pengisian semula tanpa vakum yang betul menarik kelembapan ke dalam litar yang memendekkan hayat kompressor. Pengecualiannya unit R22 yang sudah melebihi sepuluh tahun, di mana nasihat jujur ialah simpan wang itu untuk penggantian.",
      },
      {
        question: "Berapa lama pembaikan itu sendiri?",
        answer: "Sambungan flare ialah sejam hingga sejam setengah termasuk vakum dan pengisian semula. Penggantian gegelung ialah kerja empat hingga enam jam pada unit dinding, kerana gegelung dikeluarkan, litar dibuka, dipateri dan kemudian diuji sebelum apa-apa diisi.",
      },
      {
        question: "Bolehkah kebocoran dikesan tanpa membuka unit?",
        answer:
          "Kadang-kadang. Ujian tekanan dan pengesan elektronik mengesan kebanyakan kebocoran pada sambungan dan injap tanpa membuka gegelung. Kebocoran dalam gegelung atau paip tersembunyi biasanya memerlukan sistem dibuka.",
      },
      {
        question: "Gas bertahan tiga tahun kali pertama. Kenapa hanya lapan bulan sekarang?",
        answer:
          "Kerana isian pertama ialah isian kilang dan yang kedua ialah tambahan selepas kebocoran bermula. Jarak antara isian memendek apabila kebocoran membesar, sebab itu pembaikan lebih murah daripada tambahan ketiga.",
      },
    ],
    zh: [
      {
        question: "为什么不能只用冷媒做检漏？",
        answer: "因为冷媒只能告诉你系统少了气，不会告诉你从哪里跑掉。用氮气是因为它便宜、干燥，而且能稳定保压，一小时内就能看出慢漏；用冷媒则必须回收称重才能说出同样的话，而且仍然指不出是哪一个接头。",
      },
      {
        question: "去年加过气，今年又少了，值得去找漏点吗？",
        answer: "从钱的角度值得 —— 加两次气通常比修一次漏更贵，而且每次没有好好抽真空的补充，都会把水汽带进回路，缩短压缩机寿命。例外是已经超过十年的 R22 机器，那时诚实的建议是把钱留给换新。",
      },
      {
        question: "修理本身要多久？",
        answer: "喇叭口接头连同抽真空和充注，一到一小时半。壁挂机换盘管是四到六小时的工程，因为盘管要取出、回路要打开、烧焊后还要测试，才能充注。",
      },
      {
        question: "不拆机器也能找到漏点吗？",
        answer:
          "有时可以。压力测试和电子检漏仪能在不拆翅片的情况下找到接头和阀门的漏点。翅片内部或暗管的漏，通常要把系统打开。",
      },
      {
        question: "第一次冷媒用了三年，现在为什么只撑八个月？",
        answer:
          "因为第一次是出厂充注，第二次是漏了之后的补充。随着漏点变大，两次充注之间的时间越来越短 —— 这就是修比第三次加注便宜的原因。",
      },
    ],
  },
  };

export default post;
