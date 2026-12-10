import type { AreaContent } from "@/lib/content/types";

/**
 * Batch 2 — Selangor core.
 *
 * Selangor has its own local government layer (MBSJ, MBPJ, MBSA, MPK, MPS)
 * that shapes what a contractor may do and when. Those rules are stated per
 * area because they genuinely differ — this is one of the strongest arguments
 * for a page per locality rather than one generic coverage page.
 */

export const petalingJaya: AreaContent = {
  slug: "petaling-jaya",
  kind: "city",
  name: { en: "Petaling Jaya", ms: "Petaling Jaya", zh: "八打灵再也" },
  region: { en: "Selangor", ms: "Selangor", zh: "雪兰莪" },
  parent: { en: "Petaling", ms: "Petaling", zh: "八打灵" },
  headline: {
    en: "Air-Cond Service in Petaling Jaya",
    ms: "Servis Aircond di Petaling Jaya",
    zh: "八打灵再也空调服务",
  },
  summary: {
    en: "From the original PJ State terraces to SS2 shop-lots and Damansara condominiums — the widest spread of building types in the Klang Valley, on one route.",
    ms: "Daripada rumah teres PJ State asal hingga kedai SS2 dan kondominium Damansara — julat jenis bangunan terluas di Lembah Klang, dalam satu laluan.",
    zh: "从 PJ State 原始排屋到 SS2 店屋与 Damansara 公寓 —— 巴生谷建筑类型跨度最大的区域，同一条路线服务。",
  },
  intro: {
    en: [
      "Petaling Jaya was Malaysia's first planned satellite town, and the age spread is the story: 1960s houses in PJ Old Town and Section 5, 1980s terraces in SS2 and SS3, 1990s bungalows in Damansara Heights, and towers built this decade along the LDP. A single technician's day can cover four eras of construction before lunch.",
      "The older sections have the problems of age — original wiring, single-pane louvre windows that leak heat, and outdoor units mounted on brackets that were installed before stainless hardware was standard. The newer towers have the problems of scale — central chilled water with fan-coil terminals, and a management office that must approve every access.",
      "The commercial stock is its own job. SS2's shop-lots house cafés, clinics and offices in the same row, each with different running hours and different expectations of when a technician may work. We quote them differently because they are different.",
      "Age shows up in the parts. A unit fitted in PJ Old Town or Section 5 in the 1990s may still be running, and for some models the compressor and control board are no longer made. That is not a reason to condemn it — a coil wash and a capacitor can keep a twenty-year-old unit working another two years — but it is a reason to say plainly when a repair is throwing money at a machine that has none left.",
      "The commercial strip has its own clock. SS2 and the Section 14 shop-lots trade hardest after six, so the servicing happens before ten in the morning or after closing, and the van is parked where it will not block a lane that is already double-parked. Restaurants on those rows are booked on their closing day, not on a busy Friday.",
    ],
    ms: [
      "Petaling Jaya ialah bandar satelit terancang pertama Malaysia, dan julat usianya ialah ceritanya: rumah 1960-an di PJ Old Town dan Seksyen 5, rumah teres 1980-an di SS2 dan SS3, bungalow 1990-an di Damansara Heights, dan menara yang dibina dekad ini di sepanjang LDP. Sehari seorang juruteknik boleh meliputi empat era pembinaan sebelum tengah hari.",
      "Bahagian lama mempunyai masalah usia — pendawaian asal, tingkap louvre kaca tunggal yang membocorkan haba, dan unit luaran pada braket yang dipasang sebelum perkakasan keluli tahan karat menjadi standard. Menara baharu mempunyai masalah skala — air sejuk berpusat dengan terminal fan-coil, dan pejabat pengurusan yang mesti meluluskan setiap akses.",
      "Stok komersial ialah kerja tersendiri. Kedai SS2 menempatkan kafe, klinik dan pejabat dalam barisan yang sama, masing-masing dengan waktu operasi berbeza dan jangkaan berbeza bila juruteknik boleh bekerja. Kami menyebut harga mereka secara berbeza kerana mereka memang berbeza.",
      "Usia kelihatan pada alat ganti. Unit yang dipasang di PJ Old Town atau Seksyen 5 pada 1990-an mungkin masih beroperasi, dan bagi sesetengah model kompresor serta papan kawalan tidak lagi dikeluarkan. Itu bukan alasan untuk menghukumnya — cucian gegelung dan kapasitor boleh memastikan unit berusia dua puluh tahun berjalan dua tahun lagi — tetapi ia alasan untuk berkata terus apabila pembaikan hanya membuang wang pada mesin yang tiada masa depan.",
      "Deretan komersial mempunyai jamnya sendiri. SS2 dan lot kedai Seksyen 14 paling sibuk selepas pukul enam, jadi servis dilakukan sebelum pukul sepuluh pagi atau selepas tutup, dan van diletak di tempat yang tidak menyekat lorong yang sudah pun bertindih parkir. Restoran di deretan itu ditempah pada hari tutup, bukan pada Jumaat yang sibuk.",
    ],
    zh: [
      "八打灵再也是马来西亚第一座规划卫星市，而它的「年龄跨度」就是重点：PJ Old Town 与第 5 区的 1960 年代房屋、SS2 与 SS3 的 1980 年代排屋、Damansara Heights 的 1990 年代洋房，以及这十年沿 LDP 落成的大楼。一位技师一个上午就能跑完四个年代的建筑。",
      "老区的问题来自年龄 —— 原始电线、会漏热的单层玻璃百叶窗，以及不锈钢配件还不是标配年代装上的支架。新大楼的问题来自规模 —— 中央冷冻水配风机盘管终端，还有每个进出都要批准的管理处。",
      "商业物业是另一回事。SS2 店屋同一排里是咖啡馆、诊所与办公室，营业时间不同，对「技师什么时候能施工」的期待也不同。我们报价方式不同，因为它们本来就不一样。",
      "年纪体现在零件上。PJ Old Town 或第 5 区 1990 年代装的机组可能还在跑，而有些型号的压缩机和控制板早已停产。这不是判它死刑的理由 —— 洗一次盘管、换一个电容，二十年的机器还能再干两年 —— 但这是把话说清楚的理由：什么时候这笔维修只是往一台没救的机器里扔钱。",
      "商业街有自己的钟。SS2 与第 14 区的店屋在傍晚六点后最忙，所以保养安排在早上十点前或打烊后，车子也得停在不会堵住本就双排停车的车道的位置。那几排的餐厅约在歇业日，不约在忙碌的周五。",
    ],
  },
  buildings: {
    en: [
      "1960s single-storey terraces in PJ Old Town and Section 5",
      "1980s double-storey terraces in SS2, SS3 and Section 17",
      "Damansara Heights bungalows with multi-split and ducted systems",
      "Shop-lots along SS2 and Section 14 with café and clinic tenancies",
      "New high-rise condominiums along the LDP corridor",
    ],
    ms: [
      "Rumah teres satu tingkat 1960-an di PJ Old Town dan Seksyen 5",
      "Rumah teres dua tingkat 1980-an di SS2, SS3 dan Seksyen 17",
      "Bungalow Damansara Heights dengan sistem multi-split dan berdukting",
      "Kedai sepanjang SS2 dan Seksyen 14 dengan penyewaan kafe dan klinik",
      "Kondominium bertingkat tinggi baharu di koridor LDP",
    ],
    zh: [
      "PJ Old Town 与第 5 区的 1960 年代单层排屋",
      "SS2、SS3 与第 17 区的 1980 年代双层排屋",
      "Damansara Heights 洋房，使用多联机与风管系统",
      "SS2 与第 14 区沿线店屋，作咖啡馆与诊所出租",
      "LDP 走廊沿线的全新高层公寓",
    ],
  },
  localIssues: {
    en: [
      {
        title: "Bracket corrosion in older sections",
        body: "Outdoor brackets fitted in the 1990s were often galvanised, not stainless. In PJ's humidity they rust through from the inside, and the unit is unsupported before anyone notices.",
      },
      {
        title: "Louvre windows and cooling loss",
        body: "PJ Old Town houses still have original louvre windows. No air-cond can keep a room cold through open louvres, and the unit is blamed for a building problem.",
      },
      {
        title: "MBSJ/MBPJ work-hour rules",
        body: "Noise restrictions differ between the two councils and between residential and commercial premises. We confirm the allowed window before dispatching.",
      },
      {
        title: "Fan-coil terminals in central systems",
        body: "In the newer towers a single failing fan coil can be mistaken for a building-wide cooling problem. We test the terminal before raising it with the management.",
      },
    ],
    ms: [
      {
        title: "Karat braket di bahagian lama",
        body: "Braket luaran yang dipasang pada 1990-an sering tergalvani, bukan keluli tahan karat. Dalam kelembapan PJ ia berkarat dari dalam, dan unit tidak bersokong sebelum sesiapa perasan.",
      },
      {
        title: "Tingkap louvre dan kehilangan penyejukan",
        body: "Rumah PJ Old Town masih mempunyai tingkap louvre asal. Tiada aircond boleh menyejukkan bilik melalui louvre terbuka, dan unit dipersalahkan atas masalah bangunan.",
      },
      {
        title: "Peraturan waktu kerja MBSJ/MBPJ",
        body: "Sekatan bunyi berbeza antara kedua-dua majlis dan antara premis kediaman dan komersial. Kami mengesahkan tetingkap yang dibenarkan sebelum menghantar.",
      },
      {
        title: "Terminal fan-coil dalam sistem berpusat",
        body: "Di menara baharu, satu fan coil yang gagal boleh disalah anggap sebagai masalah penyejukan seluruh bangunan. Kami menguji terminal sebelum membangkitkannya dengan pengurusan.",
      },
    ],
    zh: [
      {
        title: "老区支架锈蚀",
        body: "1990 年代装的室外支架常是镀锌而不是不锈钢。在 PJ 的湿度里，它们从内部锈穿，往往还没人发现，机组就已经没有支撑。",
      },
      {
        title: "百叶窗与冷量流失",
        body: "PJ Old Town 的房子还在用原始百叶窗。百叶开着，再强的空调也降不下温 —— 结果是机组替建筑的问题背锅。",
      },
      {
        title: "MBSJ／MBPJ 的施工时段规定",
        body: "两个市议会的噪音限制不同，住宅与商业场所的规定也不同。我们派工前先确认允许的时段。",
      },
      {
        title: "中央系统的风机盘管终端",
        body: "新大楼里，一个坏掉的风机盘管可能被误认成整栋楼不冷。我们先测终端，才向管理处反映。",
      },
    ],
  },
  access: {
    en: [
      "Landed houses: driveway parking; no council permit for routine residential work.",
      "Condominiums: contractor registration and lift booking through the management office.",
      "Commercial shop-lots: after-hours access needs the landlord's key holder present.",
    ],
    ms: [
      "Rumah bertanah: parkir laluan kereta; tiada permit majlis untuk kerja kediaman rutin.",
      "Kondominium: pendaftaran kontraktor dan tempahan lif melalui pejabat pengurusan.",
      "Kedai komersial: akses selepas waktu memerlukan pemegang kunci tuan rumah hadir.",
    ],
    zh: [
      "有地住宅：车道停车；例行住宅工程不需市议会许可。",
      "公寓：须经管理处登记承包商并预约电梯。",
      "商业店屋：打烊后施工需房东的钥匙持有人在场。",
    ],
  },
  nearby: [
    "subang-jaya",
    "shah-alam",
    "bangsar",
    "puchong",
    "kuala-lumpur-city",
  ],
  postcodes: ["46000", "47300", "47400", "47800", "47810"],
  faqs: {
    en: [
      {
        question: "Which PJ sections do you cover?",
        answer:
          "All of Petaling Jaya — SS1 to SS26, the numbered sections from Seksyen 1 to Seksyen 22, Damansara Utama, Kota Damansara, Ara Damansara and the older streets around Jalan Gasing and Section 5. Older PJ houses often have concealed piping and a unit added later, so we check what was actually installed before quoting.",
      },
      {
        question:
          "An older PJ house has a ceiling cassette fitted years ago. Can it still be serviced?",
        answer:
          "Usually yes, provided the ceiling access panel still opens and the drain can be reached. Cassette work needs more time than a wall unit because the drain pan and the four-way louvres both come apart, and on a ceiling that has been patched the panel sometimes has to be trimmed back. We look first, then quote.",
      },
      {
        question: "My unit was installed around 2005 — repair or replace?",
        answer:
          "Depends on what failed, not on the age. A capacitor, a fan motor or a blocked drain is worth fixing on any unit that still cools. A compressor plus a leaking coil on a model whose parts are no longer made is usually the point to stop, and we will tell you that even though the replacement is the smaller job for us to sell.",
      },
    ],
    ms: [
      {
        question: "Seksyen mana di PJ yang anda liputi?",
        answer:
          "Seluruh Petaling Jaya — SS1 hingga SS26, seksyen bernombor dari Seksyen 1 hingga Seksyen 22, Damansara Utama, Kota Damansara, Ara Damansara dan jalan lama sekitar Jalan Gasing serta Seksyen 5. Rumah lama PJ kerap mempunyai paip tersembunyi dan unit yang ditambah kemudian, jadi kami periksa apa yang sebenarnya dipasang sebelum menyebut harga.",
      },
      {
        question:
          "Rumah lama di PJ ada kaset siling yang dipasang bertahun lalu. Masih boleh diservis?",
        answer:
          "Biasanya boleh, asalkan panel akses siling masih boleh dibuka dan saliran boleh dicapai. Kerja kaset memerlukan lebih masa daripada unit dinding kerana dulang takungan dan louvers empat arah perlu dibuka, dan pada siling yang pernah ditampal panel kadang perlu dipotong sedikit. Kami lihat dahulu, kemudian sebut harga.",
      },
      {
        question: "Unit saya dipasang sekitar 2005 — baiki atau ganti?",
        answer:
          "Bergantung pada apa yang rosak, bukan pada usianya. Kapasitor, motor kipas atau saliran tersumbat wajar dibaiki pada mana-mana unit yang masih menyejukkan. Kompresor bersama gegelung bocor pada model yang alat gantinya tidak lagi dikeluarkan biasanya titik untuk berhenti, dan kami akan berkata begitu walaupun penggantian lebih mudah untuk kami jual.",
      },
    ],
    zh: [
      {
        question: "八打灵再也哪些区你们有服务？",
        answer:
          "整个八打灵再也 —— SS1 到 SS26、第 1 区到第 22 区、Damansara Utama、Kota Damansara、Ara Damansara，以及 Jalan Gasing 与第 5 区一带的老街。PJ 老房子常有暗管，也有后来加装的机组，所以报价前我们会先确认现场到底装了什么。",
      },
      {
        question: "八打灵再也的老房子多年前装了嵌入式机组，现在还能清洗吗？",
        answer:
          "通常可以，前提是天花的检修口还能打开、排水接管够得着。嵌入式工程比壁挂机耗时，因为接水盘与四面导风板都要拆，天花补过的位置有时还要修边。我们先看现场再报价。",
      },
      {
        question: "我的机组大概 2005 年装的 —— 修还是换？",
        answer:
          "看坏的是什么，不看年纪。电容、风扇马达、排水堵塞，只要还制冷就值得修。若是压缩机加漏盘管，而且该型号零件早已停产，通常就是该停手的地方 —— 这一点我们会直说，尽管「换新」对我们来说是更好卖的那单。",
      },
    ],
  },
  showPrices: true,
  confirmed: true,
};

