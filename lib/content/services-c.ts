import type { ServiceContent } from "@/lib/content/types";

/* ────────────────────────────────────────────────────────────────────────────
   Maintenance plan · Residential · Commercial
   ──────────────────────────────────────────────────────────────────────────── */

export const maintenance: ServiceContent = {
  route: "maintenance",
  slug: "maintenance",
  name: { en: "Maintenance Plan", ms: "Pelan Penyelenggaraan", zh: "保养合约" },
  shortName: { en: "Maintenance plan", ms: "Pelan penyelenggaraan", zh: "保养合约" },
  headline: {
    en: "Scheduled maintenance so the unit never fails at the worst time",
    ms: "Penyelenggaraan berjadual supaya unit tidak rosak pada masa yang tidak sesuai",
    zh: "定期保养，让空调不在最糟的时候故障",
  },
  summary: {
    en: "A scheduled servicing contract for homes and small businesses — fixed visits, priority response and a written record per unit.",
    ms: "Kontrak servis berjadual untuk rumah dan perniagaan kecil — lawatan tetap, respons keutamaan dan rekod bertulis bagi setiap unit.",
    zh: "为住家与中小企业设计的定期保养合约 —— 固定上门次数、优先响应，并逐台留存书面记录。",
  },
  description: {
    en: [
      "Air-conditioning fails in a predictable order. Units that are cleaned on schedule rarely develop the blocked drains, seized blowers and compressor strain that turn a small fault into a heatwave-week breakdown.",
      "Our maintenance plan puts every unit on a fixed servicing cycle with a written checklist per visit. You get the same standard of work each time, a record of what was found, and a single point of contact when something does go wrong.",
      "Plans are priced by the number of units and visits per year. We will recommend the frequency based on how the space is used — a home and a restaurant do not need the same schedule.",
      "A maintenance plan is not the same product as a one-off service. A service fixes the condition of the unit today; a plan keeps it from reaching the condition where repairs start. The difference shows up in year three, when planned units are still on their original compressor and unplanned ones are being quoted for one.",
      "What a planned visit includes, every time: filters washed, coil inspected and rinsed, blower checked for coating, drain pan and line flushed and tested with water, gas pressures read against ambient temperature, running current measured, capacitor values checked, outdoor coil cleaned, and the condensate pump tested on cassettes. The list is written down, and it is the same list every visit so results can be compared.",
      "Frequency is set by usage rather than by a calendar. A bedroom unit running eight hours a night wants a visit every three to four months. A shoplot cassette running twelve hours a day, six days a week wants every eight to ten weeks. A restaurant kitchen unit wants every six to eight weeks and a different cleaning method.",
      "The commercial value of the plan is the paperwork. Each visit produces a report listing units by label, readings taken, faults found and parts recommended. For a landlord that is evidence at the end of a tenancy; for a business it is an audit trail; for a warranty claim it is the difference between approval and argument.",
      "Pricing depends on unit count, unit type and visits per year, and we quote it that way rather than advertising a single figure that will not survive contact with your building. Multi-unit properties get a per-unit rate; single homes with two or three units usually do better on a fixed quarterly visit than on a contract.",
      "One honest caveat: a plan does not make an old machine new. If a unit is already leaking refrigerant or has a failing compressor, the plan will find it faster, not prevent it. We would rather tell you that on the survey than sell you twelve months of visits on a machine that needs replacing.",

    ],
    ms: [
      "Aircond rosak mengikut urutan yang boleh dijangka. Unit yang dicuci mengikut jadual jarang mengalami saliran tersumbat, blower tersekat dan tekanan kompressor yang menukar kerosakan kecil menjadi kerosakan pada minggu gelombang panas.",
      "Pelan penyelenggaraan kami meletakkan setiap unit pada kitaran servis tetap dengan senarai semak bertulis setiap lawatan. Anda mendapat standard kerja yang sama setiap kali, rekod apa yang ditemui, dan satu titik hubungan apabila berlaku masalah.",
      "Pelan dinilai mengikut bilangan unit dan lawatan setahun. Kami akan mencadangkan kekerapan berdasarkan cara ruang digunakan — rumah dan restoran tidak memerlukan jadual yang sama.",
      "Pelan penyelenggaraan bukan produk yang sama dengan servis sekali. Servis membaiki keadaan unit hari ini; pelan menghalangnya daripada sampai ke keadaan yang memerlukan pembaikan. Bezanya kelihatan pada tahun ketiga, apabila unit berpelan masih menggunakan pemampat asal dan unit tanpa pelan sedang disebut harga untuk satu.",
      "Apa yang termasuk dalam lawatan berpelan, setiap kali: penapis dicuci, gegelung diperiksa dan dibilas, blower diperiksa untuk salutan, dulang dan talian saliran disiram dan diuji dengan air, tekanan gas dibaca berbanding suhu persekitaran, arus berjalan diukur, nilai kapasitor diperiksa, gegelung luaran dicuci, dan pam kondensat diuji pada kaset. Senarai itu ditulis, dan ia senarai yang sama setiap lawatan supaya hasil boleh dibandingkan.",
      "Kekerapan ditetapkan oleh penggunaan, bukan kalendar. Unit bilik tidur yang berjalan lapan jam semalam memerlukan lawatan setiap tiga hingga empat bulan. Kaset kedai yang berjalan dua belas jam sehari, enam hari seminggu, memerlukan setiap lapan hingga sepuluh minggu. Unit dapur restoran memerlukan setiap enam hingga lapan minggu dengan kaedah cucian berbeza.",
      "Nilai komersial pelan ini ialah dokumennya. Setiap lawatan menghasilkan laporan yang menyenaraikan unit mengikut label, bacaan yang diambil, kerosakan yang ditemui dan alat ganti yang dicadangkan. Bagi tuan rumah itu bukti di akhir penyewaan; bagi perniagaan ia jejak audit; bagi tuntutan waranti ia perbezaan antara kelulusan dan pertengkaran.",
      "Harga bergantung pada bilangan unit, jenis unit dan lawatan setahun, dan kami menyebutnya begitu dan bukan mengiklankan satu angka yang tidak akan bertahan apabila berjumpa bangunan anda. Hartanah berbilang unit mendapat kadar seunit; rumah tunggal dengan dua atau tiga unit biasanya lebih baik dengan lawatan suku tahunan tetap daripada kontrak.",
      "Satu peringatan jujur: pelan tidak menjadikan mesin lama baharu. Jika unit sudah bocor refrigeran atau pemampatnya hampir gagal, pelan akan menemukannya lebih cepat, bukan menghalangnya. Kami lebih suka memberitahu anda semasa tinjauan daripada menjual dua belas bulan lawatan pada mesin yang perlu diganti.",

    ],
    zh: [
      "空调的故障是有顺序可循的。按时清洗的机器，很少出现排水堵塞、风轮卡死与压缩机过载 —— 而这几个问题，正是把一次小故障拖成热浪周里的大修的原因。",
      "我们的保养合约让每台机器按固定周期保养，每次上门都有书面检查表。您得到一致的服务标准、每次的发现记录，以及出问题时的单一联络窗口。",
      "合约按机器数量与每年上门次数计价。我们会根据空间的使用方式建议频率 —— 住家与餐厅需要的节奏并不相同。",
      "保养计划跟一次性保养不是同一个产品。保养是处理机器今天的状态；计划是让它永远不要走到需要维修的那一步。差别在第三年才看得出来：有计划的机器还在用原装压缩机，没计划的正在被报价换一台。",
      "每次计划上门都包含：洗滤网、检查并冲洗盘管、看风轮有没有结层、通并用水测接水盘和排水管、对照环境温度读冷媒压力、量运行电流、测电容值、洗室外盘管，卡式机还要测冷凝水泵。清单是写下来的，而且每次都是同一份，结果才能对比。",
      "频率按使用量定，不按日历定。一晚开八小时的卧室机，三到四个月一次；一天开十二小时、一周六天的店面卡式机，八到十周一次；餐厅厨房的机器六到八周一次，而且清洗方式不一样。",
      "计划真正的商业价值是那份记录。每次上门出一份报告：按标签列出机器、记录读数、发现的问题、建议的零件。对房东，这是退租时的证据；对企业，这是审计轨迹；对保用索赔，这是「批」和「吵」之间的差别。",
      "价格按台数、机型和每年次数算 —— 我们就这样报，而不是登一个遇到你那栋楼就撑不住的单一数字。多台物业按台计价；只有两三台的家庭，固定每季上门通常比签合约划算。",
      "一句老实话：计划不会让老机器变新。机器已经在漏冷媒、压缩机快不行了，计划能更快发现它，但挡不住它。这种事我们宁愿在勘察时说，也不愿意卖你十二个月的上门。",

    ],
  },
  includes: {
    en: [
      "Scheduled general servicing visits (frequency set per site)",
      "Written per-unit checklist and findings report",
      "Priority scheduling for breakdowns",
      "Discounted repair labour for covered units",
      "Reminder before each visit so access is ready",
      "Consolidated annual record for landlords and managers",
    ],
    ms: [
      "Lawatan servis am berjadual (kekerapan ditetapkan mengikut tapak)",
      "Senarai semak dan laporan penemuan bertulis bagi setiap unit",
      "Penjadualan keutamaan untuk kerosakan",
      "Diskaun buruh pembaikan untuk unit yang dilindungi",
      "Peringatan sebelum setiap lawatan supaya akses sedia",
      "Rekod tahunan disatukan untuk tuan rumah dan pengurus",
    ],
    zh: [
      "按计划进行的常规保养上门（频率按现场设定）",
      "逐台书面检查表与发现报告",
      "故障优先排期",
      "受保机器的维修人工优惠",
      "每次上门前提醒，确保人员可进场",
      "为房东与物业管理者提供年度汇总记录",
    ],
  },
  excludes: {
    en: [
      "Parts and major repairs — discounted, but not included",
      "Chemical washes beyond the visits specified in the plan",
      "Units added after the contract starts, unless the plan is amended",
    ],
    ms: [
      "Alat ganti dan pembaikan utama — diskaun, tetapi tidak termasuk",
      "Cuci kimia melebihi lawatan yang dinyatakan dalam pelan",
      "Unit ditambah selepas kontrak bermula, melainkan pelan dipinda",
    ],
    zh: [
      "零件与大修 —— 享折扣但不包含",
      "超出合约规定次数的化学清洗",
      "合约生效后新增的机器，除非修订合约",
    ],
  },
  bestFor: {
    en: "Landlords, Airbnb operators, offices, clinics, salons and any home with three or more units.",
    ms: "Tuan rumah, pengendali Airbnb, pejabat, klinik, salon dan mana-mana rumah dengan tiga unit atau lebih.",
    zh: "房东、Airbnb 经营者、办公室、诊所、美发院，以及拥有三台以上空调的住家。",
  },
  recommendedInterval: {
    en: "2–4 visits per year, depending on usage and environment.",
    ms: "2–4 lawatan setahun, bergantung pada penggunaan dan persekitaran.",
    zh: "每年 2–4 次，视使用情况与环境而定。",
  },
  faqs: {
    en: [
      {
        question: "Is a maintenance plan cheaper than paying per visit?",
        answer:
          "For three or more units, usually yes — the per-unit cost is lower and the discount on repair labour adds up. For a single unit used lightly, pay-as-you-go is often better value, and we will tell you so.",
      },
      {
        question: "Can I cancel?",
        answer:
          "Plans run for twelve months. Cancellation terms are stated in the agreement, and unused visits are handled as set out there — we do not hide it in fine print.",
      },
      {
        question: "Do you cover commercial premises?",
        answer:
          "Yes, including offices, retail, clinics and restaurants. Commercial sites with grease or high occupancy usually need a different frequency, which we set after an assessment.",
      },
      {
        question: "Is there a minimum number of units for a maintenance plan?",
        answer:
          "No. A home with two units can book two visits a year, and a shop with fifteen can book four. The plan is priced by unit count and visits, so the only thing we change is the frequency — based on how the space is used, not on a sales tier.",
      },
      {
        question: "What happens if a unit breaks between scheduled visits?",
        answer:
          "The plan covers the scheduled visits, not breakdowns. A fault is diagnosed and quoted separately at the normal rates, and any repair carries the same one-month workmanship warranty. We would rather be clear about that now than argue about it later.",
      },
    ],
    ms: [
      {
        question: "Adakah pelan penyelenggaraan lebih murah daripada bayar setiap lawatan?",
        answer:
          "Untuk tiga unit atau lebih, biasanya ya — kos seunit lebih rendah dan diskaun buruh pembaikan terkumpul. Untuk satu unit yang jarang digunakan, bayar mengikut lawatan selalunya lebih berbaloi, dan kami akan beritahu demikian.",
      },
      {
        question: "Bolehkah saya membatalkan?",
        answer:
          "Pelan berjalan selama dua belas bulan. Terma pembatalan dinyatakan dalam perjanjian, dan lawatan yang belum digunakan diuruskan seperti yang termaktub — kami tidak menyembunyikannya dalam tulisan halus.",
      },
      {
        question: "Adakah anda meliputi premis komersial?",
        answer:
          "Ya, termasuk pejabat, kedai runcit, klinik dan restoran. Tapak komersial dengan gris atau penghunian tinggi biasanya memerlukan kekerapan berbeza, yang kami tetapkan selepas penilaian.",
      },
      {
        question: "Adakah bilangan unit minimum untuk pelan penyelenggaraan?",
        answer:
          "Tiada. Rumah dengan dua unit boleh menempah dua lawatan setahun, dan kedai dengan lima belas unit boleh menempah empat. Pelan dihargakan mengikut bilangan unit dan lawatan, jadi satu-satunya perkara yang kami ubah ialah kekerapan — berdasarkan cara ruang digunakan, bukan pakej jualan.",
      },
      {
        question: "Apa berlaku jika unit rosak antara lawatan berjadual?",
        answer:
          "Pelan meliputi lawatan berjadual, bukan kerosakan. Kerosakan didiagnosis dan disebut harga secara berasingan pada kadar biasa, dan setiap pembaikan membawa waranti kerja tangan satu bulan yang sama. Kami lebih suka jelaskan sekarang daripada berbantah kemudian.",
      },
    ],
    zh: [
      {
        question: "保养合约比每次付费更便宜吗？",
        answer:
          "三台以上通常更便宜 —— 单台成本更低，加上维修人工折扣。若只有一台且使用不频繁，逐次付费往往更划算，我们会如实告知。",
      },
      {
        question: "可以取消吗？",
        answer:
          "合约为期十二个月。取消条款写在协议中，未使用的上门次数按协议处理 —— 我们不会把它藏在小字里。",
      },
      {
        question: "包含商业场所吗？",
        answer:
          "包含，包括办公室、零售店、诊所与餐厅。油污较重或人流密集的商业场所通常需要不同频率，我们会在评估后设定。",
      },
      {
        question: "保养合约有最低台数吗？",
        answer:
          "没有。两台机器的住家可以订一年两次，十五台的店可以订四次。合约按台数和上门次数计价，我们只调频率 —— 看空间怎么用，不看销售档位。",
      },
      {
        question: "预约好的两次之间机器坏了怎么办？",
        answer:
          "合约覆盖的是排定的保养，不含故障维修。故障按正常价格检测、另行报价，每次维修同样附一个月工艺保修。这一点现在讲清楚，比以后争好。",
      },
    ],
  },
};

