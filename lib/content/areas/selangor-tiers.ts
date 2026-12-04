import type { AreaContent } from "@/lib/content/types";

/**
 * Batch 2 — Selangor outside the Petaling core.
 *
 * These are the places the previous area set treated as "everywhere else":
 * Hulu Langat, Gombak, Kuala Selangor, Kuala Langat and Sepang. Each has a
 * different building stock and a different commute, so each gets its own copy.
 */

export const ampangJaya: AreaContent = {
  slug: "ampang-jaya",
  kind: "city",
  name: { en: "Ampang Jaya", ms: "Ampang Jaya", zh: "安邦再也" },
  region: { en: "Selangor", ms: "Selangor", zh: "雪兰莪" },
  parent: { en: "Hulu Langat", ms: "Hulu Langat", zh: "乌鲁冷岳" },
  headline: {
    en: "Air-Cond Service in Ampang Jaya",
    ms: "Servis Aircond di Ampang Jaya",
    zh: "安邦再也空调服务",
  },
  summary: {
    en: "Hillside housing from the 1990s, a large stock of walk-up apartments, and slope drainage that decides how long an outdoor unit lasts.",
    ms: "Perumahan lereng bukit era 1990-an, stok besar apartmen walk-up, dan saliran cerun yang menentukan berapa lama unit luaran bertahan.",
    zh: "1990 年代的坡地住宅、大量无电梯公寓，以及决定室外机能撑多久的坡地排水。",
  },
  intro: {
    en: [
      "Ampang Jaya is where Kuala Lumpur's eastern edge becomes Selangor, and the housing reflects a building boom that ran through the 1990s without much variation. The result is a very large stock of four- and five-storey walk-up apartments with the same design: an air-cond ledge outside the living room window, a second one off the back bedroom, and no lift to carry a chemical wash up to the fourth floor.",
      "The hillside part of the area matters more than people expect. Houses on the slope toward Bukit Antarabangsa and Bukit Ampang get surface water running past the outdoor unit whenever it rains hard, and a compressor sitting in that flow corrodes at the base and loses its fan motor bearing sooner than a unit on flat ground. Where we see a unit that has been replaced twice in ten years, the water is usually the reason.",
      "The rest of the work is ordinary ageing. Most of these apartments are now past twenty-five years, which is when the original pipe insulation has crumbled, the drain pan has rusted at the seam, and the unit has been moved from landlord to tenant three or four times without anyone recording what was done. We keep per-unit records precisely because nobody else did.",
    ],
    ms: [
      "Ampang Jaya ialah tempat pinggir timur Kuala Lumpur menjadi Selangor, dan perumahannya mencerminkan ledakan pembinaan yang berjalan sepanjang 1990-an tanpa banyak variasi. Hasilnya ialah stok sangat besar apartmen walk-up empat dan lima tingkat dengan reka bentuk yang sama: birai aircond di luar tingkap ruang tamu, satu lagi di belakang bilik tidur, dan tiada lif untuk membawa cucian kimia ke tingkat empat.",
      "Bahagian lereng bukit di kawasan ini lebih penting daripada yang dijangka orang. Rumah di cerun menghadap Bukit Antarabangsa dan Bukit Ampang menerima air permukaan mengalir melepasi unit luaran setiap kali hujan lebat, dan kompressor yang duduk dalam aliran itu terkakis di pangkalannya dan kehilangan bearing motor kipas lebih awal daripada unit di tanah rata. Di mana kami melihat unit yang telah diganti dua kali dalam sepuluh tahun, air biasanya puncanya.",
      "Selebihnya ialah penuaan biasa. Kebanyakan apartmen ini kini melepasi dua puluh lima tahun, iaitu ketika penebat paip asal telah hancur, dulang saliran berkarat pada sambungannya, dan unit telah berpindah dari tuan rumah ke penyewa tiga atau empat kali tanpa sesiapa merekodkan apa yang dibuat. Kami menyimpan rekod setiap unit justeru kerana tiada orang lain melakukannya.",
    ],
    zh: [
      "安邦再也是吉隆坡东缘变成雪兰莪的地方，这里的住宅反映的是整个 1990 年代一场没有太多变化的建设潮。结果是极大量的四五层无电梯公寓，设计都一个样：客厅窗外一块空调台、后卧室外再一块，而没有电梯能把一次化学清洗抬到四楼。",
      "坡地那部分比人们以为的更重要。往 Bukit Antarabangsa 和 Bukit Ampang 方向的坡上房子，每次下大雨，地表水就从室外机旁边流过；泡在那股水里的压缩机底座会腐蚀、风扇电机轴承也会更早坏掉 —— 比平地上的机组早得多。凡是看到十年内换过两次机组的，原因通常是水。",
      "其余就是普通的老化。这些公寓大多已经过了二十五年，正是原装保温棉碎掉、「接水盘」在接缝处锈掉、机组在房东和租客之间搬了三四个来回却没人记下做过什么的时候。我们坚持按台机的记录，恰恰因为别人都没有。",
    ],
  },
  buildings: {
    en: [
      "Four- and five-storey walk-up apartments with external air-cond ledges",
      "Hillside terraces and bungalows along Jalan Ampang and Bukit Antarabangsa",
      "1990s link houses in Taman Ampang Utama and Taman Dagang",
      "Shop-lots along Jalan Besar Ampang with first-floor cassette units",
      "Low-cost flats in Pandan Indah and Pandan Mewah",
    ],
    ms: [
      "Apartmen walk-up empat dan lima tingkat dengan birai aircond luaran",
      "Teres dan banglo lereng bukit sepanjang Jalan Ampang dan Bukit Antarabangsa",
      "Rumah berangkai era 1990-an di Taman Ampang Utama dan Taman Dagang",
      "Kedai sepanjang Jalan Besar Ampang dengan unit cassette tingkat satu",
      "Flat kos rendah di Pandan Indah dan Pandan Mewah",
    ],
    zh: [
      "四五层无电梯公寓，外挂空调台",
      "Jalan Ampang 与 Bukit Antarabangsa 沿线的坡地排屋与洋房",
      "Taman Ampang Utama、Taman Dagang 的 1990 年代连栋屋",
      "Jalan Besar Ampang 沿线店屋，二楼用嵌入式机",
      "Pandan Indah、Pandan Mewah 的廉价组屋",
    ],
  },
  localIssues: {
    en: [
      {
        title: "Outdoor units standing in rainwater runoff",
        body: "On the slope, hard rain sends surface water across the air-cond ledge. The condenser base rusts, the fan bearing takes water, and the unit fails in a way that looks electrical. Raising the unit on a bracket or adding a deflector is a small cost against replacing it every five years.",
      },
      {
        title: "Crumbled pipe insulation behind built-in wardrobes",
        body: "In these apartments the piping runs behind wardrobes and above the bathroom ceiling. The original insulation has usually perished, so the pipe sweats and the wardrobe back panel goes mouldy. The air-cond is blamed for the damp and the actual repair is re-lagging.",
      },
      {
        title: "Fourth-floor access with no lift",
        body: "A chemical wash needs water, a pump and a drainage route. On the fourth floor of a walk-up that means carrying everything up and running a hose from a unit bathroom. We quote for the floor and the route, not a flat rate.",
      },
    ],
    ms: [
      {
        title: "Unit luaran berdiri dalam aliran air hujan",
        body: "Di cerun, hujan lebat menghantar air permukaan merentasi birai aircond. Pangkal kondenser berkarat, bearing kipas menerima air, dan unit gagal dengan cara yang kelihatan elektrik. Menaikkan unit pada braket atau menambah pemesong ialah kos kecil berbanding menggantikannya setiap lima tahun.",
      },
      {
        title: "Penebat paip hancur di belakang almari terbina dalam",
        body: "Dalam apartmen ini paip berjalan di belakang almari dan di atas siling bilik mandi. Penebat asal biasanya sudah reput, jadi paip berpeluh dan panel belakang almari berkulat. Aircond dipersalahkan atas kelembapan itu sedangkan pembaikan sebenar ialah melapisi semula.",
      },
      {
        title: "Akses tingkat empat tanpa lif",
        body: "Cucian kimia memerlukan air, pam dan laluan saliran. Di tingkat empat walk-up itu bermakna membawa semuanya naik dan menyambung hos dari bilik mandi unit. Kami menyebut harga mengikut tingkat dan laluan, bukan kadar rata.",
      },
    ],
    zh: [
      {
        title: "室外机泡在雨水径流里",
        body: "在坡上，一场大雨就把地表水推过空调台。冷凝器底座生锈、风扇轴承进水，坏起来像是电气问题。把机组垫高、或者加一块挡水板，这点钱比起每五年换一台机要小得多。",
      },
      {
        title: "嵌入式衣柜后面的保温棉碎光了",
        body: "这些公寓的管路从衣柜背后、浴室吊顶上方走。原装保温棉多半已经烂掉，于是管子冒汗、衣柜背板发霉。大家怪空调潮，实际要修的是重新包保温。",
      },
      {
        title: "四楼没电梯怎么上",
        body: "化学清洗要水、要泵、要一条排水路径。在无电梯的四楼，这意味着把所有东西搬上去、再从单位浴室接一条水管。我们按楼层和路径报价，不按单一价。",
      },
    ],
  },
  access: {
    en: [
      "Walk-up blocks: equipment carried up stairs, quoted by floor",
      "Water point and drainage outlet confirmed before the visit — some units have no accessible bathroom tap",
      "Hillside roads flood quickly in heavy rain; we reschedule rather than arrive late",
      "Shop-lot back lanes are used for loading; some are locked after 9pm",
    ],
    ms: [
      "Blok walk-up: peralatan dibawa naik tangga, disebut harga mengikut tingkat",
      "Titik air dan alur saliran disahkan sebelum lawatan — sesetengah unit tiada paip bilik mandi yang boleh dicapai",
      "Jalan lereng bukit cepat banjir dalam hujan lebat; kami menjadualkan semula daripada tiba lewat",
      "Lorong belakang kedai digunakan untuk memuat; sesetengahnya berkunci selepas 9 malam",
    ],
    zh: [
      "无电梯楼栋：设备抬上楼，按楼层报价",
      "上门前先确认取水点与排水口 —— 有些单位没有可用的浴室水龙头",
      "坡地道路大雨时很快积水，我们宁可改期也不迟到",
      "店屋后巷用于装卸，部分晚上九点后上锁",
    ],
  },
  nearby: ["cheras", "kuala-lumpur-city", "setapak", "kajang", "wangsa-maju"],
  postcodes: ["68000", "55100", "56100"],
  confirmed: true,
  faqs: {
    en: [
      {
        question: "Third-floor walk-up, no lift. Is there a stair charge?",
        answer: "No stair surcharge — the extra time is already inside the quoted figure. One 1.0HP wall unit is RM 120 whether it is on the ground floor or the third, though a cassette is a two-person carry and that is priced into the job.",
      },
      {
        question: "Rain pours down the slope and soaks our outdoor unit. Is the unit at fault?",
        answer: "Rarely. Hillside drainage and blocked perimeter drains put water where the unit stands, and the damage shows up as a rusted base and a corroded terminal cover. We check the drain pan and the mounting, but the fix is usually outside the unit.",
      },
    ],
    ms: [
      {
        question: "Rumah walk-up tingkat tiga, tiada lif. Ada caj tangga?",
        answer: "Tiada caj tangga — masa tambahan sudah termasuk dalam angka yang disebut. Satu unit dinding 1.0HP ialah RM 120 sama ada di tingkat bawah atau tingkat tiga, walaupun cassette memerlukan dua orang dan itu sudah dikira dalam kerja.",
      },
      {
        question: "Air hujan mencurah menuruni cerun dan membasahi unit luar kami. Unit yang salah?",
        answer: "Jarang. Saliran cerun dan longkang keliling yang tersumbat meletakkan air di tempat unit berdiri, dan kerosakannya kelihatan sebagai tapak berkarat dan penutup terminal terhakis. Kami periksa dulang saliran dan pemasangan, tetapi penyelesaiannya biasanya di luar unit.",
      },
    ],
    zh: [
      {
        question: "三楼没电梯的走楼梯单位，要加楼梯费吗？",
        answer: "不收楼梯费 —— 多出的时间已经算在报价里。1.0 匹壁挂机在底层还是三楼都是 RM 120；天花机需要两人搬运，这部分已计入工程。",
      },
      {
        question: "雨水顺着山坡灌下来，把室外机泡了，是机器的问题吗？",
        answer: "很少是。山坡排水和周边排水沟堵塞，把水积在机器所在的位置，损伤表现为底座生锈、接线盖腐蚀。我们会检查接水盘和固定，但真正的解法通常在机器之外。",
      },
    ],
  },
};

