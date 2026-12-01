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
  readingMinutes: 7,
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
          "Then compare that answer with the four facts above rather than with the size of the quote. A RM600 repair on a four-year-old unit is a bargain; a RM250 repair on a twelve-year-old R22 machine that has been repaired twice may not be.",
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
          "Kemudian bandingkan jawapan itu dengan empat fakta di atas, bukan dengan saiz sebut harga. Pembaikan RM600 pada unit berusia empat tahun itu murah; pembaikan RM250 pada mesin R22 berusia dua belas tahun yang sudah dibaiki dua kali mungkin bukan.",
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
          "然后拿这个答案去对照上面四个事实，而不是对照报价的大小。四年的机器花 RM600 修，是划算；十二年 R22 的老机、已经修过两次，花 RM250 修，未必。",
        ],
      },
    ],
  },
  related: {
    services: ["repair", "installation", "gasTopUp"],
    problems: ["compressor", "notCooling"],
  },
};

export default post;