export const shahAlam: AreaContent = {
  slug: "shah-alam",
  kind: "city",
  name: { en: "Shah Alam", ms: "Shah Alam", zh: "莎阿南" },
  region: { en: "Selangor", ms: "Selangor", zh: "雪兰莪" },
  parent: { en: "Petaling", ms: "Petaling", zh: "八打灵" },
  headline: {
    en: "Air-Cond Service in Shah Alam",
    ms: "Servis Aircond di Shah Alam",
    zh: "莎阿南空调服务",
  },
  summary: {
    en: "Section-by-section coverage from Seksyen 7 student housing to Bukit Jelutong bungalows and the industrial estates along Bukit Kemuning.",
    ms: "Liputan seksyen demi seksyen daripada perumahan pelajar Seksyen 7 hingga bungalow Bukit Jelutong dan estet perindustrian sepanjang Bukit Kemuning.",
    zh: "按区逐个覆盖 —— 从第 7 区的学生住宅，到 Bukit Jelutong 洋房与 Bukit Kemuning 沿线工业区。",
  },
  intro: {
    en: [
      "Shah Alam is organised by section number, and the sections are genuinely different places. Seksyen 7 and Seksyen 2 are near the universities and full of student rentals; Seksyen 13 and Seksyen 9 are established family terraces; Bukit Jelutong and Setia Alam are newer, larger houses with multi-split systems; and the western industrial estates have factory offices and worker accommodation with their own maintenance rhythm.",
      "The industrial side is where most services underestimate the work. A factory office block may have thirty cassette units, all installed at the same time, all reaching end of life together. That is a planned replacement, not thirty separate repairs — and it needs someone who will write a schedule rather than sell a call-out.",
      "For households, the local issue is the afternoon storm. Shah Alam gets intense convective rain, and a drainage line that is marginal in the dry season overflows in the wet one. We check the drain slope and the trap, not just whether water is flowing today.",
      "The industrial estates along Bukit Kemuning and in Seksyen 22 and 26 are a different day's work entirely: a gate pass to arrange, a safety briefing, a factory that cannot stop production for a service van, and office blocks whose thirty cassettes were installed in one go and now fail in the same month. Planned replacement written as a schedule is the honest answer there, and it is usually cheaper than thirty emergency repairs.",
      "The student housing around Seksyen 7 runs to another calendar. Units are left running through the semester, filters are never touched, and the first sign of trouble is a smell at the start of the next intake. Cleaning between tenancies is the cheapest intervention available to a landlord here, and it is almost never booked.",
    ],
    ms: [
      "Shah Alam disusun mengikut nombor seksyen, dan seksyen-seksyen itu memang tempat berbeza. Seksyen 7 dan Seksyen 2 berhampiran universiti dan penuh dengan sewaan pelajar; Seksyen 13 dan Seksyen 9 ialah rumah teres keluarga yang mapan; Bukit Jelutong dan Setia Alam ialah rumah baharu lebih besar dengan sistem multi-split; dan estet perindustrian barat mempunyai pejabat kilang serta penginapan pekerja dengan rentak penyelenggaraan tersendiri.",
      "Bahagian perindustrian ialah tempat kebanyakan perkhidmatan memandang rendah jumlah kerja. Blok pejabat kilang mungkin mempunyai tiga puluh unit cassette, semuanya dipasang pada masa sama, semuanya mencapai penghujung usia bersama. Itu penggantian terancang, bukan tiga puluh pembaikan berasingan — dan ia memerlukan seseorang yang akan menulis jadual, bukan menjual panggilan.",
      "Bagi isi rumah, isu tempatan ialah ribut petang. Shah Alam menerima hujan perolakan yang lebat, dan talian saliran yang marginal pada musim kering melimpah pada musim hujan. Kami memeriksa cerun saliran dan perangkap, bukan sekadar sama ada air mengalir hari ini.",
      "Estet perindustrian di sepanjang Bukit Kemuning serta Seksyen 22 dan 26 ialah hari kerja yang berbeza sama sekali: pas masuk yang perlu diurus, taklimat keselamatan, kilang yang tidak boleh menghentikan pengeluaran untuk van servis, dan blok pejabat yang tiga puluh cassette-nya dipasang serentak dan kini rosak pada bulan yang sama. Penggantian terancang yang ditulis sebagai jadual ialah jawapan jujur di sana, dan biasanya lebih murah daripada tiga puluh pembaikan kecemasan.",
      "Perumahan pelajar di sekitar Seksyen 7 mengikut kalendar lain. Unit dibiarkan beroperasi sepanjang semester, penapis tidak pernah disentuh, dan tanda pertama masalah ialah bau pada permulaan pengambilan berikutnya. Pencucian antara penyewa ialah campur tangan termurah yang ada pada tuan rumah di sini, dan hampir tidak pernah ditempah.",
    ],
    zh: [
      "莎阿南是按区号组织的，而各区确实是不同的地方。第 7 区与第 2 区靠近大学，满是学生租屋；第 13 区与第 9 区是成熟的家庭排屋；Bukit Jelutong 与 Setia Alam 是较新、较大的多联机住宅；西侧工业区则有工厂办公室与员工宿舍，保养节奏自成一格。",
      "工业这一侧，是多数服务业低估工作量之处。一栋工厂办公楼的三十台卡式机，同时安装、同时走到寿命尽头。那是一次性计划更换，不是三十次单独维修 —— 需要的是一个会写排程的人，不是卖单次上门的人。",
      "对住户来说，本地问题是午后雷阵雨。莎阿南的强对流雨很大，旱季勉强能用的排水管，雨季就溢出。我们检查排水坡度与存水弯，不只是看今天水通不通。",
      "Bukit Kemuning 沿线以及第 22、26 区的工业区，是完全不同的一天：要办进门证、要做安全简报、工厂不能为了一辆服务车停产，而办公楼的三十台卡式机当年一次装完，如今同一个月一起坏。在那里，写成排期的计划性更换才是诚实答案，通常也比三十次急诊式维修便宜。",
      "第 7 区一带的学生住宅按另一套日历走。整个学期机组都在跑，滤网从没动过，第一个征兆是下一批学生入住时的味道。对房东来说，换租客之间做一次清洗是最便宜的处置办法，却几乎没人预约。",
    ],
  },
  buildings: {
    en: [
      "Student flats and rentals in Seksyen 2 and Seksyen 7",
      "Family terraces in Seksyen 9, 13 and 16",
      "Bukit Jelutong and Setia Alam bungalows with multi-split systems",
      "Factory office blocks in the Bukit Kemuning industrial area",
      "Shop-lots in Seksyen 13 with F&B and office tenancies",
    ],
    ms: [
      "Flat dan sewaan pelajar di Seksyen 2 dan Seksyen 7",
      "Rumah teres keluarga di Seksyen 9, 13 dan 16",
      "Bungalow Bukit Jelutong dan Setia Alam dengan sistem multi-split",
      "Blok pejabat kilang di kawasan perindustrian Bukit Kemuning",
      "Kedai di Seksyen 13 dengan penyewaan F&B dan pejabat",
    ],
    zh: [
      "第 2 区与第 7 区的学生组屋与租屋",
      "第 9、13、16 区的家庭排屋",
      "Bukit Jelutong 与 Setia Alam 的多联机洋房",
      "Bukit Kemuning 工业区的工厂办公楼",
      "第 13 区店屋，作餐饮与办公室出租",
    ],
  },
  localIssues: {
    en: [
      {
        title: "Storm-season drain overflow",
        body: "Drain lines that work in the dry season overflow in Shah Alam's afternoon storms. We check the slope and the trap, and re-route where the original run was marginal.",
      },
      {
        title: "Aged cassette fleets in factory offices",
        body: "Thirty units installed in one batch fail in one decade. A written replacement schedule spread over two years costs less than emergency repairs.",
      },
      {
        title: "Student rentals between semesters",
        body: "Seksyen 7 landlords need units serviced in the two-week gap between tenancies. We can assess a whole block in one visit.",
      },
      {
        title: "Long runs in Setia Alam bungalows",
        body: "Three-storey houses with a condenser per level often exceed the pipe length in the installation manual, which reduces capacity quietly.",
      },
    ],
    ms: [
      {
        title: "Limpahan saliran musim ribut",
        body: "Talian saliran yang berfungsi pada musim kering melimpah dalam ribut petang Shah Alam. Kami memeriksa cerun dan perangkap, serta laluan semula jika laluan asal marginal.",
      },
      {
        title: "Armada cassette berusia di pejabat kilang",
        body: "Tiga puluh unit dipasang dalam satu kelompok gagal dalam satu dekad. Jadual penggantian bertulis yang dipecahkan dua tahun lebih murah daripada pembaikan kecemasan.",
      },
      {
        title: "Sewaan pelajar antara semester",
        body: "Tuan rumah Seksyen 7 memerlukan unit diservis dalam jurang dua minggu antara penyewaan. Kami boleh menilai seluruh blok dalam satu lawatan.",
      },
      {
        title: "Laluan panjang di bungalow Setia Alam",
        body: "Rumah tiga tingkat dengan satu kondenser setiap tingkat kerap melebihi panjang paip dalam manual pemasangan, yang mengurangkan kapasiti secara senyap.",
      },
    ],
    zh: [
      {
        title: "雨季排水溢出",
        body: "旱季能用的排水管，在莎阿南的午后雷雨里就溢出。我们检查坡度与存水弯，原本就勉强的地方直接改道。",
      },
      {
        title: "工厂办公楼的老旧卡式机群",
        body: "同一批装的三十台机，同一个十年里一起坏。把它摊成两年的书面更换排程，比一次次紧急维修便宜。",
      },
      {
        title: "学期之间的学生租屋",
        body: "第 7 区房东要在两份租约之间两周的空档把机组处理好。我们可以一次上门评估整栋楼。",
      },
      {
        title: "Setia Alam 洋房的长管路",
        body: "三层楼、每层一台冷凝器，管长常超过安装手册的上限，冷量就这样悄悄地少掉。",
      },
    ],
  },
  access: {
    en: [
      "Residential sections: driveway parking, no MBSA permit for routine work.",
      "Industrial estates: gate pass and safety induction may be required; allow one working day.",
      "Shop-lots: confirm rear service-lane access for equipment.",
    ],
    ms: [
      "Seksyen kediaman: parkir laluan kereta, tiada permit MBSA untuk kerja rutin.",
      "Estet perindustrian: pas pintu dan induksi keselamatan mungkin diperlukan; sediakan satu hari bekerja.",
      "Kedai: sahkan akses lorong servis belakang untuk peralatan.",
    ],
    zh: [
      "住宅区：车道停车，例行工程不需 MBSA 许可。",
      "工业区：可能需要通行证与安全培训，请预留一个工作日。",
      "店屋：请确认后巷服务通道可运送设备。",
    ],
  },
  nearby: ["klang", "petaling-jaya", "subang-jaya", "puchong", "batu-caves"],
  postcodes: ["40000", "40150", "40200", "40400", "40460"],
  faqs: {
    en: [
      {
        question: "Which parts of Shah Alam do you cover?",
        answer:
          "All of it — the numbered sections from Seksyen 1 to Seksyen 36, the U-series in the north, Setia Alam and Bukit Jelutong on the western edge, and the industrial estates around Seksyen 22 and the Hicom area. Sections are laid out by postcode, so a house in Seksyen 7 and an office in Seksyen 14 are both a normal booking for us.",
      },
      {
        question:
          "Can you service factory offices and staff facilities in the industrial areas?",
        answer:
          "Yes. Factory work is mostly office blocks, guardhouses, canteens and staff changing areas rather than the production floor. Those jobs are quoted after a site visit because the units are often older and the ceiling height changes the access. We work around shift patterns, not the other way round.",
      },
      {
        question: "Do you need anything special to get into an industrial lot?",
        answer:
          "A gate pass arranged in advance, a named contact who can sign us in, and a short safety briefing on the site's rules — forklift lanes, PPE, where a van may park. Tell us at booking and the visit starts at the gate instead of at the office. The air-cond work itself is the same job it is in a house.",
      },
    ],
    ms: [
      {
        question: "Kawasan mana di Shah Alam yang anda liputi?",
        answer:
          "Semuanya — seksyen bernombor dari Seksyen 1 hingga Seksyen 36, siri U di utara, Setia Alam dan Bukit Jelutong di pinggir barat, serta taman perindustrian sekitar Seksyen 22 dan kawasan Hicom. Seksyen disusun mengikut poskod, jadi rumah di Seksyen 7 dan pejabat di Seksyen 14 kedua-duanya tempahan biasa bagi kami.",
      },
      {
        question:
          "Bolehkah anda menservis pejabat kilang dan kemudahan kakitangan di kawasan perindustrian?",
        answer:
          "Boleh. Kerja kilang kebanyakannya blok pejabat, pondok pengawal, kantin dan bilik tukar pekerja, bukan lantai pengeluaran. Kerja ini disebut harga selepas lawatan tapak kerana unitnya selalunya lebih lama dan ketinggian siling mengubah akses. Kami ikut jadual syif, bukan sebaliknya.",
      },
      {
        question:
          "Adakah apa-apa khas diperlukan untuk masuk ke lot perindustrian?",
        answer:
          "Pas masuk yang diurus lebih awal, kenalan yang dinamakan untuk menandatangani kemasukan kami, dan taklimat keselamatan ringkas tentang peraturan tapak — lorong forklift, PPE, di mana van boleh meletak. Beritahu kami semasa tempahan dan lawatan bermula di pintu pagar, bukan di pejabat. Kerja aircond itu sendiri sama seperti di rumah.",
      },
    ],
    zh: [
      {
        question: "莎阿南哪些区域你们有服务？",
        answer:
          "全部 —— 从 Seksyen 1 到 Seksyen 36 的编号区、北部的 U 区、西侧的 Setia Alam 与 Bukit Jelutong，以及第 22 区和 Hicom 一带的工业区。各区按邮区划分，所以第 7 区的住家与第 14 区的办公室对我们都是常规预约。",
      },
      {
        question: "工业区的工厂办公室与员工设施你们做吗？",
        answer:
          "做。工厂的活多半是办公楼层、守卫亭、食堂与员工更衣区，不是生产线。这类工程要看过现场才报价，因为机组通常较旧，天花板高度也会改变进场方式。我们是配合班表安排，而不是反过来。",
      },
      {
        question: "进工业区需要特别准备什么吗？",
        answer:
          "提前办好的进门证、一位能签入的指定联系人，以及现场规定的一份简短安全说明 —— 叉车通道、防护装备、车辆停哪里。预约时讲清楚，上门就从大门开始，而不是从办公室开始。空调的活儿本身和住宅里一样。",
      },
    ],
  },
  showPrices: true,
  confirmed: true,
};

