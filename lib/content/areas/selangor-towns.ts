import type { AreaContent } from "@/lib/content/types";

/**
 * Batch 3 — Selangor towns, commercial zones and federal territory edge.
 */

export const seriKembangan: AreaContent = {
  slug: "seri-kembangan",
  kind: "town",
  name: { en: "Seri Kembangan", ms: "Seri Kembangan", zh: "沙登" },
  region: { en: "Selangor", ms: "Selangor", zh: "雪兰莪" },
  parent: { en: "Petaling", ms: "Petaling", zh: "八打灵" },
  headline: {
    en: "Air-Cond Service in Seri Kembangan",
    ms: "Servis Aircond di Seri Kembangan",
    zh: "沙登 · 斯里肯邦安空调服务",
  },
  summary: {
    en: "Seri Kembangan is a student-and-family town — UPM rentals, Balakong industrial lots and old Seri Kembangan shophouses all sit within five minutes of each other.",
    ms: "Seri Kembangan ialah bandar pelajar dan keluarga — sewaan UPM, lot perindustrian Balakong dan rumah kedai lama Seri Kembangan semuanya dalam lima minit antara satu sama lain.",
    zh: "沙登是学生与家庭城镇 —— UPM 租屋、Balakong 工业地块与沙登老街店屋，彼此相距仅五分钟。",
  },
  intro: {
    en: [
      "Seri Kembangan is a town of contrasts. Along the old main road there are 1970s shophouses with single split units bolted above the awning; five minutes away UPM students rent flats where the air-cond is the landlord's most-stressed asset; and in Balakong the industrial lots run office annexes alongside welding shops.",
      "The rental market around UPM and Serdang is the driver. Landlords here typically own several units in the same block, and a broken air-cond is an immediate complaint because students have no alternative and will move out. That means speed matters more than price — a repair booked this week costs far less than a month of vacancy.",
      "The older shophouses have a specific problem: the outdoor unit is often on a narrow awning or a rear ledge above the service lane, shaded by the building and poorly ventilated. A condenser that cannot reject heat runs hot, and the same unit that works in an open-air installation can fail within its warranty period here.",
    ],
    ms: [
      "Seri Kembangan ialah bandar yang berbeza. Sepanjang jalan utama lama terdapat rumah kedai 1970-an dengan unit split tunggal dibolt di atas awning; lima minit jauhnya pelajar UPM menyewa flat di mana aircond ialah aset tuan rumah yang paling tertekan; dan di Balakong lot perindustrian menjalankan tambahan pejabat bersebelahan bengkel kimpalan.",
      "Pasaran sewaan di sekitar UPM dan Serdang ialah pemangkin. Tuan rumah di sini biasanya memiliki beberapa unit dalam blok yang sama, dan aircond rosak ialah aduan segera kerana pelajar tiada alternatif dan akan berpindah. Itu bermakna kepantasan lebih penting daripada harga — pembaikan yang ditempah minggu ini jauh lebih murah daripada sebulan kosong.",
      "Rumah kedai lama mempunyai masalah khusus: unit luaran sering berada di awning sempit atau birai belakang di atas lorong servis, dinaungi bangunan dan kurang pengudaraan. Kondenser yang tidak dapat melepaskan haba berjalan panas, dan unit yang sama yang berfungsi dalam pemasangan terbuka boleh gagal dalam tempoh warantinya di sini.",
    ],
    zh: [
      "沙登是个对比强烈的城镇。旧主干道两旁是 1970 年代店屋，单台分体机用螺栓固定在遮阳篷上方；五分钟外，UPM 的学生租着组屋，空调是房东最受压力的资产；而 Balakong 的工业地块里，焊接工坊旁就是附设办公室。",
      "UPM 与 Serdang 周边的租赁市场是驱动力。这里房东往往在同一栋楼拥有好几户，空调一坏就是立刻来的投诉 —— 因为学生没有替代方案，会直接搬走。所以速度比价格重要：当天修好，比空置一个月便宜。",
      "老店屋有个特定问题：室外机常装在狭窄的遮阳篷或后巷上方的窗台，被建筑遮荫、通风不良。排不出热的冷凝器会过热运转，同一台在开阔安装环境下没问题的机组，在这里可能保修期内就坏。",
    ],
  },
  buildings: {
    en: [
      "1970s shophouses along the old Seri Kembangan main road",
      "UPM student flats and rented rooms with 1.0 HP units",
      "Balakong industrial lots with office annexes",
      "Newer apartments along the MRT Putrajaya line",
      "Terrace housing in Taman Sri Serdang and Taman Equine",
    ],
    ms: [
      "Rumah kedai 1970-an sepanjang jalan utama lama Seri Kembangan",
      "Flat dan bilik sewa pelajar UPM dengan unit 1.0 HP",
      "Lot perindustrian Balakong dengan tambahan pejabat",
      "Apartmen baharu sepanjang laluan MRT Putrajaya",
      "Rumah teres di Taman Sri Serdang dan Taman Equine",
    ],
    zh: [
      "沙登旧主干道沿线的 1970 年代店屋",
      "UPM 学生组屋与租住的房间，配 1.0 匹机组",
      "Balakong 工业地块，附设办公室",
      "MRT Putrajaya 线沿线的较新公寓",
      "Taman Sri Serdang 与 Taman Equine 的排屋",
    ],
  },
  localIssues: {
    en: [
      {
        title: "Condensers trapped under awnings",
        body: "A unit that cannot reject heat fails prematurely and is often blamed on the compressor. Relocating it to a ventilated wall is cheaper than repeated repairs.",
      },
      {
        title: "Student-rental turnaround pressure",
        body: "UPM landlords need units fixed within days of a complaint. We prioritise multi-unit buildings so one visit covers several tenancies.",
      },
      {
        title: "Industrial office annexes in Balakong",
        body: "Office units attached to welding and fabrication shops pull in metal dust, which shorts fan motors. Filters need cleaning far more often.",
      },
      {
        title: "Old shophouse electrical capacity",
        body: "1970s shophouses running a restaurant above a shop often exceed the original supply. We check the circuit before adding a new unit.",
      },
    ],
    ms: [
      {
        title: "Kondenser terperangkap di bawah awning",
        body: "Unit yang tidak dapat melepaskan haba gagal awal dan sering dipersalahkan pada kompressor. Memindahkannya ke dinding berventilasi lebih murah daripada pembaikan berulang.",
      },
      {
        title: "Tekanan peralihan sewaan pelajar",
        body: "Tuan rumah UPM memerlukan unit dibaiki dalam beberapa hari selepas aduan. Kami mengutamakan bangunan berbilang unit supaya satu lawatan meliputi beberapa penyewaan.",
      },
      {
        title: "Tambahan pejabat perindustrian di Balakong",
        body: "Unit pejabat yang bersambung dengan bengkel kimpalan dan fabrikasi menarik habuk logam, yang memintas motor kipas. Penapis perlu dicuci jauh lebih kerap.",
      },
      {
        title: "Kapasiti elektrik rumah kedai lama",
        body: "Rumah kedai 1970-an yang menjalankan restoran di atas kedai sering melebihi bekalan asal. Kami memeriksa litar sebelum menambah unit baharu.",
      },
    ],
    zh: [
      {
        title: "冷凝器被困在遮阳篷下",
        body: "排不出热的机组会提早阵亡，还常被误判成压缩机坏。把它移到通风的墙面上，比反复修便宜。",
      },
      {
        title: "学生租屋的周转压力",
        body: "UPM 房东需要在投诉后几天内修好。我们优先安排多单位楼栋，让一次上门覆盖好几户。",
      },
      {
        title: "Balakong 的工业附设办公室",
        body: "连着焊接与加工工坊的办公单位会吸入金属粉尘，导致风扇马达短路。滤网要清得频繁得多。",
      },
      {
        title: "老店屋的电力容量",
        body: "店上开餐厅的 1970 年代店屋，常超出原始供电。加新机前，我们先查回路。",
      },
    ],
  },
  access: {
    en: [
      "Shophouses: rear lane access is narrow; confirm equipment route.",
      "Student flats: work can be scheduled when the tenant is out, with the landlord's written authorisation.",
      "Industrial lots: gate registration and PPE may apply.",
    ],
    ms: [
      "Rumah kedai: akses lorong belakang sempit; sahkan laluan peralatan.",
      "Flat pelajar: kerja boleh dijadualkan semasa penyewa keluar, dengan kebenaran bertulis tuan rumah.",
      "Lot perindustrian: pendaftaran pintu dan PPE mungkin terpakai.",
    ],
    zh: [
      "店屋：后巷狭窄，请确认设备搬运路线。",
      "学生组屋：可在租客外出时施工，需房东书面授权。",
      "工业地块：可能需要入门登记与个人防护装备。",
    ],
  },
  nearby: ["puchong", "cheras", "kajang", "cyberjaya", "subang-jaya"],
  postcodes: ["43300", "43400", "43500"],
  faqs: {
    en: [
      {
        question:
          "Can you do a whole row of rental units in Seri Kembangan in one visit?",
        answer:
          "Yes, and it is cheaper that way. When several units in the same block are booked together, the access, ladder and cleaning setup is shared, so the second and third units take much less time. Tell us how many units and whether they are in the same block before the visit so the day is planned properly.",
      },
      {
        question:
          "Parking in Seri Kembangan is tight. Does that affect the booking?",
        answer:
          "It changes the timing rather than the price. Around the Serdang and Seri Kembangan shop rows and the market area, the loading bay is only free at certain hours, so we ask for the nearest legal drop-off point and, for condominiums, the visitor bay your management office assigns. That is why the arrival window is agreed in advance.",
      },
    ],
    ms: [
      {
        question:
          "Bolehkah anda servis sederet unit sewa di Seri Kembangan dalam satu lawatan?",
        answer:
          "Boleh, dan begitu lebih murah. Apabila beberapa unit dalam blok sama ditempah bersama, akses, tangga dan persediaan cucian dikongsi, jadi unit kedua dan ketiga mengambil masa jauh lebih singkat. Beritahu jumlah unit dan sama ada ia dalam blok sama sebelum lawatan supaya hari itu dirancang dengan betul.",
      },
      {
        question:
          "Parkir di Seri Kembangan sesak. Adakah ia menjejaskan tempahan?",
        answer:
          "Ia mengubah masa, bukan harga. Di sekitar deretan kedai Serdang dan Seri Kembangan serta kawasan pasar, ruang memuat hanya lapang pada waktu tertentu, jadi kami minta titik turun yang sah berhampiran dan, untuk kondominium, petak pelawat yang diberikan pejabat pengurusan. Itulah sebabnya tetingkap ketibaan dipersetujui lebih awal.",
      },
    ],
    zh: [
      {
        question: "沙登一带的整排出租单位，你们能一次做完吗？",
        answer:
          "可以，而且这样更便宜。同一栋楼几台一起预约，进出、梯子与清洗布置可以共用，第二、第三台所花时间少得多。上门前告诉我们台数、是否同栋，我们才能把那天排好。",
      },
      {
        question: "沙登停车位很紧，会影响预约吗？",
        answer:
          "影响的是时间，不是价格。沙登与 Serdang 店屋排和巴刹一带的上落货位只在特定时段空出来，所以我们会先问最近的合法上下车点；公寓则用管理处分配的访客车位。这也是上门时段要事先谈定的原因。",
      },
    ],
  },
  confirmed: true,
};

