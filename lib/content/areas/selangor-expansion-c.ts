import type { AreaContent } from "@/lib/content/types";

/**
 * Selangor expansion, batch three: the Hulu Langat corridor, from the
 * industrial south of Cheras out to the campus townships and Beranang.
 */

export const balakong: AreaContent = {
  slug: "balakong",
  kind: "town",
  name: { en: "Balakong", ms: "Balakong", zh: "无拉港" },
  region: { en: "Selangor", ms: "Selangor", zh: "雪兰莪" },
  parent: { en: "Hulu Langat", ms: "Hulu Langat", zh: "乌鲁冷岳" },
  headline: {
    en: "Air-Cond Service in Balakong",
    ms: "Servis Aircond di Balakong",
    zh: "无拉港空调服务",
  },
  summary: {
    en: "Factories on one side of the highway and a condo belt on the other, so the same postcode covers a 3-phase workshop and a 1.0 HP bedroom.",
    ms: "Kilang di satu sisi lebuh raya dan jalur kondominium di sisi lain, jadi poskod yang sama meliputi bengkel 3 fasa dan bilik tidur 1.0 HP.",
    zh: "高速公路一边是工厂，另一边是公寓带 —— 同一个邮区，既有三相工坊也有 1.0 HP 的卧室。",
  },
  intro: {
    en: [
      "Balakong is the industrial spine of the Cheras south corridor. Light factories, warehouses and workshops run along the main road, and behind them a dense belt of condominiums has grown up over the last fifteen years to house the people who work in them. The two halves rarely need the same thing.",
      "On the factory side the work is offices, guardhouses and staff areas, not the production floor. Those units are often older, mounted high, and running twelve hours a day. On the residential side it is the opposite problem: new towers with handover faults, one narrow ledge per unit, and a JMB that books contractors in slots.",
      "What joins them is the air. The dust from the industrial estates settles on every outdoor coil within a kilometre, and the traffic on the highway keeps it suspended. A unit here needs its outdoor coil rinsed more often than the same unit in a residential part of Petaling Jaya.",
    ],
    ms: [
      "Balakong ialah tulang belakang perindustrian koridor selatan Cheras. Kilang ringan, gudang dan bengkel berbaris di sepanjang jalan utama, dan di belakangnya jalur kondominium padat tumbuh sepanjang lima belas tahun lalu untuk menempatkan mereka yang bekerja di situ. Kedua-dua bahagian jarang memerlukan perkara yang sama.",
      "Di bahagian kilang, kerjanya pejabat, pondok pengawal dan kawasan kakitangan, bukan lantai pengeluaran. Unit itu selalunya lebih lama, dipasang tinggi, dan beroperasi dua belas jam sehari. Di bahagian kediaman pula masalah sebaliknya: menara baharu dengan kerosakan serahan, satu birai sempit per unit, dan JMB yang menempah kontraktor mengikut slot.",
      "Yang menyatukan keduanya ialah udara. Habuk dari taman perindustrian melekat pada setiap gegelung luar dalam jarak satu kilometer, dan trafik di lebuh raya mengekalkannya terapung. Unit di sini memerlukan gegelung luarnya dibilas lebih kerap daripada unit yang sama di kawasan kediaman Petaling Jaya.",
    ],
    zh: [
      "无拉港是蕉赖南部的工业主轴。轻工厂、仓库和工坊沿主路排开，后面则是过去十五年长出来的一大片公寓，住的就是在那些工厂上班的人。两边需要的几乎不是同一件事。",
      "工厂那边做的是办公室、守卫亭和员工区，不是生产线。那些机组通常更旧、装得高、一天开十二小时。住宅这边相反：新高楼有交屋瑕疵、每户一条窄平台，还有一个按时段安排承包商的 JMB。",
      "把两边连起来的是空气。工业区的灰尘会落在方圆一公里的每一片室外盘管上，高速公路的车流又让它一直飘着。这里的机组，室外盘管要比八打灵住宅区的同款机更常冲洗。",
    ],
  },
  buildings: {
    en: [
      "Light factories and warehouses with small attached office blocks",
      "Condominium towers from the 2010s with single outdoor ledges",
      "Terrace rows in the older residential pockets behind the estates",
      "Shop-lots along the main road with F&B and workshops",
      "Low-cost flats on the boundary with Seri Kembangan",
    ],
    ms: [
      "Kilang ringan dan gudang dengan blok pejabat kecil bersambung",
      "Menara kondominium dari 2010-an dengan birai luar tunggal",
      "Deretan teres di poket kediaman lama di belakang estet",
      "Lot kedai di sepanjang jalan utama dengan F&B dan bengkel",
      "Flat kos rendah di sempadan dengan Seri Kembangan",
    ],
    zh: [
      "轻工厂与仓库，附带小型办公区",
      "2010 年代的公寓高楼，单条室外机平台",
      "工业区后方老住宅地块的排屋",
      "主路旁店屋，餐饮与工坊",
      "与沙登交界处的廉价组屋",
    ],
  },
  localIssues: {
    en: [
      {
        title: "Industrial dust on every coil",
        body: "Factory estates here release fine particulates all day, and a condenser within a kilometre takes a film of it every few weeks. The coil looks clean from the outside and is blocked inside the fins. A six-monthly outdoor rinse is normal maintenance in this postcode, not an extra.",
      },
      {
        title: "Warehouse offices with domestic units",
        body: "A front office pod of 30 square metres with a metal roof above it is routinely given a 1.0 HP unit. It cannot cope in the afternoon, and the complaint is always about the unit rather than the specification. We size from the room, not from what was there.",
      },
      {
        title: "Condo handover quality",
        body: "The newer towers here are still inside their defect periods, and the recurring faults are the predictable ones: a drain with too little fall, a flare joint not tightened, an outdoor unit with no clearance. Documenting them early keeps the builder responsible.",
      },
    ],
    ms: [
      {
        title: "Habuk industri pada setiap gegelung",
        body: "Estet kilang di sini melepaskan partikulat halus sepanjang hari, dan kondenser dalam jarak satu kilometer menerima lapisannya setiap beberapa minggu. Gegelung kelihatan bersih dari luar tetapi tersumbat di dalam sirip. Bilasan luar setiap enam bulan ialah penyelenggaraan biasa di poskod ini, bukan tambahan.",
      },
      {
        title: "Pejabat gudang dengan unit kediaman",
        body: "Pod pejabat hadapan 30 meter persegi dengan bumbung logam di atasnya lazimnya diberi unit 1.0 HP. Ia tidak mampu pada waktu petang, dan aduannya sentiasa tentang unit dan bukan spesifikasi. Kami menyaiZ dari bilik, bukan dari apa yang ada.",
      },
      {
        title: "Mutu serahan kondominium",
        body: "Menara baharu di sini masih dalam tempoh kecacatan, dan kerosakan berulang ialah yang dijangka: saliran dengan kecerunan terlalu sedikit, sambungan flare tidak diketatkan, unit luar tanpa ruang. Mendokumenkannya awal mengekalkan tanggungjawab pemaju.",
      },
    ],
    zh: [
      {
        title: "每片盘管上的工业灰",
        body: "这里的工厂区整天排放细颗粒，一公里内的冷凝器每隔几周就积一层。从外面看盘管是干净的，里面翅片已经堵住。这个邮区每六个月冲洗一次室外机是常规保养，不是加项。",
      },
      {
        title: "仓库办公间配家用机",
        body: "三十平方米、上面盖铁皮的前办公隔间，常常配一台 1.0 HP。下午它撑不住，投诉永远针对机组，而不是当初的规格。我们按房间算，不按原来装了什么。",
      },
      {
        title: "公寓交屋质量",
        body: "这里的新高楼还在缺陷保修期内，反复出现的都是可预期的毛病：排水坡度不足、喇叭口没拧紧、室外机没有间隙。早点记录下来，责任才留得住发展商。",
      },
    ],
  },
  access: {
    en: [
      "Factory estates require a visitor pass and a named contact at the gate; give us the company and the site manager's number.",
      "Lorries block the access roads during shift changes — a mid-morning slot is usually the easiest.",
      "Condominium blocks need a permit and technician list a day ahead, and most restrict work to weekdays.",
      "Some residential pockets are reached only through an industrial lane; tell us the turning so we bring the right vehicle.",
    ],
    ms: [
      "Estet kilang memerlukan pas pelawat dan kenalan bernama di pintu; berikan nama syarikat dan nombor pengurus tapak.",
      "Lori menyekat jalan masuk semasa pertukaran syif — slot pertengahan pagi biasanya paling mudah.",
      "Blok kondominium memerlukan permit dan senarai juruteknik sehari lebih awal, dan kebanyakannya mengehadkan kerja pada hari bekerja.",
      "Sesetengah poket kediaman hanya dicapai melalui lorong perindustrian; beritahu selekohnya supaya kami bawa kenderaan yang sesuai.",
    ],
    zh: [
      "工厂区要访客证和门口指定的联系人；请给公司名与工地主管电话。",
      "换班时罗里会堵住通道 —— 上午中段通常最好做。",
      "公寓楼要提前一天的许可与技师名单，多数只准工作日施工。",
      "有些住宅地块只能从工业巷进去；告诉我们怎么转，我们好换对车。",
    ],
  },
  faqs: {
    en: [
      {
        question: "Do you service factory offices and guardhouses in the Balakong estates?",
        answer:
          "Yes, and that is most of our work here. Office pods, guardhouses, canteens and staff areas — not the production floor. Those units are often older and mounted high, so the visit is planned around the shift rather than the other way round, and we quote after seeing the ceiling height.",
      },
      {
        question: "How often does an outdoor unit here need rinsing?",
        answer:
          "Every six to nine months if it faces the industrial estates, because the dust settles into the fins where a brush cannot reach. A unit that only gets an annual wash here usually shows restricted airflow by the second year, and that is felt as poor cooling on hot afternoons, not as a breakdown.",
      },
    ],
    ms: [
      {
        question: "Adakah anda menservis pejabat kilang dan pondok pengawal di estet Balakong?",
        answer:
          "Ya, dan itulah sebahagian besar kerja kami di sini. Pod pejabat, pondok pengawal, kantin dan kawasan kakitangan — bukan lantai pengeluaran. Unit itu selalunya lebih lama dan dipasang tinggi, jadi lawatan dirancang mengikut syif, dan kami sebut harga selepas melihat ketinggian siling.",
      },
      {
        question: "Berapa kerap unit luar di sini perlu dibilas?",
        answer:
          "Setiap enam hingga sembilan bulan jika ia menghadap estet perindustrian, kerana habuk masuk ke dalam sirip yang tidak boleh dicapai berus. Unit yang hanya dicuci setahun sekali di sini biasanya menunjukkan aliran udara tersekat pada tahun kedua, dan itu dirasai sebagai penyejukan lemah pada petang panas, bukan kerosakan.",
      },
    ],
    zh: [
      {
        question: "无拉港工业区的工厂办公室和守卫亭你们做吗？",
        answer:
          "做，这里我们大部分活就是这个。办公隔间、守卫亭、食堂和员工区 —— 不是生产线。那些机组通常更旧、装得更高，所以这趟是按班表排的，报价前也会先看天花高度。",
      },
      {
        question: "这里的室外机多久该冲一次？",
        answer:
          "如果正对工业区，六到九个月一次，因为灰尘会进到刷子够不着的翅片里。这里一年只洗一次的机组，到第二年通常已经风量受阻，表现出来是热天下午不冷，而不是突然坏掉。",
      },
    ],
  },
  nearby: ["cheras", "seri-kembangan", "bandar-mahkota-cheras", "sri-petaling", "kajang"],
  postcodes: ["43300"],
  confirmed: true,
};