export const subangJaya: AreaContent = {
  slug: "subang-jaya",
  kind: "city",
  name: { en: "Subang Jaya", ms: "Subang Jaya", zh: "梳邦再也" },
  region: { en: "Selangor", ms: "Selangor", zh: "雪兰莪" },
  parent: { en: "Petaling", ms: "Petaling", zh: "八打灵" },
  headline: {
    en: "Air-Cond Service in Subang Jaya",
    ms: "Servis Aircond di Subang Jaya",
    zh: "梳邦再也空调服务",
  },
  summary: {
    en: "SS15 to USJ — a student, family and university-hospital catchment where a booked date and clear pricing matter more than marketing claims.",
    ms: "SS15 hingga USJ — kawasan pelajar, keluarga dan hospital universiti di mana tarikh yang ditempah dan harga jelas lebih penting daripada dakwaan pemasaran.",
    zh: "从 SS15 到 USJ —— 学生、家庭与大学医院的客群，能确实排到的日期与清楚定价，比营销说法更重要。",
  },
  intro: {
    en: [
      "Subang Jaya runs from the SS15 commercial grid, through USJ's phased residential sections, out to Putra Heights and the Taipan business area. It is one of the most self-contained towns in the Klang Valley: people who live here largely work, study and shop here, which makes a service business's response time unusually important.",
      "The building stock is mostly 1990s and 2000s terraces and townhouses, with a large apartment population around USJ 1 to USJ 11. The units are usually original or one generation old, which means the faults are predictable: capacitor failures after eight to ten years, fan motor bearings drying out, and drain trays that have never been cleaned because nobody told the owner to.",
      "SS15 is a separate problem set. The commercial grid has cafés stacked above and beside each other, and a grease-loaded coil in a café above a shop causes complaints two doors away. We treat F&B tenancies here on a six-month cycle, not twelve.",
      "Subang Jaya is 1980s and 1990s terrace and low-rise stock that has been renovated at least once, plus the SS15 shop-lots and the newer towers along the LDP. The renovation history is what turns up in the work: a bedroom split added later, a pipe run extended through a wardrobe, an outdoor unit moved to a ledge that was never designed for it. Nothing about that is unusual, but it does mean a quote written from a photograph is a guess.",
      "Three of the four houses on a typical street will want their units done in the same month, usually after the first hot week of the year. That is also the month the calendar fills, which is the argument for booking a service in the quieter stretch rather than waiting for a unit to stop cooling.",
    ],
    ms: [
      "Subang Jaya bermula dari grid komersial SS15, melalui seksyen kediaman USJ yang berfasa, hingga Putra Heights dan kawasan perniagaan Taipan. Ia salah satu bandar paling berdikari di Lembah Klang: penduduk di sini sebahagian besarnya bekerja, belajar dan membeli-belah di sini, menjadikan masa tindak balas perniagaan perkhidmatan luar biasa penting.",
      "Stok bangunan kebanyakannya rumah teres dan townhouse 1990-an dan 2000-an, dengan populasi apartmen besar di sekitar USJ 1 hingga USJ 11. Unit biasanya asal atau satu generasi, bermakna kerosakan boleh dijangka: kapasitor gagal selepas lapan hingga sepuluh tahun, bearing motor kipas kering, dan dulang saliran yang tidak pernah dicuci kerana tiada siapa memberitahu pemilik.",
      "SS15 ialah set masalah berasingan. Grid komersial mempunyai kafe bertindan atas dan sisi, dan gegelung berminyak di kafe di atas kedai menyebabkan aduan dua pintu jauhnya. Kami melayan penyewaan F&B di sini pada kitaran enam bulan, bukan dua belas.",
      "Subang Jaya ialah stok teres dan bangunan rendah 1980-an dan 1990-an yang telah diubah suai sekurang-kurangnya sekali, ditambah lot kedai SS15 dan menara baharu di sepanjang LDP. Sejarah ubah suai itulah yang muncul dalam kerja: unit bilik tidur ditambah kemudian, laluan paip dipanjangkan melalui almari, unit luar dipindahkan ke birai yang tidak direka untuknya. Tiada yang luar biasa, tetapi ia bermakna sebut harga yang ditulis daripada sekeping gambar ialah tekaan.",
      "Tiga daripada empat rumah di jalan biasa mahu unit mereka diservis pada bulan yang sama, biasanya selepas minggu panas pertama tahun itu. Itu juga bulan kalendar dipenuhi, dan itulah hujah untuk menempah servis pada waktu yang lebih tenang daripada menunggu unit berhenti menyejukkan.",
    ],
    zh: [
      "梳邦再也从 SS15 商业网格，穿过 USJ 分期的住宅区，一路到 Putra Heights 与 Taipan 商业区。它是巴生谷最自给自足的城镇之一：住在这里的人多半也在这里工作、读书、消费，这让服务业者的反应速度格外重要。",
      "建筑库存多为 1990 与 2000 年代排屋与联排住宅，USJ 1 到 USJ 11 一带公寓人口庞大。机组多半是原装或换过一次，所以故障可以预测：八到十年后电容失效、风扇马达轴承干涸，以及从来没人告诉屋主要清的接水盘。",
      "SS15 是另一组问题。商业网格里咖啡馆层层叠叠上下相邻，楼上咖啡馆的油垢盘管，会让隔壁两间的店家都来投诉。这里的餐饮租户我们按六个月周期处理，不是十二个月。",
      "Subang Jaya 是 1980、90 年代的排屋与低层住宅，至少翻修过一次，再加上 SS15 店屋与 LDP 沿线的新塔楼。翻修史正是活儿里冒出来的东西：后来加的卧室机、穿过衣柜的加长管路、被挪到本来没为它设计的檐台的室外机。这些都不奇怪，但它意味着「凭一张照片报的价」就是猜。",
      "一条普通街上的四户里，通常有三户想在同一个月份做，多半是那年第一个热周之后。那也正是档期爆满的月份 —— 这就是该在淡一些的时候先约保养、而不是等机器不冷了再排的理由。",
    ],
  },
  buildings: {
    en: [
      "SS15 shop-lots with cafés, clinics and tuition centres",
      "USJ 1–11 terraces and townhouses with two to three units",
      "USJ high-rise apartments with central corridors and rear ledges",
      "Putra Heights linked houses with multi-split systems",
      "Taipan business suites with ducted office systems",
    ],
    ms: [
      "Kedai SS15 dengan kafe, klinik dan pusat tusyen",
      "Rumah teres dan townhouse USJ 1–11 dengan dua hingga tiga unit",
      "Apartmen bertingkat USJ dengan koridor pusat dan birai belakang",
      "Rumah berangkai Putra Heights dengan sistem multi-split",
      "Suite perniagaan Taipan dengan sistem pejabat berdukting",
    ],
    zh: [
      "SS15 店屋，作咖啡馆、诊所与补习中心",
      "USJ 1–11 排屋与联排住宅，装两到三台机组",
      "USJ 高层公寓，设有中央走廊与后窗台",
      "Putra Heights 相连房屋，使用多联机系统",
      "Taipan 商业套房，配风管办公系统",
    ],
  },
  localIssues: {
    en: [
      {
        title: "Capacitor failures at eight to ten years",
        body: "The most common single fault in Subang Jaya's terraces. The unit hums, the compressor will not start, and it looks like a dead compressor. It is usually a RM-level part, and we test it first.",
      },
      {
        title: "Grease transfer between SS15 tenancies",
        body: "A café's condenser on a rear service lane discharges into a neighbour's intake area. Cleaning both units on the same visit solves a dispute that neither tenant can fix alone.",
      },
      {
        title: "Rear ledges in USJ apartments",
        body: "Outdoor units on rear ledges with no ladder access from the corridor. We plan harness access and will not work without an anchor.",
      },
      {
        title: "Never-cleaned drain trays",
        body: "In these blocks the tray is often behind a sealed ceiling. Sludge builds for years and the first sign is a stain on the ceiling below.",
      },
    ],
    ms: [
      {
        title: "Kapasitor gagal pada lapan hingga sepuluh tahun",
        body: "Kerosakan tunggal paling biasa di rumah teres Subang Jaya. Unit berdengung, kompressor tidak bermula, dan kelihatan seperti kompressor mati. Biasanya ia alat berharga ringgit, dan kami mengujinya dahulu.",
      },
      {
        title: "Pemindahan gris antara penyewaan SS15",
        body: "Kondenser kafe di lorong servis belakang melepaskan ke kawasan pengambilan jiran. Mencuci kedua-dua unit pada lawatan sama menyelesaikan pertikaian yang tiada penyewa boleh selesaikan sendiri.",
      },
      {
        title: "Birai belakang di apartmen USJ",
        body: "Unit luaran di birai belakang tanpa akses tangga dari koridor. Kami merancang akses tali keselamatan dan tidak akan bekerja tanpa sauh.",
      },
      {
        title: "Dulang saliran tidak pernah dicuci",
        body: "Dalam blok ini dulang sering di sebalik siling tertutup. Enap cemar terkumpul bertahun-tahun dan tanda pertama ialah kesan pada siling di bawah.",
      },
    ],
    zh: [
      {
        title: "八到十年电容失效",
        body: "梳邦再也排屋最常见的单一故障。机组嗡嗡响、压缩机不启动，看起来像压缩机死了。其实通常只是个几十块钱的零件，我们先测它。",
      },
      {
        title: "SS15 租户之间的油垢转移",
        body: "咖啡馆装在后巷的冷凝器，把热与油排向邻居的进风区。同一次上门把两边都洗了，就解决了两家租户谁都没法单独解决的纠纷。",
      },
      {
        title: "USJ 公寓的后窗台",
        body: "室外机放在走廊够不到的后窗台。我们规划安全带进出，没有固定点就不施工。",
      },
      {
        title: "从没清过的接水盘",
        body: "这些楼栋的接水盘常藏在封死的天花板后。淤泥攒上好几年，第一个征兆是楼下天花板的水痕。",
      },
    ],
  },
  access: {
    en: [
      "Terraces: driveway parking; routine work needs no council permit.",
      "Apartments: confirm lift access and corridor width before dispatch.",
      "SS15 commercial: rear service lanes are narrow; tool trolleys must be carried.",
    ],
    ms: [
      "Rumah teres: parkir laluan kereta; kerja rutin tiada permit majlis.",
      "Apartmen: sahkan akses lif dan lebar koridor sebelum dihantar.",
      "Komersial SS15: lorong servis belakang sempit; troli alat mesti diangkat.",
    ],
    zh: [
      "排屋：车道停车；例行工程不需市议会许可。",
      "公寓：派工前确认电梯进出与走廊宽度。",
      "SS15 商业区：后巷狭窄，工具车必须人力搬运。",
    ],
  },
  nearby: ["petaling-jaya", "puchong", "shah-alam", "bangsar", "klang"],
  postcodes: ["47500", "47600", "47610", "47630", "47650"],
  faqs: {
    en: [
      {
        question: "Is a USJ house priced the same as an SS15 shop-lot unit?",
        answer:
          "The service price is the same per unit — RM 120 for a wash and RM 160 for a chemical wash — but the job is not identical. A USJ terrace usually has two or three units on one outdoor condenser, while an SS15 shop-lot unit sits above a café and needs the coil degreased. We quote after confirming how many units and what is above them.",
      },
      {
        question:
          "Do you also cover Putra Heights and Taipan from Subang Jaya?",
        answer:
          "Yes, both are inside our normal run. Putra Heights linked houses often have a multi-split with four or five indoor units, so those visits are planned as a half day rather than a stop. For Taipan business suites we book around office hours and use the service lift where the management allows it.",
      },
      {
        question: "Can you do four units in a house on the same visit?",
        answer:
          "Yes, and it is the cheapest way to have it done: one trip, one set-up, one invoice. Four units take most of a morning for servicing and a full day for a wash. We ask how many units and what type when you book, because that decides whether the visit is a half-day or a whole one.",
      },
    ],
    ms: [
      {
        question: "Adakah harga rumah USJ sama dengan unit lot kedai SS15?",
        answer:
          "Harga servis sama seunit — RM 120 untuk cuci dan RM 160 untuk cuci kimia — tetapi kerjanya tidak sama. Teres USJ biasanya ada dua atau tiga unit pada satu kondenser luar, manakala unit lot kedai SS15 berada di atas kafe dan gegelungnya perlu dinyahgris. Kami sebut harga selepas mengesahkan bilangan unit dan apa di atasnya.",
      },
      {
        question:
          "Adakah anda juga meliputi Putra Heights dan Taipan dari Subang Jaya?",
        answer:
          "Ya, kedua-duanya dalam laluan biasa kami. Rumah teres Putra Heights kerap mempunyai multi-split dengan empat atau lima unit dalaman, jadi lawatan dirancang sebagai setengah hari. Bagi suit perniagaan Taipan, kami menempah mengikut waktu pejabat dan menggunakan lif servis jika pengurusan membenarkan.",
      },
      {
        question:
          "Boleh buat empat unit dalam satu rumah pada lawatan yang sama?",
        answer:
          "Boleh, dan itulah cara paling murah: satu perjalanan, satu persediaan, satu invois. Empat unit mengambil sebahagian besar pagi untuk servis dan sehari penuh untuk cucian. Kami bertanya berapa unit dan jenisnya semasa tempahan, kerana itu menentukan lawatan itu separuh hari atau sehari.",
      },
    ],
    zh: [
      {
        question: "USJ 的住家和 SS15 店屋机组的收费一样吗？",
        answer:
          "每台清洗价格一样 —— 清洗 RM 120、化学清洗 RM 160 —— 但工程并不相同。USJ 排屋通常两三台室内机共用一个室外机；SS15 店屋机组在咖啡店上方，盘管要去油。确认台数与上方是什么业态之后我们才报价。",
      },
      {
        question: "从梳邦再也过去，Putra Heights 和 Taipan 你们也做吗？",
        answer:
          "做，两个都在我们常规路线内。Putra Heights 的连栋屋常有四、五台室内机的多联系统，这类会按半天安排。Taipan 商务套房我们依办公时间预约，管理处允许时使用服务电梯。",
      },
      {
        question: "一个家里的四台能一次上门做完吗？",
        answer:
          "可以，而且这是最便宜的做法：一趟路、一次布置、一张发票。四台保养要花大半个上午，清洗要一整天。预约时问清台数与机型，就是为了判断这次上门是半天还是一天。",
      },
    ],
  },
  showPrices: true,
  confirmed: true,
};

