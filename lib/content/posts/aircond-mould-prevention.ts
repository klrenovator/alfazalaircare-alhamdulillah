import type { BlogPost } from "@/lib/content/types";

const post: BlogPost = {
  slug: "aircond-mould-prevention",
  categoryKey: "maintenance",
  category: { en: "Maintenance", ms: "Penyelenggaraan", zh: "保养" },
  title: {
    en: "Mould in an air-cond: why it grows and how to stop it coming back",
    ms: "Kulat dalam aircond: kenapa ia tumbuh dan cara menghentikannya kembali",
    zh: "冷气里的霉菌：为什么会长，以及怎么让它不再回来",
  },
  excerpt: {
    en: "Mould needs three things: a wet surface, food and warmth. A Malaysian bedroom supplies all three every night, which is why the fix is a routine, not one bottle of spray.",
    ms: "Kulat perlukan tiga perkara: permukaan basah, makanan dan kehangatan. Bilik tidur Malaysia menyediakan ketiga-tiganya setiap malam, sebab itu penyelesaiannya rutin, bukan sebotol semburan.",
    zh: "霉菌只要三样：湿的表面、食物、温度。马来西亚的卧室每晚三样齐备 —— 所以解法是一套习惯，不是一瓶喷剂。",
  },
  date: "2026-11-30",
  readingMinutes: 4,
  image: {
    src: "/blog/aircond-mould-prevention.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "The open cover of an air-cond indoor unit showing dark mould spots around the blower and drain pan",
      ms: "Penutup unit aircond dalaman terbuka menunjukkan bintik kulat gelap di sekitar blower dan dulang takungan",
      zh: "打开面板的冷气室内机，风轮与接水盘周围可见霉斑",
    },
  },
  body: {
    en: [
      {
        heading: "Where it actually grows",
        paragraphs: [
          "Not on the filter — the filter is dry most of the time. Mould grows where water sits and air moves slowly: the blower wheel, the drain pan, the back face of the coil, and the insulated housing around them.",
          "That is why a unit can look clean from outside, smell strongly, and have a spotless filter. The three dirtiest surfaces in a split unit are all behind the cover.",
        ],
      },
      {
        heading: "The humidity problem is structural",
        paragraphs: [
          "Malaysian air sits at high relative humidity most of the year. A coil runs at around 10 °C, so moisture condenses on it constantly — that is how the machine dehumidifies, and it is unavoidable.",
          "What is avoidable is leaving that moisture behind. Switch off with a wet coil in a closed room and you have created the ideal incubator for the next eight hours, every night.",
        ],
      },
      {
        heading: "The habit that does the most good",
        paragraphs: [
          "Run the fan for fifteen to twenty minutes after switching off the cooling — dry mode or fan-only, with the door open. The coil warms up and dries, and the pan stops holding a shallow pool.",
          "Not every unit has this as a single button; on most, it means setting the mode to fan before you leave the room. It sounds trivial. It is the difference between a coil that dries daily and one that stays wet for sixteen hours a day.",
        ],
      },
      {
        heading: "The cleaning rhythm that keeps it away",
        paragraphs: [
          "Filters every three to four weeks, because a blocked filter means less airflow and a wetter coil. Chemical wash once a year, because that is the only service that reaches the blower wheel and the pan.",
          "If a unit smells musty again within a few weeks of a wash, the drain is not draining, or the room has no ventilation. In both cases cleaning harder is not the answer — fixing the cause is.",
        ],
      },
      {
        heading: "Room conditions you control",
        paragraphs: [
          "Air the room when the unit is off — ten minutes with a window open does more than an hour of air freshener. Keep the door slightly ajar at night so moisture-laden air can leave.",
          "Fix leaks and damp patches near the unit: a wet wall behind an indoor unit keeps the whole assembly humid. And resist the urge to set 18 °C — an over-cold coil with a short cycle leaves more water behind, not less.",
        ],
      },
      {
        heading: "What not to do",
        paragraphs: [
          "Do not spray disinfectant or fragrance into the intake. It masks the smell for a day and adds another layer of material to the surfaces that are already feeding the growth.",
          "Do not run a \"self-clean\" cycle and assume it is done. It dries the coil a little; it does not clean the blower or the pan, and those are where the problem lives.",
        ],
      },
      {
        heading: "When it is worth a call rather than a bottle",
        paragraphs: [
          "If the smell returns within days of cleaning the filters, if you can see dark speckling on the blower through the grille, or if the room smells musty even when the unit is off, the growth is established and needs to be removed, not treated.",
          "That is a chemical wash with the unit opened — and if it comes back within a few months after that, the cause is the drain or the ventilation, not the cleaning.",
        ],
      },
    ],
    ms: [
      {
        heading: "Di mana ia sebenarnya tumbuh",
        paragraphs: [
          "Bukan pada penapis — penapis kering sebahagian besar masa. Kulat tumbuh di tempat air bertakung dan udara bergerak perlahan: roda blower, dulang takungan, bahagian belakang gegelung, dan selongsong berpenebat di sekelilingnya.",
          "Sebab itulah unit boleh kelihatan bersih dari luar, berbau kuat, dan penapisnya bersih sepenuhnya. Tiga permukaan paling kotor dalam unit split semuanya di belakang penutup.",
        ],
      },
      {
        heading: "Masalah kelembapan itu bersifat struktur",
        paragraphs: [
          "Udara Malaysia berada pada kelembapan relatif tinggi sebahagian besar tahun. Gegelung beroperasi sekitar 10 °C, jadi kelembapan memeluwap padanya secara berterusan — begitulah mesin menyahlembapkan, dan itu tidak dapat dielakkan.",
          "Apa yang dapat dielakkan ialah meninggalkan kelembapan itu. Matikan dengan gegelung basah dalam bilik tertutup dan anda mencipta inkubator ideal untuk lapan jam seterusnya, setiap malam.",
        ],
      },
      {
        heading: "Kebiasaan yang paling banyak membantu",
        paragraphs: [
          "Jalankan kipas selama lima belas hingga dua puluh minit selepas mematikan penyejukan — mod dry atau kipas sahaja, dengan pintu terbuka. Gegelung menjadi panas dan kering, dan dulang berhenti menyimpan lopak cetek.",
          "Bukan setiap unit mempunyai ini sebagai satu butang; pada kebanyakan, ia bermakna menetapkan mod ke kipas sebelum anda keluar bilik. Ia kedengaran remeh. Ia perbezaan antara gegelung yang kering setiap hari dan yang kekal basah enam belas jam sehari.",
        ],
      },
      {
        heading: "Rentak cucian yang menjauhkannya",
        paragraphs: [
          "Penapis setiap tiga hingga empat minggu, kerana penapis tersumbat bermakna aliran udara kurang dan gegelung lebih basah. Cucian kimia setahun sekali, kerana itulah satu-satunya servis yang sampai ke roda blower dan dulang.",
          "Jika unit berbau hapak semula dalam beberapa minggu selepas cucian, saliran tidak mengalir, atau bilik tiada pengudaraan. Dalam kedua-dua kes, mencuci lebih kuat bukan jawapannya — membetulkan puncanya.",
        ],
      },
      {
        heading: "Keadaan bilik yang anda kawal",
        paragraphs: [
          "Buka bilik apabila unit dimatikan — sepuluh minit dengan tingkap terbuka berbuat lebih daripada sejam penyegar udara. Biarkan pintu sedikit terbuka pada malam hari supaya udara lembap boleh keluar.",
          "Baiki kebocoran dan kesan lembap berhampiran unit: dinding basah di belakang unit dalaman memastikan seluruh pemasangan lembap. Dan jangan tergoda menetapkan 18 °C — gegelung terlalu sejuk dengan kitaran pendek meninggalkan lebih banyak air, bukan kurang.",
        ],
      },
      {
        heading: "Apa yang tidak patut dibuat",
        paragraphs: [
          "Jangan sembur disinfektan atau pewangi ke dalam penyedut udara. Ia menyembunyikan bau sehari dan menambah lapisan bahan lain pada permukaan yang sudah menyuburkan pertumbuhan itu.",
          "Jangan jalankan kitaran \"self-clean\" dan anggap selesai. Ia mengeringkan gegelung sedikit; ia tidak mencuci blower atau dulang, dan di situlah masalahnya tinggal.",
        ],
      },
      {
        heading: "Bila wajar menelefon, bukan membeli botol",
        paragraphs: [
          "Jika bau kembali dalam beberapa hari selepas mencuci penapis, jika anda boleh melihat bintik gelap pada blower melalui grill, atau jika bilik berbau hapak walaupun unit dimatikan, pertumbuhan itu sudah mantap dan perlu dibuang, bukan dirawat.",
          "Itu cucian kimia dengan unit dibuka — dan jika ia kembali dalam beberapa bulan selepas itu, puncanya saliran atau pengudaraan, bukan cucian.",
        ],
      },
    ],
    zh: [
      {
        heading: "它到底长在哪里",
        paragraphs: [
          "不是滤网上 —— 滤网大部分时间是干的。霉菌长在积水、空气又流得慢的地方：风轮、接水盘、盘管背面，以及包着它们的保温壳体。",
          "所以一台机器可以从外面看很干净、味道却很重，滤网也一尘不染。分体机最脏的三个表面，全在面板后面。",
        ],
      },
      {
        heading: "潮湿是结构性的问题",
        paragraphs: [
          "马来西亚的空气一年里大部分时间湿度都高。盘管大约 10 °C，水气不断在上面凝结 —— 机器就是这样除湿的，避不开。",
          "能避开的是「把那层水留着」。湿着盘管在密闭房间里关机，就是替接下来八小时准备了一个培养箱，每晚一次。",
        ],
      },
      {
        heading: "最有用的一条习惯",
        paragraphs: [
          "关掉制冷后，让风扇再吹十五到二十分钟 —— 除湿模式或纯送风，门开着。盘管回温、变干，水盘也不再积那层浅水。",
          "不是每台机都有一个「干燥」键；多数机型就是离开房间前把模式切到送风。听起来很小。但它决定了盘管是每天干一次，还是一天湿十六个小时。",
        ],
      },
      {
        heading: "让它不再回来的清洗节奏",
        paragraphs: [
          "滤网三到四周一次，因为滤网堵了风就小、盘管就更湿。化学清洗一年一次，因为那是唯一能洗到风轮和水盘的服务。",
          "如果洗完几周又开始臭，那是排水没在排，或者房间没有通风。这两种情况，更用力地洗都不是答案 —— 修好原因才是。",
        ],
      },
      {
        heading: "您能控制的房间条件",
        paragraphs: [
          "机器关着的时候开窗通风 —— 十分钟比一整天的空气清新剂有用。夜里门留一道缝，让带水的空气走得出去。",
          "修好机器附近渗水和潮斑：室内机背后一面湿墙，会让整组东西常年潮湿。还有，别贪 18 °C —— 过冷的盘管加上短循环，留下的水更多，不是更少。",
        ],
      },
      {
        heading: "不该做的",
        paragraphs: [
          "别往进风口喷消毒剂或香精。它把味道盖住一天，同时给那些本来就在养菌的表面又加了一层料。",
          "别按一下「自清洁」就以为做完了。它只把盘管吹干一点；它不洗风轮、不洗水盘，而问题就住在那里。",
        ],
      },
      {
        heading: "什么时候该打电话，而不是买瓶子",
        paragraphs: [
          "洗完滤网几天又臭、隔着格栅能看到风轮上的黑点、或者机器关着房间也有霉味 —— 那是已经长成了，需要清除，不是「处理一下」。",
          "那是一次拆开做的化学清洗；如果几个月后又回来，原因在排水或通风，不在清洗。",
        ],
      },
    ],
  },
  related: {
    services: ["chemicalWash", "servicing"],
    problems: ["badSmell", "weakAirflow"],
  },
};

export default post;