export const kajang: AreaContent = {
  slug: "kajang",
  kind: "city",
  name: { en: "Kajang", ms: "Kajang", zh: "加影" },
  region: { en: "Selangor", ms: "Selangor", zh: "雪兰莪" },
  parent: { en: "Hulu Langat", ms: "Hulu Langat", zh: "乌鲁冷岳" },
  headline: {
    en: "Air-Cond Service in Kajang",
    ms: "Servis Aircond di Kajang",
    zh: "加影空调服务",
  },
  summary: {
    en: "Kajang and Bangi — university towns with the highest rental churn in Selangor, where a working air-cond is the difference between a let unit and an empty one.",
    ms: "Kajang dan Bangi — bandar universiti dengan peralihan sewaan tertinggi di Selangor, di mana aircond yang berfungsi ialah perbezaan antara unit yang disewa dan yang kosong.",
    zh: "加影与万宜 —— 雪兰莪租屋流动率最高的大学城，空调能不能用，决定单位租得出去还是空着。",
  },
  intro: {
    en: [
      "Kajang and neighbouring Bangi are dominated by UKM and the surrounding student economy. The rental stock is enormous — thousands of units in Bandar Baru Bangi, Section 15 and the newer high-rises near the MRT — and the turnover is relentless. A unit that will not cool is a unit that sits empty while the landlord keeps paying the loan.",
      "This creates a specific kind of demand: fast, predictable, and documented. Landlords who own five units need one technician who can service all five in a single visit, write one report, and quote the same rate each time. That consistency matters more than being the cheapest in town.",
      "Outside the student belt, Kajang has older terraces and a substantial industrial area around Sungai Chua. The industrial premises run heavy equipment in a hot, dusty environment, and their failure mode is different — blocked condensers from dust rather than grease or biological growth.",
    ],
    ms: [
      "Kajang dan Bangi bersebelahan didominasi UKM dan ekonomi pelajar di sekitarnya. Stok sewaan sangat besar — beribu-ribu unit di Bandar Baru Bangi, Seksyen 15 dan menara baharu berhampiran MRT — dan peralihannya tanpa henti. Unit yang tidak menyejukkan ialah unit yang kosong sementara tuan rumah terus membayar pinjaman.",
      "Ini mencipta jenis permintaan tertentu: pantas, boleh dijangka, dan didokumenkan. Tuan rumah yang memiliki lima unit memerlukan seorang juruteknik yang boleh menservis kelima-limanya dalam satu lawatan, menulis satu laporan, dan menyebut kadar yang sama setiap kali. Konsistensi itu lebih penting daripada menjadi yang termurah di bandar.",
      "Di luar tali pinggang pelajar, Kajang mempunyai rumah teres lama dan kawasan perindustrian besar di sekitar Sungai Chua. Premis perindustrian menjalankan peralatan berat dalam persekitaran panas dan berdebu, dan mod kegagalan mereka berbeza — kondenser tersumbat habuk, bukan gris atau pertumbuhan biologi.",
    ],
    zh: [
      "加影与毗邻的万宜由 UKM 及周边学生经济主导。租赁库存极其庞大 —— Bandar Baru Bangi、第 15 区以及 MRT 附近新大楼里数千个单位 —— 而且流动从不停歇。一台不冷的机组，就是一间空着的房子，房东却还在缴贷款。",
      "这创造出一种特定的需求：快、可预期、有记录。拥有五户的房东，需要一位技师能在同一天把五户都做完、出一份报告、每次都报同样的价。这种一致性，比成为全城最便宜更重要。",
      "学生带以外，加影有老排屋与 Sungai Chua 周边一大片工业区。工业场所里是高温多尘环境中的重型设备，失效模式和住宅不同 —— 是粉尘堵住冷凝器，不是油垢或生物膜。",
    ],
  },
  buildings: {
    en: [
      "Bandar Baru Bangi terraces and apartments rented to UKM students",
      "Section 15 high-rises with small 1.0 HP units per room",
      "Older Kajang town shophouses along Jalan Tukang",
      "Sungai Chua industrial premises with office blocks",
      "New MRT-adjacent serviced apartments",
    ],
    ms: [
      "Rumah teres dan apartmen Bandar Baru Bangi disewa kepada pelajar UKM",
      "Bangunan tinggi Seksyen 15 dengan unit 1.0 HP kecil setiap bilik",
      "Rumah kedai bandar Kajang lama sepanjang Jalan Tukang",
      "Premis perindustrian Sungai Chua dengan blok pejabat",
      "Apartmen berkhidmat baharu bersebelahan MRT",
    ],
    zh: [
      "Bandar Baru Bangi 的排屋与公寓，租给 UKM 学生",
      "第 15 区高层，每个房间配小台 1.0 匹机组",
      "Jalan Tukang 沿线的加影老店屋",
      "Sungai Chua 工业场所，附办公楼层",
      "MRT 旁的较新服务式公寓",
    ],
  },
  localIssues: {
    en: [
      {
        title: "Five-unit landlords needing one visit",
        body: "Owners of multiple units in Bandar Baru Bangi want every unit serviced in one day. We schedule block visits and produce one report per property.",
      },
      {
        title: "Room-split units with no filter maintenance",
        body: "A 1.0 HP unit in a rented room often has its filter removed entirely by a previous tenant. We replace filters as standard, not as an add-on.",
      },
      {
        title: "Dust-blocked condensers in Sungai Chua",
        body: "Industrial dust cakes the fins and is not removed by a normal water rinse. These need a proper external clean before any internal work.",
      },
      {
        title: "Long vacancy gaps in low season",
        body: "Between semesters, units sit idle and mould grows. A short pre-tenancy service run costs less than the remediation when it is found at check-in.",
      },
    ],
    ms: [
      {
        title: "Tuan rumah lima unit memerlukan satu lawatan",
        body: "Pemilik berbilang unit di Bandar Baru Bangi mahukan setiap unit diservis dalam satu hari. Kami menjadualkan lawatan blok dan menghasilkan satu laporan setiap hartanah.",
      },
      {
        title: "Unit split bilik tanpa penyelenggaraan penapis",
        body: "Unit 1.0 HP di bilik sewa sering penapisnya dibuang terus oleh penyewa terdahulu. Kami mengganti penapis sebagai standard, bukan tambahan.",
      },
      {
        title: "Kondenser tersumbat habuk di Sungai Chua",
        body: "Habuk perindustrian mengeras pada sirip dan tidak hilang dengan bilasan air biasa. Ini memerlukan cucian luaran yang betul sebelum sebarang kerja dalaman.",
      },
      {
        title: "Jurang kekosongan panjang pada musim rendah",
        body: "Antara semester, unit terbiar dan kulat tumbuh. Servis pendek sebelum penyewaan lebih murah daripada pemulihan apabila ia ditemui semasa daftar masuk.",
      },
    ],
    zh: [
      {
        title: "五户房东希望一次搞定",
        body: "Bandar Baru Bangi 拥有多户的业主，希望所有单位在一天内保养完。我们安排区块式上门，每个物业出一份报告。",
      },
      {
        title: "分房机组没人管滤网",
        body: "出租房间里的 1.0 匹机组，滤网常被前任租客整个拆掉。我们把更换滤网列为标准项目，不是加购项。",
      },
      {
        title: "Sungai Chua 的粉尘堵塞冷凝器",
        body: "工业粉尘会在翅片上结硬，普通水冲洗不掉。这类必须先做适当的外部清洗，才谈内部工程。",
      },
      {
        title: "淡季的长期空置",
        body: "学期之间单位闲置、霉菌生长。入住前先做一次简短的保养，比入住检查时才发现、再花钱处理便宜得多。",
      },
    ],
  },
  access: {
    en: [
      "Bandar Baru Bangi: guardhouse registration in gated sections.",
      "Section 15 high-rises: lift booking and unit access confirmed with the landlord.",
      "Industrial premises: gate pass and PPE; allow one working day.",
    ],
    ms: [
      "Bandar Baru Bangi: pendaftaran pondok pengawal di seksyen berpagar.",
      "Bangunan tinggi Seksyen 15: tempahan lif dan akses unit disahkan dengan tuan rumah.",
      "Premis perindustrian: pas pintu dan PPE; sediakan satu hari bekerja.",
    ],
    zh: [
      "Bandar Baru Bangi：围篱区须在保安亭登记。",
      "第 15 区高层：电梯预约与单位进出须与房东确认。",
      "工业场所：需通行证与个人防护装备，请预留一个工作日。",
    ],
  },
  nearby: ["seri-kembangan", "cheras", "cyberjaya", "putrajaya", "puchong"],
  postcodes: ["43000", "43650", "43700"],
  faqs: {
    en: [
      {
        question:
          "Do you service student rentals in Bandar Baru Bangi and Section 15?",
        answer:
          "Yes, and those units are usually the worst kept. A rental with a 1.0 HP unit per room runs past midnight, never gets washed and is often left on with the window open. We can do a block of rooms in one visit, and we tell the landlord which units need an overhaul rather than a wash so money is not spent on the wrong fix.",
      },
      {
        question:
          "My Kajang shophouse unit sits above a restaurant. Does it need a chemical overhaul?",
        answer:
          "Usually, yes. Cooking vapour and grease film clog the coil faster than household dust, and a wash only clears the surface. An overhaul strips the coil and blower back to bare metal, which is the only way to recover airflow once grease has baked on. We check the coil first and say so if a wash is enough.",
      },
    ],
    ms: [
      {
        question:
          "Adakah anda menservis rumah sewa pelajar di Bandar Baru Bangi dan Seksyen 15?",
        answer:
          "Ya, dan unit sebegitu biasanya paling teruk dijaga. Rumah sewa dengan unit 1.0 HP sebilik beroperasi lewat malam, jarang dicuci dan sering dibiarkan terpasang dengan tingkap terbuka. Kami boleh buat beberapa bilik dalam satu lawatan, dan kami beritahu tuan rumah unit mana yang perlu overhaul, bukan sekadar cuci, supaya wang tidak dibelanjakan pada pembaikan yang salah.",
      },
      {
        question:
          "Unit lot kedai saya di Kajang terletak di atas restoran. Perlukah overhaul kimia?",
        answer:
          "Biasanya ya. Wap masakan dan lapisan minyak menyumbat gegelung lebih cepat daripada habuk rumah, dan cuci biasa hanya membersihkan permukaan. Overhaul menanggalkan gegelung dan blower sehingga logam kosong, satu-satunya cara memulihkan aliran udara apabila minyak sudah melekat. Kami periksa gegelung dahulu dan beritahu jika cuci sahaja memadai.",
      },
    ],
    zh: [
      {
        question: "加影 Bandar Baru Bangi 与第 15 区的学生租屋你们有做吗？",
        answer:
          "有，这类机组通常保养得最差。每间房一台 1.0 HP 的租屋，机器常开到半夜，几乎不清洗，还常常开着窗。我们可以一次上门做一整排房间，并告诉房东哪几台需要大修而不是清洗，免得钱花在错误的处理上。",
      },
      {
        question: "我在加影的店屋机组就在餐厅上方，需要化学大修吗？",
        answer:
          "通常需要。油烟与油膜堵塞盘管的速度比家用灰尘快，普通清洗只能清表面。大修是把盘管与风轮拆到见金属，油垢烤上之后只有这个办法能恢复风量。我们会先看盘管，如果只需清洗会直接讲。",
      },
    ],
  },
  confirmed: true,
};