export const puchong: AreaContent = {
  slug: "puchong",
  kind: "town",
  name: { en: "Puchong", ms: "Puchong", zh: "蒲种" },
  region: { en: "Selangor", ms: "Selangor", zh: "雪兰莪" },
  parent: { en: "Petaling", ms: "Petaling", zh: "八打灵" },
  headline: {
    en: "Air-Cond Service in Puchong",
    ms: "Servis Aircond di Puchong",
    zh: "蒲种空调服务",
  },
  summary: {
    en: "Bandar Puteri, Kinrara and Bukit Puchong — a fast-growing corridor where most units are under ten years old and still under installer warranty.",
    ms: "Bandar Puteri, Kinrara dan Bukit Puchong — koridor berkembang pesat di mana kebanyakan unit berusia bawah sepuluh tahun dan masih di bawah waranti pemasang.",
    zh: "Bandar Puteri、Kinrara 与 Bukit Puchong —— 快速发展的走廊，多数机组不到十年，仍在安装商保修期内。",
  },
  intro: {
    en: [
      "Puchong grew outward from the old trunk road, and the newer the housing, the more standardised the air-cond installation. Bandar Puteri and Bukit Puchong houses typically have two to four units fitted at handover, often by the developer's appointed contractor, with a warranty that many owners never register or never claim.",
      "That warranty matters. A unit under three years old with a failing compressor may be covered by the installer or the manufacturer, and charging for a replacement that should be free helps nobody. We ask for the installation date and check the warranty position before quoting a major part.",
      "The local weather pattern also shows up here. Puchong sits in a basin that traps afternoon heat, and units here work harder than coastal Selangor. That shortens the interval between services — twelve months is optimistic for a west-facing bedroom unit in Bandar Puteri.",
      "Puchong has also gone vertical in the last decade: the towers around Bandar Puteri and Puchong Jaya hold a few thousand apartments between them, almost all with two or three concealed splits and a management office that controls when a technician may enter a unit and which lift may be used. Bookings there are made against the office's hours, not ours.",
      "Rental turnover is the other rhythm. A unit that changes tenant every year tends to be serviced in the week between move-out and move-in, which is the same week everyone else in the block is doing it — book that window early rather than on the day the keys are handed back.",
    ],
    ms: [
      "Puchong berkembang ke luar dari jalan utama lama, dan semakin baharu perumahan, semakin standard pemasangan aircond. Rumah Bandar Puteri dan Bukit Puchong biasanya mempunyai dua hingga empat unit dipasang semasa serahan, sering oleh kontraktor lantikan pemaju, dengan waranti yang ramai pemilik tidak pernah daftar atau tuntut.",
      "Waranti itu penting. Unit berusia bawah tiga tahun dengan kompressor rosak mungkin dilindungi oleh pemasang atau pengeluar, dan mengenakan bayaran untuk penggantian yang sepatutnya percuma tidak membantu sesiapa. Kami meminta tarikh pemasangan dan memeriksa kedudukan waranti sebelum menyebut harga alat ganti utama.",
      "Corak cuaca tempatan juga kelihatan di sini. Puchong terletak dalam lembangan yang memerangkap haba petang, dan unit di sini bekerja lebih keras daripada Selangor pesisir. Itu memendekkan selang antara servis — dua belas bulan terlalu optimistik untuk unit bilik tidur menghadap barat di Bandar Puteri.",
      "Puchong juga menjadi menegak dalam dekad terakhir: menara di sekitar Bandar Puteri dan Puchong Jaya menempatkan beberapa ribu apartmen, hampir semuanya dengan dua atau tiga unit split tersembunyi dan pejabat pengurusan yang mengawal bila juruteknik boleh masuk ke unit dan lif mana boleh digunakan. Tempahan di sana dibuat mengikut waktu pejabat, bukan waktu kami.",
      "Pusing ganti penyewa ialah rentak yang lain. Unit yang bertukar penyewa setiap tahun cenderung diservis pada minggu antara keluar dan masuk penyewa, iaitu minggu yang sama seluruh blok melakukannya — tempah tetingkap itu lebih awal, bukan pada hari kunci diserahkan.",
    ],
    zh: [
      "蒲种是从旧主干道往外长出来的，房子越新，空调安装就越标准化。Bandar Puteri 与 Bukit Puchong 的房子通常在交楼时装好两到四台，多是发展商指定的承包商做的，而那份保修，很多屋主从没登记、也从没申请过。",
      "那份保修很重要。三年内压缩机坏了，可能还在安装商或厂家的保修范围内；为一件本该免费的更换收费，对谁都没好处。我们在报大件价格前，会先问安装日期、查清保修状态。",
      "本地气候也反映在这里。蒲种坐落在一个会困住午后热气的盆地里，机组比沿海的雪兰莪更操劳。这让保养间隔缩短 —— 对 Bandar Puteri 朝西的卧室机组来说，十二个月太乐观了。",
      "过去十年，蒲种也在「长高」：Bandar Puteri 与 Puchong Jaya 一带的高楼合计上千户，几乎每户两三台隐藏式分体机，而管理处掌握着技师何时能进单位、能用哪部电梯。这类预约是按管理处的作息排的，不是按我们的作息。",
      "另一个节奏是租客更替。每年换一次租客的单位，多半在「搬出到搬入」那一周做保养 —— 那也正是整栋楼都在做的那一周。这个窗口要提前约，不要等到交钥匙那天。",
    ],
  },
  buildings: {
    en: [
      "Bandar Puteri terraces with handover-installed splits",
      "Kinrara and Bukit Puchong linked houses, mostly under ten years old",
      "High-rise apartments along the LRT Putra corridor",
      "Shop-lots in Bandar Puteri with F&B and office use",
      "Newer serviced residences with concealed fan coils",
    ],
    ms: [
      "Rumah teres Bandar Puteri dengan split dipasang semasa serahan",
      "Rumah berangkai Kinrara dan Bukit Puchong, kebanyakannya bawah sepuluh tahun",
      "Apartmen bertingkat sepanjang koridor LRT Putra",
      "Kedai di Bandar Puteri untuk F&B dan pejabat",
      "Kediaman berkhidmat baharu dengan fan coil tersembunyi",
    ],
    zh: [
      "Bandar Puteri 排屋，交楼时已装好分体机",
      "Kinrara 与 Bukit Puchong 相连房屋，多数不到十年",
      "LRT Putra 走廊沿线的公寓",
      "Bandar Puteri 店屋，作餐饮与办公用途",
      "配隐藏式风机盘管的新服务式住宅",
    ],
  },
  localIssues: {
    en: [
      {
        title: "Warranty never registered",
        body: "Handover installs often include a manufacturer warranty the owner never activates. Before quoting a compressor, we check whether the unit is still covered.",
      },
      {
        title: "Basin heat load",
        body: "Puchong traps afternoon heat, so west-facing units run longer and load faster. We recommend a shorter service interval than the generic twelve months.",
      },
      {
        title: "Developer pipe routes that were never tested",
        body: "Fast construction schedules sometimes skip a proper pressure test. A slow leak can run for two years before the cooling drops noticeably.",
      },
      {
        title: "LRT-corridor apartments with rear ledges",
        body: "Several blocks place the condenser on a ledge accessible only from a window. We confirm anchor points before booking the slot.",
      },
    ],
    ms: [
      {
        title: "Waranti tidak pernah didaftarkan",
        body: "Pemasangan serahan sering termasuk waranti pengeluar yang tidak diaktifkan pemilik. Sebelum menyebut harga kompressor, kami memeriksa sama ada unit masih dilindungi.",
      },
      {
        title: "Beban haba lembangan",
        body: "Puchong memerangkap haba petang, jadi unit menghadap barat beroperasi lebih lama dan lebih cepat dimuatkan. Kami mengesyorkan selang servis lebih pendek daripada dua belas bulan generik.",
      },
      {
        title: "Laluan paip pemaju yang tidak pernah diuji",
        body: "Jadual pembinaan pantas kadangkala melangkau ujian tekanan yang betul. Kebocoran perlahan boleh berjalan dua tahun sebelum penyejukan menurun dengan jelas.",
      },
      {
        title: "Apartmen koridor LRT dengan birai belakang",
        body: "Beberapa blok meletakkan kondenser di birai yang hanya boleh dicapai dari tingkap. Kami mengesahkan titik sauh sebelum menempah slot.",
      },
    ],
    zh: [
      {
        title: "从未登记的保修",
        body: "交楼安装常附带厂家保修，但屋主从没激活过。报压缩机价格之前，我们先查这台机还在不在保修内。",
      },
      {
        title: "盆地热负荷",
        body: "蒲种会困住午后热气，朝西的机组运转更久、积垢更快。我们建议的保养间隔比通用的十二个月更短。",
      },
      {
        title: "发展商从没测过的管路",
        body: "赶工的施工排程有时会跳过应有的压力测试。慢漏可以跑两年，才让人明显感觉到冷度下降。",
      },
      {
        title: "LRT 走廊公寓的后窗台",
        body: "几栋楼把冷凝器放在只能从窗户够到的窗台上。预约前我们先确认固定点。",
      },
    ],
  },
  access: {
    en: [
      "Terraces: driveway parking; no MPSJ permit for routine residential work.",
      "Apartments: management-office registration and lift booking.",
      "Shop-lots: confirm whether the rear lane allows a tool trolley.",
    ],
    ms: [
      "Rumah teres: parkir laluan kereta; tiada permit MPSJ untuk kerja kediaman rutin.",
      "Apartmen: pendaftaran pejabat pengurusan dan tempahan lif.",
      "Kedai: sahkan sama ada lorong belakang membenarkan troli alat.",
    ],
    zh: [
      "排屋：车道停车；例行住宅工程不需 MPSJ 许可。",
      "公寓：须在管理处登记并预约电梯。",
      "店屋：请确认后巷能否推工具车。",
    ],
  },
  nearby: [
    "subang-jaya",
    "petaling-jaya",
    "seri-kembangan",
    "cheras",
    "shah-alam",
  ],
  postcodes: ["47100", "47110", "47120", "47130", "58200"],
  faqs: {
    en: [
      {
        question:
          "My Puchong condo only allows contractor work in certain hours. Can you work inside that window?",
        answer:
          "Most Puchong towers issue a lift-protection permit and limit contractor hours to weekday office hours. Send the management office contact with your booking: we arrive inside the permitted window with the permit, floor protection and a cleaning method that does not drain into the corridor. If the permit needs three days' notice, we book accordingly.",
      },
      {
        question: "What does a four-unit terrace in Puchong cost to service?",
        answer:
          "Four wall-mounted units come to RM 480 at RM 120 each when they are done in a single visit, and the second and third units are quicker because the access is already set up. A chemical wash is RM 160 per unit. We quote the whole house before starting, so the number does not move halfway through.",
      },
      {
        question:
          "My unit is still under the installer's warranty — how does that work?",
        answer:
          "Tell us the installation date and who fitted it. If the fault is a compressor or a control board inside the manufacturer's warranty period, the part is usually covered and we will say so instead of quoting a replacement. What we charge for on a warranty unit is the visit and the diagnosis, and that is stated before we start.",
      },
    ],
    ms: [
      {
        question:
          "Kondominium saya di Puchong hanya benarkan kerja kontraktor pada waktu tertentu. Boleh ikut?",
        answer:
          "Kebanyakan menara di Puchong mengeluarkan permit perlindungan lif dan mengehadkan waktu kontraktor pada hari bekerja. Hantar nombor pejabat pengurusan bersama tempahan: kami tiba dalam tetingkap yang dibenarkan dengan permit, pelindung lantai dan kaedah cuci yang tidak membuang air ke koridor. Jika permit perlu notis tiga hari, kami tempah lebih awal.",
      },
      {
        question: "Berapa kos servis rumah teres empat unit di Puchong?",
        answer:
          "Empat unit dinding berjumlah RM 480 pada RM 120 seunit jika dibuat dalam satu lawatan, dan unit kedua serta ketiga lebih cepat kerana akses sudah disediakan. Cuci kimia RM 160 seunit. Kami sebut harga seluruh rumah sebelum mula, jadi angka tidak berubah di tengah jalan.",
      },
      {
        question:
          "Unit saya masih di bawah waranti pemasang — bagaimana urusannya?",
        answer:
          "Beritahu tarikh pemasangan dan siapa yang memasangnya. Jika kerosakan melibatkan kompresor atau papan kawalan dalam tempoh waranti pengeluar, bahagian itu biasanya dilindungi dan kami akan berkata begitu daripada menyebut harga penggantian. Yang kami caj pada unit berwaranti ialah lawatan dan diagnosis, dan itu dinyatakan sebelum kami mula.",
      },
    ],
    zh: [
      {
        question: "我住的蒲种公寓只允许承包商在特定时段施工，你们能配合吗？",
        answer:
          "蒲种多数高楼都会发升降机保护许可证，并把承包商施工时间限定在工作日办公时段。预约时把管理处联络方式给我们：我们会在许可时段内带着许可证、地面保护到场，清洗方式也不会让水流到走廊。若许可证需要提前三天申请，我们就提前预约。",
      },
      {
        question: "蒲种四台机组的排屋清洗要多少钱？",
        answer:
          "四台壁挂机组一次上门按每台 RM 120 计算，共 RM 480；第二、第三台因为现场已铺好，速度更快。化学清洗每台 RM 160。开工前我们报整间房子的总价，做到一半不会改价。",
      },
      {
        question: "我的机组还在安装商保修期内，怎么算？",
        answer:
          "告诉我们安装日期和由谁安装。如果故障是保修期内的压缩机或控制板，零件通常有保，我们会直说，而不是报一个更换价。保修机我们收的是上门与检测费，而且开工前就会讲明。",
      },
    ],
  },
  showPrices: true,
  confirmed: true,
};