export const residential: ServiceContent = {
  route: "residential",
  slug: "residential",
  name: { en: "Residential Air-cond Service", ms: "Servis Aircond Kediaman", zh: "住家空调服务" },
  shortName: { en: "Residential", ms: "Kediaman", zh: "住家" },
  headline: {
    en: "Air-cond care for homes, condos and rentals",
    ms: "Penjagaan aircond untuk rumah, kondominium dan sewaan",
    zh: "住家、公寓与出租单位的空调服务",
  },
  summary: {
    en: "Servicing, repairs and installation for the way Malaysian homes actually use air-cond — bedrooms running all night, living rooms on weekends, and tenants who need it working.",
    ms: "Servis, pembaikan dan pemasangan mengikut cara rumah di Malaysia sebenarnya menggunakan aircond — bilik tidur sepanjang malam, ruang tamu hujung minggu, dan penyewa yang memerlukannya berfungsi.",
    zh: "贴合马来西亚住家实际使用方式的空调保养、维修与安装 —— 卧室整夜运转、客厅周末使用，以及需要正常运作的租客。",
  },
  description: {
    en: [
      "Homes have a different pattern from offices: fewer hours of use, but far more dirt per hour, because bedroom units pull in dust, skin cells, hair and cooking particles from the whole house.",
      "We size our recommendations to that reality — a bedroom unit needs servicing on a schedule tied to how many hours it runs, not to a fixed calendar. We also work around families, tenants and handover dates.",
      "For landlords, we provide per-unit written records so you can show a tenant or a new buyer exactly what was done and when.",
      "A home is harder on an air-cond than an office in one specific way: the unit sits in the room where people sleep, shed skin cells, cook and keep pets. A bedroom unit pulls in hair, dust and cooking particles for eight hours a night, and the filter is the only thing standing between that and the coil.",
      "That is why home servicing is scheduled by hours of use rather than by a yearly date. A bedroom used every night needs attention every three to four months; a guest room used twice a month can stretch to six. We will say which is which instead of selling every unit the same plan.",
      "Homes also have practical constraints that offices do not: a sleeping baby, a work-from-home call, a tenant who needs notice, a handover date. We book around them, work quietly where it matters, and can service one unit while the rest of the house stays cool.",
      "For families with young children we pay particular attention to the drain line and the drain pan, because a blocked drain dripping onto a nursery wall is the most common home air-cond problem we see, and the easiest to prevent with a flush at every visit.",
      "For landlords and agents, every visit produces a per-unit record: what was done, what was found, photographs where relevant, and the next recommended date. At the end of a tenancy that record answers the question every deposit dispute turns on — was the unit maintained or not.",
      "Cost is per unit, with a small discount from three units upwards. Most landed and condo homes in the Klang Valley have two to four units, and the honest advice is usually to service them all in one visit twice a year plus a deep clean on the units that run every night.",

    ],
    ms: [
      "Rumah mempunyai corak berbeza daripada pejabat: jam penggunaan lebih sedikit, tetapi kotoran sejam jauh lebih banyak, kerana unit bilik tidur menarik habuk, sel kulit, rambut dan zarah memasak dari seluruh rumah.",
      "Kami menyesuaikan cadangan dengan realiti itu — unit bilik tidur perlu diservis mengikut jadual yang berkait dengan berapa jam ia berjalan, bukan kalendar tetap. Kami juga menyesuaikan dengan keluarga, penyewa dan tarikh serah kunci.",
      "Untuk tuan rumah, kami menyediakan rekod bertulis setiap unit supaya anda boleh menunjukkan kepada penyewa atau pembeli baharu apa yang telah dilakukan dan bila.",
      "Rumah lebih keras terhadap aircond daripada pejabat dalam satu perkara khusus: unit itu berada di bilik tempat orang tidur, menanggalkan sel kulit, memasak dan memelihara haiwan. Unit bilik tidur menyedut rambut, habuk dan zarah masakan selama lapan jam semalam, dan penapis ialah satu-satunya penghalang antara itu dan gegelung.",
      "Sebab itu servis rumah dijadualkan mengikut jam penggunaan dan bukan tarikh tahunan. Bilik tidur yang digunakan setiap malam memerlukan perhatian setiap tiga hingga empat bulan; bilik tetamu yang digunakan dua kali sebulan boleh sampai enam bulan. Kami akan beritahu yang mana satu, bukan menjual pelan sama kepada setiap unit.",
      "Rumah juga mempunyai kekangan praktikal yang tiada di pejabat: bayi yang sedang tidur, panggilan kerja dari rumah, penyewa yang perlu notis, tarikh serah kunci. Kami menempah mengelilinginya, bekerja senyap di tempat yang penting, dan boleh menservis satu unit sementara seluruh rumah kekal sejuk.",
      "Bagi keluarga dengan anak kecil, kami memberi perhatian khusus pada talian dan dulang saliran, kerana saliran tersumbat yang menitis ke dinding bilik nurseri ialah masalah aircond rumah paling biasa kami temui, dan paling mudah dicegah dengan siraman pada setiap lawatan.",
      "Bagi tuan rumah dan ejen, setiap lawatan menghasilkan rekod seunit: apa yang dilakukan, apa yang ditemui, gambar jika berkaitan, dan tarikh cadangan seterusnya. Di akhir penyewaan, rekod itu menjawab soalan yang menjadi asas setiap pertikaian deposit — adakah unit itu diselenggara atau tidak.",
      "Kos ialah seunit, dengan diskaun kecil bermula tiga unit. Kebanyakan rumah teres dan kondo di Lembah Klang mempunyai dua hingga empat unit, dan nasihat jujur biasanya ialah servis semuanya dalam satu lawatan dua kali setahun serta cucian mendalam pada unit yang berjalan setiap malam.",

    ],
    zh: [
      "住家的使用模式与办公室不同：运行时数更少，但单位时间吸入的脏污更多 —— 卧室机把整间屋子的灰尘、皮屑、毛发与厨房微粒都吸进来。",
      "我们的建议贴合这个现实：卧室机的保养周期应跟运行时数挂钩，而不是固定日历。我们也会配合家庭作息、租客与交屋日期安排。",
      "对房东而言，我们提供逐台书面记录，让您能向租客或新买家出示做过什么、何时做的。",
      "住家对冷气的消耗，在一点上比办公室更狠：机器就装在人们睡觉、掉皮屑、煮饭、养宠物的房间里。卧室机一晚八小时吸进头发、灰尘和油烟粒子，而滤网是这些东西和盘管之间唯一的屏障。",
      "所以住家保养按使用小时排，不按年度日期排。每晚都用的卧室，三到四个月一次；一个月用两次的客房，可以拉到半年。哪台是哪种，我们会讲清楚，而不是每台都卖同一套计划。",
      "住家还有些办公室没有的限制：睡着的小孩、在家开会的电话、需要提前通知的租客、交屋日期。我们围着这些排时间，该安静的时候安静，也可以只做一台，让屋里其他地方照样凉着。",
      "有小孩的家庭，我们会特别看排水管和接水盘 —— 排水堵了往婴儿房墙上滴，是我们见过最常见的住家冷气问题，也是每次上门通一次就能防住的问题。",
      "房东和中介：每次上门出一份按台的记录 —— 做了什么、发现什么、相关照片、下次建议日期。退租的时候，这份记录回答的正是每个押金争议的核心问题：这台机器到底有没有保养过。",
      "按台计价，三台起有小折扣。巴生谷的排屋和公寓大多两到四台，老实说通常的建议是：一年两次一次做完，每晚都在跑的那几台加一次深度清洗。",

    ],
  },
  includes: {
    en: [
      "Servicing, chemical wash and overhaul for split, cassette and window units",
      "Repairs with written diagnosis",
      "Installation for new and replacement units",
      "Per-unit records for landlords and property agents",
      "Scheduling that works around tenants and handovers",
    ],
    ms: [
      "Servis, cuci kimia dan overhaul untuk unit split, cassette dan tingkap",
      "Pembaikan dengan diagnosis bertulis",
      "Pemasangan untuk unit baharu dan penggantian",
      "Rekod setiap unit untuk tuan rumah dan ejen hartanah",
      "Penjadualan yang menyesuaikan dengan penyewa dan serah kunci",
    ],
    zh: [
      "分体、天花与窗式机的保养、化学清洗与大修",
      "附书面诊断的维修",
      "新机与替换机的安装",
      "为房东与房产经纪提供逐台记录",
      "配合租客与交屋时间安排上门",
    ],
  },
  excludes: {
    en: [
      "Commercial-grade equipment and central plant",
      "Structural or electrical works beyond a standard plug point",
    ],
    ms: [
      "Peralatan gred komersial dan loji pusat",
      "Kerja struktur atau elektrik melebihi titik plug standard",
    ],
    zh: [
      "商用级设备与中央空调系统",
      "标准插座以外的结构或电气工程",
    ],
  },
  bestFor: {
    en: "Owner-occupied homes, condominiums, apartments, terrace houses and rental properties.",
    ms: "Rumah kediaman sendiri, kondominium, apartmen, rumah teres dan hartanah sewaan.",
    zh: "自住住宅、公寓、组屋、排屋与出租物业。",
  },
  recommendedInterval: {
    en: "Every 3–4 months for units used nightly.",
    ms: "Setiap 3–4 bulan untuk unit yang digunakan setiap malam.",
    zh: "每晚使用的机器，每 3–4 个月一次。",
  },
  faqs: {
    en: [
      {
        question: "Can you work around tenants?",
        answer:
          "Yes. We coordinate directly with the tenant for access and send you the report afterwards. You do not need to be present if the tenant can let us in.",
      },
      {
        question: "Do you service window units?",
        answer:
          "Yes, including full disassembly for deep cleaning. Window units are heavier and often need two people and a support, which is reflected in the quote.",
      },
      {
        question: "How many units can you do in one visit?",
        answer:
          "Typically two to four wall-mounted units in a half-day, depending on access and condition. Larger homes are usually split across two visits so nothing is rushed.",
      },
      { question: "Do you charge extra for a second or third unit at the same address?", answer: "No call-out is charged twice for the same visit. Each unit is priced per unit, so three bedroom units in one visit cost three unit prices and one trip — which is why booking them together is cheaper than three separate appointments." },
      {
        question: "Can you do several units in one visit?",
        answer:
          "Yes, and it is cheaper per unit because the travel and setup are shared. Tell us the number of units and the rooms when you book: we schedule by how long the work actually takes, so a three-unit house gets a longer slot rather than three rushed ones.",
      },
    ],
    ms: [
      {
        question: "Bolehkah anda bekerja mengikut jadual penyewa?",
        answer:
          "Boleh. Kami berurusan terus dengan penyewa untuk akses dan menghantar laporan kepada anda selepas itu. Anda tidak perlu hadir jika penyewa boleh membuka pintu.",
      },
      {
        question: "Adakah anda menservis unit tingkap?",
        answer:
          "Ya, termasuk pembongkaran penuh untuk cucian mendalam. Unit tingkap lebih berat dan selalunya memerlukan dua orang serta sokongan, yang dicerminkan dalam sebut harga.",
      },
      {
        question: "Berapa banyak unit boleh dibuat dalam satu lawatan?",
        answer:
          "Biasanya dua hingga empat unit dinding dalam separuh hari, bergantung pada akses dan keadaan. Rumah besar biasanya dibahagikan kepada dua lawatan supaya tiada kerja tergesa-gesa.",
      },
      { question: "Adakah anda mengenakan caj tambahan untuk unit kedua atau ketiga di alamat sama?", answer: "Tiada panggilan dikenakan dua kali untuk lawatan sama. Setiap unit dihargakan seunit, jadi tiga unit bilik tidur dalam satu lawatan berharga tiga harga unit dan satu perjalanan — sebab itu menempah bersama lebih murah daripada tiga janji berasingan." },
      {
        question: "Bolehkah beberapa unit dibuat dalam satu lawatan?",
        answer:
          "Boleh, dan ia lebih murah per unit kerana perjalanan dan persediaan dikongsi. Beritahu bilangan unit dan bilik semasa menempah: kami menjadualkan mengikut berapa lama kerja itu sebenarnya mengambil masa, jadi rumah tiga unit mendapat slot lebih panjang dan bukan tiga slot yang tergesa-gesa.",
      },
    ],
    zh: [
      {
        question: "可以配合租客的时间吗？",
        answer:
          "可以。我们直接与租客协调进场时间，事后把报告发给您。只要租客能开门，您不必亲自在场。",
      },
      {
        question: "窗式机也服务吗？",
        answer:
          "服务，包含深度清洗所需的整机拆解。窗式机较重，通常需要两人与支撑架，报价会反映这一点。",
      },
      {
        question: "一次上门能做几台？",
        answer:
          "视位置与状况，半天通常可做二至四台壁挂机。大户型一般拆成两次上门，避免赶工。",
      },
      { question: "同一个地址第二台、第三台要另外加钱吗？", answer: "同一次上门不会重复收车马费。按台计价，所以一次上门做三台卧室机，就是三个单台价加一趟车 —— 这就是为什么一起约比分开约三次便宜。" },
      {
        question: "一次上门可以做好几台吗？",
        answer:
          "可以，而且每台更便宜，因为车程和准备工作是共用的。预约时告诉我们台数和房间：我们按实际工时排期，所以三台的住家拿到的是一个较长时段，而不是三个赶出来的时段。",
      },
    ],
  },
};

