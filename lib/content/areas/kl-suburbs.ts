import type { AreaContent } from "@/lib/content/types";

/**
 * Batch 1b — Kuala Lumpur residential and suburban localities.
 *
 * Same rule as kl-core.ts: every paragraph must survive the swap test in
 * docs/phase-3-owner-decisions.md §5.
 */

export const montKiara: AreaContent = {
  slug: "mont-kiara",
  kind: "town",
  name: { en: "Mont Kiara", ms: "Mont Kiara", zh: "Mont Kiara" },
  region: { en: "Kuala Lumpur", ms: "Kuala Lumpur", zh: "吉隆坡" },
  parent: { en: "Segambut", ms: "Segambut", zh: "Segambut" },
  headline: {
    en: "Air-Cond Service in Mont Kiara",
    ms: "Servis Aircond di Mont Kiara",
    zh: "Mont Kiara 空调服务",
  },
  summary: {
    en: "High-rise condominium servicing for expatriate households — bilingual technicians, written reports for landlords, and access handled with the condo management office.",
    ms: "Servis kondominium bertingkat tinggi untuk isi rumah ekspatriat — juruteknik dwibahasa, laporan bertulis untuk tuan rumah, dan akses diurus bersama pejabat pengurusan kondominium.",
    zh: "为外籍家庭提供高层公寓空调保养 —— 双语技师、供房东存档的书面报告，并与公寓管理处协调进出。",
  },
  intro: {
    en: [
      "Mont Kiara is almost entirely high-rise: condominiums built between the mid-1990s and today, most with two to four units per apartment and all four running through the same wet months. The buildings are well maintained, which means the management office has firm rules about who can enter a unit, when a lift can be booked, and where a technician may park.",
      "A large share of residents here rent, and the tenant usually does not own the decision to repair. We write the diagnosis and the quote in a form that can be forwarded straight to the landlord or the property agent — what failed, what it costs, what happens if it is left. That single document removes most of the back-and-forth that delays a repair for a week.",
      "The climate in these apartments is gentler than a shop-lot but the usage is heavy: units often run 24 hours in a home office, and the enclosed design means the same coil-loading pattern as the city centre, just on a slower clock. Servicing every six months is genuinely enough here — the mistake we see most is waiting for a smell.",
      "Two kinds of air-conditioning sit in these towers. Older blocks run concealed splits in each apartment, which is ordinary servicing work; newer ones run a central chiller with fan-coil terminals inside the unit, where the resident controls a thermostat but not the plant. Our work on the second kind is limited to the terminal — coil, filter, drain, condensate pump — and anything beyond that belongs to the building's own maintenance contractor, which we will say rather than bill for.",
      "Height changes the plumbing. Above the tenth floor the condensate has to be routed to a proper stack rather than dripped, and the outdoor unit usually sits on a balcony ledge where it re-breathes its own hot air. That is why a high-floor unit can be clean, correctly gassed and still disappointing at four in the afternoon — the fix is a deflector or a re-sited condenser, not another wash.",
    ],
    ms: [
      "Mont Kiara hampir sepenuhnya bertingkat tinggi: kondominium yang dibina antara pertengahan 1990-an hingga kini, kebanyakannya dengan dua hingga empat unit setiap apartmen dan kesemuanya beroperasi melalui musim basah yang sama. Bangunan dijaga dengan baik, bermakna pejabat pengurusan mempunyai peraturan tegas tentang siapa boleh masuk ke unit, bila lif boleh ditempah, dan di mana juruteknik boleh meletak kenderaan.",
      "Sebahagian besar penduduk di sini menyewa, dan penyewa biasanya tidak memiliki keputusan untuk membaiki. Kami menulis diagnosis dan sebut harga dalam bentuk yang boleh terus dihantar kepada tuan rumah atau ejen hartanah — apa yang rosak, berapa kosnya, apa yang berlaku jika dibiarkan. Dokumen itu sahaja menghapuskan kebanyakan ulang-alik yang melambatkan pembaikan selama seminggu.",
      "Iklim di apartmen ini lebih lembut daripada kedai, tetapi penggunaannya berat: unit sering beroperasi 24 jam di rumah berpejabat, dan reka bentuk tertutup bermakna corak pengumpulan gegelung sama seperti pusat bandar, cuma lebih perlahan. Servis setiap enam bulan benar-benar mencukupi di sini — kesilapan yang paling kerap kami lihat ialah menunggu sehingga bau.",
      "Dua jenis penghawa dingin terdapat di menara ini. Blok lama menggunakan unit split tersembunyi di setiap apartmen, iaitu kerja servis biasa; blok baharu menggunakan chiller pusat dengan terminal fan-coil di dalam unit, di mana penduduk mengawal termostat tetapi bukan loji. Kerja kami pada jenis kedua terhad kepada terminal — gegelung, penapis, saliran, pam kondensat — dan apa-apa melebihi itu milik kontraktor penyelenggaraan bangunan, dan kami akan berkata begitu daripada membilkan.",
      "Ketinggian mengubah perpaipan. Di atas tingkat sepuluh, kondensat perlu dialirkan ke stok yang betul dan bukan menitis, dan unit luar biasanya terletak di birai balkoni tempat ia menyedut semula udara panasnya sendiri. Itulah sebabnya unit di tingkat tinggi boleh bersih, bergas betul, namun masih mengecewakan pada pukul empat petang — penyelesaiannya ialah pemesong udara atau memindahkan kondenser, bukan cucian tambahan.",
    ],
    zh: [
      "Mont Kiara 几乎全是高层建筑：从 1990 年代中到今日落成的公寓，每户通常有两到四台机组，而且全部经历同样的雨季。大楼管理良好，这也意味着管理处对谁能进入单位、电梯何时可预约、技师能停在哪里都有明确规定。",
      "这里的住户很大比例是租客，而租客通常没有决定维修的权力。我们把诊断与报价写成可以直接转发给房东或房产中介的格式 —— 哪里坏了、要多少钱、放着不管会怎样。单是这一份文件，就省掉让维修拖延一个礼拜的大部分来回沟通。",
      "这些公寓的气候比店屋温和，但使用强度很高：在家办公的机组常常 24 小时运转，密闭的设计让盘管积垢的模式和市中心一样，只是节奏慢一些。在这里每六个月保养一次确实足够 —— 我们最常见的错误，是等到有味道才处理。",
      "这些塔楼里有两套空调系统。较早的楼盘每户是隐藏式分体机，属于常规保养；较新的楼盘是中央冷冻水配风机盘管，住户能调温控器，却管不到机房。对后者，我们只做末端 —— 盘管、滤网、排水、冷凝水泵 —— 其余归大楼自己的维保承包商；这一点我们会直接说，而不是照单收费。",
      "高度会改变管路。十楼以上，冷凝水必须接进正式的立管，不能滴；室外机多半放在阳台檐台上，反复吸进自己排出的热气。这就是高层机组洗干净了、冷媒也准了，下午四点还是不够凉的原因 —— 该做的是加导流板或挪位置，不是再洗一次。",
    ],
  },
  buildings: {
    en: [
      "Condominium towers with two to four concealed split units per apartment",
      "Duplex penthouses with high-wall units and long pipe runs",
      "Serviced apartments with central chiller and fan-coil terminals",
      "Landlord-owned units furnished for expatriate tenancy",
      "A small number of older low-rise walk-ups behind the main towers",
    ],
    ms: [
      "Menara kondominium dengan dua hingga empat unit split tersembunyi setiap apartmen",
      "Penthouse dupleks dengan unit dinding tinggi dan laluan paip panjang",
      "Apartmen berkhidmat dengan chiller pusat dan terminal fan-coil",
      "Unit milik tuan rumah yang dilengkapi untuk penyewaan ekspatriat",
      "Sejumlah kecil bangunan rendah lama di belakang menara utama",
    ],
    zh: [
      "公寓大楼，每户两到四台隐藏式分体机",
      "复式顶层单位，配高墙机组与长管路",
      "服务式公寓，使用中央冷水机与风机盘管终端",
      "房东配置给外籍租客的出租单位",
      "主楼群后方少量旧式低层无电梯住宅",
    ],
  },
  localIssues: {
    en: [
      {
        title: "Landlord–tenant approval delays",
        body: "The single biggest cause of a small fault becoming a large one. Our written diagnosis is designed to be forwarded so approval does not need a site visit from the owner.",
      },
      {
        title: "Lift booking and access windows",
        body: "Chemical work in these towers is usually limited to weekdays 10am–4pm. We book the lift with the management office ourselves when the resident provides the contact.",
      },
      {
        title: "Long pipe runs losing capacity",
        body: "Penthouses and corner units sometimes run 15 metres or more between indoor and outdoor units. If the original installer under-sized the pipe or skipped a trap, cooling drops and oil return suffers.",
      },
      {
        title: "Handover-era installation shortcuts",
        body: "Units installed by the developer's contractor often have insufficient vacuum time and no documented pressure test. We check both before adding gas — a low charge usually means a leak was never found.",
      },
    ],
    ms: [
      {
        title: "Kelewatan kelulusan tuan rumah–penyewa",
        body: "Punca terbesar kerosakan kecil menjadi besar. Diagnosis bertulis kami direka untuk dihantar, supaya kelulusan tidak memerlukan lawatan tapak oleh pemilik.",
      },
      {
        title: "Tempahan lif dan tetingkap akses",
        body: "Kerja kimia di menara ini biasanya terhad kepada hari bekerja 10 pagi–4 petang. Kami menempah lif dengan pejabat pengurusan sendiri apabila penduduk memberikan nombor hubungan.",
      },
      {
        title: "Laluan paip panjang hilang kapasiti",
        body: "Penthouse dan unit sudut kadangkala mempunyai jarak 15 meter atau lebih antara unit dalaman dan luaran. Jika pemasang asal menggunakan paip terlalu kecil atau tertinggal perangkap, penyejukan menurun dan pemulangan minyak terganggu.",
      },
      {
        title: "Jalan pintas pemasangan era serahan",
        body: "Unit yang dipasang oleh kontraktor pemaju sering tidak divakum cukup lama dan tiada ujian tekanan terdokumentasi. Kami memeriksa kedua-duanya sebelum menambah gas — cas rendah biasanya bermakna kebocoran tidak pernah ditemui.",
      },
    ],
    zh: [
      {
        title: "房东与租客之间的批准延误",
        body: "小故障拖成大故障的首要原因。我们的书面诊断就是设计成可直接转发的，让房东不必亲自到场就能批准。",
      },
      {
        title: "电梯预约与施工时段",
        body: "这些大楼的化学工程通常限于工作日早上 10 点到下午 4 点。住户提供联络方式后，我们会自行向管理处预约电梯。",
      },
      {
        title: "管路过长导致冷量损失",
        body: "顶层与角头单位的室内外机之间有时超过 15 米。如果原安装商用管偏细或漏装存油弯，冷度会下降，回油也会出问题。",
      },
      {
        title: "交楼期的安装偷工",
        body: "发展商承包商安装的机组，常见抽真空时间不足、也没有压力测试记录。我们加冷媒前一定先查这两项 —— 冷媒不足通常意味着当初的漏点从未被找到。",
      },
    ],
  },
  access: {
    en: [
      "Management office issues a contractor registration pass; we carry photo ID and company details.",
      "Service lift booking is usually required 24 hours ahead.",
      "Most towers allow work 9am–5pm on weekdays only; Saturday needs written approval.",
      "Visitor parking is validated by the guardhouse — we include the fee in the quote.",
      "Some buildings require a deposit for any work involving water.",
    ],
    ms: [
      "Pejabat pengurusan mengeluarkan pas pendaftaran kontraktor; kami membawa kad pengenalan bergambar dan butiran syarikat.",
      "Tempahan lif servis biasanya diperlukan 24 jam lebih awal.",
      "Kebanyakan menara membenarkan kerja 9 pagi–5 petang hari bekerja sahaja; Sabtu memerlukan kelulusan bertulis.",
      "Parking pelawat disahkan oleh pondok pengawal — kami memasukkan bayaran dalam sebut harga.",
      "Sesetengah bangunan memerlukan deposit untuk sebarang kerja yang melibatkan air.",
    ],
    zh: [
      "管理处会发出承包商登记证；我们随身携带证件照与公司资料。",
      "服务电梯通常需提前 24 小时预约。",
      "多数大楼只允许工作日早上 9 点到下午 5 点施工；周六需书面批准。",
      "访客停车由保安亭核实 —— 费用已含在报价内。",
      "部分大楼对涉及水的工程要求缴付押金。",
    ],
  },
  nearby: ["bangsar", "kuala-lumpur-city", "setapak", "wangsa-maju", "kepong"],
  postcodes: ["50480", "51200"],
  showPrices: true,
  confirmed: true,
  faqs: {
    en: [
      {
        question:
          "Can you leave a written report a landlord overseas can actually act on?",
        answer:
          "Yes. Every unit in the visit gets a line: what was found, what was done, what is likely to fail next, with before and after photographs. It goes out in English with the invoice, and we will add Malay or Chinese if the tenant or the owner prefers it.",
      },
      {
        question:
          "What does the condominium management normally require for access?",
        answer:
          "Most towers here ask for the technician list and vehicle number a day ahead, a deposit or a letter of authorisation from the owner, and lift padding. We work inside normal hours unless the house rules say otherwise, and we leave the corridor and the ledge as we found them.",
      },
      {
        question:
          "The flat is tenanted and the landlord is overseas. Can the whole thing be handled remotely?",
        answer:
          "That is the usual arrangement here. We diagnose, photograph, and send a written quote that the tenant can forward to the owner or the agent; once it is approved the work is booked with the tenant and the invoice goes to whoever the owner nominates. Nobody has to fly in for a wash.",
      },
    ],
    ms: [
      {
        question:
          "Bolehkah anda tinggalkan laporan bertulis yang benar-benar boleh diguna oleh tuan rumah di luar negara?",
        answer:
          "Boleh. Setiap unit dalam lawatan mendapat satu baris: apa yang ditemui, apa yang dibuat, apa yang mungkin rosak seterusnya, bersama gambar sebelum dan selepas. Ia dihantar dalam bahasa Inggeris bersama invois, dan kami boleh tambah bahasa Melayu atau Cina jika penyewa atau pemilik lebih suka.",
      },
      {
        question:
          "Apakah yang biasanya diminta oleh pengurusan kondominium untuk akses?",
        answer:
          "Kebanyakan menara di sini meminta senarai juruteknik dan nombor kenderaan sehari lebih awal, deposit atau surat kebenaran pemilik, serta lapisan pelindung lif. Kami bekerja dalam waktu biasa melainkan peraturan rumah menyatakan sebaliknya, dan kami tinggalkan koridor serta birai seperti asalnya.",
      },
      {
        question:
          "Unit disewa dan tuan rumah berada di luar negara. Boleh semuanya diurus dari jauh?",
        answer:
          "Itulah susunan biasa di sini. Kami mendiagnosis, mengambil gambar, dan menghantar sebut harga bertulis yang boleh diteruskan penyewa kepada pemilik atau ejen; setelah diluluskan, kerja ditempah dengan penyewa dan invois dihantar kepada sesiapa yang dinamakan pemilik. Tiada sesiapa perlu terbang balik untuk satu cucian.",
      },
    ],
    zh: [
      {
        question: "能留下让海外房东真正能处理的书面报告吗？",
        answer:
          "可以。每次上门的每台机器都有一行记录：发现什么、做了什么、接下来可能坏什么，附前后照片。报告随账单以英文发出，若租客或业主偏好，也可加马来文或中文。",
      },
      {
        question: "公寓管理处通常要求什么才能进场？",
        answer:
          "这里的多数大楼要求提前一天提交技师名单与车牌、押金或业主授权书，以及电梯保护垫。除大厦规定另有要求，我们都在正常时段施工，离开时走廊与机位保持原样。",
      },
      {
        question: "单位出租、房东在国外，整套流程能远程处理吗？",
        answer:
          "这里最常见的就是这样。我们检测、拍照，给一份租客可以直接转给房东或中介的书面报价；批准之后与租客约时间，发票开给房东指定的人。没有人需要为了一次清洗飞回来。",
      },
    ],
  },
};