export const cyberjaya: AreaContent = {
  slug: "cyberjaya",
  kind: "city",
  name: { en: "Cyberjaya", ms: "Cyberjaya", zh: "赛城" },
  region: { en: "Selangor", ms: "Selangor", zh: "雪兰莪" },
  parent: { en: "Sepang", ms: "Sepang", zh: "雪邦" },
  headline: {
    en: "Air-Cond Service in Cyberjaya",
    ms: "Servis Aircond di Cyberjaya",
    zh: "赛城空调服务",
  },
  summary: {
    en: "Tech-park campuses and new high-rises — cooling towers, precision rooms and thousands of apartment fan coils, all on a single planned grid.",
    ms: "Kampus taman teknologi dan bangunan tinggi baharu — menara penyejuk, bilik ketepatan dan beribu fan coil apartmen, semuanya dalam grid terancang tunggal.",
    zh: "科技园区与新建高楼 —— 冷却塔、精密机房与数千台公寓风机盘管，全部在同一个规划网格上。",
  },
  intro: {
    en: [
      "Cyberjaya is a planned technology park, and its buildings were designed for continuous occupancy. Office campuses run 24-hour operations, data and equipment rooms need stable cooling regardless of the weather, and the residential towers along Persiaran Multimedia house a young workforce that expects a fast response.",
      "The commercial work here is different in kind from a house. A campus building may have a chilled-water plant, cooling towers and dozens of fan-coil terminals. Cooling towers in particular need regular water treatment and basin cleaning — neglect shows up as reduced heat rejection and, eventually, as a building that cannot hold temperature on a hot afternoon.",
      "For residences, the issues are predictable: new installations still under warranty, builder-grade pipe insulation that degrades within five years, and management offices that require registration for every contractor visit. We keep those registrations on file so the tenant does not have to arrange access each time.",
    ],
    ms: [
      "Cyberjaya ialah taman teknologi terancang, dan bangunannya direka untuk penghunian berterusan. Kampus pejabat beroperasi 24 jam, bilik data dan peralatan memerlukan penyejukan stabil tanpa mengira cuaca, dan menara kediaman sepanjang Persiaran Multimedia menempatkan tenaga kerja muda yang menjangka tindak balas pantas.",
      "Kerja komersial di sini berbeza jenis daripada rumah. Bangunan kampus mungkin mempunyai loji air sejuk, menara penyejuk dan berpuluh terminal fan-coil. Menara penyejuk khususnya memerlukan rawatan air dan cucian besen secara berkala — pengabaian muncul sebagai penolakan haba berkurang dan, akhirnya, bangunan yang tidak dapat mengekalkan suhu pada petang panas.",
      "Bagi kediaman, isunya boleh dijangka: pemasangan baharu masih dalam waranti, penebat paip gred pembina merosot dalam lima tahun, dan pejabat pengurusan yang memerlukan pendaftaran untuk setiap lawatan kontraktor. Kami menyimpan pendaftaran itu dalam fail supaya penyewa tidak perlu mengatur akses setiap kali.",
    ],
    zh: [
      "赛城是规划科技园，建筑设计时就假定会持续有人使用。办公园区 24 小时运作、数据与设备机房不分天气都需要稳定降温，Persiaran Multimedia 沿线的住宅塔楼住着年轻劳动人口，对反应速度期待很高。",
      "这里的商业工程和住宅在性质上不同。一栋园区大楼可能有冷冻水机房、冷却塔与几十台风机盘管终端。冷却塔尤其需要定期水质处理与集水盘清洗 —— 疏忽的表现是散热变差，最终变成炎热午后整栋楼压不下温度。",
      "住宅方面问题可预期：新安装还在保修期内、建商等级的管路保温五年内就劣化，以及每次承包商上门都要登记的管理处。我们把那些登记存档，租客不必每次自己安排进出。",
    ],
  },
  buildings: {
    en: [
      "Technology park campuses with chilled-water plants and cooling towers",
      "Data and equipment rooms requiring precision cooling",
      "High-rise apartments along Persiaran Multimedia and Shaftsbury",
      "Terrace housing in Cyber 6 to Cyber 11",
      "Co-working and office suites in mixed-use blocks",
    ],
    ms: [
      "Kampus taman teknologi dengan loji air sejuk dan menara penyejuk",
      "Bilik data dan peralatan yang memerlukan penyejukan ketepatan",
      "Apartmen bertingkat sepanjang Persiaran Multimedia dan Shaftsbury",
      "Rumah teres di Cyber 6 hingga Cyber 11",
      "Suite kerja bersama dan pejabat dalam blok bercampur",
    ],
    zh: [
      "科技园区，配冷冻水机房与冷却塔",
      "需要精密降温的数据与设备机房",
      "Persiaran Multimedia 与 Shaftsbury 沿线的高层公寓",
      "Cyber 6 至 Cyber 11 的排屋",
      "混合用途楼栋内的共享办公与办公套房",
    ],
  },
  localIssues: {
    en: [
      {
        title: "Cooling tower basin fouling",
        body: "Scale and biofilm in the basin cut heat rejection long before the tower looks dirty. Scheduled water treatment and basin cleaning prevent the summer capacity loss.",
      },
      {
        title: "Precision rooms with no redundancy",
        body: "A single split unit serving a server room has no backup. We recommend a second unit or an alarm before a failure takes the room down at 2am.",
      },
      {
        title: "Builder-grade insulation failing early",
        body: "The thin insulation used on many handover installs degrades within five years, causing condensate dripping along the pipe run rather than at the unit.",
      },
      {
        title: "Contractor registration cycles",
        body: "Several towers require re-registration each quarter. We keep the paperwork current so a service visit is not delayed by administration.",
      },
    ],
    ms: [
      {
        title: "Besen menara penyejuk tercemar",
        body: "Kerak dan biofilem dalam besen mengurangkan penolakan haba jauh sebelum menara kelihatan kotor. Rawatan air berjadual dan cucian besen mencegah kehilangan kapasiti musim panas.",
      },
      {
        title: "Bilik ketepatan tanpa lebihan",
        body: "Unit split tunggal yang melayani bilik pelayan tiada sandaran. Kami mengesyorkan unit kedua atau penggera sebelum kegagalan menjatuhkan bilik itu pada 2 pagi.",
      },
      {
        title: "Penebat gred pembina gagal awal",
        body: "Penebat nipis yang digunakan pada banyak pemasangan serahan merosot dalam lima tahun, menyebabkan kondensat menitis sepanjang laluan paip dan bukan di unit.",
      },
      {
        title: "Kitaran pendaftaran kontraktor",
        body: "Beberapa menara memerlukan pendaftaran semula setiap suku tahun. Kami memastikan dokumen sentiasa terkini supaya lawatan servis tidak tertangguh kerana pentadbiran.",
      },
    ],
    zh: [
      {
        title: "冷却塔集水盘积垢",
        body: "集水盘里的水垢与生物膜，在塔身看起来还很干净时就已经让散热变差。定期水质处理与集水盘清洗，可以避免夏季冷量不足。",
      },
      {
        title: "没有备援的精密机房",
        body: "一间服务器机房只靠一台分体机，等于没有备份。我们建议加第二台或装告警，免得凌晨两点一台坏掉就让整间机房停摆。",
      },
      {
        title: "建商等级保温层提早失效",
        body: "许多交楼安装用的薄保温层五年内就劣化，冷凝水于是沿管路滴落，而不是滴在机组上。",
      },
      {
        title: "承包商登记周期",
        body: "几栋大楼每季度要重新登记。我们把文件维持在最更新状态，不让一次保养被行政流程拖住。",
      },
    ],
  },
  access: {
    en: [
      "Campuses: security clearance and vendor induction are mandatory; allow two working days.",
      "Residential towers: management registration plus lift booking.",
      "Data rooms: work may need to be scheduled in a maintenance window agreed with IT.",
    ],
    ms: [
      "Kampus: kelulusan keselamatan dan induksi vendor adalah wajib; sediakan dua hari bekerja.",
      "Menara kediaman: pendaftaran pengurusan serta tempahan lif.",
      "Bilik data: kerja mungkin perlu dijadualkan dalam tetingkap penyelenggaraan yang dipersetujui dengan IT.",
    ],
    zh: [
      "园区：保安审批与供应商培训为强制项，请预留两个工作日。",
      "住宅大楼：须管理处登记并预约电梯。",
      "机房：工程可能需配合 IT 同意的维护窗口安排。",
    ],
  },
  nearby: ["putrajaya", "kajang", "seri-kembangan", "puchong", "subang-jaya"],
  postcodes: ["63000", "63100", "63200"],
  faqs: {
    en: [
      {
        question:
          "Cyberjaya offices run long hours. Can servicing happen without taking the floor offline?",
        answer:
          "Yes. We stage the work unit by unit so the open-plan floor keeps most of its cooling, and we schedule outside core hours where the building permits it. Ducted and cassette systems with concealed fan coils take longer because ceiling panels come out, so those blocks are booked separately rather than squeezed into a lunch break.",
      },
      {
        question:
          "What does a Cyberjaya apartment or office suite cost to service?",
        answer:
          "A wall-mounted unit in an apartment or office suite is RM 120 to service and RM 160 for a chemical wash. Multi-split suites are quoted per indoor unit, and the outdoor unit is priced separately when it needs coil cleaning. The one-month workmanship warranty applies to every unit we touch.",
      },
    ],
    ms: [
      {
        question:
          "Pejabat di Cyberjaya beroperasi lama. Bolehkah servis dibuat tanpa menutup ruang kerja?",
        answer:
          "Boleh. Kami buat kerja unit demi unit supaya ruang terbuka masih mendapat penyejukan, dan kami jadualkan di luar waktu puncak jika bangunan membenarkannya. Sistem ducted dan kaset dengan gegelung tersembunyi mengambil masa lebih lama kerana panel siling perlu dibuka, jadi blok itu ditempah berasingan.",
      },
      {
        question: "Berapa kos servis apartmen atau bilik pejabat di Cyberjaya?",
        answer:
          "Unit dinding di apartmen atau bilik pejabat ialah RM 120 untuk servis dan RM 160 untuk cuci kimia. Suite multi-split disebut mengikut unit dalaman, dan unit luar disebut berasingan jika gegelungnya perlu dicuci. Waranti kerja tangan satu bulan terpakai pada setiap unit yang kami sentuh.",
      },
    ],
    zh: [
      {
        question: "赛城办公室工时长，清洗时能不占掉办公区吗？",
        answer:
          "可以。我们逐台施工，开放式办公区大部分时间仍有冷气，建筑允许的话也会约在非高峰时段。风管式与嵌入式机组因为要拆天花板面板，耗时更长，会单独排期，不硬塞进午休时间。",
      },
      {
        question: "赛城的公寓或办公室套间清洗多少钱？",
        answer:
          "公寓或办公室套间的壁挂机组清洗 RM 120、化学清洗 RM 160。多联机套间按每台室内机计，室外机若需要清洗盘管则另行报价。我们动过的每一台机组都包含一个月的工艺保修。",
      },
    ],
  },
  confirmed: true,
};

