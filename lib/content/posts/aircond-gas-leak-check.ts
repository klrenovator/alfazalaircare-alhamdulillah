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
    ],
  },
  related: {
    services: ["gasTopUp", "repair"],
    problems: ["notCooling", "freezing"],
  },
};

export default post;