export const bangi: AreaContent = {
  slug: "bangi",
  kind: "town",
  name: { en: "Bangi", ms: "Bangi", zh: "万宜" },
  region: { en: "Selangor", ms: "Selangor", zh: "雪兰莪" },
  parent: { en: "Hulu Langat", ms: "Hulu Langat", zh: "乌鲁冷岳" },
  headline: {
    en: "Air-Cond Service in Bangi",
    ms: "Servis Aircond di Bangi",
    zh: "万宜空调服务",
  },
  summary: {
    en: "A university town built in phases, where the newest sections have the better buildings and the worst installations.",
    ms: "Bandar universiti yang dibina berperingkat, di mana bahagian terbaharu mempunyai bangunan lebih baik dan pemasangan paling teruk.",
    zh: "分阶段建起来的大学城 —— 最新的那几个区，楼最好，安装最糟。",
  },
  intro: {
    en: [
      "Bangi grew outward from UKM in clear phases, and you can date a house by its air-cond problem. Bandar Baru Bangi's older sections from the 1980s and 90s have thick walls, mature trees and units that have been serviced a dozen times. The newer sections toward Bangi Avenue and Bandar Seri Putra have thin partitions, sealed rooms with no cross-ventilation, and installations done by whichever contractor the developer allowed on site.",
      "That second category produces a specific complaint we hear here more than almost anywhere: a brand-new unit that has never cooled properly. The unit is fine. What is wrong is usually the installation — a pipe run longer than the manufacturer allows without additional charge, a flare that was not torqued, or a vacuum that was skipped because the installer was behind schedule. All of those work for a few months and then do not.",
      "The student rental market adds a different pattern. Whole houses are divided into rooms, each with its own unit, and nobody is responsible for filters. Those units run continuously, filter changes never happen, and the first failure is usually the compressor rather than the board. A cheap quarterly filter visit is the difference between a five-year unit and a two-year one.",
    ],
    ms: [
      "Bangi berkembang ke luar dari UKM dalam fasa yang jelas, dan anda boleh tarikhkan sebuah rumah daripada masalah aircondnya. Bahagian lama Bandar Baru Bangi dari 1980-an dan 90-an mempunyai dinding tebal, pokok matang dan unit yang telah diservis sedozen kali. Bahagian baharu menghadap Bangi Avenue dan Bandar Seri Putra mempunyai sekatan nipis, bilik tertutup tanpa pengudaraan silang, dan pemasangan yang dibuat oleh mana-mana kontraktor yang dibenarkan pemaju di tapak.",
      "Kategori kedua itu menghasilkan aduan tertentu yang kami dengar di sini lebih daripada hampir mana-mana tempat: unit baharu yang tidak pernah menyejuk dengan betul. Unit itu baik. Apa yang salah biasanya pemasangan — laluan paip lebih panjang daripada yang dibenarkan pengeluar tanpa cas tambahan, flare yang tidak diketatkan dengan tork, atau vakum yang dilangkau kerana pemasang ketinggalan jadual. Semua itu berfungsi beberapa bulan dan kemudian tidak.",
      "Pasaran sewa pelajar menambah corak berbeza. Seluruh rumah dibahagikan kepada bilik, setiap satu dengan unit sendiri, dan tiada siapa bertanggungjawab atas penapis. Unit itu berjalan berterusan, penukaran penapis tidak pernah berlaku, dan kegagalan pertama biasanya kompressor dan bukan papan. Lawatan penapis setiap suku tahun yang murah ialah perbezaan antara unit lima tahun dan unit dua tahun.",
    ],
    zh: [
      "万宜是从国大（UKM）往外一圈一圈长出来的，看一台房子的空调问题就能猜出它的年份。Bandar Baru Bangi 八十、九十年代的老区，墙体厚、树已成荫，机组被洗过十几次。往 Bangi Avenue 和 Bandar Seri Putra 那边的新区，隔墙薄、房间密闭没有对流通风，安装则是开发商放上工地的哪家就哪家做的。",
      "第二类带来一种我们在这里听到特别多的投诉：一台全新的机，从来就没凉好过。机器没问题。出问题的通常是安装 —— 管路长度超过厂家不额外充注的上限、喇叭口没按扭矩拧紧、或者因为赶工跳过了抽真空。这些都能撑几个月，然后就撑不住。",
      "学生租房市场又添一种模式。整栋房子隔成房间，每个房间一台机，没人负责滤网。那些机组一天到晚转，滤网从来不换，第一个坏掉的通常是压缩机而不是板子。一季度一次便宜的滤网上门，是五年寿命和两年寿命之间的差别。",
    ],
  },
  buildings: {
    en: [
      "1980s–90s terraces in the original sections of Bandar Baru Bangi",
      "Newer link houses and cluster homes in Bangi Avenue and Bandar Seri Putra",
      "Student rental houses divided into individually cooled rooms",
      "Terraced shop-offices along Jalan Medan Pusat Bandar with cassette units",
      "Condominiums around the UKM campus serving staff and postgraduate students",
    ],
    ms: [
      "Teres 1980-an–90-an di bahagian asal Bandar Baru Bangi",
      "Rumah berangkai dan rumah kluster baharu di Bangi Avenue dan Bandar Seri Putra",
      "Rumah sewa pelajar yang dibahagikan kepada bilik disejukkan individu",
      "Kedai-pejabat teres sepanjang Jalan Medan Pusat Bandar dengan unit cassette",
      "Kondominium di sekitar kampus UKM untuk kakitangan dan pelajar pascasiswazah",
    ],
    zh: [
      "Bandar Baru Bangi 原区的 1980–90 年代排屋",
      "Bangi Avenue、Bandar Seri Putra 的较新连栋屋与围篱式住宅",
      "被隔成独立空调房间的学生出租屋",
      "Jalan Medan Pusat Bandar 沿线的店屋办公，用嵌入式机",
      "国大校园周边、服务教职员与研究生的公寓",
    ],
  },
  localIssues: {
    en: [
      {
        title: "New installs that were never commissioned",
        body: "The most common call here is a unit under a year old that has never cooled properly. Nine times out of ten the cause is installation, not the equipment: no vacuum, a long uncharged pipe run, or a flare leak from the first week. It is worth insisting on the commissioning readings before you sign the handover.",
      },
      {
        title: "Student rentals with no filter routine",
        body: "Rooms divided for rental mean nobody owns the maintenance. Units run 24 hours, filters are never washed, and the compressor pays for it. A quarterly filter and drain visit is the cheapest intervention available in this market.",
      },
      {
        title: "Sealed rooms with no cross-ventilation",
        body: "Newer sections have small windows and no through-draft, so humidity climbs overnight. The unit dehumidifies constantly and the coil stays wet, which is the ideal condition for biofilm. It also means an undersized unit is much more obvious here than in an older, leakier house.",
      },
    ],
    ms: [
      {
        title: "Pemasangan baharu yang tidak pernah ditauliahkan",
        body: "Panggilan paling biasa di sini ialah unit yang berusia kurang setahun dan tidak pernah menyejuk dengan betul. Sembilan daripada sepuluh kali puncanya pemasangan, bukan peralatan: tiada vakum, laluan paip panjang tanpa cas, atau kebocoran flare sejak minggu pertama. Wajar mendesak bacaan pentauliahan sebelum anda menandatangani serahan.",
      },
      {
        title: "Sewa pelajar tanpa rutin penapis",
        body: "Bilik yang dibahagikan untuk sewa bermakna tiada siapa memiliki penyelenggaraannya. Unit berjalan 24 jam, penapis tidak pernah dibasuh, dan kompressor yang menanggungnya. Lawatan penapis dan saliran setiap suku tahun ialah intervensi termurah dalam pasaran ini.",
      },
      {
        title: "Bilik tertutup tanpa pengudaraan silang",
        body: "Bahagian baharu mempunyai tingkap kecil dan tiada draf menembusi, jadi kelembapan meningkat sepanjang malam. Unit menyahlembap secara berterusan dan gegelung kekal basah, iaitu keadaan ideal untuk biofilm. Ia juga bermakna unit kurang saiz jauh lebih ketara di sini daripada di rumah lama yang lebih bocor.",
      },
    ],
    zh: [
      {
        title: "从没做过调试的新安装",
        body: "这里最常见的电话，是一台不满一岁、从来没凉好过的机。十次有九次原因在安装而不在设备：没抽真空、管路太长却没补冷媒、或者第一周就开始漏的喇叭口。交钥匙前坚持要那份调试读数，很值得。",
      },
      {
        title: "没有滤网习惯的学生出租屋",
        body: "隔成房间出租，意味着没人拥有这份保养。机器 24 小时转、滤网从不洗，压缩机来付账。在这个市场里，一季度一次滤网加排水的上门是最便宜的干预。",
      },
      {
        title: "密闭、没有对流的房间",
        body: "新区窗户小、没有穿堂风，湿度整夜往上爬。机器不停除湿、盘管一直湿着 —— 那是生物膜最理想的条件。也意味着在这里，「匹数不够」比在一栋更漏风的老房子里明显得多。",
      },
    ],
  },
  access: {
    en: [
      "Rental houses need tenant coordination — we schedule a single visit that covers every room at once",
      "Newer gated precincts require visitor registration at the guard house",
      "Long pipe runs in newer houses need a longer slot; we confirm before quoting a single-unit price",
      "Campus-adjacent buildings require staff or student escort in some blocks",
    ],
    ms: [
      "Rumah sewa memerlukan penyelarasan penyewa — kami menjadualkan satu lawatan yang meliputi setiap bilik sekali gus",
      "Precinct berpagar baharu memerlukan pendaftaran pelawat di rumah pengawal",
      "Laluan paip panjang dalam rumah baharu memerlukan slot lebih panjang; kami sahkan sebelum menyebut harga unit tunggal",
      "Bangunan bersebelahan kampus memerlukan iringan kakitangan atau pelajar di sesetengah blok",
    ],
    zh: [
      "出租屋需要租客配合 —— 我们安排一次上门把所有房间一起做完",
      "较新的围篱小区要在保安亭登记访客",
      "新房子的长管路需要更长的时段；在报单台价之前我们会先确认",
      "校园旁的建筑，部分楼栋需教职员或学生陪同",
    ],
  },
  nearby: ["kajang", "seri-kembangan", "putrajaya", "cyberjaya", "semenyih"],
  postcodes: ["43650", "43000", "43800"],
  confirmed: true,
  faqs: {
    en: [
      {
        question: "The new unit lost gas in its first year. Is the coil leaking?",
        answer: "Nearly always it is a flare joint, not the coil: a new install leaks at the flare when the torque was wrong or the seat was not dressed. We pressure-test every joint before adding a gram of gas, and we will not simply refill it.",
      },
      {
        question: "Ten rooms near the university — can that be done in one day?",
        answer: "Yes, ten wall units is a full day at RM 120 each with filters, drain and blower. Book between semesters: a wet wash leaves a room out of use for a few hours, and that is the one week when nobody minds.",
      },
    ],
    ms: [
      {
        question: "Unit baharu kehilangan gas pada tahun pertama. Gegelung bocor?",
        answer: "Hampir selalu ia sambungan flare, bukan gegelung: pemasangan baharu bocor di flare apabila tork salah atau dudukan tidak diratakan. Kami uji tekanan setiap sambungan sebelum menambah satu gram gas, dan kami tidak akan sekadar mengisi semula.",
      },
      {
        question: "Sepuluh bilik berhampiran universiti — boleh selesai sehari?",
        answer: "Boleh, sepuluh unit dinding ialah sehari penuh pada RM 120 seunit termasuk penapis, saliran dan blower. Tempah antara semester: cucian basah membuat bilik tidak boleh digunakan beberapa jam, dan itulah minggu yang tiada siapa kisah.",
      },
    ],
    zh: [
      {
        question: "新机第一年就漏气，是盘管漏吗？",
        answer: "几乎都是接头而不是盘管：新装工程在扩口处漏，通常是扭力不对或喇叭口没修整好。在加进一克冷媒之前，我们会逐个头做压力测试，不会只是补气。",
      },
      {
        question: "大学附近十间房，一天做得完吗？",
        answer: "可以，十台壁挂机是整整一天，每台 RM 120，含滤网、排水和风轮。最好约在学期之间：湿洗会让房间几小时不能用，那一周没人介意。",
      },
    ],
  },
};