export const putrajaya: AreaContent = {
  slug: "putrajaya",
  kind: "city",
  name: { en: "Putrajaya", ms: "Putrajaya", zh: "布城" },
  region: { en: "Putrajaya", ms: "Putrajaya", zh: "布城联邦直辖区" },
  headline: {
    en: "Air-Cond Service in Putrajaya",
    ms: "Servis Aircond di Putrajaya",
    zh: "布城空调服务",
  },
  summary: {
    en: "Federal administrative capital — government precincts, diplomatic residences and planned residential precincts, all with strict access and procurement rules.",
    ms: "Ibu pentadbiran persekutuan — presint kerajaan, kediaman diplomatik dan presint kediaman terancang, semuanya dengan peraturan akses dan perolehan yang ketat.",
    zh: "联邦行政中心 —— 政府行政区、外交住宅与规划住宅区，进出与采购规定都很严格。",
  },
  intro: {
    en: [
      "Putrajaya's building stock is unusual in Malaysia: almost everything was built in the last twenty-five years to a single master plan, and the housing is organised into numbered precincts (Presint 8, 9, 11, 14, 15 and so on) rather than named neighbourhoods. That makes navigation straightforward and access the main constraint.",
      "Government premises follow procurement rules and require vendor registration, security clearance and often a work order before a technician is admitted. Residential precincts are managed by their own residents' associations with varying rules on hours and lift use. A service business that has not done the paperwork will spend more time at the gate than in the unit.",
      "The technical profile is modern and generally well installed. The most common issues we see are handover-era under-charging, insulation degradation on long pipe runs in the larger precinct houses, and fan-coil units in government buildings that have not had a scheduled service in years because the maintenance contract lapsed.",
      "Putrajaya is planned, and the planning shows in the air-cond. Government precinct buildings are large, run under facility-management contracts, and a servicing company arrives as a subcontractor with a work order, an induction and a scope that was written by somebody else. The housing is the opposite: Precinct 8, 9 and 11 are low-rise apartments and terraces where the work is a household's two or three splits and the neighbour's recommendation decides who gets the call.",
      "Distance shapes the day. A Putrajaya booking is usually paired with a Cyberjaya or Dengkil job so the drive is paid for once, which means the arrival window is wide and the price is not loaded to cover a wasted trip. Tell us the precinct and the building type and the day can be planned properly rather than guessed.",
    ],
    ms: [
      "Stok bangunan Putrajaya luar biasa di Malaysia: hampir semuanya dibina dalam dua puluh lima tahun terakhir mengikut satu pelan induk, dan perumahannya disusun dalam presint bernombor (Presint 8, 9, 11, 14, 15 dan seterusnya) dan bukan kejiranan bernama. Itu memudahkan navigasi dan menjadikan akses kekangan utama.",
      "Premis kerajaan mengikut peraturan perolehan dan memerlukan pendaftaran vendor, kelulusan keselamatan dan selalunya pesanan kerja sebelum juruteknik dibenarkan masuk. Presint kediaman diurus oleh persatuan penduduk masing-masing dengan peraturan berbeza tentang waktu dan penggunaan lif. Perniagaan perkhidmatan yang tidak membuat kerja dokumen akan menghabiskan lebih banyak masa di pintu pagar daripada di unit.",
      "Profil teknikal adalah moden dan umumnya dipasang dengan baik. Isu paling biasa yang kami lihat ialah kurang cas era serahan, penebat merosot pada laluan paip panjang di rumah presint yang lebih besar, dan unit fan-coil di bangunan kerajaan yang tidak diservis berjadual selama bertahun-tahun kerana kontrak penyelenggaraan tamat.",
      "Putrajaya dirancang, dan perancangan itu kelihatan pada penghawa dinginnya. Bangunan presint kerajaan besar, beroperasi di bawah kontrak pengurusan fasiliti, dan syarikat servis datang sebagai subkontraktor dengan perintah kerja, induksi dan skop yang ditulis orang lain. Perumahannya sebaliknya: Presint 8, 9 dan 11 ialah apartmen rendah dan rumah teres di mana kerjanya ialah dua atau tiga unit split sebuah keluarga dan cadangan jiran menentukan siapa yang dipanggil.",
      "Jarak membentuk hari kerja. Tempahan Putrajaya biasanya digandingkan dengan kerja Cyberjaya atau Dengkil supaya perjalanan dibayar sekali, bermakna tetingkap ketibaan lebih luas dan harga tidak dinaikkan untuk menampung perjalanan yang sia-sia. Beritahu presint dan jenis bangunan, dan hari itu boleh dirancang dengan betul dan bukan diagak.",
    ],
    zh: [
      "布城的建筑库存在马来西亚很特殊：几乎全都是过去二十五年按同一份总体规划建成的，住宅按编号分区（第 8、9、11、14、15 区等）组织，而不是以地名划分。导航因此很单纯，最大的限制在进出。",
      "政府场所遵循采购规则，需要供应商登记、安全审查，往往还要有工单才能让技师进入。住宅区由各自的居民协会管理，对施工时段与电梯使用的规定各不相同。没把文件做齐的服务商，会花在门口的时间比在机组上的时间还多。",
      "技术面貌偏现代，安装质量普遍不错。我们最常见的问题是交楼期冷媒充注不足、较大分区住宅长管路保温层劣化，以及政府建筑里因保养合约中断而多年未做定期保养的风机盘管。",
      "布城是规划出来的，规划也体现在空调上。政府行政区的大楼体量大，走设施管理合约，服务公司是以分包商身份进场，带着工单、入场培训，以及一份别人写好的范围。住宅则相反：第 8、9、11 区是低层公寓与排屋，活儿是一户人家的两三台分体机，邻居的一句推荐决定谁接到电话。",
      "距离决定一天的排法。布城的预约通常与 Cyberjaya 或 Dengkil 的活儿排在同一天，路费只付一次，所以到达窗口更宽、价格里也不用摊一趟白跑。告诉我们哪个区、什么楼型，这一天就能排得准，而不是靠猜。",
    ],
  },
  buildings: {
    en: [
      "Government office complexes with large fan-coil fleets",
      "Diplomatic and official residences with multi-split systems",
      "Precinct terrace houses in Presint 8, 9, 11 and 14",
      "Government-linked apartments and quarters",
      "Commercial blocks in the core business districts",
    ],
    ms: [
      "Kompleks pejabat kerajaan dengan armada fan-coil besar",
      "Kediaman diplomatik dan rasmi dengan sistem multi-split",
      "Rumah teres presint di Presint 8, 9, 11 dan 14",
      "Apartmen dan kuarters berkaitan kerajaan",
      "Blok komersial di daerah perniagaan teras",
    ],
    zh: [
      "政府办公综合体，配有大量风机盘管",
      "使用多联机系统的外交与官方住宅",
      "第 8、9、11、14 区的分区排屋",
      "政府相关公寓与宿舍",
      "核心商业区的商业楼栋",
    ],
  },
  localIssues: {
    en: [
      {
        title: "Lapsed maintenance contracts",
        body: "Government buildings often run fan coils until a contract is renewed. A backlog of years of cleaning shows up as buildings that cannot hold temperature.",
      },
      {
        title: "Vendor registration and security clearance",
        body: "No registration, no entry. We complete the paperwork before quoting so the owner is not surprised by a delay after approval.",
      },
      {
        title: "Long pipe runs in precinct houses",
        body: "Larger precinct terraces often have three-storey runs. Builder insulation breaks down and condensate starts dripping along the pipe, not at the unit.",
      },
      {
        title: "Under-charged handover installations",
        body: "A unit that was never properly topped up at handover loses capacity slowly. We measure against the nameplate before recommending a gas top-up.",
      },
    ],
    ms: [
      {
        title: "Kontrak penyelenggaraan tamat",
        body: "Bangunan kerajaan sering menjalankan fan coil sehingga kontrak diperbaharui. Tunggakan cucian bertahun-tahun muncul sebagai bangunan yang tidak dapat mengekalkan suhu.",
      },
      {
        title: "Pendaftaran vendor dan kelulusan keselamatan",
        body: "Tiada pendaftaran, tiada kemasukan. Kami melengkapkan dokumen sebelum menyebut harga supaya pemilik tidak terkejut dengan kelewatan selepas kelulusan.",
      },
      {
        title: "Laluan paip panjang di rumah presint",
        body: "Rumah teres presint yang lebih besar sering mempunyai laluan tiga tingkat. Penebat pembina pecah dan kondensat mula menitis sepanjang paip, bukan di unit.",
      },
      {
        title: "Pemasangan serahan kurang cas",
        body: "Unit yang tidak pernah ditambah dengan betul semasa serahan kehilangan kapasiti perlahan-lahan. Kami mengukur berbanding plat nama sebelum mengesyorkan tambah gas.",
      },
    ],
    zh: [
      {
        title: "保养合约中断",
        body: "政府建筑常常把风机盘管一直用到合约续签为止。积压多年的清洗欠账，最后表现为整栋楼压不下温度。",
      },
      {
        title: "供应商登记与安全审查",
        body: "没登记就进不去。我们在报价前先把文件办妥，让业主不会在批准之后才遇到延误。",
      },
      {
        title: "分区住宅的长管路",
        body: "较大的分区排屋常有跨三层的管路。建商保温层一破，冷凝水就沿管滴落，而不是滴在机组上。",
      },
      {
        title: "交楼安装冷媒不足",
        body: "交楼时从没补足冷媒的机组，冷量会慢慢流失。建议加冷媒之前，我们先对照铭牌量测确认。",
      },
    ],
  },
  access: {
    en: [
      "Government premises: vendor registration, security pass and work order required.",
      "Diplomatic residences: advance clearance; allow two to three working days.",
      "Residential precincts: residents' association rules on hours and lift use vary.",
    ],
    ms: [
      "Premis kerajaan: pendaftaran vendor, pas keselamatan dan pesanan kerja diperlukan.",
      "Kediaman diplomatik: kelulusan awal; sediakan dua hingga tiga hari bekerja.",
      "Presint kediaman: peraturan persatuan penduduk tentang waktu dan penggunaan lif berbeza.",
    ],
    zh: [
      "政府场所：须供应商登记、保安通行证与工单。",
      "外交住宅：需事先审批，请预留两到三个工作日。",
      "住宅分区：居民协会对施工时段与电梯使用的规定各不相同。",
    ],
  },
  nearby: ["cyberjaya", "kajang", "seri-kembangan", "puchong", "shah-alam"],
  postcodes: ["62000", "62100", "62200", "62300"],
  faqs: {
    en: [
      {
        question: "Do you cover every Presint in Putrajaya?",
        answer:
          "Yes. We cover Presint 1 through Presint 20, the government quarters, and the apartments and serviced residences around the diplomatic precinct and Precinct 15. Presint numbering changes the parking and the access gate, so tell us the presint and the block when you book and the arrival window is set against that.",
      },
      {
        question:
          "Work in a Putrajaya government building seems to need approval. What do we prepare?",
        answer:
          "You usually need a contractor registration with the building's facility team, a work permit for the day and, for anything above the first floor, lift protection. Give us those requirements with the booking and we send the documents back for approval before the visit. Nobody should arrive at the guardhouse with paperwork missing.",
      },
      {
        question: "Do you work inside government buildings and FM contracts?",
        answer:
          "Yes, as the air-cond subcontractor: work order first, site induction, then the job. Ask your facility manager to include us on the approved vendor list, and the paperwork is ordinary. We do not bid for the whole FM contract — electrical, lifts, cleaning and landscaping are other trades and other companies.",
      },
    ],
    ms: [
      {
        question: "Adakah anda meliputi semua Presint di Putrajaya?",
        answer:
          "Ya. Kami meliputi Presint 1 hingga Presint 20, kuarters kerajaan, serta apartmen dan kediaman berperkhidmatan di sekitar presint diplomatik dan Presint 15. Nombor presint menentukan parkir dan pintu masuk, jadi beritahu presint dan blok semasa menempah supaya tetingkap ketibaan ditetapkan mengikutnya.",
      },
      {
        question:
          "Kerja di bangunan kerajaan Putrajaya nampaknya perlu kelulusan. Apa yang perlu disediakan?",
        answer:
          "Biasanya pendaftaran kontraktor dengan pasukan fasiliti bangunan, permit kerja untuk hari itu dan, untuk kerja di atas tingkat bawah, perlindungan lif. Berikan keperluan itu semasa menempah dan kami hantar dokumen untuk kelulusan sebelum lawatan. Tiada siapa patut tiba di pondok pengawal dengan dokumen tidak lengkap.",
      },
      {
        question:
          "Adakah anda bekerja di dalam bangunan kerajaan dan kontrak FM?",
        answer:
          "Ya, sebagai subkontraktor aircond: perintah kerja dahulu, induksi tapak, kemudian kerja. Minta pengurus fasiliti anda memasukkan kami dalam senarai vendor yang diluluskan, dan urusan kertas kerja menjadi biasa. Kami tidak membida keseluruhan kontrak FM — elektrik, lif, pencucian dan landskap ialah bidang dan syarikat lain.",
      },
    ],
    zh: [
      {
        question: "布城所有 Presint 你们都有服务吗？",
        answer:
          "有。我们覆盖 Presint 1 到 Presint 20、政府宿舍，以及外交区和第 15 区周边的公寓与服务式住宅。不同 Presint 的停车与入口规定不同，预约时告诉我们 Presint 与楼栋，上门时段就按此安排。",
      },
      {
        question: "布城政府大楼的工程似乎需要审批，要准备什么？",
        answer:
          "通常需要在大楼设施组登记承包商、当天的施工许可证，二楼以上的工程还要升降机保护。预约时把这些要求告诉我们，我们会先把文件送去审批再上门。不应该有人带着不齐的文件到警卫亭。",
      },
      {
        question: "你们能进政府大楼、接设施管理合约的活吗？",
        answer:
          "可以，以空调分包商的身份：先工单、再入场培训，然后开工。请让设施经理把我们列入核准供应商名单，手续就是常规的。我们不会去投标整份 FM 合约 —— 电气、电梯、清洁、绿化是别的工种、别的公司。",
      },
    ],
  },
  showPrices: true,
  confirmed: true,
};

