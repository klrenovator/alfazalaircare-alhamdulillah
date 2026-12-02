import type { AreaContent } from "@/lib/content/types";

/**
 * Selangor expansion, batch five: the western Shah Alam townships and the
 * northern Klang belt out towards Kapar.
 */

export const setiaEcoPark: AreaContent = {
  slug: "setia-eco-park",
  kind: "subtown",
  name: { en: "Setia Eco Park", ms: "Setia Eco Park", zh: "实达生态园" },
  region: { en: "Selangor", ms: "Selangor", zh: "雪兰莪" },
  parent: { en: "Shah Alam", ms: "Shah Alam", zh: "莎阿南" },
  headline: {
    en: "Air-Cond Service in Setia Eco Park",
    ms: "Servis Aircond di Setia Eco Park",
    zh: "实达生态园空调服务",
  },
  summary: {
    en: "Large gated houses around lakes and planted verges, where the trees and water that sell the estate are also what load every outdoor coil.",
    ms: "Rumah berpagar besar di sekitar tasik dan bahu jalan bertanam, di mana pokok dan air yang menjual estet ini juga yang membebani setiap gegelung luar.",
    zh: "围绕湖泊与绿化带的大型围篱住宅 —— 卖点所在的树与水，也正好是让每片室外盘管超负荷的原因。",
  },
  intro: {
    en: [
      "Setia Eco Park was sold on its landscape, and the landscape is real: lakes, mature trees, planted verges and wide setbacks. That design is pleasant to live in and demanding to maintain, because every outdoor unit in the estate sits in shade, leaf litter and air that stays humid for most of the year.",
      "The houses are big. Bungalows and semi-Ds here commonly run four to six indoor units through two condensers, with pipework that disappears into ceilings and bulkheads. When one room stops cooling the cause is usually a branch line or a condenser, and finding it means knowing how the house was wired, not just how the unit behaves.",
      "Access is managed and consistent: guardhouse, resident authorisation, a named technician and an agreed window. The estate also has rules about changing anything visible from the street, which matters the moment an outdoor unit needs to be relocated rather than washed.",
    ],
    ms: [
      "Setia Eco Park dijual atas landskapnya, dan landskapnya nyata: tasik, pokok matang, bahu jalan bertanam dan anjakan lebar. Reka bentuk itu menyenangkan untuk didiami dan menuntut untuk diselenggara, kerana setiap unit luar dalam estet ini berada dalam teduhan, daun kering dan udara yang kekal lembap sepanjang tahun.",
      "Rumahnya besar. Banglo dan semi-D di sini lazimnya menjalankan empat hingga enam unit dalaman melalui dua kondenser, dengan paip yang hilang ke dalam siling dan rasuk. Apabila satu bilik berhenti menyejuk, puncanya biasanya talian cawangan atau kondenser, dan mencarinya bermakna mengetahui bagaimana rumah itu didawai, bukan hanya bagaimana unit itu berkelakuan.",
      "Akses diurus dan konsisten: pondok pengawal, kebenaran penduduk, juruteknik bernama dan tetingkap yang dipersetujui. Estet juga mempunyai peraturan tentang mengubah apa-apa yang kelihatan dari jalan, yang penting sebaik sahaja unit luar perlu dialihkan dan bukan sekadar dicuci.",
    ],
    zh: [
      "实达生态园卖的是景观，而景观是真的：湖、成熟树木、绿化带和宽退线。这种设计住起来舒服、维护起来讲究，因为园区里每一台室外机都在遮荫、落叶和一年大半时间潮湿的空气里。",
      "房子很大。这里的独立屋与半独立一般四到六台室内机、由两个冷凝器供，管路藏进天花和假梁。某一间不冷，原因多在支管或冷凝器；要找到它，得知道这栋房子当初怎么走线，而不只是看那台机。",
      "进出是统一管理的：守卫亭、住户授权、指定技师、约好的时段。园区对「从街上看得见的改动」也有规定，所以一旦室外机要移位而不是清洗，就会碰到这些规矩。",
    ],
  },
  buildings: {
    en: [
      "Bungalows with four to six indoor units on two condensers",
      "Semi-detached houses with concealed pipework in ceiling bulkheads",
      "Cluster homes in the later phases, with shared rear service lanes",
      "Clubhouse and lakefront facilities with cassette units",
      "A small commercial corner with clinics and a café",
    ],
    ms: [
      "Banglo dengan empat hingga enam unit dalaman pada dua kondenser",
      "Rumah sesebuah dengan paip tersembunyi dalam rasuk siling",
      "Rumah kluster dalam fasa kemudian, dengan lorong servis belakang kongsi",
      "Kemudahan rumah kelab dan tepi tasik dengan unit kaset",
      "Sudut komersial kecil dengan klinik dan kafe",
    ],
    zh: [
      "独立屋，四到六台室内机、配两个冷凝器",
      "半独立屋，管路藏在假梁里",
      "后期阶段的围篱式住宅，共用后巷",
      "会所与湖畔设施，用嵌入式机组",
      "小型商业角落，诊所与咖啡馆",
    ],
  },
  localIssues: {
    en: [
      {
        title: "Canopy shade and leaf litter",
        body: "Trees that make the street are also dropping into every condenser. A coil face packed with leaf fragments and blossom cannot pass air, and the unit fails on exactly the hot afternoons when the shade is doing its least. Six-monthly rinses are standard here.",
      },
      {
        title: "Humidity from the lakes",
        body: "Houses near the water hold moisture, and a unit that is switched off stays damp inside. Running it on fan for twenty minutes after use and washing the filter monthly does more against mould than any spray. We see the difference between lakeside rows and the higher streets.",
      },
      {
        title: "Estate rules on visible change",
        body: "Moving an outdoor unit or changing a screen needs approval because the frontage is managed. That is not an obstacle to a service — only to a relocation. We ask which one the job needs before quoting, so nobody is surprised by a submission.",
      },
    ],
    ms: [
      {
        title: "Teduhan kanopi dan daun kering",
        body: "Pokok yang menjadikan jalan ini juga menjatuhkan daun ke setiap kondenser. Muka gegelung yang penuh serpihan daun dan bunga tidak boleh melalukan udara, dan unit gagal tepat pada petang panas apabila teduhan paling sedikit membantu. Bilasan setiap enam bulan adalah standard di sini.",
      },
      {
        title: "Kelembapan dari tasik",
        body: "Rumah dekat air menahan kelembapan, dan unit yang dimatikan kekal lembap di dalam. Menjalankannya pada mod kipas dua puluh minit selepas guna dan mencuci penapis setiap bulan melakukan lebih terhadap kulat daripada mana-mana semburan. Kami nampak perbezaan antara deretan tepi tasik dan jalan lebih tinggi.",
      },
      {
        title: "Peraturan estet tentang perubahan kelihatan",
        body: "Mengalihkan unit luar atau menukar skrin memerlukan kelulusan kerana fasad diurus. Itu bukan halangan untuk servis — hanya untuk pengalihan. Kami bertanya yang mana kerja itu perlukan sebelum menyebut harga, supaya tiada siapa terkejut dengan penyerahan.",
      },
    ],
    zh: [
      {
        title: "树冠遮荫与落叶",
        body: "把这条街变好看的树，也正把叶子往每一台冷凝器里掉。盘管表面塞满碎叶和花屑就过不了风，而它失效的时刻，正好是遮荫最帮不上忙的热下午。这里六个月冲洗一次是标准。",
      },
      {
        title: "湖带来的潮气",
        body: "靠水的房子含水，关掉的机组内部一直湿。用完开送风二十分钟、每月洗滤网，比任何喷剂都管用。靠湖那几排和地势高的街道，我们看得出差别。",
      },
      {
        title: "园区对可见改动的规定",
        body: "挪室外机或换屏风要批，因为门面是统一管的。这不影响清洗，只影响移位。报价前我们会先问这单需要哪一种，免得有人到提交那一步才发现。",
      },
    ],
  },
  access: {
    en: [
      "Guardhouse registration plus resident authorisation for the vehicle; a crew without a name on the list is turned away.",
      "Long driveways mean equipment is carried from the gate unless the guard allows the van in.",
      "Relocating an outdoor unit needs estate approval; a service visit does not.",
      "Weekday daytime the estate is quiet, so those slots clear fastest.",
    ],
    ms: [
      "Pendaftaran pondok pengawal serta kebenaran penduduk untuk kenderaan; krew tanpa nama dalam senarai dihalang.",
      "Laman masuk panjang bermakna peralatan diusung dari pintu pagar kecuali pengawal membenarkan van masuk.",
      "Mengalihkan unit luar memerlukan kelulusan estet; lawatan servis tidak.",
      "Siang hari bekerja estet ini tenang, jadi slot itu paling cepat kosong.",
    ],
    zh: [
      "守卫亭登记加住户授权车辆；名单上没有名字的队伍会被挡回。",
      "车道长，除非保安放行货车，器材要从门口抬进去。",
      "室外机移位要园区批准；单纯清洗不用。",
      "工作日白天园区很静，那些时段最快被订走。",
    ],
  },
  faqs: {
    en: [
      {
        question: "How often should units here be washed, with all the trees?",
        answer:
          "Twice a year for anything under canopy, and once a year for units in the open. The indoor filter still needs washing monthly by whoever lives there — that is not something a service visit can cover for twelve months. Coils packed with leaf litter are the most common cause of a weak unit in this estate.",
      },
      {
        question: "Can you move an outdoor unit on the facade?",
        answer:
          "We can recommend it and do it, but the estate has to approve the change first because the frontage is managed. Most calls like that are about a condenser that cannot breathe in a screened recess. We assess whether it needs relocation or just clearance, and only the first one needs a submission.",
      },
    ],
    ms: [
      {
        question: "Berapa kerap unit di sini perlu dicuci, dengan pokok sebanyak ini?",
        answer:
          "Dua kali setahun untuk apa-apa di bawah kanopi, dan sekali setahun untuk unit di kawasan terbuka. Penapis dalaman masih perlu dicuci setiap bulan oleh penghuni — itu bukan sesuatu yang lawatan servis boleh tanggung untuk dua belas bulan. Gegelung penuh daun kering ialah punca paling biasa unit lemah di estet ini.",
      },
      {
        question: "Bolehkah anda mengalihkan unit luar pada fasad?",
        answer:
          "Kami boleh mencadangkan dan melakukannya, tetapi estet perlu meluluskan perubahan dahulu kerana fasad diurus. Kebanyakan panggilan sebegitu berkaitan kondenser yang tidak boleh bernafas dalam ruang berskrin. Kami menilai sama ada ia perlukan pengalihan atau hanya ruang, dan hanya yang pertama memerlukan penyerahan.",
      },
    ],
    zh: [
      {
        question: "这里树这么多，机组多久洗一次？",
        answer:
          "树冠下的每半年一次，空旷位置的一年一次。室内滤网还是由住的人每月洗 —— 那不是一次上门能管十二个月的事。在这个园区，盘管塞满落叶是机组乏力最常见的原因。",
      },
      {
        question: "外墙上的室外机能挪吗？",
        answer:
          "我们能建议也能做，但园区要先批，因为门面是统一管的。这类电话多半是冷凝器困在带屏风的凹位里喘不过气。我们会判断是需要移位，还是只要留出间隙 —— 只有前一种要提交申请。",
      },
    ],
  },
  nearby: ["setia-alam", "bukit-jelutong", "shah-alam", "denai-alam", "klang"],
  postcodes: ["40170"],
  confirmed: true,
};