export const semenyih: AreaContent = {
  slug: "semenyih",
  kind: "town",
  name: { en: "Semenyih", ms: "Semenyih", zh: "士毛月" },
  region: { en: "Selangor", ms: "Selangor", zh: "雪兰莪" },
  parent: { en: "Hulu Langat", ms: "Hulu Langat", zh: "乌鲁冷岳" },
  headline: {
    en: "Air-Cond Service in Semenyih",
    ms: "Servis Aircond di Semenyih",
    zh: "士毛月空调服务",
  },
  summary: {
    en: "New townships on former rubber land, next to villages that still burn garden waste — two air-cond problems that have nothing to do with each other.",
    ms: "Bandar baharu di atas bekas tanah getah, bersebelahan kampung yang masih membakar sampah kebun — dua masalah aircond yang tiada kaitan antara satu sama lain.",
    zh: "建在旧橡胶园上的新城镇，旁边还是照旧烧园圮的村子 —— 两个互不相干的空调问题。",
  },
  intro: {
    en: [
      "Semenyih has two populations living a few minutes apart. The new townships — Setia EcoHill, Eco Majestic, Pelangi Semenyih — are gated, planned and full of houses under ten years old. The older villages and the town centre along Jalan Semenyih are the opposite: low-rise shophouses, single-storey houses, and a lot of outdoor units that have been in place since the 1990s.",
      "The townships generate warranty-and-installation work. Brand-new houses here tend to have small utility yards, and the developer's air-cond point often puts the outdoor unit against a wall with the condenser facing it. That is a design decision made by someone who never has to service it, and it costs the owner capacity for as long as they live there.",
      "The older part generates the harder physical work. Garden waste burning is still common in the surrounding villages, and the fine ash plus rubber-tree pollen forms a sticky layer on condenser fins that a normal rinse will not shift. Units there need a proper fin clean, not a hose-down, and the difference in cooling afterwards is usually noticeable the same day.",
    ],
    ms: [
      "Semenyih mempunyai dua populasi yang tinggal beberapa minit antara satu sama lain. Bandar baharu — Setia EcoHill, Eco Majestic, Pelangi Semenyih — berpagar, terancang dan penuh rumah bawah sepuluh tahun. Kampung lama dan pusat bandar sepanjang Jalan Semenyih sebaliknya: rumah kedai rendah, rumah setingkat, dan banyak unit luaran yang telah berada di tempatnya sejak 1990-an.",
      "Bandar baharu menghasilkan kerja jaminan dan pemasangan. Rumah baharu di sini cenderung mempunyai halaman utiliti kecil, dan titik aircond pemaju sering meletakkan unit luaran bersandar pada dinding dengan kondenser menghadapnya. Itu keputusan reka bentuk oleh seseorang yang tidak pernah perlu menyelenggarakannya, dan ia membebankan pemilik dengan kehilangan kapasiti sepanjang mereka tinggal di situ.",
      "Bahagian lama menghasilkan kerja fizikal yang lebih sukar. Pembakaran sisa kebun masih biasa di kampung sekitarnya, dan abu halus serta debunga pokok getah membentuk lapisan melekit pada sirip kondenser yang tidak akan hilang dengan bilasan biasa. Unit di sana memerlukan pembersihan sirip yang betul, bukan siraman hos, dan perbezaan penyejukan selepas itu biasanya ketara pada hari yang sama.",
    ],
    zh: [
      "士毛月住着两群人，相距几分钟车程。新城镇 —— Setia EcoHill、Eco Majestic、Pelangi Semenyih —— 是围篱、规划好的，房子都不满十年。老村和 Jalan Semenyih 沿线老镇中心正相反：低层店屋、单层房子，还有一大堆从 1990 年代就没挪过位置的室外机。",
      "新城镇带来的是保修和安装的活。这里的新房子后院杂役区往往很小，而开发商预留的空调位常常把室外机贴着墙放、冷凝器正对着墙。那是一个从来不用来保养它的人做的设计决定，代价是屋主住多久就少多久的制冷量。",
      "老区带来的是更吃力的体力活。周边村子还在烧园圮，细灰加上橡胶树花粉，在冷凝器翅片上糊成一层黏的东西，普通水冲是冲不掉的。那里的机器要正经清翅片，不是拿水管浇一遍 —— 洗完当天制冷量的差别通常就摸得出来。",
    ],
  },
  buildings: {
    en: [
      "New township link houses in Setia EcoHill and Eco Majestic with tight utility yards",
      "1990s single-storey terraces and village houses along Jalan Semenyih",
      "Low-rise shophouses in the town centre with window and wall units",
      "Industrial and warehouse units on the Semenyih industrial corridor",
      "Farm and smallholding buildings with occasional-use cooling",
    ],
    ms: [
      "Rumah berangkai bandar baharu di Setia EcoHill dan Eco Majestic dengan halaman utiliti sempit",
      "Teres setingkat era 1990-an dan rumah kampung sepanjang Jalan Semenyih",
      "Rumah kedai rendah di pusat bandar dengan unit tingkap dan dinding",
      "Unit perindustrian dan gudang di koridor industri Semenyih",
      "Bangunan ladang dan ladang kecil dengan penyejukan kegunaan sekali-sekala",
    ],
    zh: [
      "Setia EcoHill、Eco Majestic 的新城镇连栋屋，杂役区很挤",
      "Jalan Semenyih 沿线的 1990 年代单层排屋与村屋",
      "镇中心的低层店屋，用窗机与壁挂机",
      "士毛月工业走廊的厂房与仓库",
      "农庄与小农地上的建筑，制冷为间歇使用",
    ],
  },
  localIssues: {
    en: [
      {
        title: "Condenser facing a wall by design",
        body: "In several townships the designated outdoor position leaves ten to fifteen centimetres between the condenser and a boundary wall. The unit recirculates its own hot air, runs longer and cools less. A bracket that lifts it clear, or a louvred panel, recovers most of the lost capacity for far less than a new unit.",
      },
      {
        title: "Sticky ash and pollen on condenser fins",
        body: "Garden burning and rubber pollen coat the fins with a film that water alone will not remove. It has to be cleaned with a fin-safe detergent and flushed from the inside. Left alone, the unit works harder every month and the electricity bill is the first place it shows.",
      },
      {
        title: "Long pipe runs across new semi-detached houses",
        body: "Large new houses often need pipe runs beyond the manufacturer's pre-charged length, and the extra refrigerant is frequently not added. The unit cools, but never to its rating — and nobody notices until the first really hot week.",
      },
    ],
    ms: [
      {
        title: "Kondenser menghadap dinding mengikut reka bentuk",
        body: "Dalam beberapa bandar baharu, kedudukan luaran yang ditetapkan meninggalkan sepuluh hingga lima belas sentimeter antara kondenser dan dinding sempadan. Unit mengitar semula udara panasnya sendiri, berjalan lebih lama dan menyejukkan kurang. Braket yang menaikkannya atau panel louvre memulihkan sebahagian besar kapasiti yang hilang jauh lebih murah daripada unit baharu.",
      },
      {
        title: "Abu melekit dan debunga pada sirip kondenser",
        body: "Pembakaran kebun dan debunga getah menyaluti sirip dengan filem yang tidak akan hilang dengan air sahaja. Ia perlu dibersihkan dengan detergen selamat sirip dan dibilas dari dalam. Jika dibiarkan, unit bekerja lebih keras setiap bulan dan bil elektrik ialah tempat pertama ia kelihatan.",
      },
      {
        title: "Laluan paip panjang merentasi rumah separa berasingan baharu",
        body: "Rumah baharu yang besar sering memerlukan laluan paip melebihi panjang pra-cas pengeluar, dan refrigeran tambahan sering tidak ditambah. Unit menyejuk, tetapi tidak pernah mencapai penarafannya — dan tiada siapa perasan sehingga minggu benar-benar panas yang pertama.",
      },
    ],
    zh: [
      {
        title: "按图施工，冷凝器正对着墙",
        body: "好几个新城镇指定的室外机位，让冷凝器与围墙之间只剩十到十五厘米。机组把自己吹出来的热风又吸回去，转得更久、制冷更少。抬高的托架、或一片百叶板，能找回大部分丢掉的制冷量 —— 比换新机便宜太多。",
      },
      {
        title: "翅片上一层黏的灰和花粉",
        body: "烧园圮和橡胶花粉在翅片上糊成一层膜，光用水冲不掉。得用对翅片安全的清洁剂，从里往外冲。放着不管，机器每个月都更费劲，而最先显出来的地方是电费单。",
      },
      {
        title: "新半独立屋里超长的管路",
        body: "大的新房子常常需要超过厂家预充注长度的管路，而那点追加冷媒经常没加。机器会凉，但永远到不了它的额定值 —— 直到第一个真正炎热的星期，才有人发现。",
      },
    ],
  },
  access: {
    en: [
      "New townships are gated: guard-house registration and a named visitor are required",
      "Long internal roads make travel time between jobs significant — we route visits rather than promise exact hours",
      "Village roads off Jalan Semenyih may be unsealed and narrow after rain",
      "Industrial units need a safety briefing and often a permit-to-work",
    ],
    ms: [
      "Bandar baharu berpagar: pendaftaran rumah pengawal dan pelawat bernama diperlukan",
      "Jalan dalaman panjang menjadikan masa perjalanan antara kerja signifikan — kami merancang laluan daripada menjanjikan jam tepat",
      "Jalan kampung di luar Jalan Semenyih mungkin belum bertar dan sempit selepas hujan",
      "Unit perindustrian memerlukan taklimat keselamatan dan selalunya permit kerja",
    ],
    zh: [
      "新城镇是围篱的：要保安亭登记、报访客姓名",
      "区内道路很长，工地之间的车程占比不小 —— 我们按路线排单，不承诺具体钟点",
      "Jalan Semenyih 外的村路下雨后可能未铺装且狭窄",
      "工业厂房需要安全交底，往往还要作业许可",
    ],
  },
  nearby: ["kajang", "bangi", "seri-kembangan", "semenyih", "putrajaya"],
  postcodes: ["43500", "43560"],
  confirmed: true,
  faqs: {
    en: [
      {
        question: "Neighbours burn garden waste and our filters clog within a week. What helps?",
        answer: "A washable pre-filter is the cheap fix, but the real answer is frequency: in that air, the unit needs a wash every six months rather than annually, and the outdoor coil needs clearing too because ash packs the fins from the outside in.",
      },
      {
        question: "Do you cover the newer estates out this way?",
        answer: "Yes, on scheduled days rather than on demand. Travel is included in the written quote for the areas we publish, and grouping Semenyih visits means a single unit waits for the next run instead of costing a trip of its own.",
      },
    ],
    ms: [
      {
        question: "Jiran membakar sampah kebun dan penapis kami tersumbat dalam seminggu. Apa yang membantu?",
        answer: "Penapis awal boleh dibasuh ialah penyelesaian murah, tetapi jawapan sebenar ialah kekerapan: dalam udara itu, unit perlu dicuci setiap enam bulan dan bukan setahun sekali, dan gegelung luar juga perlu dibersihkan kerana abu memadatkan sirip dari luar ke dalam.",
      },
      {
        question: "Adakah anda meliputi taman perumahan baharu di sini?",
        answer: "Ya, pada hari berjadual dan bukan atas permintaan. Perjalanan termasuk dalam sebut harga bertulis bagi kawasan yang kami terbitkan, dan mengumpulkan lawatan Semenyih bermakna satu unit menunggu pusingan seterusnya dan bukan menanggung perjalanan sendiri.",
      },
    ],
    zh: [
      {
        question: "邻居常烧庭园垃圾，滤网一周就堵，有什么办法？",
        answer: "加一层可水洗的前置滤网是便宜的做法，但真正的答案是频率：在那种空气里，机器要每半年洗一次而不是一年一次，室外冷凝器也要清，因为灰烬是从外往里把翅片塞住的。",
      },
      {
        question: "这边新开发的住宅区你们有覆盖吗？",
        answer: "有，按排定日期而不是随叫随到。已公布区域的交通费含在书面报价里；把士毛月的工程集中安排，单台机器就等下一趟，而不必为它单独跑一趟。",
      },
    ],
  },
};

