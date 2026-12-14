import type { BlogPost } from "@/lib/content/types";

const post: BlogPost = {
  slug: "best-aircond-brands-malaysia-2026",
  categoryKey: "guides",
  category: { en: "Buying guides", ms: "Panduan pembelian", zh: "选购指南" },
  title: {
    en: "Daikin, Panasonic or Mitsubishi: what separates them in Malaysia",
    ms: "Daikin, Panasonic atau Mitsubishi: apa yang membezakan mereka di Malaysia",
    zh: "Daikin、Panasonic 还是 Mitsubishi：在马来西亚差在哪里",
  },
  excerpt: {
    en: "The three brands most Malaysian homes end up choosing, compared on the things a repair technician sees: parts, service, noise, price and what breaks.",
    ms: "Tiga jenama yang paling kerap dipilih rumah Malaysia, dibandingkan pada perkara yang dilihat juruteknik: alat ganti, servis, bunyi, harga dan apa yang rosak.",
    zh: "马来西亚住家最常选的三個牌子，按维修技师看得见的东西比较：零件、维修、噪音、价格，以及什么会坏。",
  },
  date: "2026-11-30",
  differentiator: {
    en:
      "This page is a shortlist: which brands are worth looking at in Malaysia and why. It does not tell you which machine suits your room — the judging page does that.",
    ms:
      "Halaman ini senarai pendek: jenama mana yang patut dilihat di Malaysia dan mengapa. Ia tidak memberitahu mesin mana sesuai untuk bilik anda — halaman penilaian melakukannya.",
    zh:
      "这页是候选清单：在马来西亚哪些品牌值得看、为什么。它不会告诉你哪台适合你的房间 —— 那由「怎么判断」那篇负责。",
  },
  readingMinutes: 4,
  image: {
    src: "/blog/best-aircond-brands-malaysia-2026.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "Three white wall-mounted air-cond units of different designs mounted in a row on a bright showroom wall",
      ms: "Tiga unit aircond dinding putih berbeza reka bentuk dipasang sebaris di dinding bilik pameran yang terang",
      zh: "展示间明亮的墙上，三台设计不同的白色壁挂冷气机排成一列",
    },
  },
  body: {
    en: [
      {
        heading: "Start with the part nobody advertises",
        paragraphs: [
          "In this price band, all three brands are built well enough to cool a Malaysian bedroom for a decade. What separates them over that decade is not the spec sheet — it is whether a technician two streets away can get the part that failed, this week.",
          "That single fact decides whether a control board failure is a two-day repair or a three-week wait, and it is almost never on the showroom sticker.",
        ],
      },
      {
        heading: "Daikin: the default, for boring reasons",
        paragraphs: [
          "Daikin has the widest independent parts supply in Malaysia and the most familiar internals. Ask any technician in the Klang Valley which unit they can diagnose fastest, and most will name this one — the fault codes and procedures are documented far beyond the brand's own service network.",
          "The trade-off is that you are not buying novelty. It is the safest choice for a rental, a long-held family home, or a building where access for future servicing matters. It is rarely the quietest at low fan speed and rarely the cheapest.",
        ],
      },
      {
        heading: "Panasonic: the comfort and air-quality angle",
        paragraphs: [
          "Panasonic's entry models tend to run quiet at low speed, with smoother louvre movement, and the brand leans harder into air-treatment features — nanoe, filter variants, and app control on the higher tiers.",
          "The parts picture is narrower than Daikin's. A less common model can mean a dealer-only part or a longer wait, which matters more on an eight-year-old unit than on a new one under warranty.",
        ],
      },
      {
        heading: "Mitsubishi Electric: read the nameplate before you buy",
        paragraphs: [
          "Mitsubishi Electric sits at the premium engineering end of the market in Malaysia, and the name on the box is not always the name on the nameplate. Before you sign, match the exact model number on the unit against the quote — parallel imports and re-badged units are sold under similar names, and the warranty and the parts support follow the model number, not the shop sign.",
          "Both sit above the mass-market brands on price and are known for build quality and quiet operation. Both have thinner independent parts networks, so a repair can take longer and cost more — the machine is excellent, the ecosystem around it is smaller.",
        ],
      },
      {
        heading: "What actually fails, across all three",
        paragraphs: [
          "Drain blockages, dirty coils and dead capacitors are the bulk of what we see, and none of them is brand-specific. Beyond that, older fixed-speed units tend to lose fan-motor bearings; inverter units tend to lose control boards and sensors, which are expensive on any brand.",
          "The one thing that kills all three equally is a coil that is never chemically washed. A blocked coil forces the compressor to run hot and long, and no badge survives that for ten years.",
        ],
      },
      {
        heading: "The four numbers to compare in the shop",
        paragraphs: [
          "Cooling capacity in BTU/h, not the HP printed on the box — the same nominal HP is not the same BTU across brands. Power input in watts at rated capacity. The energy label's star rating. And the price of the unit against the price of a proper installation.",
          "Then ask the question the brochure cannot answer: who services this model near me, and how long does a control board take to arrive?",
        ],
      },
      {
        heading: "Our honest recommendation",
        paragraphs: [
          "For most Malaysian homes, a mid-tier inverter from Daikin or Panasonic, correctly sized and properly installed, is the rational purchase. Mitsubishi if quietness and build quality matter more to you than the cost of a repair in year eight.",
          "And whichever you buy, spend the difference on a good installation. A premium unit installed badly is a worse machine than an ordinary one installed properly.",
        ],
      },
      {
        heading: "Six lines a quotation must have, for any brand",
        paragraphs: [
          "The brand on the box decides what the machine can do; the quotation decides what you actually get. A quote missing any of these six lines is a quote that will be adjusted upward on the day, and the adjustment usually costs more than the difference between two brands.",
        ],
        table: {
          head: ["On the quotation", "Why it matters", "Missing it means"],
          rows: [
            ["Full model number, not the series", "The same series ships in several capacities", "You cannot check efficiency or price afterwards"],
            ["Capacity in HP and BTU", "The room is being matched, or it is not", "Undersized unit, and a compressor that never rests"],
            ["Refrigerant type", "R32 and R410A use different gas and pressures", "A top-up later at the wrong price"],
            ["Pipe run included, in metres", "The commonest line item added on site", "A second invoice for pipe you assumed was included"],
            ["Installation kit: bracket, drain, insulation", "These are the parts that fail first", "Cheap bracket, thin insulation, a drain that sags"],
            ["Warranty registration in writing", "The manufacturer warranty needs a registered unit", "A warranty that cannot be claimed"],
          ],
        },
      },
      {
        heading: "Four questions that separate a dealer from a box-mover",
        paragraphs: [
          "The brand choice narrows itself once you have walked two showrooms. What does not narrow is the difference between the shop that installs well and the one that hands you a carton.",
        ],
        bullets: [
          "How many crews do you have, and who will be at my flat — your staff or a subcontractor?",
          "What is the maximum pipe run you will install without telling me it needs extra gas?",
          "Do you vacuum the line set, and for how long?",
          "If the drain drips in the first month, who comes, and how quickly?",
        ],
      },
    ],
    ms: [
      {
        heading: "Mulakan dengan bahagian yang tiada siapa iklankan",
        paragraphs: [
          "Dalam julat harga ini, ketiga-tiga jenama dibina cukup baik untuk menyejukkan bilik tidur Malaysia selama sedekad. Apa yang membezakan mereka sepanjang dekad itu bukan helaian spesifikasi — tetapi sama ada juruteknik dua jalan dari rumah anda boleh mendapatkan alat ganti yang rosak itu, minggu ini.",
          "Fakta tunggal itu menentukan sama ada kegagalan papan kawalan ialah pembaikan dua hari atau menunggu tiga minggu, dan ia hampir tidak pernah tertera pada pelekat bilik pameran.",
        ],
      },
      {
        heading: "Daikin: pilihan lalai, atas sebab yang membosankan",
        paragraphs: [
          "Daikin mempunyai bekalan alat ganti bebas terluas di Malaysia dan bahagian dalaman yang paling dikenali. Tanya mana-mana juruteknik di Lembah Klang unit mana yang paling cepat mereka diagnosis, dan kebanyakan akan menyebut jenama ini — kod kerosakan dan prosedurnya didokumenkan jauh melebihi rangkaian servis jenama itu sendiri.",
          "Kekurangannya, anda tidak membeli sesuatu yang baharu. Ia pilihan paling selamat untuk rumah sewa, rumah keluarga yang dipegang lama, atau bangunan di mana akses untuk servis masa depan penting. Ia jarang paling senyap pada kelajuan rendah dan jarang paling murah.",
        ],
      },
      {
        heading: "Panasonic: sudut keselesaan dan kualiti udara",
        paragraphs: [
          "Model permulaan Panasonic cenderung berjalan senyap pada kelajuan rendah, dengan pergerakan louvre lebih licin, dan jenama ini lebih menekankan ciri rawatan udara — nanoe, variasi penapis, dan kawalan aplikasi pada tahap lebih tinggi.",
          "Gambaran alat gantinya lebih sempit daripada Daikin. Model yang kurang biasa boleh bermakna alat ganti melalui pengedar sahaja atau tunggu lebih lama, yang lebih penting pada unit berusia lapan tahun daripada unit baharu dalam jaminan.",
        ],
      },
      {
        heading: "Mitsubishi Electric: baca plat nama sebelum membeli",
        paragraphs: [
          "Mitsubishi Electric berada di hujung kejuruteraan premium pasaran Malaysia, dan nama pada kotak bukan selalu nama pada plat nama. Sebelum menandatangani, padankan nombor model tepat pada unit dengan sebut harga — unit import selari dan unit berjenama semula dijual dengan nama yang serupa, dan waranti serta sokongan alat ganti mengikut nombor model, bukan papan tanda kedai.",
          "Kedua-duanya berada di atas jenama pasaran massa dari segi harga dan terkenal dengan kualiti binaan serta operasi senyap. Kedua-duanya mempunyai rangkaian alat ganti bebas yang lebih nipis, jadi pembaikan boleh mengambil masa lebih lama dan lebih mahal — mesinnya cemerlang, ekosistem di sekelilingnya lebih kecil.",
        ],
      },
      {
        heading: "Apa yang sebenarnya rosak, merentas ketiga-tiganya",
        paragraphs: [
          "Saliran tersumbat, gegelung kotor dan kapasitor mati ialah sebahagian besar daripada apa yang kami lihat, dan tiada satu pun khusus jenama. Selain itu, unit kelajuan tetap lama cenderung kehilangan galas motor kipas; unit inverter cenderung kehilangan papan kawalan dan sensor, yang mahal pada mana-mana jenama.",
          "Satu perkara yang membunuh ketiga-tiganya secara sama rata ialah gegelung yang tidak pernah dicuci kimia. Gegelung tersumbat memaksa kompressor berjalan panas dan lama, dan tiada jenama bertahan sepuluh tahun dengan itu.",
        ],
      },
      {
        heading: "Empat angka untuk dibandingkan di kedai",
        paragraphs: [
          "Kapasiti penyejukan dalam BTU/j, bukan HP yang tercetak pada kotak — HP nominal yang sama bukan BTU yang sama merentas jenama. Input kuasa dalam watt pada kapasiti terkadar. Penilaian bintang pada label tenaga. Dan harga unit berbanding harga pemasangan yang betul.",
          "Kemudian tanya soalan yang brosur tidak dapat jawab: siapa yang menservis model ini berhampiran saya, dan berapa lama papan kawalan mengambil masa untuk tiba?",
        ],
      },
      {
        heading: "Saranan jujur kami",
        paragraphs: [
          "Bagi kebanyakan rumah Malaysia, inverter pertengahan daripada Daikin atau Panasonic, disaizkan dengan betul dan dipasang dengan betul, ialah pembelian yang rasional. Mitsubishi jika kesenyapan dan kualiti binaan lebih penting bagi anda daripada kos pembaikan pada tahun kelapan.",
          "Dan apa pun yang anda beli, belanjakan perbezaan itu pada pemasangan yang baik. Unit premium yang dipasang teruk ialah mesin yang lebih buruk daripada unit biasa yang dipasang dengan betul.",
        ],
      },
      {
        heading: "Enam baris yang mesti ada pada sebut harga, bagi mana-mana jenama",
        paragraphs: [
          "Jenama pada kotak menentukan apa mesin itu boleh buat; sebut harga menentukan apa yang anda benar-benar dapat. Sebut harga yang tiada mana-mana daripada enam baris ini ialah sebut harga yang akan dinaikkan pada hari itu, dan penambahannya biasanya lebih mahal daripada perbezaan antara dua jenama.",
        ],
        table: {
          head: ["Pada sebut harga", "Kenapa penting", "Jika tiada"],
          rows: [
            ["Nombor model penuh, bukan siri", "Siri yang sama dijual dalam beberapa kapasiti", "Anda tidak boleh semak kecekapan atau harga kemudian"],
            ["Kapasiti dalam HP dan BTU", "Bilik dipadankan, atau tidak", "Unit terlalu kecil, dan kompressor yang tidak pernah berehat"],
            ["Jenis refrigeran", "R32 dan R410A guna gas serta tekanan berbeza", "Tambah gas kemudian pada harga yang salah"],
            ["Laluan paip termasuk, dalam meter", "Item paling kerap ditambah di tapak", "Invois kedua untuk paip yang anda sangka termasuk"],
            ["Kit pemasangan: braket, saliran, penebat", "Ini bahagian yang gagal dahulu", "Braket murah, penebat nipis, saliran melendut"],
            ["Pendaftaran waranti secara bertulis", "Waranti pengeluar memerlukan unit berdaftar", "Waranti yang tidak boleh dituntut"],
          ],
        },
      },
      {
        heading: "Empat soalan yang memisahkan peniaga daripada penjual kotak",
        paragraphs: [
          "Pilihan jenama menyempit sendiri setelah anda melawat dua bilik pameran. Yang tidak menyempit ialah perbezaan antara kedai yang memasang dengan baik dan kedai yang menyerahkan karton kepada anda.",
        ],
        bullets: [
          "Berapa krew yang anda ada, dan siapa yang akan datang ke flat saya — staf anda atau subkontraktor?",
          "Berapa panjang paip maksimum yang anda pasang tanpa memberitahu saya ia perlu gas tambahan?",
          "Adakah anda memvakum set paip, dan berapa lama?",
          "Jika saliran menitis pada bulan pertama, siapa datang, dan berapa cepat?",
        ],
      },
    ],
    zh: [
      {
        heading: "从没人打广告的那个部分看起",
        paragraphs: [
          "在这个价位段，三个牌子都够扎实，都能替马来西亚的卧室吹十年。十年里把它们分开的，不是规格表 —— 而是隔两条街的技师，这周能不能拿到那个坏掉的零件。",
          "这一件事决定了「换块板」是两天修好，还是等三周，而它几乎永远不会印在展示间的标价牌上。",
        ],
      },
      {
        heading: "Daikin：因为很无聊的原因，成为默认答案",
        paragraphs: [
          "Daikin 在马来西亚的独立零件供应最广，内部结构也最为人熟悉。问巴生谷任何一位技师哪台机诊断最快，多数会说出这个名字 —— 它的故障码和流程在品牌自有网络之外也有大量资料。",
          "代价是您买不到新鲜感。出租房、长住的家、以及未来维修可达性重要的楼，它是最稳的选择。它很少是最安静的，也几乎不是最便宜的。",
        ],
      },
      {
        heading: "Panasonic：舒适与空气品质的角度",
        paragraphs: [
          "Panasonic 的入门机在低速时偏安静，导风板动作也更顺；这个牌子更用力在空气处理上 —— nanoe、各种滤网、高阶机型的 App 控制。",
          "零件面比 Daikin 窄。冷门机型可能只能走代理，或要等更久 —— 这对八年的老机比对新机影响大得多。",
        ],
      },
      {
        heading: "Mitsubishi：两种很不一样的产品",
        paragraphs: [
          "三菱电机在马来西亚属于工程与高端那一端，但盒子上的名字，不一定是铭牌上的名字。签字之前，把机身上确切的型号跟报价单对一遍——平行进口机和换标机用着相似的名字在卖，而保修和零件支持，是跟着型号走的，不是跟着店招走的。",
          "两者在价格上都高于大众品牌，以做工和安静著称。两者的独立零件网都更薄，所以维修更久、更贵 —— 机器很好，围着它的生态比较小。",
        ],
      },
      {
        heading: "三个牌子共同会坏的东西",
        paragraphs: [
          "排水堵塞、盘管脏、电容坏 —— 我们看到的绝大多数都是这三样，跟牌子无关。再往下，老定频机常坏风机马达轴承；变频机常坏控制板和传感器，这在任何牌子都贵。",
          "一样东西能把三个牌子一起杀死：从没做过化学清洗的盘管。盘管堵了，压缩机就烫着、跑着，没有哪个标牌能扛十年。",
        ],
      },
      {
        heading: "在店里该比的四个数字",
        paragraphs: [
          "制冷量要看 BTU/h，不是盒子上的「匹」—— 同样的标称匹数，不同牌子的 BTU 并不相同。额定能力下的输入功率（瓦）。能源标签上的星数。以及机身价格和「一次装对」的价格之比。",
          "然后问宣传册答不出的那个问题：我附近谁修这个型号？一块控制板要等多久？",
        ],
      },
      {
        heading: "我们诚实的建议",
        paragraphs: [
          "对多数马来西亚住家，Daikin 或 Panasonic 的中阶变频机、匹数选对、装得到位，就是理性选择。如果您把安静与做工看得比「第八年的维修费」更重，可以选 Mitsubishi。",
          "不管买哪个，把差价花在安装上。好机器装坏了，比普通机器装对了还差。",
        ],
      },
      {
        heading: "不管什么品牌，报价单上必须有这六行",
        paragraphs: [
          "盒子上的品牌决定机器能做什么；报价单决定您实际拿到什么。少任何一行，就是一份「当天会往上加」的报价，而加上去的钱，往往比两个品牌的差价还多。",
        ],
        table: {
          head: ["报价单上", "为什么重要", "少了的后果"],
          rows: [
            ["完整型号，不是系列名", "同一个系列有好几个匹数在卖", "事后既查不了能效，也比不了价"],
            ["匹数，同时写 BTU", "房间到底有没有对上", "机器偏小，压缩机永远不休息"],
            ["冷媒种类", "R32 和 R410A 的气和压力都不同", "以后加气，价钱加错"],
            ["含多少米管路", "最容易在现场加钱的一项", "收到第二张单，为「以为包含」的管"],
            ["安装配件：支架、排水、保温", "这些是最先坏的部分", "薄支架、薄保温、下垂的排水"],
            ["书面保修登记", "原厂保修要求机器登记过", "一张索赔不了的保修"],
          ],
        },
      },
      {
        heading: "四个问题，分清「做安装的」和「卖箱子的」",
        paragraphs: [
          "走完两间展厅，品牌的选择自己会收窄。收不窄的，是「装得好」和「把纸箱交给你」这两家店之间的差别。",
        ],
        bullets: [
          "你们有几组人？来我家的，是你们自己的员工还是外包？",
          "最长多少米的管路你们会装，而不告诉我需要另外加气？",
          "管线抽不抽真空？抽多久？",
          "第一个月排水滴了，谁回来，多快回来？",
        ],
      },
    ],
  },
  related: {
    services: ["installation", "servicing", "repair"],
    problems: ["notCooling", "noisy"],
  },
  faqs: {
    en: [
      {
        question: "Is a cheaper brand a bad choice?",
        answer: "Not automatically, but the cheap unit usually sits in a range where parts are less available and boards are not stocked locally. On a rental flat that is a fair trade. In a room you sleep in every night for ten years, the difference between brands is small next to the difference between installers.",
      },
      {
        question: "Do parallel imports still make sense?",
        answer: "They can save money and they complicate everything else: the local distributor may decline to honour a warranty on a unit it did not import, and parts for that exact model may not be stocked here. If the saving is small, the warranty and the parts shelf are worth more than the difference.",
      },
      {
        question: "Which matters more, brand or installer?",
        answer: "The installer, by a wide margin, and this is the one claim in this article we would defend with our own money. The same model installed with a vacuumed line set, a correct drain fall and a bracket that does not sag will outlast a premium unit installed in an afternoon.",
      },
      {
        question: "Is the most expensive brand the safest choice?",
        answer:
          "No. What decides the next ten years is whether the parts are available locally and whether the installer did the job properly. A mid-priced unit installed well outlasts a premium one installed in a hurry.",
      },
      {
        question: "Does brand matter more than capacity?",
        answer:
          "Capacity matters more, and placement matters more again. A well-sized unit of any of the major brands beats an oversized one, and a badly placed outdoor unit cancels whatever the badge promised.",
      },
    ],
    ms: [
      {
        question: "Adakah jenama murah pilihan yang buruk?",
        answer: "Tidak secara automatik, tetapi unit murah biasanya berada dalam julat yang alat gantinya kurang tersedia dan papan tidak disimpan secara tempatan. Pada flat sewa, itu pertukaran yang wajar. Di bilik yang anda tidur setiap malam selama sepuluh tahun, perbezaan antara jenama kecil berbanding perbezaan antara pemasang.",
      },
      {
        question: "Adakah import selari masih berbaloi?",
        answer: "Ia boleh menjimatkan wang dan ia merumitkan semua yang lain: pengedar tempatan mungkin menolak menghormati waranti bagi unit yang tidak diimportnya, dan alat untuk model tepat itu mungkin tidak disimpan di sini. Jika penjimatannya kecil, waranti dan rak alat ganti lebih bernilai daripada bezanya.",
      },
      {
        question: "Mana lebih penting, jenama atau pemasang?",
        answer: "Pemasang, dengan jurang yang lebar, dan ini satu-satunya dakwaan dalam artikel ini yang kami sanggup pertahankan dengan wang sendiri. Model yang sama dipasang dengan set paip divakum, cerun saliran betul dan braket yang tidak melendut akan bertahan lebih lama daripada unit premium yang dipasang dalam satu petang.",
      },
      {
        question: "Adakah jenama termahal pilihan paling selamat?",
        answer:
          "Tidak. Yang menentukan sepuluh tahun akan datang ialah sama ada alat ganti ada di pasaran tempatan dan sama ada pemasang melakukannya dengan betul. Unit harga sederhana yang dipasang baik mengatasi unit premium yang dipasang tergesa-gesa.",
      },
      {
        question: "Adakah jenama lebih penting daripada kapasiti?",
        answer:
          "Kapasiti lebih penting, dan kedudukan lebih penting lagi. Unit bersaiz betul daripada mana-mana jenama utama mengalahkan unit terlalu besar, dan unit luar yang salah tempat membatalkan apa yang dijanjikan jenama.",
      },
    ],
    zh: [
      {
        question: "便宜品牌就是坏选择吗？",
        answer: "不一定，但便宜机型通常落在「零件不好找、本地不备电板」的那一档。租屋用，这是个合理的取舍。在您每晚都睡的房间里用十年，品牌之间的差别，比起安装师傅之间的差别，小得多。",
      },
      {
        question: "平行进口还值得吗？",
        answer: "能省钱，但会把其他一切都变复杂：本地总代理可能拒绝对不是它进口的机器负责保修，那个具体型号的零件本地也未必有。如果省下的钱不多，保修和零件货架比那点差价更值钱。",
      },
      {
        question: "品牌和安装师傅，哪个更重要？",
        answer: "师傅，而且差距很大 —— 这是本文里我们愿意用自己的钱去担保的一句话。同一台机器，抽过真空、排水坡度对、支架不下垂，会比一台「装了一个下午」的高级机活得更久。",
      },
      {
        question: "最贵的品牌最保险吗？",
        answer:
          "不是。决定接下来十年的是零件在本地有没有货、安装做得对不对。装得好的中价机，比赶工装好的高价机更耐用。",
      },
      {
        question: "品牌比匹数更重要吗？",
        answer:
          "匹数更重要，摆放位置更重要。尺寸合适的任何大牌都好过匹数过大；室外机放错位置，牌子上写什么都白搭。",
      },
    ],
  },
  };

export default post;
