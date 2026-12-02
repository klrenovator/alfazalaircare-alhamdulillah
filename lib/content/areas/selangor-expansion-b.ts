import type { AreaContent } from "@/lib/content/types";

/**
 * Selangor expansion, batch two: the Gombak hillside belt and the Klang
 * district, where slope and salt air produce two very different fault sets.
 */

export const tamanMelawati: AreaContent = {
  slug: "taman-melawati",
  kind: "town",
  name: { en: "Taman Melawati", ms: "Taman Melawati", zh: "美拉华蒂花园" },
  region: { en: "Selangor", ms: "Selangor", zh: "雪兰莪" },
  parent: { en: "Gombak", ms: "Gombak", zh: "鹅唛" },
  headline: {
    en: "Air-Cond Service in Taman Melawati",
    ms: "Servis Aircond di Taman Melawati",
    zh: "美拉华蒂花园空调服务",
  },
  summary: {
    en: "Hillside terraces and low-rise apartments from the 1980s, where the drainage falls with the land and the outdoor units hang over a slope.",
    ms: "Teres lereng bukit dan apartmen rendah dari 1980-an, di mana saliran menuruni tanah dan unit luar tergantung di atas cerun.",
    zh: "1980 年代的山坡排屋与低层公寓，排水顺着地势往下，室外机就悬在斜坡上方。",
  },
  intro: {
    en: [
      "Taman Melawati climbs the foothills on the Gombak side of the city, and the roads follow the contours rather than a grid. Terraces are stepped, retaining walls hold up half the streets, and a house near the top can be fifteen metres above the one behind it. That geometry decides most of the technical questions here.",
      "The houses date mostly from the 1980s and 1990s, with a steady wave of rebuilds as original owners replace a two-storey terrace with a four-storey modern home. The rebuilds bring new pipework and bigger units, but they also bring heavier loads onto street wiring that was not planned for them.",
      "Access is the practical issue. Several lanes are single-track, some end in a turning circle that a van cannot use, and a few rows are behind a residents' association boom. We ask for the gate and the gradient when you book, because a visit that arrives at the wrong entrance on this hill can lose twenty minutes before the work starts.",
    ],
    ms: [
      "Taman Melawati mendaki kaki bukit di sebelah Gombak, dan jalannya mengikut kontur dan bukan grid. Teresnya bertangga, dinding penahan menampung separuh jalan, dan rumah berhampiran puncak boleh berada lima belas meter di atas rumah di belakangnya. Geometri itu menentukan kebanyakan persoalan teknikal di sini.",
      "Rumahnya kebanyakannya dari 1980-an dan 1990-an, dengan gelombang pembinaan semula yang stabil apabila pemilik asal menggantikan teres dua tingkat dengan rumah moden empat tingkat. Pembinaan semula membawa paip baharu dan unit lebih besar, tetapi ia juga membawa beban lebih berat ke pendawaian jalan yang tidak dirancang untuknya.",
      "Akses ialah isu praktikal. Beberapa lorong satu laluan, sesetengahnya berakhir di bulatan pusing yang tidak boleh digunakan van, dan beberapa deretan berada di belakang palang persatuan penduduk. Kami bertanya pintu dan kecerunan semasa anda menempah, kerana lawatan yang tiba di pintu salah di bukit ini boleh kehilangan dua puluh minit sebelum kerja bermula.",
    ],
    zh: [
      "美拉华蒂花园沿着城市鹅唛一侧的山脚往上爬，道路顺着等高线走，而不是方格状。排屋一级级错开，挡土墙撑着半条街，靠近山顶的房子可以比后面那排高十五米。这个地形决定了这里大部分的技术问题。",
      "房子大多是 1980、90 年代的，随着原屋主把两层排屋换成四层现代住宅，重建一波接一波。重建带来新管路和更大的机组，也把更重的负荷压上当初没为此规划的街道电线。",
      "真正的麻烦是进出。有几条巷子只能单车通行，有些尽头是个货车用不了的回转圈，还有几排设在居民协会的栏杆后面。预约时请告诉我们哪个闸口、坡度多陡，因为在这座山上走错入口，开工前就先损失二十分钟。",
    ],
  },
  buildings: {
    en: [
      "1980s and 1990s stepped terraces, many now rebuilt as multi-storey homes",
      "Low-rise apartments on the lower roads with communal corridors",
      "Shophouses along the main road with clinics and restaurants",
      "Bungalow plots on the upper roads with long pipe runs",
      "A handful of newer gated rows behind residents' association booms",
    ],
    ms: [
      "Teres bertangga 1980-an dan 1990-an, banyak kini dibina semula sebagai rumah berbilang tingkat",
      "Apartmen rendah di jalan bawah dengan koridor komunal",
      "Lot kedai di sepanjang jalan utama dengan klinik dan restoran",
      "Plot banglo di jalan atas dengan laluan paip panjang",
      "Beberapa deretan berpagar baharu di belakang palang persatuan penduduk",
    ],
    zh: [
      "1980、90 年代的阶梯式排屋，很多已重建为多层住宅",
      "低处道路的低层公寓，共用走廊",
      "大路旁店屋，诊所与餐厅",
      "高处道路的独立屋地块，管线很长",
      "几排位于居民协会栏杆后的较新围篱住宅",
    ],
  },
  localIssues: {
    en: [
      {
        title: "Condensate that has to climb",
        body: "On a stepped terrace the drain often leaves the unit downhill while the stack is uphill, and the lift is done with a shallow slope and hope. Water then stands in the pipe and the ceiling below stains in the first hot spell. A small pump or a rerouted fall is the durable fix.",
      },
      {
        title: "Rebuilds loading old street wiring",
        body: "A four-storey rebuild on a 1980s plot can carry five units where there were two. The supply to the row was never sized for it, and the first sign is a main that trips when the family comes home together. We check the board before quoting units.",
      },
      {
        title: "Brackets over a slope",
        body: "On the upper roads the outdoor unit often projects over a drop. A bracket that has been there fifteen years can look sound and still have corroded anchors. We check the fixing every time we work on one of these ledges, and we say when it needs replacing.",
      },
    ],
    ms: [
      {
        title: "Kondensat yang perlu mendaki",
        body: "Pada teres bertangga, saliran sering keluar menurun dari unit sedangkan stok di atas, dan angkatan dibuat dengan kecerunan cetek serta harapan. Air kemudian bertakung dalam paip dan siling di bawah bernoda pada cuaca panas pertama. Pam kecil atau laluan yang dibetulkan ialah penyelesaian tahan lama.",
      },
      {
        title: "Pembinaan semula membebani pendawaian jalan lama",
        body: "Pembinaan semula empat tingkat di plot 1980-an boleh memuatkan lima unit sedangkan dahulu dua. Bekalan ke deretan itu tidak pernah disaiz untuknya, dan tanda pertama ialah pemutus utama melompat apabila seluruh keluarga pulang serentak. Kami periksa papan sebelum menyebut harga unit.",
      },
      {
        title: "Pendakap di atas cerun",
        body: "Di jalan atas, unit luar sering terjulur di atas jurang. Pendakap yang sudah lima belas tahun boleh kelihatan kukuh dan penambatnya sudah berkarat. Kami periksa pengikat setiap kali bekerja di birai sebegini, dan beritahu bila ia perlu diganti.",
      },
    ],
    zh: [
      {
        title: "要往上爬的冷凝水",
        body: "阶梯式排屋里，排水常常从机组往下走，立管却在上面，所谓「抬高」就是做一点浅坡度再赌一把。水积在管里，第一个热天楼下天花就有印子。装小水泵或重新走位才撑得久。",
      },
      {
        title: "重建压垮老街电线",
        body: "1980 年代地块上的四层重建，可以从两台变五台。那一排的供电从来没按此配过，第一个征兆就是全家同时回家时总闸跳。我们报价前会先看电箱。",
      },
      {
        title: "悬在坡上的支架",
        body: "高处的路上，室外机常悬在落差上面。用了十五年的支架看起来还结实，膨胀螺栓其实已经锈了。每次上这种平台，我们都会查固定件，该换就直说。",
      },
    ],
  },
  access: {
    en: [
      "Several roads are single-track and steep; a loaded van may have to stop at the bottom and carry equipment up.",
      "Residents' association booms on some rows need your unit number and our plate in advance.",
      "Turning circles at the top of some lanes cannot take a long-wheelbase vehicle — tell us if you are on one.",
      "Rain makes these slopes slippery and slows the carry; a morning slot is usually safer than late afternoon.",
    ],
    ms: [
      "Beberapa jalan satu laluan dan curam; van bermuatan mungkin perlu berhenti di bawah dan mengusung peralatan naik.",
      "Palang persatuan penduduk pada sesetengah deretan memerlukan nombor unit anda dan plat kami lebih awal.",
      "Bulatan pusing di hujung sesetengah lorong tidak boleh memuatkan kenderaan berasas roda panjang — beritahu jika anda di situ.",
      "Hujan menjadikan lereng ini licin dan melambatkan usungan; slot pagi biasanya lebih selamat daripada lewat petang.",
    ],
    zh: [
      "有几条路只能单车通行而且很陡；满载货车可能只能停在坡下，器材往上搬。",
      "有些排的居民协会栏杆要提前报单位号码与我们的车牌。",
      "有些巷子尽头的回转圈容不下长轴距车辆 —— 如果您在那儿请讲。",
      "下雨时坡道滑、搬运慢；早上的时段通常比傍晚安全。",
    ],
  },
  faqs: {
    en: [
      {
        question: "My Melawati drain gurgles and the stairwell wall is damp. What is the cause?",
        answer:
          "Usually a drain that cannot clear itself on a slope. Water sits in the low point, air cannot pass, so it gurgles and eventually weeps through the nearest joint. Clearing the pipe helps for weeks; correcting the fall or adding a small pump fixes the reason it fills in the first place.",
      },
      {
        question: "Can a four-storey rebuilt house here run five air-conditioners?",
        answer:
          "It can run five, but not necessarily on the existing supply. We check the board, the incoming capacity and what else the row is drawing before quoting. If the answer is a supply upgrade, we say so at quotation stage rather than after a main has tripped a dozen times.",
      },
    ],
    ms: [
      {
        question: "Saliran saya di Melawati berbunyi dan dinding tangga lembap. Apa puncanya?",
        answer:
          "Biasanya saliran yang tidak dapat mengosongkan dirinya di cerun. Air bertakung di titik rendah, udara tidak boleh melaluinya, jadi ia berbunyi dan akhirnya meresap melalui sambungan terdekat. Membersihkan paip membantu beberapa minggu; membetulkan kecerunan atau menambah pam kecil menyelesaikan sebab ia terisi.",
      },
      {
        question: "Bolehkah rumah empat tingkat yang dibina semula di sini menjalankan lima penghawa dingin?",
        answer:
          "Ia boleh menjalankan lima, tetapi tidak semestinya pada bekalan sedia ada. Kami memeriksa papan, kapasiti masuk dan apa lagi yang digunakan deretan itu sebelum menyebut harga. Jika jawapannya naik taraf bekalan, kami beritahu pada peringkat sebut harga dan bukan selepas pemutus utama melompat belasan kali.",
      },
    ],
    zh: [
      {
        question: "美拉华蒂的排水会咕噜响，楼梯间墙壁也潮，是什么原因？",
        answer:
          "通常是坡地上的排水排不干净。水积在低点、空气过不去，所以会响，最后从最近的接头渗出来。通管只顶几个星期；改正坡度或加小水泵，才解决「为什么会积水」。",
      },
      {
        question: "这里四层重建的房子能装五台冷气吗？",
        answer:
          "能装五台，但不一定撑在那套现有供电上。报价前我们会查电箱、进线容量以及这一排还在用多少。如果答案是加大供电，我们在报价阶段就讲，而不是等总闸跳了十几次之后。",
      },
    ],
  },
  nearby: ["setiawangsa", "ulu-klang", "gombak-setia", "wangsa-maju", "ampang"],
  postcodes: ["53100"],
  confirmed: true,
};

