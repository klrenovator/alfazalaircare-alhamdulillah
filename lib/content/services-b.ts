import type { ServiceContent } from "@/lib/content/types";

/* ────────────────────────────────────────────────────────────────────────────
   Chemical overhaul · Repair · Gas top-up
   ──────────────────────────────────────────────────────────────────────────── */

export const chemicalOverhaul: ServiceContent = {
  route: "chemicalOverhaul",
  slug: "chemical-overhaul",
  name: { en: "Chemical Overhaul", ms: "Overhaul Kimia", zh: "化学大修" },
  shortName: { en: "Chemical overhaul", ms: "Overhaul kimia", zh: "化学大修" },
  headline: {
    en: "Full chemical overhaul for units that have been neglected",
    ms: "Overhaul kimia penuh untuk unit yang diabaikan",
    zh: "重度化学大修，专为长期未保养的空调",
  },
  summary: {
    en: "The indoor unit comes off the wall and every component is cleaned on the ground — the deepest clean available short of replacing the unit.",
    ms: "Unit dalaman ditanggalkan dari dinding dan setiap komponen dicuci di lantai — cucian paling mendalam selain menggantikan unit.",
    zh: "整台室内机拆下，每个部件在地面彻底清洗 —— 除更换新机外最彻底的清洁方式。",
  },
  description: {
    en: [
      "An overhaul is for the unit that has gone years without proper cleaning, or that still smells and underperforms after a wash. We recover the refrigerant, disconnect and remove the indoor unit, then clean the evaporator, blower, casing, drain pan and drain hose individually with chemical treatment and high-pressure rinsing.",
      "Because the coil is off the wall, we can clean the back face — the part a chemical wash cannot reach and where most of the biological growth sits in heavily fouled units.",
      "We then re-install, pressure-test, vacuum and recharge to the correct weight, and run a full commissioning check. It is a bigger job than a wash, and we will only recommend it where it is genuinely warranted.",
    ],
    ms: [
      "Overhaul untuk unit yang telah bertahun tanpa cucian betul, atau yang masih berbau dan kurang berkesan selepas cucian. Kami pulihkan refrigeran, tanggalkan unit dalaman, kemudian cuci penyejat, blower, selongsong, dulang saliran dan hos saliran satu demi satu dengan rawatan kimia dan pembilasan tekanan tinggi.",
      "Kerana gegelung ditanggalkan dari dinding, kami boleh mencuci bahagian belakang — bahagian yang tidak dicapai cuci kimia dan tempat kebanyakan pertumbuhan biologi pada unit yang sangat kotor.",
      "Kami kemudian pasang semula, uji tekanan, vakum dan isi semula mengikut berat yang betul, serta jalankan semakan pentauliahan penuh. Ia kerja lebih besar daripada cucian, dan kami hanya mencadangkannya bila benar-benar wajar.",
    ],
    zh: [
      "化学大修适用于多年未正确清洗、或清洗后仍有异味与性能不足的空调。我们先回收冷媒、拆下室内机，再以化学处理与高压冲洗逐一清洁蒸发器、风轮、外壳、接水盘与排水管。",
      "由于盘管已离开墙面，我们可以清洗背面 —— 这是化学清洗触及不到、也是重度脏污空调中生物膜最多的位置。",
      "之后重新安装、保压测试、抽真空并按标准重量充注冷媒，最后做完整调试。它比清洗工程更大，我们只在确实需要时才建议。",
    ],
  },
  includes: {
    en: [
      "Refrigerant recovery before dismantling",
      "Complete removal of the indoor unit",
      "Individual cleaning of coil (front and back), blower and casing",
      "Drain pan, drain hose and blower housing deep clean",
      "Re-installation, pressure test, vacuum and recharge to weight",
      "Full commissioning with temperature readings",
    ],
    ms: [
      "Pemulihan refrigeran sebelum menanggalkan unit",
      "Penanggalan penuh unit dalaman",
      "Pembersihan individu gegelung (depan dan belakang), blower dan selongsong",
      "Cucian mendalam dulang saliran, hos saliran dan perumahan blower",
      "Pemasangan semula, ujian tekanan, vakum dan isi semula mengikut berat",
      "Pentauliahan penuh dengan bacaan suhu",
    ],
    zh: [
      "拆卸前回收冷媒",
      "完整拆下室内机",
      "逐一清洗盘管（正反面）、风轮与外壳",
      "深度清洗接水盘、排水管与风轮壳",
      "重新安装、保压测试、抽真空并按重量充注",
      "含温度读数的完整调试",
    ],
  },
  excludes: {
    en: [
      "Replacement parts if the dismantling reveals a failed component",
      "Pipe replacement — quoted separately if the existing line set fails the pressure test",
      "Wall repair beyond making good the bracket holes",
    ],
    ms: [
      "Alat ganti jika penanggalan mendedahkan komponen yang rosak",
      "Penggantian paip — disebut harga berasingan jika laluan paip sedia ada gagal ujian tekanan",
      "Pembaikan dinding melebihi menutup lubang braket",
    ],
    zh: [
      "拆解后发现损坏部件所需的更换零件",
      "更换管线 —— 若现有管线未能通过保压测试则另行报价",
      "挂架孔位修补以外的墙面修复",
    ],
  },
  bestFor: {
    en: "Units 3+ years without a deep clean, persistent smell after a wash, or heavy grease and dust build-up.",
    ms: "Unit 3+ tahun tanpa cucian mendalam, bau berterusan selepas cucian, atau himpunan gris dan habuk yang tebal.",
    zh: "3 年以上未深度清洗、清洗后异味仍在，或油污粉尘堆积严重的空调。",
  },
  recommendedInterval: {
    en: "Every 2–3 years for most homes, or as needed for heavy-use units.",
    ms: "Setiap 2–3 tahun untuk kebanyakan rumah, atau mengikut keperluan bagi unit penggunaan berat.",
    zh: "多数住家每 2–3 年一次，重度使用则视情况而定。",
  },
  faqs: {
    en: [
      {
        question: "Is an overhaul worth it, or should I replace the unit?",
        answer:
          "If the unit is under about eight years old and the compressor and coil are sound, an overhaul restores performance for a fraction of replacement cost. If the coil is corroded through, the compressor is failing, or the unit is over ten years old and parts are scarce, replacement usually makes more financial sense. We will give you both numbers.",
      },
      {
        question: "How long does it take?",
        answer:
          "A wall-mounted overhaul is typically 3–5 hours. Cassette units take longer. We prefer to schedule overhauls as the first job of the day so the unit is not left open.",
      },
      {
        question: "Will I lose my gas?",
        answer:
          "We recover the refrigerant into a cylinder before dismantling and recharge it afterwards, topping up only what was lost. A properly done overhaul does not dump refrigerant into the atmosphere.",
      },
    ],
    ms: [
      {
        question: "Adakah overhaul berbaloi, atau patut saya ganti unit?",
        answer:
          "Jika unit berusia bawah lapan tahun dan kompressor serta gegelung masih baik, overhaul memulihkan prestasi pada sebahagian kecil kos penggantian. Jika gegelung sudah berkarat tembus, kompressor gagal, atau unit melebihi sepuluh tahun dan alat ganti sukar, penggantian biasanya lebih wajar dari segi kewangan. Kami akan berikan kedua-dua angka.",
      },
      {
        question: "Berapa lama ia mengambil masa?",
        answer:
          "Overhaul unit dinding biasanya 3–5 jam. Unit cassette mengambil masa lebih lama. Kami utamakan overhaul sebagai kerja pertama hari itu supaya unit tidak dibiarkan terbuka.",
      },
      {
        question: "Adakah gas saya akan hilang?",
        answer:
          "Kami memulihkan refrigeran ke dalam silinder sebelum menanggalkan dan mengisinya semula selepas itu, hanya menambah apa yang hilang. Overhaul yang betul tidak melepaskan refrigeran ke atmosfera.",
      },
    ],
    zh: [
      {
        question: "化学大修值得做，还是该换新机？",
        answer:
          "若机龄约八年以下、压缩机与盘管状况良好，大修能以更换成本的一小部分恢复性能。若盘管已锈穿、压缩机濒临故障，或机龄超过十年且零件难找，更换通常更划算。我们会把两边的数字都给您。",
      },
      {
        question: "需要多久？",
        answer:
          "壁挂机大修一般 3–5 小时，天花机更久。我们倾向把大修安排在当天第一项工作，避免机器长时间敞开。",
      },
      {
        question: "冷媒会流失吗？",
        answer:
          "我们会在拆卸前把冷媒回收进钢瓶，装回后再充注，只补充实际损耗的部分。规范施工不会把冷媒排放到大气中。",
      },
    ],
  },
};