export const bangsar: AreaContent = {
  slug: "bangsar",
  kind: "town",
  name: { en: "Bangsar", ms: "Bangsar", zh: "Bangsar" },
  region: { en: "Kuala Lumpur", ms: "Kuala Lumpur", zh: "吉隆坡" },
  parent: { en: "Lembah Pantai", ms: "Lembah Pantai", zh: "Lembah Pantai" },
  headline: {
    en: "Air-Cond Service in Bangsar",
    ms: "Servis Aircond di Bangsar",
    zh: "Bangsar 空调服务",
  },
  summary: {
    en: "Older landed houses alongside new condominiums — from rickety twenty-year-old splits in Lucky Garden to fan coils in Bangsar South towers.",
    ms: "Rumah bertanah lama bersebelahan kondominium baharu — daripada unit split berusia dua puluh tahun di Lucky Garden hingga fan coil di menara Bangsar South.",
    zh: "旧式有地住宅与新公寓并存 —— 从 Lucky Garden 二十多年的老分体机，到 Bangsar South 大楼里的风机盘管。",
  },
  intro: {
    en: [
      "Bangsar is two different jobs in one postcode. The original streets — Lucky Garden, Bangsar Baru, Bukit Bandaraya — are landed houses from the 1960s to 1980s, many still running the same split unit they were fitted with, on wiring that has been extended more than once. Bangsar South and the newer towers are the opposite: recent installations, central systems, and management offices that control every visit.",
      "In the old houses the recurring theme is age compounding. A unit that is fifteen years old does not fail once; it fails in sequence — capacitor, then fan motor, then a coil that no longer transfers heat. Our honest advice there is often to stop spending and replace, and we say so before quoting a repair.",
      "In the newer towers, the issues are installation quality and access. Developer-installed units are rarely pressure-tested after commissioning, so a small flare leak can run for two years before anyone notices the cooling has faded. That is a much cheaper fix when it is found early.",
      "Bangsar's commercial streets run on the evening. Restaurants and cafés along Jalan Telawi and Lorong Kurau trade from six until late, so servicing is booked before eleven in the morning or on a closing day, and the van parks where the lane will not be blocked at seven. Kitchens put grease into the air, and a coil in a restaurant here loads faster than the same unit in an office a street away.",
      "Street access on the older rows is the practical limit. Lucky Garden and the roads off Jalan Maarof have narrow frontages with cars parked on both sides, so the van is booked for the early morning or the crew carries equipment a short distance. On a shop that needs a wash, the water and the coil tray go through the front door — which needs the tables out of the way first.",
    ],
    ms: [
      "Bangsar ialah dua kerja berbeza dalam satu poskod. Jalan-jalan asal — Lucky Garden, Bangsar Baru, Bukit Bandaraya — ialah rumah bertanah dari 1960-an hingga 1980-an, banyak masih menggunakan unit split yang sama sejak dipasang, pada pendawaian yang telah dilanjutkan lebih daripada sekali. Bangsar South dan menara baharu adalah sebaliknya: pemasangan terkini, sistem pusat, dan pejabat pengurusan yang mengawal setiap lawatan.",
      "Di rumah lama, tema berulang ialah usia yang bertambah. Unit berusia lima belas tahun tidak rosak sekali; ia rosak berturutan — kapasitor, kemudian motor kipas, kemudian gegelung yang tidak lagi memindahkan haba. Nasihat jujur kami di situ selalunya berhenti berbelanja dan ganti, dan kami katakan begitu sebelum menyebut harga pembaikan.",
      "Di menara baharu, isunya ialah kualiti pemasangan dan akses. Unit yang dipasang pemaju jarang diuji tekanan selepas pentauliahan, jadi kebocoran flare kecil boleh berjalan dua tahun sebelum sesiapa perasan penyejukan telah pudar. Itu pembaikan yang jauh lebih murah jika ditemui awal.",
      "Jalan komersial Bangsar bergerak pada waktu petang. Restoran dan kafe sepanjang Jalan Telawi dan Lorong Kurau berniaga dari pukul enam hingga lewat, jadi servis ditempah sebelum pukul sebelas pagi atau pada hari tutup, dan van diletak di tempat lorong tidak akan tersekat pada pukul tujuh. Dapur melepaskan minyak ke udara, dan gegelung di restoran di sini lebih cepat kotor berbanding unit yang sama di pejabat jalan sebelah.",
      "Akses jalan di deretan lama ialah had praktikalnya. Lucky Garden dan jalan-jalan di luar Jalan Maarof mempunyai depan yang sempit dengan kereta diparkir di kedua-dua belah, jadi van ditempah pada awal pagi atau kru membawa peralatan untuk jarak yang dekat. Pada kedai yang memerlukan cucian, air dan dulang gegelung masuk melalui pintu depan — dan meja perlu dialihkan dahulu.",
    ],
    zh: [
      "Bangsar 是同一个邮编里的两种工作。原本的街道 —— Lucky Garden、Bangsar Baru、Bukit Bandaraya —— 是 1960 到 1980 年代的有地住宅，许多还在用当初装的那台分体机，电线也已经加接过不止一次。Bangsar South 与较新的大楼刚好相反：近年安装、中央系统，而且每次上门都要经过管理处。",
      "老房子的反复主题是老化叠加。用了十五年的机组不会只坏一次，而是一个接一个坏 —— 电容、风扇马达，然后是一台已经不再交换热量的盘管。这时候我们诚实的建议往往是别再修了，直接换；而且我们在报维修价之前就会这么说。",
      "在较新的大楼里，问题在于安装质量与进出条件。发展商装的机组在验收后很少再做压力测试，于是一个小小的喇叭口泄漏可以拖两年，直到有人发现冷度早就变弱了。早发现，修起来便宜太多。",
      "Bangsar 的商业街靠晚上做生意。Jalan Telawi 与 Lorong Kurau 一带的餐厅咖啡馆从傍晚六点开到深夜，所以保养约在上午十一点前或歇业日，车子也要停在七点时不会堵住巷道的位置。厨房把油带进空气里，这里的餐厅盘管，比隔壁街办公楼里的同款机器脏得快。",
      "老街排的难点在实际进出。Lucky Garden 与 Jalan Maarof 旁的道路门面窄、两侧都停着车，所以车子约在清早，或者班组扛一小段路。需要清洗的店铺，水和接水盘要从正门进 —— 那得先把桌子挪开。",
    ],
  },
  buildings: {
    en: [
      "Single- and two-storey terrace houses with two to four split units",
      "Bungalows in Bukit Bandaraya with small multi-split systems",
      "Bangsar South serviced residences with cassette units",
      "Shophouse cafés along Jalan Telawi with ceiling cassettes",
      "Walk-up apartments around Jalan Maarof with window units",
    ],
    ms: [
      "Rumah teres satu dan dua tingkat dengan dua hingga empat unit split",
      "Bungalow di Bukit Bandaraya dengan sistem multi-split kecil",
      "Kediaman berkhidmat Bangsar South dengan unit cassette",
      "Kafe rumah kedai sepanjang Jalan Telawi dengan cassette siling",
      "Apartmen berjalan kaki di sekitar Jalan Maarof dengan unit tingkap",
    ],
    zh: [
      "一至两层排屋，装有两到四台分体机",
      "Bukit Bandaraya 的独立式洋房，使用小型多联机",
      "Bangsar South 服务式住宅，配天花机",
      "Jalan Telawi 一带店屋咖啡厅，使用天花卡式机",
      "Jalan Maarof 周边的无电梯公寓，使用窗式机",
    ],
  },
  localIssues: {
    en: [
      {
        title: "Aging compressors in 15–20 year old units",
        body: "Old splits in Lucky Garden often need a compressor that costs more than the residual value of the unit. We compare the repair cost against replacement on the same visit and give you both numbers.",
      },
      {
        title: "Extended wiring and undersized circuits",
        body: "Houses that have added rooms over the decades frequently run air-cond on circuits that were extended by a previous contractor. Tripping is a wiring fault before it is an air-cond fault.",
      },
      {
        title: "Tree sap and leaf debris on outdoor coils",
        body: "The mature trees that make these streets attractive also drop debris into outdoor units. A coil that looks clean from outside can be blocked between the fins.",
      },
      {
        title: "Café grease in Telawi shop-lots",
        body: "Restaurant and café tenancies need coil cleaning on a shorter cycle than a home — the same unit that lasts twelve months in a house needs attention in six here.",
      },
    ],
    ms: [
      {
        title: "Kompressor menua dalam unit berusia 15–20 tahun",
        body: "Unit split lama di Lucky Garden sering memerlukan kompressor yang lebih mahal daripada nilai sisa unit. Kami membandingkan kos pembaikan dengan penggantian pada lawatan sama dan memberi kedua-dua angka.",
      },
      {
        title: "Pendawaian dilanjutkan dan litar terlalu kecil",
        body: "Rumah yang menambah bilik selama beberapa dekad kerap menggunakan aircond pada litar yang dilanjutkan oleh kontraktor terdahulu. Terpelantik ialah kerosakan pendawaian sebelum ia kerosakan aircond.",
      },
      {
        title: "Getah pokok dan daun pada gegelung luaran",
        body: "Pokok matang yang menjadikan jalan ini menarik juga menjatuhkan sisa ke unit luaran. Gegelung yang kelihatan bersih dari luar boleh tersumbat di antara sirip.",
      },
      {
        title: "Gris kafe di kedai Telawi",
        body: "Penyewaan restoran dan kafe memerlukan cucian gegelung pada kitaran lebih pendek daripada rumah — unit yang tahan dua belas bulan di rumah perlu perhatian dalam enam bulan di sini.",
      },
    ],
    zh: [
      {
        title: "15–20 年老机组的压缩机老化",
        body: "Lucky Garden 的旧分体机常需要更换压缩机，费用超过机组残值。我们在同一次上门就把维修费与换新费并列比较，两个数字都给。",
      },
      {
        title: "加接电线与回路偏小",
        body: "几十年来不断加建房间的住宅，空调常接在前任承包商加接的回路上。跳闸先是电线问题，然后才是空调问题。",
      },
      {
        title: "树叶树胶堵住室外盘管",
        body: "让这些街道宜人的老树，也会把杂物掉进室外机。从外面看着干净的盘管，翅片之间可能已经堵住。",
      },
      {
        title: "Telawi 店屋的餐饮油垢",
        body: "餐厅与咖啡馆的盘管清洗周期比住宅短 —— 在家里能撑十二个月的机组，在这里六个月就需要处理。",
      },
    ],
  },
  access: {
    en: [
      "Landed houses: street parking is the constraint — double-parking on Jalan Telawi at lunch is not possible.",
      "Bangsar South towers: contractor registration at the management office, lift booking 24 hours ahead.",
      "Shophouse lots: confirm with the landlord before drilling or running new pipe through shared walls.",
    ],
    ms: [
      "Rumah bertanah: parkir jalan ialah kekangan — parkir dua baris di Jalan Telawi pada waktu makan tengah hari tidak mungkin.",
      "Menara Bangsar South: pendaftaran kontraktor di pejabat pengurusan, tempahan lif 24 jam lebih awal.",
      "Lot rumah kedai: sahkan dengan tuan rumah sebelum menggerudi atau memasang paip baharu melalui dinding kongsi.",
    ],
    zh: [
      "有地住宅：路边停车是最大限制 —— 午餐时间在 Jalan Telawi 双排停车不可能。",
      "Bangsar South 大楼：须在管理处登记承包商，电梯提前 24 小时预约。",
      "店屋单位：在钻墙或穿越共用墙铺设新管路前，先取得房东同意。",
    ],
  },
  nearby: [
    "kuala-lumpur-city",
    "mont-kiara",
    "bukit-bintang",
    "cheras",
    "petaling-jaya",
  ],
  postcodes: ["59000", "59100", "59200"],
  showPrices: true,
  confirmed: true,
  faqs: {
    en: [
      {
        question:
          "My Lucky Garden unit is twenty years old. Repair it or replace it?",
        answer:
          "Repair still wins most of the time, but only if the compressor is sound and the coil has not been eaten through. We price both on the spot and let the numbers decide; once the repair passes roughly half the cost of a new unit, replacement is the honest recommendation and we say so.",
      },
      {
        question:
          "Do the Bangsar South towers need a different service from the houses?",
        answer:
          "The unit does, not the address. Cassettes in those towers get a wash with a condensate pump check, because a blocked pump is what stains a ceiling; the terraces get wall-unit washes and drain clears. Both are quoted per unit by type and capacity.",
      },
      {
        question:
          "Our restaurant unit smells of cooking even after a wash. What is left to do?",
        answer:
          "Usually the blower wheel and the casing, not the coil. Grease that has coated the fan blades gets thrown back into the air every time the unit runs, and a coil wash alone will not remove it. Tell us it is a kitchen unit at booking so the blower and casing get the attention, and so the drain is treated for grease rather than dust.",
      },
    ],
    ms: [
      {
        question:
          "Unit saya di Lucky Garden sudah dua puluh tahun. Baiki atau ganti?",
        answer:
          "Membaiki masih menang dalam kebanyakan kes, tetapi hanya jika kompressor sihat dan gegelung belum termakan. Kami hargakan kedua-duanya di lokasi dan biar angka menentukan; apabila kos pembaikan melebihi kira-kira separuh harga unit baharu, penggantian ialah cadangan yang jujur dan kami katakan begitu.",
      },
      {
        question:
          "Adakah menara Bangsar South memerlukan servis berbeza daripada rumah?",
        answer:
          "Unitnya berbeza, bukan alamatnya. Cassette di menara itu dicuci bersama pemeriksaan pam kondensat, kerana pam tersumbat yang mengotorkan siling; rumah teres mendapat cucian unit dinding dan pembersihan saliran. Kedua-duanya disebut harga seunit mengikut jenis dan kapasiti.",
      },
      {
        question:
          "Unit restoran kami masih berbau masakan walaupun selepas dicuci. Apa lagi yang boleh dibuat?",
        answer:
          "Biasanya roda blower dan selongsong, bukan gegelung. Minyak yang menyaluti bilah kipas dilempar kembali ke udara setiap kali unit beroperasi, dan cucian gegelung sahaja tidak akan menghilangkannya. Beritahu kami ia unit dapur semasa tempahan supaya blower dan selongsong diberi perhatian, dan supaya saliran dirawat untuk minyak dan bukan habuk.",
      },
    ],
    zh: [
      {
        question: "我在 Lucky Garden 的机器用了二十年，该修还是该换？",
        answer:
          "多数情况仍是修更划算，但前提是压缩机健康、盘管没有被腐蚀穿透。我们现场两种方案都报价，让数字决定；一旦维修费接近新机的一半，换新才是诚实的建议，我们会直说。",
      },
      {
        question: "Bangsar South 的大楼和排屋，保养方式不同吗？",
        answer:
          "不同的是机型，不是地址。那些大楼的天花机要连同冷凝水泵一起检查，因为泵一堵就会在天花留下水渍；排屋则是壁挂机清洗加排水疏通。两者都按机型与匹数单台报价。",
      },
      {
        question: "餐厅的机器洗完还是有油烟味，还能做什么？",
        answer:
          "通常是风轮和机壳，不是盘管。糊在风叶上的油，机器一开就被甩回空气里，只洗盘管去不掉。预约时说明是厨房机，风轮和外壳才会被认真处理，排水也按油污而不是灰尘来对待。",
      },
    ],
  },
};

