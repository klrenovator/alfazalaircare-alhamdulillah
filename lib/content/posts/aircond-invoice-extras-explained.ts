import type { BlogPost } from "@/lib/content/types";

/**
 * Price guide — the lines that sit outside a row.
 *
 * A published row prices a job. A job on a wall needs pipe, a bracket, power and
 * sometimes a pump, and those are priced separately. This is that list, so an
 * invoice total is never a surprise.
 */
const post: BlogPost = {
  slug: "aircond-invoice-extras-explained",
  categoryKey: "pricing",
  category: { en: "Pricing", ms: "Harga", zh: "价格" },
  title: {
    en: "What is not in the price: the five extras on an air-cond invoice",
    ms: "Apa yang tiada dalam harga: lima tambahan pada invois aircond",
    zh: "价格里没包含的：空调发票上的五项外加",
  },
  excerpt: {
    en: "Copper at RM 23–35 a foot, a bracket at RM 50 or RM 85, a plug point at RM 150, gas at RM 3 per PSI. Why a RM 420 installation can finish at RM 700 — and the rule that stops the total being a surprise.",
    ms: "Tembaga RM 23–35 sekaki, braket RM 50 atau RM 85, titik plag RM 150, gas RM 3 per PSI. Mengapa pemasangan RM 420 boleh berakhir pada RM 700 — dan peraturan yang menghalang jumlah itu menjadi kejutan.",
    zh: "铜管每尺 RM 23–35、支架 RM 50 或 RM 85、插座 RM 150、冷媒每 PSI RM 3。为什么 RM 420 的安装最后会到 RM 700 —— 以及让总额不再是意外的规矩。",
  },
  date: "2026-11-30",
  pricesChecked: "2026-11-30",
  readingMinutes: 6,
  image: {
    src: "/blog/aircond-invoice-extras-explained.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "Coils of insulated copper pipe, a white drain hose, pipe casing and a wall bracket laid out on a floor beside an installation",
      ms: "Gegelung paip tembaga bertebat, hos saliran putih, selongsong paip dan braket dinding disusun di lantai di sebelah kerja pemasangan",
      zh: "地面上摊着的保温铜管、白色排水管、管槽和墙架，旁边是安装现场",
    },
  },
  body: {
    en: [
      {
        heading: "A row prices a job; a job needs materials",
        paragraphs: [
          "Every figure on our list is the work: a service, a wash, an installation, a repair. What that work consumes — pipe, brackets, cable, gas — is on a second list, and it is quoted against what the room actually needs.",
          "That is not a hidden charge; it is the only honest way to price an installation, because a unit on the wall beside the outdoor position needs three metres of pipe and one across a long living room needs nine. A single price for both would either overcharge the first or lose money on the second.",
          "The rule we work to is that everything outside a row is quoted in writing before it happens. Nothing is added on the day without a price agreed first — that sentence is the whole point of this page.",
        ],
      },
      {
        heading: "Copper, casing and the drain",
        paragraphs: [
          "Copper pipe is priced by the foot and by band: RM 23 at 1.0–1.5 HP, RM 27 at 2.0–2.5 HP, RM 32 at 3.0–3.5 HP and RM 35 from 4.0 HP up. Casing to hide the run is RM 15 a foot, and the drain pipe is RM 7 a foot.",
          "A typical bedroom with the outdoor unit on the ledge outside the same wall uses about four to five metres — 13 to 16 feet. At 1.0–1.5 HP that is RM 300–370 of copper, RM 100–130 of drain, and casing if you want the run hidden.",
          "A run that crosses a room, drops a floor or goes around a balcony is where the number climbs, and it is also where a quotation with no site visit goes wrong. If a quotation gives you one all-in figure for installation without asking where the outdoor unit goes, the figure is an average and the invoice will not be.",
        ],
      },
      {
        heading: "The bracket, which is decided by the wall",
        paragraphs: [
          "A standard outdoor bracket is RM 50 a set and a heavy-duty one is RM 85. The difference is not cosmetic: a standard bracket on a concrete ledge is fine, and a heavy-duty one is what a long pipe run, a large outdoor unit or a wall that will not take anchors properly needs.",
          "A separate wall mounting bracket for the indoor unit is also RM 50 a set where the unit is not going straight onto a structural wall, or where the supplied bracket does not fit the pipe route.",
          "We decide this on sight, not on the phone, and we say which one before we fit it. A bracket is also the cheapest part of the whole installation and the one that decides whether the unit is still straight in five years.",
        ],
      },
      {
        heading: "Power, which is a separate trade",
        paragraphs: [
          "An additional plug point is RM 150. An isolator, where the unit needs one and there is not one, is RM 150–280. Both are electrical work and both are on our list as materials rather than as part of the installation row.",
          "If the position has no power at all, or the cable has to come from a distribution board in another room, that is work for a licensed electrician and it is priced by them. We will tell you what the unit needs — a 13 A point within reach of the indoor unit's flex — and we will not run a spur off a lighting circuit to save a day.",
          "This is the most common reason an installation takes two visits instead of one, and it is worth checking before the machine is delivered rather than after.",
        ],
      },
      {
        heading: "Gas is not a service, and a wash is not a top-up",
        paragraphs: [
          "Refrigerant is RM 3 per PSI for R32 and R410A and RM 2.50 per PSI for R22. It appears on an invoice when a system has lost charge — which means there is a leak, whether or not it has been found yet.",
          "It is not part of a service or a wash. A unit that is cooling does not need gas, and a unit that is not cooling is more often a blocked filter, a dirty coil or a failing capacitor than a shortage of refrigerant.",
          "If a quotation includes gas without a leak test, ask why. Leak detection is RM 120 and a minor copper repair starts at RM 180; topping up a leaking system is paying for the symptom twice.",
        ],
        table: {
          head: ["The line", "Published price", "When it appears"],
          rows: [
            ["Copper pipe, 1.0–1.5 HP", "RM 23 per ft", "Every new installation, by measured length"],
            ["Copper pipe, 2.0–2.5 HP", "RM 27 per ft", "By band, not by brand"],
            ["Copper pipe, 3.0–3.5 HP / 4.0 HP+", "RM 32 / RM 35 per ft", "Larger units, longer runs"],
            ["Copper pipe casing", "RM 15 per ft", "When the run is to be concealed"],
            ["Extra drain pipe", "RM 7 per ft", "When the drain has to travel"],
            ["Standard / heavy-duty bracket", "RM 50 / RM 85 per set", "Decided by the wall and the unit"],
            ["Additional plug point", "RM 150 per point", "When there is no power within reach"],
            ["Isolator", "RM 150–280", "When the position has no isolator"],
            ["Drain pump installation", "RM 400", "Cassette or a wall unit below the drain outlet"],
            ["Gas, R32 / R410A", "RM 3 per PSI", "Only after a leak test"],
            ["Gas, R22", "RM 2.50 per PSI", "Only on an R22 system"],
          ],
        },
      },
      {
        heading: "What never appears on our invoice",
        paragraphs: [
          "No travel surcharge, no admin fee, no \"service charge\" on top of a service. Those are not rows on our list, so they are not lines on an invoice — if a company cannot show you the row, the charge is theirs to justify, not yours to accept.",
          "No seasonal premium. February costs the same as July; what changes in a busy month is the wait for a slot, not the figure.",
          "No charge for the diagnosis when the repair happens on the same visit. It is RM 120, and it comes off the total when the fault is fixed then and there.",
          "And no part fitted without its price being on the quotation first. The extras above are quoted because they cannot be known until somebody looks; a part is quoted because we do not fit anything you have not agreed to.",
        ],
      },
      {
        heading: "How to get a total, not a starting price",
        paragraphs: [
          "Send four things and a firm figure is possible in one message: the number of units and their capacity, the building type, where the outdoor unit can go, and how far that is from where the indoor unit will hang. A photograph of the wall and the ledge answers the last two.",
          "Ask for the extras as separate lines. A quotation that lists installation, pipe, bracket and power separately is one where the total can be checked; a single all-in number hides which of them was assumed.",
          "And ask what happens if the run is longer than expected. The honest answer is a rate per foot and a measurement before drilling — which is what the rows above are for.",
        ],
      },
    ],
    ms: [
      {
        heading: "Satu baris menghargakan kerja; kerja memerlukan bahan",
        paragraphs: [
          "Setiap angka dalam senarai kami ialah kerjanya: servis, cucian, pemasangan, pembaikan. Apa yang kerja itu gunakan — paip, braket, kabel, gas — ada dalam senarai kedua, dan ia disebut mengikut apa yang bilik itu sebenarnya perlukan.",
          "Itu bukan caj tersembunyi; ia satu-satunya cara jujur untuk menghargakan pemasangan, kerana unit di dinding sebelah kedudukan luar perlukan tiga meter paip dan yang di seberang ruang tamu panjang perlukan sembilan. Satu harga untuk kedua-duanya sama ada mengenakan lebih pada yang pertama atau rugi pada yang kedua.",
          "Peraturan yang kami pegang ialah segala-galanya di luar sesuatu baris disebut secara bertulis sebelum ia berlaku. Tiada apa ditambah pada hari itu tanpa harga yang dipersetujui dahulu — ayat itulah tujuan seluruh halaman ini.",
        ],
      },
      {
        heading: "Tembaga, selongsong dan saliran",
        paragraphs: [
          "Paip tembaga dihargakan sekaki dan mengikut jalur: RM 23 pada 1.0–1.5 HP, RM 27 pada 2.0–2.5 HP, RM 32 pada 3.0–3.5 HP dan RM 35 dari 4.0 HP ke atas. Selongsong untuk menyembunyikan laluan ialah RM 15 sekaki, dan paip saliran RM 7 sekaki.",
          "Bilik tidur biasa dengan unit luar di birai luar dinding yang sama menggunakan kira-kira empat hingga lima meter — 13 hingga 16 kaki. Pada 1.0–1.5 HP itu RM 300–370 tembaga, RM 100–130 saliran, dan selongsong jika anda mahu laluan disembunyikan.",
          "Laluan yang melintasi bilik, turun satu tingkat atau mengelilingi balkoni di situlah angkanya naik, dan di situlah sebut harga tanpa tinjauan tapak tersasar. Jika sebut harga memberi satu angka all-in untuk pemasangan tanpa bertanya di mana unit luar akan diletakkan, angka itu purata dan invois tidak akan menjadi purata.",
        ],
      },
      {
        heading: "Braket, yang ditentukan oleh dinding",
        paragraphs: [
          "Braket luar standard RM 50 satu set dan tugas berat RM 85. Perbezaannya bukan kosmetik: braket standard pada birai konkrit memadai, dan tugas berat ialah apa yang diperlukan laluan paip panjang, unit luar besar atau dinding yang tidak menerima sauh dengan baik.",
          "Braket dinding berasingan untuk unit dalaman juga RM 50 satu set di mana unit tidak dipasang terus pada dinding struktur, atau di mana braket yang dibekalkan tidak sepadan dengan laluan paip.",
          "Kami menentukannya dengan melihat, bukan di telefon, dan kami sebut yang mana sebelum memasangnya. Braket juga bahagian termurah dalam seluruh pemasangan dan yang menentukan sama ada unit masih lurus dalam lima tahun.",
        ],
      },
      {
        heading: "Kuasa, yang merupakan perdagangan berasingan",
        paragraphs: [
          "Titik plag tambahan RM 150. Isolator, di mana unit memerlukannya dan tiada, ialah RM 150–280. Kedua-duanya kerja elektrik dan kedua-duanya ada dalam senarai kami sebagai bahan dan bukan sebahagian daripada baris pemasangan.",
          "Jika kedudukan itu tiada bekalan langsung, atau kabel perlu datang dari papan agihan di bilik lain, itu kerja juruelektrik berlesen dan dihargakan oleh mereka. Kami akan memberitahu apa yang unit perlukan — titik 13 A dalam jangkauan wayar unit dalaman — dan kami tidak akan menyambung dari litar lampu untuk menjimatkan sehari.",
          "Inilah sebab paling biasa pemasangan mengambil dua lawatan dan bukan satu, dan ia wajar diperiksa sebelum mesin dihantar dan bukan selepasnya.",
        ],
      },
      {
        heading: "Gas bukan servis, dan cucian bukan tambahan gas",
        paragraphs: [
          "Refrigeran ialah RM 3 per PSI untuk R32 dan R410A dan RM 2.50 per PSI untuk R22. Ia muncul pada invois apabila sistem kehilangan cas — bermakna ada kebocoran, sama ada ia telah ditemui atau belum.",
          "Ia bukan sebahagian daripada servis atau cucian. Unit yang menyejukkan tidak perlukan gas, dan unit yang tidak menyejukkan lebih kerap penapis tersumbat, gegelung kotor atau kapasitor yang hampir rosak daripada kekurangan refrigeran.",
          "Jika sebut harga menyertakan gas tanpa ujian kebocoran, tanya mengapa. Pengesanan kebocoran RM 120 dan pembaikan tembaga kecil bermula RM 180; menambah gas pada sistem yang bocor ialah membayar gejala itu dua kali.",
        ],
        table: {
          head: ["Baris", "Harga diterbitkan", "Bila ia muncul"],
          rows: [
            ["Paip tembaga, 1.0–1.5 HP", "RM 23 sekaki", "Setiap pemasangan baharu, mengikut panjang diukur"],
            ["Paip tembaga, 2.0–2.5 HP", "RM 27 sekaki", "Mengikut jalur, bukan jenama"],
            ["Paip tembaga, 3.0–3.5 HP / 4.0 HP+", "RM 32 / RM 35 sekaki", "Unit lebih besar, laluan lebih panjang"],
            ["Selongsong paip tembaga", "RM 15 sekaki", "Apabila laluan hendak disembunyikan"],
            ["Paip saliran tambahan", "RM 7 sekaki", "Apabila saliran perlu memanjang"],
            ["Braket standard / tugas berat", "RM 50 / RM 85 satu set", "Ditentukan oleh dinding dan unit"],
            ["Titik plag tambahan", "RM 150 satu titik", "Apabila tiada bekalan dalam jangkauan"],
            ["Isolator", "RM 150–280", "Apabila kedudukan tiada isolator"],
            ["Pemasangan pam saliran", "RM 400", "Cassette atau unit dinding di bawah alur keluar saliran"],
            ["Gas, R32 / R410A", "RM 3 per PSI", "Hanya selepas ujian kebocoran"],
            ["Gas, R22", "RM 2.50 per PSI", "Hanya pada sistem R22"],
          ],
        },
      },
      {
        heading: "Apa yang tidak pernah muncul pada invois kami",
        paragraphs: [
          "Tiada caj perjalanan, tiada fi pentadbiran, tiada \"caj perkhidmatan\" di atas sesuatu servis. Itu bukan baris dalam senarai kami, jadi ia bukan baris pada invois — jika sesebuah syarikat tidak dapat menunjukkan barisnya, caj itu tanggungjawab mereka untuk jelaskan, bukan anda untuk terima.",
          "Tiada premium bermusim. Februari sama harga dengan Julai; yang berubah pada bulan sibuk ialah masa menunggu slot, bukan angkanya.",
          "Tiada caj untuk diagnostik apabila pembaikan berlaku pada lawatan yang sama. Ia RM 120, dan ia ditolak daripada jumlah apabila kerosakan dibaiki serta-merta.",
          "Dan tiada bahagian dipasang tanpa harganya dalam sebut harga dahulu. Tambahan di atas disebut kerana ia tidak dapat diketahui sehingga seseorang melihat; bahagian disebut kerana kami tidak memasang apa-apa yang anda belum setujui.",
        ],
      },
      {
        heading: "Cara mendapatkan jumlah, bukan harga permulaan",
        paragraphs: [
          "Hantar empat perkara dan angka muktamad mungkin dalam satu mesej: bilangan unit dan kapasitinya, jenis bangunan, di mana unit luar boleh diletakkan, dan berapa jauh dari tempat unit dalaman akan digantung. Gambar dinding dan birai menjawab dua yang terakhir.",
          "Minta tambahan sebagai baris berasingan. Sebut harga yang menyenaraikan pemasangan, paip, braket dan kuasa secara berasingan ialah sebut harga yang jumlahnya boleh diperiksa; satu angka all-in menyembunyikan yang mana satu diandaikan.",
          "Dan tanya apa yang berlaku jika laluan lebih panjang daripada jangkaan. Jawapan jujurnya ialah kadar sekaki dan ukuran sebelum menggerudi — itulah kegunaan baris di atas.",
        ],
      },
    ],
    zh: [
      {
        heading: "一行是一个活，一个活要用材料",
        paragraphs: [
          "我们价目上的每个数字都是工：保养、清洗、安装、维修。这个活消耗的东西 —— 铜管、支架、电线、冷媒 —— 在第二份清单上，按房间实际需要来报。",
          "这不是藏起来的收费；这是给安装定价唯一诚实的办法，因为室外机就在同一面墙外的机器，三米管就够，而穿过长客厅的那台要九米。两者一个价，不是多收第一台，就是亏第二台。",
          "我们守的规矩是：一行之外的一切，都在发生之前书面报过。当天不加任何没有先谈好价钱的东西 —— 这句话就是这一整页的意义。",
        ],
      },
      {
        heading: "铜管、管槽与排水",
        paragraphs: [
          "铜管按尺、按档计价：1.0–1.5 匹每尺 RM 23、2.0–2.5 匹 RM 27、3.0–3.5 匹 RM 32、4.0 匹以上 RM 35。遮挡管路的管槽每尺 RM 15，排水管每尺 RM 7。",
          "一般卧室，室外机在同墙外的台子上，大约用四到五米 —— 13 到 16 尺。1.0–1.5 匹的档位下，铜管 RM 300–370、排水 RM 100–130，想藏管路再加管槽。",
          "要跨房间、下一层、或绕阳台，数字就从这里往上走，也是「没看现场就报价」出错的地方。如果一份报价没问室外机放哪儿，就给了安装一个总价，那个总价是平均值，而发票不会。",
        ],
      },
      {
        heading: "支架，由墙决定",
        paragraphs: [
          "室外标准支架一套 RM 50，重载 RM 85。差别不是外观：混凝土台子上标准支架够用；管路长、机器大、或者墙面吃不住膨胀螺丝时，才要用重载。",
          "室内机如果不在承重墙上、或者随机附的支架和管路走法对不上，另配的墙架也是一套 RM 50。",
          "这是看了现场才定的，不在电话里定，而且装之前会说用哪一种。支架是整个安装里最便宜的零件，却决定五年后机器还正不正。",
        ],
      },
      {
        heading: "电，是另一个行当",
        paragraphs: [
          "加一个插座 RM 150。需要隔离器而现场没有的，RM 150–280。两项都是电的活，在价目里属于材料，不属于安装那一行。",
          "如果位置完全没有电源，或者线要从另一个房间的配电箱拉过来，那是持牌电工的活，由他们定价。我们说清机器要什么 —— 一个 13 A 的插座、在室内机电源线够得到的位置 —— 我们不会为了省一天，从照明回路接一条出来。",
          "这是安装变成两次上门最常见的原因，而且该在机器送到之前查，不是之后。",
        ],
      },
      {
        heading: "冷媒不是保养，清洗也不是加气",
        paragraphs: [
          "冷媒 R32 与 R410A 每 PSI RM 3，R22 每 PSI RM 2.50。它出现在发票上，是因为系统掉了冷媒量 —— 意味着有漏，不管有没有找到。",
          "它不是保养或清洗的一部分。会冷的机器不缺气；不冷的机器，更常见的是滤网堵、盘管脏、或电容在坏，而不是冷媒不足。",
          "如果一份报价在没有测漏的情况下就含了加气，问为什么。测漏 RM 120，铜管小漏维修 RM 180 起；给一个在漏的系统加气，是把同一个症状付两次钱。",
        ],
        table: {
          head: ["这一行", "公布价格", "什么时候出现"],
          rows: [
            ["铜管 1.0–1.5 匹", "每尺 RM 23", "每次新安装，按实测长度"],
            ["铜管 2.0–2.5 匹", "每尺 RM 27", "按档位，不按品牌"],
            ["铜管 3.0–3.5 / 4.0 匹以上", "每尺 RM 32 / RM 35", "大机器、长管路"],
            ["铜管管槽", "每尺 RM 15", "要把管路藏起来时"],
            ["加长排水管", "每尺 RM 7", "排水要走远时"],
            ["标准 / 重载支架", "每套 RM 50 / RM 85", "由墙和机器决定"],
            ["加装插座", "每点 RM 150", "够不到电源时"],
            ["隔离器", "RM 150–280", "位置没有隔离器时"],
            ["排水泵安装", "RM 400", "天花机，或低于排水口的壁挂机"],
            ["冷媒 R32 / R410A", "每 PSI RM 3", "只在测漏之后"],
            ["冷媒 R22", "每 PSI RM 2.50", "只在 R22 系统上"],
          ],
        },
      },
      {
        heading: "我们发票上永远不会出现的",
        paragraphs: [
          "没有车马费、没有行政费、没有在保养之上再加的「服务费」。这些不在价目上，所以不会出现在发票上 —— 如果一家公司拿不出那一行，这笔钱该由他们解释，不该由您接受。",
          "没有季节加价。二月和七月同价；忙的月份变的是等档期的时间，不是数字。",
          "当天修好，检查费就不收。它是 RM 120，当场修好的话从总额里扣掉。",
          "没有哪一个零件会在报价之前装上去。上面这些外加，是因为不看现场没法知道；零件之所以要报，是因为没谈好的东西我们不装。",
        ],
      },
      {
        heading: "怎么拿到一个总额，而不是一个起价",
        paragraphs: [
          "发四样东西，一条消息就能给确定价：几台、多少匹、什么类型的楼、室外机能放哪儿、离室内机要挂的位置有多远。墙和台子的两张照片，就能回答后两项。",
          "要求把外加逐项列出来。安装、管路、支架、电源分开列的报价，总额是能复核的；一个总包价，则看不出它假设了哪一些。",
          "还要问：如果实际管路比预计长怎么办。诚实的答案是每尺单价，加上钻孔之前的实测 —— 上面那些行，就是为这个准备的。",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "Why is pipe not included in the installation price?",
        answer:
          "Because the length depends on the room, not on the job. A unit on the wall beside the outdoor position needs about four metres; one across a long room needs nine. Pipe is RM 23–35 a foot by band, measured and quoted before drilling.",
      },
      {
        question: "Is a heavy-duty bracket always better?",
        answer:
          "It is better where it is needed: long runs, large outdoor units, or a wall that will not take anchors well. On a concrete ledge with a short run, the standard bracket at RM 50 does the job and the heavy-duty one at RM 85 is money spent on nothing.",
      },
      {
        question: "Do you charge for travel or for a quotation?",
        answer:
          "No. There is no travel surcharge, no admin fee and no charge for a quotation on published work. The only paid visit is the diagnostic at RM 120, which comes off the repair if it is fixed on the same visit.",
      },
      {
        question: "The quotation includes gas. Should it?",
        answer:
          "Only if the system has been tested and found short of charge — which means a leak. Ask whether a leak test was done: leak detection is RM 120 and a minor copper repair starts at RM 180, and topping up a leaking system pays for the symptom twice.",
      },
      {
        question: "What if the electrician has to come separately?",
        answer:
          "Then the installation becomes two visits, and the electrical work is priced by the electrician. Tell us at quotation stage whether there is a 13 A point within reach — that one question is what keeps an installation to a single visit.",
      },
    ],
    ms: [
      {
        question: "Mengapa paip tidak termasuk dalam harga pemasangan?",
        answer:
          "Kerana panjangnya bergantung pada bilik, bukan pada kerja. Unit di dinding sebelah kedudukan luar perlukan kira-kira empat meter; yang di seberang bilik panjang perlukan sembilan. Paip ialah RM 23–35 sekaki mengikut jalur, diukur dan disebut sebelum menggerudi.",
      },
      {
        question: "Adakah braket tugas berat sentiasa lebih baik?",
        answer:
          "Ia lebih baik di tempat ia diperlukan: laluan panjang, unit luar besar, atau dinding yang tidak menerima sauh dengan baik. Pada birai konkrit dengan laluan pendek, braket standard RM 50 memadai dan yang tugas berat RM 85 ialah wang yang dibelanjakan pada tiada apa.",
      },
      {
        question: "Adakah anda mengenakan caj perjalanan atau untuk sebut harga?",
        answer:
          "Tidak. Tiada caj perjalanan, tiada fi pentadbiran dan tiada bayaran untuk sebut harga kerja yang diterbitkan. Satu-satunya lawatan berbayar ialah diagnostik RM 120, yang ditolak daripada pembaikan jika dibaiki pada lawatan yang sama.",
      },
      {
        question: "Sebut harga menyertakan gas. Patutkah?",
        answer:
          "Hanya jika sistem telah diuji dan didapati kekurangan cas — yang bermakna kebocoran. Tanya sama ada ujian kebocoran dibuat: pengesanan RM 120 dan pembaikan tembaga kecil bermula RM 180, dan menambah gas pada sistem bocor membayar gejala itu dua kali.",
      },
      {
        question: "Bagaimana jika juruelektrik perlu datang berasingan?",
        answer:
          "Maka pemasangan menjadi dua lawatan, dan kerja elektrik dihargakan oleh juruelektrik. Beritahu kami pada peringkat sebut harga sama ada ada titik 13 A dalam jangkauan — soalan itu sahaja yang mengekalkan pemasangan kepada satu lawatan.",
      },
    ],
    zh: [
      {
        question: "为什么铜管不含在安装价里？",
        answer:
          "因为长度取决于房间，不取决于活。室外机就在同墙外的机器，大约四米；穿过长房间的要九米。铜管按档位每尺 RM 23–35，钻孔前实测再报。",
      },
      {
        question: "重载支架是不是总是更好？",
        answer:
          "在该用的时候更好：管路长、室外机大、或者墙面吃不住膨胀螺丝。混凝土台子上、管路又短，RM 50 的标准支架就够，RM 85 的重载是白花的钱。",
      },
      {
        question: "车马费或报价要收费吗？",
        answer:
          "不收。没有车马费、没有行政费，公布价目上的活报价也不收费。唯一的付费上门是 RM 120 的检查，当天修好就从维修费里扣。",
      },
      {
        question: "报价里含加气，应该吗？",
        answer:
          "只有在测过、确实掉了冷媒量时才是 —— 那意味着有漏。问一句有没有测漏：测漏 RM 120、铜管小漏 RM 180 起；给在漏的系统加气，是把同一个症状付两次。",
      },
      {
        question: "如果电工要另外来一趟呢？",
        answer:
          "那安装就变成两次上门，电的活由电工定价。在报价阶段就告诉我们，13 A 插座在不在够得着的范围内 —— 就这一个问题，能决定安装是不是一次做完。",
      },
    ],
  },
  related: {
    services: ["installation", "repair"],
    problems: ["notCooling", "highBill"],
    posts: ["aircond-installation-cost-guide", "aircond-installation-checklist", "aircond-gas-price-malaysia-2026"],
  },
};

export default post;