export const gombakSetia: AreaContent = {
  slug: "gombak-setia",
  kind: "town",
  name: { en: "Gombak Setia", ms: "Gombak Setia", zh: "鹅唛斯迪亚" },
  region: { en: "Selangor", ms: "Selangor", zh: "雪兰莪" },
  parent: { en: "Gombak", ms: "Gombak", zh: "鹅唛" },
  headline: {
    en: "Air-Cond Service in Gombak Setia",
    ms: "Servis Aircond di Gombak Setia",
    zh: "鹅唛斯迪亚空调服务",
  },
  summary: {
    en: "Terraces, flats and a lot of rented rooms next to the Gombak river, where drainage, damp and heavy use all point the same way.",
    ms: "Teres, flat dan banyak bilik sewa di sebelah sungai Gombak, di mana saliran, kelembapan dan penggunaan berat menunjuk ke arah yang sama.",
    zh: "鹅唛河边的排屋、组屋和大量出租房 —— 排水、潮气和重负荷全都指向同一个问题。",
  },
  intro: {
    en: [
      "Gombak Setia sits on the flat ground beside the Gombak river, close enough to the city to be commuter housing and low enough to have had water in the streets more than once. The housing is a mix of 1980s terraces, several walk-up flat blocks and a dense belt of rooms let to students and shift workers.",
      "For air-conditioning the important fact is humidity. This side of the valley holds moisture longer than the city centre, and a unit that runs in a damp room grows mould on the blower and the coil faster than one in a dry apartment. When a customer says the room smells musty the week after a wash, the answer is usually that something in the room is staying wet.",
      "The rental belt keeps the engineers busy. Rooms here are let individually, the electricity is often on a sub-meter, and the tenant has no incentive to clean anything. A block of rooms cleaned in one visit, between intakes, is the only maintenance model that works at this density.",
    ],
    ms: [
      "Gombak Setia terletak di tanah rata di sebelah sungai Gombak, cukup dekat dengan bandar untuk menjadi perumahan penumpang dan cukup rendah untuk pernah mengalami air di jalan lebih daripada sekali. Perumahannya campuran teres 1980-an, beberapa blok flat tanpa lif dan jalur padat bilik yang disewakan kepada pelajar dan pekerja syif.",
      "Bagi penghawa dingin, fakta pentingnya ialah kelembapan. Sebelah lembah ini menahan kelembapan lebih lama daripada pusat bandar, dan unit yang beroperasi dalam bilik lembap menumbuhkan kulat pada blower dan gegelung lebih cepat daripada di apartmen kering. Apabila pelanggan berkata bilik berbau hapak seminggu selepas cucian, jawapannya biasanya ada sesuatu di bilik itu yang kekal basah.",
      "Jalur sewa memastikan jurutera sibuk. Bilik di sini disewakan secara individu, elektriknya sering pada meter kecil, dan penyewa tiada insentif untuk mencuci apa-apa. Blok bilik yang dicuci dalam satu lawatan, antara pengambilan, ialah satu-satunya model penyelenggaraan yang berkesan pada kepadatan ini.",
    ],
    zh: [
      "鹅唛斯迪亚位于鹅唛河旁的平地，离城市近到可以当通勤住宅，地势又低到街上不止一次进过水。房子是 1980 年代排屋、几栋无升降机组屋，还有一大片租给学生和轮班工人的房间。",
      "对冷气来说，最关键的事实是潮气。谷地这一侧比市中心保水更久，在潮湿房间里运转的机组，风轮和盘管长霉的速度比干燥公寓快得多。客人说「洗完一个星期又有霉味」，答案通常是房间里某样东西一直是湿的。",
      "出租带让师傅们一直忙。这里的房间按间出租，电常用分表，租客没有动机去洗任何东西。在一批租客之间、一趟把整栋房间洗完，是这个密度下唯一可行的保养模式。",
    ],
  },
  buildings: {
    en: [
      "1980s terraces and townhouses, many extended at the rear",
      "Walk-up flat blocks with communal corridors and external brackets",
      "Rented rooms in converted houses, one unit per room",
      "Shophouses along the main road with workshops and food premises",
      "A few newer mid-rise blocks on the redeveloped plots",
    ],
    ms: [
      "Teres dan rumah bandar 1980-an, banyak diperluas di belakang",
      "Blok flat tanpa lif dengan koridor komunal dan pendakap luar",
      "Bilik sewa dalam rumah yang diubah suai, satu unit per bilik",
      "Lot kedai di sepanjang jalan utama dengan bengkel dan premis makanan",
      "Beberapa blok sederhana tinggi baharu di plot yang dibangunkan semula",
    ],
    zh: [
      "1980 年代排屋与城市屋，很多在后院扩建",
      "无升降机组屋，共用走廊、外侧支架",
      "改装房屋里的出租房，一间一台机",
      "大路旁店屋，工坊与饮食场所",
      "重新开发地块上的几栋新中层楼",
    ],
  },
  localIssues: {
    en: [
      {
        title: "Mould that returns after every wash",
        body: "A wet wash removes the mould that is there; it does not remove the moisture that feeds it. If the room stays humid, the growth returns within weeks. Running the unit in dry mode, fixing a leaking bathroom extract or simply leaving a window open for an hour is what actually stops it recurring.",
      },
      {
        title: "Sub-metered rooms with no maintenance budget",
        body: "Each room has its own unit and its own tenant, and nobody sees the filter as their responsibility. The same visit that washes eight rooms costs far less per room than eight separate bookings, which is why landlords here book by the block.",
      },
      {
        title: "Corrosion on the river side",
        body: "Units within a few hundred metres of the river and the low-lying drains show fin corrosion earlier than the same age of unit a kilometre uphill. It is not a scam to recommend a coil check here; it is what the air does to aluminium.",
      },
    ],
    ms: [
      {
        title: "Kulat yang kembali selepas setiap cucian",
        body: "Cucian basah membuang kulat yang ada; ia tidak membuang kelembapan yang memberinya makan. Jika bilik kekal lembap, pertumbuhannya kembali dalam beberapa minggu. Menjalankan unit dalam mod kering, membaiki ekzos bilik air yang bocor atau sekadar membuka tingkap sejam itulah yang benar-benar menghentikannya berulang.",
      },
      {
        title: "Bilik bermeter kecil tanpa bajet penyelenggaraan",
        body: "Setiap bilik mempunyai unit dan penyewa sendiri, dan tiada siapa melihat penapis sebagai tanggungjawab mereka. Lawatan yang mencuci lapan bilik jauh lebih murah sebilik daripada lapan tempahan berasingan, sebab itulah tuan rumah di sini menempah mengikut blok.",
      },
      {
        title: "Kakisan di sebelah sungai",
        body: "Unit dalam beberapa ratus meter dari sungai dan longkang tanah rendah menunjukkan kakisan sirip lebih awal daripada unit seusia satu kilometer di atas bukit. Ia bukan taktik untuk mencadangkan pemeriksaan gegelung di sini; itulah yang udara lakukan pada aluminium.",
      },
    ],
    zh: [
      {
        title: "每次洗完又回来的霉",
        body: "水洗带走的是已经长出来的霉，不是喂它的水气。房间一直潮，几个星期就回来。开除湿模式、修好漏气的浴室抽风，或者干脆开窗一小时，才是真正让它不再复发的做法。",
      },
      {
        title: "分表房间没有保养预算",
        body: "每间房有自己的机、自己的租客，没人觉得滤网是自己的责任。一趟洗八间房，摊到每间比八次单独预约便宜得多，这也是这里房东按栋预约的原因。",
      },
      {
        title: "河边那侧的腐蚀",
        body: "离河和低洼排水几百米内的机组，翅片腐蚀出现得比一公里外山坡上同龄的机更早。在这里建议检查盘管不是话术，那是空气对铝做的事。",
      },
    ],
  },
  access: {
    en: [
      "Flat blocks have no lift; a fourth-floor unit is carried up and the slot is sized for it.",
      "Lanes flood in heavy rain, and some become impassable at the low point — a morning slot is safer in the wet season.",
      "Converted rental houses often have several units off one meter; tell us if the landlord needs to be present to isolate power.",
      "Street parking fills after 6pm; a daytime booking avoids the walk from three streets away.",
    ],
    ms: [
      "Blok flat tiada lif; unit tingkat empat diusung naik dan slot disesuaikan.",
      "Lorong banjir dalam hujan lebat, dan sesetengahnya tidak boleh dilalui di titik rendah — slot pagi lebih selamat pada musim hujan.",
      "Rumah sewa yang diubah suai sering mempunyai beberapa unit pada satu meter; beritahu jika tuan rumah perlu hadir untuk memutuskan kuasa.",
      "Parkir jalan penuh selepas 6 petang; tempahan siang mengelakkan berjalan dari tiga jalan jauhnya.",
    ],
    zh: [
      "组屋没有升降机；四楼单位要抬上去，时段按此安排。",
      "大雨时巷子会积水，有些低点过不去 —— 雨季早上的时段安全些。",
      "改装出租屋常常几台机共一个电表；如果房东要到场断电，请先讲。",
      "下午六点后路边停车位会满；白天预约就不用从三条街外走过来。",
    ],
  },
  faqs: {
    en: [
      {
        question: "Why does the musty smell come back a few weeks after a wash?",
        answer:
          "Because the wash clears the growth but not the moisture. In a Gombak Setia room the humidity stays high, especially where a bathroom extract is weak or a window is never opened. Drying the unit on fan for twenty minutes after use and fixing the source of damp does more than a second wash.",
      },
      {
        question: "Can eight rented rooms be done in one visit?",
        answer:
          "Yes, and it is the cheapest way. Eight units in one house is a half-day job at RM99 each, with the access set up once. Booking between intakes means the rooms are empty, which is better than working around tenants who are asleep after a night shift.",
      },
    ],
    ms: [
      {
        question: "Kenapa bau hapak kembali beberapa minggu selepas cucian?",
        answer:
          "Kerana cucian membersihkan pertumbuhan tetapi bukan kelembapan. Di bilik Gombak Setia, kelembapan kekal tinggi, terutama di tempat ekzos bilik air lemah atau tingkap tidak pernah dibuka. Mengeringkan unit pada mod kipas dua puluh minit selepas guna dan membaiki punca lembap melakukan lebih daripada cucian kedua.",
      },
      {
        question: "Bolehkah lapan bilik sewa dibuat dalam satu lawatan?",
        answer:
          "Boleh, dan itu cara paling murah. Lapan unit dalam satu rumah ialah kerja setengah hari pada RM99 seunit, dengan akses disediakan sekali. Menempah antara pengambilan bermakna bilik kosong, lebih baik daripada bekerja di sekeliling penyewa yang tidur selepas syif malam.",
      },
    ],
    zh: [
      {
        question: "为什么洗完几个星期又有霉味？",
        answer:
          "因为清洗清掉的是已经长出来的，不是水气。鹅唛斯迪亚的房间湿度一直高，尤其浴室抽风弱、窗户从不打开的地方。用完后开送风二十分钟吹干，再加上处理潮气来源，比洗第二次有用。",
      },
      {
        question: "八间出租房可以一趟做完吗？",
        answer:
          "可以，而且最便宜。一栋房子八台机是半天工程，每台 RM99，进出布置只做一次。在一批租客之间做，房间是空的，比绕着夜班回来在睡觉的租客施工好得多。",
      },
    ],
  },
  nearby: ["taman-melawati", "selayang", "batu-caves", "ulu-klang", "setapak"],
  postcodes: ["53100"],
  confirmed: true,
};