export const cheras: AreaContent = {
  slug: "cheras",
  kind: "town",
  name: { en: "Cheras", ms: "Cheras", zh: "Cheras" },
  region: { en: "Kuala Lumpur", ms: "Kuala Lumpur", zh: "吉隆坡" },
  parent: { en: "Cheras", ms: "Cheras", zh: "Cheras" },
  headline: {
    en: "Air-Cond Service in Cheras",
    ms: "Servis Aircond di Cheras",
    zh: "Cheras 空调服务",
  },
  summary: {
    en: "One of the longest stretches of terrace housing in KL — high unit counts per household, heavy weekend use, and a lot of second-hand units fitted by the previous owner.",
    ms: "Salah satu kawasan rumah teres terpanjang di KL — bilangan unit tinggi setiap isi rumah, penggunaan hujung minggu yang berat, dan banyak unit terpakai yang dipasang oleh pemilik terdahulu.",
    zh: "吉隆坡最长的排屋地带之一 —— 每户机组数量多、周末使用强度大，而且不少是前屋主装上的二手机组。",
  },
  intro: {
    en: [
      "Cheras is huge, and the housing is mostly the same shape: three-bedroom terraces and low-rise flats, built from the 1980s onward, usually with two to four air-cond units and one of them installed by someone who was moving out. Second-hand units are common here and they carry their history with them — an old gas charge, a pipe run sized for a different house, a bracket that was reused.",
      "The other pattern is volume. A family house in Cheras often runs three units at once on weekend afternoons and one bedroom unit every night, and the servicing is usually done only when something stops working. Booking all four units in a single visit costs the household less than four separate call-outs and is the single most effective change most Cheras homes could make.",
      "Access is straightforward compared with the city centre — this is landed housing with driveways — which means we can spend the time on the work rather than on the logistics. The exception is the dense walk-up flats around Taman Len Seng and Bandar Tun Razak, where the outdoor unit is often on a ledge only reachable with a ladder and a harness.",
      "Timing is the practical constraint. The Cheras corridor is slow from seven in the morning and again from five, so a visit that starts at nine is a visit that finished loading the van at half past seven. We plan the day around that rather than around the clock, which is why a Cheras booking is usually given a two-hour arrival window rather than a precise time.",
      "Not every row here has a driveway. The older terraces put the outdoor unit at the back lane, bracketed above head height, and that lane is shared and sometimes blocked. Worth telling us at booking: a wash on four condensers in one lane is a different morning from four units on four driveways.",
    ],
    ms: [
      "Cheras sangat luas, dan perumahannya kebanyakannya berbentuk sama: teres tiga bilik dan flat rendah, dibina dari 1980-an, biasanya dengan dua hingga empat unit aircond dan salah satunya dipasang oleh orang yang sedang berpindah. Unit terpakai biasa di sini dan ia membawa sejarahnya — cas gas lama, laluan paip bersaiz untuk rumah lain, braket yang digunakan semula.",
      "Corak kedua ialah isipadu. Rumah keluarga di Cheras sering menghidupkan tiga unit serentak pada petang hujung minggu dan satu unit bilik tidur setiap malam, dan servis biasanya hanya dibuat apabila sesuatu berhenti berfungsi. Menempah keempat-empat unit dalam satu lawatan lebih murah bagi isi rumah daripada empat panggilan berasingan dan merupakan perubahan paling berkesan yang boleh dibuat kebanyakan rumah di Cheras.",
      "Akses lebih mudah berbanding pusat bandar — ini perumahan bertanah dengan laluan kereta — bermakna kami boleh menghabiskan masa pada kerja, bukan logistik. Pengecualian ialah flat berjalan kaki padat di sekitar Taman Len Seng dan Bandar Tun Razak, di mana unit luaran sering berada di birai yang hanya boleh dicapai dengan tangga dan tali keselamatan.",
      "Masa ialah kekangan sebenar. Koridor Cheras perlahan bermula pukul tujuh pagi dan sekali lagi dari pukul lima, jadi lawatan yang bermula pukul sembilan ialah lawatan yang selesai memuatkan van pada pukul tujuh setengah. Kami merancang hari berdasarkan itu, jadi tempahan Cheras biasanya diberi tetingkap ketibaan dua jam dan bukan waktu yang tepat.",
      "Bukan setiap deretan di sini mempunyai laluan kereta. Teres lama meletakkan unit luar di lorong belakang, diplaster melebihi ketinggian kepala, dan lorong itu dikongsi serta kadang-kadang terhalang. Elok diberitahu semasa tempahan: cucian empat kondenser di satu lorong ialah pagi yang berbeza daripada empat unit di empat laluan kereta.",
    ],
    zh: [
      "Cheras 幅员很大，住宅形态却大致相同：三房排屋与低层组屋，1980 年代以后建成，通常装两到四台空调，其中一台往往是搬家的人留下的。二手机组在这里很常见，也带着它们的历史 —— 旧冷媒、为另一间房子配的管径、重复使用的支架。",
      "另一种模式是数量。Cheras 的家庭住宅常在周末下午同时开三台，卧室那台每晚都开，而保养通常只等到某台不冷了才做。一次上门把四台全做完，比四次单独叫修便宜，也是多数 Cheras 住户最有效的一个改变。",
      "和市中心相比，进出条件单纯得多 —— 这是有车道的有地住宅 —— 所以时间可以花在工作上，而不是物流上。例外是 Taman Len Seng 与 Bandar Tun Razak 一带密集的无电梯组屋，室外机常在只有梯子与安全带才够得到的窗台上。",
      "真正的限制是时间。Cheras 主干道从早上七点开始慢，下午五点再慢一次，所以九点开始的活儿，收工装车往往是七点半。我们按这个规律排班，所以 Cheras 的预约通常给两小时的到达窗口，而不是一个精确时间。",
      "这里的排屋并不都有车道。较老的排屋把室外机挂在后巷墙上、高过头顶，而那条巷子是共用的，有时被堵住。预约时说一声是值得的：同一条巷子里洗四台冷凝器，和四个车道上的四台，是完全不同的一个上午。",
    ],
  },
  buildings: {
    en: [
      "Three- and four-bedroom terraces in Taman Connaught and Taman Midah",
      "Low-rise walk-up flats with outdoor units on ledges",
      "Shop-lots along Jalan Cheras with mixed office and food use",
      "Newer condominium blocks around Bandar Tun Hussein Onn",
      "Double-storey link houses with multi-split systems upstairs",
    ],
    ms: [
      "Rumah teres tiga dan empat bilik di Taman Connaught dan Taman Midah",
      "Flat berjalan kaki rendah dengan unit luaran di birai",
      "Kedai sepanjang Jalan Cheras dengan penggunaan pejabat dan makanan bercampur",
      "Blok kondominium baharu di sekitar Bandar Tun Hussein Onn",
      "Rumah berangkai dua tingkat dengan sistem multi-split di tingkat atas",
    ],
    zh: [
      "Taman Connaught 与 Taman Midah 的三房、四房排屋",
      "低层无电梯组屋，室外机装在窗台上",
      "Jalan Cheras 沿线店屋，办公与餐饮混用",
      "Bandar Tun Hussein Onn 周边的新公寓楼",
      "楼上装多联机的双层相连房屋",
    ],
  },
  localIssues: {
    en: [
      {
        title: "Second-hand units with unknown history",
        body: "A unit bought from a neighbour or an auction may have the wrong gas type label, a patched pipe, or a compressor already at the end of its life. We check the actual refrigerant and the electrical draw before any work.",
      },
      {
        title: "Ledge-mounted outdoor units",
        body: "Walk-up flats often place the condenser on a narrow ledge with no safe standing space. We carry harnesses and will decline a job rather than send someone onto a ledge without a safe anchor.",
      },
      {
        title: "Voltage drop on long extended circuits",
        body: "Older terraces that added rooms have circuits extended with thinner cable. The compressor draws high inrush current and the voltage sags, which shows up as a unit that starts then trips.",
      },
      {
        title: "Weekend-only servicing habits",
        body: "Units used hard at weekends and barely at all on weekdays accumulate dust differently — the coil loads on one side. Rotating which unit runs helps; servicing before the rainy season helps more.",
      },
    ],
    ms: [
      {
        title: "Unit terpakai dengan sejarah tidak diketahui",
        body: "Unit yang dibeli daripada jiran atau lelongan mungkin mempunyai label jenis gas yang salah, paip yang ditampal, atau kompressor yang sudah di penghujung usia. Kami memeriksa refrigeran sebenar dan tarikan elektrik sebelum sebarang kerja.",
      },
      {
        title: "Unit luaran di birai",
        body: "Flat berjalan kaki sering meletakkan kondenser di birai sempit tanpa ruang berdiri yang selamat. Kami membawa tali keselamatan dan akan menolak kerja daripada menghantar seseorang ke birai tanpa sauh selamat.",
      },
      {
        title: "Kejatuhan voltan pada litar panjang",
        body: "Rumah teres lama yang menambah bilik mempunyai litar dilanjutkan dengan kabel lebih nipis. Kompressor menarik arus masuk tinggi dan voltan menurun, kelihatan sebagai unit yang bermula kemudian terpelantik.",
      },
      {
        title: "Tabiat servis hujung minggu sahaja",
        body: "Unit yang digunakan keras pada hujung minggu dan hampir tidak pada hari bekerja mengumpul habuk secara berbeza — gegelung dimuatkan pada satu sisi. Menukar giliran unit membantu; servis sebelum musim hujan lebih membantu.",
      },
    ],
    zh: [
      {
        title: "来历不明的二手机组",
        body: "从邻居或拍卖买来的机组，标签上的冷媒种类可能写错、管路补过、压缩机也已接近寿终。我们在开工前一定先确认实际冷媒种类与运转电流。",
      },
      {
        title: "装在窗台上的室外机",
        body: "无电梯组屋常把冷凝器放在没有安全站立空间的窄窗台上。我们备有安全带，宁可推掉工作，也不会让人在没有可靠固定点的情况下爬窗台。",
      },
      {
        title: "长回路电压降",
        body: "加建房间的旧排屋，回路常以较细的电缆延伸。压缩机启动电流大，电压一塌，表现就是机组启动后又跳掉。",
      },
      {
        title: "只在周末使用的保养习惯",
        body: "周末狂开、平日几乎不用的机组，积尘方式和连续运转的不同 —— 盘管会单侧积垢。轮流开不同机组有帮助，雨季前保养帮助更大。",
      },
    ],
  },
  access: {
    en: [
      "Driveway parking for most terraces; no permit needed for residential work.",
      "Walk-up flats: confirm the unit number and floor before dispatch — ladder access changes the quote.",
      "Shophouses: after-hours work is usually required for food premises.",
      "Landlord consent needed before replacing an outdoor unit on a shared ledge.",
    ],
    ms: [
      "Parkir laluan kereta untuk kebanyakan rumah teres; tiada permit diperlukan untuk kerja kediaman.",
      "Flat berjalan kaki: sahkan nombor unit dan tingkat sebelum dihantar — akses tangga mengubah sebut harga.",
      "Rumah kedai: kerja selepas waktu biasanya diperlukan untuk premis makanan.",
      "Persetujuan tuan rumah diperlukan sebelum mengganti unit luaran di birai kongsi.",
    ],
    zh: [
      "多数排屋有车道可停；住宅工程不需许可。",
      "无电梯组屋：派工前请确认单位号码与楼层 —— 梯子进出会改变报价。",
      "店屋：餐饮场所通常须安排在打烊后施工。",
      "在共用窗台更换室外机前，须取得房东同意。",
    ],
  },
  nearby: ["ampang", "setapak", "kuala-lumpur-city", "puchong", "bangsar"],
  postcodes: ["56000", "56100", "43200", "43000"],
  showPrices: true,
  confirmed: true,
  faqs: {
    en: [
      {
        question:
          "We have five units and only Saturdays free. Can you hold a Saturday morning?",
        answer:
          "Saturday and Sunday are normal working days for us, 9am to 6pm. Five wall units is most of a morning, so book a week ahead and we hold the slot rather than squeezing you between two other jobs.",
      },
      {
        question:
          "The previous owner's installer ran the pipes badly. Can that be fixed during a wash?",
        answer:
          "Sometimes. A drain that slopes the wrong way or an uninsulated run that sweats can be corrected in the same visit. Re-running copper, moving an outdoor unit or opening a wall is a separate quoted job, priced before we cut anything.",
      },
      {
        question:
          "Can you service a shop or restaurant on Jalan Cheras before it opens?",
        answer:
          "Yes, and that is usually the only way it gets done. Shops and eateries along the trunk road are booked between seven and ten in the morning; a single cassette is 60–90 minutes, and a wash is put on the day the business closes or opens late. The unit goes back on test before we leave, so the first customer of the day does not walk into a warm room.",
      },
    ],
    ms: [
      {
        question:
          "Kami ada lima unit dan hanya lapang pada Sabtu. Bolehkah anda pegang pagi Sabtu?",
        answer:
          "Sabtu dan Ahad ialah hari bekerja biasa bagi kami, 9 pagi hingga 6 petang. Lima unit dinding mengambil sebahagian besar pagi, jadi tempah seminggu lebih awal dan kami pegang slot itu dan bukan menyelitkan anda antara dua kerja lain.",
      },
      {
        question:
          "Pemasang pemilik lama buat laluan paip dengan teruk. Boleh dibetulkan semasa cucian?",
        answer:
          "Kadang-kadang. Saliran yang mencerun ke arah salah atau laluan tanpa penebat yang berpeluh boleh dibetulkan dalam lawatan sama. Menukar tembaga, memindahkan unit luar atau membuka dinding ialah kerja berasingan yang disebut harga sebelum kami memotong apa-apa.",
      },
      {
        question:
          "Boleh servis kedai atau restoran di Jalan Cheras sebelum ia dibuka?",
        answer:
          "Boleh, dan biasanya itulah satu-satunya cara ia dapat dilakukan. Kedai dan gerai makan sepanjang jalan utama ditempah antara pukul tujuh dan sepuluh pagi; satu cassette mengambil 60–90 minit, dan cucian diletakkan pada hari perniagaan tutup atau buka lewat. Unit diuji semula sebelum kami beredar, supaya pelanggan pertama hari itu tidak masuk ke ruang yang panas.",
      },
    ],
    zh: [
      {
        question: "我家五台机器，只有周六有空，能预留周六上午吗？",
        answer:
          "周六对我们是正常工作日，上午 9 点到晚上 7 点。五台壁挂机差不多要一整个上午，提前一周预约我们就把时段留给你，而不是硬塞在两单工程之间。",
      },
      {
        question: "上一手师傅的管线做得不好，清洗时能顺手修正吗？",
        answer:
          "有时可以。排水坡度做反、保温没做的管段结露，这些可以在同一次上门改正。重拉铜管、移机、打墙属于另外报价的工程，会先报价再动工。",
      },
      {
        question: "Jalan Cheras 沿线的店铺或餐厅能在开门前做吗？",
        answer:
          "可以，而且通常也只有这个办法。主干道旁的店铺与餐饮店约在早上七点到十点之间；一台卡式机 60–90 分钟，清洗则安排在歇业日或晚开门那天。离开前机器会重新试运行，让当天第一位客人不会走进一个闷热的房间。",
      },
    ],
  },
};