export const rawang: AreaContent = {
  slug: "rawang",
  kind: "town",
  name: { en: "Rawang", ms: "Rawang", zh: "万挠" },
  region: { en: "Selangor", ms: "Selangor", zh: "雪兰莪" },
  parent: { en: "Gombak", ms: "Gombak", zh: "鹅唛" },
  headline: {
    en: "Air-Cond Service in Rawang",
    ms: "Servis Aircond di Rawang",
    zh: "万挠空调服务",
  },
  summary: {
    en: "A rail town that became a commuter town, with old shophouses in the centre and new high-rises on the edge of the limestone hills.",
    ms: "Bandar keretapi yang menjadi bandar penumpang, dengan rumah kedai lama di tengah dan bangunan tinggi baharu di pinggir bukit batu kapur.",
    zh: "一个从铁路镇变成通勤镇的地方 —— 镇中心是老店屋，石灰岩丘陵边上全是新高层。",
  },
  intro: {
    en: [
      "Rawang's centre still looks like what it was: a railway town strung along Jalan Welman and Jalan Maxwell, with two-storey shophouses whose air-cond units were added long after the buildings were finished. Those installations are improvised — corbels drilled into a hundred-year-old wall, brackets cantilevered over a back lane, drain hoses running down a shared wall onto a neighbour's awning.",
      "Around that centre, the new high-rises toward Bandar Country Homes and the Rawang nodes along the North–South Expressway serve a population that commutes to Kuala Lumpur every day. Those buildings have the opposite set of issues: sealed envelopes, no cross-ventilation, and a centralised management structure that controls when a technician can enter. A unit that fails mid-week waits for the following week's work window.",
      "There is also a genuine maintenance culture problem in the shophouse stock. Many of these units are in rented premises where the tenancy agreement is silent on air-cond servicing, so nothing is done until the unit stops. We see condenser coils in Rawang that are physically blocked with a decade of grease and dust — and surprisingly often, the fix is still a deep clean rather than a replacement.",
    ],
    ms: [
      "Pusat Rawang masih kelihatan seperti asalnya: bandar keretapi yang terbentang sepanjang Jalan Welman dan Jalan Maxwell, dengan rumah kedai dua tingkat yang unit aircondnya ditambah lama selepas bangunan siap. Pemasangan itu bersifat improvisasi — korbal digerudi ke dinding berusia seratus tahun, braket terjulur di atas lorong belakang, hos saliran menuruni dinding kongsi ke awning jiran.",
      "Di sekeliling pusat itu, bangunan tinggi baharu menghadap Bandar Country Homes dan nod Rawang sepanjang Lebuhraya Utara–Selatan melayani penduduk yang berulang-alik ke Kuala Lumpur setiap hari. Bangunan itu mempunyai set isu bertentangan: sampul tertutup, tiada pengudaraan silang, dan struktur pengurusan berpusat yang mengawal bila juruteknik boleh masuk. Unit yang gagal pertengahan minggu menunggu tetingkap kerja minggu berikutnya.",
      "Terdapat juga masalah budaya penyelenggaraan yang tulen dalam stok rumah kedai. Banyak unit ini dalam premis sewa di mana perjanjian penyewaan tidak menyebut tentang servis aircond, jadi tiada apa dilakukan sehingga unit berhenti. Kami melihat gegelung kondenser di Rawang yang tersumbat secara fizikal oleh sedekad gris dan habuk — dan cukup kerap, pembaikannya masih cucian mendalam dan bukan penggantian.",
    ],
    zh: [
      "万挠镇中心还是它本来的样子：一个沿 Jalan Welman 和 Jalan Maxwell 铺开的铁路镇，两层店屋的空调都是房子盖好很久以后才加的。那些安装是临时凑出来的 —— 在百年老墙上打孔装托架、后巷上方悬挑的支架、排水软管顺着共用墙流到邻居的雨棚上。",
      "围绕这个中心，往 Bandar Country Homes 方向和南北大道沿线的新高层，服务的是每天通勤吉隆坡的人口。那些楼的问题正好相反：密闭外壳、没有对流通风，加上一套集中管理结构，决定技师什么时候能进来。周三坏掉的机，要等下周那个施工窗口。",
      "店屋存量里还有一个真实的保养文化问题。很多单位是租来的，租约对空调保养只字不提，于是什么都不做，直到机器停掉。在万挠我们见过被十年的油垢和灰尘物理性堵死的冷凝器盘管 —— 而且相当常见的是，解法仍然是一次深洗，不是换新。",
    ],
  },
  buildings: {
    en: [
      "Two-storey heritage shophouses along Jalan Welman with improvised wall brackets",
      "Newer high-rise apartments toward Bandar Country Homes and Rawang Perdana",
      "Railway-era quarters and single-storey houses behind the town centre",
      "Industrial lots and factories along the Rawang industrial corridor",
      "Terraces in Taman Bersatu and Taman Rawang Perdana with original pipe runs",
    ],
    ms: [
      "Rumah kedai warisan dua tingkat sepanjang Jalan Welman dengan braket dinding improvisasi",
      "Apartmen tinggi baharu menghadap Bandar Country Homes dan Rawang Perdana",
      "Kuarters era keretapi dan rumah setingkat di belakang pusat bandar",
      "Lot perindustrian dan kilang sepanjang koridor industri Rawang",
      "Teres di Taman Bersatu dan Taman Rawang Perdana dengan laluan paip asal",
    ],
    zh: [
      "Jalan Welman 沿线的两层历史店屋，支架多为临时加装",
      "往 Bandar Country Homes、Rawang Perdana 方向的新高层公寓",
      "镇中心背后的铁路时代宿舍与单层屋",
      "万挠工业走廊的工业地段与工厂",
      "Taman Bersatu、Taman Rawang Perdana 的排屋，管路多为原装",
    ],
  },
  localIssues: {
    en: [
      {
        title: "Brackets fixed to walls that were never designed for the load",
        body: "In the heritage shophouses the outdoor unit is often hung on a bracket bolted into old brick with a shallow fixing. Vibration loosens it over years, and the failure is sudden and dangerous. We check fixings and will recommend a proper frame rather than re-tightening what is there.",
      },
      {
        title: "Condensers blocked solid with kitchen grease",
        body: "Shophouse units above food premises pull cooking vapour into the condenser. Over years it combines with dust into a hard layer that only a solvent fin cleaner removes. Replacing the unit without fixing the source means the replacement blocks up the same way.",
      },
      {
        title: "Servicing nobody is contractually responsible for",
        body: "In rented shophouses the tenancy agreement usually says nothing about air-cond maintenance, so the landlord assumes the tenant will and the tenant assumes the reverse. The unit is the one that pays. A written service schedule in the tenancy is cheaper than any repair.",
      },
    ],
    ms: [
      {
        title: "Braket dipasang pada dinding yang tidak direka untuk beban itu",
        body: "Dalam rumah kedai warisan, unit luaran sering digantung pada braket yang dibolkan ke bata lama dengan pengikat cetek. Getaran melonggarkannya selama bertahun-tahun, dan kegagalannya tiba-tiba serta berbahaya. Kami memeriksa pengikat dan akan mengesyorkan rangka yang betul daripada mengetatkan semula apa yang ada.",
      },
      {
        title: "Kondenser tersumbat padu oleh gris dapur",
        body: "Unit rumah kedai di atas premis makanan menarik wap masakan ke dalam kondenser. Selama bertahun-tahun ia bergabung dengan habuk menjadi lapisan keras yang hanya pencuci sirip berpelarut boleh tanggalkan. Menggantikan unit tanpa membaiki puncanya bermakna pengganti akan tersumbat dengan cara yang sama.",
      },
      {
        title: "Servis yang tiada siapa bertanggungjawab dari segi kontrak",
        body: "Dalam rumah kedai sewa, perjanjian penyewaan biasanya tidak menyebut tentang penyelenggaraan aircond, jadi tuan rumah menganggap penyewa akan buat dan penyewa menganggap sebaliknya. Unit itulah yang menanggung. Jadual servis bertulis dalam perjanjian sewa lebih murah daripada apa-apa pembaikan.",
      },
    ],
    zh: [
      {
        title: "支架钉在本来就不承这个重量的墙上",
        body: "历史店屋的室外机常常挂在一个用浅埋件打进老砖墙的托架上。年复一年的振动把它弄松，而失效是突然的、也是危险的。我们查固定件，会建议换正规框架，而不是把现有的再拧一遍。",
      },
      {
        title: "冷凝器被厨房油垢堵成一块",
        body: "餐饮店楼上的店屋机组，把油烟吸进冷凝器。多年下来它和灰尘合成一层硬壳，只有溶剂型的翅片清洗剂能去掉。不解决来源就换新机，替换的那台会用同样的方式堵上。",
      },
      {
        title: "合同里没人负责的保养",
        body: "租来的店屋，租约通常对空调保养一字不提，于是房东以为租客会做，租客以为房东会做。付账的是那台机器。在租约里写一条保养排期，比任何一次维修都便宜。",
      },
    ],
  },
  access: {
    en: [
      "Narrow back lanes behind Jalan Welman: we confirm vehicle width before dispatch",
      "High-rise management offices here operate fixed work windows — book a week ahead",
      "Some shophouse units require a neighbour's permission for rear access",
      "Industrial premises require a permit-to-work and a safety briefing before entry",
    ],
    ms: [
      "Lorong belakang sempit di belakang Jalan Welman: kami sahkan lebar kenderaan sebelum dihantar",
      "Pejabat pengurusan bangunan tinggi di sini beroperasi mengikut tetingkap kerja tetap — tempah seminggu lebih awal",
      "Sesetengah unit rumah kedai memerlukan kebenaran jiran untuk akses belakang",
      "Premis perindustrian memerlukan permit kerja dan taklimat keselamatan sebelum masuk",
    ],
    zh: [
      "Jalan Welman 后巷很窄：派车前我们要确认车辆宽度",
      "这里的高层管理处按固定施工窗口作业 —— 要提前一周预约",
      "部分店屋单位，后门进出需邻居同意",
      "工业场地进入前需要作业许可与安全交底",
    ],
  },
  nearby: ["selayang", "batu-caves", "kepong", "rawang", "setapak"],
  postcodes: ["48000", "48010", "48200"],
  confirmed: true,
  faqs: {
    en: [
      {
        question: "A twenty-year-old unit in an old shophouse — repair or replace?",
        answer: "We price both before touching it. If the compressor is sound and the parts still exist, a repair buys another few years cheaply; if the coil is holed or the board is obsolete, replacement is the only honest answer and we will not dress up a repair to look cheaper.",
      },
      {
        question: "The new high-rises sit under limestone hills. Does that matter for the air-cond?",
        answer: "It does. Limestone dust is alkaline and cakes onto the condenser instead of blowing through, and a garden hose does not shift it. In the first two years out here the outdoor coil wants a proper rinse every four months.",
      },
    ],
    ms: [
      {
        question: "Unit dua puluh tahun di kedai lama — baiki atau ganti?",
        answer: "Kami hargakan kedua-duanya sebelum menyentuhnya. Jika kompressor sihat dan alat ganti masih ada, pembaikan membeli beberapa tahun lagi dengan murah; jika gegelung berlubang atau papan sudah usang, penggantian ialah satu-satunya jawapan jujur dan kami tidak akan mencantikkan pembaikan supaya nampak lebih murah.",
      },
      {
        question: "Menara baharu terletak di bawah bukit batu kapur. Adakah ia menjejaskan aircond?",
        answer: "Ya. Habuk batu kapur bersifat alkali dan memadat pada kondenser dan bukan bertiup keluar, dan hos taman tidak menghilangkannya. Dalam dua tahun pertama di sini, gegelung luar perlu dibilas betul setiap empat bulan.",
      },
    ],
    zh: [
      {
        question: "老店屋里二十年的机器，修还是换？",
        answer: "我们会先两边报价再动手。压缩机还健康、零件还找得到，修一次可以便宜地再撑几年；盘管穿了或电板停产，换新就是唯一诚实的答案，也不会把修理包装成更便宜。",
      },
      {
        question: "新大楼建在石灰岩山下，对空调有影响吗？",
        answer: "有。石灰粉尘带碱性，会结在冷凝器上而不是被吹走，花园水管也冲不掉。在这边，室外盘管头两年最好每四个月正经冲一次。",
      },
    ],
  },
};