export const bukitAntarabangsa: AreaContent = {
  slug: "bukit-antarabangsa",
  kind: "subtown",
  name: { en: "Bukit Antarabangsa", ms: "Bukit Antarabangsa", zh: "安塔拉邦沙山" },
  region: { en: "Selangor", ms: "Selangor", zh: "雪兰莪" },
  parent: { en: "Gombak", ms: "Gombak", zh: "鹅唛" },
  headline: {
    en: "Air-Cond Service in Bukit Antarabangsa",
    ms: "Servis Aircond di Bukit Antarabangsa",
    zh: "安塔拉邦沙山空调服务",
  },
  summary: {
    en: "Condominiums stacked up a hillside where every visit starts with a gate, a slope and a management office that takes access seriously — for good reason.",
    ms: "Kondominium bertindan di lereng bukit di mana setiap lawatan bermula dengan pintu pagar, cerun dan pejabat pengurusan yang mengambil serius soal akses — atas sebab yang munasabah.",
    zh: "沿着山坡层层叠起的公寓，每一趟上门都从闸口、斜坡和一个对进出非常认真的管理处开始 —— 这有它的理由。",
  },
  intro: {
    en: [
      "Bukit Antarabangsa is a hillside of condominiums, built through the 1990s and 2000s on slopes that were engineered for the buildings but not always for the traffic. The roads are steep, the turns are tight, and several blocks are reached by a single access road shared with two or three other towers.",
      "Because the terrain is known for slope instability, the management offices here are stricter than average, and rightly so. Work permits, lift protection, a limit on how many contractors can be on site at once and a ban on anything that involves drilling into a retaining structure are all normal. A crew that has not read the rules will be sent back down the hill.",
      "The buildings themselves are typical mid-market condominiums: 1990s fan coil layouts, single ledges, and pipework that has now passed twenty years. What is not typical is the condensation. The hill gets more rain and more shade, so units here run less, and a unit that runs less grows mould faster than one in constant use.",
    ],
    ms: [
      "Bukit Antarabangsa ialah lereng bukit kondominium, dibina sepanjang 1990-an dan 2000-an di cerun yang direkayasa untuk bangunan tetapi tidak selalunya untuk lalu lintas. Jalannya curam, selekohnya sempit, dan beberapa blok dicapai melalui satu jalan masuk yang dikongsi dengan dua atau tiga menara lain.",
      "Kerana bentuk muka bumi ini terkenal dengan ketidakstabilan cerun, pejabat pengurusan di sini lebih ketat daripada biasa, dan wajar begitu. Permit kerja, perlindungan lif, had bilangan kontraktor di tapak serentak dan larangan terhadap apa-apa yang melibatkan penggerudian struktur penahan adalah biasa. Krew yang tidak membaca peraturan akan dihantar turun bukit.",
      "Bangunannya sendiri kondominium pertengahan pasaran biasa: susun atur gegelung kipas 1990-an, birai tunggal, dan paip yang kini melepasi dua puluh tahun. Yang tidak biasa ialah pemeluwapan. Bukit ini menerima lebih banyak hujan dan lebih banyak teduhan, jadi unit di sini beroperasi kurang, dan unit yang kurang beroperasi menumbuhkan kulat lebih cepat.",
    ],
    zh: [
      "安塔拉邦沙山是一片公寓山坡，1990 到 2000 年代建在工程处理过的斜坡上 —— 结构算过，交通却不一定算过。路陡、弯急，有几栋楼只能靠一条与另外两三栋共用的通道进出。",
      "因为这里是出了名的边坡不稳定区，管理处比一般严格，也合理。工作许可、升降机保护、同时在场承包商人数的上限、禁止钻动挡土结构，全是常态。没读过规定的队伍，会被请下山。",
      "楼本身是典型的中价公寓：1990 年代的风机盘管格局、单条平台、管路已经过了二十年。不典型的是结露。这座山雨多、遮荫多，机组运转时数少，而运转时数少的机长霉更快。",
    ],
  },
  buildings: {
    en: [
      "1990s and 2000s condominium towers on steep shared access roads",
      "Low-rise apartment blocks cut into the slope with rear retaining walls",
      "Bungalow and semi-D plots on the upper roads",
      "Clubhouse and guardhouse facilities with cassette units",
      "A handful of newer rebuilds replacing older low-rise blocks",
    ],
    ms: [
      "Menara kondominium 1990-an dan 2000-an di jalan masuk curam yang dikongsi",
      "Blok apartmen rendah dipotong ke dalam cerun dengan dinding penahan belakang",
      "Plot banglo dan semi-D di jalan atas",
      "Kemudahan rumah kelab dan pondok pengawal dengan unit kaset",
      "Beberapa pembinaan semula baharu menggantikan blok rendah lama",
    ],
    zh: [
      "1990、2000 年代公寓高楼，共用陡峭通道",
      "切进山坡的低层公寓，后方有挡土墙",
      "高处道路的独立屋与半独立地块",
      "会所与守卫亭设施，用嵌入式机组",
      "少数重建项目取代老旧低层楼",
    ],
  },
  localIssues: {
    en: [
      {
        title: "Mould in units that run rarely",
        body: "A unit used a few hours a week never dries its own coil. Moisture sits on the fins, dust binds to it, and the blower grows a film. Here that happens faster than in a busy city apartment, and the fix is use, not chemicals: run it on fan for twenty minutes after every session.",
      },
      {
        title: "Strict rules that end a visit early",
        body: "A work permit per technician, a limit on crew size and a ban on drilling into any structure are all enforced on this hill. Turning up with the wrong paperwork wastes a morning and, on some blocks, forfeits a deposit. We confirm the requirements when booking.",
      },
      {
        title: "One access road for several towers",
        body: "When a lorry is unloading or a resident is moving in, the access road is blocked and everyone waits. Bookings here are timed to avoid moving days, which the management office can tell you about in advance.",
      },
    ],
    ms: [
      {
        title: "Kulat dalam unit yang jarang beroperasi",
        body: "Unit yang digunakan beberapa jam seminggu tidak pernah mengeringkan gegelungnya sendiri. Kelembapan kekal pada sirip, habuk terikat padanya, dan blower menumbuhkan lapisan. Di sini ia berlaku lebih cepat daripada apartmen bandar yang sibuk, dan penyelesaiannya ialah penggunaan, bukan bahan kimia: jalankan mod kipas dua puluh minit selepas setiap sesi.",
      },
      {
        title: "Peraturan ketat yang menamatkan lawatan awal",
        body: "Permit kerja per juruteknik, had saiz krew dan larangan menggerudi mana-mana struktur semuanya dikuatkuasakan di bukit ini. Hadir dengan dokumen salah membazirkan pagi dan, pada sesetengah blok, melupuskan deposit. Kami mengesahkan keperluan semasa menempah.",
      },
      {
        title: "Satu jalan masuk untuk beberapa menara",
        body: "Apabila lori memunggah atau penduduk berpindah masuk, jalan masuk tersekat dan semua orang menunggu. Tempahan di sini dijadualkan mengelak hari berpindah, yang pejabat pengurusan boleh beritahu lebih awal.",
      },
    ],
    zh: [
      {
        title: "少开机也会长霉",
        body: "一周只开几个小时的机，从来吹不干自己的盘管。水气留在翅片上，灰尘黏上去，风轮长出黏膜。这里比繁忙的市区公寓更快，解法是用，不是化学药水：每次用完开送风二十分钟。",
      },
      {
        title: "规定严格，一趟可能提前结束",
        body: "工作许可按人发、队伍人数有上限、任何结构一律不准钻 —— 这座山上是真的执行。带错文件白费一个早上，有些楼栋还要扣押金。预约时我们会先确认要求。",
      },
      {
        title: "几栋楼共用一条通道",
        body: "有罗里卸货或住户搬进来，通道就堵住，所有人都等。这里排期会避开搬家日，管理处可以提前告诉你哪几天。",
      },
    ],
  },
  access: {
    en: [
      "Every block requires guard registration, and most require a work permit issued per technician per day.",
      "Access roads are steep and narrow; large vehicles may not be permitted at all, so we plan the load accordingly.",
      "Drilling into retaining walls or structural elements is prohibited; we work with existing brackets or propose surface alternatives.",
      "Moving days close the access road for hours — confirm with the management office before booking.",
    ],
    ms: [
      "Setiap blok memerlukan pendaftaran pengawal, dan kebanyakan memerlukan permit kerja yang dikeluarkan per juruteknik sehari.",
      "Jalan masuk curam dan sempit; kenderaan besar mungkin tidak dibenarkan langsung, jadi kami merancang muatan bersesuaian.",
      "Penggerudian ke dinding penahan atau elemen struktur adalah dilarang; kami bekerja dengan pendakap sedia ada atau mencadangkan alternatif permukaan.",
      "Hari berpindah menutup jalan masuk berjam-jam — sahkan dengan pejabat pengurusan sebelum menempah.",
    ],
    zh: [
      "每栋楼都要保安登记，多数还要按技师、按天发的工作许可。",
      "通道陡又窄；大型车辆可能根本不准进，所以我们会按此安排载量。",
      "挡土墙与结构构件一律禁止钻孔；我们沿用现有支架，或提出明装替代方案。",
      "搬家日通道会封几个小时 —— 预约前先跟管理处确认。",
    ],
  },
  faqs: {
    en: [
      {
        question: "My unit here smells musty but I hardly ever use it. Why?",
        answer:
          "Because it is hardly ever used. A coil only dries out when the unit runs; a weekend unit stays damp for weeks, and mould establishes itself in that time. The fix is a proper wash followed by a routine: twenty minutes on fan after each session, and one full wash a year even if the unit is barely used.",
      },
      {
        question: "Can you do a same-day visit on this hill?",
        answer:
          "Not usually. Work permits, lift protection and the access road all need arranging with a management office that is careful about slope safety, so a realistic lead time here is a day or two. We would rather promise two days and arrive with the paperwork than turn up and be sent back down.",
      },
    ],
    ms: [
      {
        question: "Unit saya di sini berbau hapak tetapi saya hampir tidak menggunakannya. Kenapa?",
        answer:
          "Kerana ia hampir tidak digunakan. Gegelung hanya kering apabila unit beroperasi; unit hujung minggu kekal lembap berminggu-minggu, dan kulat tumbuh dalam tempoh itu. Penyelesaiannya cucian betul diikuti rutin: dua puluh minit mod kipas selepas setiap sesi, dan satu cucian penuh setahun walaupun unit jarang digunakan.",
      },
      {
        question: "Bolehkah lawatan hari sama di bukit ini?",
        answer:
          "Biasanya tidak. Permit kerja, perlindungan lif dan jalan masuk semuanya perlu diatur dengan pejabat pengurusan yang berhati-hati tentang keselamatan cerun, jadi masa mendahului yang realistik di sini ialah sehari dua. Kami lebih suka menjanjikan dua hari dan tiba dengan dokumen daripada hadir dan dihantar turun.",
      },
    ],
    zh: [
      {
        question: "我这里几乎没用，为什么还有霉味？",
        answer:
          "就是因为几乎没用。盘管只有在运转时才会干；周末才用的机湿着好几个星期，霉就在那段时间定居。解法是先彻底洗一次，再养成习惯：每次用完开送风二十分钟，就算很少用也每年洗一次。",
      },
      {
        question: "这座山上能当天上门吗？",
        answer:
          "通常不行。工作许可、升降机保护和通道都要跟一个对边坡安全很谨慎的管理处安排，这里现实的前置时间是一两天。我们宁可承诺两天、带着文件到，也不想到场被请下山。",
      },
    ],
  },
  nearby: ["ulu-klang", "taman-melawati", "ampang", "ampang-jaya", "setiawangsa"],
  postcodes: ["68000"],
  confirmed: true,
};

