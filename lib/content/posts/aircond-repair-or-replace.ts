import type { BlogPost } from "@/lib/content/types";

/**
 * The decision customers ask for on the phone and rarely get a straight answer
 * to — because the straight answer depends on four things, not on the quote.
 */
const post: BlogPost = {
  slug: "aircond-repair-or-replace",
  categoryKey: "pricing",
  category: { en: "Pricing", ms: "Harga", zh: "价格" },
  title: {
    en: "Repair or replace? How to decide without being sold a new unit",
    ms: "Baiki atau ganti? Cara membuat keputusan tanpa dijual unit baharu",
    zh: "修还是换？不被推销新机也能做决定的方法",
  },
  excerpt: {
    en: "Four questions decide it: the age, the refrigerant, which part failed, and how many repairs this machine has already had. The quote is not one of them.",
    ms: "Empat soalan menentukannya: usia, refrigeran, komponen yang rosak, dan berapa kali mesin ini sudah dibaiki. Sebut harga bukan salah satunya.",
    zh: "四个问题决定：机龄、冷媒、坏的是哪个部件，以及这台机器已经修过几次。报价不在这四个里面。",
  },
  date: "2026-11-30",
  readingMinutes: 4,
  image: {
    src: "/blog/aircond-repair-or-replace.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "An older air-cond outdoor unit beside a new one, with a technician's tools on the ground between them",
      ms: "Unit luar aircond lama di sebelah unit baharu, dengan alat juruteknik di atas lantai antara keduanya",
      zh: "旧冷气室外机与新机并排，中间地上放着技师的工具",
    },
  },
  body: {
    en: [
      {
        heading: "The question is not \"can it be fixed\"",
        paragraphs: [
          "Almost anything can be fixed. The real question is whether fixing it puts you in a better position than replacing it — and that answer comes from the machine, not from the invoice.",
          "Four things decide it: how old the unit is, which refrigerant it uses, which part has failed, and how many times you have already paid to repair this same machine.",
        ],
      },
      {
        heading: "Age and refrigerant",
        paragraphs: [
          "Under eight years old, on R32 or R410A, most repairs are worth doing. The chassis, the coil and the piping are still good, and you are replacing one component rather than a system.",
          "Past ten years, or on R22, the arithmetic changes. R22 is being phased out, so every top-up gets more expensive, and parts for older models get scarcer. A repair that costs a third of a new unit on a twelve-year-old R22 machine is usually money spent on the past.",
        ],
      },
      {
        heading: "Which part failed matters more than the price of the part",
        paragraphs: [
          "A capacitor, a fan motor, a drain pump, a sensor, a contactor — these are cheap, quick, and leave the rest of the system untouched. Repairing them is almost always right.",
          "A compressor or a control board on an inverter unit is different. These are the two most expensive components in the machine, they are usually a substantial share of what a new unit costs, and when they fail there is often an underlying cause — a blocked coil, a chronic leak, a power problem — that will take the replacement out too. Ask what killed it before you agree to transplant.",
        ],
      },
      {
        heading: "The third-repair rule",
        paragraphs: [
          "One repair in two years is normal wear. Two is a machine telling you something. Three repairs on the same unit inside two years means the money is no longer buying reliability — it is buying another few months, and you will be having this conversation again.",
          "The same applies to gas: a unit that needs a top-up every few months has a leak nobody has found, and the annual cost of treating it will quietly exceed a new installation within a few years.",
        ],
      },
      {
        heading: "What a new unit actually buys you",
        paragraphs: [
          "Not just cold air. A new unit brings a warranty that covers the expensive parts, a refrigerant that is not being phased out, and — usually — an efficiency step that shows up on the bill. It also brings an installation, and a bad installation will undo most of that. Budget for the installation to be done properly, not for the cheapest crew.",
          "There is also a disposal question: the old unit has refrigerant in it, and it should be recovered, not vented. Ask the installer what happens to it.",
        ],
      },
      {
        heading: "How to get a straight answer",
        paragraphs: [
          "Ask the technician three things: what exactly failed, what caused it to fail, and what the same repair would cost if the part fails again next year. A technician who can answer the second question is diagnosing. One who cannot is parts-swapping.",
          "Then compare that answer with the four facts above rather than with the size of the quote. A RM 600 repair on a four-year-old unit is a bargain; a RM 250 repair on a twelve-year-old R22 machine that has been repaired twice may not be.",
        ],
      },
      {
        heading: "Which part failed decides the answer",
        paragraphs: [
          "Two repairs at the same price are not the same decision, because the parts have different futures. This is the same fault list a technician uses when deciding what to recommend — and it is worth seeing before you are told.",
        ],
        table: {
          head: ["Part", "Typical repair", "Replace the unit if"],
          rows: [
            ["Capacitor", "Cheap, quick, done on site", "Never because of this alone"],
            ["Control board (PCB)", "Moderate; availability varies by brand", "The board costs more than half a new unit"],
            ["Fan motor", "Moderate", "The bearing housing or the bracket is also corroded"],
            ["Compressor", "Expensive, and only worth it on a sound chassis", "The unit is over eight years old, or already on R22"],
            ["Coil leak", "Coil replacement", "The chassis, pan or casing is also failing"],
            ["Drain pan or pipe", "Inexpensive", "Never — this is maintenance, not a rebuild"],
          ],
        },
      },
      {
        heading: "The four-question test",
        paragraphs: [
          "Ask these in order. The first one that fails ends the discussion, and none of them require trusting the person quoting.",
        ],
        bullets: [
          "Is the repair under half the price of an equivalent new unit, installed?",
          "Is this the first serious fault in five years, or the third?",
          "Does the unit use a refrigerant that is still economical — R32 or R410A, not R22?",
          "Will the parts still exist in three years for this model number?",
        ],
      },
      {
        heading: "How to get a second opinion without paying twice",
        paragraphs: [
          "A second opinion is cheap compared with a wrong replacement, but only if you ask for the same measurements. Otherwise you are comparing two opinions, and opinions are free to disagree.",
        ],
        bullets: [
          "Ask both technicians for the suction pressure reading, written down.",
          "Ask what the vent-to-room temperature difference was, and at what fan speed.",
          "Ask whether the fault was confirmed by measurement or by sound.",
          "Bring the invoice and any part already replaced — a unit on its second board is a different case.",
          "Do not tell the second technician what the first one recommended; say the symptoms only.",
        ],
      },
    ],
    ms: [
      {
        heading: "Soalannya bukan \"boleh baiki ke tidak\"",
        paragraphs: [
          "Hampir semua boleh dibaiki. Soalan sebenar ialah sama ada membaikinya meletakkan anda pada kedudukan lebih baik daripada menggantikannya — dan jawapannya datang daripada mesin, bukan daripada invois.",
          "Empat perkara menentukannya: berapa usia unit, refrigeran apa yang digunakan, komponen mana yang rosak, dan berapa kali anda sudah membayar untuk membaiki mesin yang sama ini.",
        ],
      },
      {
        heading: "Usia dan refrigeran",
        paragraphs: [
          "Bawah lapan tahun, menggunakan R32 atau R410A, kebanyakan pembaikan wajar dilakukan. Casis, gegelung dan paip masih baik, dan anda menggantikan satu komponen, bukan satu sistem.",
          "Melebihi sepuluh tahun, atau menggunakan R22, kiraannya berubah. R22 sedang dihapuskan, jadi setiap tambah gas menjadi lebih mahal, dan alat ganti untuk model lama semakin sukar. Pembaikan yang menelan sepertiga harga unit baharu pada mesin R22 berusia dua belas tahun biasanya wang yang dibelanjakan untuk masa lalu.",
        ],
      },
      {
        heading: "Komponen apa yang rosak lebih penting daripada harga komponen",
        paragraphs: [
          "Kapasitor, motor kipas, pam saliran, sensor, kontaktor — semuanya murah, cepat, dan tidak menyentuh seluruh sistem. Membaikinya hampir selalu betul.",
          "Kompressor atau papan kawalan pada unit inverter berbeza. Kedua-duanya komponen paling mahal dalam mesin, biasanya sebahagian besar daripada harga unit baharu, dan apabila ia rosak selalunya ada punca di sebaliknya — gegelung tersumbat, kebocoran kronik, masalah bekalan elektrik — yang akan membunuh pengganti itu juga. Tanya apa yang membunuhnya sebelum anda bersetuju menanam yang baharu.",
        ],
      },
      {
        heading: "Peraturan pembaikan ketiga",
        paragraphs: [
          "Satu pembaikan dalam dua tahun ialah kehausan biasa. Dua bermakna mesin sedang memberitahu sesuatu. Tiga pembaikan pada unit yang sama dalam dua tahun bermakna wang itu tidak lagi membeli kebolehpercayaan — ia membeli beberapa bulan lagi, dan anda akan berbual perkara sama sekali lagi.",
          "Perkara sama berlaku pada gas: unit yang perlu ditambah setiap beberapa bulan mempunyai kebocoran yang belum ditemui, dan kos tahunan merawatnya akan senyap-senyap melebihi kos pemasangan baharu dalam beberapa tahun.",
        ],
      },
      {
        heading: "Apa yang sebenarnya anda beli dengan unit baharu",
        paragraphs: [
          "Bukan sekadar udara sejuk. Unit baharu membawa jaminan yang melindungi bahagian mahal, refrigeran yang tidak sedang dihapuskan, dan — biasanya — satu langkah kecekapan yang kelihatan pada bil. Ia juga membawa pemasangan, dan pemasangan yang teruk akan menghapuskan sebahagian besar daripada itu. Peruntukkan bajet untuk pemasangan yang betul, bukan untuk kru termurah.",
          "Ada juga persoalan pelupusan: unit lama masih mengandungi refrigeran, dan ia patut dipulihkan, bukan dilepaskan ke udara. Tanya pemasang apa yang berlaku kepadanya.",
        ],
      },
      {
        heading: "Cara mendapatkan jawapan yang jujur",
        paragraphs: [
          "Tanya juruteknik tiga perkara: apa sebenarnya yang rosak, apa yang menyebabkan ia rosak, dan berapa kos pembaikan sama jika komponen itu rosak lagi tahun depan. Juruteknik yang boleh menjawab soalan kedua sedang mendiagnosis. Yang tidak boleh hanya menukar alat.",
          "Kemudian bandingkan jawapan itu dengan empat fakta di atas, bukan dengan saiz sebut harga. Pembaikan RM 600 pada unit berusia empat tahun itu murah; pembaikan RM 250 pada mesin R22 berusia dua belas tahun yang sudah dibaiki dua kali mungkin bukan.",
        ],
      },
      {
        heading: "Bahagian mana yang rosak menentukan jawapannya",
        paragraphs: [
          "Dua pembaikan pada harga yang sama bukan keputusan yang sama, kerana bahagian-bahagian itu ada masa depan berbeza. Ini senarai kerosakan yang sama digunakan juruteknik semasa memutuskan apa yang patut dicadangkan — dan ia berbaloi dilihat sebelum anda diberitahu.",
        ],
        table: {
          head: ["Bahagian", "Pembaikan biasa", "Ganti unit jika"],
          rows: [
            ["Kapasitor", "Murah, cepat, dibuat di tapak", "Tidak pernah kerana ini sahaja"],
            ["Papan kawalan (PCB)", "Sederhana; ketersediaan berbeza mengikut jenama", "Papan itu berharga lebih separuh harga unit baharu"],
            ["Motor kipas", "Sederhana", "Rumah galas atau braketnya juga terhakis"],
            ["Kompressor", "Mahal, dan berbaloi hanya pada casis yang sihat", "Unit melebihi lapan tahun, atau sudah guna R22"],
            ["Kebocoran gegelung", "Penggantian gegelung", "Casis, dulang atau selongsong juga sedang gagal"],
            ["Dulang atau paip saliran", "Tidak mahal", "Tidak pernah — ini penyelenggaraan, bukan bina semula"],
          ],
        },
      },
      {
        heading: "Ujian empat soalan",
        paragraphs: [
          "Tanya mengikut urutan ini. Soalan pertama yang gagal menamatkan perbincangan, dan tiada satu pun memerlukan anda mempercayai orang yang memberi sebut harga.",
        ],
        bullets: [
          "Adakah pembaikan itu kurang separuh harga unit baharu yang setara, termasuk pemasangan?",
          "Adakah ini kerosakan serius pertama dalam lima tahun, atau yang ketiga?",
          "Adakah unit menggunakan refrigeran yang masih ekonomik — R32 atau R410A, bukan R22?",
          "Adakah alat ganti masih wujud dalam tiga tahun untuk nombor model ini?",
        ],
      },
      {
        heading: "Cara mendapat pendapat kedua tanpa membayar dua kali",
        paragraphs: [
          "Pendapat kedua murah berbanding penggantian yang salah, tetapi hanya jika anda meminta ukuran yang sama. Jika tidak, anda membandingkan dua pendapat, dan pendapat bebas untuk berselisih.",
        ],
        bullets: [
          "Minta kedua-dua juruteknik mencatat bacaan tekanan sedutan.",
          "Tanya berapa perbezaan suhu lubang angin dengan bilik, dan pada kelajuan kipas apa.",
          "Tanya sama ada kerosakan disahkan melalui ukuran atau melalui bunyi.",
          "Bawa invois dan mana-mana alat yang sudah diganti — unit yang sudah ganti papan kedua ialah kes berbeza.",
          "Jangan beritahu juruteknik kedua apa yang disyorkan yang pertama; sebut simptom sahaja.",
        ],
      },
    ],
    zh: [
      {
        heading: "问题不是「能不能修」",
        paragraphs: [
          "几乎什么都能修。真正的问题是：修完之后，您的处境会不会比换机更好 —— 而答案来自机器，不来自报价单。",
          "四件事决定：机龄、用的冷媒、坏的是哪个部件，以及这台机器您已经付过几次修理费。",
        ],
      },
      {
        heading: "机龄与冷媒",
        paragraphs: [
          "八年以下、用 R32 或 R410A，多数维修都值得做。机壳、盘管、管路都还好，您换的是一个零件，不是一整套系统。",
          "超过十年，或还在用 R22，算法就变了。R22 正在淘汰，每加一次气就贵一次，老机型的零件也越来越难找。十二年的 R22 机器，花掉新机三分之一的钱去修，通常是在为过去付账。",
        ],
      },
      {
        heading: "坏的是哪个部件，比零件价格更重要",
        paragraphs: [
          "电容、风机马达、排水泵、传感器、接触器 —— 便宜、快、不动整套系统。修它们几乎永远是对的。",
          "变频机的压缩机或控制板就不同。它们是机器里最贵的两样，往往占新机价的一大块；而且坏掉时，背后常常另有原因 —— 堵死的盘管、慢性漏气、供电问题 —— 那会把换上去的新件一起带走。同意「移植」之前，先问是什么杀死了它。",
        ],
      },
      {
        heading: "第三次维修法则",
        paragraphs: [
          "两年修一次，是正常磨损。两次，是机器在说话。同一台两年修三次，那笔钱买的已经不是可靠，而是再多几个月 —— 您很快会再把这段话重讲一遍。",
          "加气也一样：几个月就要补一次的机器，有一个没人找到的漏点，每年治标的钱，几年下来会悄悄超过换机的钱。",
        ],
      },
      {
        heading: "换新机真正买到什么",
        paragraphs: [
          "不只是冷风。新机带来保固（覆盖贵的部件）、一种没在淘汰的冷媒，通常还有一级能效差别，会出现在账单上。它同时也带来一次安装 —— 而装得烂，会把前面这些抵掉大半。预算要留给「装得对」，不是「最便宜的工班」。",
          "还有处置问题：旧机里还有冷媒，应该回收，不该放掉。问安装的人，旧机去了哪里。",
        ],
      },
      {
        heading: "怎样得到一个干脆的答案",
        paragraphs: [
          "问技师三件事：到底什么坏了、为什么会坏、如果明年同一个部件再坏一次，这次修理值不值。能答第二题的，是在诊断；答不出的，是在换零件试运气。",
          "然后拿这个答案去对照上面四个事实，而不是对照报价的大小。四年的机器花 RM 600 修，是划算；十二年 R22 的老机、已经修过两次，花 RM 250 修，未必。",
        ],
      },
      {
        heading: "坏的是哪个部件，决定答案",
        paragraphs: [
          "同样价钱的两项维修，不是同一个决定，因为零件的「将来」不一样。这张表就是技师在判断该建议什么时用的同一份清单 —— 在被别人告知之前，值得自己先看一遍。",
        ],
        table: {
          head: ["部件", "常见维修", "什么情况该换机"],
          rows: [
            ["电容", "便宜、快、现场就能换", "绝不因为这一项"],
            ["控制电板（PCB）", "中等；看品牌有没有货", "电板价格超过新机一半"],
            ["风扇马达", "中等", "轴承座或支架也锈了"],
            ["压缩机", "贵，且只有在机器底子好时才值得", "机器超过八年，或已经是 R22"],
            ["盘管漏", "换盘管", "机架、接水盘或外壳也在坏"],
            ["接水盘或排水管", "不贵", "绝不 —— 这属于保养，不算重建"],
          ],
        },
      },
      {
        heading: "四问测试",
        paragraphs: [
          "按顺序问。第一个答不上的问题，讨论就到此为止，而且这四问都不需要您相信报价的人。",
        ],
        bullets: [
          "这笔维修是否低于一台同等新机（含安装）价格的一半？",
          "这是五年内第一次大故障，还是第三次？",
          "机器用的冷媒还划算吗 —— R32 或 R410A，而不是 R22？",
          "三年后这个型号还找得到零件吗？",
        ],
      },
      {
        heading: "怎么拿到第二个意见，又不必付两次钱",
        paragraphs: [
          "比起换错一台机器，第二个意见很便宜 —— 前提是您要求同样的测量数据。否则您比较的是两个意见，而意见本来就允许互相矛盾。",
        ],
        bullets: [
          "请两位技师都把吸气压力读数写下来。",
          "问出风与室温的温差是多少，在哪个风速下量的。",
          "问这个故障是靠测量确认的，还是靠听声音判断的。",
          "带上单据和已经换过的零件 —— 已经换过第二块板子的机器，是另一种情况。",
          "不要告诉第二位技师第一位建议了什么，只说症状。",
        ],
      },
    ],
  },
  related: {
    services: ["repair", "installation", "gasTopUp"],
    problems: ["compressor", "notCooling"],
  },
  faqs: {
    en: [
      {
        question: "Is replacing a compressor ever the right call?",
        answer: "Sometimes — on a unit under five years old with clean coils, sound brackets and no history of leaks, a compressor change can buy another five years. On anything older, or on R22, the money is better spent on a new unit, because you would be rebuilding a chassis that is already tired.",
      },
      {
        question: "Can I keep the old unit for spare parts?",
        answer: "You can, but the parts that fail are rarely the ones that survive. A used outdoor unit on a balcony is also an electrical risk and a rusting liability. If the fault is a board or a fan motor, keeping a scrap compressor buys you nothing.",
      },
      {
        question: "The technician says it cannot be repaired without opening it. Is that acceptable?",
        answer: "No. A diagnosis before a quotation is the whole job: pressures, insulation test, capacitor reading, coil condition. If nothing was measured, you have been given an opinion, and a second opinion costs RM 120 rather than a new unit.",
      },
      {
        question: "The repair is half the price of a new unit. Which is the better decision?",
        answer:
          "Look at age and refrigerant first. An R22 unit needing a compressor is money into a machine that cannot be re-gassed later; a five-year-old R32 unit needing a fan motor is a cheap extension of its life.",
      },
      {
        question: "Does a failed compressor always mean replace the whole system?",
        answer:
          "No, but often the same thing in practice. The compressor is the most expensive part, the system has to be opened and re-charged, and the rest of the machine is usually the same age. Get both numbers before deciding.",
      },
    ],
    ms: [
      {
        question: "Adakah mengganti kompressor pernah menjadi pilihan yang betul?",
        answer: "Kadang-kadang — pada unit bawah lima tahun dengan gegelung bersih, braket kukuh dan tiada sejarah kebocoran, penggantian kompressor boleh membeli lima tahun lagi. Pada apa-apa yang lebih tua, atau pada R22, wang itu lebih baik untuk unit baharu, kerana anda akan membina semula casis yang sudah letih.",
      },
      {
        question: "Bolehkah saya simpan unit lama untuk alat ganti?",
        answer: "Boleh, tetapi bahagian yang rosak jarang yang terselamat. Unit luaran terpakai di balkoni juga risiko elektrik dan liabiliti berkarat. Jika kerosakannya papan atau motor kipas, menyimpan kompressor sekerap tidak membeli apa-apa.",
      },
      {
        question: "Juruteknik kata ia tidak boleh dibaiki tanpa membukanya. Adakah itu wajar?",
        answer: "Tidak. Diagnosis sebelum sebut harga ialah keseluruhan kerja itu: tekanan, ujian penebat, bacaan kapasitor, keadaan gegelung. Jika tiada apa diukur, anda diberi pendapat, dan pendapat kedua berharga RM 120 dan bukan sebuah unit baharu.",
      },
      {
        question: "Kos pembaikan separuh harga unit baru. Mana lebih baik?",
        answer:
          "Lihat umur dan refrigeran dahulu. Unit R22 yang perlukan kompresor ialah wang ke dalam mesin yang tidak boleh diisi gas semula nanti; unit R32 lima tahun yang perlukan motor kipas ialah lanjutan hayat yang murah.",
      },
      {
        question: "Adakah kompresor rosak sentiasa bermakna ganti seluruh sistem?",
        answer:
          "Tidak, tetapi selalunya begitu dalam praktik. Kompresor ialah bahagian termahal, sistem perlu dibuka dan diisi semula, dan seluruh mesin biasanya seusia. Dapatkan kedua-dua angka sebelum memutuskan.",
      },
    ],
    zh: [
      {
        question: "换压缩机什么时候才是对的？",
        answer: "有时候 —— 五年以内、盘管干净、支架结实、没有漏过气的机器，换压缩机还能再撑五年。更老的、或 R22 的机器，钱花在新机上更值，因为你是在翻修一副已经疲乏的骨架。",
      },
      {
        question: "旧机器可以留下来当零件吗？",
        answer: "可以，但坏掉的零件，很少是留下来的那些。阳台上摆一台二手室外机，也是电气风险和一个生锈的负担。如果坏的是电板或风扇马达，留一台报废压缩机什么也换不来。",
      },
      {
        question: "师傅说「不拆开就判断不了」，这说得通吗？",
        answer: "说不通。报价之前的诊断就是整份工作：压力、绝缘测试、电容读数、盘管状况。什么都没量，您拿到的是意见；第二个意见要 RM 120，而不是一台新机。",
      },
      {
        question: "维修费是新机的一半，该修还是换？",
        answer:
          "先看机龄和冷媒。R22 的机器要换压缩机，等于往一台以后无法再充注冷媒的机器里投钱；五年新的 R32 只要换风机电机，是便宜的延寿。",
      },
      {
        question: "压缩机坏了就一定要整套换掉吗？",
        answer:
          "不一定，但实务上常常等于如此。压缩机是最贵的部件，系统要拆开重新充注，机器其余部分通常同样老旧。两个报价都拿到再决定。",
      },
    ],
  },
  };

export default post;