export const setapak: AreaContent = {
  slug: "setapak",
  kind: "town",
  name: { en: "Setapak", ms: "Setapak", zh: "Setapak" },
  region: { en: "Kuala Lumpur", ms: "Kuala Lumpur", zh: "吉隆坡" },
  parent: { en: "Wangsa Maju", ms: "Wangsa Maju", zh: "Wangsa Maju" },
  headline: {
    en: "Air-Cond Service in Setapak",
    ms: "Servis Aircond di Setapak",
    zh: "Setapak 空调服务",
  },
  summary: {
    en: "Dense student and family housing around Wangsa Maju and TAR UMT — small units, hard use, and landlords who need a fast turnaround between tenancies.",
    ms: "Perumahan pelajar dan keluarga padat di sekitar Wangsa Maju dan TAR UMT — unit kecil, penggunaan keras, dan tuan rumah yang perlukan penyelesaian pantas antara penyewaan.",
    zh: "Wangsa Maju 与 TAR UMT 周边的学生与家庭密集住宅 —— 机组小、使用强度高，房东需要租约之间的快速周转。",
  },
  intro: {
    en: [
      "Setapak's housing stock was built for students and young families, and it shows. Small flats and single rooms with one 1.0 HP unit each, shared walls, and a tenancy cycle that turns over every twelve months — which means the air-cond is often the thing that decides whether a unit can be re-let on time.",
      "The typical fault here is not exotic. Student flats run units constantly, rarely clean filters, and hang laundry close enough to the outdoor unit that the condenser pulls lint into the fins. By the time cooling drops, the coil is blocked from the outside in, which is a different fix from an internal chemical wash.",
      "For landlords, the useful thing is speed and documentation. We can assess several units in one building on the same visit, itemise which need a service, which need a wash and which should be replaced, and issue one written report. That is what a landlord needs before advertising a unit, not a single repair bill three weeks later.",
      "Water flow explains more faults here than gas does. Walk-ups and older blocks draw from rooftop tanks, and the upper floors of a four-storey block can run at low pressure; a coil that ices over, or a unit that cools and then stops, is often a flow or a clogged filter problem rather than a leak — worth checking before anyone quotes a gas top-up.",
      "In the newer blocks near the LRT the constraint is the house rules: work only within certain hours, no drilling after five, lift padding required, and a deposit for any job that carries water through common areas. We ask the management office for all of it at booking, because a crew that arrives without a booked lift does not work that day.",
    ],
    ms: [
      "Stok perumahan Setapak dibina untuk pelajar dan keluarga muda, dan itu jelas kelihatan. Flat kecil dan bilik tunggal dengan satu unit 1.0 HP setiap satu, dinding kongsi, dan kitaran penyewaan yang berputar setiap dua belas bulan — bermakna aircond sering menjadi perkara yang menentukan sama ada unit boleh disewakan semula tepat pada masanya.",
      "Kerosakan biasa di sini bukan luar biasa. Flat pelajar menghidupkan unit tanpa henti, jarang mencuci penapis, dan menggantung kain begitu dekat dengan unit luaran sehingga kondenser menarik serat ke dalam sirip. Apabila penyejukan menurun, gegelung tersumbat dari luar ke dalam, iaitu pembaikan berbeza daripada cuci kimia dalaman.",
      "Bagi tuan rumah, yang berguna ialah kepantasan dan dokumentasi. Kami boleh menilai beberapa unit dalam satu bangunan pada lawatan sama, menyenaraikan mana perlu servis, mana perlu cuci dan mana patut diganti, serta mengeluarkan satu laporan bertulis. Itulah yang diperlukan tuan rumah sebelum mengiklankan unit, bukan satu bil pembaikan tiga minggu kemudian.",
      "Aliran air menjelaskan lebih banyak kerosakan di sini daripada gas. Walk-up dan blok lama mengambil air dari tangki bumbung, dan tingkat atas blok empat tingkat boleh beroperasi pada tekanan rendah; gegelung yang membeku, atau unit yang menyejuk kemudian berhenti, selalunya masalah aliran atau penapis tersumbat dan bukan kebocoran — wajar diperiksa sebelum sesiapa menyebut harga tambah gas.",
      "Di blok baharu berhampiran LRT kekangannya ialah peraturan rumah: kerja hanya dalam waktu tertentu, tiada penggerudian selepas pukul lima, lapik lif diwajibkan, dan deposit untuk apa-apa kerja yang membawa air melalui kawasan bersama. Kami meminta semuanya daripada pejabat pengurusan semasa tempahan, kerana kru yang tiba tanpa tempahan lif tidak bekerja hari itu.",
    ],
    zh: [
      "Setapak 的住宅是为学生与年轻家庭建的，这一点看得出来。小单位与单人房各配一台 1.0 匹机组、共用墙，租约每十二个月周转一次 —— 也就是说，空调往往决定一个单位能不能准时再租出去。",
      "这里的典型故障并不稀奇。学生单位几乎不停机、很少洗滤网，晾的衣服又离室外机近到冷凝器把棉絮吸进翅片。等到冷度下降，盘管已经从外往里堵住，这和内部化学清洗是完全不同的处理。",
      "对房东来说，有用的是速度与文件。我们可以在同一次上门评估同一栋楼的多个单位，逐台列出哪些只需保养、哪些要清洗、哪些该换新，并出一份书面报告。房东在打广告招租前需要的是这个，而不是三周后一张维修单。",
      "在这里，水流能解释的故障比冷媒多。走楼梯的组屋和老楼从屋顶水箱取水，四层楼的顶层水压可能很低；盘管结冰、或者凉一阵就停，往往是流量或滤网堵塞的问题，而不是漏气 —— 在有人报「加冷媒」之前，先查这个。",
      "在 LRT 附近的新楼里，限制是住户规约：只能在特定时段施工、五点后不能钻孔、电梯要铺保护垫，任何带水经过公共区域的工程还要交押金。这些我们在预约时就向管理处问清楚 —— 没订到电梯的班组，那天就干不了活。",
    ],
  },
  buildings: {
    en: [
      "Walk-up flats around Taman Melati and Taman Bunga Raya with 1.0 HP splits",
      "Student accommodation blocks near TAR UMT and UTAR",
      "Terrace houses in Taman Setapak Indah used by extended families",
      "Older four-storey apartments with outdoor units on rear balconies",
      "Shop-lots along Jalan Genting Klang with office and tuition-centre use",
    ],
    ms: [
      "Flat berjalan kaki di sekitar Taman Melati dan Taman Bunga Raya dengan split 1.0 HP",
      "Blok penginapan pelajar berhampiran TAR UMT dan UTAR",
      "Rumah teres di Taman Setapak Indah digunakan keluarga besar",
      "Apartmen empat tingkat lama dengan unit luaran di balkoni belakang",
      "Kedai sepanjang Jalan Genting Klang untuk pejabat dan pusat tusyen",
    ],
    zh: [
      "Taman Melati 与 Taman Bunga Raya 一带的无电梯组屋，配 1.0 匹分体机",
      "TAR UMT 与 UTAR 附近的学生宿舍楼",
      "Taman Setapak Indah 由大家庭居住的排屋",
      "旧式四层公寓，室外机装在后阳台",
      "Jalan Genting Klang 沿线店屋，作办公室与补习中心",
    ],
  },
  localIssues: {
    en: [
      {
        title: "Lint-blocked condensers",
        body: "Laundry hung near the outdoor unit pulls textile fibres into the fins. This blocks airflow from the outside and is not fixed by an internal wash — the condenser needs its own clean.",
      },
      {
        title: "Filters never cleaned between tenancies",
        body: "A filter that has not been washed in a year forces the blower to work harder and drops airflow by a third. It is the cheapest thing to fix and the most commonly skipped.",
      },
      {
        title: "Turnover repairs needed in days, not weeks",
        body: "When a tenancy ends, the landlord has days to get the unit ready. We prioritise multi-unit assessments so one visit produces one report covering every unit.",
      },
      {
        title: "Shared-wall vibration complaints",
        body: "In dense flats, a worn compressor mount transmits noise through the shared wall. Replacing the rubber mounts is cheap and usually resolves the complaint without touching the compressor.",
      },
    ],
    ms: [
      {
        title: "Kondenser tersumbat serat",
        body: "Kain yang digantung berhampiran unit luaran menarik serat tekstil ke dalam sirip. Ini menyekat aliran udara dari luar dan tidak diselesaikan dengan cucian dalaman — kondenser perlu cucian sendiri.",
      },
      {
        title: "Penapis tidak pernah dicuci antara penyewaan",
        body: "Penapis yang tidak dicuci setahun memaksa blower bekerja lebih keras dan menurunkan aliran udara sebanyak satu pertiga. Ia perkara paling murah untuk dibetulkan dan paling kerap dilangkau.",
      },
      {
        title: "Pembaikan peralihan perlu dalam beberapa hari, bukan minggu",
        body: "Apabila penyewaan tamat, tuan rumah ada beberapa hari untuk menyediakan unit. Kami mengutamakan penilaian berbilang unit supaya satu lawatan menghasilkan satu laporan meliputi setiap unit.",
      },
      {
        title: "Aduan getaran dinding kongsi",
        body: "Di flat padat, tapak kompressor haus menghantar bunyi melalui dinding kongsi. Mengganti tapak getah itu murah dan biasanya menyelesaikan aduan tanpa menyentuh kompressor.",
      },
    ],
    zh: [
      {
        title: "棉絮堵塞冷凝器",
        body: "晾在室外机旁边的衣物会把纤维吸进翅片。这是从外部堵住风道，内部清洗解决不了 —— 冷凝器本身需要单独清洗。",
      },
      {
        title: "租约之间从不洗滤网",
        body: "一年没洗的滤网会让风轮负荷加大、风量掉三分之一。这是最便宜的修法，也是最常被跳过的一项。",
      },
      {
        title: "退租维修要在几天内完成，不是几周",
        body: "租约一结束，房东只有几天时间把单位准备好。我们优先安排多单位评估，让一次上门产生一份涵盖所有单位的报告。",
      },
      {
        title: "共用墙的震动投诉",
        body: "密集组屋里，老化的压缩机脚垫会把噪音通过共用墙传出去。换橡胶脚垫很便宜，通常不用动压缩机就能让投诉消失。",
      },
    ],
  },
  access: {
    en: [
      "Walk-up flats: confirm floor level; there is often no lift and tools must be carried up.",
      "Student blocks: work is best scheduled during semester breaks or between 10am and 4pm.",
      "Landlord bookings accepted with a written authorisation if the tenant is not present.",
    ],
    ms: [
      "Flat berjalan kaki: sahkan tingkat; sering tiada lif dan alat mesti dibawa naik.",
      "Blok pelajar: kerja paling baik dijadualkan semasa cuti semester atau antara 10 pagi dan 4 petang.",
      "Tempahan tuan rumah diterima dengan kebenaran bertulis jika penyewa tidak hadir.",
    ],
    zh: [
      "无电梯组屋：请确认楼层；经常没有电梯，工具要人力搬上楼。",
      "学生宿舍：最好安排在学期假期，或早上 10 点到下午 4 点之间。",
      "租客不在场时，房东预约需提供书面授权。",
    ],
  },
  nearby: ["wangsa-maju", "kepong", "cheras", "kuala-lumpur-city", "ampang"],
  postcodes: ["53300", "53100", "53200"],
  faqs: {
    en: [
      {
        question:
          "Can you clean a block of student rooms in Setapak in one visit?",
        answer:
          "Yes, and Setapak is where it makes the most difference. Rooms around the campus are let individually, each with a 1.0 HP unit, and nobody washes a filter between tenants. Eight rooms in one building is a half-day at RM 120 each, and booking between intakes means the rooms are empty while they dry.",
      },
      {
        question:
          "My flat is on the fourth floor with no lift. Does that cost more?",
        answer:
          "The machine does not cost more; the carrying does. A chemical wash needs water, a pump and a coil tray taken up four flights, and that is quoted as access before we start rather than added afterwards. A normal service carries less and is usually booked at the standard rate — ask, and you will get both numbers in writing.",
      },
    ],
    ms: [
      {
        question:
          "Bolehkah anda mencuci sekumpulan bilik pelajar di Setapak dalam satu lawatan?",
        answer:
          "Boleh, dan di Setapak kesannya paling besar. Bilik di sekitar kampus disewakan secara individu, masing-masing dengan unit 1.0 HP, dan tiada siapa mencuci penapis antara penyewa. Lapan bilik dalam satu bangunan ialah setengah hari pada RM 120 seunit, dan menempah antara pengambilan bermakna bilik kosong semasa dikeringkan.",
      },
      {
        question:
          "Flat saya di tingkat empat tanpa lif. Adakah itu lebih mahal?",
        answer:
          "Mesinnya tidak lebih mahal; mengangkatnya yang lebih. Cucian kimia memerlukan air, pam dan dulang gegelung diangkat empat tingkat, dan itu disebut harga sebagai akses sebelum kami mula dan bukan ditambah kemudian. Servis biasa membawa lebih sedikit dan biasanya dibilkan pada kadar standard — tanya, dan anda akan menerima kedua-dua angka secara bertulis.",
      },
    ],
    zh: [
      {
        question: "文良港的学生房间可以一趟做一整批吗？",
        answer:
          "可以，而且在文良港差别最大。校园周边的房间按间出租，每间一台 1.0 HP，换租客之间没人洗滤网。一栋八间是半天工程，每台 RM 120；在一批租客之间做，房间是空的，正好晾干。",
      },
      {
        question: "我的组屋在四楼、没有电梯，会加钱吗？",
        answer:
          "机器不加钱，搬上去才加。化学清洗要带水、水泵和接水盘爬四层楼，这一项在开工前就按「进出条件」报给你，而不是事后补。常规保养带的东西少，通常按标准价做 —— 问一句，两个数字都会写在纸上给你。",
      },
    ],
  },
  showPrices: true,
  confirmed: true,
};