export const uluKlang: AreaContent = {
  slug: "ulu-klang",
  kind: "town",
  name: { en: "Ulu Klang", ms: "Ulu Klang", zh: "乌鲁巴生" },
  region: { en: "Selangor", ms: "Selangor", zh: "雪兰莪" },
  parent: { en: "Gombak", ms: "Gombak", zh: "鹅唛" },
  headline: {
    en: "Air-Cond Service in Ulu Klang",
    ms: "Servis Aircond di Ulu Klang",
    zh: "乌鲁巴生空调服务",
  },
  summary: {
    en: "Terraces and low-rise blocks falling down a hillside towards the river, with a mix of old family homes and rental rooms in the same street.",
    ms: "Teres dan blok rendah menuruni lereng bukit ke arah sungai, dengan campuran rumah keluarga lama dan bilik sewa di jalan yang sama.",
    zh: "沿山坡向河边下降的排屋与低层楼，同一条街上既有老家庭住宅也有出租房。",
  },
  intro: {
    en: [
      "Ulu Klang runs from the edge of Ampang up towards the hills, and the housing follows the road rather than any plan. Old family terraces from the 1970s sit next to 1990s apartment blocks, and behind both there are still patches of orchard and slope that were never built on.",
      "The gradient is the first thing a technician notices. Many terraces are stepped, the rear of one house sits at the level of the next one's roof, and outdoor units are frequently mounted on the downhill wall where they get the full afternoon sun. That combination — hot wall, no shade, warm air rising off the ground — costs capacity quietly.",
      "The second thing is age. These are houses that have been extended, re-roofed and rewired in stages, and the air-conditioning was added at each stage rather than planned once. Finding three generations of pipework in one house is normal here, and part of the job is working out which of it is still sound.",
    ],
    ms: [
      "Ulu Klang bermula dari pinggir Ampang menaik ke arah bukit, dan perumahannya mengikut jalan dan bukan sebarang pelan. Teres keluarga lama dari 1970-an terletak bersebelahan blok apartmen 1990-an, dan di belakang kedua-duanya masih ada tompok dusun dan cerun yang tidak pernah dibina.",
      "Kecerunan ialah perkara pertama yang disedari juruteknik. Banyak teres bertangga, belakang sebuah rumah berada pada aras bumbung rumah sebelah, dan unit luar kerap dipasang pada dinding menurun tempat ia mendapat matahari petang penuh. Gabungan itu — dinding panas, tiada teduhan, udara panas naik dari tanah — mengurangkan kapasiti secara senyap.",
      "Perkara kedua ialah usia. Ini rumah yang diperluas, dibumbung semula dan didawai semula berperingkat, dan penghawa dingin ditambah pada setiap peringkat dan bukan dirancang sekali. Menemui tiga generasi paip dalam satu rumah adalah biasa di sini, dan sebahagian kerja ialah menentukan mana yang masih kukuh.",
    ],
    zh: [
      "乌鲁巴生从安邦边缘一路上山，住宅是顺着路长出来的，不是照规划长的。1970 年代的老家庭排屋旁边就是 1990 年代的公寓楼，两者后面还有从没建过的果园和坡地。",
      "师傅第一眼看到的是坡度。很多排屋是阶梯式，一户的后院正好在隔壁屋顶的高度，室外机常装在下坡那面墙上，整个下午西晒。热墙、没有遮荫、地面升上来的热气 —— 这个组合会悄悄吃掉冷量。",
      "第二件事是年纪。这些房子是分阶段扩建、重铺屋顶、重新拉电的，冷气也是每一阶段加一台，而不是一次规划。一栋房子里找到三代管路很正常，工作的一部分就是判断哪一代还撑得住。",
    ],
  },
  buildings: {
    en: [
      "1970s family terraces, often extended twice and re-roofed",
      "1990s low-rise apartment blocks on the slope",
      "Rented rooms in converted houses along the main road",
      "Shophouses with workshops and food premises at the bottom of the hill",
      "A few newer gated rows built on the remaining flat plots",
    ],
    ms: [
      "Teres keluarga 1970-an, kerap diperluas dua kali dan dibumbung semula",
      "Blok apartmen rendah 1990-an di cerun",
      "Bilik sewa dalam rumah yang diubah suai di sepanjang jalan utama",
      "Lot kedai dengan bengkel dan premis makanan di kaki bukit",
      "Beberapa deretan berpagar baharu dibina di plot rata yang tinggal",
    ],
    zh: [
      "1970 年代家庭排屋，常常扩建过两次并重铺屋顶",
      "山坡上的 1990 年代低层公寓",
      "主路旁改装房屋里的出租房",
      "山脚下的店屋，工坊与饮食场所",
      "剩余平地上新建的几排围篱住宅",
    ],
  },
  localIssues: {
    en: [
      {
        title: "Three generations of pipe in one house",
        body: "Original pipe, an extension's pipe and a later repair all run through the same wall. Two of the three are usually fine; the one that fails is the cheapest joint made during a renovation. We map the run before cutting anything, because a blind repair here costs more than a proper one.",
      },
      {
        title: "Downhill walls in full sun",
        body: "The position that is easiest to reach is often the hottest one. A condenser on a west-facing downhill wall has no shade from the house and sits in air that has been warmed by the ground. A simple sunshade or a bracket moved to the shaded side can recover more capacity than a service.",
      },
      {
        title: "Roofs that were never meant to carry pipe",
        body: "Older roofs here have shallow voids and little clearance. Forcing a pipe through leaves it crushed at the bend, which restricts drainage and eventually blocks. Surface runs clipped neatly last longer, and nobody notices them once painted.",
      },
    ],
    ms: [
      {
        title: "Tiga generasi paip dalam satu rumah",
        body: "Paip asal, paip sambungan dan pembaikan kemudian semuanya melalui dinding yang sama. Dua daripada tiga biasanya baik; yang gagal ialah sambungan termurah semasa renovasi. Kami memetakan laluan sebelum memotong apa-apa, kerana pembaikan membuta di sini lebih mahal daripada yang betul.",
      },
      {
        title: "Dinding menurun dalam matahari penuh",
        body: "Kedudukan yang paling mudah dicapai sering yang paling panas. Kondenser pada dinding menurun menghadap barat tiada teduhan daripada rumah dan berada dalam udara yang dipanaskan oleh tanah. Penutup matahari mudah atau pendakap yang dialihkan ke sisi berteduh boleh memulihkan lebih banyak kapasiti daripada satu servis.",
      },
      {
        title: "Bumbung yang tidak pernah direka untuk paip",
        body: "Bumbung lama di sini mempunyai ruang cetek dan ruang legar sedikit. Memaksa paip melaluinya meninggalkannya penyek pada selekoh, yang menyekat saliran dan akhirnya tersumbat. Laluan permukaan yang diklip kemas bertahan lebih lama, dan tiada siapa perasan selepas dicat.",
      },
    ],
    zh: [
      {
        title: "一栋房子三代管",
        body: "原来的管、扩建时的管、后来补修的管，全在同一面墙里。三代里通常两代没问题；坏的是装修时最便宜的那个接头。我们动刀之前先画出走向，因为在这里盲修比正经修更贵。",
      },
      {
        title: "下坡墙面、整个下午晒",
        body: "最容易够得着的位置，往往也是最热的。下坡朝西墙上的冷凝器没有房子遮荫，吸的是被地面烘热的空气。加个遮阳或把支架挪到阴面，恢复的冷量可能比做一次保养还多。",
      },
      {
        title: "从没打算走管的屋顶",
        body: "这里的老屋顶夹层浅、间隙小。硬把管穿过去，转弯处就被压扁，排水受阻，最后堵死。明管夹好、最后上漆，反而更耐久，上了漆也没人注意到。",
      },
    ],
  },
  access: {
    en: [
      "Roads climb steeply and have few turning points; a loaded van sometimes stops at the bottom of the lane.",
      "Some terraces are reached by steps only — tell us if equipment has to be carried up a flight.",
      "Older houses may have no outdoor power point; we bring our own extension rated for the tools we use.",
      "The lower shophouse rows are busy at lunch; bookings there are better before 11am or after 2.30pm.",
    ],
    ms: [
      "Jalan mendaki curam dan mempunyai sedikit titik pusing; van bermuatan kadang berhenti di bawah lorong.",
      "Sesetengah teres hanya dicapai melalui tangga — beritahu jika peralatan perlu diusung naik.",
      "Rumah lama mungkin tiada titik kuasa luar; kami bawa sambungan sendiri yang berkadar untuk alat yang digunakan.",
      "Deretan kedai bawah sibuk pada waktu makan tengah hari; tempahan lebih baik sebelum 11 pagi atau selepas 2.30 petang.",
    ],
    zh: [
      "路很陡，能回转的点很少；满载货车有时只能停在巷底。",
      "有些排屋只能走楼梯上去 —— 如果器材要抬一段，请先讲。",
      "老房子可能没有室外电源；我们自己带够额定功率的延长线。",
      "山下店屋午餐时间很忙；那里最好约在上午 11 点前或下午 2:30 后。",
    ],
  },
  faqs: {
    en: [
      {
        question: "My Ulu Klang house has pipe from three different renovations. What should I do?",
        answer:
          "Map it before you cut it. We trace which run serves which unit, pressure-test the ones we can reach, and identify the joint most likely to fail. Replacing the whole run is not always necessary; replacing the one bad joint and labelling the rest saves money and prevents the next surprise.",
      },
      {
        question: "Would moving the outdoor unit really make a difference?",
        answer:
          "On a downhill west-facing wall, often yes. The unit is drawing air that has been heated by the ground and the wall, with no shade, so it condenses at a higher pressure and delivers less cooling. Moving it to a shaded side or fitting a proper sunshade is cheaper than replacing working equipment.",
      },
    ],
    ms: [
      {
        question: "Rumah saya di Ulu Klang mempunyai paip dari tiga renovasi berbeza. Apa patut dibuat?",
        answer:
          "Petakan sebelum memotong. Kami mengesan laluan mana melayani unit mana, menguji tekanan yang boleh dicapai, dan mengenal pasti sambungan yang paling mungkin gagal. Mengganti seluruh laluan tidak semestinya perlu; mengganti sambungan buruk itu dan melabel selebihnya menjimatkan wang dan mengelakkan kejutan seterusnya.",
      },
      {
        question: "Adakah mengalihkan unit luar benar-benar memberi perbezaan?",
        answer:
          "Pada dinding menurun menghadap barat, selalunya ya. Unit menyedut udara yang dipanaskan oleh tanah dan dinding, tanpa teduhan, jadi ia memeluwap pada tekanan lebih tinggi dan memberi penyejukan kurang. Mengalihkannya ke sisi berteduh atau memasang penutup matahari yang betul lebih murah daripada mengganti peralatan yang masih berfungsi.",
      },
    ],
    zh: [
      {
        question: "乌鲁巴生的房子有三次装修留下的管，该怎么办？",
        answer:
          "先画出来再动刀。我们会查哪条管服务哪台机、能给够得着的打压，并找出最可能失效的接头。不是每次都要整段换；换掉那个坏接头、其余的做好标记，既省钱也避免下一次意外。",
      },
      {
        question: "把室外机移位真的有差吗？",
        answer:
          "在下坡朝西的墙上，通常有。机组吸的是被地面和墙面烘热的空气，又没有遮荫，冷凝压力高、出的冷量少。挪到阴面或装正确的遮阳，比换掉还能用的设备便宜。",
      },
    ],
  },
  nearby: ["bukit-antarabangsa", "taman-melawati", "ampang", "ampang-jaya", "batu-caves"],
  postcodes: ["68000", "53100"],
  confirmed: true,
};