export const commercial: ServiceContent = {
  route: "commercial",
  slug: "commercial",
  name: { en: "Commercial Air-cond Service", ms: "Servis Aircond Komersial", zh: "商用空调服务" },
  shortName: { en: "Commercial", ms: "Komersial", zh: "商用" },
  headline: {
    en: "Commercial air-cond maintenance that protects trading hours",
    ms: "Penyelenggaraan aircond komersial yang melindungi waktu perniagaan",
    zh: "守护营业时间的商用空调维保",
  },
  summary: {
    en: "Scheduled servicing, repairs and installation for offices, shops, clinics and restaurants — planned around your operating hours, with the paperwork your business needs.",
    ms: "Servis berjadual, pembaikan dan pemasangan untuk pejabat, kedai, klinik dan restoran — dirancang mengikut waktu operasi anda, dengan dokumentasi yang diperlukan perniagaan.",
    zh: "为办公室、店铺、诊所与餐厅提供定期保养、维修与安装 —— 配合您的营业时间，并提供企业所需的文件记录。",
  },
  description: {
    en: [
      "Commercial units run longer, filter dirtier air and are judged by customers, not just by the people who pay the bill. A warm dining room or a stuffy clinic waiting area costs revenue every hour it is uncomfortable.",
      "We plan commercial maintenance around your operating hours — before opening, after closing, or during scheduled closures — and we work in zones so part of the premises always stays comfortable.",
      "Every visit produces a written report: units serviced, readings taken, faults found, parts recommended. For managed buildings we can consolidate reports across sites.",
      "A commercial unit is judged by people who are not paying the bill. A customer in a warm dining room, a patient in a stuffy clinic waiting area, or staff in an office that never quite cools do not care what the servicing cost — they care that it is uncomfortable, and they leave or complain.",
      "Commercial equipment also runs a different duty cycle. Ten to twelve hours a day, six days a week, with grease in a kitchen, dust in a workshop, lint in a salon and heavy footfall through an open door in retail. A schedule copied from a residential contract will not hold; frequency has to follow the load.",
      "We plan around trading hours: before opening, after closing, or on a closed day, in zones so part of the premises always stays comfortable. For a shoplot that cannot close, we work one cassette at a time and leave the rest running.",
      "Every visit produces a written report — units by label, readings, faults, recommended parts, and photographs where a fault is not obvious. Managed buildings get consolidated reports across sites or floors, and accounts teams get a single invoice reference per property.",
      "For restaurants and food premises, the cleaning method matters as much as the frequency. Grease sets on the coil like a shell and a normal rinse will not touch it; those units need a degreasing chemical clean, and the drain line needs enzyme treatment or it will block within months.",
      "If you are comparing quotes, compare the scope rather than the headline price: how many visits, which units, whether the drain is flushed and tested, whether readings are recorded, whether cassettes' pumps are checked, and what happens when a unit fails between visits. The cheapest per-visit rate is often the one that quietly excludes half the work.",

    ],
    ms: [
      "Unit komersial beroperasi lebih lama, menapis udara lebih kotor dan dinilai oleh pelanggan, bukan hanya oleh pembayar bil. Ruang makan yang panas atau ruang menunggu klinik yang pengap merugikan hasil setiap jam ia tidak selesa.",
      "Kami merancang penyelenggaraan komersial mengikut waktu operasi anda — sebelum buka, selepas tutup, atau semasa penutupan berjadual — dan kami bekerja secara zon supaya sebahagian premis sentiasa selesa.",
      "Setiap lawatan menghasilkan laporan bertulis: unit diservis, bacaan diambil, kerosakan ditemui, alat ganti dicadangkan. Untuk bangunan terurus, kami boleh menggabungkan laporan merentas tapak.",
      "Unit komersial dinilai oleh orang yang tidak membayar bil. Pelanggan di ruang makan yang panas, pesakit di ruang menunggu klinik yang pengap, atau kakitangan di pejabat yang tidak pernah cukup sejuk tidak peduli berapa kos servis — mereka peduli ia tidak selesa, dan mereka beredar atau mengadu.",
      "Peralatan komersial juga berjalan kitaran tugas berbeza. Sepuluh hingga dua belas jam sehari, enam hari seminggu, dengan minyak di dapur, habuk di bengkel, bulu di salun dan lalu lintas kaki yang berat melalui pintu terbuka di kedai runcit. Jadual yang disalin dari kontrak kediaman tidak akan bertahan; kekerapan mesti mengikut beban.",
      "Kami merancang mengikut waktu perniagaan: sebelum buka, selepas tutup, atau pada hari tutup, secara berzon supaya sebahagian premis sentiasa selesa. Bagi kedai yang tidak boleh tutup, kami membuat satu kaset pada satu masa dan membiarkan yang lain berjalan.",
      "Setiap lawatan menghasilkan laporan bertulis — unit mengikut label, bacaan, kerosakan, alat ganti dicadangkan, dan gambar di tempat kerosakan tidak jelas. Bangunan terurus mendapat laporan disatukan merentasi tapak atau tingkat, dan pasukan akaun mendapat satu rujukan invois setiap hartanah.",
      "Bagi restoran dan premis makanan, kaedah pembersihan sama penting dengan kekerapan. Minyak mengeras pada gegelung seperti cangkerang dan bilasan biasa tidak akan menyentuhnya; unit itu perlukan cucian kimia penyahgris, dan talian saliran perlukan rawatan enzim atau ia tersumbat dalam beberapa bulan.",
      "Jika anda membandingkan sebut harga, bandingkan skop dan bukan harga utama: berapa lawatan, unit mana, adakah saliran disiram dan diuji, adakah bacaan direkodkan, adakah pam kaset diperiksa, dan apa berlaku apabila unit rosak antara lawatan. Kadar seunit paling murah selalunya yang senyap-senyap mengecualikan separuh kerja.",

    ],
    zh: [
      "商用机运行时间更长、过滤的空气更脏，而且评价来自顾客而非只是付账的人。闷热的餐厅或憋闷的诊所候诊区，每多一小时不适就少一分营收。",
      "我们按您的营业时间规划商用保养 —— 开店前、打烊后，或既定休息日 —— 并分区施工，让场所始终有一部分保持舒适。",
      "每次上门都有书面报告：保养了哪些机器、取得哪些读数、发现哪些故障、建议更换哪些零件。对物业管理项目，我们可跨场地汇总报告。",
      "商用机器是「不付账单的人」在评判。餐厅里的客人、诊所候诊区的病人、永远差一点凉的办公室员工 —— 他们不关心保养花了多少钱，只关心不舒服，然后走人或者投诉。",
      "商用设备的运行工况也不一样：一天十到十二小时、一周六天；厨房有油、工场有灰、发廊有毛、零售的门口人流不断。照抄住宅合约的排期撑不住，频率必须跟着负荷走。",
      "我们按营业时间排：开店前、打烊后、或者休息日，分区做，让场地始终有一部分是舒服的。不能关门的店，就一台一台做，其余照常运行。",
      "每次上门出一份书面报告 —— 按标签列机器、记录读数、发现问题、建议零件，故障不明显的地方附照片。有管理的楼宇按楼层或项目合并报告，财务那边每个物业一个发票参照号。",
      "餐厅和食品场所，清洗方式跟频率一样重要。油在盘管上结成壳，普通冲洗碰不动；这类机器要做除油化学清洗，排水管要做酶处理，否则几个月就堵。",
      "比报价时，比范围，不要比单价：几次、做哪几台、有没有通并测排水、有没有记录读数、卡式机的水泵有没有测、两次上门之间坏了怎么办。最便宜的「每次」单价，往往就是悄悄少做一半工的那一个。",

    ],
  },
  includes: {
    en: [
      "Site assessment and maintenance schedule",
      "Scheduled servicing outside trading hours",
      "Written per-visit reports with readings",
      "Priority breakdown response",
      "Cassette, ceiling, wall-mounted and light commercial systems",
      "Consolidated records for property managers",
    ],
    ms: [
      "Penilaian tapak dan jadual penyelenggaraan",
      "Servis berjadual di luar waktu perniagaan",
      "Laporan bertulis setiap lawatan dengan bacaan",
      "Respons kerosakan keutamaan",
      "Sistem cassette, siling, dinding dan komersial ringan",
      "Rekod disatukan untuk pengurus hartanah",
    ],
    zh: [
      "现场评估与保养计划",
      "营业时间以外的定期保养",
      "含读数的逐次书面报告",
      "故障优先响应",
      "天花机、嵌入式、壁挂机与轻商用系统",
      "为物业管理者提供汇总记录",
    ],
  },
  excludes: {
    en: [
      "Chiller plant, cooling towers and central AHU systems (we will refer you to a specialist contractor)",
      "Major capital replacement, which is quoted as a project",
    ],
    ms: [
      "Loji chiller, menara penyejuk dan sistem AHU pusat (kami akan merujuk anda kepada kontraktor pakar)",
      "Penggantian modal utama, yang disebut harga sebagai projek",
    ],
    zh: [
      "冷水机组、冷却塔与中央空调箱系统（我们会转介专业承包商）",
      "重大资本性更换，按项目报价",
    ],
  },
  bestFor: {
    en: "Offices, retail shops, clinics, salons, restaurants and F&B outlets, showrooms and managed buildings.",
    ms: "Pejabat, kedai runcit, klinik, salon, restoran dan kedai F&B, bilik pameran dan bangunan terurus.",
    zh: "办公室、零售店、诊所、美发院、餐厅与餐饮门店、展厅及物业管理楼宇。",
  },
  recommendedInterval: {
    en: "Monthly to quarterly, depending on occupancy and grease load.",
    ms: "Bulanan hingga suku tahunan, bergantung pada penghunian dan beban gris.",
    zh: "每月至每季一次，视人流与油污负荷而定。",
  },
  faqs: {
    en: [
      {
        question: "Can you work outside our opening hours?",
        answer:
          "Yes. Most commercial clients prefer early morning or after closing. We confirm the window in advance and keep the same crew for continuity where possible.",
      },
      {
        question: "Do you provide invoices and reports for accounting?",
        answer:
          "Yes — itemised invoices and written service reports per visit, suitable for accounting, landlord records or franchise audits.",
      },
      {
        question: "Do you handle restaurants with heavy grease?",
        answer:
          "Yes, with a more frequent schedule. Kitchen and dining-area units in F&B premises foul far faster than office units, and we will quote the frequency that actually keeps them working.",
      },
      {
        question: "What about multiple branches?",
        answer:
          "We can schedule multiple sites on a rolling cycle and consolidate reporting. Send us the list of locations and we will propose a plan.",
      },
      { question: "Can you invoice a company and provide a report per visit?", answer: "Yes. We invoice to the company with its registration details, and each visit produces a written report listing the units by label, readings taken, faults found and parts recommended. Managed buildings can have reports consolidated across floors or sites." },
    ],
    ms: [
      {
        question: "Bolehkah anda bekerja di luar waktu operasi kami?",
        answer:
          "Boleh. Kebanyakan pelanggan komersial memilih awal pagi atau selepas tutup. Kami mengesahkan tetingkap masa lebih awal dan mengekalkan kru yang sama untuk kesinambungan jika boleh.",
      },
      {
        question: "Adakah anda menyediakan invois dan laporan untuk perakaunan?",
        answer:
          "Ya — invois diperincikan dan laporan servis bertulis setiap lawatan, sesuai untuk perakaunan, rekod tuan tanah atau audit francais.",
      },
      {
        question: "Adakah anda mengendalikan restoran dengan gris tebal?",
        answer:
          "Ya, dengan jadual lebih kerap. Unit dapur dan ruang makan di premis F&B menjadi kotor jauh lebih cepat daripada unit pejabat, dan kami akan sebut harga kekerapan yang benar-benar mengekalkannya berfungsi.",
      },
      {
        question: "Bagaimana dengan cawangan berbilang?",
        answer:
          "Kami boleh menjadualkan beberapa tapak secara kitaran bergilir dan menggabungkan pelaporan. Hantar senarai lokasi dan kami akan cadangkan pelan.",
      },
      { question: "Bolehkah anda menginvois syarikat dan menyediakan laporan setiap lawatan?", answer: "Boleh. Kami menginvois kepada syarikat dengan butiran pendaftarannya, dan setiap lawatan menghasilkan laporan bertulis yang menyenaraikan unit mengikut label, bacaan yang diambil, kerosakan ditemui dan alat ganti dicadangkan. Bangunan terurus boleh mendapat laporan disatukan merentasi tingkat atau tapak." },
    ],
    zh: [
      {
        question: "可以在营业时间以外施工吗？",
        answer:
          "可以。多数商业客户选择清晨或打烊后。我们会提前确认时段，并尽量安排同一组技师以保持连续性。",
      },
      {
        question: "提供会计用的发票与报告吗？",
        answer:
          "提供 —— 逐项发票与每次上门的书面服务报告，适用于会计、房东记录或连锁稽核。",
      },
      {
        question: "餐厅油污重，你们处理吗？",
        answer:
          "处理，但周期要更密。餐饮场所的厨房与用餐区机器积污速度远快于办公室，我们会报价一个真正能让它持续运作的频率。",
      },
      {
        question: "多个分店怎么办？",
        answer:
          "我们可以用滚动周期安排多个场地，并汇总报告。把地点清单发给我们，我们会提出方案。",
      },
      { question: "可以开公司发票、每次上门给报告吗？", answer: "可以。发票开给公司、带注册资料；每次上门出一份书面报告，按标签列机器、记录读数、发现问题和建议零件。有管理的楼宇，报告可以按楼层或项目合并。" },
    ],
  },
};
