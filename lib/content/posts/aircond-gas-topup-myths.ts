import type { BlogPost } from "@/lib/content/types";

const post: BlogPost = {
  slug: "aircond-gas-topup-myths",
  categoryKey: "technical",
  category: { en: "Technical", ms: "Teknikal", zh: "技术" },
  title: {
    en: "Five things you have been told about air-cond gas that are not true",
    ms: "Lima perkara yang anda diberitahu tentang gas aircond yang tidak benar",
    zh: "关于空调冷媒，您被误导过的五件事",
  },
  excerpt: {
    en: "\"Gas runs out like petrol\" is the single most expensive myth in this trade. Here are five, what is actually true, and what it costs you to believe them.",
    ms: "\"Gas habis seperti petrol\" ialah mitos paling mahal dalam bidang ini. Ini lima daripadanya, apa yang sebenarnya benar, dan berapa kosnya untuk mempercayainya.",
    zh: "「冷媒像汽油一样会用完」是这个行业里最贵的一句假话。这是五条、真正的说法，以及相信它们要付多少钱。",
  },
  date: "2026-12-01",
  readingMinutes: 6,
  image: {
    src: "/blog/aircond-gas-topup-myths.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "Manifold gauges with blue and red hoses connected to an outdoor unit service valve",
      ms: "Tolok manifold dengan hos biru dan merah disambung ke injap servis unit luaran",
      zh: "蓝红两条软管的岐管压力表接在室外机检修阀上",
    },
  },
  body: {
    en: [
      {
        heading: "Myth one: gas runs out and needs topping up like fuel",
        paragraphs: [
          "This is the foundation myth, and everything else on this page follows from it. A split air-cond is a sealed circuit. The refrigerant is not consumed by operation — it circulates, changes state, and returns. A system that was charged correctly at installation should still hold that exact charge fifteen years later.",
          "So when a technician says your gas is low, the accurate statement is that your system has a leak. That is a different problem with a different fix, and topping up treats the symptom rather than the cause.",
          "Why does the myth persist? Because topping up works, briefly. The pressure reads correct, the unit cools, the customer is happy. Then the same gas leaks out over three to twelve months and the same call happens again.",
        ],
      },
      {
        heading: "Myth two: you should top up every year as maintenance",
        paragraphs: [
          "A unit that needs gas every year is a unit with an unrepaired leak. If a company schedules you for an annual top-up, they have made a leak into a subscription.",
          "The arithmetic is worth doing. Assume a top-up every year at a typical rate. Over five years that is five top-ups and still a leaking system, and the compressor has been running with progressively less refrigerant and less oil return for part of every year — which shortens its life.",
          "A leak test costs more than a top-up once. It costs less than five top-ups, and it ends the problem.",
        ],
      },
      {
        heading: "Myth three: adding gas makes the unit colder",
        paragraphs: [
          "Adding gas to a system that already has the correct charge makes it worse, not better. An overcharged system runs higher head pressure, draws more current, and cools less efficiently because the evaporator floods.",
          "This matters because 'top it up and see if it helps' is a common way to end a frustrating visit. If the technician did not measure the pressure first, an improvement you feel afterwards is as likely to be placebo as anything else.",
          "The correct charge is printed on the outdoor unit's rating plate, in grams or kilograms. It is a number, not a feeling. A system should be charged to that number by weight, with the whole charge recovered and weighed back in if there is any doubt.",
        ],
      },
      {
        heading: "Myth four: any gas will do",
        paragraphs: [
          "R22, R410A and R32 are not interchangeable. They operate at different pressures, and R22 systems use mineral oil while the other two use synthetic oil. Putting the wrong refrigerant into a system damages it, and mixing two of them damages it faster.",
          "R410A is a blend, which adds a wrinkle: because its components have different boiling points, a system that has leaked can have its remaining charge drift in composition. That is one reason a partial top-up on a leaking R410A system is worse practice than on a single-component refrigerant.",
          "Check the plate. If a technician cannot tell you which refrigerant your unit takes before quoting, that is information about the technician.",
        ],
      },
      {
        heading: "Myth five: gas is the expensive part, so let us save you money on it",
        paragraphs: [
          "Refrigerant is a modest line item. The expensive parts of an air-cond are the compressor and the inverter board, and the expensive labour is finding a leak in a pipe run inside a wall.",
          "This flips the incentive conversation. A company that sells you gas every year is selling the cheap thing repeatedly. A company that sells you a leak test is selling the expensive thing once. The second is more honest even though the invoice is larger on the day, and it is the one that leaves you with a working system in year three.",
          "Ask the direct question: if you add gas today, where did the old gas go? A technician who can answer that — with a leak test, a pressure reading held over time, or a specific joint — is doing the job. One who changes the subject is not.",
        ],
      },
      {
        heading: "What an honest gas conversation sounds like",
        paragraphs: [
          "It starts with a measurement and the ambient temperature, not a verdict. Pressure alone means little without knowing how hot the day is, because the correct pressure varies with ambient.",
          "It continues with a distinction: is the system undercharged, or is it performing badly for another reason that has nothing to do with gas? A dirty condenser, a failing capacitor, a blocked coil and an undersized unit all produce 'not cold' with perfectly correct gas pressure.",
          "And it ends with a plan, not a transaction. Either the system holds pressure and needs nothing, or it has a leak and there is a test to find it, or the leak is in a component and there is a price to replace it. A top-up should never be the first or only option offered.",
        ],
      },
      {
        heading: "What to say when you are told your gas is low",
        paragraphs: [
          "Say: show me the pressure reading and the ambient temperature. Then ask: is that low enough to mean a leak, or is it within range for today? A competent technician will have both numbers and will be comfortable explaining them.",
          "Then ask what happens if you do nothing. On a genuine slow leak, the honest answer is that performance degrades gradually and the compressor works harder — which is a reason to fix it, not a reason to panic today.",
          "What you should not accept is a top-up with no diagnosis and no record of the reading. That is not gas maintenance. It is a payment for a problem to come back.",
        ],
      },
    {
      heading: "Gas, or not gas: the test that decides",
      paragraphs: [
        "Every conversation about a top-up comes down to one question — is the system short of refrigerant, or is it short of airflow? This table is how the two are told apart, and none of it requires guessing.",
      ],
      table: {
        head: ["What you notice", "Gas is likely?", "The test that decides"],
        rows: [
          ["Weak cooling that has faded over months", "Possibly", "Pressure reading, plus a leak search at the joints"],
          ["Ice on the indoor coil, then a puddle", "Sometimes", "Airflow first — filter and coil — then pressure"],
          ["Cooling fine in the morning, poor at 3pm", "No", "Outdoor unit in sun, or a coil that cannot reject heat"],
          ["Hissing at the flare joints", "Yes", "Soap test or an electronic detector, then a pressure hold"],
          ["One room cold, another warm on one system", "Not usually", "Airflow balance and zone dampers, not gas"],
          ["Never topped up since installation, five years ago", "No", "A sealed system does not consume gas; leave it alone"],
        ],
      },
    },
    ],
    ms: [
      {
        heading: "Mitos satu: gas habis dan perlu ditambah seperti bahan bakar",
        paragraphs: [
          "Ini mitos asasnya, dan segala-gala di halaman ini mengikut daripadanya. Aircond split ialah litar tertutup. Refrigeran tidak digunakan oleh operasi — ia beredar, bertukar keadaan, dan kembali. Sistem yang diisi dengan betul semasa pemasangan sepatutnya masih memegang cas yang tepat itu lima belas tahun kemudian.",
          "Jadi apabila juruteknik berkata gas anda rendah, kenyataan yang tepat ialah sistem anda ada kebocoran. Itu masalah berbeza dengan penyelesaian berbeza, dan menambah gas merawat gejala bukan puncanya.",
          "Mengapa mitos ini kekal? Kerana menambah gas berkesan, sekejap. Tekanan terbaca betul, unit menyejukkan, pelanggan gembira. Kemudian gas yang sama bocor keluar dalam tiga hingga dua belas bulan dan panggilan yang sama berlaku lagi.",
        ],
      },
      {
        heading: "Mitos dua: anda patut tambah gas setiap tahun sebagai penyelenggaraan",
        paragraphs: [
          "Unit yang memerlukan gas setiap tahun ialah unit dengan kebocoran yang tidak dibaiki. Jika sesebuah syarikat menjadualkan anda untuk tambahan gas tahunan, mereka telah menjadikan kebocoran sebagai langganan.",
          "Aritmetiknya wajar dibuat. Andaikan satu tambahan gas setiap tahun pada kadar biasa. Dalam lima tahun itu lima tambahan dan masih sistem yang bocor, dan kompressor telah berjalan dengan refrigeran yang semakin berkurang dan pemulangan minyak yang kurang untuk sebahagian setiap tahun — yang memendekkan hayatnya.",
          "Ujian kebocoran berharga lebih daripada satu tambahan gas. Ia berharga kurang daripada lima tambahan, dan ia menamatkan masalahnya.",
        ],
      },
      {
        heading: "Mitos tiga: menambah gas membuat unit lebih sejuk",
        paragraphs: [
          "Menambah gas kepada sistem yang sudah mempunyai cas betul menjadikannya lebih buruk, bukan lebih baik. Sistem terlebih isi beroperasi pada tekanan kepala lebih tinggi, menarik arus lebih, dan menyejukkan dengan kurang cekap kerana penyejat dibanjiri.",
          "Ini penting kerana 'tambah gas dan lihat sama ada ia membantu' ialah cara biasa menamatkan lawatan yang mengecewakan. Jika juruteknik tidak mengukur tekanan terlebih dahulu, peningkatan yang anda rasa selepas itu sama mungkin dengan placebo seperti apa-apa lagi.",
          "Cas yang betul tercetak pada plat penarafan unit luaran, dalam gram atau kilogram. Ia angka, bukan perasaan. Sistem patut diisi kepada angka itu mengikut berat, dengan seluruh cas dipulihkan dan ditimbang semula jika ada keraguan.",
        ],
      },
      {
        heading: "Mitos empat: mana-mana gas boleh digunakan",
        paragraphs: [
          "R22, R410A dan R32 tidak boleh ditukar ganti. Ia beroperasi pada tekanan berbeza, dan sistem R22 menggunakan minyak mineral manakala dua yang lain menggunakan minyak sintetik. Memasukkan refrigeran yang salah ke dalam sistem merosakkannya, dan mencampurkan dua daripadanya merosakkannya lebih cepat.",
          "R410A ialah campuran, yang menambah kerutan: kerana komponennya mempunyai takat didih berbeza, sistem yang telah bocor boleh mengalami penyimpangan komposisi pada baki casnya. Itu satu sebab tambahan separa pada sistem R410A yang bocor lebih buruk amalannya berbanding refrigeran satu komponen.",
          "Periksa plat. Jika juruteknik tidak dapat memberitahu refrigeran mana yang unit anda gunakan sebelum menyebut harga, itu maklumat tentang juruteknik itu.",
        ],
      },
      {
        heading: "Mitos lima: gas bahagian yang mahal, jadi mari kita jimatkan wang anda padanya",
        paragraphs: [
          "Refrigeran ialah item kos yang sederhana. Bahagian mahal sesuatu aircond ialah kompressor dan papan inverter, dan buruh yang mahal ialah mencari kebocoran dalam laluan paip di dalam dinding.",
          "Ini membalikkan perbualan insentif. Syarikat yang menjual gas kepada anda setiap tahun sedang menjual barang murah berulang kali. Syarikat yang menjual ujian kebocoran kepada anda sedang menjual barang mahal sekali. Yang kedua lebih jujur walaupun bilnya lebih besar pada hari itu, dan itulah yang meninggalkan anda dengan sistem yang berfungsi pada tahun ketiga.",
          "Tanya soalan terus: jika anda menambah gas hari ini, ke mana gas lama pergi? Juruteknik yang boleh menjawabnya — dengan ujian kebocoran, bacaan tekanan yang ditahan sepanjang masa, atau sambungan tertentu — sedang melakukan kerja itu. Yang menukar tajuk perbualan tidak.",
        ],
      },
      {
        heading: "Rupa perbualan gas yang jujur",
        paragraphs: [
          "Ia bermula dengan pengukuran dan suhu persekitaran, bukan keputusan. Tekanan sahaja tidak bermakna banyak tanpa mengetahui betapa panasnya hari itu, kerana tekanan yang betul berbeza mengikut persekitaran.",
          "Ia berterusan dengan perbezaan: adakah sistem kurang cas, atau ia berprestasi teruk atas sebab lain yang tiada kaitan dengan gas? Kondenser kotor, kapasitor lemah, gegelung tersumbat dan unit kurang saiz semuanya menghasilkan 'tak sejuk' dengan tekanan gas yang betul sempurna.",
          "Dan ia berakhir dengan pelan, bukan transaksi. Sama ada sistem menahan tekanan dan tidak perlukan apa-apa, atau ia ada kebocoran dan ada ujian untuk mencarinya, atau kebocoran itu pada komponen dan ada harga untuk menggantikannya. Tambahan gas tidak sepatutnya menjadi pilihan pertama atau satu-satunya yang ditawarkan.",
        ],
      },
      {
        heading: "Apa yang perlu dikatakan apabila anda diberitahu gas anda rendah",
        paragraphs: [
          "Katakan: tunjukkan bacaan tekanan dan suhu persekitaran. Kemudian tanya: adakah itu cukup rendah untuk bermakna kebocoran, atau ia dalam julat untuk hari ini? Juruteknik yang cekap akan mempunyai kedua-dua angka dan selesa menjelaskannya.",
          "Kemudian tanya apa yang berlaku jika anda tidak melakukan apa-apa. Pada kebocoran perlahan yang tulen, jawapan jujur ialah prestasi merosot beransur-ansur dan kompressor bekerja lebih keras — yang menjadi sebab untuk membaikinya, bukan sebab untuk panik hari ini.",
          "Apa yang tidak patut anda terima ialah tambahan gas tanpa diagnosis dan tanpa rekod bacaan. Itu bukan penyelenggaraan gas. Itu bayaran untuk masalah yang akan kembali.",
        ],
      },
    {
      heading: "Gas, atau bukan gas: ujian yang menentukan",
      paragraphs: [
        "Setiap perbualan tentang tambah gas berakhir pada satu soalan — sistem kekurangan refrigeran, atau kekurangan aliran udara? Jadual ini cara membezakan keduanya, dan tiada satu pun memerlukan tekaan.",
      ],
      table: {
        head: ["Apa yang anda perasan", "Gas berkemungkinan?", "Ujian yang menentukan"],
        rows: [
          ["Penyejukan lemah yang merosot berbulan-bulan", "Mungkin", "Bacaan tekanan, ditambah carian kebocoran pada sambungan"],
          ["Ais pada gegelung dalaman, kemudian lopak", "Kadangkala", "Aliran udara dahulu — penapis dan gegelung — kemudian tekanan"],
          ["Sejuk baik pagi, lemah pada 3 petang", "Tidak", "Unit luaran di bawah matahari, atau gegelung yang tidak boleh menolak haba"],
          ["Desis pada sambungan flare", "Ya", "Ujian sabun atau pengesan elektronik, kemudian tahanan tekanan"],
          ["Satu bilik sejuk, satu lagi hangat pada satu sistem", "Biasanya tidak", "Imbangan aliran udara dan damper zon, bukan gas"],
          ["Tidak pernah ditambah sejak pemasangan, lima tahun lalu", "Tidak", "Sistem tertutup tidak menggunakan gas; biarkan"],
        ],
      },
    },
    ],
    zh: [
      {
        heading: "假话一：冷媒像汽油一样会用完，需要补",
        paragraphs: [
          "这是那条根基性的假话，这一页上其他所有说法都是从它派生出来的。分体空调是一个密闭回路。冷媒不会在运行中被消耗 —— 它循环、变相、再回来。安装时充注正确的系统，十五年后理论上还应该保持着那个精确的充注量。",
          "所以当技师说您的冷媒偏低，准确的表述是：您的系统漏了。那是另一个问题、另一种修法，而补气是治症状不治原因。",
          "这条假话为什么一直活着？因为补气有效 —— 短暂地有效。压力看着对了，机器凉了，客户满意了。然后同样的冷媒在三到十二个月里漏掉，同一通电话再来一遍。",
        ],
      },
      {
        heading: "假话二：每年补一次气，算是保养",
        paragraphs: [
          "每年都要加冷媒的机器，就是一台漏点没修的机器。如果一家公司把「年度补气」排进您的日程，他们是把一个漏点做成了订阅制。",
          "这笔账值得算。假设每年补一次，按常见价。五年就是五次补气，系统还在漏；而且压缩机每年都有一段时间在冷媒逐渐偏少、回油不足的状态下运转 —— 那会缩短它的寿命。",
          "查一次漏比补一次气贵。但它比补五次便宜，而且它把问题结束掉。",
        ],
      },
      {
        heading: "假话三：加了冷媒会更冷",
        paragraphs: [
          "给一台充注量本来正确的系统加冷媒，只会更糟，不会更好。过量充注的系统排气压力更高、电流更大、制冷效率更低，因为蒸发器被淹了。",
          "这一点很重要，因为「先补一下看看」是结束一次尴尬上门的常用办法。如果技师事先没测压力，您事后感觉到的那点改善，跟安慰剂的可能性一样大。",
          "正确充注量印在室外机铭牌上，以克或公斤计。那是一个数字，不是一种感觉。系统应该按那个数字称重充注；有任何疑问，就把全部冷媒回收、称重、再按量装回。",
        ],
      },
      {
        heading: "假话四：随便哪种冷媒都行",
        paragraphs: [
          "R22、R410A、R32 不能互换。它们的工作压力不同，R22 系统用矿物油，另外两种用合成油。把错的冷媒装进系统会损伤它，把两种混在一起损伤得更快。",
          "R410A 是混合物，这让问题更绕一层：因为各组分沸点不同，漏过气的系统，剩余冷媒的组成会发生偏移。这就是为什么在会漏的 R410A 系统上做部分补气，比在单一成分冷媒上更不靠谱。",
          "看铭牌。如果技师在报价前说不清您的机器用哪种冷媒，那就是关于这个技师的信息。",
        ],
      },
      {
        heading: "假话五：冷媒才是贵的，所以我们帮您省这笔钱",
        paragraphs: [
          "冷媒只是一项不大的成本。空调上真正贵的是压缩机和变频板，真正贵的工时是在墙里的那一段管子上找一个漏点。",
          "这就把利益那场对话翻转了。每年卖您冷媒的公司，是在反复卖那件便宜的东西。卖您一次查漏的公司，是在卖那件贵的东西，只卖一次。后者更诚实 —— 哪怕当天那张发票更大 —— 也正是它让您在第三年还拥有一台能用的机器。",
          "直接问一句：如果您今天加气，那原来那些气去哪了？能回答这个问题的技师 —— 用一次查漏、一段时间的保压读数、或者某个具体的接头 —— 是在干活。转移话题的不是。",
        ],
      },
      {
        heading: "一场诚实的冷媒对话长什么样",
        paragraphs: [
          "它从一次测量和环境温度开始，而不是一个判决。光有压力说明不了什么 —— 因为正确压力随环境温度变化，您得知道那天有多热。",
          "它接着要做一个区分：是系统缺冷媒，还是它因为跟冷媒毫无关系的别的原因表现不佳？冷凝器脏、电容衰弱、盘管堵塞、匹数配小 —— 这四样都能在冷媒压力完全正常的情况下做出「不冷」。",
          "它最后给出的是一个方案，不是一次交易。要么系统保得住压、什么都不需要；要么它有漏点、有一项检测去找它；要么漏点在某个部件上、有一个换新的价钱。补气不该是被提出的第一个选项，更不该是唯一选项。",
        ],
      },
      {
        heading: "被告知冷媒偏低时，该说什么",
        paragraphs: [
          "说：把压力读数和环境温度给我看。然后问：这个低到足以说明有漏点吗，还是在今天这个温度的正常范围内？有能力的技师两个数字都有，而且解释得从容。",
          "然后问：如果我什么都不做会怎样。面对一个真实的慢漏，老实的答案是性能会逐渐下降、压缩机更费劲 —— 那是一个该修它的理由，不是一个今天该慌的理由。",
          "您不该接受的，是一次没有诊断、没有读数的补气。那不是冷媒保养，那是为一颗迟早回来的问题先付一笔钱。",
        ],
      },
    {
      heading: "是缺气，还是不是：决定性的那个测试",
      paragraphs: [
        "每一场关于「加气」的对话，最后都落到同一个问题：系统缺的是冷媒，还是缺风？这张表就是分辨两者的方法，全程不需要猜。",
      ],
      table: {
        head: ["你注意到的", "可能缺气吗", "决定性的测试"],
        rows: [
          ["制冷慢慢变弱，几个月越来越差", "有可能", "测压力，同时在接头处查漏"],
          ["室内盘管结冰，然后化成一汪水", "有时是", "先查风量（滤网和盘管），再测压力"],
          ["早上够冷，下午三点不行", "不是", "室外机被晒，或者盘管排不出热"],
          ["喇叭口接头有嘶声", "是", "皂液或电子检漏，再做保压"],
          ["同一套系统，一间冷一间温", "通常不是", "查风量平衡和分区风阀，不是加气"],
          ["装好五年，从没加过气", "不是", "封闭系统不「消耗」冷媒，别动它"],
        ],
      },
    },
    ],
  },
  related: {
    services: ["gasTopUp", "repair"],
    problems: ["notCooling"],
    posts: ["aircond-gas-leak-check", "aircond-gas-price-malaysia-2026", "aircond-not-cold-after-service"],
  },