export const sungaiLong: AreaContent = {
  slug: "sungai-long",
  kind: "town",
  name: { en: "Sungai Long", ms: "Sungai Long", zh: "双溪龙" },
  region: { en: "Selangor", ms: "Selangor", zh: "雪兰莪" },
  parent: { en: "Hulu Langat", ms: "Hulu Langat", zh: "乌鲁冷岳" },
  headline: {
    en: "Air-Cond Service in Sungai Long",
    ms: "Servis Aircond di Sungai Long",
    zh: "双溪龙空调服务",
  },
  summary: {
    en: "A university township built around rented rooms and new condominiums, where the busiest month is intake week and the quietest is the semester break.",
    ms: "Bandar universiti yang dibina di sekitar bilik sewa dan kondominium baharu, di mana bulan paling sibuk ialah minggu pengambilan dan paling sunyi ialah cuti semester.",
    zh: "围绕出租房与新公寓长起来的大学城镇 —— 最忙是新生周，最静是假期。",
  },
  intro: {
    en: [
      "Sungai Long grew around a university campus and has never really separated the two. Rented terraces and apartment blocks stand a few minutes from lecture halls, and the newer condominiums sell to a mix of students' parents, young families and investors who let by the room.",
      "That produces a very specific air-conditioning market. Each room has its own unit, each tenant pays for their own electricity, and the filter is nobody's responsibility. By the second semester the blower is coated and the unit smells; by the third the tenant has moved and the landlord is calling us for the next intake.",
      "The newer towers add handover work to the mix. These were built quickly during the last decade, and the standard faults are the ones we see all over the valley: drains laid almost flat, outdoor units with no clearance on the service ledge, and installations that never had a proper pressure test.",
    ],
    ms: [
      "Sungai Long berkembang di sekitar kampus universiti dan tidak pernah benar-benar memisahkan keduanya. Teres sewa dan blok apartmen berdiri beberapa minit dari dewan kuliah, dan kondominium baharu dijual kepada campuran ibu bapa pelajar, keluarga muda dan pelabur yang menyewakan per bilik.",
      "Itu menghasilkan pasaran penghawa dingin yang sangat khusus. Setiap bilik mempunyai unit sendiri, setiap penyewa membayar elektrik sendiri, dan penapis bukan tanggungjawab sesiapa. Menjelang semester kedua blower bersalut dan unit berbau; menjelang ketiga penyewa sudah berpindah dan tuan rumah menghubungi kami untuk pengambilan seterusnya.",
      "Menara baharu menambah kerja serahan. Ia dibina dengan cepat sepanjang dekad lalu, dan kerosakan standard ialah yang kami lihat di seluruh lembah: saliran hampir rata, unit luar tanpa ruang di birai servis, dan pemasangan yang tidak pernah diuji tekanan dengan betul.",
    ],
    zh: [
      "双溪龙围绕一所大学校园长起来，两者一直没真正分开。出租排屋和公寓楼离讲堂只有几分钟，新公寓的买家则是学生家长、年轻家庭，还有按房出租的投资客。",
      "于是形成一个非常特定的冷气市场。每间房一台机，电费各付各的，滤网不属于任何人的责任。到第二学期风轮糊了一层、机组开始有味道；到第三学期租客搬走，房东为了下一批入住打电话给我们。",
      "新楼又加了交屋的活。这些是过去十年赶着建起来的，常见的毛病整个谷地都一样：排水差不多做平的、室外机在检修平台上没有间隙、装完从没正经打压测试过。",
    ],
  },
  buildings: {
    en: [
      "Rented terraces near the campus, let room by room",
      "Condominium towers from the last decade with single ledges",
      "Purpose-built student apartment blocks with per-room units",
      "Shophouses along the main road serving the township",
      "Newer gated rows on the edge of the campus belt",
    ],
    ms: [
      "Teres sewa berhampiran kampus, disewakan per bilik",
      "Menara kondominium dari dekad lalu dengan birai tunggal",
      "Blok apartmen pelajar yang dibina khas dengan unit per bilik",
      "Lot kedai di sepanjang jalan utama yang melayani bandar ini",
      "Deretan berpagar baharu di pinggir jalur kampus",
    ],
    zh: [
      "校园附近的出租排屋，按房出租",
      "过去十年的公寓高楼，单条平台",
      "专为学生建的公寓楼，一间一台机",
      "主路旁服务整个城镇的店屋",
      "校园带边缘较新的围篱住宅",
    ],
  },
  localIssues: {
    en: [
      {
        title: "A unit per room, a filter per nobody",
        body: "Eight rooms in one rented house means eight filters that nobody owns. The units run all night, the windows stay open, and by the end of the second semester the coil is fouled. Booking a block wash between intakes is the only version of this that stays ahead of the problem.",
      },
      {
        title: "Handover drains on new towers",
        body: "The commonest defect in these blocks is a condensate drain with no fall, sometimes running slightly uphill to reach a stack. It works until the first hot month, then the ceiling below stains. Reported inside the defect period, the builder fixes it.",
      },
      {
        title: "Outdoor units with no clearance",
        body: "Single ledges on the newer towers leave barely enough room for the machine, let alone air. Capacity drops in the afternoon and the compressor works harder for it. We check clearance before quoting a service, because cleaning a coil that cannot breathe does not solve the complaint.",
      },
    ],
    ms: [
      {
        title: "Satu unit per bilik, satu penapis tanpa tuan",
        body: "Lapan bilik dalam satu rumah sewa bermakna lapan penapis tanpa pemilik. Unit beroperasi sepanjang malam, tingkap terbuka, dan menjelang akhir semester kedua gegelung sudah kotor. Menempah cucian blok antara pengambilan ialah satu-satunya cara untuk kekal di hadapan masalah ini.",
      },
      {
        title: "Saliran serahan pada menara baharu",
        body: "Kecacatan paling biasa dalam blok ini ialah saliran kondensat tanpa kecerunan, kadang-kadang menaik sedikit untuk sampai ke stok. Ia berfungsi sehingga bulan panas pertama, kemudian siling di bawah bernoda. Dilaporkan dalam tempoh kecacatan, pemaju membaikinya.",
      },
      {
        title: "Unit luar tanpa ruang",
        body: "Birai tunggal pada menara baharu hampir tidak cukup untuk mesin, apalagi udara. Kapasiti menurun pada waktu petang dan kompresor bekerja lebih keras. Kami memeriksa ruang sebelum menyebut harga servis, kerana mencuci gegelung yang tidak boleh bernafas tidak menyelesaikan aduan.",
      },
    ],
    zh: [
      {
        title: "一间房一台机，一块滤网没人管",
        body: "一栋出租房里八间房，就是八块没有主人的滤网。机组整夜开、窗户开着，第二学期结束盘管就脏了。在一批租客之间按栋预约清洗，是唯一能走在问题前面的做法。",
      },
      {
        title: "新楼的交屋排水",
        body: "这些楼栋最常见的瑕疵是冷凝水排水没有坡度，有时还稍微往上走去接立管。能用，直到第一个热月，楼下天花就出印子。在缺陷保修期内报，发展商会修。",
      },
      {
        title: "没有间隙的室外机",
        body: "新楼的单条平台只勉强够放机器，更别说空气。下午冷量掉、压缩机更辛苦。报价前我们会先看间隙，因为洗一片喘不过气的盘管，解决不了投诉。",
      },
    ],
  },
  access: {
    en: [
      "Campus-area rentals are best booked during semester break, when rooms are empty and a wet wash can dry properly.",
      "Condominium blocks require a permit and lift protection; student apartment blocks usually want a name list a day ahead.",
      "Intake week closes the side roads near the campus for hours — avoid booking a Sungai Long block that week.",
      "Many rented houses have several units on one meter; tell us if the landlord needs to attend to isolate power.",
    ],
    ms: [
      "Rumah sewa sekitar kampus paling baik ditempah semasa cuti semester, ketika bilik kosong dan cucian basah boleh kering dengan betul.",
      "Blok kondominium memerlukan permit dan perlindungan lif; blok apartmen pelajar biasanya mahukan senarai nama sehari lebih awal.",
      "Minggu pengambilan menutup jalan sisi berhampiran kampus selama berjam-jam — elakkan menempah blok Sungai Long pada minggu itu.",
      "Banyak rumah sewa mempunyai beberapa unit pada satu meter; beritahu jika tuan rumah perlu hadir untuk memutuskan kuasa.",
    ],
    zh: [
      "校园一带的出租房最好排在假期，房间是空的，水洗也能正常晾干。",
      "公寓楼要许可与升降机保护；学生公寓通常要提前一天交名单。",
      "新生周校园旁的小路会封好几个小时 —— 那一周别约双溪龙的楼。",
      "很多出租房几台机共一个电表；如果房东要到场断电，请先讲。",
    ],
  },
  faqs: {
    en: [
      {
        question: "When is the best time to service student rooms in Sungai Long?",
        answer:
          "During the semester break, or in the week between tenancies. A wet wash leaves the coil damp, so a room that is immediately occupied gets a new mould problem within weeks. Empty rooms dry properly, and eight units in one house can be done in a single half-day visit.",
      },
      {
        question: "My new Sungai Long condo drips from the ceiling above the corridor. Is it my unit?",
        answer:
          "Not necessarily. The commonest defect in these blocks is a drain with no fall, and water can travel a metre or two along a flat run before it finds a joint. We pressure-test the run and trace it, rather than opening your ceiling on a guess.",
      },
    ],
    ms: [
      {
        question: "Bilakah masa terbaik untuk menservis bilik pelajar di Sungai Long?",
        answer:
          "Semasa cuti semester, atau pada minggu antara tenansi. Cucian basah meninggalkan gegelung lembap, jadi bilik yang segera diduduki mendapat masalah kulat baharu dalam beberapa minggu. Bilik kosong kering dengan betul, dan lapan unit dalam satu rumah boleh dibuat dalam satu lawatan setengah hari.",
      },
      {
        question: "Kondominium baharu saya di Sungai Long menitis dari siling di atas koridor. Adakah itu unit saya?",
        answer:
          "Belum tentu. Kecacatan paling biasa dalam blok ini ialah saliran tanpa kecerunan, dan air boleh bergerak satu dua meter sepanjang laluan rata sebelum menemui sambungan. Kami menguji tekanan laluan dan mengesannya, bukan membuka siling anda atas sangkaan.",
      },
    ],
    zh: [
      {
        question: "双溪龙的学生房什么时候做最好？",
        answer:
          "假期，或者两批租客之间的那一周。水洗后盘管是湿的，房间马上有人住，几周内又长霉。空房间能正常晾干，而且一栋八台机半天就能做完。",
      },
      {
        question: "我双溪龙新公寓走廊上方的天花滴水，是我这台吗？",
        answer:
          "不一定。这些楼栋最常见的瑕疵是排水没有坡度，水可能沿着平走的一段跑一两米才找到接头。我们会打压、追踪，而不是靠猜把您的天花打开。",
      },
    ],
  },
  nearby: ["kajang", "bandar-mahkota-cheras", "seri-kembangan", "balakong", "semenyih"],
  postcodes: ["43000"],
  confirmed: true,
};