export const repair: ServiceContent = {
  route: "repair",
  slug: "repair",
  name: { en: "Air-cond Repair", ms: "Pembaikan Aircond", zh: "空调维修" },
  shortName: { en: "Repair", ms: "Pembaikan", zh: "维修" },
  headline: {
    en: "Diagnosis first, repair second — and an honest verdict",
    ms: "Diagnosis dahulu, pembaikan kemudian — dan keputusan yang jujur",
    zh: "先诊断，后维修 —— 并给出诚实的结论",
  },
  summary: {
    en: "Not cooling, leaking, tripping or dead? We test the actual cause, quote before touching anything, and tell you when replacement beats repair.",
    ms: "Tidak sejuk, bocor, trip atau mati? Kami uji punca sebenar, sebut harga sebelum menyentuh apa-apa, dan beritahu bila penggantian lebih baik daripada pembaikan.",
    zh: "不冷、漏水、跳电或无法开机？我们找出真正原因，动手前先报价，并坦白告知何时换机比维修更划算。",
  },
  description: {
    en: [
      "Repair starts with measurement, not guesswork. We check supply voltage, running current, gas pressures, coil and ambient temperatures, capacitor values, fan motor windings and control-board outputs before we recommend any part.",
      "You get a written diagnosis and a fixed price for the repair before work begins. If the fault is something simple — a clogged drain, a dirty filter, a remote in the wrong mode — we will fix it and charge accordingly, not sell you a part you do not need.",
      "Where a repair is not economical, we say so and give you the replacement figure alongside it. The decision stays yours.",
    ],
    ms: [
      "Pembaikan bermula dengan pengukuran, bukan tekaan. Kami semak voltan bekalan, arus berjalan, tekanan gas, suhu gegelung dan persekitaran, nilai kapasitor, belitan motor kipas dan keluaran papan kawalan sebelum mencadangkan apa-apa alat ganti.",
      "Anda mendapat diagnosis bertulis dan harga tetap untuk pembaikan sebelum kerja bermula. Jika kerosakan sesuatu yang mudah — saliran tersumbat, penapis kotor, alat kawalan dalam mod salah — kami betulkan dan caj sewajarnya, bukan menjual alat ganti yang tidak diperlukan.",
      "Jika pembaikan tidak ekonomi, kami beritahu dan berikan angka penggantian di sebelahnya. Keputusan tetap di tangan anda.",
    ],
    zh: [
      "维修从测量开始，而不是猜测。在建议更换任何零件之前，我们会检查供电电压、运行电流、冷媒压力、盘管与环境温度、电容容量、风扇电机绕组与控制板输出。",
      "动工前，您会拿到书面诊断与固定维修价格。若问题很简单 —— 排水堵塞、滤网脏、遥控器模式错误 —— 我们照实收费，不会推销不需要的零件。",
      "若维修不划算，我们会直说，并把换机的数字一并给您。决定权始终在您手上。",
    ],
  },
  includes: {
    en: [
      "Full electrical and refrigeration diagnostic",
      "Written diagnosis and fixed price before work",
      "Repair using the agreed part and specification",
      "Post-repair test: cooling, drainage, electrical draw",
      "Workmanship warranty on the repair",
    ],
    ms: [
      "Diagnostik elektrik dan penyejukan penuh",
      "Diagnosis bertulis dan harga tetap sebelum kerja",
      "Pembaikan menggunakan alat ganti dan spesifikasi yang dipersetujui",
      "Ujian selepas pembaikan: penyejukan, saliran, tarikan elektrik",
      "Waranti kerja pada pembaikan",
    ],
    zh: [
      "完整电气与制冷诊断",
      "动工前的书面诊断与固定价格",
      "使用双方同意的零件与规格进行维修",
      "修后测试：制冷、排水、电流",
      "维修施工保修",
    ],
  },
  excludes: {
    en: [
      "The cost of parts, which is quoted separately and itemised",
      "Repairs to a second fault found after the first is fixed — quoted separately",
    ],
    ms: [
      "Kos alat ganti, yang disebut harga berasingan dan diperincikan",
      "Pembaikan kerosakan kedua yang ditemui selepas yang pertama dibaiki — disebut harga berasingan",
    ],
    zh: [
      "零件费用 —— 另行报价并逐项列明",
      "修好第一个故障后发现的第二个故障 —— 另行报价",
    ],
  },
  bestFor: {
    en: "Any unit that is not cooling, leaking, noisy, tripping or refusing to start.",
    ms: "Mana-mana unit yang tidak sejuk, bocor, bising, trip atau enggan hidup.",
    zh: "任何不冷、漏水、噪音、跳电或无法启动的空调。",
  },
  recommendedInterval: {
    en: "As needed — but regular servicing prevents most of it.",
    ms: "Mengikut keperluan — tetapi servis berkala mencegah kebanyakannya.",
    zh: "按需 —— 但定期保养可预防大部分故障。",
  },
  popular: true,
  faqs: {
    en: [
      {
        question: "Is there a diagnostic fee?",
        answer:
          "Yes — a diagnostic fee applies to fault-finding, and it is credited against the repair if you proceed on the same visit. We confirm the amount before we start, and you will never be charged for a diagnosis you did not approve.",
      },
      {
        question: "Can you tell me the price over WhatsApp?",
        answer:
          "For common faults, yes — we can give a range from your description and photos. A firm price needs the unit in front of us, because two units with the same symptom can have different causes.",
      },
      {
        question: "What if the part is not in stock?",
        answer:
          "We tell you the lead time and the price before ordering, and we do not take any payment until the part arrives and the repair is completed.",
      },
      {
        question: "Do you repair all brands?",
        answer:
          "We work on all common split, cassette and window units sold in Malaysia. For very old or discontinued models, parts availability may be the deciding factor — we will say so up front.",
      },
    ],
    ms: [
      {
        question: "Adakah bayaran diagnostik dikenakan?",
        answer:
          "Ya — bayaran diagnostik dikenakan untuk mencari kerosakan, dan ia dikreditkan ke dalam pembaikan jika anda meneruskan pada lawatan yang sama. Kami sahkan jumlahnya sebelum bermula, dan anda tidak akan dicaj untuk diagnosis yang tidak anda setujui.",
      },
      {
        question: "Boleh anda beritahu harga melalui WhatsApp?",
        answer:
          "Untuk kerosakan biasa, boleh — kami boleh beri julat berdasarkan penerangan dan gambar anda. Harga tetap memerlukan unit di hadapan kami, kerana dua unit dengan simptom sama boleh berpunca daripada sebab berbeza.",
      },
      {
        question: "Bagaimana jika alat ganti tiada dalam stok?",
        answer:
          "Kami beritahu masa menunggu dan harga sebelum memesan, dan kami tidak mengambil sebarang bayaran sehingga alat ganti tiba dan pembaikan selesai.",
      },
      {
        question: "Adakah anda membaiki semua jenama?",
        answer:
          "Kami bekerja pada semua unit split, cassette dan tingkap biasa yang dijual di Malaysia. Untuk model sangat lama atau dihentikan, ketersediaan alat ganti mungkin faktor penentu — kami akan beritahu di awal.",
      },
    ],
    zh: [
      {
        question: "有诊断费吗？",
        answer:
          "有 —— 查修会收取诊断费，若您在同一次上门继续维修，该费用会折抵维修费。我们会在开始前确认金额，未经您同意的诊断绝不收费。",
      },
      {
        question: "可以在 WhatsApp 上直接报价吗？",
        answer:
          "常见故障可以 —— 根据您的描述与照片，我们能给出价格区间。固定价格必须看到实机，因为相同症状的两台空调，原因可能完全不同。",
      },
      {
        question: "零件缺货怎么办？",
        answer:
          "我们会在订货前告知到货时间与价格，且在零件到货、维修完成之前不收取任何费用。",
      },
      {
        question: "所有品牌都修吗？",
        answer:
          "马来西亚常见的分体、天花与窗式机我们都会处理。对于极旧或已停产机型，零件供应可能是关键 —— 我们会事先说明。",
      },
    ],
  },
};

