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
      "The decision is simpler than it sounds. If the unit has been cleaned within the last year and smells fine, it needs a wash at most. If it has gone two years or more without a deep clean, the blower is coated rather than dusty, the smell comes back within days of a wash, or the unit sits in a greasy environment such as a restaurant or a home with heavy cooking, the overhaul is the only clean that reaches the problem.",
      "The job itself is deliberately unhurried: recover the charge, cap the pipes, take the indoor unit down, separate casing, blower wheel and coil, clean each part in a bath or with controlled pressure, reassemble, pressure-test, vacuum to below 500 microns, then recharge by weight to the figure on the nameplate. Budget three to five hours, and accept that the room is unusable while it happens.",
      "What should appear on the invoice: the refrigerant recovered and the weight recharged, the pressure readings before and after, photographs of the dismantled blower and both faces of the coil, and the workmanship warranty. If the unit never left the wall, none of that is true, whatever the receipt says.",
      "A cheap overhaul is expensive later. Opening a system without recovering the gas dumps the charge into the room; skipping the vacuum leaves moisture that turns refrigerant acidic; a high-pressure rinse aimed too close bends the aluminium fins and permanently reduces the coil's ability to transfer heat. All three are invisible on the day and obvious within a season.",
      "Cost is around RM220 per wall unit plus the gas, so budget RM300 to RM350 all in for a typical split. Cassettes, floor-standing units, and anything above a staircase or behind heavy furniture cost more because the access is the work. Anything quoted well below that is a wash with a bigger name.",
      "Afterwards, expect a faint chemical smell for a day or two as residual cleaner dries out, and slightly better airflow within the first hour. Wash the filters a fortnight later, and book the next deep clean in twelve to eighteen months — or sooner if the unit is in a kitchen or a workshop, where grease sets on the coil like a shell.",

    ],
    ms: [
      "Overhaul untuk unit yang telah bertahun tanpa cucian betul, atau yang masih berbau dan kurang berkesan selepas cucian. Kami pulihkan refrigeran, tanggalkan unit dalaman, kemudian cuci penyejat, blower, selongsong, dulang saliran dan hos saliran satu demi satu dengan rawatan kimia dan pembilasan tekanan tinggi.",
      "Kerana gegelung ditanggalkan dari dinding, kami boleh mencuci bahagian belakang — bahagian yang tidak dicapai cuci kimia dan tempat kebanyakan pertumbuhan biologi pada unit yang sangat kotor.",
      "Kami kemudian pasang semula, uji tekanan, vakum dan isi semula mengikut berat yang betul, serta jalankan semakan pentauliahan penuh. Ia kerja lebih besar daripada cucian, dan kami hanya mencadangkannya bila benar-benar wajar.",
      "Keputusannya lebih mudah daripada bunyinya. Jika unit telah dicuci dalam setahun lalu dan baunya baik, ia perlukan cucian sahaja. Jika ia sudah dua tahun atau lebih tanpa cucian mendalam, blower bersalut dan bukan berdebu, bau kembali dalam beberapa hari selepas cucian, atau unit berada dalam persekitaran berminyak seperti restoran atau rumah yang banyak memasak, overhaul ialah satu-satunya cucian yang sampai ke punca.",
      "Kerjanya sengaja tidak tergesa-gesa: pulihkan cas, tutup paip, turunkan unit dalaman, asingkan selongsong, roda blower dan gegelung, cuci setiap bahagian dalam tab atau dengan tekanan terkawal, pasang semula, uji tekanan, vakum bawah 500 mikron, kemudian isi mengikut berat pada plat nama. Peruntukkan tiga hingga lima jam, dan terima bahawa bilik tidak boleh digunakan sepanjang itu.",
      "Apa yang patut ada pada invois: refrigeran yang dipulihkan dan berat yang diisi semula, bacaan tekanan sebelum dan selepas, gambar blower yang dibuka dan kedua-dua muka gegelung, serta waranti kerja. Jika unit tidak pernah meninggalkan dinding, tiada satu pun itu benar, walau apa pun tertulis pada resit.",
      "Overhaul murah menjadi mahal kemudian. Membuka sistem tanpa memulihkan gas melepaskan cas ke dalam bilik; melangkau vakum meninggalkan kelembapan yang menjadikan refrigeran berasid; bilasan tekanan tinggi yang terlalu dekat membengkokkan sirip aluminium dan mengurangkan keupayaan gegelung memindahkan haba secara kekal. Ketiga-tiganya tidak kelihatan pada hari itu dan jelas dalam satu musim.",
      "Kosnya sekitar RM220 seunit dinding ditambah gas, jadi peruntukkan RM300 hingga RM350 semuanya untuk split biasa. Kaset, unit berdiri lantai, dan apa-apa di atas tangga atau di sebalik perabot berat berharga lebih kerana akses itulah kerjanya. Apa-apa yang disebut jauh lebih rendah ialah cucian dengan nama lebih besar.",
      "Selepas itu, jangkakan bau kimia samar selama sehari dua semasa pencuci sisa kering, dan aliran udara sedikit lebih baik dalam jam pertama. Cuci penapis dua minggu kemudian, dan tempah cucian mendalam seterusnya dalam dua belas hingga lapan belas bulan — atau lebih awal jika unit berada di dapur atau bengkel, di mana minyak mengeras pada gegelung seperti cangkerang.",

    ],
    zh: [
      "化学大修适用于多年未正确清洗、或清洗后仍有异味与性能不足的空调。我们先回收冷媒、拆下室内机，再以化学处理与高压冲洗逐一清洁蒸发器、风轮、外壳、接水盘与排水管。",
      "由于盘管已离开墙面，我们可以清洗背面 —— 这是化学清洗触及不到、也是重度脏污空调中生物膜最多的位置。",
      "之后重新安装、保压测试、抽真空并按标准重量充注冷媒，最后做完整调试。它比清洗工程更大，我们只在确实需要时才建议。",
      "决定其实没有听起来那么难。一年内洗过、味道正常 —— 最多做一次清洗。已经两年以上没深度洗过、风轮上是一层而不是灰、洗完几天味道就回来、或者机器在餐厅或常大火炒菜的家里 —— 大修是唯一能洗到问题的那一种。",
      "这道工序是故意做慢的：收冷媒、封管、把室内机拆下来、分离外壳、风轮和盘管、逐件在洗槽里或控制水压下清洗、装回、打压、抽到 500 微米以下、再按铭牌重量充填。预算三到五小时，并且接受这期间房间不能用。",
      "发票上该出现的东西：回收了多少冷媒、重新充了多少克、前后压力读数、拆开的风轮和盘管两面的照片、以及工期保用。机器从头到尾没离开过墙，这些就都不是真的 —— 不管收据怎么写。",
      "便宜的大修，后面更贵。不收冷媒就开系统，整份冷媒直接排进房间；不抽真空，水气会把冷媒变成酸；高压水枪贴太近，把铝翅片打弯，盘管的换热能力永久下降。这三样当天都看不出来，一个季节之后就都明显了。",
      "挂机大概 RM220 一台，加冷媒，所以一台普通挂机全部下来预算 RM300 到 RM350。卡式机、座地机，以及装在楼梯上方或大柜子后面的，会更贵 —— 贵在「够得着」。报价远低于这个数的，是清洗换了个更大的名字。",
      "做完之后，残药在干的一两天内会有一点化学味，第一个小时内风量会略好。两周后再洗一次滤网，下一趟深度清洗约在十二到十八个月后 —— 厨房或工场里的机器要更早，那里的油会在盘管上结成壳。",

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
      {
        question: "How long does an overhaul take, and will the room be unusable?",
        answer:
          "One wall-mounted unit takes three to five hours including removal, cleaning, refitting and a pressure test. The room stays usable — the unit is off the wall, not the power to the house — but there will be water and sheeting on the floor while it is being washed, so move anything you do not want splashed.",
      },
      {
        question: "Is gas included in an overhaul?",
        answer:
          "The unit is reassembled, vacuumed and pressure-tested, and the charge is set to the weight on the nameplate. If the circuit needed more refrigerant than a standard recharge, that is quoted separately and agreed before we start, because a system that needs gas is a system with a leak to find.",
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
      {
        question: "Berapa lama overhaul mengambil masa, dan adakah bilik tidak boleh digunakan?",
        answer:
          "Satu unit dinding mengambil tiga hingga lima jam termasuk menanggalkan, mencuci, memasang semula dan ujian tekanan. Bilik masih boleh digunakan — yang ditanggalkan ialah unit, bukan bekalan elektrik rumah — tetapi akan ada air dan kain pelindung di lantai semasa cucian, jadi jauhkan barang yang tidak mahu terkena percikan.",
      },
      {
        question: "Adakah gas termasuk dalam overhaul?",
        answer:
          "Unit dipasang semula, divakum dan diuji tekanan, dan cas ditetapkan mengikut berat pada plat nama. Jika litar memerlukan lebih banyak refrigeran daripada cas standard, ia disebut harga berasingan dan dipersetujui sebelum kami mula, kerana sistem yang perlu gas ialah sistem yang ada kebocoran untuk dicari.",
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
      {
        question: "深度翻新要多久？房间还能用吗？",
        answer:
          "一台壁挂机三到五小时，包括拆机、清洗、装回和打压测试。房间照常能用 —— 拆的是机器，不是整屋的电 —— 但清洗过程中地面会有水和防护布，不想被溅到的东西先移开。",
      },
      {
        question: "翻新包含冷媒吗？",
        answer:
          "装回后会抽真空、打压测试，再按铭牌重量设定充注量。如果回路需要的冷媒超过标准充注，会另行报价并在开工前跟你确认，因为需要加气的系统，就是有漏要去找的系统。",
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
      "A proper diagnosis takes about half an hour and rules things out in order. Supply voltage and running current tell us whether the compressor is working too hard or not starting at all. Pressures against ambient temperature tell us whether the system is short of refrigerant or restricted. The temperature difference across the indoor coil tells us how much cooling is actually being delivered. Capacitor values and fan windings rule out the two parts that mimic almost every other fault.",
      "Common repairs and what they usually cost: a run capacitor RM80 to RM150 fitted, an indoor or outdoor fan motor RM180 to RM350, a control board RM300 to RM600 depending on the model, a drain pump on a cassette RM150 to RM250. A compressor is RM700 to RM1,400 with labour and gas, which is why the repair-or-replace conversation matters on older units.",
      "Parts availability decides the timeline. Common capacitors and motors are carried on the van and the job is completed in the same visit. A board for an older or less common model may take three to seven days to arrive, and we will tell you that before you commit rather than after.",
      "We use genuine parts where the unit is under warranty, and we say so plainly when a compatible part is the sensible choice on an older machine. Either way the invoice names the part, its warranty period and who supplies it.",
      "There are jobs we turn down. A compressor replacement on a fifteen-year-old R22 unit is usually throwing money at a machine that will fail somewhere else within a year. Rewiring a circuit that is not safe is an electrician's job, not ours. We will tell you both, in writing, and give you the number you actually need.",
      "When you book, describe the pattern rather than the symptom: does it trip immediately or after twenty minutes, does it cool and then stop, is the noise at start-up or continuous, did it start after a power cut or a service. Those four answers cut the diagnostic time and often the cost.",

    ],
    ms: [
      "Pembaikan bermula dengan pengukuran, bukan tekaan. Kami semak voltan bekalan, arus berjalan, tekanan gas, suhu gegelung dan persekitaran, nilai kapasitor, belitan motor kipas dan keluaran papan kawalan sebelum mencadangkan apa-apa alat ganti.",
      "Anda mendapat diagnosis bertulis dan harga tetap untuk pembaikan sebelum kerja bermula. Jika kerosakan sesuatu yang mudah — saliran tersumbat, penapis kotor, alat kawalan dalam mod salah — kami betulkan dan caj sewajarnya, bukan menjual alat ganti yang tidak diperlukan.",
      "Jika pembaikan tidak ekonomi, kami beritahu dan berikan angka penggantian di sebelahnya. Keputusan tetap di tangan anda.",
      "Diagnosis yang betul mengambil kira-kira setengah jam dan menyingkirkan perkara mengikut urutan. Voltan bekalan dan arus berjalan memberitahu sama ada pemampat bekerja terlalu keras atau tidak bermula langsung. Tekanan berbanding suhu persekitaran memberitahu sama ada sistem kekurangan refrigeran atau tersekat. Perbezaan suhu merentasi gegelung dalaman memberitahu berapa banyak penyejukan sebenarnya dihantar. Nilai kapasitor dan belitan kipas menyingkirkan dua bahagian yang meniru hampir setiap kerosakan lain.",
      "Pembaikan biasa dan kosnya: kapasitor larian RM80 hingga RM150 terpasang, motor kipas dalaman atau luaran RM180 hingga RM350, papan kawalan RM300 hingga RM600 bergantung model, pam saliran pada kaset RM150 hingga RM250. Pemampat RM700 hingga RM1,400 termasuk buruh dan gas, sebab itu perbualan baiki-atau-ganti penting pada unit lama.",
      "Ketersediaan alat ganti menentukan tempoh. Kapasitor dan motor biasa dibawa dalam van dan kerja siap dalam lawatan yang sama. Papan untuk model lama atau kurang biasa mungkin mengambil tiga hingga tujuh hari untuk tiba, dan kami akan beritahu sebelum anda komited, bukan selepas.",
      "Kami menggunakan alat ganti tulen apabila unit masih dalam waranti, dan kami katakan terus apabila alat ganti serasi ialah pilihan wajar pada mesin lama. Sama ada cara, invois menyebut alat ganti, tempoh warantinya dan siapa pembekalnya.",
      "Ada kerja yang kami tolak. Mengganti pemampat pada unit R22 berusia lima belas tahun biasanya membuang wang pada mesin yang akan gagal di tempat lain dalam setahun. Mendawai semula litar yang tidak selamat ialah kerja juruelektrik, bukan kami. Kami akan beritahu kedua-duanya secara bertulis, dan beri nombor yang anda benar-benar perlukan.",
      "Semasa menempah, terangkan coraknya dan bukan gejalanya: adakah ia trip serta-merta atau selepas dua puluh minit, adakah ia menyejuk kemudian berhenti, bunyinya semasa mula atau berterusan, adakah ia bermula selepas gangguan bekalan atau selepas servis. Empat jawapan itu memendekkan masa diagnosis dan selalunya kosnya.",

    ],
    zh: [
      "维修从测量开始，而不是猜测。在建议更换任何零件之前，我们会检查供电电压、运行电流、冷媒压力、盘管与环境温度、电容容量、风扇电机绕组与控制板输出。",
      "动工前，您会拿到书面诊断与固定维修价格。若问题很简单 —— 排水堵塞、滤网脏、遥控器模式错误 —— 我们照实收费，不会推销不需要的零件。",
      "若维修不划算，我们会直说，并把换机的数字一并给您。决定权始终在您手上。",
      "一次正经诊断大概半小时，按顺序排除。电压和运行电流告诉我们压缩机是太吃力还是根本起不来；压力对照环境温度告诉我们系统是缺冷媒还是堵了；室内盘管前后的温差告诉我们实际送出了多少冷；电容值和风机绕组，则排除掉那两个「几乎能模仿所有故障」的零件。",
      "常见维修和大致价码：运行电容连工 RM80 到 RM150；室内或室外风扇马达 RM180 到 RM350；控制板看型号 RM300 到 RM600；卡式机的冷凝水泵 RM150 到 RM250。压缩机连工带冷媒 RM700 到 RM1,400 —— 所以老机器上「修还是换」这句话才重要。",
      "零件有没有货，决定要等多久。常用电容和马达车上就有，当天做完。冷门或老型号的板子可能要三到七天到货 —— 我们会在你决定之前说，而不是之后。",
      "保用期内的机器用原厂件，这一点我们讲明白。老机器上，用兼容件才是合理选择的时候，我们也直说。不管哪种，发票上写清零件名、保用多久、谁供货。",
      "有些活我们会推掉。十五年的 R22 机器换压缩机，通常是把钱丢给一台一年内会在别处再坏的机器；不安全回路的重新接线是电工的活，不是我们的。两件事我们都会写下来告诉你，并给你真正该打的那个号码。",
      "预约的时候，讲「规律」而不是「症状」：是立刻跳闸还是二十分钟后跳？是先冷然后停？声音是启动时有还是持续有？是不是停电或保养之后才开始的？这四个答案能省下诊断时间，往往也省下钱。",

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
      {
        question: "What if you cannot find the fault?",
        answer:
          "You pay the diagnostic fee of RM88 and nothing else. If we do find the fault and you approve the repair, the diagnostic is credited against the repair on the same visit. We would rather tell you a unit is not worth repairing than bill you for a guess.",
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
      {
        question: "Bagaimana jika kerosakan tidak ditemui?",
        answer:
          "Anda membayar caj diagnostik RM88 dan tiada lagi. Jika kerosakan ditemui dan anda meluluskan pembaikan, caj diagnostik dikreditkan ke dalam pembaikan pada lawatan yang sama. Kami lebih suka memberitahu unit itu tidak wajar dibaiki daripada mengenakan bil untuk tekaan.",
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
      {
        question: "如果找不到故障呢？",
        answer:
          "你只付 RM88 检测费，不会多收。如果找到故障、你也同意修，检测费在同一次上门里折抵维修费。我们宁愿告诉你这台机器不值得修，也不会为一次猜测开账单。",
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
      "The leak test is the job, and it takes time. We start with a pressure hold on the isolated circuit, then work along every joint, flare and bend with an electronic detector and a soap solution, and check the coil faces for oil marks — refrigerant leaves a trace where it escapes. On a slow leak that shows nothing, UV dye goes in and we look again after a week of normal use.",
      "A typical top-up on a split is around RM130 for R32 or R410A, and more for R22 because the gas is scarce and priced accordingly. That figure should include the leak test, the vacuum and a charge measured by weight — not a guess from a gauge needle.",
      "Two rules are not negotiable. Never mix refrigerants: R410A is a blend and must be charged as a liquid, R32 is A2L and needs the right handling, and an R22 system takes neither. And never charge without evacuating first, because moisture in a sealed circuit is what turns refrigerant acidic and kills compressors.",
      "A unit that needs gas every year is leaking, and paying for gas annually is paying for the same repair in instalments. The honest options are to find and fix the leak, or — where the leak is inside a wall or a ceiling that nobody wants to open — to accept the cost of topping up while planning a replacement.",
      "There is one legitimate exception: a system installed or repaired recently that was undercharged. That is not a leak, and the installer should correct it at no charge. If your unit was fine for years and suddenly needs gas twice in six months, you have a leak, not bad luck.",
      "We record what we did: refrigerant type, weight added, pressures at ambient temperature, and the date, on a sticker inside the outdoor unit cover. The next technician — possibly us, possibly someone else — starts from facts instead of a guess, and that alone prevents a lot of unnecessary gas.",

    ],
    ms: [
      "Litar penghawa dingin adalah tertutup. Gas tidak 'habis' seperti bahan bakar — jika tekanan rendah, refrigeran telah terlepas melalui sambungan, flare, paip retak atau lubang halus pada gegelung.",
      "Oleh itu, servis gas kami bermula dengan ujian kebocoran: tahan tekanan, pengesanan bocor elektronik dan pemeriksaan visual setiap sambungan dan bengkokan. Jika kami jumpa kebocoran, kami sebut harga pembaikannya. Jika tidak jumpa pada lawatan pertama, kami beritahu, dan kami tidak mengenakan bayaran gas yang akan bocor semula.",
      "Hanya apabila sistem kukuh, kami kosongkan dan isi semula dengan refrigeran yang betul — R32, R410A atau R22 — mengikut berat atau tekanan yang ditetapkan untuk unit anda.",
      "Ujian kebocoran ialah kerjanya, dan ia mengambil masa. Kami mulakan dengan tahanan tekanan pada litar terasing, kemudian menyusuri setiap sambungan, flare dan selekoh dengan pengesan elektronik dan larutan sabun, serta memeriksa muka gegelung untuk kesan minyak — refrigeran meninggalkan kesan di tempat ia terlepas. Pada kebocoran perlahan yang tidak menunjukkan apa-apa, pewarna UV dimasukkan dan kami periksa semula selepas seminggu penggunaan biasa.",
      "Tambah gas biasa pada split sekitar RM130 untuk R32 atau R410A, dan lebih untuk R22 kerana gasnya sukar diperoleh dan harganya setimpal. Angka itu patut termasuk ujian kebocoran, vakum dan cas yang diukur mengikut berat — bukan tekaan dari jarum tolok.",
      "Dua peraturan tidak boleh dirunding. Jangan sekali-kali mencampur refrigeran: R410A ialah campuran dan mesti diisi sebagai cecair, R32 ialah A2L dan memerlukan pengendalian betul, dan sistem R22 tidak menerima kedua-duanya. Dan jangan sekali-kali mengisi tanpa memvakum dahulu, kerana kelembapan dalam litar tertutup itulah yang menjadikan refrigeran berasid dan membunuh pemampat.",
      "Unit yang perlukan gas setiap tahun sedang bocor, dan membayar gas setiap tahun ialah membayar pembaikan yang sama secara ansuran. Pilihan jujurnya ialah mencari dan membaiki kebocoran, atau — jika kebocoran berada dalam dinding atau siling yang tiada siapa mahu dibuka — menerima kos tambah gas sambil merancang penggantian.",
      "Ada satu pengecualian sah: sistem yang baru dipasang atau dibaiki dan kurang cas. Itu bukan kebocoran, dan pemasang patut membetulkannya tanpa kos. Jika unit anda baik bertahun-tahun dan tiba-tiba perlukan gas dua kali dalam enam bulan, anda ada kebocoran, bukan nasib buruk.",
      "Kami merekod apa yang dilakukan: jenis refrigeran, berat ditambah, tekanan pada suhu persekitaran, dan tarikh, pada pelekat di dalam penutup unit luaran. Juruteknik seterusnya — mungkin kami, mungkin orang lain — bermula daripada fakta dan bukan tekaan, dan itu sahaja menghalang banyak gas yang tidak perlu.",

    ],
    zh: [
      "空调回路是密闭的。冷媒不像燃油那样「用完」—— 压力偏低，说明冷媒已从接口、扩口、裂管或盘管针孔泄漏。",
      "因此我们的充注服务从检漏开始：保压测试、电子检漏与逐处目视检查。找到漏点就报维修价；首次上门找不到，我们会如实说明，也不会收您一笔注定会再漏掉的冷媒费。",
      "确认系统密封后，我们才抽真空并按您机型的重量或压力充注正确的冷媒 —— R32、R410A 或 R22。",
      "查漏才是正事，而且要花时间。先隔离回路做保压，然后沿每一个接头、喇叭口和弯位用电子检漏仪和肥皂水走一遍，再看盘管表面有没有油迹 —— 冷媒跑掉的地方会留下痕迹。遇上什么都不显示的慢漏，就加荧光剂，正常用一周后再照。",
      "挂机加气一般 RM130（R32 或 R410A），R22 更贵，因为那种冷媒越来越难拿、价钱也跟着走。这个数应该包含查漏、抽真空，以及按重量称出来的充填量 —— 不是盯着表针估。",
      "两条规矩没得谈。一，绝不混冷媒：R410A 是混合物、必须以液态充填，R32 属 A2L、要按规范处理，R22 系统两样都不能用。二，绝不先不抽真空就充填 —— 密闭回路里的水气，就是把冷媒变酸、把压缩机弄死的元凶。",
      "一台每年都要加气的机器，就是漏了；每年付一次冷媒，就是把这同一个维修分期付款。老实的选项只有两个：找到并修好漏点；或者漏点在墙里、天花板里，没人愿意打开 —— 那就接受加气的成本，同时开始计划换机。",
      "有一种合理的例外：刚装或刚修完、当初就充少了。那不是漏，安装方该免费补上。如果机器好用了好几年，然后半年内要加两次气 —— 那是漏，不是运气差。",
      "我们做过的都记下来：冷媒型号、加了多少克、当时的压力和环境温度、日期，写在室外机盖内侧的贴纸上。下一位技师 —— 可能是我们，也可能是别人 —— 从事实开始，而不是从猜开始；光这一点，就省下很多不该加的冷媒。",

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
      {
        question: "How do I know which refrigerant my unit uses?",
        answer:
          "The nameplate on the outdoor unit states it — R32, R410A or, on older units, R22. We read it before touching anything, because the three are not interchangeable and mixing them ruins the system. If the nameplate is unreadable we identify the unit by model number before quoting.",
      },
      {
        question: "If a top-up fixes it, why do you insist on a leak test?",
        answer:
          "Because a sealed circuit cannot lose refrigerant without a leak. A top-up restores cooling for weeks or months and then the same fault returns, usually with a compressor that has run hot in the meantime. The leak test costs less than the second visit.",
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
      {
        question: "Bagaimana saya tahu refrigeran mana yang unit saya guna?",
        answer:
          "Plat nama pada unit luaran menyatakannya — R32, R410A atau, pada unit lama, R22. Kami membacanya sebelum menyentuh apa-apa, kerana ketiga-tiganya tidak boleh ditukar ganti dan mencampurkannya merosakkan sistem. Jika plat nama tidak terbaca kami kenal pasti unit mengikut nombor model sebelum sebut harga.",
      },
      {
        question: "Jika tambah gas menyelesaikannya, mengapa anda berkeras uji kebocoran?",
        answer:
          "Kerana litar tertutup tidak boleh kehilangan refrigeran tanpa kebocoran. Tambahan memulihkan penyejukan untuk beberapa minggu atau bulan, kemudian kerosakan yang sama kembali, biasanya dengan kompresor yang telah berjalan panas. Ujian kebocoran lebih murah daripada lawatan kedua.",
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
      {
        question: "怎么知道我家的机器用哪种冷媒？",
        answer:
          "室外机铭牌上写着 —— R32、R410A，旧机可能是 R22。动手之前我们先看铭牌，因为三种不能互换，混用会把系统弄坏。铭牌看不清，就先按型号确认，再报价。",
      },
      {
        question: "加气就能好，为什么你们坚持先查漏？",
        answer:
          "因为密闭回路不可能无缘无故少冷媒。加气能顶几个星期到几个月，然后同一个毛病回来，中间压缩机还一直在高温跑。查漏的钱，比第二次上门便宜。",
      },
    ],
  },
};