export const bukitTinggi: AreaContent = {
  slug: "bukit-tinggi",
  kind: "subtown",
  name: { en: "Bukit Tinggi", ms: "Bukit Tinggi", zh: "武吉丁宜" },
  region: { en: "Selangor", ms: "Selangor", zh: "雪兰莪" },
  parent: { en: "Klang", ms: "Klang", zh: "巴生" },
  headline: {
    en: "Air-Cond Service in Bukit Tinggi",
    ms: "Servis Aircond di Bukit Tinggi",
    zh: "武吉丁宜空调服务",
  },
  summary: {
    en: "Dense Klang housing on the coastal side of the valley, where humidity and salt air shorten the life of every outdoor unit that faces the sea breeze.",
    ms: "Perumahan Klang yang padat di sebelah pantai lembah, di mana kelembapan dan udara bergaram memendekkan hayat setiap unit luar yang menghadap angin laut.",
    zh: "巴生靠海一侧的密集住宅，潮气与盐雾让每一台迎海风的室外机寿命都变短。",
  },
  intro: {
    en: [
      "Bukit Tinggi is one of the largest housing areas in Klang: terraces, low-cost flats and mid-market apartments, sold to families who work in the port, the industrial estates and increasingly in Shah Alam. The streets are wide and the trees are thin, which means the buildings take the sun directly.",
      "The defining condition is the air. Klang sits close enough to the coast that humidity stays high all year and salt is carried inland on the breeze. Outdoor coils here corrode faster than in the city, brackets rust at the fixing rather than the arm, and a unit that would last fifteen years in Petaling Jaya may need attention at ten.",
      "Inside, the flats run long hours because they are warm and the ceilings are low. That combination — long hours, high humidity, and a filter nobody washes — is what produces the complaints. Most of the work here is ordinary maintenance done properly rather than complicated repairs.",
    ],
    ms: [
      "Bukit Tinggi ialah salah satu kawasan perumahan terbesar di Klang: teres, flat kos rendah dan apartmen pertengahan pasaran, dijual kepada keluarga yang bekerja di pelabuhan, taman perindustrian dan semakin ramai di Shah Alam. Jalannya lebar dan pokoknya jarang, bermakna bangunan menerima matahari secara langsung.",
      "Keadaan yang menentukan ialah udaranya. Klang cukup dekat dengan pantai sehingga kelembapan kekal tinggi sepanjang tahun dan garam dibawa masuk ke darat oleh bayu. Gegelung luar di sini berkarat lebih cepat daripada di bandar, pendakap berkarat pada pengikat dan bukan lengan, dan unit yang tahan lima belas tahun di Petaling Jaya mungkin memerlukan perhatian pada tahun kesepuluh.",
      "Di dalam, flat beroperasi lama kerana panas dan silingnya rendah. Gabungan itu — jam panjang, kelembapan tinggi, dan penapis yang tiada siapa cuci — itulah yang menghasilkan aduan. Kebanyakan kerja di sini ialah penyelenggaraan biasa yang dibuat dengan betul dan bukan pembaikan rumit.",
    ],
    zh: [
      "武吉丁宜是巴生最大的住宅区之一：排屋、廉价组屋和中价公寓，卖给在港口、工业区、越来越多在莎阿南上班的家庭。街道宽、树稀，建筑直接挨晒。",
      "决定一切的是空气。巴生离海够近，全年湿度高，海风把盐分带进内陆。这里的室外盘管比市区腐蚀得快，支架是从固定件开始锈而不是摆臂，在八打灵再也能用十五年的机，这里可能第十年就要处理。",
      "室内方面，组屋因为热、天花又低，运转时数很长。长时数、高湿、没人洗滤网 —— 这个组合就是投诉的来源。这里大部分的活，是把普通保养认真做好，而不是复杂的修理。",
    ],
  },
  buildings: {
    en: [
      "Terrace rows in the older phases, mostly with two or three units",
      "Low-cost flats with external corridors and no lift",
      "Mid-market apartments with single outdoor ledges",
      "Shophouses along the main roads serving the housing behind them",
      "Industrial-edge workshops and small factories on the western boundary",
    ],
    ms: [
      "Deretan teres dalam fasa lama, kebanyakannya dengan dua atau tiga unit",
      "Flat kos rendah dengan koridor luar dan tanpa lif",
      "Apartmen pertengahan pasaran dengan birai luar tunggal",
      "Lot kedai di sepanjang jalan utama yang melayani perumahan di belakang",
      "Bengkel dan kilang kecil di pinggir perindustrian barat",
    ],
    zh: [
      "早期阶段的排屋，多配两三台机",
      "廉价组屋，外部走廊、无升降机",
      "中价公寓，单条室外机平台",
      "主路旁的店屋，服务后方住宅区",
      "西边边界的工业工坊与小工厂",
    ],
  },
  localIssues: {
    en: [
      {
        title: "Salt corrosion at the fixing",
        body: "Outdoor brackets here fail at the anchor rather than the arm, because the salt attacks the fixing first. A bracket that looks solid from the ground can be holding on by rust. We check every bracket we touch and replace the anchors rather than painting over them.",
      },
      {
        title: "Coil fins that have already gone",
        body: "Aluminium fins on a coastal unit can lose their coating in five to seven years. Once the fins crumble at a touch, no amount of cleaning brings the capacity back, and the honest recommendation is replacement rather than a third wash in two years.",
      },
      {
        title: "Humidity that keeps the unit wet",
        body: "In this climate a unit that is switched off stays damp inside. Running it on fan for twenty minutes after use, and leaving the filter dry before refitting it, does more for mould than any spray sold at a hardware shop.",
      },
    ],
    ms: [
      {
        title: "Kakisan garam pada pengikat",
        body: "Pendakap luar di sini gagal pada penambat dan bukan lengan, kerana garam menyerang pengikat dahulu. Pendakap yang kelihatan kukuh dari bawah boleh bergantung pada karat. Kami memeriksa setiap pendakap yang disentuh dan mengganti penambat dan bukan mengecatnya.",
      },
      {
        title: "Sirip gegelung yang sudah habis",
        body: "Sirip aluminium pada unit pesisir boleh kehilangan salutannya dalam lima hingga tujuh tahun. Setelah sirip hancur apabila disentuh, tiada cucian memulihkan kapasitinya, dan saranan jujur ialah penggantian dan bukan cucian ketiga dalam dua tahun.",
      },
      {
        title: "Kelembapan yang memastikan unit basah",
        body: "Dalam iklim ini unit yang dimatikan kekal lembap di dalam. Menjalankannya pada mod kipas dua puluh minit selepas guna, dan membiarkan penapis kering sebelum dipasang semula, melakukan lebih untuk kulat daripada mana-mana semburan di kedai perkakasan.",
      },
    ],
    zh: [
      {
        title: "固定件被盐腐蚀",
        body: "这里的室外支架是固定件先坏，不是摆臂先坏，因为盐先攻击锚栓。地上看起来结实的支架，可能全靠锈撑着。凡是我们碰到的支架都会检查，是换锚栓，而不是刷一层漆。",
      },
      {
        title: "翅片已经报废",
        body: "沿海机组的铝翅片，五到七年就可能失去涂层。翅片一碰就碎之后，洗多少次都拿不回冷量，老实的建议是换新，而不是两年内洗第三次。",
      },
      {
        title: "潮气让机一直湿着",
        body: "在这种气候里，关掉的机组内部一直是潮的。用完开送风二十分钟、滤网晾干再装回去，对防霉的作用比五金店卖的任何喷剂都大。",
      },
    ],
  },
  access: {
    en: [
      "Wide streets but heavy evening traffic from port shift changes; morning bookings are easier.",
      "Low-cost flats have no lift and no service bay, so floor level decides the length of the visit.",
      "Some outdoor units face the sea breeze directly and are best serviced with the shutter or window closed to stop windblown grit.",
      "Industrial-edge premises need a visitor pass; tell us the company name when booking.",
    ],
    ms: [
      "Jalan lebar tetapi trafik petang berat akibat pertukaran syif pelabuhan; tempahan pagi lebih mudah.",
      "Flat kos rendah tiada lif dan tiada ruang servis, jadi paras tingkat menentukan tempoh lawatan.",
      "Sesetengah unit luar menghadap bayu laut secara terus dan lebih baik diservis dengan pengatup atau tingkap ditutup untuk menghalang habuk ditiup angin.",
      "Premis di pinggir perindustrian memerlukan pas pelawat; beritahu nama syarikat semasa menempah.",
    ],
    zh: [
      "街道宽，但港口换班时段傍晚车多；早上预约轻松些。",
      "廉价组屋没有电梯也没有工作车位，楼层决定这趟要多久。",
      "有些室外机正对海风，最好关窗、关卷帘再施工，免得风把砂粒吹进来。",
      "工业边缘的场所要访客证；预约时给公司名称。",
    ],
  },
  faqs: {
    en: [
      {
        question: "Is it worth servicing an old outdoor unit near the coast, or should it be replaced?",
        answer:
          "If the fins crumble when touched, replacement is the honest answer — cleaning cannot restore metal that is no longer there. If the fins are intact and only the casing is rusty, a wash and new anchors will give several more years. We show you the coil before recommending either.",
      },
      {
        question: "How often should a Bukit Tinggi unit be cleaned?",
        answer:
          "Every nine to twelve months for most homes here, and every six months for anything facing the sea breeze or sitting under a tree. The filter should be washed monthly by whoever lives there, because in this humidity a dirty filter becomes a mould colony within weeks.",
      },
    ],
    ms: [
      {
        question: "Berbaloikah menservis unit luar lama berhampiran pantai, atau patut diganti?",
        answer:
          "Jika sirip hancur apabila disentuh, penggantian ialah jawapan jujur — cucian tidak boleh memulihkan logam yang sudah tiada. Jika sirip masih utuh dan hanya selongsong berkarat, cucian dan penambat baharu akan memberi beberapa tahun lagi. Kami tunjukkan gegelung sebelum mencadangkan mana-mana.",
      },
      {
        question: "Berapa kerap unit di Bukit Tinggi perlu dicuci?",
        answer:
          "Setiap sembilan hingga dua belas bulan untuk kebanyakan rumah di sini, dan setiap enam bulan untuk apa-apa yang menghadap bayu laut atau berada di bawah pokok. Penapis perlu dicuci setiap bulan oleh penghuni, kerana dalam kelembapan ini penapis kotor menjadi koloni kulat dalam beberapa minggu.",
      },
    ],
    zh: [
      {
        question: "靠海的老室外机还值得修吗，还是该换？",
        answer:
          "翅片一碰就碎，老实的答案就是换 —— 洗不回已经不存在的金属。翅片完好、只是外壳生锈的，洗一次加换锚栓还能再用几年。建议之前，我们会把盘管给您看。",
      },
      {
        question: "武吉丁宜的机组多久该洗一次？",
        answer:
          "这里多数住家九到十二个月一次；迎海风或树下方的每六个月一次。滤网由住的人每月洗，因为在这种湿度下，一块脏滤网几个星期就成了霉菌 colony。",
      },
    ],
  },
  nearby: ["klang", "port-klang", "bandar-botanic", "pandamaran", "setia-alam"],
  postcodes: ["41200"],
  confirmed: true,
};

