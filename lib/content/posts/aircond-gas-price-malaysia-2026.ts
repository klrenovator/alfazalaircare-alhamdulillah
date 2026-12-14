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
  pricesChecked: "2026-11-30",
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
          "Gas is charged per PSI actually used, not as a flat per-unit price: from RM 2.50 per PSI for R22, and from RM 3 per PSI for R32 and R410A. The leak test comes before any gas goes in, and the recharge is measured to the correct pressure afterwards. You pay for what the machine took, and the invoice shows the reading it started from.",
          "The per-PSI rate is fixed for each refrigerant, so the only variable is the amount your circuit needs — and that is a measurement, not an opinion. Ask for the starting pressure reading before the visit, not after.",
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
      {
        heading: "What each gas costs, by PSI",
        paragraphs: [
          "Horsepower matters because it decides how many grams the circuit holds. A 1.0HP wall unit is charged with roughly 600 to 800 grams; a 3.0HP cassette can hold three times that. Two machines can therefore take the same gas and pay different amounts, because they needed different amounts.",
          "That is why we bill per PSI used rather than quoting one figure per unit. R22 is the cheapest per PSI because it is the oldest refrigerant and the closest to phase-out; R32 and R410A sit one step above it.",
        ],
        table: {
          head: ["Gas", "Rate", "Basis"],
          rows: [
            ["R22 (older units)", "From RM 2.50", "per PSI used"],
            ["R410A (2010s units)", "From RM 3", "per PSI used"],
            ["R32 (current units)", "From RM 3", "per PSI used"],
          ],
        },
      },
      {
        heading: "How to tell you were sold gas you did not need",
        paragraphs: [
          "Running out of gas is the most common line in Malaysian air-cond repair, and sometimes it is true. The way to tell the difference is not to trust the gauge on the day — it is to check what was written down. A proper top-up leaves four pieces of evidence behind.",
        ],
        bullets: [
          "A pressure reading before the gas went in, written on the invoice, not just shown on a gauge.",
          "A leak test — soap bubbles, an electronic sniffer, or a nitrogen hold test — and where it was done.",
          "The weight or the number of grams added, not one shot or one kilo.",
          "The pressure after charging, and confirmation that the system was vacuumed if it had been opened.",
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
          "Gas dicaj per PSI yang benar-benar digunakan, bukan harga rata seunit: dari RM 2.50 per PSI untuk R22, dan dari RM 3 per PSI untuk R32 dan R410A. Ujian kebocoran dibuat sebelum gas dimasukkan, dan pengisian diukur ke tekanan betul selepasnya. Anda bayar untuk apa yang mesin ambil, dan invois menunjukkan bacaan permulaannya.",
          "Kadar per PSI tetap untuk setiap refrigeran, jadi satu-satunya pemboleh ubah ialah jumlah yang litar anda perlukan — dan itu ukuran, bukan pendapat. Minta bacaan tekanan permulaan sebelum lawatan, bukan selepas.",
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
      {
        heading: "Harga setiap gas, mengikut kuasa kuda",
        paragraphs: [
          "Kuasa kuda penting kerana ia menentukan berapa gram yang dimuatkan dalam litar. Unit dinding 1.0HP diisi kira-kira 600 hingga 800 gram; cassette 3.0HP boleh memuatkan tiga kali ganda. Jadi gas yang sama, dalam mesin lebih besar, ialah bil yang lebih besar — dan sebut harga yang memberi satu harga untuk gas tanpa melihat unit anda sebenarnya belum melihat unit anda.",
          "Sebab itu kami mengenakan bayaran per PSI yang digunakan dan bukan satu angka seunit. R22 paling murah per PSI kerana ia paling lama dan paling hampir dihapuskan; R32 dan R410A satu langkah di atasnya.",
        ],
        table: {
          head: ["Gas", "Kadar", "Asas"],
          rows: [
            ["R22 (unit lama)", "Dari RM 2.50", "per PSI digunakan"],
            ["R410A (unit era 2010-an)", "Dari RM 3", "per PSI digunakan"],
            ["R32 (unit terkini)", "Dari RM 3", "per PSI digunakan"],
          ],
        },
      },
      {
        heading: "Cara mengetahui anda dibeli gas yang tidak diperlukan",
        paragraphs: [
          "Gas habis ialah ayat paling biasa dalam pembaikan aircond di Malaysia, dan kadang-kadang ia betul. Cara membezakan bukan dengan mempercayai tolok pada hari itu — tetapi menyemak apa yang dicatatkan. Tambah gas yang betul meninggalkan empat bukti.",
        ],
        bullets: [
          "Bacaan tekanan sebelum gas dimasukkan, ditulis pada invois, bukan sekadar ditunjukkan pada tolok.",
          "Ujian kebocoran — buih sabun, pengesan elektronik, atau ujian tahan nitrogen — dan di mana ia dibuat.",
          "Berat atau bilangan gram yang ditambah, bukan satu tembakan atau satu kilo.",
          "Tekanan selepas pengisian, dan pengesahan sistem divakum jika ia telah dibuka.",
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
          "冷媒按实际使用的 PSI 计费，不是按台收固定价：R22 每 PSI 起价 RM 2.50，R32 与 R410A 每 PSI 起价 RM 3。加气前先做检漏，加完再按正确压力校正。机器实际用了多少就付多少，发票上会写明起始读数。",
          "每种冷媒的每 PSI 费率是固定的，唯一的变量是你的系统需要多少 —— 那是量出来的，不是讲出来的。请在动工前先要起始压力读数。",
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
      {
        heading: "各种冷媒的价差，按匹数看",
        paragraphs: [
          "匹数重要，因为它决定系统里装多少克。1.0 匹壁挂机大约 600 到 800 克；3.0 匹天花机可能是三倍。同一种冷媒，装进更大的机器，账单就更大 —— 而一句「加气多少钱」就给你一个价的报价，并没有看过你的机器。",
          "所以我们的计费方式是每 PSI，而不是每台一个固定价。R22 每 PSI 最便宜，因为它最老、最接近淘汰；R32 与 R410A 高一级。",
        ],
        table: {
          head: ["冷媒", "费率", "计费基础"],
          rows: [
            ["R22（旧机）", "起价 RM 2.50", "每 PSI"],
            ["R410A（2010 年代机）", "起价 RM 3", "每 PSI"],
            ["R32（现售机）", "起价 RM 3", "每 PSI"],
          ],
        },
      },
      {
        heading: "怎么判断你被加了不需要的冷媒",
        paragraphs: [
          "「没气了」是大马冷气维修里最常听到的一句话，有时它确实是真的。分辨真假，不是去信当天那个表针，而是看白纸黑字写了什么。一次正当的加气，会留下四样证据。",
        ],
        bullets: [
          "加气前的压力读数，写在单据上，而不只是拿表在你面前晃一下。",
          "做过的检漏 —— 肥皂水、电子检漏仪或氮气保压 —— 以及做在哪里。",
          "加了多少克或称重记录，而不是「一炮」「一公斤」。",
          "充注后的压力；若系统曾打开，还要有抽真空的确认。",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "Can you top up the gas without a leak test, if I insist?",
        answer: "We can, and we will write on the invoice that you asked for gas without a leak test. But the gas you paid for leaves through the same hole, usually within months, and the second visit costs the same as the first. The test is not an upsell; it is the difference between a repair and a delay.",
      },
      {
        question: "How long should a proper top-up take?",
        answer: "Forty-five minutes to an hour on a wall unit: fifteen minutes testing for leaks, ten vacuuming if the circuit was opened, and the rest charging to weight and confirming the pressures settle. A five-minute top-up did none of that.",
      },
      {
        question: "My unit runs on R22. Can it be converted to R32?",
        answer: "No. R32 and R22 need different oils and run at different pressures, so a conversion means replacing the indoor unit, the outdoor unit and the line set — that is a new system, not a gas change. Anyone offering a cheap R22-to-R32 conversion is offering a compressor failure with a warranty attached.",
      },
      {
        question: "Is the gas price quoted per kilogram or per unit?",
        answer:
          "Per kilogram, and the quantity is the point. A wall unit holds a known charge, so a top-up should be a stated weight at a stated rate. A price per unit with no weight in it cannot be checked, and usually is not meant to be.",
      },
      {
        question: "Does an R32 system cost more to top up than R22?",
        answer:
          "The gas itself is not the expensive part; the leak test and the recovery are. R32 works at higher pressure, so the joints and the vacuum have to be right, which is where the labour sits.",
      },
    ],
    ms: [
      {
        question: "Boleh tambah gas tanpa ujian kebocoran jika saya desak?",
        answer: "Boleh, dan kami akan tulis pada invois bahawa anda meminta gas tanpa ujian kebocoran. Tetapi gas yang anda bayar itu keluar melalui lubang yang sama, biasanya dalam beberapa bulan, dan lawatan kedua menelan kos yang sama seperti yang pertama. Ujian itu bukan jualan tambahan; ia perbezaan antara pembaikan dan penangguhan.",
      },
      {
        question: "Berapa lama tambah gas yang betul mengambil masa?",
        answer: "Empat puluh lima minit hingga sejam untuk unit dinding: lima belas minit menguji kebocoran, sepuluh minit memvakum jika litar dibuka, dan selebihnya mengisi mengikut berat serta memastikan tekanan stabil. Tambah gas lima minit tidak membuat satu pun daripada itu.",
      },
      {
        question: "Unit saya guna R22. Boleh ditukar kepada R32?",
        answer: "Tidak. R32 dan R22 menggunakan minyak berbeza dan beroperasi pada tekanan berbeza, jadi menukar bermaksud mengganti unit dalaman, unit luaran dan set paip — itu sistem baharu, bukan tukar gas. Sesiapa yang menawarkan penukaran R22 ke R32 dengan murah sedang menawarkan kegagalan kompressor berserta jaminan.",
      },
      {
        question: "Adakah harga gas disebut per kilogram atau per unit?",
        answer:
          "Per kilogram, dan kuantitinya yang penting. Unit dinding menyimpan isian yang diketahui, jadi tambahan sepatutnya berat yang dinyatakan pada kadar yang dinyatakan. Harga per unit tanpa berat tidak boleh disemak, dan biasanya memang tidak bertujuan untuk disemak.",
      },
      {
        question: "Adakah sistem R32 lebih mahal untuk ditambah berbanding R22?",
        answer:
          "Gasnya bukan bahagian yang mahal; ujian kebocoran dan pemulihan itulah kosnya. R32 beroperasi pada tekanan lebih tinggi, jadi sambungan dan vakum mesti betul, dan di situlah buruhnya.",
      },
    ],
    zh: [
      {
        question: "不做检漏直接加气可以吗？如果我坚持呢？",
        answer: "可以，我们会在单据上写明：客户要求不做检漏直接加气。但您付钱买的那点冷媒会从同一个洞再跑掉，通常几个月内，而第二次上门的钱和第一次一样。检漏不是推销；它是「修好」和「拖一拖」之间的差别。",
      },
      {
        question: "一次正规的加气要多久？",
        answer: "壁挂机四十五分钟到一小时：十五分钟检漏，若系统打开过再加十分钟抽真空，其余时间按重量充注并确认压力稳定。五分钟就搞定的加气，上面一件事都没做。",
      },
      {
        question: "我的机器用 R22，可以改成 R32 吗？",
        answer: "不行。R32 与 R22 用的油不同、运行压力也不同，所谓改等于把室内机、室外机和管路整套换掉 —— 那是新系统，不是换冷媒。谁用便宜价钱提供 R22 改 R32，就是在卖一次带保修的压缩机故障。",
      },
      {
        question: "冷媒是按公斤还是按台报价？",
        answer:
          "按公斤，重点是量。壁挂机的充注量是已知的，所以加注应该是「几公斤、什么单价」。不写重量的按台报价无法核对，通常也不打算让你核对。",
      },
      {
        question: "R32 系统加注比 R22 贵吗？",
        answer:
          "贵的不在气体本身，而在检漏和回收。R32 工作压力更高，接头和抽真空都不能马虎，工钱就出在这里。",
      },
    ],
  },
  related: {
    services: ["gasTopUp", "repair"],
    problems: ["notCooling", "freezing"],
  },
};

export default post;