export const bandarMahkotaCheras: AreaContent = {
  slug: "bandar-mahkota-cheras",
  kind: "subtown",
  name: { en: "Bandar Mahkota Cheras", ms: "Bandar Mahkota Cheras", zh: "蕉赖皇冠城" },
  region: { en: "Selangor", ms: "Selangor", zh: "雪兰莪" },
  parent: { en: "Hulu Langat", ms: "Hulu Langat", zh: "乌鲁冷岳" },
  headline: {
    en: "Air-Cond Service in Bandar Mahkota Cheras",
    ms: "Servis Aircond di Bandar Mahkota Cheras",
    zh: "蕉赖皇冠城空调服务",
  },
  summary: {
    en: "A township of towers and shop rows behind the Silk Highway, where every block has a management office and every visit starts with a permit.",
    ms: "Bandar menara dan deretan kedai di belakang Lebuhraya Silk, di mana setiap blok mempunyai pejabat pengurusan dan setiap lawatan bermula dengan permit.",
    zh: "Silk 大道后方的高楼与店屋城镇，每栋楼都有管理处，每一趟上门都从许可开始。",
  },
  intro: {
    en: [
      "Bandar Mahkota Cheras is a self-contained township built from the early 2000s onward, with a commercial core, a ring of condominium towers and terraces further out. It was planned for car ownership, so the streets are wide and the blocks are large — and large blocks mean management offices with rules.",
      "The housing is young enough that structural work is rare and installation work is common. First-generation pipework is now reaching fifteen to twenty years, which is exactly when the first drain joints start to weep and the outdoor units begin to vibrate against brackets that were never fitted with pads.",
      "The commercial core adds the usual grease load. Restaurants and cafés on the ground floor of the shop rows send cooking vapour into every unit above them, and those first-floor offices are the ones that come back year after year for the same complaint until someone orders an overhaul instead of a wash.",
    ],
    ms: [
      "Bandar Mahkota Cheras ialah bandar tersendiri yang dibina dari awal 2000-an, dengan teras komersial, lingkaran menara kondominium dan teres lebih jauh ke luar. Ia dirancang untuk pemilikan kereta, jadi jalannya lebar dan bloknya besar — dan blok besar bermakna pejabat pengurusan dengan peraturan.",
      "Perumahannya cukup muda sehingga kerja struktur jarang dan kerja pemasangan biasa. Paip generasi pertama kini mencapai lima belas hingga dua puluh tahun, iaitu tepat apabila sambungan saliran pertama mula meresap dan unit luar mula bergetar pada pendakap yang tidak pernah dipasang pad.",
      "Teras komersial menambah beban minyak biasa. Restoran dan kafe di tingkat bawah deretan kedai menghantar wap masakan ke setiap unit di atasnya, dan pejabat tingkat satu itulah yang kembali tahun demi tahun dengan aduan sama sehingga seseorang memesan overhaul dan bukan cucian.",
    ],
    zh: [
      "蕉赖皇冠城是 2000 年代初开始建的自给自足城镇，有商业核心、一圈公寓高楼，外面还有排屋。整个规划假设人人开车，所以街道宽、楼栋大 —— 大楼栋就意味着有规矩的管理处。",
      "楼龄够新，结构活少见，安装活常见。第一代管路现在已经十五到二十年，正是第一批排水接头开始渗、室外机开始在不带减震垫的支架上震动的年纪。",
      "商业核心带来常见的油垢负担。店屋地面层的餐厅和咖啡馆把油烟送进楼上每一台机，一楼办公室就是这样年年为同一宗投诉回来，直到有人决定做大修而不是清洗。",
    ],
  },
  buildings: {
    en: [
      "Condominium towers from the 2000s and 2010s with single ledges",
      "Terrace rows further from the commercial core",
      "Shop rows with restaurants below and offices above",
      "Low-rise apartments with communal corridors and no lift",
      "School and community facilities with cassette units in the halls",
    ],
    ms: [
      "Menara kondominium dari 2000-an dan 2010-an dengan birai tunggal",
      "Deretan teres lebih jauh dari teras komersial",
      "Deretan kedai dengan restoran di bawah dan pejabat di atas",
      "Apartmen rendah dengan koridor komunal dan tanpa lif",
      "Kemudahan sekolah dan komuniti dengan unit kaset di dewan",
    ],
    zh: [
      "2000、2010 年代的公寓高楼，单条平台",
      "离商业核心较远的排屋",
      "店屋排，楼下餐厅、楼上办公室",
      "低层公寓，共用走廊、无升降机",
      "学校与社区设施，礼堂用嵌入式机组",
    ],
  },
  localIssues: {
    en: [
      {
        title: "Grease from the shop rows below",
        body: "A first-floor office above a restaurant is breathing cooking vapour every hour it is open. That film traps dust, sets hard on the fins and smells. A wash clears the surface; only an overhaul that removes the coil and blower deals with the cause.",
      },
      {
        title: "Fifteen-year-old drain joints",
        body: "The pipework here is at the age where glue joints start to weep. Because the runs are inside service ducts and above bathroom ceilings, the first sign is a damp patch somewhere unexpected. We test the run before opening ceilings.",
      },
      {
        title: "Brackets without pads on newer towers",
        body: "Vibration travels through the slab and a neighbour hears it as a hum at midnight. Anti-vibration pads and a proper frame cost very little and end the complaint, which is usually cheaper than a second visit at night to prove where the noise comes from.",
      },
    ],
    ms: [
      {
        title: "Minyak dari deretan kedai di bawah",
        body: "Pejabat tingkat satu di atas restoran menghirup wap masakan setiap jam ia dibuka. Lapisan itu memerangkap habuk, mengeras pada sirip dan berbau. Cucian membersihkan permukaan; hanya overhaul yang menanggalkan gegelung dan blower menangani puncanya.",
      },
      {
        title: "Sambungan saliran berusia lima belas tahun",
        body: "Paip di sini pada usia sambungan gam mula meresap. Kerana laluannya di dalam duit servis dan di atas siling bilik air, tanda pertama ialah tampalan lembap di tempat yang tidak dijangka. Kami menguji laluan sebelum membuka siling.",
      },
      {
        title: "Pendakap tanpa pad pada menara baharu",
        body: "Getaran merebak melalui papak dan jiran mendengarnya sebagai dengung pada tengah malam. Pad anti-getaran dan rangka yang betul kosnya sangat sedikit dan menamatkan aduan, biasanya lebih murah daripada lawatan kedua pada waktu malam untuk membuktikan dari mana bunyi itu datang.",
      },
    ],
    zh: [
      {
        title: "楼下店屋的油烟",
        body: "餐厅楼上的一楼办公室，营业的每一个小时都在吸油烟。那层油膜抓住灰尘、硬化在翅片上、还带味。清洗只清表面；只有把盘管和风轮拆下来的大修才处理根因。",
      },
      {
        title: "十五年的排水接头",
        body: "这里的管路已经到了胶接开始渗的年纪。因为走在管井和浴室天花上方，第一个征兆是某个意想不到位置的湿痕。我们会先测管路再开天花。",
      },
      {
        title: "新楼支架没有减震垫",
        body: "震动传进楼板，邻居半夜听到的是嗡嗡声。减震垫加正确的支架花不了多少钱就能了结这宗投诉，通常比夜里再跑一趟去证明声音从哪来便宜。",
      },
    ],
  },
  access: {
    en: [
      "Every tower needs guard registration, and most need a permit 24 hours ahead with the technician's name and vehicle plate.",
      "Work hours are usually weekdays 9am to 5pm, with no drilling before 10am on some blocks.",
      "Shop rows have rear service lanes shared with restaurants — a lunch-hour booking blocks everyone, so we avoid it.",
      "Basement parking height limits mean tall ladders come on a roof rack or not at all; tell us what the job needs.",
    ],
    ms: [
      "Setiap menara memerlukan pendaftaran pengawal, dan kebanyakan memerlukan permit 24 jam lebih awal dengan nama juruteknik dan plat kenderaan.",
      "Waktu kerja biasanya hari bekerja 9 pagi hingga 5 petang, tanpa penggerudian sebelum 10 pagi pada sesetengah blok.",
      "Deretan kedai mempunyai lorong servis belakang yang dikongsi dengan restoran — tempahan waktu makan tengah hari menyekat semua orang, jadi kami mengelakkannya.",
      "Had ketinggian parkir bawah tanah bermakna tangga tinggi dibawa di rak bumbung atau tidak langsung; beritahu apa yang kerja itu perlukan.",
    ],
    zh: [
      "每栋楼都要保安登记，多数还要提前 24 小时办许可，附技师姓名与车牌。",
      "施工时间一般工作日 9 点到 5 点，有些楼栋上午 10 点前不准钻孔。",
      "店屋与餐厅共用后巷 —— 午餐时间预约会堵住所有人，我们会避开。",
      "地下停车场有限高，长梯子要么放车顶架要么别带；请说清楚这单需要什么。",
    ],
  },
  faqs: {
    en: [
      {
        question: "My Mahkota Cheras office unit is above a restaurant and smells after every wash. What is the fix?",
        answer:
          "A chemical overhaul rather than a wash. Cooking vapour coats both faces of the coil and the inside of the blower housing, and a wash only reaches the face. The overhaul takes the coil out, strips it and reassembles, which is a longer visit and priced separately, but it is the only version that lasts.",
      },
      {
        question: "Can a permit be arranged for a weekend visit?",
        answer:
          "On some blocks yes, on most no. Management offices here generally issue permits for weekday hours and treat weekends as exceptional. If the unit is in a shop row rather than a tower, weekend work is often possible — tell us which type when you book and we will confirm before promising a time.",
      },
    ],
    ms: [
      {
        question: "Unit pejabat saya di Mahkota Cheras berada di atas restoran dan berbau selepas setiap cucian. Apa penyelesaiannya?",
        answer:
          "Overhaul kimia dan bukan cucian. Wap masakan menyaluti kedua-dua belah gegelung dan bahagian dalam selongsong blower, dan cucian hanya sampai ke permukaan. Overhaul menanggalkan gegelung, membersihkannya dan memasang semula — lawatan lebih panjang dan disebut berasingan, tetapi ia satu-satunya versi yang bertahan.",
      },
      {
        question: "Bolehkah permit diatur untuk lawatan hujung minggu?",
        answer:
          "Pada sesetengah blok boleh, pada kebanyakan tidak. Pejabat pengurusan di sini biasanya mengeluarkan permit untuk waktu hari bekerja dan menganggap hujung minggu sebagai pengecualian. Jika unit berada di deretan kedai dan bukan menara, kerja hujung minggu sering boleh — beritahu jenisnya semasa menempah dan kami sahkan sebelum menjanjikan masa.",
      },
    ],
    zh: [
      {
        question: "我在皇冠城的办公室在餐厅楼上，每次洗完还有味道，怎么解决？",
        answer:
          "要做化学大修，不是清洗。油烟会包住盘管两面和风轮壳内部，清洗只到表面。大修是把盘管拆出来清洗再装回 —— 工时更长、单独报价，但只有这个版本撑得住。",
      },
      {
        question: "周末能安排许可吗？",
        answer:
          "有些楼栋行，多数不行。这里的管理处一般只发工作日时段的许可，周末算例外。如果单位在店屋排而不是高楼里，周末常常可以做 —— 预约时说清楚是哪一种，我们确认后才给时间。",
      },
    ],
  },
  nearby: ["cheras", "balakong", "sungai-long", "kajang", "sri-petaling"],
  postcodes: ["43200"],
  confirmed: true,
};