export const kualaSelangor: AreaContent = {
  slug: "kuala-selangor",
  kind: "town",
  name: { en: "Kuala Selangor", ms: "Kuala Selangor", zh: "瓜拉雪兰莪" },
  region: { en: "Selangor", ms: "Selangor", zh: "雪兰莪" },
  parent: { en: "Kuala Selangor", ms: "Kuala Selangor", zh: "瓜拉雪兰莪" },
  headline: {
    en: "Air-Cond Service in Kuala Selangor",
    ms: "Servis Aircond di Kuala Selangor",
    zh: "瓜拉雪兰莪空调服务",
  },
  summary: {
    en: "Coastal salt air fifty kilometres from the city — the corrosion here is not the same problem as dust in Kuala Lumpur, and it needs a different answer.",
    ms: "Udara masin pesisir lima puluh kilometer dari bandar — kakisan di sini bukan masalah sama seperti habuk di Kuala Lumpur, dan ia memerlukan jawapan berbeza.",
    zh: "离城五十公里的海边盐雾 —— 这里的腐蚀跟吉隆坡的灰尘不是同一个问题，解法也不同。",
  },
  intro: {
    en: [
      "Kuala Selangor is at the edge of the Klang Valley's coverage and it is genuinely different to work in. Salt air carries chloride onto every exposed metal surface, and an outdoor unit here will show fin corrosion in three years that a unit in Shah Alam would not show in ten. That does not mean the units fail faster in every way — but it does mean the failure modes are different, and a technician who only knows city work will misdiagnose them.",
      "The building stock is low-rise and spread out: single-storey village houses, two-storey shophouses around the town centre and along Jalan Besar, fishing-village houses toward the river mouth, and a growing number of homestays serving visitors to the firefly colonies at Kampung Kuantan and Bukit Melawati. Homestays run their units hard for short periods and then leave them idle, which is hard on a machine.",
      "Distance is the practical constraint. A call-out here is a half-day commitment, so we batch visits and we say so honestly at booking rather than promising a same-day slot we cannot hold. For homestay operators we offer a fixed pre-season check instead, which is the service that actually prevents the complaint.",
    ],
    ms: [
      "Kuala Selangor berada di pinggir liputan Lembah Klang dan ia benar-benar berbeza untuk dikerjakan. Udara masin membawa klorida ke setiap permukaan logam yang terdedah, dan unit luaran di sini akan menunjukkan kakisan sirip dalam tiga tahun yang unit di Shah Alam tidak akan tunjukkan dalam sepuluh. Itu tidak bermakna unit gagal lebih cepat dalam semua hal — tetapi ia bermakna mod kegagalannya berbeza, dan juruteknik yang hanya tahu kerja bandar akan salah mendiagnosisnya.",
      "Stok bangunan rendah dan tersebar: rumah kampung setingkat, rumah kedai dua tingkat di sekitar pusat bandar dan sepanjang Jalan Besar, rumah kampung nelayan menghadap muara sungai, dan semakin banyak homestay yang melayani pelawat ke koloni kelip-kelip di Kampung Kuantan dan Bukit Melawati. Homestay menjalankan unit mereka dengan keras untuk tempoh singkat dan kemudian membiarkannya terbiar, yang menyeksa mesin.",
      "Jarak ialah kekangan praktikal. Lawatan di sini ialah komitmen separuh hari, jadi kami mengelompokkan lawatan dan kami menyatakannya dengan jujur semasa tempahan daripada menjanjikan slot hari yang sama yang tidak dapat kami pegang. Untuk pengusaha homestay kami menawarkan pemeriksaan pra-musim tetap, iaitu perkhidmatan yang benar-benar menghalang aduan.",
    ],
    zh: [
      "瓜拉雪兰莪在巴生谷覆盖范围的边缘上，在这里干活确实不一样。盐雾把氯化物带到每一处裸露的金属面上，这里的一台室外机三年就能看到翅片腐蚀，同样一台放在莎阿南十年都不会有。这不代表它在所有方面都坏得更快 —— 但失效模式不同，而只懂城市活的技师会误判。",
      "建筑存量是低层、分散的：单层村屋、镇中心与 Jalan Besar 沿线的两层店屋、河口方向的渔村房子，还有越来越多服务 Kampung Kuantan 萤火虫和 Bukit Melawati 游客的民宿。民宿是短时间高强度地跑，然后又长期闲置 —— 这对机器最不友好。",
      "距离是实际约束。这里一次上门就是半天的承诺，所以我们把拜访凑在一起，并且在预约时就老实说清楚，而不是承诺一个我们守不住的当天时段。对民宿业主，我们提供固定的开季前检查 —— 那才是真正能防住投诉的服务。",
    ],
  },
  buildings: {
    en: [
      "Single-storey village houses with window units in timber or brick walls",
      "Two-storey shophouses along Jalan Besar with wall-mounted units on the frontage",
      "Homestays and guesthouses toward Kampung Kuantan and Bukit Melawati",
      "Fishing-village houses near the river mouth with heavy salt exposure",
      "Small resort and chalet buildings with intermittent occupancy",
    ],
    ms: [
      "Rumah kampung setingkat dengan unit tingkap pada dinding kayu atau bata",
      "Rumah kedai dua tingkat sepanjang Jalan Besar dengan unit dinding di hadapan",
      "Homestay dan rumah tetamu menghadap Kampung Kuantan dan Bukit Melawati",
      "Rumah kampung nelayan berhampiran muara sungai dengan pendedahan garam tinggi",
      "Bangunan resort kecil dan chalet dengan penghunian berselang",
    ],
    zh: [
      "单层村屋，窗机装在木墙或砖墙上",
      "Jalan Besar 沿线的两层店屋，正立面装壁挂机",
      "往 Kampung Kuantan、Bukit Melawati 方向的民宿与客栈",
      "河口附近的渔村房子，盐雾暴露很重",
      "小型度假村与木屋，入住为间歇式",
    ],
  },
  localIssues: {
    en: [
      {
        title: "Salt-air corrosion on condenser and casing",
        body: "Chloride from sea air attacks the aluminium fins and the painted casing. Fins go brittle and crumble at the edges, and the first symptom is a slow loss of capacity rather than a failure. A protective coil coating at installation roughly doubles the life of a unit here.",
      },
      {
        title: "Homestay units that sit idle between guests",
        body: "An idle unit in humid, salty air corrodes internally faster than one in daily use, and the first run after a gap often brings a smell and a blocked drain. A pre-season check with a drain flush costs a fraction of an emergency call during a fully booked weekend.",
      },
      {
        title: "Voltage drop at the end of long rural supplies",
        body: "Some houses at the end of a rural run see significant voltage sag, especially when several units start together. Compressors trip and restart, and the pattern is misread as a failing compressor. It needs measuring at the unit, not at the meter.",
      },
    ],
    ms: [
      {
        title: "Kakisan udara masin pada kondenser dan selongsong",
        body: "Klorida daripada udara laut menyerang sirip aluminium dan selongsong bercat. Sirip menjadi rapuh dan hancur di tepinya, dan simptom pertama ialah kehilangan kapasiti perlahan dan bukan kegagalan. Salutan gegelung pelindung semasa pemasangan secara kasarnya menggandakan hayat unit di sini.",
      },
      {
        title: "Unit homestay yang terbiar antara tetamu",
        body: "Unit terbiar dalam udara lembap dan masin terkakis dalaman lebih cepat daripada yang digunakan setiap hari, dan larian pertama selepas jeda sering membawa bau dan saliran tersumbat. Pemeriksaan pra-musim dengan pembilasan saliran berharga sebahagian kecil daripada panggilan kecemasan pada hujung minggu yang penuh tempahan.",
      },
      {
        title: "Kejatuhan voltan di hujung bekalan luar bandar yang panjang",
        body: "Sesetengah rumah di hujung laluan luar bandar mengalami penurunan voltan ketara, terutamanya apabila beberapa unit bermula serentak. Kompressor trip dan bermula semula, dan coraknya disalahtafsir sebagai kompressor yang rosak. Ia perlu diukur pada unit, bukan pada meter.",
      },
    ],
    zh: [
      {
        title: "盐雾腐蚀冷凝器和外壳",
        body: "海风里的氯化物攻击铝翅片和喷漆外壳。翅片变脆、边缘开始掉渣，第一个症状是慢慢掉制冷量而不是直接罢工。安装时做一层盘管保护涂层，在这里大约能把机器寿命翻倍。",
      },
      {
        title: "客人之间一直闲置的民宿机组",
        body: "在潮湿含盐的空气里，闲置的机组内部腐蚀得比天天用的更快，而隔一段时间第一次开机常常带着味道和堵住的排水。做一次含冲排水的开季前检查，价钱只是满房周末叫一次急修的一小部分。",
      },
      {
        title: "乡下长线路末端的电压跌落",
        body: "有些位于乡间线路末端的房子，电压跌落很明显，尤其是几台机同时启动时。压缩机跳掉又重来，而这个模式常被误读成压缩机坏了。它要在机组端量，不是电表端。",
      },
    ],
  },
  access: {
    en: [
      "Half-day commitment: we batch visits and confirm a window rather than an exact hour",
      "Coastal roads can flood at high tide in the wet season; we check before travelling",
      "Homestay keys are usually held by a caretaker — confirm the contact before the visit",
      "Rural supply points may be outdoors and exposed; we bring our own RCD protection",
    ],
    ms: [
      "Komitmen separuh hari: kami mengelompokkan lawatan dan mengesahkan tetingkap dan bukan jam tepat",
      "Jalan pesisir boleh banjir semasa air pasang dalam musim hujan; kami memeriksa sebelum bertolak",
      "Kunci homestay biasanya dipegang penjaga — sahkan kenalan sebelum lawatan",
      "Titik bekalan luar bandar mungkin di luar dan terdedah; kami membawa perlindungan RCD sendiri",
    ],
    zh: [
      "半天制：我们把拜访凑在一起，确认的是时间窗而不是具体钟点",
      "雨季涨潮时海岸道路会淹；出发前我们会先查",
      "民宿钥匙通常在管理员手上 —— 上门前先确认联系人",
      "乡间电源点可能在室外、裸露；我们自带漏电保护",
    ],
  },
  nearby: ["setia-alam", "klang", "shah-alam", "banting", "rawang"],
  postcodes: ["45000", "45800"],
  confirmed: true,
  faqs: {
    en: [
      {
        question: "Do you actually travel out to Kuala Selangor?",
        answer: "Yes, on scheduled trips. Travel for the areas we publish is inside the written quote, so the figure you agree is the figure you pay; what we cannot promise out here is a next-morning slot.",
      },
      {
        question: "Salt air has eaten through the fan guard. Replace it or coat it?",
        answer: "Replace the guard and treat the coil. A guard is a cheap part; a fan motor that seizes because the guard let salt into the bearing is not. We check the bearing and the terminal cover on the same visit.",
      },
    ],
    ms: [
      {
        question: "Adakah anda benar-benar ke Kuala Selangor?",
        answer: "Ya, pada lawatan berjadual. Perjalanan bagi kawasan yang kami terbitkan termasuk dalam sebut harga bertulis, jadi angka yang dipersetujui ialah angka yang dibayar; yang kami tidak janjikan di sini ialah slot esok pagi.",
      },
      {
        question: "Udara masin telah memakan pelindung kipas. Ganti atau salut?",
        answer: "Ganti pelindung dan rawat gegelung. Pelindung ialah alat murah; motor kipas yang tersekat kerana garam masuk ke galas bukan murah. Kami periksa galas dan penutup terminal dalam lawatan yang sama.",
      },
    ],
    zh: [
      {
        question: "你们真的会跑到瓜拉雪兰莪吗？",
        answer: "会，按排定行程前往。已公布区域的交通费含在书面报价里，谈定的金额就是实付金额；这里不能承诺的是隔天早上的时段。",
      },
      {
        question: "盐气已经把风扇网罩吃穿了，该换还是该做涂层？",
        answer: "换网罩，并处理盘管。网罩是便宜件；盐分进了轴承把风扇马达咬死，那就不便宜了。同一次上门我们会一并检查轴承和接线盖。",
      },
    ],
  },
};