export const wangsaMaju: AreaContent = {
  slug: "wangsa-maju",
  kind: "town",
  name: { en: "Wangsa Maju", ms: "Wangsa Maju", zh: "Wangsa Maju" },
  region: { en: "Kuala Lumpur", ms: "Kuala Lumpur", zh: "吉隆坡" },
  parent: { en: "Setapak", ms: "Setapak", zh: "Setapak" },
  headline: {
    en: "Air-Cond Service in Wangsa Maju",
    ms: "Servis Aircond di Wangsa Maju",
    zh: "Wangsa Maju 空调服务",
  },
  summary: {
    en: "Section 1, 2 and 5 flats, LRT-adjacent condominiums and family terraces — a commuter district where most units run every night, so visits are booked around that rhythm.",
    ms: "Flat Seksyen 1, 2 dan 5, kondominium berhampiran LRT dan rumah teres keluarga — daerah komuter di mana kebanyakan unit beroperasi setiap malam, jadi lawatan ditempah mengikut irama itu.",
    zh: "第 1、2、5 区组屋、邻近 LRT 的公寓与家庭排屋 —— 这是一个通勤族区域，机组几乎每晚都开，所以上门时间按这个节奏来排。",
  },
  intro: {
    en: [
      "Wangsa Maju is a planned district, and the planning shows in the air-cond work. The Section 1 and Section 2 flats were built with a standardised ledge for the outdoor unit, the Section 5 terraces have a consistent rear wall, and the newer condominiums along Jalan Genting Klang have service risers designed for access. It is one of the easier parts of KL to work in.",
      "What it is not easy in is timing. These are commuter households — the LRT runs through the middle of the district — and most units are off during the day and on all night. That is why we ask for a day rather than a time: a visit that finishes by early afternoon leaves the house cool when the family gets home, which matters more than a cheaper slot nobody can use.",
      "The recurring technical issue here is drainage. Many of these blocks share a common drain route along the rear service corridor, and when one unit's drain tray overflows, the neighbours below see the stain. Clearing our customer's line is only half the job; we also check whether the common route is the actual blockage.",
    ],
    ms: [
      "Wangsa Maju ialah daerah terancang, dan perancangan itu kelihatan dalam kerja aircond. Flat Seksyen 1 dan Seksyen 2 dibina dengan birai standard untuk unit luaran, rumah teres Seksyen 5 mempunyai dinding belakang yang konsisten, dan kondominium baharu sepanjang Jalan Genting Klang mempunyai riser servis yang direka untuk akses. Ini salah satu bahagian KL yang lebih mudah untuk bekerja.",
      "Yang tidak mudah ialah masa. Ini isi rumah komuter — LRT melalui tengah daerah — dan kebanyakan unit mati pada siang hari dan hidup sepanjang malam. Sebab itulah kami meminta hari dan bukan jam: lawatan yang selesai awal petang meninggalkan rumah sejuk apabila keluarga pulang, yang lebih penting daripada slot lebih murah yang tiada siapa boleh guna.",
      "Isu teknikal berulang di sini ialah saliran. Banyak blok ini berkongsi laluan saliran sepanjang koridor servis belakang, dan apabila dulang saliran satu unit melimpah, jiran di bawah melihat kesannya. Membersihkan talian pelanggan kami hanya separuh kerja; kami juga memeriksa sama ada laluan kongsi itu punca sebenar tersumbat.",
    ],
    zh: [
      "Wangsa Maju 是规划区，规划痕迹在空调工程上看得见。第 1 区与第 2 区组屋的室外机窗台是标准尺寸，第 5 区排屋的后墙规格一致，Jalan Genting Klang 沿线的新公寓也有专为检修设计的管线井。这是吉隆坡比较好施工的区域之一。",
      "不好的是时间。这里是通勤家庭 —— LRT 从区中心穿过 —— 机组白天多半关着，夜里全部开着。当天上门、下午早段就收工的时段，意味着家人回家时房子是凉的；这比一个便宜但没人用得上的时段更有价值。",
      "这里反复出现的技术问题是排水。许多楼栋共用后服务走廊的排水路径，一旦某一户的接水盘溢出，楼下邻居就看到水痕。只清我们客户的那条管路只是做了一半，我们还会检查共用路径是不是真正的堵塞点。",
    ],
  },
  buildings: {
    en: [
      "Section 1 and 2 low-cost flats with window and single-split units",
      "Section 5 terraces and link houses with three to four units",
      "LRT-adjacent condominiums along Jalan Genting Klang and Jalan Wangsa Delima",
      "Shop-lots below residential blocks with cassette units",
      "Compact studio apartments favoured by single occupants",
    ],
    ms: [
      "Flat kos rendah Seksyen 1 dan 2 dengan unit tingkap dan split tunggal",
      "Rumah teres dan berangkai Seksyen 5 dengan tiga hingga empat unit",
      "Kondominium berhampiran LRT sepanjang Jalan Genting Klang dan Jalan Wangsa Delima",
      "Kedai di bawah blok kediaman dengan unit cassette",
      "Apartmen studio padat digemari penghuni tunggal",
    ],
    zh: [
      "第 1、2 区廉价组屋，使用窗式机与单分体机",
      "第 5 区排屋与相连房屋，装三到四台",
      "Jalan Genting Klang 与 Jalan Wangsa Delima 沿线邻近 LRT 的公寓",
      "住宅楼底层的店屋，使用卡式机",
      "单身住户偏好的小型套房",
    ],
  },
  localIssues: {
    en: [
      {
        title: "Shared drain routes overflowing",
        body: "When a rear service corridor drain is partially blocked, several units appear to leak at once. We trace whether the blockage is in the unit or in the common line before quoting.",
      },
      {
        title: "Night-only usage patterns",
        body: "A unit that runs eight hours a night but never in the heat of the day hides its fault. Cooling problems show up in the afternoon, so a diagnostic visit at the wrong time can miss the cause.",
      },
      {
        title: "Window units still in service",
        body: "Several blocks along Section 1 still use window units that cannot be chemical-washed like a split. We tell you honestly when replacement is the better spend.",
      },
      {
        title: "Condensate staining on the unit below",
        body: "A leak that has been ignored for a season becomes a ceiling repair for the neighbour. Fixing it early keeps the relationship and the cost small.",
      },
    ],
    ms: [
      {
        title: "Laluan saliran kongsi melimpah",
        body: "Apabila saliran koridor servis belakang tersumbat separa, beberapa unit kelihatan bocor serentak. Kami mengesan sama ada tersumbat itu dalam unit atau talian kongsi sebelum menyebut harga.",
      },
      {
        title: "Corak penggunaan malam sahaja",
        body: "Unit yang beroperasi lapan jam setiap malam tetapi tidak pada panas siang menyembunyikan kerosakannya. Masalah penyejukan muncul pada petang, jadi lawatan diagnostik pada waktu salah boleh terlepas punca.",
      },
      {
        title: "Unit tingkap masih digunakan",
        body: "Beberapa blok di Seksyen 1 masih menggunakan unit tingkap yang tidak boleh dicuci kimia seperti split. Kami memberitahu dengan jujur bila penggantian lebih berbaloi.",
      },
      {
        title: "Kesan kondensat pada unit di bawah",
        body: "Kebocoran yang diabaikan satu musim menjadi pembaikan siling untuk jiran. Membaiki awal mengekalkan hubungan dan mengekalkan kos kecil.",
      },
    ],
    zh: [
      {
        title: "共用排水路径溢出",
        body: "后服务走廊的排水管部分堵塞时，好几户会同时看起来在漏水。我们报价前会先查清堵塞是在单位内，还是在共用管线。",
      },
      {
        title: "只在夜间使用的模式",
        body: "每晚运转八小时、白天最热时却从不开的机组，会把故障藏起来。不冷的问题会在下午浮现，所以诊断上门若挑错时间，可能找不到原因。",
      },
      {
        title: "仍在服役的窗式机",
        body: "第 1 区有几栋楼还在用窗式机，它们不能像分体机那样做化学清洗。该换的时候，我们会老实说换比修划算。",
      },
      {
        title: "漏水渍到楼下单位",
        body: "忽略一个雨季的漏水，就变成邻居家的天花板维修。早修，人情与花费都小。",
      },
    ],
  },
  access: {
    en: [
      "Flats: no lift in several blocks — confirm floor and carrying distance.",
      "Condominiums: guardhouse registration, and lift booking usually needs a day's notice.",
      "Evening slots available for commuter households; the last start is 5pm.",
    ],
    ms: [
      "Flat: beberapa blok tiada lif — sahkan tingkat dan jarak mengangkat.",
      "Kondominium: pendaftaran pondok pengawal, dan tempahan lif biasanya perlu notis sehari.",
      "Slot petang tersedia untuk isi rumah komuter; permulaan terakhir 5 petang.",
    ],
    zh: [
      "组屋：部分楼栋没有电梯 —— 请确认楼层与搬运距离。",
      "公寓：须在保安亭登记，电梯预约通常当天可办。",
      "通勤家庭可安排傍晚时段；最晚开工时间下午 5 点。",
    ],
  },
  nearby: ["setapak", "kepong", "ampang", "kuala-lumpur-city", "selayang"],
  postcodes: ["53300", "53000"],
  faqs: {
    en: [
      {
        question:
          "Do you cover the flats and rental blocks around Wangsa Maju LRT?",
        answer:
          "Yes. We work in the walk-up flats, the older rental blocks and the newer condominiums off Jalan Wangsa Maju, including the student rentals near the campus. Most of these jobs are one visit for several units, so tell us how many rooms and whether they are in the same block when you book.",
      },
    ],
    ms: [
      {
        question:
          "Adakah anda meliputi flat dan blok sewa di sekitar LRT Wangsa Maju?",
        answer:
          "Ya. Kami bekerja di flat tanpa lif, blok sewa lama dan kondominium baharu di luar Jalan Wangsa Maju, termasuk rumah sewa pelajar berhampiran kampus. Kebanyakan kerja ini satu lawatan untuk beberapa unit, jadi beritahu jumlah bilik dan sama ada ia dalam blok sama semasa menempah.",
      },
    ],
    zh: [
      {
        question: "Wangsa Maju 轻轨站周边的组屋与出租楼你们有做吗？",
        answer:
          "有。我们在 Jalan Wangsa Maju 一带的无升降机组屋、老出租楼和较新公寓都有服务，也包括校园附近的学生租屋。这类活多半是一趟做几台，预约时告诉我们房间数、是否同一栋。",
      },
    ],
  },
  confirmed: true,
};