export const serdang: AreaContent = {
  slug: "serdang",
  kind: "town",
  name: { en: "Serdang", ms: "Serdang", zh: "沙登" },
  region: { en: "Selangor", ms: "Selangor", zh: "雪兰莪" },
  parent: { en: "Hulu Langat", ms: "Hulu Langat", zh: "乌鲁冷岳" },
  headline: {
    en: "Air-Cond Service in Serdang",
    ms: "Servis Aircond di Serdang",
    zh: "沙登空调服务",
  },
  summary: {
    en: "Campus-adjacent housing on a flood-prone floodplain: rented rooms, old flats and market streets that all work the same long hours.",
    ms: "Perumahan bersebelahan kampus di dataran banjir: bilik sewa, flat lama dan jalan pasar yang semuanya beroperasi jam panjang yang sama.",
    zh: "建在易涝平原上的校园周边住宅：出租房、老组屋与巴刹街道，全都开着同样长的时数。",
  },
  intro: {
    en: [
      "Serdang sits between a large university and the older market settlements that predate it. The result is an unusual mix: purpose-built student blocks, 1980s flats with corridors and no lift, wet-market streets, and a few newer apartments squeezed into whatever land was left.",
      "The low-lying ground matters more than people expect. Serdang has flooded more than once, and a unit that has been under water is a different repair from a unit that has simply been used hard. We check the electrics, the insulation and the blower bearing before we run anything after a flood, because the failure mode is a short circuit, not a bad smell.",
      "The rental side keeps the rest of the work steady. Rooms here are let by the room, the tenants change with the academic year, and the units run from evening to morning. A block wash between intakes costs less per room than any single complaint does.",
    ],
    ms: [
      "Serdang terletak antara universiti besar dan penempatan pasar lama yang mendahuluinya. Hasilnya campuran luar biasa: blok pelajar yang dibina khas, flat 1980-an dengan koridor dan tanpa lif, jalan pasar basah, dan beberapa apartmen baharu yang dihimpit ke tanah yang tinggal.",
      "Tanah rendah lebih penting daripada yang orang jangkakan. Serdang pernah dilanda banjir lebih daripada sekali, dan unit yang pernah ditenggelami ialah pembaikan berbeza daripada unit yang hanya digunakan keras. Kami memeriksa elektrik, penebat dan galas blower sebelum menjalankan apa-apa selepas banjir, kerana mod kegagalannya ialah litar pintas, bukan bau busuk.",
      "Bahagian sewa memastikan kerja lain stabil. Bilik di sini disewakan per bilik, penyewa bertukar mengikut tahun akademik, dan unit beroperasi dari petang hingga pagi. Cucian blok antara pengambilan lebih murah sebilik daripada mana-mana aduan tunggal.",
    ],
    zh: [
      "沙登夹在一所大型大学和比它更老的巴刹聚落之间。结果是少见的混合：专建的学生楼、1980 年代带走廊但没电梯的组屋、湿巴刹街道，还有几栋挤在剩余土地上的新公寓。",
      "低洼地势的影响比大家想的大。沙登不止一次淹过水，泡过水的机跟只是用得凶的机，修法完全不同。淹水后我们会先查电路、绝缘和风轮轴承再通电，因为它的失效模式是短路，不是异味。",
      "出租那一边让其他工作保持稳定。房间按间租，租客跟着学年换，机组从傍晚开到早上。在一批租客之间做整栋清洗，摊到每间比任何一宗单独投诉都便宜。",
    ],
  },
  buildings: {
    en: [
      "Purpose-built student apartment blocks with per-room units",
      "1980s flats with external corridors and no lift",
      "Market streets with shophouses and food premises",
      "Older terraces behind the commercial rows",
      "Newer apartments on the remaining plots near the campus",
    ],
    ms: [
      "Blok apartmen pelajar yang dibina khas dengan unit per bilik",
      "Flat 1980-an dengan koridor luar dan tanpa lif",
      "Jalan pasar dengan lot kedai dan premis makanan",
      "Teres lama di belakang deretan komersial",
      "Apartmen baharu di plot yang tinggal berhampiran kampus",
    ],
    zh: [
      "专建学生公寓楼，一间一台机",
      "1980 年代组屋，外部走廊、无升降机",
      "巴刹街道的店屋与饮食场所",
      "商业排后方的老排屋",
      "校园附近剩余地块上的新公寓",
    ],
  },
  localIssues: {
    en: [
      {
        title: "Units that have been under water",
        body: "After a flood the coil and drain can be cleaned and reused, but the motor, the capacitor and the wiring have to be checked first. Running a flooded unit to see if it works is how a repairable machine becomes a fire risk. We test insulation before power goes on.",
      },
      {
        title: "Walk-ups with heavy churn",
        body: "Three- and four-storey blocks here change tenants every year, and the units take a lot of use in between. Filters are never washed, drains are never flushed. A cheap clean between tenancies is the difference between a service life and a replacement at year five.",
      },
      {
        title: "Market-street grease and flies",
        body: "Food premises on these streets put grease into the air and insects into the outdoor units. Both end up in the drain pan. We clear the pan outlet on every wash here, because a blocked pan looks exactly like a leaking pipe from below.",
      },
    ],
    ms: [
      {
        title: "Unit yang pernah ditenggelami",
        body: "Selepas banjir, gegelung dan saliran boleh dicuci dan digunakan semula, tetapi motor, kapasitor dan pendawaian perlu diperiksa dahulu. Menjalankan unit yang ditenggelami untuk melihat sama ada ia berfungsi ialah cara mesin yang boleh dibaiki menjadi risiko kebakaran. Kami menguji penebat sebelum kuasa dihidupkan.",
      },
      {
        title: "Rumah bertingkat dengan pusing ganti tinggi",
        body: "Blok tiga dan empat tingkat di sini bertukar penyewa setiap tahun, dan unitnya digunakan dengan keras di antaranya. Penapis tidak pernah dicuci, saliran tidak pernah dibilas. Cucian murah antara tenansi ialah perbezaan antara hayat servis dan penggantian pada tahun kelima.",
      },
      {
        title: "Minyak dan lalat jalan pasar",
        body: "Premis makanan di jalan ini melepaskan minyak ke udara dan serangga ke unit luar. Kedua-duanya berakhir dalam dulang takungan. Kami membersihkan alur keluar dulang pada setiap cucian di sini, kerana dulang tersumbat kelihatan sama seperti paip bocor dari bawah.",
      },
    ],
    zh: [
      {
        title: "泡过水的机组",
        body: "淹水后盘管与排水可以清洗再用，但马达、电容和电线必须先查。为了「看还能不能用」直接给泡水机通电，就是把一台本来能修的机器变成火灾风险。通电前我们测绝缘。",
      },
      {
        title: "换租频繁的多层楼",
        body: "这里三四层的楼每年换租客，机组在中间被用得凶。滤网从不洗，排水从不冲。换租客之间做一次便宜的清洗，决定的是这台机还能用几年，还是第五年就得换。",
      },
      {
        title: "巴刹街的油和虫",
        body: "这些街上的饮食场所把油送进空气、把虫送进室外机，两者最后都落在接水盘里。这里每次清洗我们都会清出水口，因为盘堵了，从楼下看起来跟管漏一模一样。",
      },
    ],
  },
  access: {
    en: [
      "Flood-prone lanes become impassable in heavy rain; a morning slot is safer in the wet season.",
      "Walk-up blocks have no lift and no service bay, so the floor number decides the length of the visit.",
      "Market streets are busy from 5am; book those units for the afternoon rather than the morning.",
      "Some rented houses have several units on one meter — the landlord may need to attend to isolate power.",
    ],
    ms: [
      "Lorong yang mudah banjir tidak boleh dilalui dalam hujan lebat; slot pagi lebih selamat pada musim hujan.",
      "Blok tanpa lif tiada lif dan tiada ruang servis, jadi nombor tingkat menentukan tempoh lawatan.",
      "Jalan pasar sibuk dari 5 pagi; tempah unit itu untuk sebelah petang dan bukan pagi.",
      "Sesetengah rumah sewa mempunyai beberapa unit pada satu meter — tuan rumah mungkin perlu hadir untuk memutuskan kuasa.",
    ],
    zh: [
      "容易积水的巷子在大雨时过不去；雨季早上的时段安全些。",
      "无电梯楼既没电梯也没工作车位，楼层数字决定这趟要多久。",
      "巴刹街从清晨五点就忙；那些单位约下午，不要约早上。",
      "有些出租房几台机共一个电表 —— 可能要房东到场断电。",
    ],
  },
  faqs: {
    en: [
      {
        question: "My ground-floor unit was flooded. Can it be saved?",
        answer:
          "Often yes, but not by switching it on to see. The coil, drain and casing can be cleaned and dried; the motor, capacitor and wiring must be insulation-tested first. If the motor winding has taken water, replacement of that part is the safe answer, and we say so rather than taking a chance.",
      },
      {
        question: "Do you clean student rooms in Serdang between semesters?",
        answer:
          "Yes, and that is the right time to do it. Rooms are empty, a wet wash can dry properly, and eight units in one block can be done in a single half-day at RM 120 each. Mid-semester bookings are possible but need the tenant present and a few hours of drying time.",
      },
    ],
    ms: [
      {
        question: "Unit tingkat bawah saya ditenggelami banjir. Boleh diselamatkan?",
        answer:
          "Selalunya boleh, tetapi bukan dengan menghidupkannya untuk melihat. Gegelung, saliran dan selongsong boleh dicuci dan dikeringkan; motor, kapasitor dan pendawaian mesti diuji penebat dahulu. Jika belitan motor sudah terkena air, penggantian bahagian itu ialah jawapan selamat, dan kami beritahu terus.",
      },
      {
        question: "Adakah anda mencuci bilik pelajar di Serdang antara semester?",
        answer:
          "Ya, dan itulah masa yang betul. Bilik kosong, cucian basah boleh kering dengan betul, dan lapan unit dalam satu blok boleh dibuat dalam satu setengah hari pada RM 120 seunit. Tempahan pertengahan semester boleh dibuat tetapi memerlukan penyewa hadir dan beberapa jam masa mengering.",
      },
    ],
    zh: [
      {
        question: "我底楼的机组泡过水，还能救吗？",
        answer:
          "通常能，但不是靠通电试试看。盘管、排水和外壳可以清洗晾干；马达、电容和电线必须先做绝缘测试。如果马达绕组进过水，换掉那一件才是安全答案，我们会直说，不赌运气。",
      },
      {
        question: "学期之间你们会洗沙登的学生房吗？",
        answer:
          "会，那正是该做的时候。房间空着、水洗能正常干，一栋八台机半天做完，每台 RM 120。学期中也可以做，但要租客在场，还要留几个小时晾干。",
      },
    ],
  },
  nearby: ["seri-kembangan", "balakong", "sungai-long", "sri-petaling", "kajang"],
  postcodes: ["43300", "43400"],
  confirmed: true,
};

