import type { BlogPost } from "@/lib/content/types";

const post: BlogPost = {
  slug: "aircond-used-home-checklist",
  categoryKey: "troubleshooting",
  category: { en: "Troubleshooting", ms: "Mengatasi masalah", zh: "故障排查" },
  title: {
    en: "Buying or renting a used home: the 10-minute air-cond check",
    ms: "Membeli atau menyewa rumah terpakai: semakan aircond 10 minit",
    zh: "买二手房、租旧房：冷气的十分钟检查",
  },
  excerpt: {
    en: "Six things you can check in ten minutes, before you sign — and the one that usually means the machine is finished.",
    ms: "Enam perkara yang boleh disemak dalam sepuluh minit, sebelum menandatangani — dan satu yang biasanya bermakna mesin itu sudah tamat.",
    zh: "签之前十分钟能查的六件事 —— 以及那一件，通常代表机器已经走到尽头。",
  },
  date: "2026-11-30",
  readingMinutes: 6,
  image: {
    src: "/blog/aircond-used-home-checklist.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A prospective buyer looking up at an older air-cond unit in an empty apartment during a viewing",
      ms: "Bakal pembeli memandang ke atas pada unit aircond lama di apartmen kosong semasa tinjauan",
      zh: "看房时，潜在买家抬头打量空屋里的一台旧冷气机",
    },
  },
  body: {
    en: [
      {
        heading: "Run it before you look at anything else",
        paragraphs: [
          "Ask the agent or owner to switch every unit on ten minutes before you arrive, set to 24 °C. A machine that has been sitting cold will hide a fault for the first five minutes; one that has been running shows its real behaviour.",
          "Stand under each indoor unit and put your hand in the airflow. It should be noticeably cold, not merely moving air.",
        ],
      },
      {
        heading: "1. Age and refrigerant",
        paragraphs: [
          "Ask how old the units are, and look at the nameplate for the refrigerant. R22 means a machine from roughly 2015 or earlier — which is not automatically bad, but it means gas will keep getting more expensive and parts scarcer.",
          "A unit over ten years old on R22 should be treated as having little value in the negotiation. Price the replacement into your offer rather than discovering it in month two.",
        ],
      },
      {
        heading: "2. The stains under the indoor unit",
        paragraphs: [
          "Look at the wall directly below and to the side of each indoor unit. A brown tide mark, bubbling paint, or a patch of mould means the drain has been overflowing — sometimes for a long time.",
          "That is usually a cheap fix (clear the drain, level the unit), but a long-standing leak can also mean water has been sitting inside the wall.",
        ],
      },
      {
        heading: "3. The coil, through the grille",
        paragraphs: [
          "Take a torch, lift the front panel and look at the coil. Silver fins with light behind them: healthy. A grey, furry or black surface: never chemically washed, and probably not for years.",
          "Budget for a chemical wash on settlement day. It is the cheapest way to reset a unit you have just inherited.",
        ],
      },
      {
        heading: "4. Noise, in the first minute and the tenth",
        paragraphs: [
          "Listen at startup and again after ten minutes. A rattle that quietens when you press the casing is a screw. A grinding, scraping or rhythmic tick is a bearing or contact — that one is a repair.",
          "Then go outside and listen to the outdoor unit. A compressor that is loud and hot after ten minutes is working too hard, and you are hearing the reason.",
        ],
      },
      {
        heading: "5. The brackets, the drain and the wiring",
        paragraphs: [
          "Outdoor brackets: rust at the welds, bent arms, bolts that have backed out. In a high-rise this is a safety item, not a cosmetic one.",
          "The drain route: does it end somewhere sensible, or disappear into a wall? And the electrical: is there a dedicated circuit, or is the unit plugged into a socket shared with the living room?",
        ],
      },
      {
        heading: "6. The one that usually means it is finished",
        paragraphs: [
          "If the unit cools for ten minutes and then stops, or if the indoor coil is visibly iced at the edges, the system has a fault that will not fix itself — low refrigerant from a leak, or a compressor on its way out.",
          "That is the finding that should change the price, not a promise that \"it just needs gas\". Gas does not get consumed; it escapes, and it will escape again.",
        ],
      },
      {
        heading: "Turn the findings into a number",
        paragraphs: [
          "Add up: one chemical wash per unit, plus a probable gas leak repair on the oldest one, plus a replacement if a machine is over ten years and on R22. That is your negotiating position, and it is a defensible one.",
          "If the seller agrees to service everything before handover, get it in writing with the invoice attached. \"Will service it\" is not the same as a dated invoice from a company whose number you have.",
        ],
      },
    ],
    ms: [
      {
        heading: "Jalankannya sebelum anda melihat apa-apa lagi",
        paragraphs: [
          "Minta ejen atau pemilik menghidupkan setiap unit sepuluh minit sebelum anda tiba, ditetapkan 24 °C. Mesin yang dibiarkan sejuk akan menyembunyikan kerosakan pada lima minit pertama; yang sudah berjalan menunjukkan tingkah laku sebenar.",
          "Berdiri di bawah setiap unit dalaman dan letakkan tangan di aliran udara. Ia sepatutnya jelas sejuk, bukan sekadar menggerakkan udara.",
        ],
      },
      {
        heading: "1. Usia dan refrigeran",
        paragraphs: [
          "Tanya berapa usia unit, dan lihat plat nama untuk refrigeran. R22 bermakna mesin sekitar 2015 atau lebih awal — itu tidak semestinya buruk, tetapi ia bermakna gas akan terus menjadi lebih mahal dan alat ganti semakin sukar.",
          "Unit melebihi sepuluh tahun dengan R22 wajar dianggap mempunyai nilai kecil dalam rundingan. Masukkan kos penggantian ke dalam tawaran anda daripada menemuinya pada bulan kedua.",
        ],
      },
      {
        heading: "2. Kesan di bawah unit dalaman",
        paragraphs: [
          "Lihat dinding tepat di bawah dan di sisi setiap unit dalaman. Kesan air keperangan, cat menggelembung, atau tompok kulat bermakna saliran telah melimpah — kadangkala lama.",
          "Itu biasanya pembaikan murah (bersihkan saliran, ratakan unit), tetapi kebocoran yang berlarutan juga boleh bermakna air telah lama berada di dalam dinding.",
        ],
      },
      {
        heading: "3. Gegelung, melalui grill",
        paragraphs: [
          "Ambil lampu suluh, angkat panel hadapan dan lihat gegelung. Sirip perak dengan cahaya di belakangnya: sihat. Permukaan kelabu, berbulu atau hitam: tidak pernah dicuci kimia, dan mungkin bertahun-tahun.",
          "Peruntukkan bajet untuk cucian kimia pada hari serah kunci. Itu cara termurah untuk menetapkan semula unit yang baru anda warisi.",
        ],
      },
      {
        heading: "4. Bunyi, pada minit pertama dan kesepuluh",
        paragraphs: [
          "Dengar semasa mula dan sekali lagi selepas sepuluh minit. Berdetar yang senyap apabila anda tekan selongsong ialah skru. Menggeser, menggerinda atau ketikan berirama ialah galas atau sentuhan — itu pembaikan.",
          "Kemudian keluar dan dengar unit luaran. Kompressor yang kuat dan panas selepas sepuluh minit bekerja terlalu kuat, dan anda sedang mendengar puncanya.",
        ],
      },
      {
        heading: "5. Braket, saliran dan pendawaian",
        paragraphs: [
          "Braket luar: karat pada kimpalan, lengan bengkok, bolt yang longgar. Di bangunan tinggi ini item keselamatan, bukan kosmetik.",
          "Laluan saliran: adakah ia berakhir di tempat yang wajar, atau hilang ke dalam dinding? Dan elektrik: ada litar khusus, atau unit dipasang pada soket yang dikongsi dengan ruang tamu?",
        ],
      },
      {
        heading: "6. Yang biasanya bermakna ia sudah tamat",
        paragraphs: [
          "Jika unit menyejukkan sepuluh minit kemudian berhenti, atau gegelung dalaman jelas berais di tepinya, sistem ada kerosakan yang tidak akan pulih sendiri — refrigeran rendah kerana kebocoran, atau kompressor yang hampir mati.",
          "Itulah penemuan yang wajar mengubah harga, bukan janji bahawa \"ia cuma perlu gas\". Gas tidak dimakan; ia terlepas, dan ia akan terlepas lagi.",
        ],
      },
      {
        heading: "Tukar penemuan kepada angka",
        paragraphs: [
          "Jumlahkan: satu cucian kimia setiap unit, tambah satu pembaikan kebocoran gas yang mungkin pada unit paling lama, tambah penggantian jika mesin melebihi sepuluh tahun dan menggunakan R22. Itulah kedudukan rundingan anda, dan ia boleh dipertahankan.",
          "Jika penjual bersetuju menservis semuanya sebelum serah kunci, dapatkan secara bertulis dengan invois dilampirkan. \"Akan servis\" tidak sama dengan invois bertarikh daripada syarikat yang nombornya anda pegang.",
        ],
      },
    ],
    zh: [
      {
        heading: "先让它转起来，再看别的",
        paragraphs: [
          "请中介或卖家在您到达前十分钟，把每台机开起来、设 24 °C。一直凉着的机器，头五分钟会藏住毛病；已经跑起来的，才露出真实状态。",
          "站在每台室内机下面，把手放进风里。它应该是明显的冷，不只是「有风」。",
        ],
      },
      {
        heading: "一、机龄与冷媒",
        paragraphs: [
          "问机器几年了，看铭牌上的冷媒。R22 代表大约是 2015 年或更早的机器 —— 不一定坏，但意味着冷媒只会越来越贵、零件越来越难找。",
          "十年以上、还在用 R22 的机器，在谈价时应该算「没多少价值」。把换机的钱算进您的出价，而不是第二个月才发现。",
        ],
      },
      {
        heading: "二、室内机下面的痕迹",
        paragraphs: [
          "看每台室内机正下方和侧面的墙。墙上的褐色水痕、起泡的漆、或一块霉 —— 那代表排水一直在溢，有时溢了很久。",
          "这通常是个便宜的修法（通管、调平），但长期渗水也可能代表墙里一直是湿的。",
        ],
      },
      {
        heading: "三、隔着格栅看盘管",
        paragraphs: [
          "带手电，打开前盖看盘管。铝片银亮、后面透光：健康。灰的、起毛的、发黑的：从没做过化学清洗，可能好几年没做了。",
          "在交屋当天预算一次化学清洗。那是把刚接手的机器「归零」最便宜的办法。",
        ],
      },
      {
        heading: "四、噪音：第一分钟和第十一分钟",
        paragraphs: [
          "开机时听一次，十分钟后再听一次。按一下外壳就安静的「哒哒」是螺丝。摩擦、研磨、有节奏的「嗒」是轴承或接触 —— 那是要修的。",
          "然后走到外面听室外机。十分钟后又烫又吵的压缩机，是在超负荷工作 —— 您听到的就是原因。",
        ],
      },
      {
        heading: "五、支架、排水、电线",
        paragraphs: [
          "室外支架：焊口锈、臂弯了、螺栓退出来了。在高层，这是安全项，不是外观项。",
          "排水走向：排到合理的地方，还是钻进墙里就没影了？电：有没有独立回路，还是插在跟客厅共用的插座上？",
        ],
      },
      {
        heading: "六、通常代表它已经到底的那一件",
        paragraphs: [
          "冷十分钟就停，或者室内盘管边缘明显结霜 —— 系统有个不会自愈的毛病：漏冷媒导致不足，或者压缩机正在死。",
          "这才是该改价钱的发现，而不是那句「加点气就好」。冷媒不会被「用掉」，它漏出去，而且还会再漏。",
        ],
      },
      {
        heading: "把发现变成一个数字",
        paragraphs: [
          "加起来：每台一次化学清洗，加上最老那台可能的一次漏气维修，再加上「十年以上 + R22」的换机钱。这就是您谈价的位置，而且站得住脚。",
          "如果卖家答应交屋前全部保养好，请写下来、把发票附上。「会保养的」和「一家您有电话的公司开出的、写着日期的发票」，不是同一件事。",
        ],
      },
    ],
  },
  related: {
    services: ["servicing", "chemicalWash", "installation"],
    problems: ["notCooling", "waterLeaking"],
  },
};

export default post;
