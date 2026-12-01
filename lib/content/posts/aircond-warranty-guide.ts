import type { BlogPost } from "@/lib/content/types";

/**
 * Warranty questions are where a cheap quote hides its cost. This explains the
 * three separate warranties a customer is actually holding, and how to check
 * each one before paying.
 */
const post: BlogPost = {
  slug: "aircond-warranty-guide",
  categoryKey: "pricing",
  category: { en: "Pricing", ms: "Harga", zh: "价格" },
  title: {
    en: "Three warranties, not one: what an air-cond guarantee really covers",
    ms: "Tiga jaminan, bukan satu: apa yang sebenarnya dilindungi jaminan aircond",
    zh: "三份保固，不是一份：冷气保证到底保什么",
  },
  excerpt: {
    en: "The manufacturer covers the machine, the installer covers the work, and the service covers the visit. Most disputes are someone confusing the three.",
    ms: "Pengeluar melindungi mesin, pemasang melindungi kerja, dan servis melindungi lawatan. Kebanyakan pertikaian berlaku kerana ketiga-tiganya dicampur.",
    zh: "厂家保机器、安装方保施工、保养方保这次上门。多数纠纷，是把这三样混成一样。",
  },
  date: "2026-11-30",
  readingMinutes: 4,
  image: {
    src: "/blog/aircond-warranty-guide.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A warranty card and an invoice on a table beside an air-cond remote control",
      ms: "Kad jaminan dan invois di atas meja di sebelah remote aircond",
      zh: "桌上的保固卡与发票，旁边是冷气遥控器",
    },
  },
  body: {
    en: [
      {
        heading: "The three warranties you are actually holding",
        paragraphs: [
          "The first is the manufacturer's: it covers defects in the machine itself — the compressor, the control board, the fan motor — for a period set by the brand, and it is void if the unit was installed or repaired outside their terms.",
          "The second is the installer's: it covers the work they did — the pipe joints, the drain, the vacuum, the electrical connection. This is the one that matters most in the first year, because most failures in a new installation are installation faults, not manufacturing faults.",
          "The third is the service warranty: it covers the visit. If the drain starts dripping again a week after a wash, that is the same job coming back, not a new one.",
        ],
      },
      {
        heading: "What an installation warranty should cover",
        paragraphs: [
          "Leaks at the joints they made, water from the drain they ran, a unit that vibrates or is not level, and a cooling problem traced back to the vacuum or the charge. All of these are the installer's work and should be covered for a stated period.",
          "What it should not silently exclude: \"acts of God\", \"customer misuse\" and \"normal wear\" are fair. \"Any issue after handover\" is not — that is a warranty that covers nothing.",
        ],
      },
      {
        heading: "What actually voids a manufacturer warranty",
        paragraphs: [
          "Installation by an uncertified party is the most common one, and it is why the cheapest installer can cost you the five-year compressor warranty on a brand-new machine.",
          "Others: repairs done with non-genuine parts, the unit run without a filter for long periods, water damage from a blocked drain nobody cleared, and electrical work that was not on its own circuit. Read the card at handover, not when something breaks.",
        ],
      },
      {
        heading: "The fourteen-day rule for servicing",
        paragraphs: [
          "A service warranty does not need to be long — it needs to be specific. Ours covers workmanship for fourteen days: if a unit we washed starts dripping, smelling or cooling badly again within two weeks, we return at no charge, because the fault is ours.",
          "What it does not cover is a new, unrelated fault, or a unit that was already failing when we arrived. A company that promises \"one year warranty\" on a chemical wash is usually describing the manufacturer's warranty on parts, not their own work.",
        ],
      },
      {
        heading: "How to check a company before you pay",
        paragraphs: [
          "Ask for the business registration number and check it. Ask for the warranty terms in writing, on the invoice, with the period stated. Ask what happens if the same fault returns and who pays for the return visit.",
          "Then keep the invoice. A warranty with no invoice behind it is a conversation, and conversations are hard to enforce three months later when the technician's number no longer answers.",
        ],
      },
      {
        heading: "What to do when a claim is refused",
        paragraphs: [
          "Put it in writing — a WhatsApp message with a photo and the invoice number is enough — and state the date of the original work, the fault, and what you are asking for. Most disputes end there, because the paper trail is now on your side.",
          "If the fault is safety-related — burning smell, tripping the breaker, water near electrical parts — stop using the unit first. No warranty is worth running a machine that is a fire risk.",
        ],
      },
    ],
    ms: [
      {
        heading: "Tiga jaminan yang sebenarnya anda pegang",
        paragraphs: [
          "Pertama, jaminan pengeluar: ia melindungi kecacatan pada mesin itu sendiri — kompressor, papan kawalan, motor kipas — untuk tempoh yang ditetapkan jenama, dan terbatal jika unit dipasang atau dibaiki di luar termanya.",
          "Kedua, jaminan pemasang: ia melindungi kerja yang mereka lakukan — sambungan paip, saliran, vakum, sambungan elektrik. Inilah yang paling penting pada tahun pertama, kerana kebanyakan kegagalan dalam pemasangan baharu ialah kesilapan pemasangan, bukan kecacatan pembuatan.",
          "Ketiga, jaminan servis: ia melindungi lawatan itu. Jika saliran mula menitis semula seminggu selepas cucian, itu kerja yang sama kembali, bukan kerja baharu.",
        ],
      },
      {
        heading: "Apa yang patut dilindungi jaminan pemasangan",
        paragraphs: [
          "Kebocoran pada sambungan yang mereka buat, air dari saliran yang mereka jalankan, unit yang bergetar atau tidak rata, dan masalah penyejukan yang dikesan kembali kepada vakum atau cas. Semuanya kerja pemasang dan patut dilindungi untuk tempoh yang dinyatakan.",
          "Apa yang tidak patut dikecualikan secara senyap: \"bencana alam\", \"salah guna pelanggan\" dan \"kehausan biasa\" adalah wajar. \"Sebarang isu selepas penyerahan\" tidak — itu jaminan yang tidak melindungi apa-apa.",
        ],
      },
      {
        heading: "Apa yang sebenarnya membatalkan jaminan pengeluar",
        paragraphs: [
          "Pemasangan oleh pihak tidak bertauliah ialah yang paling biasa, dan itulah sebabnya pemasang termurah boleh menghapuskan jaminan kompressor lima tahun pada mesin baharu.",
          "Yang lain: pembaikan menggunakan alat ganti tiruan, unit dijalankan tanpa penapis untuk tempoh panjang, kerosakan air daripada saliran tersumbat yang tidak dibersihkan, dan kerja elektrik yang tidak pada litar sendiri. Baca kad itu semasa penyerahan, bukan ketika sesuatu rosak.",
        ],
      },
      {
        heading: "Peraturan empat belas hari untuk servis",
        paragraphs: [
          "Jaminan servis tidak perlu panjang — ia perlu khusus. Kerja kami dijamin empat belas hari: jika unit yang kami cuci mula menitis, berbau atau kurang sejuk semula dalam dua minggu, kami kembali tanpa caj, kerana kesilapan itu milik kami.",
          "Yang tidak dilindungi ialah kerosakan baharu yang tidak berkaitan, atau unit yang sudah gagal sebelum kami tiba. Syarikat yang menjanjikan \"jaminan setahun\" untuk cucian kimia biasanya sedang menerangkan jaminan alat ganti pengeluar, bukan kerja mereka sendiri.",
        ],
      },
      {
        heading: "Cara menyemak syarikat sebelum membayar",
        paragraphs: [
          "Minta nombor pendaftaran perniagaan dan semaknya. Minta terma jaminan secara bertulis, pada invois, dengan tempoh dinyatakan. Tanya apa yang berlaku jika kerosakan sama berulang dan siapa membayar lawatan semula.",
          "Kemudian simpan invois. Jaminan tanpa invois di belakangnya hanyalah perbualan, dan perbualan sukar dikuatkuasakan tiga bulan kemudian apabila nombor juruteknik itu tidak lagi dijawab.",
        ],
      },
      {
        heading: "Apa yang perlu dibuat apabila tuntutan ditolak",
        paragraphs: [
          "Tuliskan — mesej WhatsApp dengan gambar dan nombor invois sudah memadai — dan nyatakan tarikh kerja asal, kerosakan, dan apa yang anda minta. Kebanyakan pertikaian berakhir di situ, kerana jejak dokumen kini di pihak anda.",
          "Jika kerosakan berkaitan keselamatan — bau terbakar, pemutus terpelantik, air berhampiran bahagian elektrik — hentikan penggunaan unit dahulu. Tiada jaminan yang berharga jika anda menjalankan mesin yang berisiko kebakaran.",
        ],
      },
    ],
    zh: [
      {
        heading: "您手上其实有三份保固",
        paragraphs: [
          "第一份是厂家的：保机器本身的缺陷 —— 压缩机、控制板、风机马达 —— 期限由品牌定，若安装或维修不符合条款就会失效。",
          "第二份是安装方的：保他们做的工 —— 管路接头、排水、抽真空、电气连接。第一年里最重要的就是这一份，因为新装机器头一年出的问题，多数是安装问题，不是制造问题。",
          "第三份是保养保固：保这一次上门。洗完一周排水又开始滴，那是同一份工回来，不是新的一份。",
        ],
      },
      {
        heading: "安装保固该覆盖什么",
        paragraphs: [
          "他们做的接头漏气、他们走的排水漏水、机器震动或没装平、以及追查回抽真空或充填量的制冷问题。这些都是安装方的工作，都该有明确的保固期。",
          "不该被悄悄排除的：天灾、客户误用、正常磨损 —— 这些合理。「交机后的任何问题」不合理 —— 那等于什么都没保。",
        ],
      },
      {
        heading: "什么会让厂家保固失效",
        paragraphs: [
          "最常见的是「由非受训人员安装」，这也是为什么最便宜的安装工，可能让您丢掉新机五年的压缩机保固。",
          "其它：用非原厂零件维修、长期不装滤网运行、排水堵塞没人清导致水浸、电没走独立回路。保固卡请在交机当天读，不是坏掉那天才读。",
        ],
      },
      {
        heading: "保养的十四天规则",
        paragraphs: [
          "保养保固不需要很长 —— 它需要具体。我们保施工十四天：洗过的机器两周内又开始滴水、发臭或明显不冷，我们免费回来，因为那是我们的问题。",
          "不保的是新的、无关的故障，以及我们来之前就已经在坏的机器。承诺「洗一次保一年」的公司，通常讲的是厂家的零件保固，不是他们自己的工。",
        ],
      },
      {
        heading: "付钱之前怎么查一家公司",
        paragraphs: [
          "要商业注册号，去查。要书面的保固条款，写在发票上，期限写清楚。问同一个问题再出现时怎么办、回访谁付钱。",
          "然后保留发票。没有发票在背后的保固只是一场对话，而三个月后那支电话打不通时，对话是没法执行的。",
        ],
      },
      {
        heading: "索赔被拒怎么办",
        paragraphs: [
          "写下来 —— 一张照片加发票号的 WhatsApp 就够 —— 写清原施工日期、故障内容、您要求什么。多数纠纷到这里就结束，因为书面证据站到了您这边。",
          "如果故障涉及安全 —— 烧焦味、跳闸、水靠近电气部件 —— 先停用。没有任何保固值得让一台有火灾风险的机器继续跑。",
        ],
      },
    ],
  },
  related: {
    services: ["servicing", "installation", "repair"],
    problems: ["waterLeaking", "tripping"],
  },
};

export default post;