export const banting: AreaContent = {
  slug: "banting",
  kind: "town",
  name: { en: "Banting", ms: "Banting", zh: "万津" },
  region: { en: "Selangor", ms: "Selangor", zh: "雪兰莪" },
  parent: { en: "Kuala Langat", ms: "Kuala Langat", zh: "瓜拉冷岳" },
  headline: {
    en: "Air-Cond Service in Banting",
    ms: "Servis Aircond di Banting",
    zh: "万津空调服务",
  },
  summary: {
    en: "Coastal Kuala Langat: oil-palm estates, a growing commuter population toward Putrajaya, and salt air that quietly eats outdoor units.",
    ms: "Kuala Langat pesisir: estet kelapa sawit, penduduk penumpang yang bertambah menghadap Putrajaya, dan udara masin yang senyap memakan unit luaran.",
    zh: "瓜拉冷岳沿海：油棕园、往布城方向增长的通勤人口，以及悄悄啃掉室外机的盐雾。",
  },
  intro: {
    en: [
      "Banting sits between the coast and the oil-palm belt, and its air-cond work splits along that line. West of town, toward Morib and the river mouth, the air is salty and the buildings are older and lower — village houses, fishing premises, and small resorts. East and north toward Bandar Saujana Putra and the Putrajaya link, the housing is new, gated and full of young families commuting into the administrative capital.",
      "The newer estates produce the same class of problem we see in every new township: installations that were rushed, pipe runs that were never charged for, and no commissioning record. The difference here is that the commuter schedule makes it hard to get anyone home during a weekday, so a failing unit tends to be reported late and fixed in a Saturday rush.",
      "The coastal part produces the corrosion. Aluminium fins on an outdoor unit near the coast pit and crumble, and the fan motor's bearing goes before its winding. If you are within a few kilometres of the water, an annual fin clean and a protective coating will save you a replacement; without it, three to five years is a realistic life for a cheap unit.",
    ],
    ms: [
      "Banting terletak antara pesisir dan jalur kelapa sawit, dan kerja aircondnya terbelah mengikut garis itu. Di barat bandar, menghadap Morib dan muara sungai, udaranya masin dan bangunannya lebih lama serta lebih rendah — rumah kampung, premis nelayan, dan resort kecil. Di timur dan utara menghadap Bandar Saujana Putra dan pautan Putrajaya, perumahannya baharu, berpagar dan penuh keluarga muda yang berulang-alik ke ibu kota pentadbiran.",
      "Estet baharu menghasilkan kelas masalah yang sama seperti yang kami lihat di setiap bandar baharu: pemasangan yang tergesa-gesa, laluan paip yang tidak pernah dicas, dan tiada rekod pentauliahan. Bezanya di sini ialah jadual penumpang menyukarkan sesiapa berada di rumah pada hari bekerja, jadi unit yang rosak cenderung dilaporkan lewat dan dibaiki dalam kesibukan Sabtu.",
      "Bahagian pesisir menghasilkan kakisan. Sirip aluminium pada unit luaran berhampiran pantai berlubang dan hancur, dan bearing motor kipas gagal sebelum belitannya. Jika anda berada dalam beberapa kilometer dari air, pembersihan sirip tahunan dan salutan pelindung akan menjimatkan kos penggantian; tanpanya, tiga hingga lima tahun ialah hayat realistik untuk unit murah.",
    ],
    zh: [
      "万津夹在海岸和油棕带之间，它的空调活也顺着这条线分成两半。镇子西边往 Morib 和河口方向，空气是咸的，建筑更老更低 —— 村屋、渔棚、小度假村。东边和北边往 Bandar Saujana Putra 和布城连线的，房子是新的、围篱的，住满了往行政首都通勤的年轻家庭。",
      "新住宅区制造的是我们在每个新城镇都见到的那一类问题：赶出来的安装、从来没补过冷媒的超长管路、没有调试记录。这里的不同在于通勤作息 —— 工作日家里很难有人，所以坏掉的机组往往报得很晚，然后挤在周六一起修。",
      "沿海那一半制造腐蚀。海边的室外机铝翅片会点蚀、会掉渣，风扇电机的轴承比绕组先坏。如果您离水只有几公里，一年一次翅片清洗加一层保护涂层能省下一次换机；不做的话，一台便宜机组用三到五年是现实寿命。",
    ],
  },
  buildings: {
    en: [
      "New gated terraces in Bandar Saujana Putra and the Banting growth corridor",
      "Village houses and fishing premises toward Morib and the river mouth",
      "Two-storey shophouses in the town centre along Jalan Banting",
      "Oil-palm estate housing and smallholdings with occasional-use units",
      "Budget resorts and homestays on the coastal stretch",
    ],
    ms: [
      "Teres berpagar baharu di Bandar Saujana Putra dan koridor pertumbuhan Banting",
      "Rumah kampung dan premis nelayan menghadap Morib dan muara sungai",
      "Rumah kedai dua tingkat di pusat bandar sepanjang Jalan Banting",
      "Perumahan estet kelapa sawit dan ladang kecil dengan unit kegunaan berselang",
      "Resort bajet dan homestay di jaluran pesisir",
    ],
    zh: [
      "Bandar Saujana Putra 与万津发展走廊的新围篱排屋",
      "往 Morib 与河口方向的村屋和渔棚",
      "镇中心 Jalan Banting 沿线的两层店屋",
      "油棕园宿舍与小农地，机组为间歇使用",
      "沿海一带的平价度假村与民宿",
    ],
  },
  localIssues: {
    en: [
      {
        title: "Pitted and crumbling condenser fins",
        body: "Within a few kilometres of the coast, aluminium fins pit from chloride exposure and crumble at the edges. Capacity drops gradually and nobody connects it to corrosion. A fin comb, a clean and a protective coating is the intervention — once the fins are gone, only replacement helps.",
      },
      {
        title: "Weekend-only access for commuter households",
        body: "Most of the new estates empty out on weekday mornings. We hold Saturday slots for these addresses and confirm the window in writing, because a failed unit reported on Wednesday and fixed on Saturday is a week of discomfort nobody budgeted for.",
      },
      {
        title: "Backup generators and unstable estate supply",
        body: "Some estate and smallholding premises run gen-sets during outages, and the changeover is hard on compressors and inverter boards. If your unit fails after an outage, the supply event is part of the diagnosis, not a coincidence.",
      },
    ],
    ms: [
      {
        title: "Sirip kondenser berlubang dan hancur",
        body: "Dalam beberapa kilometer dari pantai, sirip aluminium berlubang akibat pendedahan klorida dan hancur di tepinya. Kapasiti menurun beransur-ansur dan tiada siapa mengaitkannya dengan kakisan. Sikat sirip, cucian dan salutan pelindung ialah intervensinya — setelah sirip hilang, hanya penggantian membantu.",
      },
      {
        title: "Akses hujung minggu sahaja untuk isi rumah penumpang",
        body: "Kebanyakan estet baharu kosong pada pagi hari bekerja. Kami menyimpan slot Sabtu untuk alamat ini dan mengesahkan tetingkap secara bertulis, kerana unit gagal yang dilaporkan pada Rabu dan dibaiki pada Sabtu ialah seminggu ketidakselesaan yang tiada siapa bajetkan.",
      },
      {
        title: "Penjana sandaran dan bekalan estet yang tidak stabil",
        body: "Sesetengah premis estet dan ladang kecil menggunakan set penjana semasa gangguan, dan penukaran itu keras pada kompressor dan papan inverter. Jika unit anda gagal selepas gangguan, peristiwa bekalan itu sebahagian daripada diagnosis, bukan kebetulan.",
      },
    ],
    zh: [
      {
        title: "点蚀、掉渣的冷凝器翅片",
        body: "离海岸几公里之内，铝翅片会因氯化物点蚀、边缘掉渣。制冷量慢慢降，而没人把它跟腐蚀联系起来。梳翅片、清洗、加保护涂层才是干预 —— 翅片一旦没了，只有换机。",
      },
      {
        title: "通勤家庭只能周末开门",
        body: "新住宅区工作日上午基本没人。我们为这些地址留周六时段，并书面确认时间窗 —— 因为周三报修、周六才修的那台机，是一个没人预算过的、整整一周的不舒服。",
      },
      {
        title: "备用发电机与不稳定的园丘供电",
        body: "有些园丘和小农地场所在停电时用发电机组，切换过程对压缩机和变频板都很伤。如果您的机器在停电之后坏的，那次供电事件是诊断的一部分，不是巧合。",
      },
    ],
  },
  access: {
    en: [
      "Saturday slots held for commuter households; weekday visits need a key holder",
      "Coastal roads toward Morib flood in the wet season — we reschedule rather than attempt them",
      "Estate and smallholding premises need a gate contact and often a dogs-secured note",
      "Long travel from the Klang Valley core means we batch multiple units per trip",
    ],
    ms: [
      "Slot Sabtu disimpan untuk isi rumah penumpang; lawatan hari bekerja memerlukan pemegang kunci",
      "Jalan pesisir menghadap Morib banjir dalam musim hujan — kami menjadualkan semula daripada mencubanya",
      "Premis estet dan ladang kecil memerlukan kenalan pagar dan selalunya nota anjing dikawal",
      "Perjalanan jauh dari teras Lembah Klang bermakna kami mengelompokkan beberapa unit setiap perjalanan",
    ],
    zh: [
      "为通勤家庭保留周六时段；工作日上门需要有钥匙的人在场",
      "往 Morib 的海岸道路雨季会淹 —— 我们改期，不去硬闯",
      "园丘与小农地场所要有看门人联系方式，通常还要注明有狗",
      "离巴生谷核心车程远，所以一趟出门我们凑几台机一起做",
    ],
  },
  nearby: ["klang", "kuala-selangor", "putrajaya", "cyberjaya", "banting"],
  postcodes: ["42700", "42800"],
  confirmed: true,
  faqs: {
    en: [
      {
        question: "We are out past the oil palm, a long way from town. Is there a minimum charge?",
        answer: "No minimum beyond the job itself, but a single unit may wait for the next scheduled Banting day rather than getting a slot this week. Multi-unit and estate work is where a trip out here makes sense for both sides.",
      },
      {
        question: "What is the mix here — palm dust or salt?",
        answer: "Both. Palm dust is fibrous and blinds the condenser face; salt from the coast corrodes whatever is left. That combination means the outdoor coil matters as much as the indoor filter, and most people here only ever clean the indoor one.",
      },
    ],
    ms: [
      {
        question: "Kami jauh melepasi kelapa sawit, jauh dari bandar. Ada caj minimum?",
        answer: "Tiada minimum selain kerja itu sendiri, tetapi satu unit mungkin menunggu hari Banting berjadual seterusnya dan bukan mendapat slot minggu ini. Kerja berbilang unit dan estet ialah keadaan yang wajar untuk kedua-dua pihak.",
      },
      {
        question: "Apakah campuran di sini — habuk sawit atau garam?",
        answer: "Kedua-duanya. Habuk sawit berserat dan menutup muka kondenser; garam dari pantai menghakis apa yang tinggal. Gabungan itu bermakna gegelung luar sama penting dengan penapis dalaman, dan kebanyakan orang di sini hanya membersihkan yang dalam.",
      },
    ],
    zh: [
      {
        question: "我们住在油棕园后面，离市区很远，有最低消费吗？",
        answer: "除了工程本身没有最低收费，但单台机器可能要等下一趟万津的排定日期，而不是本周就有时段。多台或园区工程，才是这一趟对双方都划算的情况。",
      },
      {
        question: "这里是棕尘多还是盐分多？",
        answer: "两者都有。棕尘是纤维状的，会把冷凝器正面糊住；海边的盐再把剩下的部分腐蚀掉。这个组合意味着室外盘管和室内滤网一样重要，而这里多数人只清室内那一片。",
      },
    ],
  },
};