faqs: {
  en: [
    {
      question: "If the system is sealed, why does anyone ever need gas?",
      answer: "Because a sealed system can still lose it: a flare that was never tight, a pinhole in a coil, vibration wearing a joint. The gas did not get used up — it escaped. That is why a top-up without a leak search is a payment on account for next year.",
    },
    {
      question: "How can I tell whether the gas was actually low?",
      answer: "Ask for the pressure before and after, written down, and the ambient temperature at the time. A reading without those two numbers is not evidence, and a workshop that will not write them is asking you to take the whole story on trust.",
    },
    {
      question: "Will a top-up make my bill go up or down?",
      answer: "Down, slightly, if the unit was genuinely undercharged — it runs shorter for the same cooling. If the unit was already correctly charged, a top-up changes nothing except the pressure, and overcharging is its own fault.",
    },
    {
      question: "Is it true that gas needs topping up every year?",
      answer:
        "No. A sealed system does not consume refrigerant; if it needs gas, it has a leak. A yearly top-up is a yearly leak being paid for twice, once in gas and once in the damage it causes.",
    },
    {
      question: "Does a colder setting use more gas?",
      answer:
        "It uses more electricity, not more refrigerant. The charge is fixed; the set point changes how hard the compressor works, and that shows on the bill, not in the gas.",
    },
  ],
  ms: [
    {
      question: "Jika sistem tertutup, kenapa ada yang perlu gas?",
      answer: "Kerana sistem tertutup masih boleh kehilangannya: flare yang tidak pernah ketat, lubang halus pada gegelung, getaran yang menghauskan sambungan. Gas itu tidak digunakan — ia terlepas. Itulah sebabnya tambah gas tanpa carian kebocoran ialah bayaran pendahuluan untuk tahun depan.",
    },
    {
      question: "Bagaimana saya tahu sama ada gas benar-benar rendah?",
      answer: "Minta tekanan sebelum dan selepas, ditulis, dan suhu persekitaran pada masa itu. Bacaan tanpa dua angka itu bukan bukti, dan bengkel yang enggan menulisnya meminta anda mempercayai seluruh cerita.",
    },
    {
      question: "Adakah tambah gas menaikkan atau menurunkan bil saya?",
      answer: "Menurun, sedikit, jika unit benar-benar kurang cas — ia berjalan lebih singkat untuk penyejukan sama. Jika unit sudah cukup cas, tambah gas tidak mengubah apa-apa selain tekanan, dan cas berlebihan ialah kerosakan tersendiri.",
    },
    {
      question: "Betulkah gas perlu ditambah setiap tahun?",
      answer:
        "Tidak. Sistem tertutup tidak menggunakan refrigeran; jika ia perlukan gas, ia bocor. Tambahan setiap tahun ialah kebocoran yang dibayar dua kali, sekali dalam gas dan sekali dalam kerosakan yang ditimbulkannya.",
    },
    {
      question: "Adakah tetapan lebih sejuk menggunakan lebih banyak gas?",
      answer:
        "Ia menggunakan lebih banyak elektrik, bukan lebih banyak refrigeran. Isian tetap; titik set mengubah berapa kuat kompresor bekerja, dan itu muncul pada bil, bukan pada gas.",
    },
  ],
  zh: [
    {
      question: "封闭系统，为什么还会需要加气？",
      answer: "因为封闭的系统照样会漏：从没拧紧的喇叭口、盘管上的针孔、振动磨松的接头。冷媒不是被「用掉」，是跑掉了。这也是为什么「不加检漏就加气」，是在为明年预付一笔钱。",
    },
    {
      question: "怎么知道气是不是真的少了？",
      answer: "要「加之前」和「加之后」的压力读数，写在纸上，并注明当时的环境温度。没有这两个数的读数不算证据；不肯写的工场，是在请您把整个故事都信下来。",
    },
    {
      question: "加气会让电费上升还是下降？",
      answer: "如果确实欠注，会略微下降 —— 同样的冷量，机器跑得更短。本来充注正常的，加气除了压力变化什么都不会改变，而充注过量本身就是一种故障。",
    },
    {
      question: "冷媒真的每年都要加吗？",
      answer:
        "不用。密闭系统不会消耗冷媒；需要加就说明在漏。每年加一次，等于为同一个漏点付两次钱：一次是冷媒，一次是它造成的损坏。",
    },
    {
      question: "温度调更低会用更多冷媒吗？",
      answer:
        "用更多电，不是更多冷媒。充注量是固定的；设定温度只是改变压缩机干得多辛苦，反映在电费上，不在冷媒上。",
    },
  ],
},
};

export default post;
