import type { BlogPost } from "@/lib/content/types";

/**
 * Technical guide — the plate on the side of the machine.
 *
 * Every useful answer starts with the nameplate: capacity, refrigerant, rated
 * current, and the model code that decides which parts fit. This teaches a
 * reader to photograph it properly.
 */
const post: BlogPost = {
  slug: "aircond-nameplate-reading",
  categoryKey: "technical",
  category: { en: "Technical", ms: "Teknikal", zh: "技术" },
  title: {
    en: "The plate on the side of your air-cond, and why every question starts with it",
    ms: "Plat di sisi aircond anda, dan mengapa setiap soalan bermula dengannya",
    zh: "空调侧面那块铭牌：为什么每个问题都从它开始",
  },
  excerpt: {
    en: "Capacity, refrigerant, current and the model code are printed on a small plate — and those four lines decide the price, the gas and whether the part even exists. How to find it and photograph it so a quote can be firm.",
    ms: "Kapasiti, refrigeran, arus dan kod model tercetak pada plat kecil — dan empat baris itu menentukan harga, gas dan sama ada bahagiannya wujud. Cara mencarinya dan mengambil gambarnya supaya sebut harga boleh muktamad.",
    zh: "匹数、冷媒、额定电流和型号，都印在一小块铭牌上 —— 这四行决定价钱、决定用什么冷媒、决定那个零件到底有没有。怎么找到它、怎么拍清楚，让报价能定得下来。",
  },
  date: "2026-11-30",
  pricesChecked: "2026-11-30",
  readingMinutes: 5,
  image: {
    src: "/blog/aircond-nameplate-reading.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "Close-up of a technical rating plate on the side of an air-conditioner outdoor unit, with model and capacity fields visible",
      ms: "Pandangan dekat plat penilaian teknikal pada sisi unit penghawa dingin luar, dengan medan model dan kapasiti kelihatan",
      zh: "空调室外机侧面技术铭牌的近景，型号和匹数字段清晰可见",
    },
  },
  body: {
    en: [
      {
        heading: "One small plate answers four questions",
        paragraphs: [
          "Every split unit carries a rating plate — a metal or foil label on the side or underside of the indoor unit, and another on the outdoor unit. It is the only authoritative record of what the machine is, and it is what a technician looks at before quoting anything.",
          "Four lines on it matter to a customer: the cooling capacity, which sets the price band; the refrigerant, which decides what can legally and safely be put in the system; the rated current, which tells a technician what the machine should draw; and the model code, which decides whether a part fits.",
          "A photograph of that plate, taken straight on and in focus, turns a phone conversation from an estimate into a quotation. It is the single most useful thing a customer can send.",
        ],
      },
      {
        heading: "Capacity: HP, BTU and kW are three ways of saying one thing",
        paragraphs: [
          "Malaysian listings talk in horsepower, the plate usually states cooling capacity in BTU per hour or in kilowatts, and the two are related: 1.0 HP is about 9,000 BTU/h, 1.5 HP about 12,000, 2.0 HP about 18,000, 2.5 HP about 24,000. A plate that says 3.5 kW is a 1.2 HP machine in round terms.",
          "That matters because our published rows are banded by HP: a service is RM 120 at 1.0–1.5 HP, RM 140 at 2.0–2.5 HP and RM 170 at 3.0–3.5 HP. Guess the band from the look of the room and the price is wrong by RM 20–50 before anybody arrives.",
          "Some plates give a cooling range rather than a single figure on inverter units, because the machine modulates. Use the nominal figure, not the maximum — the maximum is what it can do briefly, not what it is.",
        ],
      },
      {
        heading: "Refrigerant decides more than the gas price",
        paragraphs: [
          "The plate states the refrigerant — R32, R410A or R22 on older units — and sometimes the factory charge in kilograms. That line decides the price of a top-up (RM 3 per PSI for R32 and R410A, RM 2.50 for R22) and, more importantly, whether the system can be topped up at all.",
          "R22 is being phased out and is not interchangeable with the newer refrigerants; a system built for one cannot be filled with another without a conversation that usually ends in replacement. R32 is mildly flammable and is handled differently from R410A — a different set of precautions, and a reason not to mix refrigerants between systems.",
          "This is also why a technician will not take a customer's word for the gas. \"It's the new gas\" is not a specification; the plate is.",
        ],
        table: {
          head: ["Line on the plate", "What it tells you", "Why it changes the price"],
          rows: [
            ["Cooling capacity (BTU/h or kW)", "The HP band", "Service RM 120/140/170 and wash RM 160/210/250 by band"],
            ["Refrigerant type and charge", "What gas the system takes", "RM 3 per PSI for R32/R410A, RM 2.50 for R22"],
            ["Rated current", "What the machine should draw", "A unit drawing more is a fault to find, not a bigger job"],
            ["Model / product code", "Which parts fit", "A board at RM 350–550 or RM 650–1,500 is model-specific"],
            ["Serial number", "Age, and warranty status", "Decides whether a claim is possible at all"],
            ["Voltage and phase", "Single-phase 230 V, or three-phase", "Three-phase equipment is outside domestic scope"],
          ],
        },
      },
      {
        heading: "Where to find it, and how to photograph it",
        paragraphs: [
          "On a wall-mounted indoor unit it is usually on the right-hand side or underneath, behind the front flap or beside the pipe entry. On a cassette it is often on the corner of the ceiling panel, or inside the unit where only a technician can reach — in which case photograph the outdoor plate instead.",
          "The outdoor plate is on the side panel, usually near the service valves. It carries the same model family and the same refrigerant, which is enough for most purposes.",
          "Photograph it straight on, with the light behind you, and take two frames: one of the whole plate and one close-up of the model code. A photo taken at an angle with a flash bouncing off foil is unreadable, and that is what most people send.",
        ],
      },
      {
        heading: "The serial number is the age, but only the maker can read it",
        paragraphs: [
          "Every manufacturer encodes the year — sometimes the month — in the serial, and every manufacturer does it differently. We do not decode serials by pattern, because a wrong guess about a unit's age is worse than no guess: it changes a repair-or-replace recommendation.",
          "What the serial is genuinely for is warranty: the manufacturer's system looks it up and tells you when the unit was made and whether it is still covered. That is a call to the brand's service centre, and it is worth making before an expensive repair on a machine that might still be under a five-year compressor warranty.",
          "For an installation date, the honest record is your own invoice or the handover document from the developer. If you have neither, the plate gives a manufacturing date — which is not the same thing.",
        ],
      },
      {
        heading: "What to send for a firm price",
        paragraphs: [
          "A photograph of the plate, the number of units, and what the machine is doing — or not doing. With those three, the band is fixed, the gas is known and the likely part is narrowed to a family rather than a guess.",
          "If the plate is unreadable, the model number from the remote control or the manual is a good substitute, and so is a photo of the unit itself: shape, size and the layout of the louvres identify most common models to somebody who sees them daily.",
          "It also protects you. A quotation given for \"a 1.5 HP unit\" when the machine is a 2.5 HP cassette is not a cheaper price — it is a different job, and it will be corrected on the day.",
        ],
      },
    ],
    ms: [
      {
        heading: "Satu plat kecil menjawab empat soalan",
        paragraphs: [
          "Setiap unit split membawa plat penilaian — label logam atau foil pada sisi atau bawah unit dalaman, dan satu lagi pada unit luaran. Ia satu-satunya rekod berwibawa tentang apa mesin itu, dan ia yang dilihat juruteknik sebelum menyebut apa-apa harga.",
          "Empat baris padanya penting kepada pelanggan: kapasiti penyejukan, yang menetapkan jalur harga; refrigeran, yang menentukan apa yang boleh dan selamat dimasukkan ke dalam sistem; arus kadaran, yang memberitahu juruteknik apa yang sepatutnya ditarik oleh mesin; dan kod model, yang menentukan sama ada sesuatu bahagian muat.",
          "Gambar plat itu, diambil betul-betul di hadapan dan fokus, menukar perbualan telefon daripada anggaran kepada sebut harga. Ia perkara paling berguna yang boleh dihantar pelanggan.",
        ],
      },
      {
        heading: "Kapasiti: HP, BTU dan kW ialah tiga cara menyebut satu perkara",
        paragraphs: [
          "Senarai Malaysia bercakap dalam kuasa kuda, plat biasanya menyatakan kapasiti penyejukan dalam BTU sejam atau kilowatt, dan kedua-duanya berkaitan: 1.0 HP kira-kira 9,000 BTU/j, 1.5 HP kira-kira 12,000, 2.0 HP kira-kira 18,000, 2.5 HP kira-kira 24,000. Plat yang mencatat 3.5 kW ialah mesin 1.2 HP secara kasar.",
          "Itu penting kerana baris kami diterbitkan mengikut jalur HP: servis RM 120 pada 1.0–1.5 HP, RM 140 pada 2.0–2.5 HP dan RM 170 pada 3.0–3.5 HP. Cuba teka jalur daripada rupa bilik dan harganya tersasar RM 20–50 sebelum sesiapa tiba.",
          "Sesetengah plat memberi julat penyejukan dan bukan angka tunggal pada unit inverter, kerana mesin bermodulasi. Guna angka nominal, bukan maksimum — maksimum ialah apa yang ia boleh buat sebentar, bukan apa ia.",
        ],
      },
      {
        heading: "Refrigeran menentukan lebih daripada harga gas",
        paragraphs: [
          "Plat menyatakan refrigeran — R32, R410A atau R22 pada unit lama — dan kadangkala cas kilang dalam kilogram. Baris itu menentukan harga tambahan (RM 3 per PSI untuk R32 dan R410A, RM 2.50 untuk R22) dan, lebih penting, sama ada sistem itu boleh ditambah langsung.",
          "R22 sedang dihapuskan dan tidak boleh ditukar ganti dengan refrigeran lebih baharu; sistem yang dibina untuk satu tidak boleh diisi dengan yang lain tanpa perbualan yang biasanya berakhir dengan penggantian. R32 mudah terbakar secara sederhana dan dikendalikan berbeza daripada R410A — satu set langkah berjaga yang berbeza, dan sebab untuk tidak mencampur refrigeran antara sistem.",
          "Inilah juga sebabnya juruteknik tidak akan menerima kata pelanggan tentang gas. \"Ia gas baharu\" bukan spesifikasi; plat itu spesifikasi.",
        ],
        table: {
          head: ["Baris pada plat", "Apa yang ia beritahu", "Mengapa ia mengubah harga"],
          rows: [
            ["Kapasiti penyejukan (BTU/j atau kW)", "Jalur HP", "Servis RM 120/140/170 dan cucian RM 160/210/250 mengikut jalur"],
            ["Jenis dan cas refrigeran", "Gas apa yang sistem ambil", "RM 3 per PSI untuk R32/R410A, RM 2.50 untuk R22"],
            ["Arus kadaran", "Apa yang mesin sepatutnya tarik", "Unit yang menarik lebih ialah kerosakan untuk dicari, bukan kerja lebih besar"],
            ["Kod model / produk", "Bahagian mana yang muat", "Papan RM 350–550 atau RM 650–1,500 adalah khusus model"],
            ["Nombor siri", "Usia, dan status jaminan", "Menentukan sama ada tuntutan mungkin sama sekali"],
            ["Voltan dan fasa", "Fasa tunggal 230 V, atau tiga fasa", "Peralatan tiga fasa di luar skop domestik"],
          ],
        },
      },
      {
        heading: "Di mana mencarinya, dan cara mengambil gambarnya",
        paragraphs: [
          "Pada unit dinding, ia biasanya di sebelah kanan atau di bawah, di belakang flap depan atau di sebelah kemasukan paip. Pada cassette, ia selalunya di penjuru panel siling, atau di dalam unit yang hanya boleh dicapai juruteknik — dalam kes itu ambil gambar plat unit luar.",
          "Plat unit luar berada pada panel sisi, biasanya dekat injap servis. Ia membawa keluarga model yang sama dan refrigeran yang sama, yang cukup untuk kebanyakan tujuan.",
          "Gambar betul-betul di hadapan, dengan cahaya di belakang anda, dan ambil dua bingkai: satu plat penuh dan satu dekat kod model. Gambar yang diambil bersudut dengan flash memantul pada foil tidak boleh dibaca, dan itulah yang dihantar kebanyakan orang.",
        ],
      },
      {
        heading: "Nombor siri ialah usia, tetapi hanya pengeluar boleh membacanya",
        paragraphs: [
          "Setiap pengeluar menyandikan tahun — kadangkala bulan — dalam nombor siri, dan setiap pengeluar melakukannya berbeza. Kami tidak menyahkod siri mengikut corak, kerana tekaan salah tentang usia unit lebih teruk daripada tiada tekaan: ia mengubah cadangan baiki-atau-ganti.",
          "Apa yang nombor siri benar-benar untuk ialah jaminan: sistem pengeluar mencarinya dan memberitahu bila unit dibuat dan sama ada ia masih dilindungi. Itu panggilan ke pusat servis jenama, dan ia wajar dibuat sebelum pembaikan mahal pada mesin yang mungkin masih dalam jaminan kompressor lima tahun.",
          "Untuk tarikh pemasangan, rekod jujurnya ialah invois anda sendiri atau dokumen penyerahan daripada pemaju. Jika tiada, plat memberi tarikh pembuatan — yang bukan perkara yang sama.",
        ],
      },
      {
        heading: "Apa yang perlu dihantar untuk harga muktamad",
        paragraphs: [
          "Gambar plat, bilangan unit, dan apa yang mesin sedang lakukan — atau tidak lakukan. Dengan ketiga-tiganya, jalurnya tetap, gasnya diketahui dan bahagian yang mungkin disempitkan kepada keluarga dan bukan tekaan.",
          "Jika plat tidak boleh dibaca, nombor model daripada alat kawalan atau manual ialah pengganti yang baik, dan begitu juga gambar unit itu sendiri: bentuk, saiz dan susunan louvre mengenal pasti kebanyakan model biasa kepada orang yang melihatnya setiap hari.",
          "Ia juga melindungi anda. Sebut harga yang diberi untuk \"unit 1.5 HP\" sedangkan mesin itu cassette 2.5 HP bukan harga lebih murah — ia kerja yang berbeza, dan ia akan dibetulkan pada hari kejadian.",
        ],
      },
    ],
    zh: [
      {
        heading: "一块小牌子，回答四个问题",
        paragraphs: [
          "每台分体机都有一块铭牌 —— 室内机侧面或底下有一张金属或铝箔标签，室外机还有一张。它是这台机器唯一有权威的记录，也是师傅报价之前要看的东西。",
          "上面有四行对客户有意义：制冷量，决定价格档位；冷媒类型，决定这个系统能安全加什么；额定电流，告诉师傅这台机器本该吃多少电；以及型号代码，决定某个零件能不能装。",
          "把这块牌子拍清楚、正面拍，一通电话就从「估」变成「报价」。那是客户能发过来的最有用的东西。",
        ],
      },
      {
        heading: "匹数、BTU、kW，说的是同一件事",
        paragraphs: [
          "马来西亚的报价说匹，铭牌通常写 BTU/h 或 kW，两者是换算关系：1.0 匹约 9,000 BTU/h、1.5 匹约 12,000、2.0 匹约 18,000、2.5 匹约 24,000。铭牌上写 3.5 kW 的，大致是 1.2 匹。",
          "这很要紧，因为我们的公布价目是按匹分档的：1.0–1.5 匹保养 RM 120、2.0–2.5 匹 RM 140、3.0–3.5 匹 RM 170。靠房间看着猜档位，人还没到，价钱就差了 RM 20–50。",
          "变频机的铭牌有时给的是一个范围而不是单值，因为机器会调节。用标称值，不要用最大值 —— 最大值是它短时间能做到的，不是它是谁。",
        ],
      },
      {
        heading: "冷媒决定的不只是加气价钱",
        paragraphs: [
          "铭牌写着冷媒 —— R32、R410A，老机器是 R22 —— 有时还写工厂充注量。这一行决定加气的价（R32 与 R410A 每 PSI RM 3、R22 每 PSI RM 2.50），更要紧的是决定这个系统还能不能加。",
          "R22 正在淘汰，不能和新冷媒互换；为一种设计的系统，不能随便充另一种，这种对话通常以换机收场。R32 有轻微可燃性，操作规范跟 R410A 不同 —— 一套不同的防护，也是不同系统之间不该混用冷媒的理由。",
          "这也是为什么师傅不会采信「是新冷媒啦」这句话。那不是规格；铭牌才是规格。",
        ],
        table: {
          head: ["铭牌上这一行", "它告诉您什么", "为什么改变价钱"],
          rows: [
            ["制冷量（BTU/h 或 kW）", "匹数档位", "保养 RM 120/140/170、清洗 RM 160/210/250 按档位"],
            ["冷媒类型与充注量", "这个系统吃什么气", "R32/R410A 每 PSI RM 3，R22 每 PSI RM 2.50"],
            ["额定电流", "机器本该吃多少", "吃得多是故障要找，不是活更大"],
            ["型号 / 产品代码", "哪个零件能装", "板子是 RM 350–550 还是 RM 650–1,500，按型号"],
            ["序列号", "年龄，以及保修状态", "决定索赔到底有没有可能"],
            ["电压与相数", "单相 230 V，还是三相", "三相设备不在家用范围内"],
          ],
        },
      },
      {
        heading: "在哪找，怎么拍",
        paragraphs: [
          "壁挂机的牌子一般在右侧或底下，藏在前面板后面或者接管口旁边。天花机常常在中框的角上，或者在只有师傅够得着的机身里 —— 那种情况改拍室外机那块。",
          "室外机的牌子在侧板上，通常靠近检修阀。它写着同一系列的型号和同一种冷媒，多数用途够用了。",
          "正面拍、光在您身后，拍两张：一张整块，一张型号代码特写。斜着拍、闪光灯在铝箔上反光的那种，谁也读不出来 —— 而大多数人发的就是那种。",
        ],
      },
      {
        heading: "序列号是年龄，但只有厂家读得懂",
        paragraphs: [
          "每家厂商都把年份（有时连月份）编进序列号，而每家的编法都不一样。我们不靠猜规律去解码序列号，因为猜错年龄比不猜更糟 —— 它会改变「修还是换」的建议。",
          "序列号真正的用途是保修：厂家的系统一查，就知道这台什么时候生产、还在不在保。那通电话该打去品牌服务中心，而且值得在一次昂贵维修之前打 —— 万一压缩机还有五年保修。",
          "安装日期，诚实的记录是您自己的发票，或者开发商交楼的文件。两样都没有，铭牌给的是生产日期，那不是同一件事。",
        ],
      },
      {
        heading: "要一个确定价，发什么",
        paragraphs: [
          "一张铭牌照片、几台、以及机器正在做什么（或者不做什么）。有这三样，档位就定了、冷媒就清楚了、可能的零件也从瞎猜缩小到一个系列。",
          "牌子读不出来，遥控器上或者说明书里的型号是很好的替代；拍一张机器本体的照片也行 —— 形状、大小、出风口的排布，天天见的人认得出大多数常见型号。",
          "这也在保护您自己。机器是 2.5 匹天花机，报价却按「1.5 匹」给，那不是更便宜的价 —— 那是另一个活，而且会在上门那天被修正。",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "Where exactly is the nameplate on a wall-mounted unit?",
        answer:
          "Usually on the right-hand side or underneath the indoor unit, sometimes behind the front flap or beside the pipe entry. If you cannot read it safely, photograph the outdoor unit's plate instead — same model family, same refrigerant.",
      },
      {
        question: "My plate says 3.5 kW. What band is that?",
        answer:
          "Roughly 1.2 HP, so it prices in the 1.0–1.5 HP band: service RM 120, chemical wash RM 160. The band is fixed by the plate, not by the size of the room.",
      },
      {
        question: "Can I tell how old the unit is from the serial number?",
        answer:
          "Not reliably — every manufacturer encodes it differently, and a wrong guess changes a repair-or-replace recommendation. The manufacturer's service centre can look it up, and that is also how a warranty claim starts.",
      },
      {
        question: "The plate is faded. What else can I send?",
        answer:
          "The model number from the remote or the manual, plus a photograph of the unit. Shape, size and louvre layout identify most common models to somebody who works on them daily.",
      },
      {
        question: "Does the plate tell me which gas I need?",
        answer:
          "Yes — it names the refrigerant, and sometimes the factory charge. That line is why we ask before quoting a top-up: R32 and R410A are RM 3 per PSI, R22 is RM 2.50, and they are not interchangeable.",
      },
    ],
    ms: [
      {
        question: "Di mana sebenarnya plat nama pada unit dinding?",
        answer:
          "Biasanya di sebelah kanan atau di bawah unit dalaman, kadangkala di belakang flap depan atau di sebelah kemasukan paip. Jika anda tidak boleh membacanya dengan selamat, ambil gambar plat unit luar — keluarga model sama, refrigeran sama.",
      },
      {
        question: "Plat saya mencatat 3.5 kW. Jalur apa itu?",
        answer:
          "Kira-kira 1.2 HP, jadi ia dihargakan dalam jalur 1.0–1.5 HP: servis RM 120, cucian kimia RM 160. Jalur ditetapkan oleh plat, bukan oleh saiz bilik.",
      },
      {
        question: "Bolehkah saya tahu usia unit daripada nombor siri?",
        answer:
          "Tidak boleh diharap — setiap pengeluar menyandikannya berbeza, dan tekaan salah mengubah cadangan baiki-atau-ganti. Pusat servis pengeluar boleh mencarinya, dan di situlah tuntutan jaminan bermula.",
      },
      {
        question: "Plat sudah pudar. Apa lagi boleh saya hantar?",
        answer:
          "Nombor model daripada alat kawalan atau manual, ditambah gambar unit. Bentuk, saiz dan susunan louvre mengenal pasti kebanyakan model biasa kepada orang yang bekerja dengannya setiap hari.",
      },
      {
        question: "Adakah plat memberitahu gas apa yang saya perlukan?",
        answer:
          "Ya — ia menamakan refrigeran, dan kadangkala cas kilang. Baris itulah sebabnya kami bertanya sebelum menyebut harga tambahan: R32 dan R410A RM 3 per PSI, R22 RM 2.50, dan ia tidak boleh ditukar ganti.",
      },
    ],
    zh: [
      {
        question: "壁挂机的铭牌到底在哪？",
        answer:
          "一般在室内机右侧或者底下，有时在前面板后面或者接管口旁边。读不到又不好操作的话，改拍室外机那块 —— 同系列、同冷媒。",
      },
      {
        question: "铭牌写 3.5 kW，那是哪一档？",
        answer:
          "大约 1.2 匹，所以落在 1.0–1.5 匹档：保养 RM 120、化学清洗 RM 160。档位由铭牌定，不由房间大小定。",
      },
      {
        question: "序列号能看出机器多少年吗？",
        answer:
          "不能靠这个 —— 每家编法不同，猜错会改变「修还是换」的建议。厂家服务中心查得到，保修索赔也是从那儿开始。",
      },
      {
        question: "铭牌磨掉了，还能发什么？",
        answer:
          "遥控器或说明书上的型号，加一张机器照片。形状、大小、出风口排布，天天干这行的人认得出大多数常见型号。",
      },
      {
        question: "铭牌会告诉我该用什么冷媒吗？",
        answer:
          "会 —— 它写着冷媒型号，有时还有工厂充注量。这一行就是我们报加气价之前要先问的原因：R32 与 R410A 每 PSI RM 3、R22 每 PSI RM 2.50，两者不能互换。",
      },
    ],
  },
  related: {
    services: ["servicing", "repair"],
    problems: ["notCooling", "pcb"],
    posts: ["how-an-aircond-works", "aircond-gas-price-malaysia-2026", "aircond-installation-cost-guide"],
  },
};

export default post;