export const sepang: AreaContent = {
  slug: "sepang",
  kind: "town",
  name: { en: "Sepang", ms: "Sepang", zh: "雪邦" },
  region: { en: "Selangor", ms: "Selangor", zh: "雪兰莪" },
  parent: { en: "Sepang", ms: "Sepang", zh: "雪邦" },
  headline: {
    en: "Air-Cond Service in Sepang",
    ms: "Servis Aircond di Sepang",
    zh: "雪邦空调服务",
  },
  summary: {
    en: "Airport-adjacent housing, hotels on short cycles and a lot of new estates — where the air-cond has to work in a building that was empty last week.",
    ms: "Perumahan bersebelahan lapangan terbang, hotel dalam kitaran pendek dan banyak estet baharu — di mana aircond perlu berfungsi dalam bangunan yang kosong minggu lepas.",
    zh: "机场旁的住宅、短周期运转的酒店，以及大量新住宅区 —— 空调要在上周还没人的楼里开始工作。",
  },
  intro: {
    en: [
      "Sepang's economy is the airport, and its housing follows the airport workers. That produces a distinctive pattern: a very high proportion of units here are rented, occupied by shift workers who are asleep at odd hours, and therefore run at times nobody in a normal suburb runs an air-cond. A unit cooling a bedroom from eight in the morning until four in the afternoon has a different duty profile, and it collects condensate at a different rate.",
      "Around the airport there are also hotels, transit accommodation and crew rest facilities running cooling around the clock on a hard maintenance cycle. Those need scheduled servicing and per-unit records rather than reactive calls, and the cost of an unplanned failure is measured in rooms taken out of service.",
      "The residential side is newer than most of the Klang Valley and still growing — Salak Tinggi, Bandar Baru Salak Tinggi, Cyber Valley and the estates along Jalan Lapangan Terbang. New estates here share the township problem: quick installations, outdoor units in enclosed yards, and no one checking that the pipe run was charged correctly. We do a lot of second-opinion work on units under two years old.",
    ],
    ms: [
      "Ekonomi Sepang ialah lapangan terbang, dan perumahannya mengikut pekerja lapangan terbang. Itu menghasilkan corak tersendiri: perkadaran sangat tinggi unit di sini disewa, didiami pekerja syif yang tidur pada waktu ganjil, dan oleh itu beroperasi pada waktu yang tiada siapa di pinggir bandar biasa mengendalikan aircond. Unit yang menyejukkan bilik tidur dari pukul lapan pagi hingga empat petang mempunyai profil tugas berbeza, dan ia mengumpul kondensat pada kadar berbeza.",
      "Di sekitar lapangan terbang terdapat juga hotel, penginapan transit dan kemudahan rehat kru yang menjalankan penyejukan sepanjang masa pada kitaran penyelenggaraan yang keras. Itu memerlukan servis berjadual dan rekod setiap unit dan bukan panggilan reaktif, dan kos kegagalan tidak dirancang diukur dalam bilik yang terkeluar dari perkhidmatan.",
      "Sisi kediaman lebih baharu daripada kebanyakan Lembah Klang dan masih berkembang — Salak Tinggi, Bandar Baru Salak Tinggi, Cyber Valley dan estet sepanjang Jalan Lapangan Terbang. Estet baharu di sini berkongsi masalah bandar baharu: pemasangan pantas, unit luaran dalam halaman tertutup, dan tiada siapa memeriksa sama ada laluan paip dicas dengan betul. Kami banyak melakukan kerja pendapat kedua pada unit bawah dua tahun.",
    ],
    zh: [
      "雪邦的经济就是机场，它的住房跟着机场员工走。于是形成一种很特别的样子：这里租住比例极高，住的是轮班工人、在奇怪的时间睡觉，所以空调在正常郊区没人开的时段运转。一台从早上八点给卧室制冷到下午四点的机，占空比完全不同，积冷凝水的速率也不同。",
      "机场周边还有酒店、过境住宿和机组人员休息设施，24 小时制冷、保养周期很硬。那些需要排期保养和逐台记录，而不是坏了才叫；一次非计划停机的代价，是按「几间房退出销售」来算的。",
      "住宅那边比巴生谷大多数地方都新，而且还在长 —— Salak Tinggi、Bandar Baru Salak Tinggi、Cyber Valley 和 Jalan Lapangan Terbang 沿线的住宅区。这里的新区共享同一个城镇病：装得快、室外机塞在封闭后院、没人核对管路有没有按长度补冷媒。我们做很多「两年内新机」的第二意见。",
    ],
  },
  buildings: {
    en: [
      "New link houses and cluster homes in Salak Tinggi and Cyber Valley",
      "Airport-adjacent hotels, transit hotels and crew accommodation on 24-hour cycles",
      "Shift-worker rental houses with daytime cooling demand",
      "Low-rise shophouses in Bandar Baru Salak Tinggi",
      "Warehouse and logistics buildings along the airport cargo corridor",
    ],
    ms: [
      "Rumah berangkai dan rumah kluster baharu di Salak Tinggi dan Cyber Valley",
      "Hotel bersebelahan lapangan terbang, hotel transit dan penginapan kru pada kitaran 24 jam",
      "Rumah sewa pekerja syif dengan permintaan penyejukan siang hari",
      "Rumah kedai rendah di Bandar Baru Salak Tinggi",
      "Bangunan gudang dan logistik sepanjang koridor kargo lapangan terbang",
    ],
    zh: [
      "Salak Tinggi、Cyber Valley 的新连栋屋与围篱式住宅",
      "机场旁的酒店、过境旅馆与机组住宿，24 小时运转",
      "轮班工人的出租屋，白天也需要制冷",
      "Bandar Baru Salak Tinggi 的低层店屋",
      "机场货运走廊沿线的仓库与物流建筑",
    ],
  },
  localIssues: {
    en: [
      {
        title: "Daytime duty cycles nobody designed for",
        body: "Shift workers sleep in the day, so the unit runs through the hottest hours at full load and then sits idle overnight. That is the opposite of a normal household profile and it loads the compressor harder. Sizing and servicing advice for these houses is different, and we say so.",
      },
      {
        title: "Hotel units with no per-room service record",
        body: "In airport hotels a single failed unit takes a room out of inventory. A per-unit record with temperatures and pressures turns 'it broke' into a planned replacement before it breaks. We supply that record as standard on commercial work here.",
      },
      {
        title: "New estates with uncharged long pipe runs",
        body: "Large new houses on these estates often exceed the manufacturer's pre-charged pipe length, and the additional refrigerant is frequently skipped. The unit cools adequately in mild weather and disappoints in a heatwave — which is exactly when the complaint arrives.",
      },
    ],
    ms: [
      {
        title: "Kitaran tugas siang hari yang tiada siapa reka",
        body: "Pekerja syif tidur pada siang hari, jadi unit berjalan melalui jam paling panas pada beban penuh dan kemudian terbiar sepanjang malam. Itu bertentangan dengan profil isi rumah biasa dan ia membebankan kompressor dengan lebih keras. Nasihat saiz dan servis untuk rumah ini berbeza, dan kami menyatakannya.",
      },
      {
        title: "Unit hotel tanpa rekod servis setiap bilik",
        body: "Dalam hotel lapangan terbang, satu unit gagal mengeluarkan satu bilik daripada inventori. Rekod setiap unit dengan suhu dan tekanan menukar 'ia rosak' kepada penggantian terancang sebelum ia rosak. Kami membekalkan rekod itu sebagai standard pada kerja komersial di sini.",
      },
      {
        title: "Estet baharu dengan laluan paip panjang tanpa cas",
        body: "Rumah baharu yang besar di estet ini sering melebihi panjang paip pra-cas pengeluar, dan refrigeran tambahan sering dilangkau. Unit menyejuk dengan memadai dalam cuaca sederhana dan mengecewakan dalam gelombang panas — iaitu tepat ketika aduan tiba.",
      },
    ],
    zh: [
      {
        title: "没人设计过的白天占空比",
        body: "轮班工人白天睡觉，所以机器在最热的几个钟头满负荷跑，然后整夜闲置。这跟普通家庭的曲线正好相反，对压缩机更狠。这些房子的匹数建议和保养建议都不一样，我们会说明。",
      },
      {
        title: "没有逐房保养记录的酒店机组",
        body: "在机场酒店，一台机坏了就是一间房退出销售。一份含温度和压力的逐台记录，把「它坏了」变成「在它坏之前有计划地换掉」。在这里的商业工程，我们把这份记录作为标配提交。",
      },
      {
        title: "新住宅区里没补冷媒的超长管路",
        body: "这些区的大房子常常超过厂家预充注的管路长度，而那点追加冷媒经常被跳过。天气温和时它凉得还行，一到热浪就不行 —— 而投诉正好在那时到来。",
      },
    ],
  },
  access: {
    en: [
      "Hotel and crew accommodation work is scheduled in low-occupancy windows and documented per room",
      "Airport-adjacent sites may require security clearance and escorted access",
      "New estates are gated with guard-house registration",
      "Shift-worker households need a key holder who is awake — we agree the time in writing",
    ],
    ms: [
      "Kerja hotel dan penginapan kru dijadualkan dalam tetingkap penghunian rendah dan didokumenkan setiap bilik",
      "Lokasi bersebelahan lapangan terbang mungkin memerlukan pelepasan keselamatan dan akses beriringan",
      "Estet baharu berpagar dengan pendaftaran rumah pengawal",
      "Isi rumah pekerja syif memerlukan pemegang kunci yang terjaga — kami bersetuju masanya secara bertulis",
    ],
    zh: [
      "酒店与机组住宿的工程排在低入住窗口，并按房间逐间记录",
      "机场旁的场地可能需要安全审查与陪同进出",
      "新住宅区是围篱的，要保安亭登记",
      "轮班工人的家需要一个醒着的钥匙持有人 —— 时间我们书面约定",
    ],
  },
  nearby: ["cyberjaya", "putrajaya", "bangi", "kajang", "sepang"],
  postcodes: ["43900", "64000"],
  confirmed: true,
  faqs: {
    en: [
      {
        question: "Hotel rooms turn over every three days. Can you work between check-outs?",
        answer: "Yes, in the 11am to 3pm gap, one floor at a time, with rooms back in service the same afternoon. We agree the floor order with the housekeeping supervisor the day before so nobody is locked out of a room that is already sold.",
      },
      {
        question: "A new estate where the unit ran during renovation — wash or ordinary service?",
        answer: "Wash. Plaster and cement dust pack the blower wheel and the coil face, and an ordinary service pushes that dust deeper instead of removing it. It is the most common avoidable fault we see in new housing.",
      },
    ],
    ms: [
      {
        question: "Bilik hotel bertukar setiap tiga hari. Boleh bekerja antara check-out?",
        answer: "Boleh, dalam jurang 11 pagi hingga 3 petang, satu tingkat pada satu masa, dan bilik kembali beroperasi pada petang yang sama. Kami bersetuju urutan tingkat dengan penyelia housekeeping sehari lebih awal supaya tiada bilik yang sudah terjual terkunci.",
      },
      {
        question: "Taman baharu di mana unit beroperasi semasa pengubahsuaian — cuci atau servis biasa?",
        answer: "Cuci. Habuk plaster dan simen memadat dalam roda blower dan muka gegelung, dan servis biasa menolak habuk itu lebih dalam dan bukan mengeluarkannya. Ia kerosakan paling biasa yang boleh dielakkan dalam perumahan baharu.",
      },
    ],
    zh: [
      {
        question: "酒店房间三天一换客，能在退房与入住之间施工吗？",
        answer: "可以，利用上午 11 点到下午 3 点这段，一层一层做，房间当天下午就恢复使用。前一天和房务主管确认楼层顺序，免得已经卖出的房间被锁着进不去。",
      },
      {
        question: "新屋装修期间机器一直在开，该清洗还是普通保养？",
        answer: "该清洗。石膏和水泥粉尘会压进风轮与盘管表面，普通保养是把粉尘往里推，不是清走。这是新屋最常见、也最容易避免的故障。",
      },
    ],
  },
};
