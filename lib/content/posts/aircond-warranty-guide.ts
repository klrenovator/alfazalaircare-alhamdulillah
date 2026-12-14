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
          "A service warranty does not need to be long — it needs to be specific. Ours covers workmanship for one month: if a unit we washed starts dripping, smelling or cooling badly again within that month, we return at no charge, because the fault is ours.",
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
      {
        heading: "What a workmanship warranty covers, and what it does not",
        paragraphs: [
          "Two warranties apply to every air-cond: the manufacturer covers the machine, and whoever did the work covers the work. Most disputes happen because the two are confused. This table is the split, written the way we would want it explained to us.",
        ],
        table: {
          head: ["Item", "Our workmanship warranty", "The brand warranty"],
          rows: [
            ["A drain that drips again", "Covered — we return, one month", "Not covered, it is not a part fault"],
            ["A wash that leaves a smell", "Covered — we re-wash", "Not covered"],
            ["A failed capacitor or fan motor", "Labour covered, part quoted", "Usually covered if inside the term"],
            ["A control board failure", "Labour covered, part quoted", "Covered if the board itself is faulty"],
            ["Damage caused by a third party", "Not covered", "Not covered"],
            ["Water damage to a ceiling", "Not covered beyond the repair of our own work", "Not covered"],
          ],
        },
      },
      {
        heading: "What to keep, and for how long",
        paragraphs: [
          "The warranty is only as good as the paperwork, and the paperwork is four items that take no space and are impossible to recreate later.",
        ],
        bullets: [
          "The invoice with the date, the unit count and the service named — not a WhatsApp message saying done.",
          "The written quotation, because it defines what was in scope and what was not.",
          "Photographs of the unit before and after, which are also your record of its condition.",
          "The brand warranty card or registration, if the unit was installed in the last year.",
        ],
      },
      {
        heading: "What a proper comeback visit looks like",
        paragraphs: [
          "A warranty is a promise to return, and the visit is where you find out whether it is a real one. On a drain that dripped again, this is what should happen — and what should not.",
        ],
        bullets: [
          "The same technician or the same company, without a new call-out charge.",
          "The cause looked for, not just the symptom wiped: the fall, the outlet, the insulation on the pipe.",
          "A photograph of what was found, and a note of what was changed.",
          "No invoice for the return itself; parts, if any, quoted before they are fitted.",
          "A new date on the record, so the second attempt is documented as clearly as the first.",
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
        heading: "Peraturan sebulan untuk servis",
        paragraphs: [
          "Jaminan servis tidak perlu panjang — ia perlu khusus. Kerja kami dijamin sebulan: jika unit yang kami cuci mula menitis, berbau atau kurang sejuk semula dalam tempoh sebulan itu, kami kembali tanpa caj, kerana kesilapan itu milik kami.",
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
      {
        heading: "Apa yang dilindungi waranti kerja tangan, dan apa yang tidak",
        paragraphs: [
          "Dua waranti terpakai pada setiap aircond: pengeluar melindungi mesin, dan sesiapa yang membuat kerja melindungi kerja itu. Kebanyakan pertikaian berlaku kerana kedua-duanya dikelirukan. Jadual ini ialah pemisahannya, ditulis seperti kami mahu ia dijelaskan kepada kami.",
        ],
        table: {
          head: ["Item", "Waranti kerja tangan kami", "Waranti jenama"],
          rows: [
            ["Saliran yang menitis semula", "Dilindungi — kami kembali, sebulan", "Tidak dilindungi, ia bukan kerosakan alat"],
            ["Cucian yang meninggalkan bau", "Dilindungi — kami cuci semula", "Tidak dilindungi"],
            ["Kapasitor atau motor kipas rosak", "Buruh dilindungi, alat disebut harga", "Biasanya dilindungi jika dalam tempoh"],
            ["Papan kawalan rosak", "Buruh dilindungi, alat disebut harga", "Dilindungi jika papan itu sendiri rosak"],
            ["Kerosakan oleh pihak ketiga", "Tidak dilindungi", "Tidak dilindungi"],
            ["Kerosakan air pada siling", "Tidak dilindungi melangkaui pembaikan kerja kami", "Tidak dilindungi"],
          ],
        },
      },
      {
        heading: "Apa yang perlu disimpan, dan berapa lama",
        paragraphs: [
          "Waranti hanya sebaik kertas kerjanya, dan kertas kerja itu ialah empat item yang tidak mengambil ruang dan mustahil dicipta semula kemudian.",
        ],
        bullets: [
          "Invois dengan tarikh, bilangan unit dan nama servis — bukan mesej WhatsApp yang berkata sudah siap.",
          "Sebut harga bertulis, kerana ia menentukan apa yang termasuk dalam skop dan apa yang tidak.",
          "Gambar unit sebelum dan selepas, yang juga rekod keadaan unit anda.",
          "Kad waranti jenama atau pendaftaran, jika unit dipasang dalam tahun lepas.",
        ],
      },
      {
        heading: "Bagaimana lawatan pulang yang betul kelihatan",
        paragraphs: [
          "Waranti ialah janji untuk kembali, dan lawatan itu tempat anda mengetahui sama ada janji itu benar. Pada saliran yang menitis semula, inilah yang sepatutnya berlaku — dan apa yang tidak sepatutnya.",
        ],
        bullets: [
          "Juruteknik yang sama atau syarikat yang sama, tanpa caj panggilan baharu.",
          "Punca dicari, bukan sekadar gejala dilap: cerun, alur keluar, penebat pada paip.",
          "Gambar apa yang ditemui, dan catatan apa yang ditukar.",
          "Tiada invois untuk lawatan pulang itu sendiri; alat ganti, jika ada, disebut harga sebelum dipasang.",
          "Tarikh baharu pada rekod, supaya percubaan kedua didokumen sejelas yang pertama.",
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
        heading: "保养的一个月规则",
        paragraphs: [
          "保养保固不需要很长 —— 它需要具体。我们保施工一个月：洗过的机器在那个月内又开始滴水、发臭或明显不冷，我们免费回来，因为那是我们的问题。",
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
      {
        heading: "工艺保修保什么，不保什么",
        paragraphs: [
          "每台冷气都涉及两种保修：品牌保机器，施工的人保工程。大多数争议，来自把两者搞混。这张表就是分界线 —— 按我们希望别人向我们解释的方式来写。",
        ],
        table: {
          head: ["项目", "我们的工艺保修", "品牌保修"],
          rows: [
            ["排水又滴了", "保 —— 一个月内我们回来", "不保，那不是零件故障"],
            ["洗完还有味道", "保 —— 我们重洗", "不保"],
            ["电容或风扇马达坏了", "保工钱，零件另行报价", "在期限内通常保"],
            ["控制电板坏了", "保工钱，零件另行报价", "电板本身有问题才保"],
            ["第三方造成的损坏", "不保", "不保"],
            ["天花板水损", "只保到我们自己的工程范围", "不保"],
          ],
        },
      },
      {
        heading: "该留哪些文件，留多久",
        paragraphs: [
          "保修的好坏，取决于文件；而文件就是四样不占地方、事后却造不出来的东西。",
        ],
        bullets: [
          "写有日期、台数和工程名称的单据 —— 不是一句 WhatsApp「做好了」。",
          "书面报价，因为它界定什么在范围里、什么不在。",
          "机器施工前后的照片，它们也是这台机器状况的记录。",
          "如果机器是去年装的，留好品牌保修卡或登记记录。",
        ],
      },
      {
        heading: "一次像样的返工上门是什么样",
        paragraphs: [
          "保修就是承诺会回来，而那一趟上门，就是您验证这个承诺的地方。遇到排水又滴，应该发生的是这些 —— 以及不该发生的。",
        ],
        bullets: [
          "同一位技师或同一家公司，不收新的上门费。",
          "找原因，而不是只擦症状：坡度、出口、管子上的保温。",
          "把查到的东西拍下来，换过什么写下来。",
          "返工这一趟本身不开单；要换零件，装之前先报价。",
          "记录上写新日期，让第二次和第一次一样有据可查。",
        ],
      },
    ],
  },
  related: {
    services: ["servicing", "installation", "repair"],
    problems: ["waterLeaking", "tripping"],
  },
  faqs: {
    en: [
      {
        question: "Does the warranty transfer if I sell the house?",
        answer: "The manufacturer warranty usually follows the unit and can be claimed by the new owner if the registration is transferred; our workmanship warranty is tied to the invoice and the visit, so it is not transferable. Hand the new owner the invoice anyway — it is the best record of what the unit has had done.",
      },
      {
        question: "Will servicing the unit myself void the warranty?",
        answer: "A filter rinse will not. Opening the casing, spraying water into the electrics or removing the blower can, because damage from that is not a workmanship fault and not a part fault. If you want to clean beyond the filters, book it rather than experiment.",
      },
      {
        question: "What if the drain drips again after a month?",
        answer: "After the month, it is a new visit rather than a warranty claim, and that is worth knowing before it happens. It is also why we flush the drain during a wash rather than wiping the pan — a drain that has been flushed properly rarely comes back within the month.",
      },
      {
        question: "Does servicing by an independent technician void the manufacturer warranty?",
        answer:
          "Not by law, if the work is competent and documented. What voids a claim is damage caused by the work, or a missing service record at the moment you claim. Keep the invoice with the date, the serial number and what was done.",
      },
      {
        question: "What is normally excluded from an installation warranty?",
        answer:
          "Cosmetic damage, damage by other trades after handover, water staining from a drain the owner asked to be routed a certain way, and anything caused by a power surge. Ask for the exclusion list in writing before work starts.",
      },
    ],
    ms: [
      {
        question: "Adakah waranti berpindah jika saya menjual rumah?",
        answer: "Waranti pengeluar biasanya mengikut unit dan boleh dituntut oleh pemilik baharu jika pendaftaran dipindahkan; waranti kerja tangan kami terikat pada invois dan lawatan itu, jadi ia tidak boleh dipindahkan. Serahkan invois kepada pemilik baharu — ia rekod terbaik tentang apa yang telah dibuat pada unit itu.",
      },
      {
        question: "Adakah servis sendiri membatalkan waranti?",
        answer: "Membilas penapis tidak. Membuka selongsong, menyembur air ke bahagian elektrik atau menanggalkan blower boleh, kerana kerosakan dari itu bukan kerosakan kerja tangan dan bukan kerosakan alat. Jika anda mahu mencuci melebihi penapis, tempah dan jangan bereksperimen.",
      },
      {
        question: "Bagaimana jika saliran menitis semula selepas sebulan?",
        answer: "Selepas sebulan, ia lawatan baharu dan bukan tuntutan waranti, dan itu wajar diketahui sebelum berlaku. Itulah juga sebabnya kami mengumbah saliran semasa cucian dan bukan sekadar mengelap dulang — saliran yang dikumbah betul jarang kembali dalam bulan itu.",
      },
      {
        question: "Adakah servis oleh juruteknik bebas membatalkan waranti pengeluar?",
        answer:
          "Bukan di sisi undang-undang, jika kerja dilakukan dengan cekap dan didokumenkan. Yang membatalkan tuntutan ialah kerosakan akibat kerja itu, atau tiada rekod servis ketika anda menuntut. Simpan invois dengan tarikh, nombor siri dan kerja yang dibuat.",
      },
      {
        question: "Apa yang biasanya dikecualikan daripada waranti pemasangan?",
        answer:
          "Kerosakan kosmetik, kerosakan oleh tukang lain selepas serahan, kesan air daripada laluan saliran yang diminta pemilik, dan apa-apa akibat lonjakan kuasa. Minta senarai pengecualian secara bertulis sebelum kerja bermula.",
      },
    ],
    zh: [
      {
        question: "卖房子时保修会跟着转吗？",
        answer: "原厂保修通常跟着机器，登记转移后新业主可以主张；我们的工艺保修绑定在单据和那次上门上，所以不可转让。还是把单据交给新业主 —— 它是这台机器做过什么的最好记录。",
      },
      {
        question: "自己保养会失保吗？",
        answer: "冲滤网不会。拆机壳、往电气部位喷水、拆风轮就可能 —— 那些损坏既不算工艺故障，也不算零件故障。想洗滤网以外的部分，请预约，不要试。",
      },
      {
        question: "一个月后排水又滴怎么办？",
        answer: "过了一个月，那是新的上门，不是保修索赔 —— 这点最好事先知道。这也是我们在清洗时疏通排水、而不是只擦接水盘的原因：真正通过了的排水，很少在一个月内回来。",
      },
      {
        question: "找独立技师保养会让原厂保修失效吗？",
        answer:
          "依法不会 —— 前提是做得合格、有记录。真正会让索赔失效的，是这项工作造成的损坏，或者索赔时拿不出保养记录。发票上要有日期、机号和做过的项目。",
      },
      {
        question: "安装保修通常不含什么？",
        answer:
          "外观损伤、交场后其他工种造成的损坏、因业主要求走某条排水线而留下的水痕，以及雷击或电压冲击造成的故障。开工前把除外清单要到手写下来。",
      },
    ],
  },
  };

export default post;