export const damansara: AreaContent = {
  slug: "damansara",
  kind: "commercial",
  name: { en: "Damansara", ms: "Damansara", zh: "白沙罗" },
  region: { en: "Selangor", ms: "Selangor", zh: "雪兰莪" },
  parent: { en: "Petaling", ms: "Petaling", zh: "八打灵" },
  headline: {
    en: "Air-Cond Service in Damansara",
    ms: "Servis Aircond di Damansara",
    zh: "白沙罗空调服务",
  },
  summary: {
    en: "Damansara Utama, Damansara Kim and the commercial spine — offices, clinics and restaurants above street-level shop-lots, where downtime has a cost.",
    ms: "Damansara Utama, Damansara Kim dan tulang belakang komersial — pejabat, klinik dan restoran di atas kedai, di mana masa henti ada kosnya.",
    zh: "Damansara Utama、Damansara Kim 与商业主干 —— 店屋楼上的办公室、诊所与餐厅，停机就是损失。",
  },
  intro: {
    en: [
      "Damansara covers a large area, but the commercial work concentrates along a few spines: Damansara Utama's shop-lot rows, the office cluster around Damansara Kim, and the newer mixed-use towers near the LDP. Most of these buildings were built as shop-lots with living quarters above and have been converted, floor by floor, into offices and clinics.",
      "That conversion history matters. An office created from a first-floor shophouse often inherits an air-cond installation sized for a living room, not for eight staff and a server cabinet. The result is a unit that runs constantly, never quite reaches temperature, and burns through compressors.",
      "Clinics and dental surgeries need a specific promise: the room has to hold a set temperature and humidity during procedures. We treat those as critical installations, test them under load, and recommend backup where a single unit would put appointments at risk.",
    ],
    ms: [
      "Damansara meliputi kawasan luas, tetapi kerja komersial tertumpu di beberapa tulang belakang: barisan kedai Damansara Utama, kelompok pejabat di sekitar Damansara Kim, dan menara bercampur baharu berhampiran LDP. Kebanyakan bangunan ini dibina sebagai kedai dengan tempat tinggal di atas dan telah diubah, tingkat demi tingkat, menjadi pejabat dan klinik.",
      "Sejarah pengubahsuaian itu penting. Pejabat yang dicipta daripada rumah kedai tingkat satu sering mewarisi pemasangan aircond bersaiz untuk ruang tamu, bukan untuk lapan kakitangan dan kabinet pelayan. Hasilnya ialah unit yang beroperasi tanpa henti, tidak pernah benar-benar mencapai suhu, dan menghabiskan kompressor.",
      "Klinik dan pembedahan pergigian memerlukan janji khusus: bilik mesti mengekalkan suhu dan kelembapan yang ditetapkan semasa prosedur. Kami menganggapnya sebagai pemasangan kritikal, mengujinya di bawah beban, dan mengesyorkan sandaran di mana unit tunggal akan meletakkan temu janji dalam risiko.",
    ],
    zh: [
      "白沙罗幅员很大，但商业工程集中在几条主干上：Damansara Utama 的店屋排、Damansara Kim 周边的办公群，以及 LDP 附近较新的混合用途大楼。这些建筑多数原本是店屋、楼上住人，后来一层一层被改成办公室与诊所。",
      "这段改造史很重要。由二楼店屋改成的办公室，常常继承了一套当初为客厅配的空调 —— 不是为八位员工加一个服务器柜配的。结果是机组不停运转、永远差一点到温度，压缩机被耗尽。",
      "诊所与牙科手术室有个特定的承诺：手术过程中房间必须维持设定温度与湿度。我们把这类视为关键安装，在负载下测试，并在单台机组会让预约冒风险时建议加备份。",
    ],
  },
  buildings: {
    en: [
      "Converted shophouse offices above Damansara Utama shop-lots",
      "Dental, medical and aesthetic clinics with humidity requirements",
      "Restaurants and cafés with grease-heavy tenancies",
      "Mixed-use towers with concealed fan coils near the LDP",
      "Warehouse-style retail along Jalan Damansara",
    ],
    ms: [
      "Pejabat rumah kedai yang diubah di atas kedai Damansara Utama",
      "Klinik pergigian, perubatan dan estetik dengan keperluan kelembapan",
      "Restoran dan kafe dengan penyewaan berminyak",
      "Menara bercampur dengan fan coil tersembunyi berhampiran LDP",
      "Runcit bergaya gudang sepanjang Jalan Damansara",
    ],
    zh: [
      "Damansara Utama 店屋楼上改建的办公室",
      "对湿度有要求的牙科、医疗与医美诊所",
      "油垢负荷重的餐厅与咖啡馆",
      "LDP 附近配隐藏式风机盘管的混合用途大楼",
      "Jalan Damansara 沿线的仓储式零售",
    ],
  },
  localIssues: {
    en: [
      {
        title: "Undersized units in converted offices",
        body: "A living-room unit cannot cool eight staff and a server cabinet. The fix is load calculation and a second unit, not a bigger gas charge.",
      },
      {
        title: "Clinic humidity drift",
        body: "A clinic that cannot hold humidity during procedures loses appointments. We test under load and recommend redundancy where a single unit is the only source.",
      },
      {
        title: "Grease across shared condensers",
        body: "Restaurants sharing a rear service lane discharge into each other's intake. Cleaning both on the same visit is the only durable fix.",
      },
      {
        title: "After-hours access for clinics and F&B",
        body: "We work before opening or after closing so no appointment or service is lost.",
      },
    ],
    ms: [
      {
        title: "Unit terlalu kecil di pejabat yang diubah",
        body: "Unit ruang tamu tidak dapat menyejukkan lapan kakitangan dan kabinet pelayan. Pembetulannya ialah pengiraan beban dan unit kedua, bukan cas gas lebih besar.",
      },
      {
        title: "Kelembapan klinik tidak stabil",
        body: "Klinik yang tidak dapat mengekalkan kelembapan semasa prosedur kehilangan temu janji. Kami menguji di bawah beban dan mengesyorkan lebihan di mana unit tunggal satu-satunya sumber.",
      },
      {
        title: "Gris merentas kondenser kongsi",
        body: "Restoran yang berkongsi lorong servis belakang melepaskan ke pengambilan satu sama lain. Mencuci kedua-duanya pada lawatan sama ialah satu-satunya penyelesaian tahan lama.",
      },
      {
        title: "Akses selepas waktu untuk klinik dan F&B",
        body: "Kami bekerja sebelum dibuka atau selepas tutup supaya tiada temu janji atau perkhidmatan terjejas.",
      },
    ],
    zh: [
      {
        title: "改建办公室里冷量不足的机组",
        body: "一台客厅用的机组，不可能同时应付八位员工加一个服务器柜。解法是重新算负荷、加第二台，而不是加更多冷媒。",
      },
      {
        title: "诊所湿度失控",
        body: "手术过程中压不住湿度的诊所，会流失预约。我们在负载下测试，并在单台机组是唯一来源时建议加备援。",
      },
      {
        title: "共用冷凝器之间的油垢",
        body: "共用后巷的餐厅，把热与油排向彼此的进风口。同一次上门两边都洗，才是唯一持久的解法。",
      },
      {
        title: "诊所与餐饮的打烊后施工",
        body: "我们在开店前或打烊后施工，不让任何预约或营业时段受影响。",
      },
    ],
  },
  access: {
    en: [
      "Converted shophouses: confirm which floor and whether the stairwell allows a tool trolley.",
      "Clinics: coordinate with the appointment schedule; early-morning slots usually work best.",
      "Mixed-use towers: management registration and lift booking.",
    ],
    ms: [
      "Rumah kedai yang diubah: sahkan tingkat dan sama ada tangga membenarkan troli alat.",
      "Klinik: selaras dengan jadual temu janji; slot awal pagi biasanya paling baik.",
      "Menara bercampur: pendaftaran pengurusan dan tempahan lif.",
    ],
    zh: [
      "改建店屋：请确认楼层，以及楼梯间能否推工具车。",
      "诊所：配合预约表安排，清晨时段通常最合适。",
      "混合用途大楼：须管理处登记并预约电梯。",
    ],
  },
  nearby: [
    "petaling-jaya",
    "mont-kiara",
    "kuala-lumpur-city",
    "subang-jaya",
    "bangsar",
  ],
  postcodes: ["47400", "47410", "47800", "47810"],
  faqs: {
    en: [
      {
        question:
          "Our Damansara Utama shophouse office cannot close for a day. How do you handle that?",
        answer:
          "Converted shophouse offices run their units all day, so we take the system down one indoor unit at a time and keep the rest running. Where the tenancy allows, we book before 9am or after 6pm. Drilling, water supply and disposal are agreed with the landlord or management first, because those rules differ building to building.",
      },
      {
        question: "A clinic in Damansara needs stable humidity. What changes?",
        answer:
          "Clinical rooms care about humidity as much as temperature, so we check the drain pan, the coil and the airflow path rather than only the gas pressure. A blocked drain or a fouled coil shows up as a sticky room long before the unit stops cooling. Settings and readings are recorded on the job sheet for the clinic file.",
      },
    ],
    ms: [
      {
        question:
          "Pejabat lot kedai kami di Damansara Utama tidak boleh tutup sehari. Bagaimana anda uruskan?",
        answer:
          "Pejabat lot kedai yang diubah suai menggunakan unit sepanjang hari, jadi kami tutup satu unit dalaman pada satu masa dan biarkan yang lain berjalan. Jika tenansi membenarkan, kami tempah sebelum 9 pagi atau selepas 6 petang. Kerja menggerudi, bekalan air dan pembuangan diselaraskan dengan tuan tanah atau pengurusan dahulu kerana peraturannya berbeza setiap bangunan.",
      },
      {
        question:
          "Klinik di Damansara perlukan kelembapan stabil. Apa yang berbeza?",
        answer:
          "Bilik klinikal mementingkan kelembapan selain suhu, jadi kami periksa dulang takungan, gegelung dan laluan aliran udara, bukan hanya tekanan gas. Saliran tersumbat atau gegelung kotor menyebabkan bilik melekit jauh sebelum unit berhenti menyejuk. Tetapan dan bacaan direkod pada helaian kerja untuk fail klinik.",
      },
    ],
    zh: [
      {
        question:
          "我们八打灵再也 Damansara Utama 的店屋办公室不能停业一天，你们怎么安排？",
        answer:
          "改装店屋办公室整天都要用冷气，所以我们一次只停一台室内机，其余照常运行。租约允许的话，我们约在早上 9 点前或傍晚 6 点后。钻孔、供水与排水都要先跟业主或管理处谈妥，因为每栋楼的规定不同。",
      },
      {
        question: "八打灵再也的诊所需要湿度稳定，做法有什么不同？",
        answer:
          "诊室除了温度，还看重湿度，所以我们会检查接水盘、盘管和送风路径，而不只看雪种压力。排水堵塞或盘管积垢，早在机组不冷之前就会让房间发黏。设定与读数都会写在工单上，方便诊所存档。",
      },
    ],
  },
  confirmed: true,
};