export const klang: AreaContent = {
  slug: "klang",
  kind: "city",
  name: { en: "Klang", ms: "Klang", zh: "巴生" },
  region: { en: "Selangor", ms: "Selangor", zh: "雪兰莪" },
  parent: { en: "Klang", ms: "Klang", zh: "巴生" },
  headline: {
    en: "Air-Cond Service in Klang",
    ms: "Servis Aircond di Klang",
    zh: "巴生空调服务",
  },
  summary: {
    en: "Port-city air carries salt — Klang units corrode faster than anywhere else in the valley, and coastal servicing has to account for it.",
    ms: "Udara kota pelabuhan membawa garam — unit di Klang berkarat lebih cepat daripada mana-mana tempat lain di lembah, dan servis pesisir mesti mengambil kira perkara itu.",
    zh: "港口城市的空气带盐 —— 巴生的机组比谷内任何地方都锈得快，沿海保养必须把这一点算进去。",
  },
  intro: {
    en: [
      "Klang is a working port city, and the sea air changes the maintenance calendar. Salt-laden humidity attacks aluminium fins, copper pipe insulation and steel brackets at a rate that inland areas do not see. An outdoor unit in Port Klang or Pandamaran that is left uncleaned for two years can have fins that crumble when you touch them.",
      "The housing reflects the city's history — old shop-houses in the town centre, substantial 1970s and 1980s terraces in Bukit Tinggi and Berkeley, newer gated communities in Setia Alam, and a large industrial belt along the North Port road. Commercial premises here often run heavy-duty equipment in humid, salty air, which is the hardest combination for a condenser.",
      "We treat Klang as a coastal zone, not a generic Selangor address. That means recommending a shorter condenser cleaning cycle, using corrosion-resistant fixings when we replace a bracket, and being honest when a corroded coil is beyond cleaning rather than selling a wash that will not hold.",
      "Klang has two halves that rarely meet. The old town and the shophouse rows around Jalan Meru and Jalan Raya Barat are 1960s and 1970s buildings with window units and early splits, narrow back lanes, and a drain route that often runs through two or three shop units before it reaches the street. Port Klang and the estates around it are warehouses, container yards and factory offices, where the air-cond is one line on a maintenance schedule and the schedule is what gets paid for.",
      "The coast matters more than people expect. Salt-laden air eats condenser fins and outdoor brackets faster here than anywhere inland in the valley; a condenser that would last twelve years in Cheras can look ten years old at five on Pulau Indah. Washing the outdoor coil more often — and replacing a rusted bracket before it fails — is the cheap half of that problem.",
    ],
    ms: [
      "Klang ialah kota pelabuhan yang beroperasi, dan udara laut mengubah kalendar penyelenggaraan. Kelembapan berisi garam menyerang sirip aluminium, penebat paip tembaga dan braket keluli pada kadar yang tidak dialami kawasan pedalaman. Unit luaran di Pelabuhan Klang atau Pandamaran yang dibiarkan tidak dicuci selama dua tahun boleh mempunyai sirip yang hancur apabila disentuh.",
      "Perumahan mencerminkan sejarah bandar — rumah kedai lama di pusat bandar, rumah teres 1970-an dan 1980-an yang besar di Bukit Tinggi dan Berkeley, komuniti berpagar baharu di Setia Alam, dan tali pinggang perindustrian besar di sepanjang jalan Pelabuhan Utara. Premis komersial di sini sering menjalankan peralatan tugas berat dalam udara lembap dan masin, gabungan paling sukar untuk kondenser.",
      "Kami menganggap Klang sebagai zon pesisir, bukan alamat Selangor generik. Itu bermakna mengesyorkan kitaran cucian kondenser lebih pendek, menggunakan pengikat tahan karat apabila mengganti braket, dan jujur apabila gegelung berkarat sudah tidak boleh dicuci daripada menjual cucian yang tidak akan bertahan.",
      "Klang mempunyai dua bahagian yang jarang bertemu. Bandar lama dan deretan kedai di sekitar Jalan Meru dan Jalan Raya Barat ialah bangunan 1960-an dan 1970-an dengan unit tingkap dan split awal, lorong belakang sempit, dan laluan saliran yang sering melalui dua atau tiga unit kedai sebelum sampai ke jalan. Port Klang dan estet di sekitarnya ialah gudang, laman kontena dan pejabat kilang, di mana aircond ialah satu baris dalam jadual penyelenggaraan dan jadual itulah yang dibayar.",
      "Pesisir pantai lebih penting daripada yang disangka. Udara masin memakan sirip kondenser dan pendakap luar lebih cepat di sini berbanding mana-mana tempat di pedalaman lembah; kondenser yang tahan dua belas tahun di Cheras boleh kelihatan berusia sepuluh tahun pada usia lima tahun di Pulau Indah. Mencuci gegelung luar lebih kerap — dan mengganti pendakap berkarat sebelum ia gagal — ialah separuh murah daripada masalah itu.",
    ],
    zh: [
      "巴生是仍在运转的港口城市，海风会改写保养日历。带盐的湿气侵蚀铝翅片、铜管保温层与钢支架的速度，是内陆地区不会遇到的。巴生港或 Pandamaran 的室外机两年不清，翅片一摸就可能碎掉。",
      "这里的住宅反映城市的历史 —— 市中心的老店屋、Bukit Tinggi 与 Berkeley 大型的 1970、1980 年代排屋、Setia Alam 的新式围篱社区，以及北港路沿线一大片工业带。这里的商业场所常在潮湿带盐的空气里运转重型设备，那是对冷凝器最不利的组合。",
      "我们把巴生当作沿海地区处理，不是当作一个普通的雪兰莪地址。这意味着建议更短的冷凝器清洗周期、更换支架时用抗腐蚀固定件，以及在盘管锈蚀到洗不回来时老实说，而不是卖一次洗了也没用的清洗。",
      "巴生有两半，很少碰面。老城以及 Jalan Meru、Jalan Raya Barat 一带的店屋是 1960、70 年代的建筑，装窗机和早期分体机，后巷窄，排水往往要穿过两三家店面才到街上。巴生港及其周边则是仓库、货柜场与工厂办公，空调只是维保表上的一行，而被买单的正是那张表。",
      "海岸的影响比多数人以为的大。含盐的空气侵蚀冷凝器翅片和室外支架，比谷地内陆任何地方都快；在 Cheras 能用十二年的冷凝器，在 Pulau Indah 到第五年看着像十岁。更勤地洗室外盘管，以及在锈穿的支架掉下来之前换掉它，是解决这个问题便宜的那一半。",
    ],
  },
  buildings: {
    en: [
      "Pre-war and 1960s shop-houses in the old town centre",
      "1970s and 1980s terraces in Bukit Tinggi and Berkeley Gardens",
      "Setia Alam gated-and-guarded houses with multi-split systems",
      "Industrial offices and worker accommodation along the North Port road",
      "Seafood restaurants and warehouse offices with heavy-duty units",
    ],
    ms: [
      "Rumah kedai sebelum perang dan 1960-an di pusat bandar lama",
      "Rumah teres 1970-an dan 1980-an di Bukit Tinggi dan Berkeley Gardens",
      "Rumah berpagar dan berpengawal Setia Alam dengan sistem multi-split",
      "Pejabat perindustrian dan penginapan pekerja sepanjang jalan Pelabuhan Utara",
      "Restoran makanan laut dan pejabat gudang dengan unit tugas berat",
    ],
    zh: [
      "旧市中心战前与 1960 年代店屋",
      "Bukit Tinggi 与 Berkeley Gardens 的 1970、1980 年代排屋",
      "Setia Alam 有围篱与保安的住宅，使用多联机系统",
      "北港路沿线的工业办公室与员工宿舍",
      "海鲜餐厅与仓库办公室，使用重型机组",
    ],
  },
  localIssues: {
    en: [
      {
        title: "Salt corrosion on aluminium fins",
        body: "Coastal air eats fins from the edge inward. Once the fin stock is thinning, cleaning restores airflow but not heat transfer — replacement is the honest answer.",
      },
      {
        title: "Corroded brackets and mountings",
        body: "A galvanised bracket in Klang can lose most of its section in a decade. We replace with stainless fixings and check the wall behind the bracket.",
      },
      {
        title: "Insulation degrading on exposed pipe",
        body: "UV and salt destroy pipe insulation faster here, and degraded insulation causes condensate dripping along the run, not just at the indoor unit.",
      },
      {
        title: "Heavy-duty units in humid commercial kitchens",
        body: "Seafood and restaurant premises combine grease, humidity and salt. These condensers need cleaning on a four-to-six-month cycle.",
      },
    ],
    ms: [
      {
        title: "Karat garam pada sirip aluminium",
        body: "Udara pesisir memakan sirip dari tepi ke dalam. Setelah stok sirip menipis, cucian memulihkan aliran udara tetapi bukan pemindahan haba — penggantian ialah jawapan jujur.",
      },
      {
        title: "Braket dan tapak berkarat",
        body: "Braket tergalvani di Klang boleh kehilangan sebahagian besar keratannya dalam satu dekad. Kami mengganti dengan pengikat tahan karat dan memeriksa dinding di belakang braket.",
      },
      {
        title: "Penebat merosot pada paip terdedah",
        body: "UV dan garam memusnahkan penebat paip lebih cepat di sini, dan penebat yang merosot menyebabkan kondensat menitis sepanjang laluan, bukan hanya di unit dalaman.",
      },
      {
        title: "Unit tugas berat di dapur komersial lembap",
        body: "Premis makanan laut dan restoran menggabungkan gris, kelembapan dan garam. Kondenser ini perlu dicuci pada kitaran empat hingga enam bulan.",
      },
    ],
    zh: [
      {
        title: "铝翅片的盐蚀",
        body: "海风从边缘往内吃翅片。翅片一旦变薄，清洗能恢复风量，却恢复不了换热 —— 该换的时候，老实说要换。",
      },
      {
        title: "支架与固定件锈蚀",
        body: "镀锌支架在巴生十年内可能锈掉大半截面。我们改用不锈钢固定件，同时检查支架后面的墙面。",
      },
      {
        title: "外露管路保温层劣化",
        body: "紫外线和盐分让这里的管路保温更快失效，劣化的保温会让冷凝水沿管滴落，不只是滴在室内机。",
      },
      {
        title: "潮湿商业厨房的重型机组",
        body: "海鲜与餐饮场所把油垢、湿度与盐分合在一起。这类冷凝器需要四到六个月的清洗周期。",
      },
    ],
  },
  access: {
    en: [
      "Old town shop-houses: narrow rear lanes; confirm whether a ladder can be set up safely.",
      "Industrial areas: gate pass and PPE requirements; allow one working day.",
      "Setia Alam: guardhouse registration for contractor access.",
    ],
    ms: [
      "Rumah kedai bandar lama: lorong belakang sempit; sahkan sama ada tangga boleh didirikan dengan selamat.",
      "Kawasan perindustrian: pas pintu dan keperluan PPE; sediakan satu hari bekerja.",
      "Setia Alam: pendaftaran pondok pengawal untuk akses kontraktor.",
    ],
    zh: [
      "旧城店屋：后巷狭窄，请确认梯子能否安全架设。",
      "工业区：需通行证与个人防护装备，请预留一个工作日。",
      "Setia Alam：承包商进出须在保安亭登记。",
    ],
  },
  nearby: [
    "shah-alam",
    "batu-caves",
    "selayang",
    "petaling-jaya",
    "subang-jaya",
  ],
  postcodes: ["41000", "41100", "41200", "41300", "41400", "42000"],
  faqs: {
    en: [
      {
        question: "Do you cover Port Klang and the shophouses near the port?",
        answer:
          "Yes. We cover Port Klang, Pandamaran, Bukit Tinggi, Klang town and the older shop rows along Jalan Meru and Jalan Kapar. Port-area premises sit in salt-laden air, so the outdoor unit's casing and bracket condition matters as much as the coil. We report corrosion rather than waiting for a bracket to fail.",
      },
      {
        question:
          "Older Klang shop houses have the unit in a back lane. Is that a problem?",
        answer:
          "Not usually, but the back lane decides the visit. Some lanes are too narrow for a vehicle and the equipment has to be carried in, and a few have no drain point, so the wash water is collected rather than released. Tell us at booking and the crew arrives prepared instead of improvising on site.",
      },
      {
        question: "Do units near the port really corrode faster?",
        answer:
          "Yes, and it shows first on the fins and the bracket, not on the compressor. We check both on every visit near the coast and will flag a bracket that has lost metal rather than refit a unit onto it. Washing the outdoor coil more often than the inland rhythm — say every four months rather than six — is the practical response.",
      },
    ],
    ms: [
      {
        question:
          "Adakah anda meliputi Pelabuhan Klang dan lot kedai berhampiran pelabuhan?",
        answer:
          "Ya. Kami meliputi Pelabuhan Klang, Pandamaran, Bukit Tinggi, bandar Klang dan deretan kedai lama di Jalan Meru serta Jalan Kapar. Premis sekitar pelabuhan berada dalam udara bergaram, jadi keadaan selongsong dan pendakap unit luar sama pentingnya dengan gegelung. Kami laporkan kakisan, bukan menunggu pendakap gagal.",
      },
      {
        question:
          "Lot kedai lama di Klang meletakkan unit di lorong belakang. Adakah itu masalah?",
        answer:
          "Biasanya tidak, tetapi lorong belakang menentukan perjalanan lawatan. Sesetengah lorong terlalu sempit untuk kenderaan dan peralatan perlu diusung masuk, dan beberapa tiada titik saliran, jadi air cucian dikumpul dan bukan dilepaskan. Beritahu semasa menempah supaya krew datang bersedia.",
      },
      {
        question: "Betulkah unit berhampiran pelabuhan lebih cepat berkarat?",
        answer:
          "Ya, dan ia mula kelihatan pada sirip dan pendakap, bukan pada kompresor. Kami memeriksa kedua-duanya pada setiap lawatan berhampiran pesisir dan akan menandakan pendakap yang telah kehilangan logam daripada memasang semula unit di atasnya. Mencuci gegelung luar lebih kerap daripada rentak pedalaman — katakan setiap empat bulan dan bukan enam — ialah tindak balas praktikalnya.",
      },
    ],
    zh: [
      {
        question: "巴生港与港口一带的店屋你们有服务吗？",
        answer:
          "有。我们覆盖巴生港、Pandamaran、Bukit Tinggi、巴生市区，以及 Jalan Meru 与 Jalan Kapar 沿线的老店屋。港口周边空气含盐，室外机外壳与支架的状况和盘管一样重要。我们会主动报告锈蚀，而不是等支架出事。",
      },
      {
        question: "巴生老店屋的机组装在后巷，会有问题吗？",
        answer:
          "通常不会，但后巷决定这趟怎么走。有些巷子窄到车进不去，器材要抬进去；有些没有排水点，清洗水要收集而不能直排。预约时讲清楚，师傅到场时是准备好的，而不是现场将就。",
      },
      {
        question: "港口附近的机组真的更容易锈吗？",
        answer:
          "是，而且先出现在翅片和支架上，不是压缩机。靠海的每一次上门我们都看这两处，支架掉肉了会指出来，而不是把机器装回上去。实际做法是室外盘管洗得比内陆更勤 —— 比如四个月一次而不是六个月。",
      },
    ],
  },
  showPrices: true,
  confirmed: true,
};