export const kepong: AreaContent = {
  slug: "kepong",
  kind: "town",
  name: { en: "Kepong", ms: "Kepong", zh: "甲洞" },
  region: { en: "Kuala Lumpur", ms: "Kuala Lumpur", zh: "吉隆坡" },
  parent: { en: "Kepong", ms: "Kepong", zh: "甲洞" },
  headline: {
    en: "Air-Cond Service in Kepong",
    ms: "Servis Aircond di Kepong",
    zh: "甲洞空调服务",
  },
  summary: {
    en: "A mature Chinese-majority township of terraces and shop-lots — we serve it in Mandarin, Cantonese-friendly Malay and English, with the same written quote in any of them.",
    ms: "Bandar matang majoriti Cina dengan rumah teres dan kedai — kami berkhidmat dalam bahasa Mandarin, Melayu dan Inggeris, dengan sebut harga bertulis yang sama dalam mana-mana bahasa.",
    zh: "成熟的华裔聚居市镇，以排屋与店屋为主 —— 我们以华语、马来语与英语服务，任一种语言都出一样的书面报价。",
  },
  intro: {
    en: [
      "Kepong is one of the oldest Chinese-majority townships in Kuala Lumpur, and much of its housing was built in the 1970s and 1980s around the old Metro Prima and Jinjang areas. That means a lot of original wiring, a lot of extensions built room by room, and outdoor units that have been moved more than once as the family added space.",
      "Language matters here more than in most parts of the city. Many households are more comfortable discussing a technical fault in Mandarin or Cantonese than in English, and a quote that has to be translated by a family member is a quote that gets misunderstood. We can run the whole visit — diagnosis, quote, explanation — in Mandarin, and we write the quote in the language the customer reads best.",
      "The technical pattern in Kepong is old infrastructure carrying new load. A 1980s terrace that now has four air-cond units, a water heater and an induction hob is drawing far more than the original wiring was sized for. When a unit trips the house, the air-cond is usually the messenger, not the cause.",
    ],
    ms: [
      "Kepong ialah salah satu bandar majoriti Cina tertua di Kuala Lumpur, dan kebanyakan perumahannya dibina pada 1970-an dan 1980-an di sekitar kawasan lama Metro Prima dan Jinjang. Ini bermakna banyak pendawaian asal, banyak lanjutan dibina bilik demi bilik, dan unit luaran yang telah dipindahkan lebih daripada sekali apabila keluarga menambah ruang.",
      "Bahasa lebih penting di sini berbanding kebanyakan bahagian bandar. Banyak isi rumah lebih selesa membincangkan kerosakan teknikal dalam bahasa Mandarin atau Kantonis daripada bahasa Inggeris, dan sebut harga yang perlu diterjemah oleh ahli keluarga ialah sebut harga yang disalah faham. Kami boleh menjalankan seluruh lawatan — diagnosis, sebut harga, penerangan — dalam bahasa Mandarin, dan kami menulis sebut harga dalam bahasa yang paling difahami pelanggan.",
      "Corak teknikal di Kepong ialah infrastruktur lama membawa beban baharu. Rumah teres 1980-an yang kini mempunyai empat unit aircond, pemanas air dan dapur induksi menarik jauh lebih banyak daripada kapasiti pendawaian asal. Apabila satu unit melantik seluruh rumah, aircond biasanya pembawa berita, bukan punca.",
    ],
    zh: [
      "甲洞是吉隆坡历史最久的华裔聚居市镇之一，大部分住宅建于 1970 与 1980 年代，围绕旧 Metro Prima 与增江一带。这意味着大量原始电线、一间间加建出来的房间，以及随着家庭扩充而搬过不止一次的室外机。",
      "语言在这里比城里多数地区更重要。许多家庭用华语或粤语谈技术故障比用英语自在，而一份要靠家人翻译的报价，就是一份会被误解的报价。我们整个流程 —— 诊断、报价、说明 —— 都可以用华语进行，报价单也以客户读得最顺的语言书写。",
      "甲洞的技术模式是老基建承载新负荷。一栋 1980 年代的排屋如今装了四台空调、一台热水器和一个电磁炉，用电量远远超过当初电线的设计。当一台机组让全屋跳电，空调通常只是报信的那个，不是原因。",
    ],
  },
  buildings: {
    en: [
      "1970s and 1980s terraces in Jinjang and around Metro Prima",
      "Shop-lots along Jalan Kepong with office and restaurant tenancies",
      "Medium-cost flats with window units and single splits",
      "Newer serviced apartments near Kepong Sentral",
      "Extended family houses with four or more units",
    ],
    ms: [
      "Rumah teres 1970-an dan 1980-an di Jinjang dan sekitar Metro Prima",
      "Kedai sepanjang Jalan Kepong dengan penyewaan pejabat dan restoran",
      "Flat kos sederhana dengan unit tingkap dan split tunggal",
      "Apartmen berkhidmat baharu berhampiran Kepong Sentral",
      "Rumah keluarga besar dengan empat unit atau lebih",
    ],
    zh: [
      "增江与 Metro Prima 周边的 1970、1980 年代排屋",
      "Jalan Kepong 沿线店屋，作办公室与餐厅出租",
      "中等价位组屋，使用窗式机与单分体机",
      "Kepong Sentral 附近的较新服务式公寓",
      "装四台以上机组的大家庭住宅",
    ],
  },
  localIssues: {
    en: [
      {
        title: "Old wiring with new electrical load",
        body: "Original 1980s circuits were never designed for four air-cond units plus modern appliances. We measure the actual draw and tell you when the circuit needs an electrician before we touch the air-cond.",
      },
      {
        title: "Outdoor units moved during extensions",
        body: "When a kitchen or room was added, the condenser often moved with it, leaving a longer pipe run and a joint that was never pressure-tested. These are the leaks we find most often in Kepong.",
      },
      {
        title: "Language and quote clarity",
        body: "A repair explained in a second language is a repair the customer cannot verify. We explain in Mandarin where that is the household's language, and the written quote matches.",
      },
      {
        title: "Restaurant grease in Jalan Kepong shop-lots",
        body: "Food tenancies need coil cleaning on a shorter cycle. Kitchen vapour is the main cause of a coil that stops transferring heat within a year.",
      },
    ],
    ms: [
      {
        title: "Pendawaian lama dengan beban elektrik baharu",
        body: "Litar asal 1980-an tidak pernah direka untuk empat unit aircond serta peralatan moden. Kami mengukur tarikan sebenar dan memberitahu bila litar memerlukan juruelektrik sebelum kami menyentuh aircond.",
      },
      {
        title: "Unit luaran dipindahkan semasa lanjutan",
        body: "Apabila dapur atau bilik ditambah, kondenser sering dipindahkan sekali, meninggalkan laluan paip lebih panjang dan sambungan yang tidak pernah diuji tekanan. Ini kebocoran yang paling kerap kami temui di Kepong.",
      },
      {
        title: "Kejelasan bahasa dan sebut harga",
        body: "Pembaikan yang diterangkan dalam bahasa kedua ialah pembaikan yang pelanggan tidak dapat mengesahkan. Kami menerangkan dalam bahasa Mandarin apabila itu bahasa isi rumah, dan sebut harga bertulis sepadan.",
      },
      {
        title: "Gris restoran di kedai Jalan Kepong",
        body: "Penyewaan makanan memerlukan cucian gegelung pada kitaran lebih pendek. Wap dapur ialah punca utama gegelung berhenti memindahkan haba dalam masa setahun.",
      },
    ],
    zh: [
      {
        title: "旧电线承载新用电量",
        body: "1980 年代的原装回路，从没为四台空调加现代家电设计过。我们先量实际电流，该找电工的时候会先讲清楚，才动空调。",
      },
      {
        title: "加建时搬动过的室外机",
        body: "加建厨房或房间时，冷凝器常跟着搬，留下更长的管路和一个从没做过压力测试的接头。这就是甲洞最常见的漏点。",
      },
      {
        title: "语言与报价的清楚程度",
        body: "用第二语言解释的维修，是客户无法核实的维修。客户家里说华语，我们就用华语说明，书面报价也一致。",
      },
      {
        title: "Jalan Kepong 店屋的餐厅油垢",
        body: "餐饮租户的盘管清洗周期要更短。厨房油烟是盘管在一年内就失去换热能力的主因。",
      },
    ],
  },
  access: {
    en: [
      "Terrace houses: driveway or street parking, no permit needed.",
      "Shop-lots: confirm with the landlord before working on shared rear service areas.",
      "Chinese-language visits available on request when booking.",
    ],
    ms: [
      "Rumah teres: parkir laluan kereta atau jalan, tiada permit diperlukan.",
      "Kedai: sahkan dengan tuan rumah sebelum bekerja di kawasan servis belakang kongsi.",
      "Lawatan dalam bahasa Mandarin tersedia atas permintaan semasa menempah.",
    ],
    zh: [
      "排屋：车道或路边停车，不需许可。",
      "店屋：在共用后服务区施工前，先与房东确认。",
      "预约时可指定华语上门服务。",
    ],
  },
  nearby: [
    "selayang",
    "setapak",
    "wangsa-maju",
    "batu-caves",
    "kuala-lumpur-city",
  ],
  postcodes: ["52100", "52000", "52200"],
  confirmed: true,
  faqs: {
    en: [
      {
        question: "Can the whole visit be handled in Mandarin?",
        answer:
          "Yes — Mandarin or Cantonese, alongside Malay and English. The quote, the invoice and the WhatsApp updates come in the language you choose, and the technician on site speaks it too. A quote you cannot read is not a quote.",
      },
      {
        question:
          "Our shop-lot unit sits above a restaurant kitchen. Is a wash enough?",
        answer:
          "Usually not. Kitchen grease is a different contaminant from household dust: it coats the blower wheel and the coil face and traps dust inside it, so it needs a degreasing overhaul. We look at the blower before promising which job you need.",
      },
    ],
    ms: [
      {
        question: "Bolehkah seluruh lawatan dijalankan dalam bahasa Mandarin?",
        answer:
          "Boleh — Mandarin atau Kantonis, bersama bahasa Melayu dan Inggeris. Sebut harga, invois dan kemas kini WhatsApp datang dalam bahasa pilihan anda, dan juruteknik di lokasi juga bertutur dalam bahasa itu. Sebut harga yang anda tidak faham bukan sebut harga.",
      },
      {
        question: "Unit kedai kami di atas dapur restoran. Cucian biasa cukup?",
        answer:
          "Biasanya tidak. Minyak dapur berbeza daripada habuk rumah: ia menyaluti roda blower dan muka gegelung serta memerangkap habuk di dalamnya, jadi ia memerlukan overhaul penyahgris. Kami periksa blower dahulu sebelum berjanji kerja yang mana.",
      },
    ],
    zh: [
      {
        question: "整趟上门都能用中文沟通吗？",
        answer:
          "可以 —— 华语或粤语，另外也有马来文和英文。报价、发票和 WhatsApp 更新都用你选的语言，现场技师也说同一种语言。看不懂的报价不算报价。",
      },
      {
        question: "店屋的机器在餐厅厨房上方，普通清洗够吗？",
        answer:
          "通常不够。厨房油污和家用灰尘不是一回事：油会包住风轮和盘管表面，再把灰尘粘在里面，需要去油大修。我们会先看风轮，再答应你做哪一种。",
      },
    ],
  },
};

