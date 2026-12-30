import type { BlogPost } from "@/lib/content/types";

/**
 * Price guide — how to line up three quotations.
 *
 * Deliberately not a "how to haggle" post. It teaches the reader which part of
 * a quotation to compare: the row, the band, the definition of the job, and the
 * exclusions. Every figure is a published row.
 */
const post: BlogPost = {
  slug: "aircond-three-quotes-compared",
  categoryKey: "pricing",
  category: { en: "Pricing", ms: "Harga", zh: "价格" },
  title: {
    en: "Three quotes for the same air-cond job: which difference actually matters",
    ms: "Tiga sebut harga untuk kerja aircond yang sama: perbezaan mana yang benar-benar penting",
    zh: "同一台空调的三份报价：哪一个差别才重要",
  },
  excerpt: {
    en: "RM 90, RM 140 and RM 190 for what sounds like the same service. In almost every case the cheapest quote is not cheaper — it is a smaller job. Here is the four-line comparison that settles it.",
    ms: "RM 90, RM 140 dan RM 190 untuk apa yang kedengaran seperti servis yang sama. Hampir selalu sebut harga termurah bukan lebih murah — ia kerja yang lebih kecil. Inilah perbandingan empat baris yang menyelesaikannya.",
    zh: "看起来同一个保养，RM 90、RM 140、RM 190。几乎每一次，最便宜那份都不是更便宜 —— 是活更小。用这四行去比。",
  },
  date: "2026-11-30",
  pricesChecked: "2026-11-30",
  readingMinutes: 6,
  image: {
    src: "/blog/aircond-three-quotes-compared.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "Three printed quotations laid side by side on a table with a pen, a calculator and a phone showing the same job",
      ms: "Tiga sebut harga bercetak diletakkan bersebelahan di atas meja bersama pen, kalkulator dan telefon yang menunjukkan kerja yang sama",
      zh: "桌上并排放着三份打印的报价单，旁边是笔、计算器和显示同一项工作的手机",
    },
  },
  body: {
    en: [
      {
        heading: "The same job, three prices",
        paragraphs: [
          "Three quotations arrive for a service on one wall-mounted unit in a bedroom. The figures are RM 90, RM 140 and RM 190. Two of the three will describe the job in almost identical words: clean the unit, check the gas, test the cooling.",
          "The price difference is almost never profit. It is the definition of the job: whether the coil is cleaned or only the filter, whether the drain is flushed, whether the outdoor unit is opened, whether the band was priced at all, and whether something has been quietly excluded that the visit will discover.",
          "So compare four lines, in this order: the row, the band, the definition, and the exclusions. The price sorts itself out after that — and sometimes the most expensive quote turns out to be the only one that is priced for the machine actually on the wall.",
        ],
      },
      {
        heading: "Line one: which row is it?",
        paragraphs: [
          "A normal service is not one price. It is RM 120 at 1.0–1.5 HP, RM 140 at 2.0–2.5 HP and RM 170 at 3.0–3.5 HP for a wall unit; RM 160 to RM 340 across five bands for a ceiling cassette; and RM 350 for a floor-standing unit at 3.0–5.0 HP.",
          "A chemical wash is a different row again: RM 160, RM 210 or RM 250 for a wall unit, RM 190 to RM 370 for a cassette. A chemical overhaul, which means the coil comes out and the unit is reassembled, is RM 640, RM 780 or RM 890 on a wall unit and RM 780 to RM 1,300 on a cassette.",
          "If a quotation says \"service RM 90\" and the unit is a 2.5 HP cassette, the quotation is not discounting a RM 200 row — it is describing something smaller than the row. That is the first thing to ask about, before the number.",
        ],
      },
      {
        heading: "Line two: was the band read, or assumed?",
        paragraphs: [
          "Capacity is stamped on the indoor unit's nameplate and printed on the box. It is the single input that moves a published price by RM 50, and it is the single input a phone quotation does not have.",
          "A quote given without the band is an average, and averages get corrected on the day. A quote that asks for the nameplate — or the model number, from which the band can be read — is one where the figure can hold.",
          "Watch for the same unit described as two different things: a 2.5 HP cassette quoted as a wall unit, or a 3.0 HP unit quoted at 1.5 HP because that is the price the customer mentioned first.",
        ],
      },
      {
        heading: "Line three: what does \"wash\" mean in this quote?",
        paragraphs: [
          "Three words get used for three different jobs, and the price gap between them is the largest on the list. A normal service cleans the filter, the blower and the drain and checks the running pressures. A chemical wash adds a coil clean with a coil-safe cleaner, with the tray and drain flushed. A chemical overhaul takes the coil out of the casing, cleans it properly, and reassembles — which is why it is three to four times the price of a wash.",
          "A unit that has never been washed and has a matted coil behind the filter will not be fixed by a wash. The mat is compacted dust and biofilm that water does not lift; that is the job the overhaul row exists for.",
          "So when one quote says wash and another says overhaul, they are not competing. Compare the quote to the condition of the coil: if you can see a grey mat through the grille, the RM 160 row is not the row you need.",
        ],
      },
      {
        heading: "Line four: what is excluded, and who finds out first?",
        paragraphs: [
          "Every honest quotation has a list of things it does not include. Ours does, on the service pages: refrigerant (RM 3 per PSI for R32 and R410A, RM 2.50 for R22), parts, electrical work and any piping or making good.",
          "A quotation with no exclusions looks cheaper until the visit. Then the gas is low, or the capacitor is swollen, or the drain has nowhere to go — and each of those is a published row: capacitor RM 180–230, drain pump fitted RM 350–550, leak detection RM 120 on top of a repair.",
          "The test is not whether exclusions exist; it is whether they were written down before you agreed. A quote that names none is not a quote that has none.",
        ],
        table: {
          head: ["What the quote says", "What it can hide", "The published row it should match"],
          rows: [
            ["\"Service RM 90\"", "A smaller job: filter and blower only, coil untouched", "Normal service RM 120–170 wall, RM 160–340 cassette"],
            ["\"Chemical wash RM 130\"", "Wash priced as a service, or a service priced as a wash", "Chemical wash RM 160–250 wall, RM 190–370 cassette"],
            ["\"Overhaul RM 500\"", "The coil never leaves the casing", "Chemical overhaul RM 640–890 wall, RM 780–1,300 cassette"],
            ["\"Gas included\"", "A top-up with no leak test, on a system that will leak again", "Gas RM 3 per PSI, only after detection at RM 120"],
            ["\"Parts extra\"", "A total that cannot be known until the unit is open", "Capacitor RM 180–230, fan motor RM 550–1,050"],
            ["\"Free quotation\"", "No definition of the job being quoted", "Diagnostic RM 120–180, absorbed if repaired on the visit"],
          ],
        },
      },
      {
        heading: "What the cheapest quote is usually buying",
        paragraphs: [
          "A RM 90 service on a cassette that the list prices at RM 200 is buying time: twenty minutes instead of forty-five, one technician instead of two, and no lift to the ceiling void. Sometimes that is honest — a well-maintained unit in a spare room needs less. The quote should say so.",
          "What it cannot be is the same job at half the row. The rows are built from the work: two people, a machine that has to be opened, a drain that has to be flushed, water that has to be caught and carried out.",
          "The same logic applies at the top. A quotation that stacks a wash, an overhaul and a diagnostic for a unit that needs the wash is not thorough — it is a seller who never asked what the unit needed, and priced everything to be safe. Paying more is not a virtue either.",
        ],
      },
      {
        heading: "How to make the three quotes comparable in one message",
        paragraphs: [
          "Send the same four things to all three: the nameplate capacity (or the model number), how many units, the unit type — wall, cassette, floor-standing — and a photograph of the coil through the grille with the cover open, or of the ceiling around a cassette.",
          "Then ask each one the same question: \"which row is this, and what is not included?\" A supplier who can name the row and list the exclusions is quoting. A supplier who cannot is estimating, and the estimate will be corrected on the day it matters.",
          "Finally, check the exclusions against the machine. A cassette in a ceiling void with no drain route needs a pump at RM 400 installed; a unit eight years unwashed needs the overhaul row, not the wash. The cheapest quote is the one that matches the row to the unit — which is sometimes the highest number on the table.",
        ],
      },
    ],
    ms: [
      {
        heading: "Kerja yang sama, tiga harga",
        paragraphs: [
          "Tiga sebut harga tiba untuk servis satu unit dinding di bilik tidur. Angkanya RM 90, RM 140 dan RM 190. Dua daripada tiga akan menerangkan kerja itu dengan kata-kata hampir serupa: cuci unit, periksa gas, uji penyejukan.",
          "Perbezaan harga hampir tidak pernah keuntungan. Ia takrif kerja itu: sama ada gegelung dicuci atau hanya penapis, sama ada saliran dibilas, sama ada unit luar dibuka, sama ada jalur dihargakan langsung, dan sama ada sesuatu telah dikecualikan secara senyap yang akan ditemui semasa lawatan.",
          "Jadi bandingkan empat baris, mengikut urutan ini: baris, jalur, takrif, dan pengecualian. Harga akan menyelesaikan dirinya selepas itu — dan kadangkala sebut harga termahal ternyata satu-satunya yang dihargakan untuk mesin yang benar-benar tergantung di dinding itu.",
        ],
      },
      {
        heading: "Baris satu: baris yang mana?",
        paragraphs: [
          "Servis biasa bukan satu harga. Ia RM 120 pada 1.0–1.5 HP, RM 140 pada 2.0–2.5 HP dan RM 170 pada 3.0–3.5 HP untuk unit dinding; RM 160 hingga RM 340 merentas lima jalur untuk cassette siling; dan RM 350 untuk unit berdiri lantai pada 3.0–5.0 HP.",
          "Cucian kimia ialah baris lain lagi: RM 160, RM 210 atau RM 250 untuk unit dinding, RM 190 hingga RM 370 untuk cassette. Baik pulih kimia, yang bermakna gegelung dikeluarkan dan unit dipasang semula, ialah RM 640, RM 780 atau RM 890 pada unit dinding dan RM 780 hingga RM 1,300 pada cassette.",
          "Jika sebut harga menyebut \"servis RM 90\" dan unit itu cassette 2.5 HP, sebut harga itu bukan memberi diskaun pada baris RM 200 — ia menerangkan sesuatu yang lebih kecil daripada baris itu. Itulah perkara pertama untuk ditanya, sebelum angkanya.",
        ],
      },
      {
        heading: "Baris dua: jalur dibaca, atau diandaikan?",
        paragraphs: [
          "Kapasiti tertera pada plat nama unit dalaman dan tercetak pada kotak. Ia satu-satunya input yang menggerakkan harga diterbitkan sebanyak RM 50, dan satu-satunya input yang tidak ada pada sebut harga melalui telefon.",
          "Sebut harga tanpa jalur ialah purata, dan purata dibetulkan pada hari kejadian. Sebut harga yang meminta plat nama — atau nombor model, yang jalurnya boleh dibaca — ialah sebut harga yang angkanya boleh bertahan.",
          "Perhatikan unit yang sama diterangkan sebagai dua perkara berbeza: cassette 2.5 HP disebut sebagai unit dinding, atau unit 3.0 HP disebut pada 1.5 HP kerana itulah harga yang pelanggan sebut dahulu.",
        ],
      },
      {
        heading: "Baris tiga: apa maksud \"cuci\" dalam sebut harga ini?",
        paragraphs: [
          "Tiga perkataan digunakan untuk tiga kerja berbeza, dan jurang harga antaranya yang terbesar dalam senarai. Servis biasa mencuci penapis, blower dan saliran serta memeriksa tekanan semasa beroperasi. Cucian kimia menambah cucian gegelung dengan pencuci selamat gegelung, bersama dulang dan saliran dibilas. Baik pulih kimia mengeluarkan gegelung daripada selongsong, mencucinya betul-betul, dan memasang semula — sebab itulah harganya tiga hingga empat kali cucian.",
          "Unit yang tidak pernah dicuci dan gegelungnya berlapik di belakang penapis tidak akan pulih dengan cucian. Lapisan itu ialah habuk padat dan biofilem yang tidak diangkat oleh air; itulah kerja yang baris baik pulih wujud untuknya.",
          "Jadi apabila satu sebut harga menyebut cuci dan satu lagi baik pulih, mereka tidak bersaing. Bandingkan sebut harga dengan keadaan gegelung: jika anda nampak lapisan kelabu melalui jeriji, baris RM 160 bukan baris yang anda perlukan.",
        ],
      },
      {
        heading: "Baris empat: apa yang dikecualikan, dan siapa tahu dahulu?",
        paragraphs: [
          "Setiap sebut harga jujur ada senarai perkara yang tidak termasuk. Kami ada, pada halaman servis: refrigeran (RM 3 per PSI untuk R32 dan R410A, RM 2.50 untuk R22), alat ganti, kerja elektrik dan apa-apa paip atau kerja membaiki semula.",
          "Sebut harga tanpa pengecualian kelihatan lebih murah sehingga lawatan. Kemudian gas rendah, atau kapasitor kembung, atau saliran tiada tempat pergi — dan setiap itu baris yang diterbitkan: kapasitor RM 180–230, pam saliran dipasang RM 350–550, pengesanan kebocoran RM 120 di atas pembaikan.",
          "Ujiannya bukan sama ada pengecualian wujud; tetapi sama ada ia ditulis sebelum anda bersetuju. Sebut harga yang tidak menyebut satu pun bukan sebut harga yang tiada satu pun.",
        ],
        table: {
          head: ["Apa kata sebut harga", "Apa yang boleh disembunyikan", "Baris diterbitkan yang sepatutnya sepadan"],
          rows: [
            ["\"Servis RM 90\"", "Kerja lebih kecil: penapis dan blower sahaja, gegelung tidak disentuh", "Servis biasa RM 120–170 dinding, RM 160–340 cassette"],
            ["\"Cucian kimia RM 130\"", "Cucian diharga sebagai servis, atau servis diharga sebagai cucian", "Cucian kimia RM 160–250 dinding, RM 190–370 cassette"],
            ["\"Baik pulih RM 500\"", "Gegelung tidak pernah keluar dari selongsong", "Baik pulih kimia RM 640–890 dinding, RM 780–1,300 cassette"],
            ["\"Gas termasuk\"", "Tambahan gas tanpa ujian kebocoran, pada sistem yang akan bocor lagi", "Gas RM 3 per PSI, hanya selepas pengesanan RM 120"],
            ["\"Alat ganti tambahan\"", "Jumlah yang tidak dapat diketahui sehingga unit dibuka", "Kapasitor RM 180–230, motor kipas RM 550–1,050"],
            ["\"Sebut harga percuma\"", "Tiada takrif kerja yang disebut harga", "Diagnostik RM 120–180, ditolak jika dibaiki pada lawatan itu"],
          ],
        },
      },
      {
        heading: "Apa yang biasanya dibeli oleh sebut harga termurah",
        paragraphs: [
          "Servis RM 90 pada cassette yang senarai harga RM 200 sedang membeli masa: dua puluh minit dan bukan empat puluh lima, seorang juruteknik dan bukan dua, dan tiada lif ke ruang siling. Kadangkala itu jujur — unit yang dijaga baik di bilik simpanan perlukan lebih sedikit. Sebut harga wajar menyatakannya.",
          "Apa yang ia tidak boleh jadi ialah kerja yang sama pada separuh baris. Baris dibina daripada kerjanya: dua orang, mesin yang perlu dibuka, saliran yang perlu dibilas, air yang perlu ditadah dan dibawa keluar.",
          "Logik yang sama di hujung yang lain. Sebut harga yang menimbun cucian, baik pulih dan diagnostik untuk unit yang hanya perlukan cucian bukan teliti — ia penjual yang tidak pernah bertanya apa yang unit itu perlukan, dan menghargakan semuanya supaya selamat. Membayar lebih juga bukan satu kelebihan.",
        ],
      },
      {
        heading: "Cara menjadikan tiga sebut harga setanding dalam satu mesej",
        paragraphs: [
          "Hantar empat perkara yang sama kepada ketiga-tiganya: kapasiti plat nama (atau nombor model), berapa unit, jenis unit — dinding, cassette, berdiri lantai — dan gambar gegelung melalui jeriji dengan penutup dibuka, atau siling di sekeliling cassette.",
          "Kemudian tanya setiap satu soalan yang sama: \"baris yang mana ini, dan apa yang tidak termasuk?\" Pembekal yang boleh menamakan baris dan menyenaraikan pengecualian sedang memberi sebut harga. Yang tidak boleh sedang menganggar, dan anggaran akan dibetulkan pada hari ia penting.",
          "Akhir sekali, semak pengecualian terhadap mesinnya. Cassette dalam ruang siling tanpa laluan saliran perlukan pam pada RM 400 dipasang; unit lapan tahun tidak dicuci perlukan baris baik pulih, bukan cucian. Sebut harga termurah ialah yang memadankan baris dengan unit — yang kadangkala angka tertinggi di atas meja.",
        ],
      },
    ],
    zh: [
      {
        heading: "同一个活，三个价钱",
        paragraphs: [
          "卧室里一台壁挂机的保养，来了三份报价：RM 90、RM 140、RM 190。其中两份会用几乎一样的话描述这个活：清洗机器、检查冷媒、测试制冷。",
          "价差几乎从来不是利润。差的是活的定义：盘管洗了还是只洗滤网、排水有没有冲、室外机开不开、有没有按档位报价、以及有没有悄悄排除掉一些上门后一定会发现的东西。",
          "所以按这个顺序比四行：哪一行、哪个档位、活怎么定义、排除了什么。价钱到这一步自己就清楚了 —— 有时候最贵那份，反而是唯一按墙上那台机器报的。",
        ],
      },
      {
        heading: "第一行：这是哪一行？",
        paragraphs: [
          "普通保养不是一个价。壁挂机 1.0–1.5 匹 RM 120、2.0–2.5 匹 RM 140、3.0–3.5 匹 RM 170；天花机五个档位 RM 160 到 RM 340；落地机 3.0–5.0 匹 RM 350。",
          "化学清洗是另一行：壁挂机 RM 160 / 210 / 250，天花机 RM 190 到 RM 370。化学大修 —— 盘管拆出来、洗完再装回去 —— 壁挂机 RM 640 / 780 / 890，天花机 RM 780 到 RM 1,300。",
          "如果报价写「保养 RM 90」，机器是 2.5 匹天花机，那不是把 RM 200 那一行打了折 —— 那是在描述一个比这一行更小的活。这是要问的第一件事，早于问数字。",
        ],
      },
      {
        heading: "第二行：档位是读出来的，还是猜的？",
        paragraphs: [
          "匹数打在内机铭牌上，也印在箱子上。它是唯一能把公布价格推动 RM 50 的输入，也是电话报价唯一拿不到的输入。",
          "不问档位给的价是平均值，平均值会在当天被修正。会要铭牌 —— 或者型号，型号能读出档位 —— 的报价，数字才立得住。",
          "要留意同一台机器被说成两样东西：2.5 匹天花机按壁挂机报，或者 3.0 匹按 1.5 匹报，只因为客户先说了那个价钱。",
        ],
      },
      {
        heading: "第三行：这份报价里的「清洗」是什么意思？",
        paragraphs: [
          "三个词被用作三种活，而它们之间的价差是整份价目上最大的。普通保养洗滤网、风轮和排水，并检查运行压力。化学清洗再加药洗盘管，连水盘和排水一起冲。化学大修把盘管从机壳里拆出来彻底洗，再装回 —— 所以它是清洗的三到四倍。",
          "从来没洗过、滤网后面盘管已经结成毡的那台，清洗救不回来。那层是压实的灰和生物膜，水冲不掉；大修那一行就是为它存在的。",
          "所以一份说清洗、另一份说大修时，它们不是在竞争。把报价对着盘管的实际状况看：透过格栅看得到灰毡，你要的就不是 RM 160 那一行。",
        ],
      },
      {
        heading: "第四行：排除了什么，谁先知道？",
        paragraphs: [
          "每一份诚实的报价都有一张「不含」清单。我们的写在服务页上：冷媒（R32、R410A 每 PSI RM 3，R22 RM 2.50）、零件、电的活、以及任何管道和修补。",
          "没有排除项的报价看起来更便宜，直到上门。然后冷媒不够、或者电容鼓了、或者排水无处可去 —— 每一项都是公布过的行：电容 RM 180–230、排水泵装好 RM 350–550、在维修之外再加 RM 120 测漏。",
          "要看的不是有没有排除项，而是它在您答应之前有没有写下来。一条都不提的报价，不等于一样都不缺。",
        ],
        table: {
          head: ["报价怎么写", "可能藏了什么", "应该对上的公布行"],
          rows: [
            ["「保养 RM 90」", "活更小：只洗滤网和风轮，盘管没动", "壁挂 RM 120–170，天花机 RM 160–340"],
            ["「化学清洗 RM 130」", "把清洗报成保养，或把保养报成清洗", "壁挂 RM 160–250，天花机 RM 190–370"],
            ["「大修 RM 500」", "盘管根本没拆出机壳", "壁挂 RM 640–890，天花机 RM 780–1,300"],
            ["「含冷媒」", "没测漏就加，系统还会再漏", "每 PSI RM 3，且只在 RM 120 测漏之后"],
            ["「零件另计」", "总额要拆开机器才知道", "电容 RM 180–230、风机马达 RM 550–1,050"],
            ["「免费报价」", "没定义到底报的是哪个活", "检查 RM 120–180，当天修好则抵扣"],
          ],
        },
      },
      {
        heading: "最便宜那份，通常买的是什么",
        paragraphs: [
          "价目上 RM 200 的天花机，报价 RM 90，买的是时间：二十分钟而不是四十五，一个人而不是两个，也不用爬进天花。有时这是诚实的 —— 备用房那台保养得好的机器，确实不需要那么多。报价应该说出来。",
          "但它不能是「同样的活、一半的价」。这些行是按活算出来的：两个人、一台要拆开的机器、一条要冲的排水、要接住并带走的水。",
          "另一头也一样。一台只需要清洗的机器，报价里叠了清洗、大修和检查，那不是周到 —— 那是卖家从没问过这台机器需要什么，索性全报上去求稳。多付钱也不是美德。",
        ],
      },
      {
        heading: "怎么用一条消息让三份报价可比",
        paragraphs: [
          "把同样的四样东西发给三家：铭牌匹数（或型号）、几台、机器类型 —— 壁挂、天花、落地 —— 加上一张打开外壳透过格栅拍的盘管照片，或者天花机周围的天花照片。",
          "然后问同一句话：「这是哪一行，不含什么？」能说出行、能列出不含项的是在报价；说不出的在估，而估价会在要紧的那天被修正。",
          "最后把「不含」对着机器核一遍。天花机装在天花里、排水没去处，就要 RM 400 的排水泵；八年没洗的机器要的是大修那一行，不是清洗。最便宜的那份，是把行和机器对上的那份 —— 有时它就是桌上最大的数。",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "Is the cheapest quote always the smallest job?",
        answer:
          "Almost always, when the unit is the same. A RM 90 service against a RM 200 cassette row is a shorter visit with fewer hands, not a discount on the same work. The exception is a well-maintained unit in light use — and a quote for that should say so.",
      },
      {
        question: "Should I get three quotes for a RM 120 service?",
        answer:
          "For one unit, probably not — ask for the row, the band and the exclusions in one message. Three quotes make sense when the job is large enough to be scoped differently: a house of four units, a cassette in a ceiling void, or a repair nobody has diagnosed yet.",
      },
      {
        question: "One quote includes gas and one does not. Which is right?",
        answer:
          "Neither until the system is tested. Gas is RM 3 per PSI for R32 and R410A and appears only when a system has lost charge, which means a leak — and a leak test is RM 120. A quote that includes gas without a test is charging for a symptom.",
      },
      {
        question: "Why is an overhaul three times a wash?",
        answer:
          "Because the coil comes out. A wash cleans it in place with the tray and drain flushed; an overhaul removes the coil from the casing, cleans it off the machine and reassembles — RM 640–890 for a wall unit against RM 160–250 for the wash. A matted coil needs the first, not the second.",
      },
      {
        question: "Do you price-match a lower quote?",
        answer:
          "We do not discount a row, because the row is the work. What we will do is tell you which row your unit actually needs — sometimes that is cheaper than the quote you were given, and sometimes the cheaper quote was for a job the unit no longer needs.",
      },
    ],
    ms: [
      {
        question: "Adakah sebut harga termurah sentiasa kerja terkecil?",
        answer:
          "Hampir selalu, apabila unitnya sama. Servis RM 90 berbanding baris cassette RM 200 ialah lawatan lebih singkat dengan tangan lebih sedikit, bukan diskaun pada kerja yang sama. Pengecualiannya unit yang dijaga baik dalam penggunaan ringan — dan sebut harga untuk itu wajar menyatakannya.",
      },
      {
        question: "Patutkah saya dapatkan tiga sebut harga untuk servis RM 120?",
        answer:
          "Untuk satu unit, mungkin tidak — minta baris, jalur dan pengecualian dalam satu mesej. Tiga sebut harga masuk akal apabila kerja cukup besar untuk ditakrifkan berbeza: rumah empat unit, cassette dalam ruang siling, atau pembaikan yang belum didiagnosis sesiapa.",
      },
      {
        question: "Satu sebut harga sertakan gas dan satu tidak. Mana betul?",
        answer:
          "Kedua-duanya belum betul sehingga sistem diuji. Gas ialah RM 3 per PSI untuk R32 dan R410A dan muncul hanya apabila sistem kehilangan cas, yang bermakna kebocoran — dan ujian kebocoran RM 120. Sebut harga yang menyertakan gas tanpa ujian sedang mengenakan bayaran untuk gejala.",
      },
      {
        question: "Mengapa baik pulih tiga kali harga cucian?",
        answer:
          "Kerana gegelungnya keluar. Cucian mencucinya di tempat dengan dulang dan saliran dibilas; baik pulih mengeluarkan gegelung daripada selongsong, mencucinya di luar mesin dan memasang semula — RM 640–890 untuk unit dinding berbanding RM 160–250 untuk cucian. Gegelung berlapis perlukan yang pertama, bukan yang kedua.",
      },
      {
        question: "Adakah anda menyamakan harga dengan sebut harga lebih rendah?",
        answer:
          "Kami tidak memberi diskaun pada sesuatu baris, kerana baris itu ialah kerjanya. Apa yang kami akan lakukan ialah memberitahu baris mana yang unit anda sebenarnya perlukan — kadangkala itu lebih murah daripada sebut harga yang anda terima, dan kadangkala sebut harga lebih murah itu untuk kerja yang unit itu tidak perlukan lagi.",
      },
    ],
    zh: [
      {
        question: "最便宜的报价，总是活最小吗？",
        answer:
          "同一台机器，几乎总是。天花机那一行是 RM 200，报价 RM 90，意味着更短的上门、更少的人手，不是同样的活打折。例外是使用很轻、保养很好的机器 —— 那种报价应该说明。",
      },
      {
        question: "RM 120 的保养也要问三家吗？",
        answer:
          "一台机器大概不用 —— 一条消息问清哪一行、哪个档位、不含什么就够了。活大到能有不同做法时才值得比三家：四台机器的房子、装在天花里的天花机、或者还没人诊断过的故障。",
      },
      {
        question: "一份含冷媒、一份不含，哪个对？",
        answer:
          "没测过之前两个都不对。R32、R410A 每 PSI RM 3，只有系统掉了冷媒量才会出现 —— 那意味着有漏，而测漏是 RM 120。没测就含冷媒的报价，是在为一个症状收钱。",
      },
      {
        question: "为什么大修是清洗的三倍？",
        answer:
          "因为盘管要拆出来。清洗是在原位洗，连水盘和排水一起冲；大修把盘管从机壳里取出、在机外洗净、再装回 —— 壁挂机 RM 640–890，清洗是 RM 160–250。结成毡的盘管要的是前者，不是后者。",
      },
      {
        question: "别人报得更低，你们会跟价吗？",
        answer:
          "我们不会给某一行动打折，因为那一行就是活。我们会做的是告诉你这台机器实际需要哪一行 —— 有时比你手上的报价便宜，有时那份更便宜的报价，做的是这台机器已经不需要的活。",
      },
    ],
  },
  related: {
    services: ["servicing", "chemicalWash", "repair"],
    problems: ["notCooling", "weakAirflow"],
    posts: ["aircond-service-price-malaysia-2026", "cheap-aircond-service-vouchers-and-ads", "aircond-invoice-extras-explained"],
  },
};

export default post;