export const batuCaves: AreaContent = {
  slug: "batu-caves",
  kind: "town",
  name: { en: "Batu Caves", ms: "Batu Caves", zh: "黑风洞" },
  region: { en: "Selangor", ms: "Selangor", zh: "雪兰莪" },
  parent: { en: "Gombak", ms: "Gombak", zh: "鹅唛" },
  headline: {
    en: "Air-Cond Service in Batu Caves",
    ms: "Servis Aircond di Batu Caves",
    zh: "黑风洞空调服务",
  },
  summary: {
    en: "Limestone hills, dense flats and workshop lots — humid ground air and older electrical installations shape most of the work here.",
    ms: "Bukit batu kapur, flat padat dan lot bengkel — udara tanah lembap dan pemasangan elektrik lama membentuk sebahagian besar kerja di sini.",
    zh: "石灰岩山丘、密集组屋与工坊地块 —— 潮湿的地气与较旧的电气装置，决定了这里大部分的工程形态。",
  },
  intro: {
    en: [
      "Batu Caves sits at the foot of a limestone massif, and the ground holds moisture in a way that flat urban Selangor does not. Ground-floor units in the older flats here corrode faster, and the mould that forms on a coil has a different character — persistent, and back within months if the drainage and ventilation are not corrected, not just cleaned.",
      "The housing is a mix of 1980s low-cost flats around Taman Batu Caves and Taman Selayang, terraces along the old Gombak road, and a large number of industrial and workshop lots. Many of the flats were built with minimal electrical provision, and today's households run air-cond, water heaters and freezers on circuits that were never designed for it.",
      "The practical consequence is that we spend more time on electrical verification here than in most areas. Before installing a new unit in an older flat we check the circuit capacity, the earthing, and whether the isolator is the correct rating. A compressor that fails repeatedly is often a symptom of a supply problem, not a compressor problem.",
    ],
    ms: [
      "Batu Caves terletak di kaki jisim batu kapur, dan tanahnya menahan kelembapan dengan cara yang tidak dialami tanah rata bandar Selangor. Unit tingkat bawah di flat lama di sini berkarat lebih cepat, dan kulat yang terbentuk pada gegelung mempunyai ciri berbeza — degil, dan kembali dalam beberapa bulan jika saliran dan pengudaraan tidak dibetulkan, bukan sekadar dicuci.",
      "Perumahannya bercampur antara flat kos rendah 1980-an di sekitar Taman Batu Caves dan Taman Selayang, rumah teres sepanjang jalan Gombak lama, dan sejumlah besar lot perindustrian dan bengkel. Banyak flat dibina dengan bekalan elektrik minimum, dan isi rumah hari ini menjalankan aircond, pemanas air dan peti sejuk pada litar yang tidak pernah direka untuknya.",
      "Kesan praktikalnya ialah kami menghabiskan lebih banyak masa pada pengesahan elektrik di sini berbanding kebanyakan kawasan. Sebelum memasang unit baharu di flat lama, kami memeriksa kapasiti litar, pembumian, dan sama ada pengasing adalah kadar yang betul. Kompressor yang gagal berulang sering simptom masalah bekalan, bukan masalah kompressor.",
    ],
    zh: [
      "黑风洞坐落在石灰岩山体脚下，地气含水的方式和平坦的城市雪兰莪不同。这里老组屋的底层单位锈得更快，盘管上的霉也有不同的性格 —— 顽固，而且如果不去修正排水与通风，只是清洗的话，几个月内就会回来。",
      "住宅混杂：Taman Batu Caves 与 Taman Selayang 一带的 1980 年代廉价组屋、旧鹅唛路沿线的排屋，以及大量工业与工坊地块。许多组屋当初的电力配置极少，而今天的家庭在那些从没为此设计的回路上，同时跑空调、热水器与冷冻柜。",
      "实际后果是：我们在这里花在电气确认上的时间比多数地区多。在老组屋装新机之前，我们检查回路容量、接地，以及隔离开关的额定值对不对。反复烧掉的压缩机，往往是供电问题的症状，不是压缩机的问题。",
    ],
  },
  buildings: {
    en: [
      "1980s low-cost flats around Taman Batu Caves",
      "Terrace houses along the old Gombak road",
      "Workshop and factory lots with office annexes",
      "Low-rise apartments with rear service corridors",
      "Temple-adjacent commercial lots with short trading hours",
    ],
    ms: [
      "Flat kos rendah 1980-an di sekitar Taman Batu Caves",
      "Rumah teres sepanjang jalan Gombak lama",
      "Lot bengkel dan kilang dengan tambahan pejabat",
      "Apartmen rendah dengan koridor servis belakang",
      "Lot komersial bersebelahan kuil dengan waktu perniagaan singkat",
    ],
    zh: [
      "Taman Batu Caves 周边的 1980 年代廉价组屋",
      "旧鹅唛路沿线的排屋",
      "附设办公室的工坊与厂房地块",
      "带后服务走廊的低层公寓",
      "庙宇旁营业时间较短的商业地块",
    ],
  },
  localIssues: {
    en: [
      {
        title: "Ground humidity and recurring mould",
        body: "Ground-floor units near the limestone get persistent biological growth. Cleaning alone brings it back in months; correcting drainage and airflow is what stops it.",
      },
      {
        title: "Undersized electrical supply",
        body: "Original flat circuits were never designed for air-cond plus water heater plus freezer. We measure and tell you when an electrician is the right call before we install.",
      },
      {
        title: "Corrosion in workshop lots",
        body: "Cutting fluids, dust and humidity combine in workshop premises. Condensers there need cleaning on a much shorter cycle than a home unit.",
      },
      {
        title: "Access in dense low-rise blocks",
        body: "Rear service corridors are narrow and often obstructed. We confirm access before dispatch rather than arriving and turning back.",
      },
    ],
    ms: [
      {
        title: "Kelembapan tanah dan kulat berulang",
        body: "Unit tingkat bawah berhampiran batu kapur mendapat pertumbuhan biologi degil. Cucian sahaja membawanya kembali dalam beberapa bulan; membetulkan saliran dan aliran udara yang menghentikannya.",
      },
      {
        title: "Bekalan elektrik terlalu kecil",
        body: "Litar flat asal tidak pernah direka untuk aircond serta pemanas air serta peti sejuk. Kami mengukur dan memberitahu bila juruelektrik ialah panggilan yang betul sebelum kami memasang.",
      },
      {
        title: "Karat di lot bengkel",
        body: "Cecair pemotong, habuk dan kelembapan bergabung di premis bengkel. Kondenser di situ perlu dicuci pada kitaran jauh lebih pendek daripada unit rumah.",
      },
      {
        title: "Akses dalam blok rendah padat",
        body: "Koridor servis belakang sempit dan sering terhalang. Kami mengesahkan akses sebelum menghantar, bukan tiba kemudian berpatah balik.",
      },
    ],
    zh: [
      {
        title: "地气潮湿与反复发霉",
        body: "靠近石灰岩的底层单位会长出顽固的生物膜。光清洗，几个月就回来；修正排水与气流，才会真正停下来。",
      },
      {
        title: "供电容量不足",
        body: "组屋原装回路从没为空调＋热水器＋冷冻柜设计过。我们量过之后会告诉你：该找电工的时候，就得先找电工。",
      },
      {
        title: "工坊地块的锈蚀",
        body: "切削液、粉尘与湿气在工坊里合在一起。那里的冷凝器清洗周期比住宅机组短得多。",
      },
      {
        title: "密集低层楼栋的进出",
        body: "后服务走廊又窄又常被堵。我们派工前先确认能不能进，而不是到了再掉头。",
      },
    ],
  },
  access: {
    en: [
      "Flats: confirm floor and lift availability; several blocks have no lift.",
      "Workshop lots: PPE and gate registration may be required.",
      "Temple-adjacent lots: avoid peak festival periods unless pre-arranged.",
    ],
    ms: [
      "Flat: sahkan tingkat dan ketersediaan lif; beberapa blok tiada lif.",
      "Lot bengkel: PPE dan pendaftaran pintu mungkin diperlukan.",
      "Lot bersebelahan kuil: elak tempoh perayaan puncak kecuali diatur awal.",
    ],
    zh: [
      "组屋：请确认楼层与电梯状况；几栋楼没有电梯。",
      "工坊地块：可能需要个人防护装备与入门登记。",
      "庙宇旁地块：除非事先安排，避开节庆高峰。",
    ],
  },
  nearby: ["selayang", "kepong", "shah-alam", "klang", "setapak"],
  postcodes: ["68100", "68150"],
  faqs: {
    en: [
      {
        question:
          "Does Batu Caves dust make a difference to how often a unit needs cleaning?",
        answer:
          "It does. The limestone and quarry dust around Batu Caves and the industrial lots towards Gombak settles on outdoor coils and clogs the fins faster than in a residential suburb elsewhere. Outdoor units here often need rinsing every six to nine months, while the indoor filter still needs washing monthly by whoever lives there.",
      },
      {
        question:
          "Can you reach the outdoor unit on a walk-up flat with no lift?",
        answer:
          "Yes, but say so when booking. Walk-ups need the unit carried up and a ladder for any bracket work, and on some blocks the outdoor unit sits on a ledge that is only reachable from inside. Those jobs take longer, so they are booked as a separate slot rather than added on to the end of another visit.",
      },
    ],
    ms: [
      {
        question:
          "Adakah habuk di Batu Caves mengubah kekerapan unit perlu dicuci?",
        answer:
          "Ya. Habuk batu kapur dan kuari di sekitar Batu Caves serta lot perindustrian ke arah Gombak melekat pada gegelung luar dan menyumbat sirip lebih cepat berbanding kawasan kediaman lain. Unit luar di sini kerap perlu dibilas setiap enam hingga sembilan bulan, manakala penapis dalaman masih perlu dicuci setiap bulan oleh penghuni.",
      },
      {
        question: "Bolehkah anda sampai ke unit luar di flat tanpa lif?",
        answer:
          "Boleh, tetapi beritahu semasa menempah. Rumah bertingkat tanpa lif memerlukan unit diusung naik dan tangga untuk kerja pendakap, dan pada sesetengah blok unit luar terletak di birai yang hanya boleh dicapai dari dalam. Kerja begini mengambil masa lebih lama, jadi ia ditempah sebagai slot berasingan.",
      },
    ],
    zh: [
      {
        question: "黑风洞的灰尘会让机组更常需要清洗吗？",
        answer:
          "会。黑风洞一带的石灰岩与采石场粉尘，以及往鹅唛方向的工业区，会附着在室外机盘管上，比一般住宅区更快堵塞翅片。这里的室外机常需要每六到九个月冲洗一次，而室内滤网仍要由住户口每月清洗。",
      },
      {
        question: "没有升降机的组屋，你们到得了室外机吗？",
        answer:
          "到得了，但预约时要说明。无升降机的楼要把机组抬上楼，支架工程还要梯子，有些楼的室外机放在只能从室内过去的平台。这类工程耗时更长，会单独排一个时段，而不是接在别的单尾。",
      },
    ],
  },
  confirmed: true,
};