export const elmina: AreaContent = {
  slug: "elmina",
  kind: "subtown",
  name: { en: "Elmina", ms: "Elmina", zh: "艾米纳" },
  region: { en: "Selangor", ms: "Selangor", zh: "雪兰莪" },
  parent: { en: "Shah Alam", ms: "Shah Alam", zh: "莎阿南" },
  headline: {
    en: "Air-Cond Service in Elmina",
    ms: "Servis Aircond di Elmina",
    zh: "艾米纳空调服务",
  },
  summary: {
    en: "A township built in quick phases, so half the air-conditioners here are still under the builder's defect period and the other half have just come out of it.",
    ms: "Bandar yang dibina dalam fasa pantas, jadi separuh penghawa dingin di sini masih dalam tempoh kecacatan pemaju dan separuh lagi baru keluar daripadanya.",
    zh: "快速分期建成的城镇 —— 这里一半的冷气还在发展商缺陷保修期，另一半刚过。",
  },
  intro: {
    en: [
      "Elmina is one of the newest large townships on the Guthrie corridor, and it was built fast. Whole streets were handed over within months of each other, which means the neighbourhood is full of houses at almost exactly the same age, with almost exactly the same list of first faults.",
      "That is useful rather than a complaint. The drains laid with barely any fall, the flare joints that were never pressure-tested and the condensers mounted tight to a wall appear in the same place on the same house type, so the second visit on a street takes less time than the first.",
      "The estate is also gated and managed, with guard registration and a set of rules about works. None of that stops a service; it just means the paperwork has to be right, and a crew that arrives without a name on the list does not get in.",
    ],
    ms: [
      "Elmina ialah salah satu bandar besar terbaharu di koridor Guthrie, dan ia dibina dengan cepat. Seluruh jalan diserahkan dalam jarak beberapa bulan antara satu sama lain, bermakna kejiranan ini penuh dengan rumah yang hampir sama usia, dengan senarai kerosakan pertama yang hampir sama.",
      "Itu berguna dan bukan aduan. Saliran yang diletakkan hampir tanpa kecerunan, sambungan flare yang tidak pernah diuji tekanan dan kondenser yang dipasang rapat ke dinding muncul di tempat yang sama pada jenis rumah yang sama, jadi lawatan kedua di satu jalan mengambil masa lebih singkat daripada yang pertama.",
      "Estet ini juga berpagar dan diurus, dengan pendaftaran pengawal dan satu set peraturan kerja. Semua itu tidak menghalang servis; ia hanya bermakna dokumen mesti betul, dan krew yang tiba tanpa nama dalam senarai tidak akan masuk.",
    ],
    zh: [
      "艾米纳是 Guthrie 走廊上最新的大型城镇之一，建得很快。整条街在几个月内陆续交屋，所以整个社区的房子几乎同龄，第一批毛病的清单也几乎一模一样。",
      "这是好事，不是抱怨。排水几乎没坡度、喇叭口从没打压、冷凝器贴墙装 —— 在同款房子的同一个位置出现，所以同一排的第二单总比第一单快。",
      "园区也是围篱管理的，要保安登记、有一套施工规矩。这些都不妨碍清洗，只是文件必须对；名单上没有名字的队伍进不去。",
    ],
  },
  buildings: {
    en: [
      "New terraces still inside the defect period, with two or three units",
      "Cluster homes and semi-Ds on the newer phases",
      "Low-rise apartment blocks near the town centre",
      "Shophouses with clinics, grocers and eateries",
      "School and community buildings with cassette units in the halls",
    ],
    ms: [
      "Teres baharu yang masih dalam tempoh kecacatan, dengan dua atau tiga unit",
      "Rumah kluster dan semi-D dalam fasa lebih baharu",
      "Blok apartmen rendah berhampiran pusat bandar",
      "Lot kedai dengan klinik, kedai runcit dan kedai makan",
      "Bangunan sekolah dan komuniti dengan unit kaset di dewan",
    ],
    zh: [
      "还在缺陷保修期内的新排屋，配两三台机",
      "新阶段的围篱式住宅与半独立",
      "镇中心附近的低层公寓",
      "店屋，诊所、杂货店与食店",
      "学校与社区建筑，礼堂用嵌入式机组",
    ],
  },
  localIssues: {
    en: [
      {
        title: "First-fault patterns that repeat street by street",
        body: "Because the phases went up together, the same defect shows up in the same house type one after another. That is why we ask which phase you are in: it tells us what to check first, and it means we are not charging you to rediscover something the neighbour already had fixed.",
      },
      {
        title: "Condensers against a boundary wall",
        body: "On the smaller plots the outdoor unit is fitted tight to a wall to keep the walkway clear. The coil face then cannot be reached, so it is never cleaned, and capacity falls quietly over two or three years. A bracket extension is a small job with a visible result.",
      },
      {
        title: "Defect periods that close quietly",
        body: "Most of these houses are inside a defect period that ends without anyone noticing. A drain that has no fall is the builder's responsibility until that date and yours afterwards. We document what we find so the claim is still open when it matters.",
      },
    ],
    ms: [
      {
        title: "Corak kerosakan pertama yang berulang jalan demi jalan",
        body: "Kerana fasanya dibina serentak, kecacatan yang sama muncul pada jenis rumah yang sama satu demi satu. Sebab itulah kami bertanya fasa mana anda diami: ia memberitahu apa yang perlu diperiksa dahulu, dan bermakna kami tidak mengenakan caj untuk menemui semula sesuatu yang jiran sudah baiki.",
      },
      {
        title: "Kondenser pada dinding sempadan",
        body: "Pada plot lebih kecil, unit luar dipasang rapat ke dinding untuk memastikan laluan lapang. Muka gegelung kemudian tidak boleh dicapai, jadi ia tidak pernah dicuci, dan kapasiti menurun senyap dalam dua tiga tahun. Sambungan pendakap ialah kerja kecil dengan hasil yang kelihatan.",
      },
      {
        title: "Tempoh kecacatan yang tamat tanpa disedari",
        body: "Kebanyakan rumah ini dalam tempoh kecacatan yang berakhir tanpa sesiapa perasan. Saliran tanpa kecerunan ialah tanggungjawab pemaju sehingga tarikh itu dan tanggungjawab anda selepasnya. Kami mendokumen apa yang ditemui supaya tuntutan masih terbuka apabila perlu.",
      },
    ],
    zh: [
      {
        title: "一街接一街重复的首批毛病",
        body: "因为分期同时起，同一个毛病在同款房子上一间接一间出现。这就是我们问您住哪一期：它告诉我们先查什么，也意味着不会让您花钱去重新发现邻居已经修过的问题。",
      },
      {
        title: "贴在地界墙上的冷凝器",
        body: "小地块为了走道通畅，室外机贴墙装。盘管表面随后就够不着，于是永远不清洗，两三年里冷量悄悄掉。把支架往外延一点，是小工程、看得到效果。",
      },
      {
        title: "悄悄到期的缺陷保修",
        body: "这些房子大多在保修期内，而到期没人提醒。排水没有坡度，在到期前是发展商的责任，之后是您的。我们会把发现记录下来，让索赔还来得及。",
      },
    ],
  },
  access: {
    en: [
      "Guard registration and, on most phases, a resident's authorisation for a contractor vehicle.",
      "Newer streets often have construction traffic and temporary closures — check before a morning slot.",
      "Small plots mean the van parks on the road; allow a few minutes for carrying in.",
      "Rear lanes are narrow and shared between two rows.",
    ],
    ms: [
      "Pendaftaran pengawal dan, pada kebanyakan fasa, kebenaran penduduk untuk kenderaan kontraktor.",
      "Jalan baharu sering mempunyai trafik pembinaan dan penutupan sementara — semak sebelum slot pagi.",
      "Plot kecil bermakna van parkir di jalan; sediakan beberapa minit untuk mengusung masuk.",
      "Lorong belakang sempit dan dikongsi antara dua deretan.",
    ],
    zh: [
      "保安登记，多数阶段还要住户授权承包商车辆。",
      "新路常有施工车流和临时封路 —— 约早上时段前先确认。",
      "地块小，货车只能停路边；预留几分钟搬运。",
      "后巷窄，两条排共用。",
    ],
  },
  faqs: {
    en: [
      {
        question: "My Elmina house is new and the ceiling below my unit is already staining. Who fixes it?",
        answer:
          "If the drain has no fall and you are inside the defect period, the builder does. Report it in writing, keep a photo with the date, and let us document the technical cause so the claim is specific. We will not sell you a repair that should be covered.",
      },
      {
        question: "Can the outdoor unit be moved out from the boundary wall?",
        answer:
          "In most cases yes, with a bracket extension. It gives the coil access for cleaning and lets the condenser reject heat properly instead of breathing into a wall. On these plots the management office usually wants to see the change first, so we raise it at quotation stage.",
      },
    ],
    ms: [
      {
        question: "Rumah saya di Elmina baharu dan siling di bawah unit saya sudah bernoda. Siapa yang baiki?",
        answer:
          "Jika saliran tiada kecerunan dan anda masih dalam tempoh kecacatan, pemaju yang baiki. Laporkan secara bertulis, simpan gambar bertarikh, dan biarkan kami mendokumen punca teknikal supaya tuntutan itu spesifik. Kami tidak akan menjual pembaikan yang sepatutnya ditanggung.",
      },
      {
        question: "Bolehkah unit luar dialihkan keluar dari dinding sempadan?",
        answer:
          "Dalam kebanyakan kes boleh, dengan sambungan pendakap. Ia memberi akses gegelung untuk dicuci dan membolehkan kondenser membuang haba dengan betul dan bukan bernafas ke dinding. Pada plot ini pejabat pengurusan biasanya mahu melihat perubahan dahulu, jadi kami bangkitkan pada peringkat sebut harga.",
      },
    ],
    zh: [
      {
        question: "我艾米纳的新房，机组下方天花已经有印子，谁修？",
        answer:
          "如果排水没有坡度、您还在缺陷保修期内，是发展商修。书面报备、留一张带日期的照片，再让我们把技术原因写成记录，索赔才具体。本该保修覆盖的修，我们不会卖给您。",
      },
      {
        question: "室外机能从地界墙旁边挪开吗？",
        answer:
          "多数情况可以，加长支架就行。这样盘管清洗够得着，冷凝器也能正常排热，而不是对着墙喘气。这些地块通常要管理处先看改动，所以我们在报价阶段就提出来。",
      },
    ],
  },
  nearby: ["denai-alam", "bukit-jelutong", "setia-alam", "sungai-buloh", "shah-alam"],
  postcodes: ["40160"],
  confirmed: true,
};