export const bandarBotanic: AreaContent = {
  slug: "bandar-botanic",
  kind: "subtown",
  name: { en: "Bandar Botanic", ms: "Bandar Botanic", zh: "植物城" },
  region: { en: "Selangor", ms: "Selangor", zh: "雪兰莪" },
  parent: { en: "Klang", ms: "Klang", zh: "巴生" },
  headline: {
    en: "Air-Cond Service in Bandar Botanic",
    ms: "Servis Aircond di Bandar Botanic",
    zh: "植物城空调服务",
  },
  summary: {
    en: "A gated township built around lakes and landscaped parks, where the trees that make it pleasant are also what clogs the outdoor coils.",
    ms: "Bandar berpagar yang dibina di sekitar tasik dan taman berlandskap, di mana pokok yang menjadikannya nyaman juga yang menyumbat gegelung luar.",
    zh: "围绕湖泊与造景公园建起来的围篱城镇 —— 让它舒适的树，也正是堵塞室外盘管的原因。",
  },
  intro: {
    en: [
      "Bandar Botanic was planned as a garden township on the Klang side, with lakes, wide verges and mature planting. It works as a place to live, and it creates a specific maintenance profile: outdoor units here sit under canopy, in leaf litter and in air that stays humid because the trees hold it.",
      "Most of the housing is terraces and semi-Ds built from about 2000 onward, with a growing number of rebuilds and a commercial centre that serves the whole township. The stock is young enough that structural problems are rare, and old enough that the first generation of pipework is now fifteen to twenty years in.",
      "The lake is the other factor. Properties on the water get constant humidity and, in still weather, midges and insects that find their way into outdoor units and block the drain pan outlet. That is a specific, local cause of a leak that has nothing to do with the pipe being broken.",
    ],
    ms: [
      "Bandar Botanic dirancang sebagai bandar taman di sebelah Klang, dengan tasik, bahu jalan lebar dan tanaman matang. Ia berfungsi sebagai tempat tinggal, dan ia mencipta profil penyelenggaraan tertentu: unit luar di sini berada di bawah kanopi, dalam daun kering dan dalam udara yang kekal lembap kerana pokok menahannya.",
      "Kebanyakan perumahannya teres dan semi-D yang dibina dari sekitar 2000 ke atas, dengan pembinaan semula yang bertambah dan pusat komersial yang melayani seluruh bandar. Stoknya cukup muda sehingga masalah struktur jarang, dan cukup lama sehingga generasi pertama paip kini berusia lima belas hingga dua puluh tahun.",
      "Tasik ialah faktor yang lain. Hartanah di tepi air mendapat kelembapan berterusan dan, dalam cuaca tenang, serangga yang masuk ke unit luar dan menyumbat alur keluar dulang takungan. Itu punca tempatan yang khusus bagi kebocoran yang tidak ada kaitan dengan paip rosak.",
    ],
    zh: [
      "植物城是巴生一侧的园林城镇，有湖、有宽绿化带、有成熟植栽。住起来确实舒服，也形成了特定的保养画像：这里的室外机在树冠下、在落叶里，空气因为树挡着而长期潮湿。",
      "房子多是 2000 年前后建成的排屋与半独立，重建渐多，还有一个服务整个城镇的商业中心。楼龄够新，结构问题少见；也够老，第一批管路已经十五到二十年。",
      "湖是另一个因素。临水的房子湿度常在，静止天气里小虫会钻进室外机，堵住接水盘出水口。这是很本地的一种漏水原因，跟管子本身坏没坏无关。",
    ],
  },
  buildings: {
    en: [
      "Terraces and semi-Ds from 2000 onward, many with rear extensions",
      "Lakeside properties with high year-round humidity",
      "A commercial centre with offices, clinics and restaurants above the shop rows",
      "Cluster homes in the later phases with shared rear lanes",
      "Clubhouse and park facilities with cassette units in the function rooms",
    ],
    ms: [
      "Teres dan semi-D dari 2000 ke atas, banyak dengan sambungan belakang",
      "Hartanah tepi tasik dengan kelembapan tinggi sepanjang tahun",
      "Pusat komersial dengan pejabat, klinik dan restoran di atas deretan kedai",
      "Rumah kluster dalam fasa kemudian dengan lorong belakang kongsi",
      "Kemudahan rumah kelab dan taman dengan unit kaset di bilik fungsi",
    ],
    zh: [
      "2000 年后建成的排屋与半独立，很多有后院扩建",
      "临水房产，全年湿度高",
      "商业中心，店屋楼上是办公室、诊所与餐厅",
      "后期阶段的围篱式住宅，共用后巷",
      "会所与公园设施，多功能室用嵌入式机组",
    ],
  },
  localIssues: {
    en: [
      {
        title: "Leaf litter in the drain pan",
        body: "Small leaves and seeds fall through the fan grille and collect in the pan, then block the outlet. The unit then drips indoors and looks like a broken pipe. Clearing the pan is part of every wash here; skipping it is why the leak comes back three months later.",
      },
      {
        title: "Condenser coils packed with blossom and grit",
        body: "Under a flowering tree the coil face fills up in a season. Air cannot pass, the compressor runs hot and the unit cools poorly on exactly the afternoons that matter. A rinse every six months on these units is not upselling, it is what the location requires.",
      },
      {
        title: "Humidity on the lakeside rows",
        body: "Houses close to the water hold moisture in the walls and grow mould on the blower between washes. The fix combines a wash with drying habits: fan-only mode after use, and a window open for an hour each morning rather than sealed all day.",
      },
    ],
    ms: [
      {
        title: "Daun kering dalam dulang takungan",
        body: "Daun kecil dan biji benih jatuh melalui gril kipas dan terkumpul dalam dulang, kemudian menyumbat alur keluar. Unit kemudian menitis di dalam dan kelihatan seperti paip rosak. Membersihkan dulang ialah sebahagian daripada setiap cucian di sini; melangkaunya sebabnya kebocoran kembali tiga bulan kemudian.",
      },
      {
        title: "Gegelung kondenser penuh bunga dan pasir",
        body: "Di bawah pokok berbunga, muka gegelung penuh dalam satu musim. Udara tidak boleh melaluinya, kompresor beroperasi panas dan unit menyejuk lemah tepat pada petang yang penting. Bilasan setiap enam bulan pada unit ini bukan jualan tambahan, ia keperluan lokasi.",
      },
      {
        title: "Kelembapan pada deretan tepi tasik",
        body: "Rumah dekat air menahan kelembapan dalam dinding dan menumbuhkan kulat pada blower antara cucian. Penyelesaiannya menggabungkan cucian dengan tabiat mengeringkan: mod kipas selepas guna, dan tingkap dibuka sejam setiap pagi dan bukan tertutup sepanjang hari.",
      },
    ],
    zh: [
      {
        title: "接水盘里的落叶",
        body: "小叶子和种子从风罩掉进去，积在盘里堵住出水口。机组开始往室内滴水，看起来像管子坏了。这里每次清洗都要清盘；跳过它，三个月后漏水就回来。",
      },
      {
        title: "塞满花屑与砂粒的冷凝器",
        body: "在开花的树下，一个季节盘管表面就塞满。空气过不去、压缩机高温运转，偏偏在最需要的下午不冷。这类机组每六个月冲洗一次不是加卖，是这个位置的要求。",
      },
      {
        title: "临水那排的潮气",
        body: "靠水的房子墙体含水，两次清洗之间风轮就长霉。解法是清洗加干燥习惯：用完开送风，每天早上开窗一小时，而不是整天封着。",
      },
    ],
  },
  access: {
    en: [
      "Gated precincts require guard registration and, in some phases, a resident's authorisation for contractor vehicles.",
      "Shared rear lanes are narrow; park where the guard directs rather than blocking a neighbour's gate.",
      "Lakeside properties may have a boundary fence and a rear garden gate — confirm which entrance to use.",
      "Commercial centre units are best booked before 11am, when the restaurants are quiet.",
    ],
    ms: [
      "Precinct berpagar memerlukan pendaftaran pengawal dan, dalam sesetengah fasa, kebenaran penduduk untuk kenderaan kontraktor.",
      "Lorong belakang kongsi sempit; parkir di tempat pengawal arahkan dan bukan menyekat pintu jiran.",
      "Hartanah tepi tasik mungkin mempunyai pagar sempadan dan pintu taman belakang — sahkan pintu masuk yang hendak digunakan.",
      "Unit pusat komersial paling baik ditempah sebelum 11 pagi, ketika restoran tenang.",
    ],
    zh: [
      "围篱小区要保安登记，有些阶段还要住户授权承包商车辆。",
      "共用后巷很窄；照保安指示停车，别堵住邻居门口。",
      "临水房子可能有围栏和后院门 —— 请确认走哪个入口。",
      "商业中心的单位最好约在上午 11 点前，餐厅那时候比较空。",
    ],
  },
  faqs: {
    en: [
      {
        question: "My unit drips indoors but the pipe is not leaking. What else could it be?",
        answer:
          "In Bandar Botanic it is very often the drain pan outlet blocked by leaves or insects, so the water backs up and overflows inside the unit. That is why we clear the pan on every wash. If the pan is clear and it still drips, then we test the pipe run under load.",
      },
      {
        question: "Is a six-monthly wash really needed here?",
        answer:
          "For units under trees or facing the lake, yes. The coil face fills with blossom, grit and leaf fragments within a season, and a blocked coil makes the compressor work harder every hot afternoon. For units in the open, twelve months is usually enough.",
      },
    ],
    ms: [
      {
        question: "Unit saya menitis di dalam tetapi paip tidak bocor. Apa lagi puncanya?",
        answer:
          "Di Bandar Botanic, selalunya alur keluar dulang takungan tersumbat daun atau serangga, jadi air bertakung dan melimpah di dalam unit. Sebab itulah kami membersihkan dulang pada setiap cucian. Jika dulang bersih dan masih menitis, kami menguji laluan paip di bawah beban.",
      },
      {
        question: "Adakah cucian setiap enam bulan benar-benar perlu di sini?",
        answer:
          "Untuk unit di bawah pokok atau menghadap tasik, ya. Muka gegelung penuh dengan bunga, pasir dan serpihan daun dalam satu musim, dan gegelung tersumbat membuat kompresor bekerja lebih keras setiap petang panas. Untuk unit di kawasan terbuka, dua belas bulan biasanya memadai.",
      },
    ],
    zh: [
      {
        question: "我的机组往室内滴水，但管子没漏，还可能是什么？",
        answer:
          "在植物城，很常见是接水盘出水口被落叶或小虫堵住，水倒灌从机内溢出。这也是我们每次清洗都清盘的原因。如果盘是干净的还在滴，我们会在负荷下测整条管路。",
      },
      {
        question: "这里真的需要每半年洗一次吗？",
        answer:
          "树下方或临水的机组，需要。一个季节盘管表面就塞满花屑、砂粒与碎叶，盘管一堵，压缩机每个热天下午都在更辛苦地跑。空旷位置的机组，十二个月通常够。",
      },
    ],
  },
  nearby: ["klang", "bukit-tinggi", "setia-alam", "port-klang", "shah-alam"],
  postcodes: ["41200"],
  confirmed: true,
};