export const ampang: AreaContent = {
  slug: "ampang",
  kind: "town",
  name: { en: "Ampang", ms: "Ampang", zh: "安邦" },
  region: { en: "Selangor", ms: "Selangor", zh: "雪兰莪" },
  parent: { en: "Ampang Jaya", ms: "Ampang Jaya", zh: "安邦再也" },
  headline: {
    en: "Air-Cond Service in Ampang",
    ms: "Servis Aircond di Ampang",
    zh: "安邦空调服务",
  },
  summary: {
    en: "Hillside bungalows and embassy-area residences on one side of the border, dense flats on the other — both served from the same route.",
    ms: "Bungalow di lereng bukit dan kediaman kawasan kedutaan di satu sisi sempadan, flat padat di sisi lain — kedua-duanya dilayan dari laluan yang sama.",
    zh: "边界一侧是山坡洋房与使馆区住宅，另一侧是密集组屋 —— 我们走同一条路线服务两边。",
  },
  intro: {
    en: [
      "Ampang is split by a state border that most residents do not think about: the Kuala Lumpur side around Ampang Hilir and the Selangor side around Ampang Jaya, Pandan Indah and Pandan Perdana. The housing changes with it. The KL side has larger bungalows, embassy residences and hillside properties with long pipe runs; the Selangor side has dense flats and terraces where the units are small and the access is tight.",
      "On the hillside, the technical issue is pipe length and elevation. A condenser at the bottom of a slope and an indoor unit at the top can be twenty metres apart and several storeys of height difference. If the original installer did not add an oil trap or size the pipe correctly, the compressor runs hot and the unit's life is cut short — a fault that looks like a refrigerant problem but is not.",
      "On the flat side, it is volume and access. Pandan Indah blocks often have outdoor units on rear ledges, and the walk-up buildings have no lift. We plan these visits with the right equipment and refuse unsafe access rather than improvise it.",
    ],
    ms: [
      "Ampang terbelah oleh sempadan negeri yang jarang difikirkan penduduk: bahagian Kuala Lumpur di sekitar Ampang Hilir dan bahagian Selangor di sekitar Ampang Jaya, Pandan Indah dan Pandan Perdana. Perumahan berubah bersamanya. Bahagian KL mempunyai bungalow lebih besar, kediaman kedutaan dan hartanah lereng bukit dengan laluan paip panjang; bahagian Selangor mempunyai flat dan rumah teres padat di mana unit kecil dan akses sempit.",
      "Di lereng bukit, isu teknikal ialah panjang paip dan ketinggian. Kondenser di bawah cerun dan unit dalaman di atas boleh terpisah dua puluh meter dan beberapa tingkat perbezaan ketinggian. Jika pemasang asal tidak menambah perangkap minyak atau menyesuaikan saiz paip dengan betul, kompressor berjalan panas dan usia unit dipendekkan — kerosakan yang kelihatan seperti masalah refrigeran tetapi bukan.",
      "Di bahagian flat, ia isipadu dan akses. Blok Pandan Indah sering mempunyai unit luaran di birai belakang, dan bangunan berjalan kaki tiada lif. Kami merancang lawatan ini dengan peralatan yang betul dan menolak akses tidak selamat daripada berimprovisasi.",
    ],
    zh: [
      "安邦被一条多数居民不太在意的州界分成两半：吉隆坡侧的 Ampang Hilir，与雪兰莪侧的 Ampang Jaya、Pandan Indah、Pandan Perdana。住宅形态也跟着变。吉隆坡侧是较大的洋房、使馆住宅与管路很长的山坡房产；雪兰莪侧是密集组屋与排屋，机组小、进出空间窄。",
      "在山坡这一侧，技术问题是管长与高差。坡底的冷凝器与坡顶的室内机可以相距二十米、高差好几层楼。如果当初的安装商没加回油弯、管径也没配对，压缩机就会过热运转、寿命被砍短 —— 这种故障看起来像冷媒问题，其实不是。",
      "在组屋这一侧，是数量与进出。Pandan Indah 的楼栋常把室外机放在后窗台，无电梯建筑又没有电梯。我们带对装备来安排这类上门，不会硬来，不安全就不做。",
    ],
  },
  buildings: {
    en: [
      "Hillside bungalows in Ampang Hilir and Ukay Heights",
      "Embassy and diplomatic residences with multi-split systems",
      "Dense low-cost flats around Pandan Indah and Pandan Perdana",
      "Terrace houses in Taman Ampang Utama and Taman Kosas",
      "Shop-lots along Jalan Ampang with restaurant tenancies",
    ],
    ms: [
      "Bungalow lereng bukit di Ampang Hilir dan Ukay Heights",
      "Kediaman kedutaan dan diplomatik dengan sistem multi-split",
      "Flat kos rendah padat di sekitar Pandan Indah dan Pandan Perdana",
      "Rumah teres di Taman Ampang Utama dan Taman Kosas",
      "Kedai sepanjang Jalan Ampang dengan penyewaan restoran",
    ],
    zh: [
      "Ampang Hilir 与 Ukay Heights 的山坡洋房",
      "使用多联机系统的使馆与外交人员住宅",
      "Pandan Indah 与 Pandan Perdana 一带的密集廉价组屋",
      "Taman Ampang Utama 与 Taman Kosas 的排屋",
      "Jalan Ampang 沿线店屋，作餐厅出租",
    ],
  },
  localIssues: {
    en: [
      {
        title: "Elevation and oil return on hillside units",
        body: "A condenser well below the indoor unit needs an oil trap at the correct interval. Without it, oil migrates to the coil, the compressor starves, and no amount of gas will fix the cooling.",
      },
      {
        title: "Long pipe runs losing capacity",
        body: "Bungalows with three floors and one outdoor unit per floor often have runs over 20 metres. We check the pipe size against the manufacturer's limit before diagnosing a capacity complaint.",
      },
      {
        title: "Rear-ledge access in Pandan Indah",
        body: "Outdoor units on rear ledges with no safe standing area. We use harnesses and anchors; if there is no anchor point we will not send a technician up.",
      },
      {
        title: "Embassy-area coordination",
        body: "Some properties require advance clearance for contractors. We can provide technician details, company registration and insurance documents ahead of the visit.",
      },
    ],
    ms: [
      {
        title: "Ketinggian dan pemulangan minyak pada unit lereng bukit",
        body: "Kondenser yang jauh di bawah unit dalaman memerlukan perangkap minyak pada selang yang betul. Tanpanya, minyak berhijrah ke gegelung, kompressor kekurangan pelincir, dan tiada jumlah gas yang akan membaiki penyejukan.",
      },
      {
        title: "Laluan paip panjang hilang kapasiti",
        body: "Bungalow tiga tingkat dengan satu unit luaran setiap tingkat sering mempunyai laluan melebihi 20 meter. Kami memeriksa saiz paip berbanding had pengeluar sebelum mendiagnosis aduan kapasiti.",
      },
      {
        title: "Akses birai belakang di Pandan Indah",
        body: "Unit luaran di birai belakang tanpa ruang berdiri selamat. Kami menggunakan tali keselamatan dan sauh; jika tiada titik sauh kami tidak akan menghantar juruteknik naik.",
      },
      {
        title: "Penyelarasan kawasan kedutaan",
        body: "Sesetengah hartanah memerlukan kelulusan awal untuk kontraktor. Kami boleh membekalkan butiran juruteknik, pendaftaran syarikat dan dokumen insurans sebelum lawatan.",
      },
    ],
    zh: [
      {
        title: "山坡单位的落差与回油",
        body: "冷凝器远低于室内机时，必须在正确的间距加装回油弯。没有的话，冷冻油会跑到盘管、压缩机缺油，加多少冷媒都救不回冷度。",
      },
      {
        title: "管路过长导致冷量损失",
        body: "三层楼洋房、每层一台室外机，管路常超过 20 米。诊断「不够冷」之前，我们会先核对管径是否符合厂家上限。",
      },
      {
        title: "Pandan Indah 的后窗台进出",
        body: "室外机放在没有安全站立空间的后窗台。我们使用安全带与固定点；没有固定点就不派人上去。",
      },
      {
        title: "使馆区的协调",
        body: "部分房产要求承包商事先报批。我们可以在上门前提供技师资料、公司注册与保险文件。",
      },
    ],
  },
  access: {
    en: [
      "Hillside properties: confirm gate access and whether the condenser is reachable without climbing.",
      "Diplomatic residences: advance clearance may be required; allow two working days.",
      "Flats: no lift in most Pandan Indah blocks — confirm floor level.",
    ],
    ms: [
      "Hartanah lereng bukit: sahkan akses pintu pagar dan sama ada kondenser boleh dicapai tanpa memanjat.",
      "Kediaman diplomatik: kelulusan awal mungkin diperlukan; sediakan dua hari bekerja.",
      "Flat: tiada lif di kebanyakan blok Pandan Indah — sahkan tingkat.",
    ],
    zh: [
      "山坡房产：请确认大门进出，以及冷凝器是否需要攀爬才能接触到。",
      "外交人员住宅：可能需要事先报批，请预留两个工作日。",
      "组屋：Pandan Indah 多数楼栋没有电梯 —— 请确认楼层。",
    ],
  },
  nearby: [
    "kuala-lumpur-city",
    "cheras",
    "bukit-bintang",
    "setapak",
    "puchong",
  ],
  postcodes: ["50450", "68000", "55100"],
  faqs: {
    en: [
      {
        question:
          "Do you service the older terraces and embassy-area homes in Ampang?",
        answer:
          "Yes. Ampang has a lot of 1970s terraces and detached houses on sloping ground, plus apartments along the main road. Older homes here often have a single-phase supply and a unit added later, so we check the board before quoting anything larger than a 1.5 HP.",
      },
    ],
    ms: [
      {
        question:
          "Adakah anda menservis teres lama dan rumah kawasan kedutaan di Ampang?",
        answer:
          "Ya. Ampang mempunyai banyak teres 1970-an dan rumah sesebuah di tanah bercerun, serta apartmen di sepanjang jalan utama. Rumah lama di sini sering mempunyai bekalan fasa tunggal dan unit yang ditambah kemudian, jadi kami periksa papan sebelum menyebut harga apa-apa melebihi 1.5 HP.",
      },
    ],
    zh: [
      {
        question: "安邦的老排屋与使馆区住宅你们有服务吗？",
        answer:
          "有。安邦有很多 1970 年代排屋和坡地上的独立屋，主路旁还有公寓。这里的老房子常是单相供电，机组是后来加的，所以报任何大于 1.5 HP 的机之前，我们都会先看电箱。",
      },
    ],
  },
  confirmed: true,
};