export const tamanEquine: AreaContent = {
  slug: "taman-equine",
  kind: "subtown",
  name: { en: "Taman Equine", ms: "Taman Equine", zh: "马术花园" },
  region: { en: "Selangor", ms: "Selangor", zh: "雪兰莪" },
  parent: { en: "Hulu Langat", ms: "Hulu Langat", zh: "乌鲁冷岳" },
  headline: {
    en: "Air-Cond Service in Taman Equine",
    ms: "Servis Aircond di Taman Equine",
    zh: "马术花园空调服务",
  },
  summary: {
    en: "Linked houses and low-rise blocks beside the bypass, close enough to the city to commute and far enough to have been built all at once.",
    ms: "Rumah berangkai dan blok rendah di sebelah jalan pintas, cukup dekat dengan bandar untuk berulang-alik dan cukup jauh untuk dibina serentak.",
    zh: "绕道旁的连栋屋与低层楼 —— 近到可以通勤，远到可以整片一次建完。",
  },
  intro: {
    en: [
      "Taman Equine was developed as a single estate rather than a slow accumulation of streets, so almost every house is the same age. That uniformity is useful: the same fault appears in the same place on the same model of unit, and a crew that has done one house on the street knows what the next one needs.",
      "The housing is mostly linked and cluster homes with two or three units, built for families who commute out along the bypass. Weekday daytime visits find the street empty, which makes access easy and scheduling hard. Most residential work here happens early or at the weekend.",
      "Because the estate is only a couple of decades old, the failures are installation failures rather than wear: pipe runs that were lengthened without extra refrigerant, condensers placed in a rear corner with a wall on two sides, and drains that were given just enough fall to pass a handover inspection.",
    ],
    ms: [
      "Taman Equine dibangunkan sebagai satu estet dan bukan himpunan jalan yang perlahan, jadi hampir setiap rumah seusia. Keseragaman itu berguna: kerosakan yang sama muncul di tempat yang sama pada model unit yang sama, dan krew yang telah membuat satu rumah di jalan itu tahu apa yang diperlukan rumah seterusnya.",
      "Perumahannya kebanyakannya rumah berangkai dan kluster dengan dua atau tiga unit, dibina untuk keluarga yang berulang-alik melalui jalan pintas. Lawatan siang hari bekerja mendapati jalan sunyi, yang menjadikan akses mudah dan penjadualan sukar. Kebanyakan kerja kediaman di sini berlaku awal atau pada hujung minggu.",
      "Kerana estet ini hanya beberapa dekad usianya, kegagalannya ialah kegagalan pemasangan dan bukan kehausan: laluan paip dipanjangkan tanpa refrigeran tambahan, kondenser diletakkan di sudut belakang dengan dinding pada dua sisi, dan saliran diberi kecerunan cukup hanya untuk lulus pemeriksaan serahan.",
    ],
    zh: [
      "马术花园是一次整体开发出来的园区，不是慢慢累出来的街道，所以几乎每间房子同龄。这种统一很有用：同款机组的同一个毛病出现在同一个位置，做过这条街一间的师傅，就知道下一间要什么。",
      "房子多是配两三台机的连栋与围篱式住宅，住的是沿着绕道出去通勤的家庭。工作日白天街上没人，进出容易，排期却难。这里住宅活大多排在清早或周末。",
      "园区只有二十来年，所以坏的是安装，不是磨损：管路接长了却没补雪种、冷凝器塞在后角两边靠墙、排水只给了刚好能通过交屋验收的坡度。",
    ],
  },
  buildings: {
    en: [
      "Linked and cluster homes with two or three wall-mounted units",
      "Low-rise apartment blocks near the entrance",
      "Shophouses on the main road with clinics and eateries",
      "A few semi-Ds on the larger plots at the rear",
      "School and community buildings with cassette units",
    ],
    ms: [
      "Rumah berangkai dan kluster dengan dua atau tiga unit dinding",
      "Blok apartmen rendah berhampiran pintu masuk",
      "Lot kedai di jalan utama dengan klinik dan kedai makan",
      "Beberapa semi-D di plot lebih besar di belakang",
      "Bangunan sekolah dan komuniti dengan unit kaset",
    ],
    zh: [
      "连栋与围篱式住宅，配两三台壁挂机",
      "入口附近的低层公寓",
      "主路旁的店屋，诊所与食店",
      "后方较大地块上的几间半独立",
      "学校与社区建筑，用嵌入式机组",
    ],
  },
  localIssues: {
    en: [
      {
        title: "Pipe runs lengthened with no extra charge",
        body: "The rear corner is the standard place for a condenser here, and the run from a front bedroom is long. If nobody added refrigerant, the unit cools adequately in the morning and poorly at three o'clock. It is measurable in ten minutes and fixed in one visit.",
      },
      {
        title: "Condensers in a two-walled corner",
        body: "The rear corner gives two walls and very little air. Recirculation cuts capacity and the compressor runs hotter than it should. A bracket turned ninety degrees sometimes solves it; sometimes the answer is honest — the position is the limit, not the machine.",
      },
      {
        title: "Empty streets on weekdays",
        body: "This is a commuter estate, so a unit reported on Monday is often fixed on Saturday. Planning around that is better than being surprised by it — and it means the weekend slots here book out first.",
      },
    ],
    ms: [
      {
        title: "Laluan paip dipanjangkan tanpa cas tambahan",
        body: "Sudut belakang ialah tempat standard untuk kondenser di sini, dan laluan dari bilik tidur hadapan adalah panjang. Jika tiada siapa menambah refrigeran, unit menyejuk memadai pada waktu pagi dan lemah pada pukul tiga. Ia boleh diukur dalam sepuluh minit dan dibaiki dalam satu lawatan.",
      },
      {
        title: "Kondenser di sudut dua dinding",
        body: "Sudut belakang memberi dua dinding dan sangat sedikit udara. Peredaran semula mengurangkan kapasiti dan kompresor beroperasi lebih panas daripada sepatutnya. Pendakap dipusing sembilan puluh darjah kadang menyelesaikannya; kadang jawapan jujurnya kedudukan itu hadnya, bukan mesin.",
      },
      {
        title: "Jalan sunyi pada hari bekerja",
        body: "Ini estet penumpang, jadi unit yang dilaporkan pada Isnin sering dibaiki pada Sabtu. Merancang mengelilinginya lebih baik daripada terkejut, dan ia bermakna slot hujung minggu di sini habis dahulu.",
      },
    ],
    zh: [
      {
        title: "接长管路却没补雪种",
        body: "这里默认把冷凝器放后角，从前卧过来的路很长。没人补雪种的话，早上还行，下午三点就不行。十分钟量得出来，一趟就能补好。",
      },
      {
        title: "两面墙夹着的冷凝器",
        body: "后角就是两面墙、几乎没有空气。回流削掉冷量，压缩机跑得比该有的更热。有时把支架转九十度就解决；有时老实的答案是位置本身就是极限，不是机器。",
      },
      {
        title: "工作日空荡荡的街",
        body: "这是通勤园区，周一报的机器往往周六才修。照着这个规律排，比被它吓一跳好 —— 也意味着这里的周末时段最先被订走。",
      },
    ],
  },
  access: {
    en: [
      "Weekday daytime the street is empty but so are the houses; early or weekend slots work best and book first.",
      "Guard booms at the estate entrances need your unit number and our plate.",
      "Rear lanes are narrow and shared between two rows; we park at the corner and carry in.",
      "Some houses keep the rear gate locked — confirm access the day before.",
    ],
    ms: [
      "Siang hari bekerja jalan sunyi tetapi rumah juga kosong; slot awal atau hujung minggu paling berhasil dan cepat ditempah.",
      "Palang pengawal di pintu masuk estet memerlukan nombor unit anda dan plat kami.",
      "Lorong belakang sempit dan dikongsi dua deretan; kami parkir di persimpangan dan mengusung masuk.",
      "Sesetengah rumah mengunci pintu belakang — sahkan akses sehari sebelum.",
    ],
    zh: [
      "工作日白天街上没人，屋里也没人；清早或周末最好做，也最快被订走。",
      "园区入口的保安栏杆要报单位号码与我们的车牌。",
      "后巷窄，两条排共用；我们停路口再抬进去。",
      "有些房子后院门上锁 —— 前一天确认怎么进。",
    ],
  },
  faqs: {
    en: [
      {
        question: "My Taman Equine unit is weak in the afternoon but fine at night. What does that suggest?",
        answer:
          "Usually a condenser in a corner with poor airflow, or a long pipe run that never had extra refrigerant. Both cause a unit that performs well in mild conditions and fails in the heat. We measure the coil temperature and check the position before recommending anything expensive.",
      },
      {
        question: "Why is it hard to get a weekday visit here?",
        answer:
          "Because it is a commuter estate and the houses are empty during working hours. Most customers here want early morning or weekend slots, and those are limited. Book a few days ahead for a Saturday and we will hold the window rather than leaving you to wait at home.",
      },
    ],
    ms: [
      {
        question: "Unit saya di Taman Equine lemah pada waktu petang tetapi baik pada malam. Apa maksudnya?",
        answer:
          "Biasanya kondenser di sudut dengan aliran udara lemah, atau laluan paip panjang yang tidak pernah mendapat refrigeran tambahan. Kedua-duanya menyebabkan unit berprestasi baik dalam cuaca sederhana dan gagal dalam panas. Kami mengukur suhu gegelung dan memeriksa kedudukan sebelum mencadangkan apa-apa yang mahal.",
      },
      {
        question: "Kenapa sukar mendapat lawatan hari bekerja di sini?",
        answer:
          "Kerana ini estet penumpang dan rumah kosong pada waktu bekerja. Kebanyakan pelanggan di sini mahukan slot awal pagi atau hujung minggu, dan itu terhad. Tempah beberapa hari lebih awal untuk Sabtu dan kami akan memegang tetingkap itu dan bukan membiarkan anda menunggu di rumah.",
      },
    ],
    zh: [
      {
        question: "我在马术花园的机组下午弱、晚上正常，说明什么？",
        answer:
          "通常是冷凝器在通风不良的角落，或者长管路从没补过雪种。两种情况都是温和天气表现良好、热天就不行。报价之前我们会先量盘管温度、看位置。",
      },
      {
        question: "为什么这里很难约到工作日？",
        answer:
          "因为这是通勤园区，上班时间家里没人。这里多数客人要清早或周末时段，而那些有限。要周六就提前几天订，我们会把时段留着，而不是让您在家干等。",
      },
    ],
  },
  nearby: ["seri-kembangan", "serdang", "puchong", "sungai-long", "kajang"],
  postcodes: ["43300"],
  confirmed: true,
};