export const pandamaran: AreaContent = {
  slug: "pandamaran",
  kind: "town",
  name: { en: "Pandamaran", ms: "Pandamaran", zh: "班达马兰" },
  region: { en: "Selangor", ms: "Selangor", zh: "雪兰莪" },
  parent: { en: "Klang", ms: "Klang", zh: "巴生" },
  headline: {
    en: "Air-Cond Service in Pandamaran",
    ms: "Servis Aircond di Pandamaran",
    zh: "班达马兰空调服务",
  },
  summary: {
    en: "Old Klang shophouse stock and new village houses on the way to the port, where buildings predate the units by decades and access is the real job.",
    ms: "Stok lot kedai lama Klang dan rumah kampung baharu dalam perjalanan ke pelabuhan, di mana bangunan mendahului unitnya beberapa dekad dan akses ialah kerja sebenar.",
    zh: "通往港口路上的巴生老店屋与新村房屋 —— 建筑比机组老几十年，真正的工作量在进出。",
  },
  intro: {
    en: [
      "Pandamaran is the old settlement belt between Klang town and Port Klang, and much of it still looks like the 1970s: two-storey shophouses in long rows, single-storey houses behind them, and workshops where the back lane used to be a drain. It is a working area, and the buildings show it.",
      "Air-conditioning here is usually fitted into a structure that was never designed for it. Shophouse units sit above a business with a 15-amp socket history, the outdoor machine goes on a rear wall over the lane, and the drain runs down the wall to the five-foot way because there is nowhere else for it to go.",
      "The industrial traffic is the other constant. Lorries use the same lanes as residents, the loading bays are occupied from early morning, and a van parked to do a job is a van blocking someone's delivery. We plan around it: early slots for the lanes, and we carry in rather than hold a bay.",
    ],
    ms: [
      "Pandamaran ialah jalur penempatan lama antara bandar Klang dan Pelabuhan Klang, dan sebahagian besarnya masih kelihatan seperti 1970-an: lot kedai dua tingkat dalam barisan panjang, rumah satu tingkat di belakangnya, dan bengkel di tempat lorong belakang dahulu longkang. Ia kawasan pekerja, dan bangunannya menunjukkan itu.",
      "Penghawa dingin di sini biasanya dipasang ke dalam struktur yang tidak pernah direka untuknya. Unit lot kedai terletak di atas perniagaan dengan sejarah soket 15 amp, mesin luar diletakkan di dinding belakang di atas lorong, dan saliran mengalir turun ke kaki lima kerana tiada tempat lain.",
      "Trafik perindustrian ialah satu lagi yang tetap. Lori menggunakan lorong yang sama dengan penduduk, ruang memuat diduduki sejak awal pagi, dan van yang berhenti untuk bekerja menyekat penghantaran orang lain. Kami merancang mengelilinginya: slot awal untuk lorong, dan kami mengusung masuk dan bukan memegang ruang.",
    ],
    zh: [
      "班达马兰是巴生市区与巴生港之间的老聚落带，很多地方还是 1970 年代的样子：一长排两层店屋，后面是单层房子，工坊所在的后巷以前是排水沟。这是劳动区，建筑也说明了这一点。",
      "这里的冷气多半是硬塞进一个从没为它设计的结构。店屋机组在只有 15 安培插座历史的商铺上方，室外机挂在后巷那边的墙上，排水顺着墙面流到五脚基，因为没别的地方可去。",
      "另一个不变的是工业车流。罗里跟居民共用同一条巷子，上落货位从早就被占，停一辆货车做工程，就是挡住别人送货。我们会绕开：巷子用早班时段，器材抬进去而不是占着车位。",
    ],
  },
  buildings: {
    en: [
      "Two-storey shophouses in long rows, many with three or more tenancies",
      "Single-storey new village houses behind the shop rows",
      "Workshops and light industry along the back lanes",
      "Low-cost flats on the fringe of the settlement",
      "Warehouse offices serving the port traffic on the western edge",
    ],
    ms: [
      "Lot kedai dua tingkat dalam barisan panjang, banyak dengan tiga tenansi atau lebih",
      "Rumah kampung baharu satu tingkat di belakang deretan kedai",
      "Bengkel dan industri ringan di sepanjang lorong belakang",
      "Flat kos rendah di pinggir penempatan",
      "Pejabat gudang yang melayani trafik pelabuhan di pinggir barat",
    ],
    zh: [
      "成排的两层店屋，很多叠着三个以上租户",
      "店屋排后方的单层新村房屋",
      "后巷沿线的工坊与轻工业",
      "聚落边缘的廉价组屋",
      "西边服务港口车流的仓库办公室",
    ],
  },
  localIssues: {
    en: [
      {
        title: "Units added to a 1970s supply",
        body: "These shophouses were wired for lights, a fan and a fridge. A 1.5 HP air-conditioner added to the same circuit as a rice cooker and a chiller will trip when the shop opens. A dedicated circuit is the only safe answer, and it costs far less than a fire.",
      },
      {
        title: "Drains that end on the five-foot way",
        body: "There is often no internal drain route, so condensate runs down the outside wall to the pavement. That is legal in some rows and a complaint in others. If the run ends where people walk, a small pump to a proper outlet is worth doing.",
      },
      {
        title: "Salt air plus port traffic",
        body: "Pandamaran gets both the coastal humidity and the diesel particulate from port traffic. Together they form a sticky film on the outdoor coil that dust alone does not. Coil rinses here need to be actual rinses, not a brush and a prayer.",
      },
    ],
    ms: [
      {
        title: "Unit ditambah pada bekalan 1970-an",
        body: "Lot kedai ini didawai untuk lampu, kipas dan peti sejuk. Penghawa dingin 1.5 HP yang ditambah pada litar sama dengan periuk nasi dan penyejuk akan melompat apabila kedai dibuka. Litar khusus ialah satu-satunya jawapan selamat, dan kosnya jauh lebih rendah daripada kebakaran.",
      },
      {
        title: "Saliran yang berakhir di kaki lima",
        body: "Selalunya tiada laluan saliran dalaman, jadi kondensat mengalir turun dinding luar ke kaki lima. Itu dibenarkan pada sesetengah deretan dan menjadi aduan pada yang lain. Jika laluan berakhir di tempat orang berjalan, pam kecil ke alur keluar yang betul berbaloi dibuat.",
      },
      {
        title: "Udara bergaram ditambah trafik pelabuhan",
        body: "Pandamaran menerima kedua-dua kelembapan pesisir dan partikulat diesel daripada trafik pelabuhan. Bersama-sama ia membentuk lapisan melekit pada gegelung luar yang habuk semata-mata tidak. Bilasan gegelung di sini perlu bilasan sebenar, bukan berus dan harapan.",
      },
    ],
    zh: [
      {
        title: "加在 1970 年代供电上的机组",
        body: "这些店屋当初只按灯、风扇和冰箱拉线。1.5 HP 跟电饭锅、冷藏柜同一条回路，一开店就跳。专用回路是唯一安全的答案，而且比一场火灾便宜太多。",
      },
      {
        title: "排到五脚基的排水",
        body: "常常没有室内排水路线，冷凝水就顺外墙流到人行道。有些排合法，有些排就是投诉。如果排水终点是人走的地方，装个小泵接到正当出口值得做。",
      },
      {
        title: "盐雾加港口车流",
        body: "班达马兰同时有沿海潮气和港口车流的柴油颗粒。两者合起来在室外盘管上形成一层黏膜，光靠灰尘解释不了。这里的盘管冲洗得是真的冲，不是刷两下祈祷。",
      },
    ],
  },
  access: {
    en: [
      "Back lanes are used by lorries loading all morning; a 7am or after-4pm slot is usually the only practical window.",
      "Some shop rows have no rear access at all, so the outdoor unit is reached from the front — which needs the landlord's agreement.",
      "Single-storey houses behind the rows are reached through a lane that a van may not fit; tell us and we will carry in.",
      "Tenanted shophouses need the tenant's cooperation to shut a unit down; give us their contact rather than the landlord's.",
    ],
    ms: [
      "Lorong belakang digunakan lori memuat sepanjang pagi; slot 7 pagi atau selepas 4 petang biasanya satu-satunya tetingkap praktikal.",
      "Sesetengah deretan kedai tiada akses belakang langsung, jadi unit luar dicapai dari depan — memerlukan persetujuan tuan tanah.",
      "Rumah satu tingkat di belakang deretan dicapai melalui lorong yang mungkin tidak muat van; beritahu kami dan kami akan mengusung masuk.",
      "Lot kedai yang disewa memerlukan kerjasama penyewa untuk menutup unit; berikan nombor mereka dan bukan tuan tanah.",
    ],
    zh: [
      "后巷整个早上都有罗里上落货；早上七点或下午四点后的时段，通常是唯一可行的窗口。",
      "有些店屋排完全没有后巷，室外机要从前面作业 —— 这需要业主同意。",
      "排后面的单层房屋走一条货车可能进不去的巷子；讲一声，我们抬进去。",
      "出租店屋要租客配合停一台机；请给租客联络方式，不是房东的。",
    ],
  },
  faqs: {
    en: [
      {
        question: "My Pandamaran shophouse trips when the air-cond and the chiller run together. Can it be fixed?",
        answer:
          "Yes, and it should be fixed properly rather than worked around. The air-conditioner needs its own circuit with a correctly rated breaker and cable; sharing with a chiller or a rice cooker will keep tripping and will eventually damage a compressor. It is a small electrical job with a large safety return.",
      },
      {
        question: "The condensate runs down the front wall onto the pavement. Is that allowed?",
        answer:
          "It depends on the row and the local council's view, and it is a frequent source of neighbour complaints. The durable answer is a small condensate pump taking the water to a proper outlet. We can advise which option suits your building before doing anything.",
      },
    ],
    ms: [
      {
        question: "Lot kedai saya di Pandamaran melompat apabila penghawa dingin dan penyejuk berjalan serentak. Boleh dibaiki?",
        answer:
          "Boleh, dan ia patut dibaiki dengan betul dan bukan diakali. Penghawa dingin memerlukan litar sendiri dengan pemutus dan kabel berkadar betul; berkongsi dengan penyejuk atau periuk nasi akan terus melompat dan akhirnya merosakkan kompresor. Ia kerja elektrik kecil dengan pulangan keselamatan yang besar.",
      },
      {
        question: "Kondensat mengalir turun dinding hadapan ke kaki lima. Adakah itu dibenarkan?",
        answer:
          "Ia bergantung pada deretan dan pandangan pihak berkuasa tempatan, dan ia punca aduan jiran yang kerap. Jawapan tahan lama ialah pam kondensat kecil yang membawa air ke alur keluar yang betul. Kami boleh nasihatkan pilihan yang sesuai dengan bangunan anda sebelum berbuat apa-apa.",
      },
    ],
    zh: [
      {
        question: "我的班达马兰店屋，冷气和冷藏柜一起开就跳闸，能修吗？",
        answer:
          "能，而且应该正经修，不是绕过去。冷气要自己的回路，配额定正确的断路器和电线；跟冷藏柜或电饭锅共用，会一直跳，最后烧坏压缩机。这是个小电工活，换回的安全性很大。",
      },
      {
        question: "冷凝水顺前墙流到人行道，这样允许吗？",
        answer:
          "要看哪一排、地方议会怎么看，而且这是邻居投诉的常见来源。长久的做法是装个小冷凝水泵，把水送到正当出口。动手之前，我们可以先给适合您这栋楼的方案。",
      },
    ],
  },
  nearby: ["klang", "port-klang", "bukit-tinggi", "bandar-botanic", "shah-alam"],
  postcodes: ["42000"],
  confirmed: true,
};