export const sunway: AreaContent = {
  slug: "bandar-sunway",
  kind: "commercial",
  name: { en: "Bandar Sunway", ms: "Bandar Sunway", zh: "双威城" },
  region: { en: "Selangor", ms: "Selangor", zh: "雪兰莪" },
  parent: { en: "Petaling", ms: "Petaling", zh: "八打灵" },
  headline: {
    en: "Air-Cond Service in Bandar Sunway",
    ms: "Servis Aircond di Bandar Sunway",
    zh: "双威城空调服务",
  },
  summary: {
    en: "Education, theme park and hospital precinct — around-the-clock cooling for lecture halls, hotel rooms and clinical spaces, with visitor traffic that never stops.",
    ms: "Presint pendidikan, taman tema dan hospital — penyejukan sepanjang masa untuk dewan kuliah, bilik hotel dan ruang klinikal, dengan lalu lintas pelawat yang tidak berhenti.",
    zh: "教育、主题乐园与医院区 —— 讲堂、酒店客房与临床空间需要全天候降温，访客人流从不停歇。",
  },
  intro: {
    en: [
      "Bandar Sunway is one of the densest mixed-use precincts in the country. Within a few hundred metres there is a university campus, a theme park, a private hospital, hotels and a large residential population in the surrounding condominiums. Each of those needs cooling for a different reason and on a different schedule.",
      "The campus and hospital work is technically demanding. Lecture theatres have high occupancy and short, intense cooling cycles; clinical areas have air-change requirements; hotel rooms need quiet operation above all else. A noisy unit in a hotel room is a review complaint, not just an inconvenience.",
      "For the residential towers, the issue is load and access. Units here run long hours in a dense urban heat island, and the management offices coordinate constant contractor traffic. Booking ahead is not optional — turning up unannounced simply does not work in this precinct.",
    ],
    ms: [
      "Bandar Sunway ialah salah satu presint penggunaan bercampur paling padat di negara ini. Dalam beberapa ratus meter terdapat kampus universiti, taman tema, hospital swasta, hotel dan populasi kediaman besar di kondominium sekitarnya. Setiap satu memerlukan penyejukan atas sebab berbeza dan pada jadual berbeza.",
      "Kerja kampus dan hospital menuntut dari segi teknikal. Dewan kuliah mempunyai penghunian tinggi dan kitaran penyejukan pendek yang sengit; kawasan klinikal mempunyai keperluan pertukaran udara; bilik hotel perlu beroperasi senyap di atas segala-galanya. Unit berbunyi di bilik hotel ialah aduan ulasan, bukan sekadar kesulitan.",
      "Bagi menara kediaman, isunya ialah beban dan akses. Unit di sini beroperasi jam panjang dalam pulau haba bandar yang padat, dan pejabat pengurusan menyelaraskan lalu lintas kontraktor yang berterusan. Menempah awal bukan pilihan — hadir tanpa pemberitahuan langsung tidak berkesan di presint ini.",
    ],
    zh: [
      "双威城是全国密度最高的混合用途区之一。几百公尺之内就有大学校园、主题乐园、私立医院、酒店，以及周边公寓里庞大的居住人口。每一个需要降温的理由不同，时序也不同。",
      "校园与医院的工程在技术上要求很高。讲堂人数多、降温周期短而强；临床区域有换气量要求；酒店客房最重要的是安静。酒店房里一台吵的机组，换来的是差评，不只是不方便。",
      "住宅大楼方面，是负荷与进出。这里的机组在密集城市热岛里长时间运转，管理处要调度不断的承包商进出。提前预约不是选项 —— 在这里不通报直接上门根本行不通。",
    ],
  },
  buildings: {
    en: [
      "University campus buildings with lecture theatre cooling",
      "Private hospital clinical and ward areas",
      "Theme park and hospitality premises",
      "High-rise condominiums around the precinct core",
      "Retail and F&B within the mixed-use development",
    ],
    ms: [
      "Bangunan kampus universiti dengan penyejukan dewan kuliah",
      "Kawasan klinikal dan wad hospital swasta",
      "Premis taman tema dan hospitaliti",
      "Kondominium bertingkat di sekitar teras presint",
      "Runcit dan F&B dalam pembangunan bercampur",
    ],
    zh: [
      "大学校园建筑，含讲堂降温",
      "私立医院临床与病房区域",
      "主题乐园与酒店旅宿场所",
      "核心区周边的高层公寓",
      "混合开发内的零售与餐饮",
    ],
  },
  localIssues: {
    en: [
      {
        title: "Lecture theatre occupancy spikes",
        body: "Two hundred students entering a room at once overwhelms an undersized unit within minutes. Load calculation has to assume a full room, not an average.",
      },
      {
        title: "Noise in hotel rooms",
        body: "Guest-facing units must be quiet. A worn fan bearing or a loose panel is a review complaint; we test noise alongside cooling.",
      },
      {
        title: "Clinical air-change requirements",
        body: "Hospital areas have ventilation standards a domestic unit cannot meet. We work with the facility's engineering team rather than substituting a household fix.",
      },
      {
        title: "Contractor traffic coordination",
        body: "Multiple towers and a single busy precinct. Booking ahead and arriving in the agreed window is the whole job.",
      },
    ],
    ms: [
      {
        title: "Lonjakan penghunian dewan kuliah",
        body: "Dua ratus pelajar memasuki bilik serentak mengatasi unit yang terlalu kecil dalam beberapa minit. Pengiraan beban mesti menganggap bilik penuh, bukan purata.",
      },
      {
        title: "Bunyi di bilik hotel",
        body: "Unit untuk tetamu mesti senyap. Bearing kipas haus atau panel longgar ialah aduan ulasan; kami menguji bunyi bersama penyejukan.",
      },
      {
        title: "Keperluan pertukaran udara klinikal",
        body: "Kawasan hospital mempunyai standard pengudaraan yang tidak dapat dipenuhi unit domestik. Kami bekerja dengan pasukan kejuruteraan fasiliti dan bukan menggantikannya dengan pembetulan rumah.",
      },
      {
        title: "Penyelarasan lalu lintas kontraktor",
        body: "Banyak menara dalam satu presint sibuk. Menempah awal dan tiba dalam tetingkap yang dipersetujui ialah keseluruhan kerjanya.",
      },
    ],
    zh: [
      {
        title: "讲堂人数瞬间暴增",
        body: "两百名学生同时进房，几分钟内就能压垮一台冷量不足的机组。负荷计算必须假定房间坐满，不能取平均值。",
      },
      {
        title: "酒店客房的噪音",
        body: "面向客人的机组必须安静。磨损的风扇轴承或松动的面板，换来的是差评；我们测噪音，和测冷度一样认真。",
      },
      {
        title: "临床换气要求",
        body: "医院区域的通风标准，家用机组根本达不到。我们与设施的工程团队配合，不会用住宅式的做法替代。",
      },
      {
        title: "承包商车流协调",
        body: "多栋大楼、一个繁忙区域。提前预约、在约定时段抵达，就是这份工作的全部。",
      },
    ],
  },
  access: {
    en: [
      "Campus: vendor registration and security clearance; allow two working days.",
      "Hospital: coordinate with facilities management; clinical areas have restricted hours.",
      "Condominiums: management registration, lift booking and deposit in some towers.",
    ],
    ms: [
      "Kampus: pendaftaran vendor dan kelulusan keselamatan; sediakan dua hari bekerja.",
      "Hospital: selaras dengan pengurusan fasiliti; kawasan klinikal mempunyai waktu terhad.",
      "Kondominium: pendaftaran pengurusan, tempahan lif dan deposit di sesetengah menara.",
    ],
    zh: [
      "校园：须供应商登记与安全审查，请预留两个工作日。",
      "医院：须与设施管理协调；临床区域有施工时段限制。",
      "公寓：须管理处登记、预约电梯，部分大楼还要缴押金。",
    ],
  },
  nearby: ["subang-jaya", "petaling-jaya", "puchong", "shah-alam", "klang"],
  postcodes: ["47500", "46150"],
  faqs: {
    en: [
      {
        question:
          "Can you work around a campus or hospital operating schedule in Bandar Sunway?",
        answer:
          "Yes. Tenancies inside the precinct rarely have a quiet hour, so we book slots before opening or after closing rather than turning up mid-shift. Tell us the building, the floor and the hours your management office allows, and the arrival window is fixed before anyone is dispatched. Lift protection and permit fees are quoted up front.",
      },
      {
        question: "What does a normal Bandar Sunway job cost?",
        answer:
          "A wall-mounted unit is RM 120 to service, RM 160 for a chemical wash and RM 640 for a chemical overhaul. Ceiling cassettes take longer because the ceiling void and drain pan both need opening, so they are quoted after we see the installation. The workmanship warranty is one month on every job.",
      },
    ],
    ms: [
      {
        question:
          "Bolehkah anda mengikut jadual operasi kampus atau hospital di Bandar Sunway?",
        answer:
          "Boleh. Premis dalam presint ini jarang ada waktu tenang, jadi kami menempah slot sebelum dibuka atau selepas ditutup, bukan datang di tengah syif. Beritahu bangunan, tingkat dan waktu yang dibenarkan pejabat pengurusan, dan tetingkap ketibaan dikunci sebelum sesiapa dihantar. Yuran permit dan perlindungan lif disebut awal.",
      },
      {
        question: "Berapa kos kerja biasa di Bandar Sunway?",
        answer:
          "Unit dinding RM 120 untuk servis, RM 160 cuci kimia dan RM 640 overhaul kimia. Kaset siling mengambil masa lebih lama kerana ruang siling dan dulang takungan perlu dibuka, jadi ia disebut harga selepas kami lihat pemasangannya. Waranti kerja tangan ialah satu bulan untuk setiap kerja.",
      },
    ],
    zh: [
      {
        question: "双威城校园或医院的运作时间，你们能配合吗？",
        answer:
          "可以。这个区域内的场所几乎没有空档时段，所以我们预约在开门前或打烊后，而不是在班次中间上门。告诉我们大楼、楼层与管理处允许的时段，出车之前上门窗口就会确定。升降机保护与许可证费用会事先报出。",
      },
      {
        question: "双威城一般的工程收费多少？",
        answer:
          "壁挂式机组清洗 RM 120、化学清洗 RM 160、化学大修 RM 640。天花板嵌入式机组因为要打开天花板夹层与接水盘，耗时更长，看过现场安装后才报价。每一项工程的工艺保修都是一个月。",
      },
    ],
  },
  confirmed: true,
};