export const beranang: AreaContent = {
  slug: "beranang",
  kind: "town",
  name: { en: "Beranang", ms: "Beranang", zh: "伯兰南" },
  region: { en: "Selangor", ms: "Selangor", zh: "雪兰莪" },
  parent: { en: "Hulu Langat", ms: "Hulu Langat", zh: "乌鲁冷岳" },
  headline: {
    en: "Air-Cond Service in Beranang",
    ms: "Servis Aircond di Beranang",
    zh: "伯兰南空调服务",
  },
  summary: {
    en: "Small-town and kampung housing on the southern edge of the valley, with light industry alongside and a longer drive before every job.",
    ms: "Perumahan bandar kecil dan kampung di pinggir selatan lembah, dengan industri ringan di sebelahnya dan perjalanan lebih jauh sebelum setiap kerja.",
    zh: "谷地南缘的小镇与甘榜住宅，旁边有轻工业，每一趟工程之前都有一段更长的路。",
  },
  intro: {
    en: [
      "Beranang is where the Klang Valley thins out into small towns and kampung land. The main road carries lorries serving the industrial lots, the side roads lead to single-storey houses on their original plots, and a handful of newer terraces have appeared where land was subdivided.",
      "For air-conditioning this is a low-density, high-diversity area. One house may be a timber building with a single unit and an extension nailed on over the years; the next may be a five-year-old terrace with three units and a proper pipe run. Both are within a five-minute drive.",
      "The practical difference is travel. Beranang is the southern boundary of our coverage, so visits here are planned as a block rather than slotted between two jobs in Cheras. That does not change the price, but it does change how far ahead you need to book.",
    ],
    ms: [
      "Beranang ialah tempat Lembah Klang menipis menjadi bandar kecil dan tanah kampung. Jalan utama membawa lori yang melayani lot perindustrian, jalan sisi menuju rumah satu tingkat di plot asal, dan beberapa teres baharu muncul di tempat tanah dipecah lot.",
      "Bagi penghawa dingin, ini kawasan berkepadatan rendah dan tinggi kepelbagaian. Satu rumah mungkin bangunan kayu dengan satu unit dan sambungan yang dipaku sepanjang tahun; rumah sebelah mungkin teres berusia lima tahun dengan tiga unit dan laluan paip yang betul. Kedua-duanya dalam jarak lima minit memandu.",
      "Perbezaan praktikalnya ialah perjalanan. Beranang ialah sempadan selatan liputan kami, jadi lawatan ke sini dirancang sebagai satu blok dan bukan diselitkan antara dua kerja di Cheras. Itu tidak mengubah harga, tetapi ia mengubah berapa awal anda perlu menempah.",
    ],
    zh: [
      "伯兰南是巴生谷渐渐化成小镇与甘榜地的地方。主路走的是服务工业地块的罗里，小路通向留在原地段上的单层房子，土地分割之后也冒出几排新排屋。",
      "对冷气来说，这是低密度、高差异的地方。一家可能是木屋，只有一台机，多年来陆续钉上扩建；隔壁可能是五年新的排屋，三台机、管路做得规矩。两者相距五分钟车程。",
      "实际的差别是路程。伯兰南是我们覆盖范围的南界，所以来这里是整段排进去的，不是塞在蕉赖两单之间。价格不变，但需要提前更久预约。",
    ],
  },
  buildings: {
    en: [
      "Single-storey kampung houses on original lots, many extended",
      "Newer terraces on subdivided land, with two or three units",
      "Light industrial lots and workshops along the main road",
      "Shophouses serving the small town centre",
      "Farm and nursery premises with site offices",
    ],
    ms: [
      "Rumah kampung satu tingkat di lot asal, banyak diperluas",
      "Teres baharu di tanah yang dipecah lot, dengan dua atau tiga unit",
      "Lot perindustrian ringan dan bengkel di sepanjang jalan utama",
      "Lot kedai yang melayani pusat bandar kecil",
      "Premis ladang dan tapak semaian dengan pejabat tapak",
    ],
    zh: [
      "原地段上的单层甘榜屋，很多扩建过",
      "分割土地上的新排屋，配两三台机",
      "主路旁的轻工业地块与工坊",
      "服务小镇中心的店屋",
      "农场与苗圃场所，附带工地办公室",
    ],
  },
  localIssues: {
    en: [
      {
        title: "Single-phase supply, big ambitions",
        body: "Kampung houses here are on a single-phase supply that was sized for lights and a fridge. A 2.0 HP unit added later will trip the main when the pump starts at the same time. A dedicated circuit or a smaller unit is the answer; a bigger breaker is not.",
      },
      {
        title: "Extensions that outran the pipework",
        body: "Additions here are often done by local builders over several years, and the air-conditioning is moved each time. Finding four joints and two different pipe diameters in one run is normal. We map it before cutting, because the cheapest joint is usually the one that fails.",
      },
      {
        title: "Long travel that changes the plan",
        body: "A visit to Beranang is half a day of driving for any Klang-side crew, so it is planned with the other jobs nearby. That is why we ask for a photo and a postcode up front — it decides whether the visit can be combined with another or needs its own slot.",
      },
    ],
    ms: [
      {
        title: "Bekalan fasa tunggal, cita-cita besar",
        body: "Rumah kampung di sini menggunakan bekalan fasa tunggal yang disaiz untuk lampu dan peti sejuk. Unit 2.0 HP yang ditambah kemudian akan melompatkan pemutus utama apabila pam bermula serentak. Litar khusus atau unit lebih kecil ialah jawapannya; pemutus lebih besar bukan.",
      },
      {
        title: "Sambungan yang mengatasi paip",
        body: "Tambahan di sini sering dibuat oleh tukang tempatan selama beberapa tahun, dan penghawa dingin dialihkan setiap kali. Menemui empat sambungan dan dua diameter paip berbeza dalam satu laluan adalah biasa. Kami memetakannya sebelum memotong, kerana sambungan termurah biasanya yang gagal.",
      },
      {
        title: "Perjalanan jauh yang mengubah rancangan",
        body: "Lawatan ke Beranang ialah setengah hari memandu bagi mana-mana krew dari sebelah Klang, jadi ia dirancang bersama kerja berdekatan. Sebab itulah kami minta gambar dan poskod lebih awal — ia menentukan sama ada lawatan boleh digabungkan atau perlu slot sendiri.",
      },
    ],
    zh: [
      {
        title: "单相供电，很大的期待",
        body: "这里的甘榜屋是单相供电，当初只按灯和冰箱配。后来加的 2.0 HP，抽水泵同时启动就跳总闸。正确答案是专用回路或小一点的机组；换更大的断路器不是。",
      },
      {
        title: "扩建跑在管路前面",
        body: "这里的加建多是本地师傅分几年做的，每次都要挪冷气。一条管里找到四个接头、两种管径很正常。我们动刀前先画清楚，因为最便宜的那个接头，通常就是坏的那个。",
      },
      {
        title: "路程远，排期方式不同",
        body: "对巴生那边的队伍来说，来伯兰南是半天的车程，所以会跟附近的活一起排。这就是我们一开始就要照片和邮区的原因 —— 它决定这趟能不能并单，还是得单独排。",
      },
    ],
  },
  access: {
    en: [
      "Some kampung lanes are unsealed and become soft after rain; a 4x4 is not always needed but a low car will struggle.",
      "Several lots have no street address — send a location pin and a landmark.",
      "Nursery and farm premises often have no fixed power point; we bring our own leads.",
      "Because of the distance, a late cancellation costs a half-day; we confirm the day before.",
    ],
    ms: [
      "Sesetengah lorong kampung tidak bertar dan menjadi lembut selepas hujan; 4x4 tidak selalu diperlukan tetapi kereta rendah akan bergelut.",
      "Beberapa lot tiada alamat jalan — hantar pin lokasi dan mercu tanda.",
      "Premis semaian dan ladang sering tiada titik kuasa tetap; kami bawa kabel sendiri.",
      "Kerana jaraknya, pembatalan lewat kos setengah hari; kami mengesahkan sehari sebelum.",
    ],
    zh: [
      "有些甘榜巷是泥路，下雨后变软；不一定需要四驱，但低底盘的车会很吃力。",
      "有些地块没有门牌 —— 请发定位和一个地标。",
      "苗圃与农场常常没有固定电源；我们自己带线。",
      "因为路程远，临时取消就是损失半天；我们前一天会先确认。",
    ],
  },
  faqs: {
    en: [
      {
        question: "Is there an extra charge for coming out to Beranang?",
        answer:
          "No, the service prices are the same as anywhere else in our coverage. What changes is the booking: Beranang is a planned visit, usually combined with other jobs on the same run, so a little notice helps. Tell us your postcode when you message and we will give you a realistic window.",
      },
      {
        question: "Can an old kampung house here take a 2.0 HP unit?",
        answer:
          "Sometimes, but the supply usually decides it. On a single-phase board shared with a pump and a heater, a 2.0 HP starting current will trip the main. A dedicated circuit, a soft starter or a smaller unit are the options we quote — never a larger breaker, which only moves the risk.",
      },
    ],
    ms: [
      {
        question: "Adakah caj tambahan untuk datang ke Beranang?",
        answer:
          "Tidak, harga servis sama seperti di mana-mana dalam liputan kami. Yang berubah ialah tempahan: Beranang ialah lawatan terancang, biasanya digabungkan dengan kerja lain dalam laluan sama, jadi notis awal membantu. Beritahu poskod anda semasa menghantar mesej dan kami akan berikan tetingkap yang realistik.",
      },
      {
        question: "Bolehkah rumah kampung lama di sini memuatkan unit 2.0 HP?",
        answer:
          "Kadang-kadang boleh, tetapi bekalan biasanya menentukan. Pada papan fasa tunggal yang dikongsi dengan pam dan pemanas air, arus permulaan 2.0 HP akan melompatkan pemutus utama. Litar khusus, pemula lembut atau unit lebih kecil ialah pilihan yang kami sebut harga — tidak pernah pemutus lebih besar, yang hanya memindahkan risiko.",
      },
    ],
    zh: [
      {
        question: "来伯兰南要加收车马费吗？",
        answer:
          "不用，服务价格跟我们覆盖范围内任何地方一样。变的是预约方式：伯兰南是排进去的行程，通常跟同一条路线上的其他单一起做，所以提前一点讲有帮助。传讯息时给邮区，我们会给一个现实的时段。",
      },
      {
        question: "这里的老甘榜屋能装 2.0 HP 吗？",
        answer:
          "有时能，但通常由供电决定。跟抽水泵、热水器共用的单相电箱，2.0 HP 的启动电流会跳总闸。我们报的选项是专用回路、软启动器或小一点的机组 —— 从来不是换更大的断路器，那只是把风险挪个位置。",
      },
    ],
  },
  nearby: ["semenyih", "kajang", "bangi", "sungai-long", "sepang"],
  postcodes: ["43700"],
  confirmed: true,
};