export const meru: AreaContent = {
  slug: "meru",
  kind: "town",
  name: { en: "Meru", ms: "Meru", zh: "美鲁" },
  region: { en: "Selangor", ms: "Selangor", zh: "雪兰莪" },
  parent: { en: "Klang", ms: "Klang", zh: "巴生" },
  headline: {
    en: "Air-Cond Service in Meru",
    ms: "Servis Aircond di Meru",
    zh: "美鲁空调服务",
  },
  summary: {
    en: "Klang's industrial north: factories and workshops along the main road, terraces and flats behind them, all sharing the same dusty air.",
    ms: "Utara perindustrian Klang: kilang dan bengkel di sepanjang jalan utama, teres dan flat di belakangnya, semuanya berkongsi udara berdebu yang sama.",
    zh: "巴生北部的工业区：主路旁是工厂与工坊，后面是排屋与组屋，全部共享同一口灰。",
  },
  intro: {
    en: [
      "Meru is where Klang's industry concentrates. Heavy and light factories, workshops, depots and equipment yards line the main road, and the housing that serves them fills the streets behind. It is a place of shift work, lorries and long hours, and the air-conditioning reflects that.",
      "The commercial work here is mostly offices and staff facilities attached to industrial buildings — a front office pod, a guardhouse, a canteen, a changing room. Those units run all day under a metal roof and are frequently undersized. A wash helps; the honest conversation is often about capacity.",
      "On the residential side the story is dust and distance. Coils take industrial particulate faster than in a suburb, and the housing is spread out enough that a single visit rarely covers neighbours. Both of those push towards scheduling by street rather than by house.",
    ],
    ms: [
      "Meru ialah tempat industri Klang tertumpu. Kilang berat dan ringan, bengkel, depoh dan laman peralatan membarisi jalan utama, dan perumahan yang melayaninya memenuhi jalan di belakang. Ia tempat kerja syif, lori dan jam panjang, dan penghawa dinginnya mencerminkan itu.",
      "Kerja komersial di sini kebanyakannya pejabat dan kemudahan kakitangan yang bersambung dengan bangunan industri — pod pejabat hadapan, pondok pengawal, kantin, bilik tukar. Unit itu beroperasi sepanjang hari di bawah bumbung logam dan kerap kurang saiz. Cucian membantu; perbualan jujur biasanya tentang kapasiti.",
      "Di bahagian kediaman, kisahnya habuk dan jarak. Gegelung menerima partikulat industri lebih cepat daripada di pinggir bandar, dan perumahannya cukup berselerak sehingga satu lawatan jarang meliputi jiran. Kedua-duanya mendorong penjadualan mengikut jalan dan bukan mengikut rumah.",
    ],
    zh: [
      "美鲁是巴生工业集中的地方。轻重工厂、工坊、车场与器材场排在主路两边，服务它们的人住在后面的街上。这里讲的是轮班、罗里和长工时，冷气也一样。",
      "这里的商业活多是附在工业建筑上的办公室与员工设施 —— 前办公隔间、守卫亭、食堂、更衣室。这些机组在铁皮屋顶下整天运转，而且常常配小了。清洗有用；老实的对话往往关于容量。",
      "住宅这边讲的是灰与距离。盘管积工业颗粒比郊区快，而住家又散得开，一趟往往盖不到邻居。这两点都在推动按街排期，而不是按户。",
    ],
  },
  buildings: {
    en: [
      "Factories and workshops with attached office pods and canteens",
      "Terraces in the streets behind the industrial estates",
      "Low-cost flats with external corridors and no lift",
      "Shophouses serving the factory shifts, with food and hardware",
      "Warehouse offices and equipment yards on the main road",
    ],
    ms: [
      "Kilang dan bengkel dengan pod pejabat dan kantin bersambung",
      "Teres di jalan di belakang estet perindustrian",
      "Flat kos rendah dengan koridor luar dan tanpa lif",
      "Lot kedai yang melayani syif kilang, dengan makanan dan perkakasan",
      "Pejabat gudang dan laman peralatan di jalan utama",
    ],
    zh: [
      "工厂与工坊，附带办公隔间与食堂",
      "工业区后方街道的排屋",
      "廉价组屋，外部走廊、无升降机",
      "服务工厂班次的店屋，饮食与五金",
      "主路旁的仓库办公室与器材场",
    ],
  },
  localIssues: {
    en: [
      {
        title: "Industrial particulate on the coil",
        body: "The dust here is not household dust; it settles into the fins as a grey film that a brush pushes further in. Coils need a proper rinse and sometimes a chemical clean, and units facing the main road need it every six months rather than yearly.",
      },
      {
        title: "Office pods under a metal roof",
        body: "A 25 square metre pod with a steel roof above it is often given a 1.0 HP unit, and in the afternoon it simply cannot hold. We size from the actual load, and where a change is needed we quote it instead of selling another wash that will not work.",
      },
      {
        title: "Shift work changes the booking",
        body: "Factory offices need cooling before the morning shift and cannot lose it mid-afternoon. Tell us the shift pattern when booking and the work is arranged around it, rather than at a convenient time for the crew.",
      },
    ],
    ms: [
      {
        title: "Partikulat industri pada gegelung",
        body: "Habuk di sini bukan habuk rumah; ia melekat ke dalam sirip sebagai lapisan kelabu yang ditolak berus lebih dalam. Gegelung memerlukan bilasan betul dan kadang-kadang cucian kimia, dan unit yang menghadap jalan utama memerlukannya setiap enam bulan dan bukan setahun sekali.",
      },
      {
        title: "Pod pejabat di bawah bumbung logam",
        body: "Pod 25 meter persegi dengan bumbung keluli di atasnya sering diberi unit 1.0 HP, dan pada waktu petang ia langsung tidak mampu. Kami menyaiZ dari beban sebenar, dan jika perubahan diperlukan kami sebut harga dan bukan menjual cucian lain yang tidak akan berkesan.",
      },
      {
        title: "Kerja syif mengubah tempahan",
        body: "Pejabat kilang memerlukan penyejukan sebelum syif pagi dan tidak boleh kehilangannya pada pertengahan petang. Beritahu corak syif semasa menempah dan kerja diatur mengikutnya, bukan pada waktu yang mudah untuk krew.",
      },
    ],
    zh: [
      {
        title: "盘管上的工业颗粒",
        body: "这里的灰不是家里的灰；它结进翅片，成一层灰色的膜，刷子只会把它推得更深。盘管要正经冲洗，有时要化学清洗；正对主路的机组要半年一次，不是一年一次。",
      },
      {
        title: "铁皮屋顶下的办公隔间",
        body: "25 平方米、上面是钢屋顶的隔间，常常配一台 1.0 HP，下午根本撑不住。我们按实际负荷算；需要改的地方就报价，而不是再卖一次没用的清洗。",
      },
      {
        title: "班次改变预约方式",
        body: "工厂办公室要在早班前有冷气，下午中段不能停。预约时把班表给我们，工程就照班表排，而不是照队伍方便的时间。",
      },
    ],
  },
  access: {
    en: [
      "Industrial estates need a visitor pass and a contact at the gate; give us the company and the person to ask for.",
      "Lorries occupy the loading areas from early morning; a mid-morning or post-3pm slot works best.",
      "Flats have no lift and no service bay, so the floor number decides the visit length.",
      "Some yards have no shade and no outdoor power point — we bring our own leads and work early.",
    ],
    ms: [
      "Estet perindustrian memerlukan pas pelawat dan kenalan di pintu; berikan nama syarikat dan orang yang perlu dicari.",
      "Lori menduduki kawasan memuat dari awal pagi; slot pertengahan pagi atau selepas 3 petang paling berkesan.",
      "Flat tiada lif dan tiada ruang servis, jadi nombor tingkat menentukan tempoh lawatan.",
      "Sesetengah laman tiada teduhan dan tiada titik kuasa luar — kami bawa kabel sendiri dan bekerja awal.",
    ],
    zh: [
      "工业区要访客证和门口的联系人；请给公司名和该找谁。",
      "罗里从清早就占着上落货区；上午中段或下午三点后最顺。",
      "组屋没电梯也没工作车位，楼层决定这趟多久。",
      "有些场地没遮荫、没室外电源 —— 我们自己带线，早点做。",
    ],
  },
  faqs: {
    en: [
      {
        question: "Do you service factory canteens and guardhouses in Meru?",
        answer:
          "Yes, and they are most of the industrial work here. Those units run long hours under metal roofs, and many are undersized for the space. We clean them, and where the real problem is capacity we say so and quote a change rather than booking a second wash.",
      },
      {
        question: "How often do coils need cleaning this close to the factories?",
        answer:
          "Every six months for units facing the industrial lots, and every nine to twelve for the housing streets further back. The dust here binds into the fins, so a brush alone does not restore airflow — the coil needs water and, in bad cases, a chemical clean.",
      },
    ],
    ms: [
      {
        question: "Adakah anda menservis kantin kilang dan pondok pengawal di Meru?",
        answer:
          "Ya, dan itulah sebahagian besar kerja industri di sini. Unit itu beroperasi jam panjang di bawah bumbung logam, dan banyak yang kurang saiz untuk ruangnya. Kami mencucinya, dan jika masalah sebenar ialah kapasiti kami beritahu dan sebut harga perubahan dan bukan menempah cucian kedua.",
      },
      {
        question: "Berapa kerap gegelung perlu dicuci sehampir ini dengan kilang?",
        answer:
          "Setiap enam bulan untuk unit yang menghadap lot perindustrian, dan setiap sembilan hingga dua belas bulan untuk jalan perumahan lebih ke belakang. Habuk di sini mengikat ke dalam sirip, jadi berus sahaja tidak memulihkan aliran udara — gegelung memerlukan air dan, dalam kes teruk, cucian kimia.",
      },
    ],
    zh: [
      {
        question: "美鲁的工厂食堂和守卫亭你们做吗？",
        answer:
          "做，而且那是这里工业活的大部分。这些机组在铁皮屋顶下长时间运转，很多还对空间偏小。我们会清洗；如果真正的问题是容量，我们会直说并报改动的价，而不是再约一次清洗。",
      },
      {
        question: "离工厂这么近，盘管多久要洗一次？",
        answer:
          "正对工业地块的每六个月一次，靠后住宅街的九到十二个月一次。这里的灰会结进翅片，光用刷子恢复不了风量 —— 盘管要水冲，严重时还要化学清洗。",
      },
    ],
  },
  nearby: ["klang", "kapar", "setia-alam", "bukit-tinggi", "shah-alam"],
  postcodes: ["41050"],
  confirmed: true,
};

