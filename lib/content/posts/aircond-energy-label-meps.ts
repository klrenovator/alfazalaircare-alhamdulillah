import type { BlogPost } from "@/lib/content/types";

const post: BlogPost = {
  slug: "aircond-energy-label-meps",
  categoryKey: "energy",
  category: { en: "Energy", ms: "Tenaga", zh: "电费" },
  title: {
    en: "How to read the Malaysian energy label on an air-cond",
    ms: "Cara membaca label tenaga Malaysia pada aircond",
    zh: "怎么看马来西亚冷气上的能源标签",
  },
  excerpt: {
    en: "The stars are the least useful number on the sticker. Capacity, power input and the annual figure tell you what the unit will actually cost in a Malaysian bedroom.",
    ms: "Bintang ialah angka paling kurang berguna pada pelekat itu. Kapasiti, input kuasa dan angka tahunan memberitahu kos sebenar unit di bilik tidur Malaysia.",
    zh: "星数是那张贴纸上最没用的数字。制冷量、输入功率和年度耗电量，才告诉您它在马来西亚卧室里真实的花费。",
  },
  date: "2026-11-30",
  readingMinutes: 6,
  image: {
    src: "/blog/aircond-energy-label-meps.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "Close-up of an energy efficiency label with a five-star rating on the side of an air-cond indoor unit",
      ms: "Gambar dekat label kecekapan tenaga dengan penilaian lima bintang pada sisi unit aircond dalaman",
      zh: "冷气室内机侧面的能效标签特写，上面有五颗星的评级",
    },
  },
  body: {
    en: [
      {
        heading: "What the label is",
        paragraphs: [
          "Malaysia regulates the energy performance of household air-conditioners, which is why units sold here carry a label with a star rating from 1 to 5. The rating compares the model against a minimum standard — a unit below the minimum is not allowed to be sold.",
          "So a 1-star unit is not a bad machine. It is a machine that just clears the bar. A 5-star unit is meaningfully more efficient, and, in the same room for the same hours, will use less electricity.",
        ],
      },
      {
        heading: "The three numbers worth reading",
        paragraphs: [
          "Cooling capacity, usually in kW or BTU/h — this tells you whether the unit is the right size for your room at all. Getting this wrong makes every other number irrelevant.",
          "Power input, in watts or kW — how much electricity it draws at rated conditions. Divide capacity by power input and you get a rough efficiency figure; bigger is better.",
          "The annual consumption figure, where the label carries one (kWh per year), is the most useful single number on the sticker because it already combines the two.",
        ],
      },
      {
        heading: "Why the stars can mislead",
        paragraphs: [
          "The rating is measured under a standard test condition, at full load, with an algorithm that weights typical usage. Your bedroom is not that test bench: it faces west, the door opens, and it runs on 24 °C for eight hours — or 18 °C for twelve.",
          "More importantly, a 5-star unit that is oversized for the room will still short-cycle and dehumidify poorly; a 3-star unit correctly sized and properly installed will often cost less to run overall. Efficiency is a property of the whole installation, not the sticker.",
        ],
      },
      {
        heading: "Turning the label into ringgit",
        paragraphs: [
          "Multiply power input in kW by the hours you actually run the unit and by your TNB tariff per kWh. A 1.0 HP inverter drawing around 0.35 kW average, running eight hours a night for thirty days, is roughly 84 kWh a month before you account for anything else.",
          "The point of that calculation is comparison, not precision: do it for the two units you are considering, at the same hours, and the difference in monthly cost appears — often smaller than the price gap between them.",
        ],
      },
      {
        heading: "What the label does not tell you",
        paragraphs: [
          "Noise at low fan speed, the quality of the remote, whether the drain pan can be cleaned properly, how fast a spare board arrives in your town, and whether the installer will vacuum the line set. Those are the things that decide whether you are happy in year four.",
          "A slightly less efficient unit from a brand whose parts are stocked locally is frequently the better purchase in Malaysia. The label cannot price a three-week wait.",
        ],
      },
      {
        heading: "How to use this in a shop",
        paragraphs: [
          "First match the capacity to the room, using the sizing rules rather than the shelf price. Then, between two models of the same capacity, take the higher star rating — if the price difference is small enough to recover in a few years of running costs.",
          "Then look away from the sticker and ask the two questions it cannot answer: who services this model near me, and is the installing crew going to vacuum and commission it properly?",
        ],
      },
    ],
    ms: [
      {
        heading: "Apa itu label",
        paragraphs: [
          "Malaysia mengawal prestasi tenaga aircond isi rumah, sebab itulah unit yang dijual di sini membawa label dengan penilaian bintang 1 hingga 5. Penilaian itu membandingkan model terhadap standard minimum — unit di bawah minimum tidak dibenarkan dijual.",
          "Jadi unit 1 bintang bukan mesin yang teruk. Ia mesin yang baru cukup melepasi palang. Unit 5 bintang jauh lebih cekap, dan dalam bilik yang sama untuk jam yang sama, akan menggunakan lebih sedikit elektrik.",
        ],
      },
      {
        heading: "Tiga angka yang wajar dibaca",
        paragraphs: [
          "Kapasiti penyejukan, biasanya dalam kW atau BTU/j — ini memberitahu sama ada unit itu bersaiz betul untuk bilik anda. Salah di sini menjadikan semua angka lain tidak relevan.",
          "Input kuasa, dalam watt atau kW — berapa banyak elektrik ditarik pada keadaan terkadar. Bahagikan kapasiti dengan input kuasa dan anda dapat angka kecekapan kasar; lebih besar lebih baik.",
          "Angka penggunaan tahunan, jika label membawanya (kWj setahun), ialah angka tunggal paling berguna pada pelekat itu kerana ia sudah menggabungkan keduanya.",
        ],
      },
      {
        heading: "Kenapa bintang boleh mengelirukan",
        paragraphs: [
          "Penilaian diukur pada keadaan ujian standard, pada beban penuh, dengan algoritma yang menimbang penggunaan tipikal. Bilik tidur anda bukan bangku ujian itu: ia menghadap barat, pintunya dibuka, dan ia berjalan pada 24 °C selama lapan jam — atau 18 °C selama dua belas.",
          "Lebih penting, unit 5 bintang yang terlebih saiz untuk bilik tetap berkitar pendek dan menyahlembap dengan buruk; unit 3 bintang yang bersaiz betul dan dipasang betul selalunya lebih murah untuk dijalankan secara keseluruhan. Kecekapan ialah sifat keseluruhan pemasangan, bukan pelekat.",
        ],
      },
      {
        heading: "Menukar label kepada ringgit",
        paragraphs: [
          "Darab input kuasa dalam kW dengan jam anda benar-benar menjalankan unit dan dengan tarif TNB per kWj. Inverter 1.0 HP yang menarik sekitar 0.35 kW purata, berjalan lapan jam setiap malam selama tiga puluh hari, ialah kira-kira 84 kWj sebulan sebelum mengambil kira apa-apa lagi.",
          "Tujuan pengiraan itu ialah perbandingan, bukan ketepatan: buat untuk dua unit yang anda pertimbangkan, pada jam yang sama, dan perbezaan kos bulanan muncul — selalunya lebih kecil daripada jurang harga antara keduanya.",
        ],
      },
      {
        heading: "Apa yang label tidak beritahu",
        paragraphs: [
          "Bunyi pada kelajuan kipas rendah, kualiti remote, sama ada dulang takungan boleh dicuci dengan betul, berapa cepat papan ganti tiba di bandar anda, dan sama ada pemasang akan memvakum sistem. Itulah perkara yang menentukan sama ada anda gembira pada tahun keempat.",
          "Unit yang sedikit kurang cekap daripada jenama yang alat gantinya ada di tempatan selalunya pembelian lebih baik di Malaysia. Label tidak boleh menilai harga menunggu tiga minggu.",
        ],
      },
      {
        heading: "Cara menggunakannya di kedai",
        paragraphs: [
          "Mula dengan memadankan kapasiti dengan bilik, menggunakan peraturan saiz dan bukan harga rak. Kemudian, antara dua model berkapasiti sama, ambil penilaian bintang lebih tinggi — jika perbezaan harga cukup kecil untuk dipulihkan dalam beberapa tahun kos operasi.",
          "Kemudian palingkan pandangan daripada pelekat dan tanya dua soalan yang ia tidak dapat jawab: siapa yang menservis model ini berhampiran saya, dan adakah kru pemasang akan memvakum serta mentauliahkannya dengan betul?",
        ],
      },
    ],
    zh: [
      {
        heading: "这张标签是什么",
        paragraphs: [
          "马来西亚对家用冷气的能耗有管制，所以这里卖的机器都贴着一张 1 到 5 星的标签。星级是把型号跟一个最低标准比 —— 低于标准的机器不允许卖。",
          "所以 1 星的机器不是烂机器，只是刚过线。5 星确实明显更省电；同一个房间、同样的时数，它会用更少的电。",
        ],
      },
      {
        heading: "值得读的三个数字",
        paragraphs: [
          "制冷量，通常用 kW 或 BTU/h —— 它告诉您这台机的匹数到底对不对。这一项错了，其它数字都没意义。",
          "输入功率，瓦或 kW —— 额定工况下吃多少电。制冷量除以输入功率，就是一个粗略的效率值；越大越好。",
          "年度耗电量（kWh/年，如果标签上有），是整张贴纸上最有用的单一数字，因为它已经把前两项合起来了。",
        ],
      },
      {
        heading: "为什么星数会误导",
        paragraphs: [
          "星级是在标准测试条件、满负荷下测出来的，算法里有一套「典型使用」的权重。您的卧室不是那张测试台：它朝西、门会开、一晚开八小时 24 °C —— 或者十二小时 18 °C。",
          "更要紧的是：一台对房间而言过大的 5 星机，照样短循环、照样除湿不好；一台匹数合适、装得到位的 3 星机，整体运行往往更省。能效属于整套安装，不属于那张贴纸。",
        ],
      },
      {
        heading: "把标签换算成令吉",
        paragraphs: [
          "把输入功率（kW）乘上您实际运行的时数，再乘 TNB 每度电的费率。一台平均约 0.35 kW 的 1.0 匹变频机，每晚八小时、一个月三十天，大约是每月 84 度电 —— 还没算别的。",
          "这个算法的用途是比较，不是精确：把您在考虑的两台机，用同样的时数各算一遍，每月差多少就出来了 —— 往往比两台机的价差还小。",
        ],
      },
      {
        heading: "标签不会告诉您的事",
        paragraphs: [
          "低速有多吵、遥控做得好不好、接水盘能不能洗干净、您所在的城市等一块板要多久、以及师傅到底会不会抽真空。这些才是决定您第四年开不开心的事。",
          "在马来西亚，一个零件就在本地备着的牌子，效率略低一点，往往更值得买。标签算不出「等三周」的代价。",
        ],
      },
      {
        heading: "在店里怎么用",
        paragraphs: [
          "先用匹数规则把制冷量跟房间对上，别用货架上的价钱对。然后在同制冷量的两台之间，选星数高的 —— 前提是那个价差，几年电费就能赚回来。",
          "接着把视线从贴纸移开，问它答不了的两个问题：我附近谁修这个型号？来装的那组人，会不会抽真空、会不会调试？",
        ],
      },
    ],
  },
  related: {
    services: ["installation", "servicing"],
    problems: ["notCooling", "compressor"],
  },
};

export default post;
