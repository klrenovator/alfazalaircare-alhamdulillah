import type { BlogPost } from "@/lib/content/types";

/**
 * Gas pricing, written around the thing that actually costs people money: a
 * top-up that treats the symptom and leaves the leak in the pipe.
 */
const post: BlogPost = {
  slug: "aircond-gas-price-malaysia-2026",
  categoryKey: "pricing",
  category: { en: "Pricing", ms: "Harga", zh: "价格" },
  title: {
    en: "Air-cond gas prices in Malaysia 2026 — and why a top-up is not always the fix",
    ms: "Harga gas aircond Malaysia 2026 — dan kenapa tambah gas bukan selalu penyelesaiannya",
    zh: "2026 马来西亚冷媒价格 —— 以及为什么「加气」不等于修好",
  },
  excerpt: {
    en: "R32, R410A and R22 cost different amounts for good reasons. Here is what a top-up should include, what it should cost, and the warning sign that you are buying gas twice.",
    ms: "R32, R410A dan R22 berbeza harga atas sebab yang munasabah. Ini yang patut termasuk dalam tambah gas, berapa harganya, dan tanda anda membeli gas dua kali.",
    zh: "R32、R410A、R22 价格不同是有理由的。这是加气应该包含什么、该多少钱，以及「买两次冷媒」的警号。",
  },
  date: "2026-11-30",
  readingMinutes: 4,
  image: {
    src: "/blog/aircond-gas-price-malaysia-2026.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "Refrigerant cylinders in different colours connected to a charging manifold beside an outdoor unit",
      ms: "Silinder refrigeran pelbagai warna disambung ke manifold pengecasan di sebelah unit luar",
      zh: "不同颜色的冷媒钢瓶接在充注表组上，旁边是室外机",
    },
  },
  body: {
    en: [
      {
        heading: "Three gases, three prices — and only one of them is still being fitted",
        paragraphs: [
          "R22 is the old gas. It is being phased out worldwide because it damages the ozone layer, and in Malaysia it is now mostly found in machines installed before about 2015. It is still available, but it is no longer cheap and the price moves with the phase-out schedule, not with the shop.",
          "R410A replaced it for most of the 2010s. It works at a higher pressure than R22 and needs different oil, so the two cannot be mixed. R32 is what almost every new household unit uses today — a single-component gas that is more efficient and carries a lower global warming potential than R410A.",
          "That is why the price of a top-up depends first on which gas your machine uses. A quote that does not name the gas is not a quote.",
        ],
      },
      {
        heading: "What we charge for a top-up",
        paragraphs: [
          "For a standard wall-mounted 1.0–1.5 HP unit on R32, a top-up is RM130, and it includes a leak test before any gas goes in and a recharge to the correct pressure afterwards. That is the price whether the unit takes a small amount or a full charge, because the work — finding out how much is missing and why — is the same.",
          "R410A and R22 are priced separately on the day, because the gas itself costs differently and the price of R22 in particular moves. Ask for the figure before the visit, not after.",
        ],
      },
      {
        heading: "The warning sign: gas with no leak check",
        paragraphs: [
          "A sealed system does not consume refrigerant. If it is low, gas has physically escaped, and it will escape again. A top-up without a leak test is therefore not a repair — it is a scheduled repeat visit, and you pay for both.",
          "The honest sequence is: pressure test or nitrogen test to find the leak, repair the joint or the coil, vacuum the system, then charge to weight. Anything short of that is buying weeks.",
        ],
      },
      {
        heading: "Charging by weight, not by feel",
        paragraphs: [
          "\"Tambah sikit, rasa cukup\" — a little gas, by feel — is how systems end up overcharged. Overcharging raises the head pressure, the compressor runs hotter, cooling drops and the unit eventually trips. It is worse than being slightly under.",
          "The correct method uses the nameplate charge plus the pipe length, or subcooling and superheat measured with gauges. It takes longer. It is also the only way to know the machine is right rather than merely running.",
        ],
      },
      {
        heading: "Why some units need gas every year and others never do",
        paragraphs: [
          "A unit that has never been opened should not lose gas at all. If yours needs topping up every twelve months, the leak is small and slow — often a flare joint behind the indoor unit, or a corroded section of pipe where it passes through a wall.",
          "Small leaks are worth finding. A slow leak costs you a top-up a year, and it also pulls in moisture every time the system is opened without a proper vacuum. After a few years of that, the failure is no longer a joint — it is the compressor.",
        ],
      },
      {
        heading: "The questions that keep the price honest",
        paragraphs: [
          "Ask: which gas, how many grams, was the system leak-tested, was it vacuumed, and what is the pressure now. A technician who did the job properly can answer all four from the invoice.",
          "And if a unit is more than ten years old, on R22, and needs gas every few months, put the money towards a replacement instead. R22 will keep getting more expensive, and the machine is already at the end of its life.",
        ],
      },
    ],
    ms: [
      {
        heading: "Tiga gas, tiga harga — dan hanya satu masih dipasang pada unit baharu",
        paragraphs: [
          "R22 ialah gas lama. Ia sedang dihapuskan di seluruh dunia kerana merosakkan lapisan ozon, dan di Malaysia ia kini kebanyakannya ada pada mesin yang dipasang sebelum sekitar 2015. Ia masih ada, tetapi tidak lagi murah dan harganya bergerak mengikut jadual penghapusan, bukan mengikut kedai.",
          "R410A menggantikannya sepanjang tahun 2010-an. Ia beroperasi pada tekanan lebih tinggi daripada R22 dan memerlukan minyak berbeza, jadi kedua-duanya tidak boleh dicampur. R32 ialah gas yang digunakan hampir semua unit rumah baharu hari ini — gas komponen tunggal yang lebih cekap dan mempunyai potensi pemanasan global lebih rendah daripada R410A.",
          "Sebab itulah harga tambah gas bergantung dahulu pada gas yang digunakan mesin anda. Sebut harga yang tidak menyebut jenis gas bukan sebut harga.",
        ],
      },
      {
        heading: "Kadar yang kami kenakan untuk tambah gas",
        paragraphs: [
          "Bagi unit dinding standard 1.0–1.5 HP menggunakan R32, tambah gas ialah RM130, termasuk ujian kebocoran sebelum gas dimasukkan dan pengisian semula ke tekanan betul selepasnya. Harga itu sama sama ada unit mengambil sedikit atau penuh, kerana kerjanya — mengetahui berapa banyak hilang dan mengapa — adalah sama.",
          "R410A dan R22 dinilai berasingan pada hari itu, kerana harga gasnya berbeza dan harga R22 khususnya bergerak. Minta angka sebelum lawatan, bukan selepas.",
        ],
      },
      {
        heading: "Tanda bahaya: gas tanpa ujian kebocoran",
        paragraphs: [
          "Sistem tertutup tidak memakan refrigeran. Jika ia rendah, gas telah keluar secara fizikal, dan ia akan keluar lagi. Tambah gas tanpa ujian kebocoran bukan pembaikan — ia lawatan berulang yang sudah dijadualkan, dan anda membayar untuk kedua-duanya.",
          "Urutan jujur ialah: ujian tekanan atau nitrogen untuk mencari kebocoran, baiki sambungan atau gegelung, vakum sistem, kemudian isi mengikut berat. Apa-apa yang kurang daripada itu ialah membeli beberapa minggu.",
        ],
      },
      {
        heading: "Isi mengikut berat, bukan mengikut rasa",
        paragraphs: [
          "\"Tambah sikit, rasa cukup\" ialah cara sistem berakhir dengan gas berlebihan. Gas berlebihan menaikkan tekanan kepala, kompressor berjalan lebih panas, penyejukan menurun dan unit akhirnya terhenti. Ia lebih buruk daripada kekurangan sedikit.",
          "Kaedah betul menggunakan cas pada plat nama ditambah panjang paip, atau subcooling dan superheat diukur dengan tolok. Ia mengambil masa lebih lama. Ia juga satu-satunya cara untuk tahu mesin itu betul, bukan sekadar berjalan.",
        ],
      },
      {
        heading: "Kenapa sesetengah unit perlu gas setiap tahun, yang lain tidak pernah",
        paragraphs: [
          "Unit yang tidak pernah dibuka sepatutnya tidak kehilangan gas sama sekali. Jika unit anda perlu ditambah setiap dua belas bulan, kebocorannya kecil dan perlahan — selalunya sambungan flare di belakang unit dalaman, atau bahagian paip yang berkarat di tempat ia menembusi dinding.",
          "Kebocoran kecil wajar dicari. Kebocoran perlahan menelan kos satu tambah gas setahun, dan ia juga menyedut kelembapan setiap kali sistem dibuka tanpa vakum yang betul. Selepas beberapa tahun, kegagalan bukan lagi pada sambungan — ia pada kompressor.",
        ],
      },
      {
        heading: "Soalan yang memastikan harga kekal jujur",
        paragraphs: [
          "Tanya: gas apa, berapa gram, sistem diuji kebocoran ke tidak, divakum ke tidak, dan apa tekanan sekarang. Juruteknik yang buat kerja dengan betul boleh menjawab keempat-empatnya daripada invois.",
          "Dan jika unit lebih sepuluh tahun, menggunakan R22, dan perlu gas setiap beberapa bulan, gunakan wang itu untuk penggantian. R22 akan terus menjadi lebih mahal, dan mesin itu sudah di penghujung usianya.",
        ],
      },
    ],
    zh: [
      {
        heading: "三种冷媒、三个价 —— 而且只有一种还装在新机上",
        paragraphs: [
          "R22 是旧冷媒。它破坏臭氧层，全球都在淘汰；在马来西亚，如今多半只出现在 2015 年前装的机器里。它还买得到，但已经便宜不了，价格跟着淘汰时间表走，不跟着店家走。",
          "R410A 在 2010 年代接手了大部分市场。它的运行压力比 R22 高，用的冷冻油也不同，两者不能混。R32 是今天几乎所有新家用机在用的 —— 单一成分，效率更高，全球暖化潜势也比 R410A 低。",
          "所以加气的价钱，第一取决于您的机器用哪种冷媒。一份不写冷媒种类的报价，不算报价。",
        ],
      },
      {
        heading: "我们加气的收费",
        paragraphs: [
          "标准 1.0–1.5 匹壁挂机、用 R32：加气 RM130，包含加气前的检漏和加完后的压力校正。机型吃多吃少都是这个价 —— 因为真正的工作是查清楚少了多少、为什么少。",
          "R410A 与 R22 当天另行报价，因为冷媒本身的成本不同，R22 尤其会波动。请在上门前问清数字，不是做完才问。",
        ],
      },
      {
        heading: "警号：只加气，不查漏",
        paragraphs: [
          "密闭系统不会「用掉」冷媒。压力低，就代表气真的漏出去了，而且还会再漏。不查漏的加气不是维修 —— 是替您预约了下一次上门，两次都由您付。",
          "诚实的顺序是：打压或氮气检漏 → 修接头或盘管 → 抽真空 → 按重量充填。少了任何一步，买到的只是几个星期。",
        ],
      },
      {
        heading: "按重量充，不是凭手感",
        paragraphs: [
          "「加一点，觉得够了」—— 凭手感加气，是系统被充过量的根源。过量会让高压升高、压缩机更烫、制冷更差，最后跳机。它比略少更糟。",
          "正确做法是按铭牌充填量加管长计算，或者用表量过冷度、过热度。这要多花时间，也是唯一能确认机器「对」而不只是「会转」的办法。",
        ],
      },
      {
        heading: "为什么有的机器年年要加，有的从来不用",
        paragraphs: [
          "从没拆开过的机器，本来就不该漏。如果您每十二个月就要加一次，那是一个又小又慢的漏点 —— 常在室内机背后的喇叭口接头，或穿墙那段生锈的铜管。",
          "小漏值得找。慢漏一年吃掉一次加气钱，而且每次不抽真空就开机，都会把水气吸进系统。几年下来，坏掉的就不再是接头，是压缩机。",
        ],
      },
      {
        heading: "让价格保持诚实的几个问题",
        paragraphs: [
          "问：哪种冷媒、几克、检漏了没有、抽真空了没有、现在的压力是多少。做得规矩的师傅，四题都能从单子上答出来。",
          "如果机器十年以上、用 R22、几个月就要加一次气 —— 把那笔钱留给换机。R22 只会越来越贵，而那台机器已经走到寿命尽头。",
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