export const kapar: AreaContent = {
  slug: "kapar",
  kind: "town",
  name: { en: "Kapar", ms: "Kapar", zh: "加埔" },
  region: { en: "Selangor", ms: "Selangor", zh: "雪兰莪" },
  parent: { en: "Klang", ms: "Klang", zh: "巴生" },
  headline: {
    en: "Air-Cond Service in Kapar",
    ms: "Servis Aircond di Kapar",
    zh: "加埔空调服务",
  },
  summary: {
    en: "Coastal Klang, where the sea breeze carries salt that eats outdoor units years before their time and the housing runs from kampung lots to new estates.",
    ms: "Klang pesisir, di mana bayu laut membawa garam yang memakan unit luar bertahun-tahun lebih awal dan perumahannya dari lot kampung hingga estet baharu.",
    zh: "巴生沿海 —— 海风带来的盐会提前几年吃掉室外机，住宅则从甘榜地块一路到新社区。",
  },
  intro: {
    en: [
      "Kapar runs along the coast north of Port Klang, a mixture of fishing settlement, industry and newer housing. It is one of the few places in our coverage where the sea is close enough to matter to a mechanical installation: salt settles on every outdoor coil within a couple of kilometres of the shore.",
      "The housing mix is wide. There are kampung houses on original lots, 1980s terraces, low-cost flats and, more recently, gated estates built for families priced out of Klang town. Each needs a different conversation, and the coastal corrosion question sits underneath all of them.",
      "Practically, Kapar also means travel. It is on the northern edge of the Klang district, so visits are planned with other jobs on the same run. That does not change the price, but it does mean a day or two of notice makes a real difference.",
    ],
    ms: [
      "Kapar terbentang di sepanjang pantai utara Pelabuhan Klang, campuran penempatan nelayan, industri dan perumahan baharu. Ia salah satu daripada sedikit tempat dalam liputan kami di mana laut cukup dekat untuk memberi kesan pada pemasangan mekanikal: garam melekat pada setiap gegelung luar dalam jarak beberapa kilometer dari pantai.",
      "Campuran perumahannya luas. Terdapat rumah kampung di lot asal, teres 1980-an, flat kos rendah dan, baru-baru ini, estet berpagar yang dibina untuk keluarga yang tidak mampu membeli di bandar Klang. Setiap satu memerlukan perbualan berbeza, dan persoalan kakisan pesisir berada di bawah semuanya.",
      "Secara praktikal, Kapar juga bermakna perjalanan. Ia di pinggir utara daerah Klang, jadi lawatan dirancang bersama kerja lain dalam laluan sama. Itu tidak mengubah harga, tetapi ia bermakna notis sehari dua membuat perbezaan nyata.",
    ],
    zh: [
      "加埔沿着巴生港以北的海岸延伸，是渔村、工业和较新住宅的混合。这是我们覆盖范围里少数「海近到会影响机械安装」的地方之一：离岸几公里内的每一片室外盘管上都会积盐。",
      "住房类型很宽。原地段上的甘榜屋、1980 年代排屋、廉价组屋，还有近年为买不起巴生市区房子的家庭建的围篱社区。每一种要讲的话都不一样，而沿海腐蚀这个问题压在全部之下。",
      "实际层面，加埔也意味着路程。它在巴生区的北缘，所以来一趟会跟同一路线上的其他活一起排。价格不变，但提前一两天讲，差别很大。",
    ],
  },
  buildings: {
    en: [
      "Kampung houses on original coastal lots, many extended",
      "1980s terraces in the older residential streets",
      "Low-cost flats and walk-ups with external corridors",
      "Newer gated estates on the inland side of the main road",
      "Fishing premises, workshops and small factories near the shore",
    ],
    ms: [
      "Rumah kampung di lot pesisir asal, banyak diperluas",
      "Teres 1980-an di jalan kediaman lama",
      "Flat kos rendah dan rumah bertingkat dengan koridor luar",
      "Estet berpagar baharu di sebelah darat jalan utama",
      "Premis nelayan, bengkel dan kilang kecil berhampiran pantai",
    ],
    zh: [
      "海岸原地段上的甘榜屋，很多扩建过",
      "老住宅街的 1980 年代排屋",
      "廉价组屋与多层楼，外部走廊",
      "主路靠内陆一侧的新围篱社区",
      "岸边渔获场所、工坊与小工厂",
    ],
  },
  localIssues: {
    en: [
      {
        title: "Salt that takes the anchors first",
        body: "Within a couple of kilometres of the shore, brackets fail at the fixing rather than the arm. A bracket can look sound and be holding on rust. We check and replace anchors on every coastal visit, and we say plainly when a bracket should not be reused.",
      },
      {
        title: "Coil fins gone by year seven",
        body: "Aluminium fins on a coastal unit lose their coating and then their metal. Once they crumble at a touch, cleaning cannot bring the capacity back and the honest recommendation is replacement. We show the coil before advising either way.",
      },
      {
        title: "Kampung walls and old boards",
        body: "Timber and half-brick walls need spreader plates or a frame, and 1980s boards carrying three units will trip when everything starts together. Both are ordinary jobs done properly, not complications to quote around.",
      },
    ],
    ms: [
      {
        title: "Garam yang mengambil penambat dahulu",
        body: "Dalam jarak beberapa kilometer dari pantai, pendakap gagal pada pengikat dan bukan lengan. Pendakap boleh kelihatan kukuh dan bergantung pada karat. Kami memeriksa dan mengganti penambat pada setiap lawatan pesisir, dan kami nyatakan terus apabila pendakap tidak patut digunakan semula.",
      },
      {
        title: "Sirip gegelung habis pada tahun ketujuh",
        body: "Sirip aluminium pada unit pesisir kehilangan salutan dan kemudian logamnya. Setelah hancur apabila disentuh, cucian tidak boleh memulihkan kapasiti dan saranan jujur ialah penggantian. Kami tunjukkan gegelung sebelum menasihatkan mana-mana arah.",
      },
      {
        title: "Dinding kampung dan papan lama",
        body: "Dinding kayu dan separuh bata memerlukan plat penyebar atau rangka, dan papan 1980-an yang memikul tiga unit akan melompat apabila semuanya bermula serentak. Kedua-duanya kerja biasa yang dibuat dengan betul, bukan komplikasi untuk disebut harga keliling.",
      },
    ],
    zh: [
      {
        title: "盐先吃掉锚栓",
        body: "离岸几公里内，支架是固定件先坏，不是摆臂先坏。看起来结实的支架，可能全靠锈撑着。沿海每一趟我们都会检查和更换锚栓，也会直接讲哪个支架不该再用。",
      },
      {
        title: "第七年就报废的翅片",
        body: "沿海机组的铝翅片先掉涂层，然后掉金属。一碰就碎之后，清洗拿不回冷量，老实的建议就是换新。无论建议哪一边，我们都会先把盘管给您看。",
      },
      {
        title: "甘榜墙与老电箱",
        body: "木墙、半砖墙要垫板或框架；1980 年代电箱扛三台机，一起启动就跳。这两件都是照规矩做的普通活，不是拿来绕圈子报价的复杂情况。",
      },
    ],
  },
  access: {
    en: [
      "Some coastal lanes are unsealed and sandy; tell us if the last stretch needs a 4x4 or a carry.",
      "Kampung lots often have no street number — send a pin and a landmark.",
      "New estates need guard registration and, in most, a resident's authorisation.",
      "Kapar is the northern edge of our run, so a day's notice usually means a better window.",
    ],
    ms: [
      "Sesetengah lorong pesisir tidak bertar dan berpasir; beritahu jika bahagian akhir memerlukan 4x4 atau usungan.",
      "Lot kampung sering tiada nombor jalan — hantar pin dan mercu tanda.",
      "Estet baharu memerlukan pendaftaran pengawal dan, pada kebanyakan, kebenaran penduduk.",
      "Kapar ialah pinggir utara laluan kami, jadi notis sehari biasanya memberi tetingkap lebih baik.",
    ],
    zh: [
      "有些海边巷子是沙泥路；如果最后一段要四驱或用人抬，请讲。",
      "甘榜地块常常没有门牌 —— 发定位和一个地标。",
      "新社区要保安登记，多数还要住户授权。",
      "加埔是我们路线的北缘，提前一天讲通常能排到更好的时段。",
    ],
  },
  faqs: {
    en: [
      {
        question: "Is my outdoor unit near the sea worth repairing?",
        answer:
          "It depends on the fins, not the age. If they crumble at a touch, no wash restores the capacity and replacement is the honest answer. If the fin pack is intact and only the casing and anchors are corroded, a clean plus new fixings will give several more years.",
      },
      {
        question: "Do you charge extra for Kapar because of the distance?",
        answer:
          "No. The service prices are the same across our coverage. What changes is planning: Kapar is on the northern edge, so the visit is grouped with other jobs on that run and a day or two of notice helps. Send your postcode and we will give a realistic window.",
      },
    ],
    ms: [
      {
        question: "Adakah unit luar saya berhampiran laut berbaloi dibaiki?",
        answer:
          "Ia bergantung pada sirip, bukan usia. Jika hancur apabila disentuh, tiada cucian memulihkan kapasiti dan penggantian ialah jawapan jujur. Jika paket sirip masih utuh dan hanya selongsong serta penambat berkarat, cucian serta pengikat baharu akan memberi beberapa tahun lagi.",
      },
      {
        question: "Adakah anda mengenakan caj tambahan untuk Kapar kerana jarak?",
        answer:
          "Tidak. Harga servis sama di seluruh liputan kami. Yang berubah ialah perancangan: Kapar di pinggir utara, jadi lawatan dikumpulkan dengan kerja lain dalam laluan itu dan notis sehari dua membantu. Hantar poskod anda dan kami akan berikan tetingkap realistik.",
      },
    ],
    zh: [
      {
        question: "我靠海的室外机还值得修吗？",
        answer:
          "看翅片，不看机龄。一碰就碎，洗多少次都拿不回冷量，换新才是老实的答案。翅片完好、只是外壳和锚栓锈了，清洗加换固定件还能再用几年。",
      },
      {
        question: "加埔因为路远会加钱吗？",
        answer:
          "不会。服务价格在整个覆盖范围一样。变的是排法：加埔在北缘，那一趟会跟同路线的活并在一起，提前一两天讲就有帮助。发个邮区来，我们给一个现实的时段。",
      },
    ],
  },
  nearby: ["klang", "meru", "port-klang", "kuala-selangor", "bukit-tinggi"],
  postcodes: ["42200"],
  confirmed: true,
};