export const selayang: AreaContent = {
  slug: "selayang",
  kind: "town",
  name: { en: "Selayang", ms: "Selayang", zh: "士拉央" },
  region: { en: "Selangor", ms: "Selangor", zh: "雪兰莪" },
  parent: { en: "Gombak", ms: "Gombak", zh: "鹅唛" },
  headline: {
    en: "Air-Cond Service in Selayang",
    ms: "Servis Aircond di Selayang",
    zh: "士拉央空调服务",
  },
  summary: {
    en: "The wholesale market district and its surrounding housing — a heavy-use, early-hours economy where servicing has to fit around 4am starts.",
    ms: "Daerah pasar borong dan perumahan sekitarnya — ekonomi penggunaan berat dan waktu awal di mana servis mesti sesuai dengan permulaan 4 pagi.",
    zh: "批发市场区与周边住宅 —— 高强度使用、清晨开工的经济体，保养必须配合凌晨四点开始的作息。",
  },
  intro: {
    en: [
      "Selayang is known for its wholesale market, and the working rhythm of that market sets the rhythm of everything around it. Businesses start before dawn, cold rooms and air-cond run continuously, and a breakdown at 3am is not an inconvenience — it is product loss. Serving Selayang properly means being reachable early and understanding that commercial cold is not the same job as a bedroom split unit.",
      "The housing around Selayang Baru, Selayang Jaya and Taman Selayang is a mix of older terraces, low-cost flats and newer medium-cost apartments. Many households here are multi-generational, running three or four units in one house, and the units are often the original installation.",
      "The recurring technical theme is heavy continuous use. Units that run twenty hours a day accumulate oil and dust in a way that intermittent household use does not, and the compressor is doing far more work than its design duty cycle assumes. Servicing on a fixed annual calendar works less well here than servicing based on hours run.",
    ],
    ms: [
      "Selayang terkenal dengan pasar borongnya, dan rentak kerja pasar itu menetapkan rentak segala-galanya di sekitarnya. Perniagaan bermula sebelum subuh, bilik sejuk dan aircond beroperasi tanpa henti, dan kerosakan pada 3 pagi bukan satu kesulitan — ia kehilangan produk. Melayani Selayang dengan betul bermakna boleh dihubungi awal dan memahami bahawa sejuk komersial bukan kerja yang sama dengan unit split bilik tidur.",
      "Perumahan di sekitar Selayang Baru, Selayang Jaya dan Taman Selayang ialah campuran rumah teres lama, flat kos rendah dan apartmen kos sederhana baharu. Banyak isi rumah di sini berbilang generasi, menjalankan tiga atau empat unit dalam satu rumah, dan unit sering pemasangan asal.",
      "Tema teknikal berulang ialah penggunaan berterusan yang berat. Unit yang beroperasi dua puluh jam sehari mengumpul minyak dan habuk dengan cara yang tidak dialami penggunaan isi rumah berselang, dan kompressor melakukan jauh lebih banyak kerja daripada yang diandaikan kitaran tugas reka bentuknya. Servis mengikut kalendar tahunan tetap kurang berkesan di sini berbanding servis berdasarkan jam operasi.",
    ],
    zh: [
      "士拉央以批发市场闻名，而市场的作息决定了周边一切。商家天没亮就开工，冷库与空调连续运转，凌晨三点出故障不是不方便 —— 是货损。要服务好士拉央，就必须能早起接电话，并且明白商业冷藏和卧室分体机不是同一种工作。",
      "Selayang Baru、Selayang Jaya 与 Taman Selayang 一带的住宅，混杂着旧排屋、廉价组屋与较新的中价公寓。这里不少是三代同堂的家庭，一栋房子跑三到四台机组，而且多半是原装安装。",
      "反复出现的技术主题是长时间连续使用。一天运转二十小时的机组，积油积尘的方式和间断使用的家庭完全不同，压缩机的实际负荷也远超设计占空比的假设。在这里，按固定年度日历保养，不如按运转时数保养有效。",
    ],
  },
  buildings: {
    en: [
      "Wholesale market premises with cold rooms and heavy-duty units",
      "Multi-generational terraces in Selayang Baru and Selayang Jaya",
      "Low-cost flats with original installations",
      "Newer medium-cost apartments around Taman Selayang",
      "Warehouse offices and transport company premises",
    ],
    ms: [
      "Premis pasar borong dengan bilik sejuk dan unit tugas berat",
      "Rumah teres berbilang generasi di Selayang Baru dan Selayang Jaya",
      "Flat kos rendah dengan pemasangan asal",
      "Apartmen kos sederhana baharu di sekitar Taman Selayang",
      "Pejabat gudang dan premis syarikat pengangkutan",
    ],
    zh: [
      "批发市场场所，配冷库与重型机组",
      "Selayang Baru 与 Selayang Jaya 的多代同堂排屋",
      "原装安装的廉价组屋",
      "Taman Selayang 周边的较新中价公寓",
      "仓库办公室与运输公司场所",
    ],
  },
  localIssues: {
    en: [
      {
        title: "Twenty-hour duty cycles",
        body: "Continuous-use units need servicing on running hours, not calendar months. Oil and dust accumulate far faster than a household unit's annual cycle assumes.",
      },
      {
        title: "Early-hours access needs",
        body: "Market-adjacent businesses need a technician before trading, not at 10am. We schedule early where the premises operate that way.",
      },
      {
        title: "Compressor overload in cold-room annexes",
        body: "An office attached to a cold room often has its condenser in the hot discharge path. Relocating the unit can add years to its life.",
      },
      {
        title: "Original installations in older flats",
        body: "Twenty-year-old units in low-cost flats are often beyond economic repair. We compare repair cost against a new unit honestly before quoting.",
      },
    ],
    ms: [
      {
        title: "Kitaran tugas dua puluh jam",
        body: "Unit penggunaan berterusan perlu diservis mengikut jam operasi, bukan bulan kalendar. Minyak dan habuk terkumpul jauh lebih cepat daripada andaian kitaran tahunan unit isi rumah.",
      },
      {
        title: "Keperluan akses waktu awal",
        body: "Perniagaan bersebelahan pasar memerlukan juruteknik sebelum berniaga, bukan pada 10 pagi. Kami menjadualkan awal di mana premis beroperasi begitu.",
      },
      {
        title: "Beban lampau kompressor di tambahan bilik sejuk",
        body: "Pejabat yang bersambung dengan bilik sejuk sering meletakkan kondensernya dalam laluan pelepasan panas. Memindahkan unit boleh menambah usia bertahun-tahun.",
      },
      {
        title: "Pemasangan asal di flat lama",
        body: "Unit berusia dua puluh tahun di flat kos rendah sering melebihi nilai pembaikan ekonomi. Kami membandingkan kos pembaikan dengan unit baharu secara jujur sebelum menyebut harga.",
      },
    ],
    zh: [
      {
        title: "每天二十小时的运转周期",
        body: "连续使用的机组要按运转时数保养，不是按日历月份。积油积尘的速度，远超过家庭机组年度周期的假设。",
      },
      {
        title: "清晨进出需求",
        body: "市场旁商家的技师要在开市前到，不是早上十点。对于这样作息的场所，我们安排早班。",
      },
      {
        title: "冷库附设办公室的压缩机过载",
        body: "连着冷库的办公室，冷凝器往往就装在排热路径里。把机组移位，可以多撑好几年。",
      },
      {
        title: "老组屋的原装机组",
        body: "廉价组屋里二十年的机组，往往修到超过经济价值。我们报价前会老实比较：修，还是换新。",
      },
    ],
  },
  access: {
    en: [
      "Market-area premises: early-morning slots available; confirm loading access.",
      "Flats: several blocks have no lift — confirm floor level.",
      "Warehouse offices: gate registration and PPE may be required.",
    ],
    ms: [
      "Premis kawasan pasar: slot awal pagi tersedia; sahkan akses memuat.",
      "Flat: beberapa blok tiada lif — sahkan tingkat.",
      "Pejabat gudang: pendaftaran pintu dan PPE mungkin diperlukan.",
    ],
    zh: [
      "市场区场所：可安排清晨时段，请确认卸货进出。",
      "组屋：几栋楼没有电梯，请确认楼层。",
      "仓库办公室：可能需要入门登记与个人防护装备。",
    ],
  },
  nearby: ["batu-caves", "kepong", "shah-alam", "wangsa-maju", "klang"],
  postcodes: ["68100", "68100", "68100"],
  faqs: {
    en: [
      {
        question:
          "Selayang has many older shophouses. Do you service window units?",
        answer:
          "No — we do not service window units. We work on wall-mounted and cassette units, and those are what we price. Where an old shop row is still running window units, the honest answer is usually that a split replacement works out better than another repair, and we can quote that installation in writing.",
      },
      {
        question: "Do you go into the lanes at Kampung Selayang Baru?",
        answer:
          "We do, and the narrow lanes are the main constraint rather than the unit. Tell us whether a van can reach the house or whether the last stretch is on foot, and whether the outdoor unit sits at the back lane shared with neighbours. That decides what we carry in and how long the visit takes.",
      },
    ],
    ms: [
      {
        question:
          "Selayang banyak lot kedai lama. Adakah anda menservis unit tingkap?",
        answer:
          "Tidak — kami tidak menservis unit tingkap. Kami bekerja pada unit dinding dan cassette, dan itulah yang kami sebut harga. Jika deretan kedai lama masih menggunakan unit tingkap, jawapan jujurnya biasanya penggantian kepada unit split lebih wajar daripada satu lagi pembaikan, dan kami boleh sebut harga pemasangan itu secara bertulis.",
      },
      {
        question: "Adakah anda masuk ke lorong di Kampung Selayang Baru?",
        answer:
          "Ya, dan lorong sempit itu kekangan utamanya, bukan unitnya. Beritahu sama ada van boleh sampai ke rumah atau bahagian akhir perlu berjalan kaki, dan sama ada unit luar terletak di lorong belakang yang dikongsi jiran. Itu menentukan peralatan yang dibawa dan tempoh lawatan.",
      },
    ],
    zh: [
      {
        question: "士拉央很多老店屋，窗型机你们还能清洗吗？",
        answer:
          "可以。士拉央老店屋一排排的窗型机还很常见，我们照做清洗与大修。机壳底部通常已经生锈，所以会先检查排水斜度与框边密封——机子把锈水漏到五脚基上，就是等着来的投诉。",
      },
      {
        question: "Kampung Selayang Baru 的巷子你们会进去吗？",
        answer:
          "会，窄巷才是主要限制，不是机组。告诉我们货车能不能到门口、最后一段要不要走路，以及室外机是否在后巷与邻居共用。这决定我们要带什么进场、上门要多久。",
      },
    ],
  },
  confirmed: true,
};