export const gasTopUp: ServiceContent = {
  route: "gasTopUp",
  slug: "gas-top-up",
  name: { en: "Gas Top-Up", ms: "Tambah Gas", zh: "添加冷媒" },
  shortName: { en: "Gas top-up", ms: "Tambah gas", zh: "充注冷媒" },
  headline: {
    en: "Find the leak before we sell you gas",
    ms: "Cari kebocoran dahulu sebelum kami jual gas",
    zh: "先检漏，再充注冷媒",
  },
  summary: {
    en: "A sealed system does not consume gas. If yours is low, something is leaking — so we pressure-test, locate it, and only then recharge.",
    ms: "Sistem tertutup tidak menggunakan gas. Jika gas anda rendah, ada yang bocor — jadi kami uji tekanan, cari punca, dan hanya kemudian mengisi semula.",
    zh: "密闭系统不会消耗冷媒。冷媒不足，意味着有地方漏 —— 所以我们先保压、找出漏点，然后才充注。",
  },
  description: {
    en: [
      "An air-conditioning circuit is sealed. Gas does not 'run out' the way fuel does — if the pressure is low, refrigerant has escaped through a joint, a flare, a cracked pipe or a pinhole in the coil.",
      "Our gas service therefore starts with a leak test: pressure hold, electronic leak detection and a visual check of every joint and bend. If we find the leak, we quote the repair. If we cannot find it on the first visit, we say so, and we do not charge you for gas that will simply leak out again.",
      "Only when the system is sound do we evacuate and recharge with the correct refrigerant — R32, R410A or R22 — to the weight or pressure specified for your unit.",
    ],
    ms: [
      "Litar penghawa dingin adalah tertutup. Gas tidak 'habis' seperti bahan bakar — jika tekanan rendah, refrigeran telah terlepas melalui sambungan, flare, paip retak atau lubang halus pada gegelung.",
      "Oleh itu, servis gas kami bermula dengan ujian kebocoran: tahan tekanan, pengesanan bocor elektronik dan pemeriksaan visual setiap sambungan dan bengkokan. Jika kami jumpa kebocoran, kami sebut harga pembaikannya. Jika tidak jumpa pada lawatan pertama, kami beritahu, dan kami tidak mengenakan bayaran gas yang akan bocor semula.",
      "Hanya apabila sistem kukuh, kami kosongkan dan isi semula dengan refrigeran yang betul — R32, R410A atau R22 — mengikut berat atau tekanan yang ditetapkan untuk unit anda.",
    ],
    zh: [
      "空调回路是密闭的。冷媒不像燃油那样「用完」—— 压力偏低，说明冷媒已从接口、扩口、裂管或盘管针孔泄漏。",
      "因此我们的充注服务从检漏开始：保压测试、电子检漏与逐处目视检查。找到漏点就报维修价；首次上门找不到，我们会如实说明，也不会收您一笔注定会再漏掉的冷媒费。",
      "确认系统密封后，我们才抽真空并按您机型的重量或压力充注正确的冷媒 —— R32、R410A 或 R22。",
    ],
  },
  includes: {
    en: [
      "Pressure test and electronic leak detection",
      "Visual inspection of flares, joints and pipe bends",
      "Vacuum before recharge",
      "Recharge to manufacturer weight or pressure",
      "Post-charge cooling performance test",
      "Guidance on the correct refrigerant for your unit",
    ],
    ms: [
      "Ujian tekanan dan pengesanan kebocoran elektronik",
      "Pemeriksaan visual flare, sambungan dan bengkokan paip",
      "Vakum sebelum mengisi semula",
      "Isi semula mengikut berat atau tekanan pengeluar",
      "Ujian prestasi penyejukan selepas pengisian",
      "Panduan mengenai refrigeran yang betul untuk unit anda",
    ],
    zh: [
      "保压测试与电子检漏",
      "扩口、接口与弯管目视检查",
      "充注前抽真空",
      "按厂商重量或压力充注",
      "充注后制冷性能测试",
      "提供适合您机型的冷媒建议",
    ],
  },
  excludes: {
    en: [
      "Repairing the leak itself — quoted separately once located",
      "Pipe replacement if the line set is beyond repair",
      "Refrigerant recovery and disposal fees on systems requiring full evacuation",
    ],
    ms: [
      "Membaiki kebocoran itu sendiri — disebut harga berasingan setelah ditemui",
      "Penggantian paip jika laluan paip tidak dapat dibaiki",
      "Bayaran pemulihan dan pelupusan refrigeran bagi sistem yang memerlukan penyingkiran penuh",
    ],
    zh: [
      "漏点维修本身 —— 找到后另行报价",
      "管线无法修复时的更换工程",
      "需整机排空系统的冷媒回收与处理费用",
    ],
  },
  bestFor: {
    en: "Units that cool poorly, form ice on the pipes, or have lost pressure after a repair or relocation.",
    ms: "Unit yang kurang sejuk, membentuk ais pada paip, atau kehilangan tekanan selepas pembaikan atau pemindahan.",
    zh: "制冷不足、管路结霜，或维修、移机后压力下降的空调。",
  },
  recommendedInterval: {
    en: "Not a routine service — a sealed system should never need topping up.",
    ms: "Bukan servis rutin — sistem tertutup tidak sepatutnya perlu ditambah.",
    zh: "并非定期项目 —— 密封系统本不该需要补充冷媒。",
  },
  faqs: {
    en: [
      {
        question: "How often should gas be topped up?",
        answer:
          "Never, if the system is sealed. Air-cond refrigerant circulates in a closed loop and is not consumed. If you are being told to top up every year, you have a leak that should be found and repaired.",
      },
      {
        question: "Which gas does my unit use?",
        answer:
          "It is printed on the outdoor unit's nameplate — R32, R410A or R22 are the common ones in Malaysia. We never mix refrigerants, and we do not substitute one for another.",
      },
      {
        question: "Can you top up without finding the leak?",
        answer:
          "We can, but we will advise against it and tell you why. Gas added to a leaking system escapes again, and repeated top-ups cost more than one proper repair.",
      },
    ],
    ms: [
      {
        question: "Berapa kerap gas perlu ditambah?",
        answer:
          "Tidak perlu, jika sistem tertutup. Refrigeran aircond beredar dalam gelung tertutup dan tidak digunakan. Jika anda diminta menambah setiap tahun, ada kebocoran yang patut dicari dan dibaiki.",
      },
      {
        question: "Gas apa yang digunakan oleh unit saya?",
        answer:
          "Ia tercetak pada plat nama unit luaran — R32, R410A atau R22 yang biasa di Malaysia. Kami tidak pernah mencampur refrigeran, dan tidak menggantikan satu dengan yang lain.",
      },
      {
        question: "Boleh anda tambah gas tanpa mencari kebocoran?",
        answer:
          "Boleh, tetapi kami akan menasihatkan supaya tidak dan menjelaskan sebabnya. Gas yang ditambah pada sistem bocor akan terlepas lagi, dan tambahan berulang lebih mahal daripada satu pembaikan yang betul.",
      },
    ],
    zh: [
      {
        question: "冷媒需要多久补充一次？",
        answer:
          "密封系统永远不需要。空调冷媒在密闭回路中循环，并不会被消耗。如果有人说要每年加一次，那说明存在应该被找出并修好的漏点。",
      },
      {
        question: "我的空调使用哪种冷媒？",
        answer:
          "室外机铭牌上会注明 —— 马来西亚常见的是 R32、R410A 与 R22。我们绝不混用冷媒，也不会以一种替代另一种。",
      },
      {
        question: "可以不检漏直接加冷媒吗？",
        answer:
          "技术上可以，但我们会建议不要，并解释原因。对漏气系统加注的冷媒仍会再漏，反复加注比一次正确维修更贵。",
      },
    ],
  },
};
