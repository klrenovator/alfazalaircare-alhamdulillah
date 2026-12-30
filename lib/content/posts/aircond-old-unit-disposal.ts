import type { BlogPost } from "@/lib/content/types";

const post: BlogPost = {
  slug: "aircond-old-unit-disposal",
  categoryKey: "maintenance",
  category: { en: "Maintenance", ms: "Penyelenggaraan", zh: "保养" },
  title: {
    en: "Getting rid of an old air-cond: trade-in value, gas recovery and who takes the unit away",
    ms: "Membuang aircond lama: nilai tukar beli, pemulihan gas dan siapa yang mengambil unit itu",
    zh: "旧冷气怎么处理：折抵值、回收冷媒，以及谁来把机器搬走",
  },
  excerpt: {
    en: "An old split unit is worth real money in copper and aluminium — but the gas inside it is the part that must not go into the air. Here is how disposal should work.",
    ms: "Unit split lama bernilai wang sebenar dalam tembaga dan aluminium — tetapi gas di dalamnya ialah bahagian yang tidak boleh dilepaskan ke udara. Ini cara pelupusan sepatutnya berlaku.",
    zh: "一台旧挂机，铜和铝是真值钱的 —— 但里面那口气，是绝对不能放进空气里的部分。旧机处理该怎么做，一次讲清。",
  },
  date: "2026-11-30",
  pricesChecked: "2026-11-30",
  readingMinutes: 5,
  image: {
    src: "/blog/aircond-old-unit-disposal.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "An old wall-mounted air conditioner taken down and resting on a sheet, with its copper pipes coiled beside it",
      ms: "Unit aircond dinding lama diturunkan dan diletakkan di atas kain, dengan paip tembaganya digulung di sebelahnya",
      zh: "拆下来的旧挂机放在布上，旁边是盘好的铜管",
    },
  },
  body: {
    en: [
      {
        heading: "What an old unit is actually worth",
        paragraphs: [
          "A complete split unit — indoor, outdoor, and the copper between them — carries roughly 2 to 4 kg of copper and a few kilos of aluminium in the coils. At scrap rates that is commonly RM 60 to RM 150 per set, more if the pipe run is long.",
          "A window unit is heavier in steel and lighter in copper, and usually fetches RM 20 to RM 50. Cassettes and floor-standing units vary with size.",
          "That is the honest range. An installer offering \"free removal\" is not doing you a favour; they are keeping the scrap. That is a fine arrangement if the dismantling is done properly — just know which side the value is on.",
        ],
      },
      {
        heading: "The part that matters: the refrigerant",
        paragraphs: [
          "Refrigerant must be recovered into a cylinder, not released. Venting a split system dumps a charge of R32 or R410A into the atmosphere, and R410A has a global warming potential of over 2,000 times CO2. Malaysia regulates refrigeration and air-conditioning equipment under environmental law, and licensed recovery is the standard the industry is moving to.",
          "Practically: a technician with a recovery machine and a cylinder will pump the charge out before cutting anything. A technician who opens a flare and lets it hiss is telling you what kind of outfit they are.",
          "You do not need to police this on every job, but you can ask the question. \"Do you recover the gas or release it?\" is a fair question, and the answer is usually honest.",
        ],
      },
      {
        heading: "Removal, in the right order",
        paragraphs: [
          "Recover the refrigerant, then isolate the power at the breaker, then disconnect and cap the pipes so oil and moisture do not spill, then unbolt the indoor unit from its plate.",
          "On the outdoor side, the bracket comes off the wall last, and the holes are sealed. An installer who leaves an open 2-inch hole in your wall has just installed a route for rain, insects and hot air.",
          "If the new unit uses the same pipe route and the old pipes are in good condition, they can sometimes be reused after a flush — but only if the old system ran R410A or R32 and the pipes are the correct diameter. A 15-year-old R22 line should not carry a new R32 unit; the oil is incompatible and the pipe may be thin-walled.",
        ],
      },
      {
        heading: "Where the unit goes after it leaves",
        paragraphs: [
          "Most old units go to a scrap dealer, who strips the copper, aluminium and steel and sells them on. That is genuine recycling, and it runs through thousands of small kedai besi buruk across the country.",
          "The compressor contains oil and is the awkward part; a responsible dealer drains it. The PCB and capacitor are electronic waste and should not go into household rubbish, though in practice many do.",
          "If you want to be deliberate about it, ask the installer where the unit is going, and prefer a company that can answer in one sentence. If you are replacing several units in a building, ask for a disposal note listing what was removed — useful for asset records.",
        ],
      },
      {
        heading: "When the old unit is still working",
        paragraphs: [
          "A working unit has a second life: sell it, donate it, or move it to another room. A used 1 HP split in decent condition sells privately for RM 250 to RM 600 depending on age and brand, and a dismantle-and-relocate job costs RM 150 to RM 300 including gas.",
          "If you are moving house, relocating the unit is often cheaper than buying new — but only if the unit is under about seven years old and the new home's pipe route is not dramatically longer.",
          "Never store a removed unit on its side for months without capping the pipes. Moisture gets in, the oil absorbs it, and the compressor you were saving becomes scrap anyway.",
        ],
      },
      {
        heading: "Replacing rather than adding",
        paragraphs: [
          "If you are swapping an old unit for a new one on the same wall, do the swap in a single visit so the wall is opened once, the bracket is reused only if it is sound, and the old unit leaves on the same van.",
          "Ask for the electrical circuit to be checked while the wall is open: an old 15-amp point feeding a modern inverter is usually fine, but a shared circuit or a degraded cable is not, and it is far cheaper to fix now.",
          "And keep the paperwork — the new unit's serial number, the installer's warranty, and the disposal note. When the next technician asks what is behind that wall, you will have an answer instead of a guess.",
        ],
      },
      {
        heading: "What happens to each part once it leaves",
        paragraphs: [
          "An old split unit is not one object; it is five materials with different destinations. Knowing which is which explains why a workshop will take one for free and charge for another.",
        ],
        table: {
          head: ["Part", "Where it goes", "What it is worth"],
          rows: [
            ["Refrigerant", "Recovered into a cylinder, then reclaimed", "Nothing to you, but venting it is not acceptable"],
            ["Compressor", "Scrap metal, after the oil is drained", "Weight value, and it is the heaviest part"],
            ["Copper pipe and coil", "Scrap merchant, sold by weight", "The reason some workshops collect for free"],
            ["Board and wiring", "E-waste, not general rubbish", "Small, and worth separating"],
            ["Casing and brackets", "Metal scrap, or reuse if sound", "Little, but a good bracket is worth keeping"],
            ["Gas cylinder and fittings", "Returned to the workshop", "Belongs to whoever brought it"],
          ],
        },
      },
    ],
    ms: [
      {
        heading: "Nilai sebenar unit lama",
        paragraphs: [
          "Satu set split lengkap — dalaman, luaran, dan tembaga di antaranya — membawa kira-kira 2 hingga 4 kg tembaga dan beberapa kilogram aluminium dalam gegelung. Pada kadar besi buruk, itu lazimnya RM 60 hingga RM 150 sesetengah, lebih jika larian paip panjang.",
          "Unit tingkap lebih berat dalam keluli dan lebih ringan dalam tembaga, dan biasanya mendapat RM 20 hingga RM 50. Kaset dan unit berdiri lantai berbeza mengikut saiz.",
          "Itulah julat yang jujur. Pemasang yang menawarkan \"buang percuma\" bukan sedang berbuat baik; mereka menyimpan besi buruk itu. Itu susunan yang wajar jika kerja menanggalkannya betul — cuma ketahui di sebelah mana nilainya.",
        ],
      },
      {
        heading: "Bahagian yang penting: refrigeran",
        paragraphs: [
          "Refrigeran mesti dipulihkan ke dalam silinder, bukan dilepaskan. Melepaskan sistem split membuang cas R32 atau R410A ke atmosfera, dan R410A mempunyai potensi pemanasan global melebihi 2,000 kali CO2. Malaysia mengawal selia peralatan penyejukan dan penghawa dingin di bawah undang-undang alam sekitar, dan pemulihan berlesen ialah standard yang dituju industri.",
          "Secara praktikal: juruteknik dengan mesin pemulihan dan silinder akan mengepam cas keluar sebelum memotong apa-apa. Juruteknik yang membuka flare dan membiarkannya berdesis sedang memberitahu anda jenis bengkel mereka.",
          "Anda tidak perlu mengawal perkara ini pada setiap kerja, tetapi anda boleh bertanya. \"Adakah anda memulihkan gas atau melepaskannya?\" ialah soalan yang wajar, dan jawapannya selalunya jujur.",
        ],
      },
      {
        heading: "Menanggalkan, mengikut urutan betul",
        paragraphs: [
          "Pulihkan refrigeran, kemudian asingkan kuasa pada pemutus, kemudian tanggalkan dan tutup paip supaya minyak dan kelembapan tidak tumpah, kemudian buka bolt unit dalaman daripada platnya.",
          "Di sebelah luar, pendakap ditanggalkan dari dinding terakhir, dan lubangnya ditutup. Pemasang yang meninggalkan lubang 2 inci terbuka di dinding anda baru sahaja memasang laluan untuk hujan, serangga dan udara panas.",
          "Jika unit baharu menggunakan laluan paip sama dan paip lama dalam keadaan baik, ia kadangkala boleh digunakan semula selepas dibilas — tetapi hanya jika sistem lama menggunakan R410A atau R32 dan diameter paip betul. Talian R22 berusia 15 tahun tidak patut membawa unit R32 baharu; minyaknya tidak serasi dan paipnya mungkin berdinding nipis.",
        ],
      },
      {
        heading: "Ke mana unit itu pergi selepas itu",
        paragraphs: [
          "Kebanyakan unit lama pergi ke peniaga besi buruk, yang mengasingkan tembaga, aluminium dan keluli lalu menjualnya. Itu kitar semula sebenar, dan ia berjalan melalui ribuan kedai besi buruk kecil di seluruh negara.",
          "Pemampat mengandungi minyak dan bahagian yang janggal; peniaga bertanggungjawab mengalirkannya. Papan litar dan kapasitor ialah sisa elektronik dan tidak patut masuk sampah rumah, walaupun pada praktiknya banyak yang masuk.",
          "Jika anda mahu bersungguh-sungguh, tanya pemasang ke mana unit itu dibawa, dan utamakan syarikat yang boleh menjawab dalam satu ayat. Jika anda menggantikan beberapa unit dalam sesebuah bangunan, minta nota pelupusan menyenaraikan apa yang diambil — berguna untuk rekod aset.",
        ],
      },
      {
        heading: "Apabila unit lama masih berfungsi",
        paragraphs: [
          "Unit yang berfungsi ada hayat kedua: jual, derma, atau pindahkan ke bilik lain. Split 1 HP terpakai dalam keadaan baik dijual secara persendirian pada RM 250 hingga RM 600 bergantung usia dan jenama, dan kerja tanggal-pindah berharga RM 150 hingga RM 300 termasuk gas.",
          "Jika anda berpindah rumah, memindahkan unit selalunya lebih murah daripada membeli baharu — tetapi hanya jika unit itu di bawah kira-kira tujuh tahun dan laluan paip rumah baharu tidak jauh lebih panjang.",
          "Jangan simpan unit yang ditanggalkan mengiring selama berbulan-bulan tanpa menutup paip. Kelembapan masuk, minyak menyerapnya, dan pemampat yang anda cuba selamatkan tetap menjadi besi buruk.",
        ],
      },
      {
        heading: "Mengganti dan bukan menambah",
        paragraphs: [
          "Jika anda menukar unit lama dengan unit baharu di dinding sama, lakukan pertukaran dalam satu lawatan supaya dinding dibuka sekali, pendakap diguna semula hanya jika kukuh, dan unit lama keluar dengan van yang sama.",
          "Minta litar elektrik diperiksa semasa dinding terbuka: titik 15 amp lama yang memberi kuasa kepada inverter moden biasanya baik, tetapi litar dikongsi atau kabel yang sudah merosot tidak, dan jauh lebih murah dibaiki sekarang.",
          "Dan simpan dokumen — nombor siri unit baharu, jaminan pemasang, dan nota pelupusan. Apabila juruteknik seterusnya bertanya apa di sebalik dinding itu, anda ada jawapan, bukan tekaan.",
        ],
      },
      {
        heading: "Apa berlaku pada setiap bahagian selepas ia dibawa pergi",
        paragraphs: [
          "Unit split lama bukan satu objek; ia lima bahan dengan destinasi berbeza. Mengetahui yang mana satu menjelaskan mengapa sesetengah bengkel mengambilnya percuma dan yang lain mengenakan bayaran.",
        ],
        table: {
          head: ["Bahagian", "Ke mana ia pergi", "Nilai untuk anda"],
          rows: [
            ["Refrigeran", "Dipulihkan ke silinder, kemudian dipulihkan semula", "Tiada untuk anda, tetapi melepaskannya tidak wajar"],
            ["Kompressor", "Logam sekerap, selepas minyaknya disalirkan", "Nilai berat, dan ia bahagian paling berat"],
            ["Paip tembaga dan gegelung", "Peniaga sekerap, dijual mengikut berat", "Sebab sesetengah bengkel mengutip percuma"],
            ["Papan dan pendawaian", "Sisa elektronik, bukan sampah biasa", "Kecil, dan wajar diasingkan"],
            ["Selongsong dan braket", "Sekerap logam, atau guna semula jika kukuh", "Sedikit, tetapi braket baik wajar disimpan"],
            ["Silinder gas dan kelengkapan", "Dipulangkan ke bengkel", "Milik sesiapa yang membawanya"],
          ],
        },
      },
    ],
    zh: [
      {
        heading: "一台旧机到底值多少",
        paragraphs: [
          "一整台挂机 —— 室内机、室外机、中间那段铜管 —— 大概有 2 到 4 公斤铜，盘管里还有几公斤铝。按废料价，一套通常 RM 60 到 RM 150，管路长一点的更多。",
          "窗机钢多铜少，一般 RM 20 到 RM 50。卡式机和座地机看尺寸。",
          "这就是诚实的区间。说「免费帮你搬走」的安装师傅不是在帮你忙 —— 他收的是那堆废料。只要拆得规范，这样安排没问题，你只要知道值钱的东西在哪一头。",
        ],
      },
      {
        heading: "真正要紧的部分：冷媒",
        paragraphs: [
          "冷媒必须回收进钢瓶，不能放掉。把一台挂机的冷媒排进大气，R410A 的全球暖化潜能是二氧化碳的两千倍以上。马来西亚在环境法下监管制冷与空调设备，持证回收是行业正在转向的标准。",
          "实际操作：有回收机和钢瓶的技师，会在动刀之前把冷媒抽走。一上来就拧开喇叭口、让它「嘶」一声跑光的技师，已经告诉你这是哪一路的队伍了。",
          "你不需要每单都去监督，但可以问一句。「冷媒是回收还是放掉？」这是个合理的问题，答案通常也老实。",
        ],
      },
      {
        heading: "拆机的正确顺序",
        paragraphs: [
          "先收冷媒，再在断路器断开电源，然后拆管、封口，别让冷冻油和水气洒出来，最后把室内机从挂板上卸下。",
          "室外这边，支架最后才从墙上拆，拆完的洞要封。在墙上留个两吋的开口，等于给雨水、虫子和热气开了一条路。",
          "如果新机走同一条管、旧管状态又好，冲洗之后有时可以再用 —— 但前提是旧系统走的是 R410A 或 R32，而且管径对得上。十五年的 R22 管不该拿来带新的 R32 机：油不相容，管壁也可能太薄。",
        ],
      },
      {
        heading: "机器离开你家之后去哪",
        paragraphs: [
          "多数旧机流到废料商那里，拆出铜、铝、钢再卖。这是真正的回收，全国上千家小五金废料店都在做这条链。",
          "麻烦的是压缩机，里面有油；负责的商家会把油放干净。电路板和电容属于电子废弃物，不该丢进家用垃圾桶 —— 虽然现实里很多都丢了。",
          "想做得讲究一点，就问安装师傅机器送去哪，优先选那种一句话就能答上来的公司。如果是整栋楼换好几台，要一张列明拆走什么的处理单 —— 资产记录用得上。",
        ],
      },
      {
        heading: "旧机还能用的时候",
        paragraphs: [
          "还能用的机器有第二次生命：卖掉、送人、或者搬到另一个房间。状况不错的二手 1 匹挂机，私人转手 RM 250 到 RM 600，看年份和品牌；拆装搬迁含加气 RM 150 到 RM 300。",
          "搬家的话，搬机往往比买新机便宜 —— 但前提是机器在七年以内，而且新家的管路不能长太多。",
          "拆下来的机器千万不要侧放几个月又不封管。水气进去、冷冻油吸水，你想保住的那台压缩机，最后还是废料。",
        ],
      },
      {
        heading: "以旧换新，而不是单纯加装",
        paragraphs: [
          "同一面墙旧机换新机，最好一次上门做完：墙只开一次，支架只在还牢固时才沿用，旧机同一辆车载走。",
          "趁墙面还开着，让对方顺手检查电路：给现代变频机供电的旧 15A 插座通常没问题，但共用回路或老化电缆不行 —— 现在修便宜得多。",
          "单据都留着 —— 新机机身编号、安装保用、处理单。下次技师问「这墙里是什么」，你拿得出答案，而不是靠猜。",
        ],
      },
      {
        heading: "搬走之后，每个部件去了哪里",
        paragraphs: [
          "一台旧分体机不是一个整体，是五种材料，去向各不相同。弄清楚哪个是哪个，就明白为什么有的工场免费收、有的要收费。",
        ],
        table: {
          head: ["部件", "去了哪里", "对您值多少"],
          rows: [
            ["冷媒", "回收进钢瓶，再行再生", "对您不值钱，但直接放掉是不对的"],
            ["压缩机", "放掉机油后当废金属", "按重量算，也是最重的那块"],
            ["铜管与盘管", "废料商，按公斤收", "这就是有些工场愿意免费来收的原因"],
            ["电板与电线", "电子废弃物，不是普通垃圾", "量小，但该分开"],
            ["机壳与支架", "废金属，完好可再用", "不多，但好支架值得留"],
            ["钢瓶与接头", "还给工场", "谁带来的归谁"],
          ],
        },
      },
    ],
  },
  related: {
    services: ["installation", "repair"],
    problems: ["notCooling", "compressor"],
    posts: ["aircond-lifespan-malaysia", "buying-a-used-aircond", "aircond-repair-or-replace"],
  },
  faqs: {
    en: [
      {
        question: "Can I sell my old air-cond unit?",
        answer: "You can sell the metal, and a scrap merchant will pay by weight, but the amount rarely justifies arranging transport yourself. Most owners get the better end of the deal by letting the installing workshop take it as part of the new job, with the gas recovered properly.",
      },
      {
        question: "Is it legal to just release the gas into the air?",
        answer: "It is not something we will do, and it is not something a household should accept quietly. Refrigerant is recovered into a cylinder, and a workshop with the right equipment will say so when asked. If a crew simply cuts the pipes, that is the answer you needed.",
      },
      {
        question: "Do I need to remove the old bracket too?",
        answer: "If the new unit is the same size and the bracket is sound, it can be reused — and reusing a good bracket is normal. If it is rusted, bent or was never right for the wall, remove it with the unit, because the next failure would be a falling machine, not a leak.",
      },
      {
        question: "Does the old unit's gas get released when it is removed?",
        answer:
          "It should not. A proper removal pumps the refrigerant back into the outdoor unit and closes the valves, or recovers it into a cylinder. Anyone who vents it to save ten minutes is breaking the law and leaving oil in the pipes.",
      },
      {
        question: "Is it worth removing the old unit myself to save money?",
        answer:
          "Rarely. The line set holds pressure and oil, and a cut in the wrong place sprays both. The trade-in value of a scrap unit is small; damage to a wall, a ceiling or an eye is not.",
      },
    ],
    ms: [
      {
        question: "Bolehkah saya menjual unit aircond lama?",
        answer: "Anda boleh menjual logamnya, dan peniaga sekerap akan membayar mengikut berat, tetapi jumlahnya jarang berbaloi untuk menguruskan pengangkutan sendiri. Kebanyakan pemilik mendapat bahagian yang lebih baik dengan membiarkan bengkel pemasang mengambilnya sebagai sebahagian kerja baharu, dengan gas dipulihkan dengan betul.",
      },
      {
        question: "Adakah sah melepaskan gas ke udara begitu sahaja?",
        answer: "Ia bukan sesuatu yang kami akan lakukan, dan bukan sesuatu yang isi rumah patut terima secara senyap. Refrigeran dipulihkan ke silinder, dan bengkel dengan peralatan betul akan menyatakannya apabila ditanya. Jika krew hanya memotong paip, itulah jawapan yang anda perlukan.",
      },
      {
        question: "Perlukah braket lama ditanggalkan juga?",
        answer: "Jika unit baharu sama saiz dan braket kukuh, ia boleh digunakan semula — dan menggunakan semula braket yang baik itu normal. Jika ia berkarat, bengkok atau tidak pernah sesuai untuk dinding itu, tanggalkannya bersama unit, kerana kegagalan seterusnya ialah mesin jatuh, bukan kebocoran.",
      },
      {
        question: "Adakah gas unit lama dilepaskan semasa ia ditanggalkan?",
        answer:
          "Tidak sepatutnya. Penanggalan yang betul mengepam refrigeran kembali ke unit luar dan menutup injap, atau memulihkannya ke silinder. Sesiapa yang melepaskannya untuk jimat sepuluh minit melanggar undang-undang dan meninggalkan minyak dalam paip.",
      },
      {
        question: "Berbaloi ke jika saya tanggalkan unit lama sendiri untuk jimat?",
        answer:
          "Jarang. Set paip menyimpan tekanan dan minyak, dan potongan di tempat salah menyembur kedua-duanya. Nilai sekerap unit kecil; kerosakan pada dinding, siling atau mata tidak.",
      },
    ],
    zh: [
      {
        question: "旧冷气可以卖钱吗？",
        answer: "可以卖金属，废料商会按公斤给钱，但那点钱很少值得您自己去安排运输。多数业主的更好做法，是让来装的工场顺带搬走，并且把冷媒按规定回收。",
      },
      {
        question: "直接把冷媒放到空气里，合法吗？",
        answer: "那不是我们会做的事，也不是住户该默默接受的。冷媒要回收进钢瓶，有设备的工场被问到时会说得出。如果一组人上来就把管子剪了，答案您已经拿到了。",
      },
      {
        question: "旧支架要不要一起拆掉？",
        answer: "新机同尺寸、支架还结实，可以沿用 —— 沿用好的支架是正常的。要是锈了、弯了、或者本来就不适合那面墙，就跟着机器一起拆：下一次的故障会是机器掉下来，不是漏气。",
      },
      {
        question: "拆机时旧机的冷媒会被放掉吗？",
        answer:
          "不该。正确拆法是先把冷媒泵回室外机并关阀，或用回收机收进钢瓶。为了省十分钟直接放空的，既违法，也会让管路里留下冷冻油。",
      },
      {
        question: "自己拆旧机省钱值得吗？",
        answer:
          "通常不值得。管路里带压力和冷冻油，切错位置两样一起喷出来。旧机当废料值不了多少，弄坏墙面、吊顶或眼睛的代价不小。",
      },
    ],
  },
  };

export default post;