export const kampungBaru: AreaContent = {
  slug: "kampung-baru",
  kind: "kampung",
  name: { en: "Kampung Baru", ms: "Kampung Baru", zh: "甘榜峇鲁" },
  region: { en: "Kuala Lumpur", ms: "Kuala Lumpur", zh: "吉隆坡" },
  parent: {
    en: "Kuala Lumpur City Centre",
    ms: "Pusat Bandar Kuala Lumpur",
    zh: "吉隆坡市中心",
  },
  headline: {
    en: "Air-Cond Service in Kampung Baru",
    ms: "Servis Aircond di Kampung Baru",
    zh: "甘榜峇鲁空调服务",
  },
  summary: {
    en: "Traditional Malay village houses metres from KLCC — heritage timber homes, narrow lanes, and units that were added one room at a time.",
    ms: "Rumah kampung Melayu tradisional beberapa meter dari KLCC — rumah kayu warisan, lorong sempit, dan unit yang ditambah satu bilik demi satu bilik.",
    zh: "距离 KLCC 几公尺的传统马来甘榜屋 —— 木构老宅、窄巷，机组是一个房间一个房间加上去的。",
  },
  intro: {
    en: [
      "Kampung Baru is the last traditional Malay village in the middle of Kuala Lumpur, and working there is unlike working anywhere else in the city. The houses are timber, some over eighty years old; the lanes are narrow enough that a van has to park on the main road; and the air-cond, where there is one, was usually added room by room as the family grew.",
      "That history is visible in the installation. A unit in a front room may be connected to a condenser at the back of the house via a pipe run that crosses a kitchen, a bathroom wall and a corridor. Each joint is a potential leak, and each wall it passes through was drilled decades after the house was built.",
      "The work here needs care with the building as much as with the machine. Timber walls carry vibration differently, ceilings are low, and there is often no service hatch at all. We plan the route before we start, protect the timber, and avoid cutting structure where a surface run will do.",
    ],
    ms: [
      "Kampung Baru ialah kampung Melayu tradisional terakhir di tengah Kuala Lumpur, dan bekerja di sana berbeza daripada mana-mana tempat lain di bandar ini. Rumahnya kayu, ada yang berusia lebih lapan puluh tahun; lorongnya cukup sempit sehingga van terpaksa meletak di jalan utama; dan aircond, jika ada, biasanya ditambah bilik demi bilik apabila keluarga bertambah.",
      "Sejarah itu kelihatan pada pemasangan. Unit di bilik depan mungkin disambung ke kondenser di belakang rumah melalui laluan paip yang melintasi dapur, dinding bilik mandi dan koridor. Setiap sambungan berpotensi bocor, dan setiap dinding yang dilalui digerudi berpuluh tahun selepas rumah dibina.",
      "Kerja di sini memerlukan penjagaan terhadap bangunan sama seperti terhadap mesin. Dinding kayu membawa getaran secara berbeza, siling rendah, dan sering langsung tiada palka servis. Kami merancang laluan sebelum bermula, melindungi kayu, dan mengelak memotong struktur jika laluan permukaan memadai.",
    ],
    zh: [
      "甘榜峇鲁是吉隆坡市中心最后一座传统马来甘榜，在那里施工和城里任何地方都不一样。房子是木构的，有些超过八十年；巷子窄到货车只能停在主路上；而空调，如果有的话，通常是随着家庭人口增加，一个房间一个房间加装的。",
      "这段历史在安装上看得很清楚。前厅那台机组，可能经由一条穿过厨房、浴室墙和走廊的管路，接到屋子后方的冷凝器。每一个接头都可能是漏点，而它穿过的每一道墙，都是房子盖好几十年后才钻的。",
      "这里的工作需要对建筑和对机器一样小心。木墙传递震动的方式不同，天花板低，而且往往根本没有检修口。我们开工前先规划路线、保护木料，能用明管解决就不去切结构。",
    ],
  },
  buildings: {
    en: [
      "Traditional timber village houses, some pre-war",
      "Renovated kampung houses with modern extensions",
      "Low-rise flats on the northern edge of the village",
      "Malay-owned shophouses along Jalan Raja Muda Musa",
      "Homestays and small guesthouses operating in converted rooms",
    ],
    ms: [
      "Rumah kampung kayu tradisional, ada yang sebelum perang",
      "Rumah kampung diubah suai dengan lanjutan moden",
      "Flat rendah di pinggir utara kampung",
      "Rumah kedai milik Melayu sepanjang Jalan Raja Muda Musa",
      "Homestay dan rumah tetamu kecil beroperasi di bilik yang diubah suai",
    ],
    zh: [
      "传统木构甘榜屋，部分建于战前",
      "经过翻新、加建现代空间的甘榜屋",
      "村子北缘的低层组屋",
      "Jalan Raja Muda Musa 沿线的马来业主店屋",
      "以改装房间经营的家庭旅馆与小型民宿",
    ],
  },
  localIssues: {
    en: [
      {
        title: "Long, multi-room pipe routes",
        body: "A pipe added room by room over thirty years can cross six walls. Every joint is a candidate leak, and tracing one takes longer than the repair itself.",
      },
      {
        title: "No service hatch in old ceilings",
        body: "Timber ceilings were never built with access in mind. We cut a proper hatch with the owner's consent and make it look like it was always there.",
      },
      {
        title: "Vibration in timber construction",
        body: "A compressor mounted on a timber wall transmits noise through the whole house. Isolating the bracket or relocating the condenser changes the experience of the entire home.",
      },
      {
        title: "Heritage restrictions on external work",
        body: "Some properties fall under conservation guidance. We discuss what can be changed externally before quoting work that would alter the frontage.",
      },
    ],
    ms: [
      {
        title: "Laluan paip panjang merentas banyak bilik",
        body: "Paip yang ditambah bilik demi bilik selama tiga puluh tahun boleh melintasi enam dinding. Setiap sambungan calon kebocoran, dan mengesannya mengambil masa lebih lama daripada pembaikan itu sendiri.",
      },
      {
        title: "Tiada palka servis di siling lama",
        body: "Siling kayu tidak pernah dibina dengan akses dalam fikiran. Kami memotong palka yang betul dengan persetujuan pemilik dan menjadikannya kelihatan seperti asal.",
      },
      {
        title: "Getaran dalam pembinaan kayu",
        body: "Kompressor yang dipasang pada dinding kayu menghantar bunyi ke seluruh rumah. Mengasingkan braket atau memindahkan kondenser mengubah pengalaman seluruh rumah.",
      },
      {
        title: "Kekangan warisan pada kerja luaran",
        body: "Sesetengah hartanah tertakluk kepada panduan pemuliharaan. Kami membincangkan apa yang boleh diubah secara luaran sebelum menyebut harga kerja yang mengubah hadapan bangunan.",
      },
    ],
    zh: [
      {
        title: "横跨多个房间的长管路",
        body: "三十年来一个房间一个房间加出来的管路，可能穿过六道墙。每个接头都可能是漏点，而查漏花的时间比修的时间还长。",
      },
      {
        title: "老天花板没有检修口",
        body: "木造天花板当初盖的时候，从没考虑过检修。我们在业主同意下开一个规范的检修口，并让它看起来本来就是那样。",
      },
      {
        title: "木构建筑的震动",
        body: "装在木墙上的压缩机会把噪音传遍整间屋子。给支架加隔振，或把冷凝器移位，改变的是整个家的居住感受。",
      },
      {
        title: "外部工程的遗产保护限制",
        body: "部分房产受保存指引约束。会影响临街立面的工程，我们在报价前会先讨论哪些能改。",
      },
    ],
  },
  access: {
    en: [
      "Narrow lanes: the van parks on Jalan Raja Muda Musa; tools are carried in.",
      "Confirm whether the house has rear access through an alley; many do not.",
      "Heritage properties: discuss external changes before booking.",
    ],
    ms: [
      "Lorong sempit: van meletak di Jalan Raja Muda Musa; alat dibawa masuk.",
      "Sahkan sama ada rumah mempunyai akses belakang melalui lorong; banyak yang tiada.",
      "Hartanah warisan: bincangkan perubahan luaran sebelum menempah.",
    ],
    zh: [
      "窄巷：货车停在 Jalan Raja Muda Musa，工具以人力搬入。",
      "请确认屋子后方是否有小巷可进出；很多没有。",
      "遗产房产：预约前先讨论外部改动。",
    ],
  },
  nearby: [
    "kuala-lumpur-city",
    "bukit-bintang",
    "setapak",
    "wangsa-maju",
    "mont-kiara",
  ],
  postcodes: ["50300", "50400"],
  faqs: {
    en: [
      {
        question:
          "Can you service a kampung house in Kampung Baru with timber walls?",
        answer:
          "Yes, with care. Timber walls and the older roofs here will not take a new wall bracket drilled blind, so where a bracket already exists we reuse it and check the fixing, and where it does not we agree the position with the owner first. The wash is done with a contained method because many of these houses have no external drain.",
      },
      {
        question:
          "The new condominiums at the edge of Kampung Baru — is that the same booking?",
        answer:
          "No. The high-rise blocks along the Jalan Ampang and Jalan Sultan Ismail edge work through a management office, with lift protection, a permit and usually a restricted hour window. Kampung houses are booked directly with the owner. Tell us which one you are in and the paperwork is right the first time.",
      },
    ],
    ms: [
      {
        question:
          "Bolehkah anda menservis rumah kampung di Kampung Baru yang berdinding kayu?",
        answer:
          "Boleh, dengan berhati-hati. Dinding kayu dan bumbung lama di sini tidak sesuai digerudi secara membuta untuk pendakap baharu, jadi jika pendakap sudah ada kami gunakannya semula dan periksa pengikatnya, dan jika tiada kami persetujui kedudukan dengan tuan rumah dahulu. Cucian dibuat secara terkawal kerana banyak rumah di sini tiada saliran luar.",
      },
      {
        question: "Kondominium baharu di pinggir Kampung Baru — tempahan sama?",
        answer:
          "Tidak. Blok tinggi di pinggir Jalan Ampang dan Jalan Sultan Ismail berurusan melalui pejabat pengurusan, dengan perlindungan lif, permit dan biasanya waktu terhad. Rumah kampung ditempah terus dengan tuan rumah. Beritahu anda di mana, supaya dokumen betul kali pertama.",
      },
    ],
    zh: [
      {
        question: "甘榜峇鲁的木墙老屋你们能清洗吗？",
        answer:
          "能，但要小心。这里的木墙与旧屋顶不能盲目钻孔装新支架，已有支架的我们沿用并检查固定件，没有的先跟屋主谈定位置。清洗采用控制水量的做法，因为很多房子没有室外排水。",
      },
      {
        question: "甘榜峇鲁边缘的新公寓，预约方式一样吗？",
        answer:
          "不一样。Jalan Ampang 与 Jalan Sultan Ismail 旁的高楼要经管理处安排，需要升降机保护、许可证，通常还有时段限制。甘榜房子则直接与屋主预约。告诉我们属于哪一种，文件一次就办对。",
      },
    ],
  },
  confirmed: true,
};
