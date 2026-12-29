import type { AreaContent } from "@/lib/content/types";

/**
 * Batch 4 — the two tiers that were thin.
 *
 * A sub-town here is a neighbourhood people name when giving directions but that
 * never had its own local authority: Bandar Utama, Sri Petaling, Taman Desa,
 * Putra Heights. A kampung is a village the city grew around, and each one has a
 * land-status story that explains its building stock.
 */

export const bandarUtama: AreaContent = {
  slug: "bandar-utama",
  kind: "subtown",
  name: { en: "Bandar Utama", ms: "Bandar Utama", zh: "万达镇" },
  region: { en: "Selangor", ms: "Selangor", zh: "雪兰莪" },
  parent: { en: "Petaling", ms: "Petaling", zh: "八打灵" },
  headline: {
    en: "Air-Cond Service in Bandar Utama",
    ms: "Servis Aircond di Bandar Utama",
    zh: "万达镇空调服务",
  },
  summary: {
    en: "A planned township built around a mall and a school run — which means every unit here runs on the same two peak hours as its neighbours.",
    ms: "Bandar terancang yang dibina mengelilingi pusat beli-belah dan perjalanan ke sekolah — bermakna setiap unit di sini beroperasi pada dua jam puncak yang sama.",
    zh: "围绕一座商场和一条接送孩子的路线规划出来的城镇 —— 意味着这里每一台机都在同样两个小时里满负荷。",
  },
  intro: {
    en: [
      "Bandar Utama was planned as an integrated township, and that shows in the housing: mostly link houses and semi-detached homes from the 1990s and 2000s, generous floor areas, and a lot of bedrooms with a single wall unit that has been in place since handover.",
      "The distinguishing feature for air-cond work is synchronisation. Because the township fills and empties on a school-and-office rhythm, every condenser in a row starts within about fifteen minutes of every other. On a hot afternoon that means the row's electrical supply is loaded simultaneously, and marginal capacitors and marginal supplies both fail at that exact moment — usually in March or April.",
      "The other local pattern is renovation. These houses are now at the age where kitchens are being extended and rooms converted, and each renovation disturbs a pipe run that was installed twenty years earlier. We do a lot of re-routing work here, and we always trace the existing drain before opening a ceiling.",
    ],
    ms: [
      "Bandar Utama dirancang sebagai bandar bersepadu, dan itu kelihatan pada perumahannya: kebanyakannya rumah berangkai dan separa berasingan dari 1990-an dan 2000-an, keluasan lantai lapang, dan banyak bilik tidur dengan satu unit dinding yang telah ada sejak serahan.",
      "Ciri yang membezakannya untuk kerja aircond ialah penyegerakan. Kerana bandar ini dipenuhi dan dikosongkan mengikut irama sekolah dan pejabat, setiap kondenser dalam satu deretan bermula dalam kira-kira lima belas minit antara satu sama lain. Pada petang panas itu bermakna bekalan elektrik deretan itu dibebani serentak, dan kapasitor marginal serta bekalan marginal kedua-duanya gagal pada saat itu — biasanya Mac atau April.",
      "Corak tempatan yang lain ialah pengubahsuaian. Rumah ini kini pada usia di mana dapur disambung dan bilik diubah, dan setiap pengubahsuaian mengganggu laluan paip yang dipasang dua puluh tahun lalu. Kami banyak melakukan kerja laluan semula di sini, dan kami sentiasa menjejak saliran sedia ada sebelum membuka siling.",
    ],
    zh: [
      "万达镇是按综合城镇规划的，这一点在房子上看得出来：大多是 1990 和 2000 年代的连栋屋与半独立，面积宽松，而很多卧室里装的还是交屋时那一台壁挂机。",
      "对空调工程来说，它的特征是「同步」。因为这个镇按学校和公司的节奏装满又清空，一条街上每台冷凝器几乎都在十五分钟内先后启动。炎热的下午，这条街的供电同时被拉满，而临界电容和临界供电都会在那一刻失效 —— 通常在三、四月。",
      "另一个本地模式是装修。这些房子到了扩建厨房、改房的年纪，而每一次装修都会动到二十年前铺的那条管路。我们在这里做很多改道，而且永远先探清原有排水，再拆天花板。",
    ],
  },
  buildings: {
    en: [
      "1990s–2000s link houses and semi-detached homes with original air-cond points",
      "Extended kitchens and converted rooms where pipe runs were disturbed",
      "Condominiums around the Bandar Utama retail core with managed lift access",
      "Shop-offices along the commercial spine with cassette units on the upper floors",
    ],
    ms: [
      "Rumah berangkai dan separa berasingan 1990-an–2000-an dengan titik aircond asal",
      "Dapur yang disambung dan bilik yang diubah di mana laluan paip terganggu",
      "Kondominium di sekitar teras runcit Bandar Utama dengan akses lif terurus",
      "Kedai-pejabat sepanjang tulang belakang komersial dengan unit cassette di tingkat atas",
    ],
    zh: [
      "1990–2000 年代的连栋屋与半独立，空调点仍是原装",
      "扩建的厨房与改过的房间，管路被动过",
      "万达零售核心周边的公寓，电梯需管理处安排",
      "商业主轴沿线的店屋办公，楼上用嵌入式机",
    ],
  },
  localIssues: {
    en: [
      {
        title: "Every unit in the row starting at once",
        body: "The school-run rhythm synchronises compressor starts across a whole street. That load spike is when a capacitor at the edge of tolerance finally fails, and it is why 'it worked this morning' is a common description here. Checking capacitor values during a service costs nothing and prevents it.",
      },
      {
        title: "Twenty-year-old pipe runs opened by renovation",
        body: "Kitchen extensions and room conversions regularly cut or re-route the original copper. When the run changes length, the charge changes with it, and nobody re-charges. That is how a house ends up with one room that never quite cools after a renovation.",
      },
      {
        title: "Drains re-routed into the nearest wall",
        body: "Renovation contractors are not air-cond technicians, and the drain often ends up in a cavity because that was where the old hole was. It works for a year and then stains the new ceiling. We trace and re-terminate rather than just clearing.",
      },
    ],
    ms: [
      {
        title: "Setiap unit dalam deretan bermula serentak",
        body: "Irama perjalanan ke sekolah menyegerakkan permulaan kompressor di seluruh jalan. Lonjakan beban itulah apabila kapasitor pada pinggir toleransi akhirnya gagal, dan itulah sebabnya 'pagi tadi boleh' ialah penerangan biasa di sini. Memeriksa nilai kapasitor semasa servis tidak memerlukan kos dan menghalangnya.",
      },
      {
        title: "Laluan paip dua puluh tahun dibuka oleh pengubahsuaian",
        body: "Sambungan dapur dan perubahan bilik kerap memotong atau mengalihkan tembaga asal. Apabila laluan berubah panjang, casnya berubah bersamanya, dan tiada siapa mengisi semula. Itulah cara sebuah rumah berakhir dengan satu bilik yang tidak pernah cukup sejuk selepas pengubahsuaian.",
      },
      {
        title: "Saliran dialihkan ke dinding terdekat",
        body: "Kontraktor pengubahsuaian bukan juruteknik aircond, dan saliran sering berakhir dalam rongga kerana di situlah lubang lama. Ia berfungsi setahun dan kemudian mengotorkan siling baharu. Kami menjejak dan menamatkan semula dan bukan hanya membersihkan.",
      },
    ],
    zh: [
      {
        title: "一条街上所有机器同时启动",
        body: "接送孩子的节奏，让整条街的压缩机启动同步了。正是那一记负荷尖峰，让一个处在容差边缘的电容终于失效 —— 也是为什么这里的人常说「早上还好好的」。保养时测一下电容值不花钱，还能防住它。",
      },
      {
        title: "装修动到了二十年的管路",
        body: "扩建厨房、改房间，经常会切断或改道原来的铜管。管路一变长度，充注量就该跟着变，但没人重新充。一次装修之后，家里总有一个房间凉不下来 —— 就是这么来的。",
      },
      {
        title: "排水被改到最近的墙里",
        body: "装修承包商不是空调技师，排水常常就着旧洞塞进墙腔。它能撑一年，然后在新天花板上留下水渍。我们会追一遍走向、重新接出去，而不是只通一通。",
      },
    ],
  },
  access: {
    en: [
      "Gated precincts: guard-house registration and a named visitor per visit",
      "Renovation sites need the contractor's contact and a clear work area before we open a ceiling",
      "Paid parking enforced around the retail core; arrival slots are planned around it",
      "Condominium lift bookings must cover the full job, not just the wash",
    ],
    ms: [
      "Precinct berpagar: pendaftaran rumah pengawal dan pelawat bernama setiap lawatan",
      "Tapak pengubahsuaian memerlukan kenalan kontraktor dan kawasan kerja lapang sebelum kami membuka siling",
      "Parkir berbayar dikuatkuasakan di sekitar teras runcit; slot ketibaan dirancang mengikutnya",
      "Tempahan lif kondominium mesti meliputi keseluruhan kerja, bukan hanya cucian",
    ],
    zh: [
      "围篱小区：每次上门都要保安亭登记、报访客姓名",
      "装修现场要先拿到承包商联系方式、并腾出作业面，我们才拆天花板",
      "零售核心周边收费停车有执法；到场上车位按它来排",
      "公寓电梯预约必须覆盖整项工程，不只是那一次清洗",
    ],
  },
  nearby: ["damansara", "petaling-jaya", "taman-tun-dr-ismail", "mont-kiara", "kota-damansara"],
  postcodes: ["47800", "47400"],
  confirmed: true,
  faqs: {
    en: [
      {
        question: "Every unit on our street seems to fail in the same week. Can maintenance be staggered?",
        answer: "That is exactly what an annual contract is for. We spread the units across the year so nothing lands in the December peak, and price it per site after an assessment rather than from a list.",
      },
      {
        question: "We rent out a condo here and the turnaround is tight. Can the wash happen at handover?",
        answer: "Yes, and that is the best moment: the unit is empty, the wet wash can dry, and we photograph what was found so you have a record for the next tenant. Book it for the morning of the handover day.",
      },
    ],
    ms: [
      {
        question: "Semua unit di jalan kami nampak rosak pada minggu yang sama. Boleh jadualkan penyelenggaraan berperingkat?",
        answer: "Itulah tujuan kontrak tahunan. Kami sebarkan unit sepanjang tahun supaya tiada yang jatuh pada puncak Disember, dan harganya dinilai mengikut tapak selepas pemeriksaan, bukan daripada senarai.",
      },
      {
        question: "Kami menyewakan kondominium di sini dan masa pertukaran sangat ketat. Boleh cuci semasa serah kunci?",
        answer: "Boleh, dan itulah saat terbaik: unit kosong, cucian basah boleh kering, dan kami ambil gambar apa yang ditemui supaya anda ada rekod untuk penyewa seterusnya. Tempah pada pagi hari serah kunci.",
      },
    ],
    zh: [
      {
        question: "同一条街的机器好像同一周一起坏，保养能错开吗？",
        answer: "年度合约就是为这个而设。我们把各台机器摊在一整年里，避开十二月的高峰，并在现场评估后按项目报价，而不是套价目表。",
      },
      {
        question: "这里出租的公寓交屋时间很紧，能在交屋时洗吗？",
        answer: "可以，而且是最好的时机：房子空着，湿洗有时间干，我们也会拍照记录发现的问题，给下一位租客留个底。约在交屋当天上午。",
      },
    ],
  },
};

export const sriPetaling: AreaContent = {
  slug: "sri-petaling",
  kind: "subtown",
  name: { en: "Sri Petaling", ms: "Sri Petaling", zh: "大城堡（斯里八打灵）" },
  region: { en: "Kuala Lumpur", ms: "Kuala Lumpur", zh: "吉隆坡" },
  parent: { en: "Kuala Lumpur", ms: "Kuala Lumpur", zh: "吉隆坡" },
  headline: {
    en: "Air-Cond Service in Sri Petaling",
    ms: "Servis Aircond di Sri Petaling",
    zh: "大城堡空调服务",
  },
  summary: {
    en: "A food district inside a residential one: three-storey shop-lots stacked with restaurants, and terraces behind them that inherited the grease.",
    ms: "Daerah makanan di dalam kawasan kediaman: kedai tiga tingkat bertindan dengan restoran, dan teres di belakangnya mewarisi gris itu.",
    zh: "住宅区里的餐饮区：三层店屋叠着一排排餐厅，后面的排屋承接了那些油垢。",
  },
  intro: {
    en: [
      "Sri Petaling's commercial rows along Jalan Radin Bagus turned into a food destination over about a decade, and the building stock never changed to suit it. Those are three- and four-storey shop-lots designed for offices, now running kitchens on the ground floor and rented rooms above, with a single shared rear lane serving the whole row.",
      "For an air-cond the consequences are cumulative. A condenser on the first-floor ledge of a restaurant unit pulls cooking vapour for twelve hours a day, and the coil face goes from dusty to sticky within a season. Behind the shops, the terraces on Jalan Radin and Jalan Sri Petaling get the second-hand effect: their outdoor units face the same rear lane, and the air in that lane is not clean.",
      "The rental layer matters too. Many upper-floor units are let room by room, so nobody owns the filter. Those are the units that fail first and are repaired last, and we see them more often than we would like.",
    ],
    ms: [
      "Barisan komersial Sri Petaling di sepanjang Jalan Radin Bagus menjadi destinasi makanan dalam kira-kira sedekad, dan stok bangunannya tidak pernah berubah untuk menyesuaikan. Itu kedai tiga dan empat tingkat yang direka untuk pejabat, kini menjalankan dapur di tingkat bawah dan bilik sewa di atas, dengan satu lorong belakang kongsi untuk seluruh barisan.",
      "Bagi aircond, akibatnya terkumpul. Kondenser pada birai tingkat satu unit restoran menarik wap masakan dua belas jam sehari, dan muka gegelung berubah daripada berhabuk kepada melekit dalam satu musim. Di belakang kedai, teres di Jalan Radin dan Jalan Sri Petaling menerima kesan tangan kedua: unit luaran mereka menghadap lorong belakang yang sama, dan udara di lorong itu tidak bersih.",
      "Lapisan sewa juga penting. Banyak unit tingkat atas disewakan bilik demi bilik, jadi tiada siapa memiliki penapis. Itulah unit yang gagal dahulu dan dibaiki terakhir, dan kami melihatnya lebih kerap daripada yang kami suka.",
    ],
    zh: [
      "大城堡 Jalan Radin Bagus 沿线的商业街，在大约十年里变成了餐饮地标，而建筑本身从来没有为这个变化改过。那是为办公设计的三四层店屋，如今底层开厨房、楼上租房间，整排共用一条后巷。",
      "对空调来说，后果是累积的。餐厅单位二楼台架上的冷凝器，一天十二小时吸油烟，盘管表面一个季度就从「有灰」变成「发黏」。店屋后面的 Jalan Radin、Jalan Sri Petaling 排屋承接二手效应：它们的室外机也朝着同一条后巷，而那条巷子的空气并不干净。",
      "还有租住这一层。很多楼上单位是按房间出租的，所以滤网没人负责。那些机器最先坏、最后修 —— 我们见到的次数，比我们希望的多。",
    ],
  },
  buildings: {
    en: [
      "Three- and four-storey shop-lots along Jalan Radin Bagus with ground-floor restaurants",
      "Upper-floor rented rooms with individual wall units and no filter routine",
      "Terraces on Jalan Radin and Jalan Sri Petaling facing a shared rear lane",
      "Mid-rise condominiums toward Bukit Jalil with managed access",
    ],
    ms: [
      "Kedai tiga dan empat tingkat sepanjang Jalan Radin Bagus dengan restoran tingkat bawah",
      "Bilik sewa tingkat atas dengan unit dinding individu dan tiada rutin penapis",
      "Teres di Jalan Radin dan Jalan Sri Petaling menghadap lorong belakang kongsi",
      "Kondominium sederhana tinggi menghadap Bukit Jalil dengan akses terurus",
    ],
    zh: [
      "Jalan Radin Bagus 沿线的三四层店屋，底层是餐厅",
      "楼上出租房，各自一台壁挂机，没有滤网习惯",
      "Jalan Radin、Jalan Sri Petaling 的排屋，朝着共用后巷",
      "往武吉加里尔方向的中层公寓，进出需管理处安排",
    ],
  },
  localIssues: {
    en: [
      {
        title: "Grease, not dust, on the coil",
        body: "A unit above a kitchen loads with cooking vapour that binds dust into a film a hose cannot remove. It needs a solvent fin cleaner and a proper flush, and it returns in about six months. Cleaning on a dust schedule here is a waste of a visit.",
      },
      {
        title: "Kitchen extract pushing hot air into condenser intakes",
        body: "Restaurant exhausts in these rows discharge into the rear lane, and the residential condensers face the same lane. The unit is being asked to reject heat into air that is already hotter than ambient, which quietly costs capacity all evening.",
      },
      {
        title: "Rented rooms with nobody responsible for the filter",
        body: "Room-by-room letting means the filter is nobody's job. Those units run continuously through the night and fail at the compressor rather than the board. A quarterly filter visit is the cheapest thing an owner can buy.",
      },
    ],
    ms: [
      {
        title: "Gris, bukan habuk, pada gegelung",
        body: "Unit di atas dapur menerima beban wap masakan yang mengikat habuk menjadi filem yang tidak dapat ditanggalkan hos. Ia memerlukan pencuci sirip berpelarut dan bilasan yang betul, dan ia kembali dalam kira-kira enam bulan. Cucian mengikut jadual habuk di sini membazirkan lawatan.",
      },
      {
        title: "Ekzos dapur menolak udara panas ke ambilan kondenser",
        body: "Ekzos restoran dalam barisan ini dilepaskan ke lorong belakang, dan kondenser kediaman menghadap lorong yang sama. Unit itu diminta membuang haba ke udara yang sudah lebih panas daripada persekitaran, yang senyap-senyap menelan kapasiti sepanjang petang.",
      },
      {
        title: "Bilik sewa tanpa sesiapa bertanggungjawab atas penapis",
        body: "Penyewaan bilik demi bilik bermakna penapis bukan kerja sesiapa. Unit itu beroperasi berterusan sepanjang malam dan gagal pada kompressor dan bukan papan. Lawatan penapis setiap suku tahun ialah perkara termurah yang boleh dibeli pemilik.",
      },
    ],
    zh: [
      {
        title: "盘管上是油垢，不是灰尘",
        body: "厨房楼上的机组吸的是油烟，它把灰尘粘成一层水管冲不掉的膜。要溶剂型翅片清洗剂、要正经冲洗，而且大约六个月就会回来。在这里按「灰尘排期」去洗，等于白跑一趟。",
      },
      {
        title: "厨房排风把热风推进冷凝器进风口",
        body: "这一排餐厅的排风都排进后巷，而住宅的冷凝器正朝着同一条巷子。机组被迫把热排进一股本来就比环境更热的空气里 —— 整个傍晚都在悄悄掉制冷量。",
      },
      {
        title: "按房间出租，滤网没人管",
        body: "逐间出租意味着滤网不归任何人。那些机器整夜连着转，最后坏在压缩机而不是板子上。一季度一次滤网上门，是业主能买到的最便宜的东西。",
      },
    ],
  },
  access: {
    en: [
      "Rear lane access only for most shop-lot units — some rows lock the lane after 10pm",
      "Best work window is before 11am or after 10pm; a wash above an open kitchen is not possible during service",
      "Paid parking with heavy enforcement on Jalan Radin Bagus, especially evenings",
      "Rented upper floors need the tenant present or a key from the owner — confirm before dispatch",
    ],
    ms: [
      "Akses lorong belakang sahaja untuk kebanyakan unit kedai — sesetengah deretan mengunci lorong selepas 10 malam",
      "Tetingkap kerja terbaik sebelum 11 pagi atau selepas 10 malam; cucian di atas dapur yang beroperasi tidak mungkin semasa waktu servis",
      "Parkir berbayar dengan penguatkuasaan ketat di Jalan Radin Bagus, terutamanya petang",
      "Tingkat atas sewa memerlukan penyewa hadir atau kunci daripada pemilik — sahkan sebelum dihantar",
    ],
    zh: [
      "大多数店屋单位只能从后巷进 —— 部分街段晚上十点后锁巷",
      "最佳作业窗口是上午十一点前或晚上十点后；开着火的厨房上方没法洗",
      "Jalan Radin Bagus 收费停车执法很严，尤其傍晚",
      "楼上出租的要有租客在场、或者从业主那里拿钥匙 —— 派车前先确认",
    ],
  },
  nearby: ["seri-kembangan", "bandar-sunway", "subang-jaya", "puchong", "kuala-lumpur-city"],
  postcodes: ["57000"],
  confirmed: true,
  faqs: {
    en: [
      {
        question: "Restaurant grease drifts into the terrace behind. Are our home units affected?",
        answer: "Yes. Grease aerosol settles on the indoor coil and holds dust against it, so the unit smells and then stops cooling efficiently. That needs a wash with a degreaser, not water alone, and the filters need cleaning far more often than once a year.",
      },
      {
        question: "A three-storey shop-lot with units on every floor — is that one booking?",
        answer: "One booking, one day, floor by floor, so the kitchen keeps at least one unit running throughout. Pricing is per unit by type and capacity; the only variable is how much grease each floor has collected.",
      },
    ],
    ms: [
      {
        question: "Minyak restoran terbawa ke rumah teres di belakang. Unit rumah kami terjejas?",
        answer: "Ya. Aerosol minyak memendap pada gegelung dalaman dan memerangkap habuk, jadi unit berbau dan kemudian tidak menyejuk dengan cekap. Ia memerlukan cucian dengan penyahgris, bukan air semata-mata, dan penapis perlu dibersihkan jauh lebih kerap daripada sekali setahun.",
      },
      {
        question: "Kedai tiga tingkat dengan unit di setiap tingkat — satu tempahan?",
        answer: "Satu tempahan, satu hari, tingkat demi tingkat, supaya dapur kekal ada sekurang-kurangnya satu unit beroperasi. Harga seunit mengikut jenis dan kapasiti; satu-satunya pemboleh ubah ialah berapa banyak minyak yang terkumpul di setiap tingkat.",
      },
    ],
    zh: [
      {
        question: "餐厅油烟会飘到后面的排屋，住家的机器也受影响吗？",
        answer: "会。油雾会落在室内盘管上并黏住灰尘，机器先有异味，然后制冷效率下降。这需要用去油剂清洗，光用水不够，滤网也要比一年一次清得勤得多。",
      },
      {
        question: "三层店屋每层都有机器，算一次预约吗？",
        answer: "一次预约、一天做完，一层一层来，让厨房全程至少留一台运转。按机型与匹数单台计价，唯一的变数是每层积了多少油。",
      },
    ],
  },
};

export const tamanDesa: AreaContent = {
  slug: "taman-desa",
  kind: "subtown",
  name: { en: "Taman Desa", ms: "Taman Desa", zh: "帝沙花园" },
  region: { en: "Kuala Lumpur", ms: "Kuala Lumpur", zh: "吉隆坡" },
  parent: { en: "Kuala Lumpur", ms: "Kuala Lumpur", zh: "吉隆坡" },
  headline: {
    en: "Air-Cond Service in Taman Desa",
    ms: "Servis Aircond di Taman Desa",
    zh: "帝沙花园空调服务",
  },
  summary: {
    en: "A valley of 1970s terraces below a hillside of newer condominiums — two building stocks, two failure patterns, one postcode.",
    ms: "Lembah teres 1970-an di bawah lereng kondominium baharu — dua stok bangunan, dua corak kegagalan, satu poskod.",
    zh: "山谷里是 1970 年代的排屋，坡上是更新的公寓 —— 两种建筑存量、两种失效模式，同一个邮区。",
  },
  intro: {
    en: [
      "Taman Desa is built in a valley that runs down toward the Klang–Kuala Lumpur rail line, and the two halves of it are decades apart. The lower terraces off Jalan Desa date from the 1970s: single-storey and two-storey link houses, small rooms, and air-cond units that have been replaced two or three times while the original pipe holes stayed where they were.",
      "The hillside above — Desa Parkfront, the condominiums off Jalan Desa Bakti — is much newer, and the work there is the opposite: sealed units, managed access, and installations that were done by whichever contractor the developer appointed. We regularly find that a hillside unit has never been commissioned.",
      "The valley also holds water. During heavy rain the lower rows get runoff, and an outdoor unit standing at ground level in that flow corrodes at the base and takes water into the fan motor. Raising it on a bracket is the cheapest repair on this page.",
    ],
    ms: [
      "Taman Desa dibina dalam lembah yang menurun ke arah landasan keretapi Klang–Kuala Lumpur, dan dua bahagiannya berbeza beberapa dekad. Teres bawah di luar Jalan Desa berasal dari 1970-an: rumah berangkai setingkat dan dua tingkat, bilik kecil, dan unit aircond yang telah diganti dua atau tiga kali sementara lubang paip asal kekal di tempatnya.",
      "Lereng di atasnya — Desa Parkfront, kondominium di luar Jalan Desa Bakti — jauh lebih baharu, dan kerja di situ sebaliknya: unit tertutup, akses terurus, dan pemasangan yang dibuat oleh mana-mana kontraktor yang dilantik pemaju. Kami kerap mendapati unit di lereng tidak pernah ditauliahkan.",
      "Lembah ini juga menakung air. Semasa hujan lebat barisan bawah menerima air larian, dan unit luaran yang berdiri di paras tanah dalam aliran itu terkakis di pangkalannya dan menerima air ke dalam motor kipas. Menaikkannya pada braket ialah pembaikan termurah di halaman ini.",
    ],
    zh: [
      "帝沙花园建在一条向巴生—吉隆坡铁路下沉的山谷里，而它的两半差了整整几十年。Jalan Desa 一带低处的排屋是 1970 年代的：单层和两层连栋屋、房间不大，空调换过两三次，而当初的管孔还在原位。",
      "上面山坡 —— Desa Parkfront、Jalan Desa Bakti 外的公寓 —— 新得多，那里的活正好相反：密闭单位、管理处放行、安装是开发商指定的哪家做的。我们经常发现坡上的机器从来没做过调试。",
      "这条山谷还会积水。大雨时低处的几排接径流，而一台立在地面、泡在那股水里的室外机，底座会锈、风扇电机会进水。把它用托架垫高，是这一页上最便宜的维修。",
    ],
  },
  buildings: {
    en: [
      "1970s single- and two-storey terraces off Jalan Desa with reused pipe holes",
      "Hillside condominiums at Desa Parkfront with managed access",
      "Walk-up apartments in the lower valley with no lift for equipment",
      "Shop-lots along Jalan Desa with small offices above",
    ],
    ms: [
      "Teres setingkat dan dua tingkat 1970-an di luar Jalan Desa dengan lubang paip diguna semula",
      "Kondominium lereng bukit di Desa Parkfront dengan akses terurus",
      "Apartmen walk-up di lembah bawah tanpa lif untuk peralatan",
      "Kedai sepanjang Jalan Desa dengan pejabat kecil di atas",
    ],
    zh: [
      "Jalan Desa 外的 1970 年代单层与两层排屋，管孔是复用的",
      "Desa Parkfront 的坡地公寓，进出需管理处安排",
      "谷底的无电梯公寓，设备只能抬",
      "Jalan Desa 沿线店屋，楼上是小办公室",
    ],
  },
  localIssues: {
    en: [
      {
        title: "Rain runoff across ground-level condensers",
        body: "The lower rows take valley runoff in heavy rain. A condenser standing on the ground rusts at the base, its fan motor ingests water, and it fails in a way that reads as electrical. A bracket that lifts it 30 cm is the fix, and it costs less than one motor.",
      },
      {
        title: "Units re-installed through the same old holes",
        body: "When a unit is replaced in a 1970s terrace, the new pipe usually goes through the old hole. If the replacement is a different capacity or the run needs a different route, the old hole is now the wrong size or the wrong place — and the insulation at that point is the first thing to fail.",
      },
      {
        title: "Hillside units that were never commissioned",
        body: "In the newer condominiums the recurring finding is an installation with no vacuum and no readings. It cools well enough in the cooler months and disappoints from March. Ask the management office for the commissioning sheet before the defect period ends.",
      },
    ],
    ms: [
      {
        title: "Air larian hujan merentasi kondenser paras tanah",
        body: "Barisan bawah menerima air larian lembah dalam hujan lebat. Kondenser yang berdiri di atas tanah berkarat di pangkalannya, motor kipasnya menelan air, dan ia gagal dengan cara yang kelihatan elektrik. Braket yang menaikkannya 30 sm ialah penyelesaiannya, dan ia lebih murah daripada satu motor.",
      },
      {
        title: "Unit dipasang semula melalui lubang lama yang sama",
        body: "Apabila unit diganti di teres 1970-an, paip baharu biasanya melalui lubang lama. Jika pengganti mempunyai kapasiti berbeza atau laluan perlu berubah, lubang lama itu kini salah saiz atau salah tempat — dan penebat pada titik itu ialah perkara pertama yang gagal.",
      },
      {
        title: "Unit lereng yang tidak pernah ditauliahkan",
        body: "Dalam kondominium lebih baharu, penemuan berulang ialah pemasangan tanpa vakum dan tanpa bacaan. Ia menyejuk dengan memadai pada bulan lebih sejuk dan mengecewakan mulai Mac. Minta helaian pentauliahan daripada pejabat pengurusan sebelum tempoh tanggungan tamat.",
      },
    ],
    zh: [
      {
        title: "雨水径流从地面高度的冷凝器上淌过",
        body: "大雨时低处几排会接谷底的径流。立在地上的冷凝器底座生锈、风扇电机进水，坏起来像电气故障。用托架把它抬高 30 厘米就是解法，比换一个电机便宜。",
      },
      {
        title: "换机还是走原来那个洞",
        body: "在 1970 年代的排屋里换机，新管通常还是穿旧洞。如果新机匹数不同、或者管路该改道，那个旧洞就变成尺寸不对或位置不对 —— 而那个点上最先坏的就是保温。",
      },
      {
        title: "从未调试过的坡上单位",
        body: "在更新的公寓里，反复发现的是「没抽真空、没有读数」的安装。凉季它凉得还行，从三月起就让人失望。在缺陷期结束之前，去管理处把那张调试单要出来。",
      },
    ],
  },
  access: {
    en: [
      "Narrow valley roads with limited turning; we confirm vehicle size before dispatch",
      "Walk-up blocks in the lower valley: equipment carried, quoted by floor",
      "Condominium access needs the management office and a lift booking",
      "Flooding at the valley bottom closes the lowest road after sustained rain — we reschedule rather than risk it",
    ],
    ms: [
      "Jalan lembah sempit dengan ruang pusing terhad; kami sahkan saiz kenderaan sebelum dihantar",
      "Blok walk-up di lembah bawah: peralatan diangkut, disebut harga mengikut tingkat",
      "Akses kondominium memerlukan pejabat pengurusan dan tempahan lif",
      "Banjir di dasar lembah menutup jalan paling rendah selepas hujan berterusan — kami menjadualkan semula daripada mengambil risiko",
    ],
    zh: [
      "谷内道路窄、掉头空间有限；派车前我们会确认车辆尺寸",
      "谷底无电梯楼栋：设备靠抬，按楼层报价",
      "公寓进出要管理处放行并预约电梯",
      "连续降雨后谷底会淹、最下面那条路会封 —— 我们改期，不去冒险",
    ],
  },
  nearby: ["bangsar", "kuala-lumpur-city", "cheras", "seri-kembangan", "bukit-bintang"],
  postcodes: ["58100"],
  confirmed: true,
  faqs: {
    en: [
      {
        question: "A 1970s terrace still has the original pipe run. Can a new unit reuse it?",
        answer: "Sometimes. If the copper is sound it can be flushed and reused with the correct refrigerant, but a buried run that has leaked once usually leaks again. We pressure-test before deciding, and we tell you what the test says rather than what is convenient.",
      },
      {
        question: "The condominium on the hill has a cassette behind a built-in wardrobe. How long?",
        answer: "About two hours for the wash including the condensate pump check, longer if the access panel has to be partly dismantled. We ask about the panel when you book so the estimate is realistic.",
      },
    ],
    ms: [
      {
        question: "Rumah teres 1970-an masih menggunakan laluan paip asal. Unit baharu boleh guna semula?",
        answer: "Kadang-kadang. Jika tembaga masih sihat ia boleh dibilas dan digunakan semula dengan refrigeran yang betul, tetapi laluan tertanam yang pernah bocor biasanya bocor lagi. Kami uji tekanan sebelum memutuskan, dan kami beritahu apa hasil ujian, bukan apa yang mudah.",
      },
      {
        question: "Kondominium di atas bukit ada cassette di sebalik almari terbina dalam. Berapa lama?",
        answer: "Kira-kira dua jam untuk cucian termasuk pemeriksaan pam kondensat, lebih lama jika panel akses perlu dibuka sebahagiannya. Kami tanya tentang panel itu semasa tempahan supaya anggaran realistik.",
      },
    ],
    zh: [
      {
        question: "1970 年代的排屋还是原来的管线，新机可以沿用吗？",
        answer: "有时可以。铜管状况好，冲洗后配上正确的冷媒仍可再用；但埋在地下漏过一次的管路，通常会再漏。决定之前先做压力测试，我们照测试结果说，不照方便的说。",
      },
      {
        question: "山坡上那栋公寓的天花机藏在嵌入式衣柜后面，要做多久？",
        answer: "连同冷凝水泵检查大约两小时；如果检修口要局部拆开，时间会更长。预约时我们会先问检修口的情况，估价才靠得住。",
      },
    ],
  },
};

export const putraHeights: AreaContent = {
  slug: "putra-heights",
  kind: "subtown",
  name: { en: "Putra Heights", ms: "Putra Heights", zh: "布特拉高原" },
  region: { en: "Selangor", ms: "Selangor", zh: "雪兰莪" },
  parent: { en: "Petaling", ms: "Petaling", zh: "八打灵" },
  headline: {
    en: "Air-Cond Service in Putra Heights",
    ms: "Servis Aircond di Putra Heights",
    zh: "布特拉高原空调服务",
  },
  summary: {
    en: "Gated precincts on former estate land, built in phases since 2004 — so almost every unit here is an installation question, not a wear-and-tear one.",
    ms: "Precinct berpagar di atas bekas tanah estet, dibina berperingkat sejak 2004 — jadi hampir setiap unit di sini ialah persoalan pemasangan, bukan kehausan.",
    zh: "建在旧园丘地上的围篱小区，2004 年起分期落成 —— 所以这里几乎每一台机都是「安装问题」，而不是磨损问题。",
  },
  intro: {
    en: [
      "Putra Heights is one of the last big townships carved out of estate land on the Selangor side, and it was built quickly and in sequence. The result is a very uniform stock: link houses and cluster homes from about 2005 onward, all with a small rear utility yard, all with the air-cond point in roughly the same place.",
      "Because the houses are of one generation, the failures are too. We almost never see a rusted drain pan here; we see undercharged systems on long runs, condensers with no clearance, and a handful of units where the builder's pipe run was never leak-tested. Those are the problems of a young township, and they are all installation problems.",
      "The second thing that defines the area is the commute. Putra Heights is far enough out that weekday daytime visits find nobody home, so most residential work is scheduled for Saturdays or after six. We hold those slots deliberately rather than telling you to be home at eleven on a Tuesday.",
    ],
    ms: [
      "Putra Heights ialah salah satu bandar besar terakhir yang diukir daripada tanah estet di sebelah Selangor, dan ia dibina dengan cepat serta berurutan. Hasilnya ialah stok yang sangat seragam: rumah berangkai dan rumah kluster dari sekitar 2005 ke atas, semuanya dengan halaman utiliti belakang kecil, semuanya dengan titik aircond di tempat yang lebih kurang sama.",
      "Kerana rumahnya satu generasi, kegagalannya juga begitu. Kami hampir tidak pernah melihat dulang saliran berkarat di sini; kami melihat sistem kurang cas pada laluan panjang, kondenser tanpa ruang, dan beberapa unit di mana laluan paip pemaju tidak pernah diuji kebocoran. Itu masalah bandar muda, dan semuanya masalah pemasangan.",
      "Perkara kedua yang menentukan kawasan ini ialah perjalanan. Putra Heights cukup jauh sehingga lawatan siang hari bekerja mendapati tiada siapa di rumah, jadi kebanyakan kerja kediaman dijadualkan pada Sabtu atau selepas pukul enam. Kami menyimpan slot itu dengan sengaja dan bukan meminta anda berada di rumah pada pukul sebelas hari Selasa.",
    ],
    zh: [
      "布特拉高原是雪兰莪一侧最后几个从园丘地上划出来的大城镇之一，建得快、也是成片落成。结果是一批非常统一的存量：2005 年前后的连栋屋与围篱式住宅，后院杂役区都小，空调位都在差不多的位置。",
      "因为房子是同一代，坏的地方也一样。这里我们几乎看不到锈穿的接水盘；我们看到的是长管路上充注不足、冷凝器没有间隙、还有几台机器当初开发商的管路根本没做试压。那些都是一个年轻城镇的问题，而且全都是安装问题。",
      "定义这个区的第二件事是通勤。布特拉高原够远，工作日的白天上门常常没人在家，所以住宅活大多排在周六或者六点以后。我们是有意留那些时段，而不是叫您星期二上午十一点请假在家。",
    ],
  },
  buildings: {
    en: [
      "Link houses and cluster homes from 2005 onward with compact utility yards",
      "Gated precincts requiring guard-house registration on every visit",
      "Mid-rise apartments near the LRT with managed lift access",
      "Shop-lots at the precinct entrances with small offices above",
    ],
    ms: [
      "Rumah berangkai dan rumah kluster dari 2005 ke atas dengan halaman utiliti padat",
      "Precinct berpagar yang memerlukan pendaftaran rumah pengawal pada setiap lawatan",
      "Apartmen sederhana tinggi berhampiran LRT dengan akses lif terurus",
      "Kedai di pintu masuk precinct dengan pejabat kecil di atas",
    ],
    zh: [
      "2005 年起的连栋屋与围篱式住宅，杂役区紧凑",
      "围篱小区，每次上门都要保安亭登记",
      "轻轨站附近的中层公寓，电梯需管理处安排",
      "小区入口的店屋，楼上是小办公室",
    ],
  },
  localIssues: {
    en: [
      {
        title: "Long pipe runs with no extra refrigerant",
        body: "Large link houses in these precincts routinely exceed the manufacturer's pre-charged length, and the additional charge is skipped. The unit cools adequately in mild weather and disappoints in a heatwave. It is measurable in ten minutes and fixable in one visit.",
      },
      {
        title: "Utility yards that box the condenser in",
        body: "The standard yard leaves very little clearance on two sides. That is a design decision that costs capacity every day, and no service will recover it. Raising the unit or moving it to a side wall is the only real fix.",
      },
      {
        title: "Weekday access nobody can provide",
        body: "Commuter households are empty between eight and seven. A unit reported on Monday gets fixed on Saturday, so a five-day gap is normal here and worth planning around rather than being surprised by.",
      },
    ],
    ms: [
      {
        title: "Laluan paip panjang tanpa refrigeran tambahan",
        body: "Rumah berangkai besar di precinct ini kerap melebihi panjang pra-cas pengeluar, dan cas tambahan dilangkau. Unit menyejuk dengan memadai dalam cuaca sederhana dan mengecewakan dalam gelombang panas. Ia boleh diukur dalam sepuluh minit dan dibaiki dalam satu lawatan.",
      },
      {
        title: "Halaman utiliti yang mengurung kondenser",
        body: "Halaman standard meninggalkan sangat sedikit ruang pada dua sisi. Itu keputusan reka bentuk yang membebankan kapasiti setiap hari, dan tiada servis akan memulihkannya. Menaikkan unit atau memindahkannya ke dinding sisi ialah satu-satunya penyelesaian sebenar.",
      },
      {
        title: "Akses hari bekerja yang tiada siapa dapat berikan",
        body: "Isi rumah penumpang kosong antara pukul lapan dan tujuh. Unit yang dilaporkan pada Isnin dibaiki pada Sabtu, jadi jurang lima hari adalah normal di sini dan wajar dirancang, bukan dikejutkan.",
      },
    ],
    zh: [
      {
        title: "长管路没补冷媒",
        body: "这些小区的大连栋屋常常超过厂家预充注长度，而那点追加冷媒被跳过了。凉快天气它够用，热浪一来就不行。十分钟能测出来，一次上门能修好。",
      },
      {
        title: "把冷凝器关起来的杂役区",
        body: "标准的后院，两边留的间隙非常小。那是一个每天都在消耗制冷量的设计决定，没有任何保养能找回来。抬高机组、或者挪到侧墙，才是真正的解法。",
      },
      {
        title: "工作日没人能开门",
        body: "通勤家庭八点到七点之间是空的。周一报修、周六才修，所以这里五天是常态 —— 值得提前排，而不是到时候惊讶。",
      },
    ],
  },
  access: {
    en: [
      "Gated precincts: guard-house registration and a named visitor for every visit",
      "Saturday and after-six slots held for commuter households by default",
      "LRT-adjacent buildings need a lift booking through the management office",
      "Precinct roads are narrow and often blocked by school-run traffic between 7 and 8am",
    ],
    ms: [
      "Precinct berpagar: pendaftaran rumah pengawal dan pelawat bernama untuk setiap lawatan",
      "Slot Sabtu dan selepas pukul enam disimpan untuk isi rumah penumpang secara lalai",
      "Bangunan bersebelahan LRT memerlukan tempahan lif melalui pejabat pengurusan",
      "Jalan precinct sempit dan sering tersekat oleh trafik perjalanan ke sekolah antara 7 dan 8 pagi",
    ],
    zh: [
      "围篱小区：每次上门都要保安亭登记、报访客姓名",
      "通勤家庭默认留周六和晚上六点后的时段",
      "轻轨旁的楼栋要经管理处预约电梯",
      "小区道路窄，早上七到八点常被接送孩子的车流堵住",
    ],
  },
  nearby: ["puchong", "subang-jaya", "shah-alam", "bandar-sunway", "putrajaya"],
  postcodes: ["47650"],
  faqs: {
    en: [
      {
        question: "My Putra Heights linked house has five indoor units. Can they all be done in one visit?",
        answer: "Yes, and that is how it is normally booked. Five units with one or two outdoor condensers is a half-day job, so we plan it as one appointment and price it per indoor unit. Doing them together also catches the real faults, because a weak unit is often a shared condenser problem rather than a fault in the room.",
      },
      {
        question: "How far ahead should I book in Putra Heights?",
        answer: "For a single unit, a few days is usually enough. For a whole house of four or five units, or anything that needs lift or gate access, give a week. We confirm the slot in writing with the arrival window, so nobody is waiting at home for half a day without knowing when the crew is due.",
      },
    ],
    ms: [
      {
        question: "Rumah teres saya di Putra Heights ada lima unit dalaman. Boleh dibuat dalam satu lawatan?",
        answer: "Boleh, dan begitulah tempahan biasanya dibuat. Lima unit dengan satu atau dua kondenser luar ialah kerja setengah hari, jadi kami rancang sebagai satu temujanji dan harga mengikut unit dalaman. Membuatnya serentak juga mendedahkan kerosakan sebenar, kerana unit lemah selalunya masalah kondenser kongsi.",
      },
      {
        question: "Berapa awal perlu menempah di Putra Heights?",
        answer: "Untuk satu unit, beberapa hari biasanya cukup. Untuk seluruh rumah empat atau lima unit, atau apa-apa yang memerlukan akses lif atau pintu pagar, beri seminggu. Kami sahkan slot secara bertulis dengan tetingkap ketibaan, supaya tiada siapa menunggu di rumah setengah hari.",
      },
    ],
    zh: [
      {
        question: "我在 Putra Heights 的连栋屋有五台室内机，能一次做完吗？",
        answer: "可以，平常也是这样预约。五台配一到两个室外机是半天的工程，所以我们排成一个预约、按室内机台数计价。一起做也能查出真正的问题，因为某台不冷往往是共用室外机的问题，而不是房间那台坏了。",
      },
      {
        question: "Putra Heights 要提前多久预约？",
        answer: "单台通常几天就够。整间四五台，或需要电梯、门禁安排的，请给一周。我们会书面确认时段与上门窗口，不会让人在家干等半天不知道师傅几点到。",
      },
    ],
  },
  confirmed: true,
};

export const kampungPandan: AreaContent = {
  slug: "kampung-pandan",
  kind: "kampung",
  name: { en: "Kampung Pandan", ms: "Kampung Pandan", zh: "班登村" },
  region: { en: "Kuala Lumpur", ms: "Kuala Lumpur", zh: "吉隆坡" },
  parent: { en: "Kuala Lumpur", ms: "Kuala Lumpur", zh: "吉隆坡" },
  headline: {
    en: "Air-Cond Service in Kampung Pandan",
    ms: "Servis Aircond di Kampung Pandan",
    zh: "班登村空调服务",
  },
  summary: {
    en: "A Malay settlement inside the embassy belt, where houses sit on small lots between towers — and where every outdoor unit is closer to a neighbour than the rules expect.",
    ms: "Petempatan Melayu di dalam jalur kedutaan, di mana rumah duduk di lot kecil antara menara — dan di mana setiap unit luaran lebih dekat kepada jiran daripada yang dijangka peraturan.",
    zh: "夹在大使馆区里的一片马来村落，房子在小地块上、四周是高楼 —— 而每一台室外机离邻居的距离，都比规定设想的更近。",
  },
  intro: {
    en: [
      "Kampung Pandan kept its land because it was settled early and held in small titles, and the result is a low-rise pocket surrounded by some of the most expensive addresses in Kuala Lumpur. The lanes off Jalan Kampung Pandan are single-vehicle, the lots are narrow, and most houses have been extended at least once — usually toward the back, which is exactly where the air-cond sits.",
      "That produces a very specific local problem: no clear discharge direction. An outdoor unit on the rear wall of an extended house faces another house's wall, a shared boundary, or a kitchen window, and there is nowhere for the hot air to go. Owners describe it as 'the back room is always warm', and the cause is a condenser recycling its own exhaust.",
      "The second local reality is that the electrical supply to these lots was sized for a house with one air-cond. Many now run four. We measure the supply before installing anything, and where it is marginal we say so — the upgrade is an electrician's job and it is cheaper than the compressor it saves.",
    ],
    ms: [
      "Kampung Pandan mengekalkan tanahnya kerana ia diduduki awal dan dipegang dalam hak milik kecil, dan hasilnya ialah kantong rendah yang dikelilingi antara alamat termahal di Kuala Lumpur. Lorong di luar Jalan Kampung Pandan selebar satu kenderaan, lotnya sempit, dan kebanyakan rumah telah disambung sekurang-kurangnya sekali — biasanya ke belakang, iaitu tepat di mana aircond duduk.",
      "Itu menghasilkan masalah tempatan yang sangat khusus: tiada arah buangan yang jelas. Unit luaran pada dinding belakang rumah yang disambung menghadap dinding rumah lain, sempadan kongsi, atau tingkap dapur, dan tiada tempat untuk udara panas pergi. Pemilik menyatakannya sebagai 'bilik belakang selalu hangat', dan puncanya ialah kondenser mengitar semula ekzosnya sendiri.",
      "Realiti tempatan kedua ialah bekalan elektrik ke lot ini disaizkan untuk rumah dengan satu aircond. Ramai kini menjalankan empat. Kami mengukur bekalan sebelum memasang apa-apa, dan di mana ia marginal kami menyatakannya — peningkatan itu kerja juruelektrik dan ia lebih murah daripada kompressor yang diselamatkannya.",
    ],
    zh: [
      "班登村能保住地，是因为它开发得早、地契又小；结果就是在吉隆坡一些最贵的地址中间，留下了一片低层。Jalan Kampung Pandan 外的巷子只容一辆车，地块很窄，大多数房子至少扩建过一次 —— 而且通常是往后扩，而后面恰恰就是空调的位置。",
      "这带来一个非常具体的本地问题：没有明确的排风方向。扩建后的后墙上那台室外机，正对着别人家的墙、一道共界、或者一扇厨房窗 —— 热风无处可去。业主的说法是「后面那间房老是热的」，而原因是冷凝器在吸回自己吹出来的热气。",
      "第二个本地现实是，这些地块的电力容量当初是按「一台空调」配的。现在很多家跑四台。我们装任何东西之前先量进线；临界的话我们会直说 —— 升级是电工的活，而且比它救下的那个压缩机便宜。",
    ],
  },
  buildings: {
    en: [
      "Village houses on narrow lots, most extended at least once toward the rear",
      "Two- and three-storey shophouses along Jalan Kampung Pandan",
      "Rebuilt bungalows on inherited plots between newer towers",
      "Small workshops and food premises in the lane network",
    ],
    ms: [
      "Rumah kampung di lot sempit, kebanyakan disambung sekurang-kurangnya sekali ke belakang",
      "Rumah kedai dua dan tiga tingkat sepanjang Jalan Kampung Pandan",
      "Banglo yang dibina semula di atas lot warisan antara menara baharu",
      "Bengkel kecil dan premis makanan dalam rangkaian lorong",
    ],
    zh: [
      "窄地块上的村屋，大多往后扩建过至少一次",
      "Jalan Kampung Pandan 沿线的两三层店屋",
      "夹在新塔楼之间、建在继承地块上的重建洋房",
      "巷子深处的小作坊与餐饮",
    ],
  },
  localIssues: {
    en: [
      {
        title: "Nowhere for the hot air to go",
        body: "Rear extensions box the condenser against a boundary wall or a neighbour's kitchen window. The unit recycles its own exhaust, loses capacity all afternoon and heats the room it is meant to cool. Turning it ninety degrees, or lifting it above the wall, is usually enough.",
      },
      {
        title: "Supply sized for one unit, now running four",
        body: "Lights dimming at compressor start is a supply symptom. These lots were wired decades ago; a modern household with four units needs more than the original connection provides. We measure it, and we will not install a fourth unit onto a marginal circuit.",
      },
      {
        title: "Extensions that left the drain going nowhere",
        body: "When a house is extended, the drain that used to exit through the back wall often exits into the new room. It works until the pan overflows, and then the water appears inside rather than outside.",
      },
    ],
    ms: [
      {
        title: "Tiada tempat untuk udara panas pergi",
        body: "Sambungan belakang mengurung kondenser pada dinding sempadan atau tingkap dapur jiran. Unit mengitar semula ekzosnya sendiri, kehilangan kapasiti sepanjang petang dan memanaskan bilik yang sepatutnya disejukkan. Memusingkannya sembilan puluh darjah, atau menaikkannya melebihi dinding, biasanya memadai.",
      },
      {
        title: "Bekalan disaizkan untuk satu unit, kini menjalankan empat",
        body: "Lampu malap ketika kompressor bermula ialah gejala bekalan. Lot ini didawai berpuluh tahun lalu; isi rumah moden dengan empat unit memerlukan lebih daripada yang disediakan sambungan asal. Kami mengukurnya, dan kami tidak akan memasang unit keempat pada litar marginal.",
      },
      {
        title: "Sambungan yang meninggalkan saliran tanpa tujuan",
        body: "Apabila rumah disambung, saliran yang dahulunya keluar melalui dinding belakang sering keluar ke dalam bilik baharu. Ia berfungsi sehingga dulang melimpah, dan kemudian air muncul di dalam dan bukan di luar.",
      },
    ],
    zh: [
      {
        title: "热风无处可去",
        body: "后院扩建把冷凝器堵在共界墙或邻居厨房窗前。机组吸回自己吹出的热气，整个下午掉制冷量，还把本该降温的那个房间加热。把它转九十度、或者抬到墙以上，通常就够了。",
      },
      {
        title: "进线按一台机配的，现在开四台",
        body: "压缩机启动时灯暗一下，是进线的症状。这些地块几十年前布的线；一个现代家庭四台机，需要的比当初的进线更多。我们会先量；临界回路我们不会硬装第四台。",
      },
      {
        title: "扩建之后排水没了去处",
        body: "房子一扩，原来从后墙出去的那根排水常常就排进了新房间。它能撑到接水盘满，然后水出现在屋里，而不是屋外。",
      },
    ],
  },
  access: {
    en: [
      "Single-vehicle lanes: we confirm vehicle size and carry distance before quoting",
      "Shared boundaries mean rear access often needs the neighbour's agreement",
      "No lift anywhere; all equipment is carried",
      "Lane parking is resident-only during weekday office hours",
    ],
    ms: [
      "Lorong satu kenderaan: kami sahkan saiz kenderaan dan jarak angkut sebelum menyebut harga",
      "Sempadan kongsi bermakna akses belakang sering memerlukan persetujuan jiran",
      "Tiada lif di mana-mana; semua peralatan diangkut",
      "Parkir lorong hanya untuk penduduk semasa waktu pejabat hari bekerja",
    ],
    zh: [
      "单车道巷子：报价前我们确认车辆尺寸和搬运距离",
      "共界意味着后门进出往往要邻居同意",
      "完全没有电梯，设备靠人抬",
      "巷内停车在工作日办公时间只限居民",
    ],
  },
  nearby: ["ampang-jaya", "kuala-lumpur-city", "bukit-bintang", "cheras", "setapak"],
  postcodes: ["55100"],
  confirmed: true,
  faqs: {
    en: [
      {
        question: "Our outdoor unit blows hot air at the neighbour's window. Can it be moved?",
        answer: "Yes, a relocation is a quoted job: new bracket, longer pipe run, fresh vacuum and a gas adjustment to the new length. Agree it with the neighbour and, where the wall faces a shared lane, check the local council rule before we drill.",
      },
      {
        question: "Access is through a shared lane and a narrow gate. What do you need from us?",
        answer: "A photo of the gate and of the outdoor unit, plus confirmation that the unit can be reached without entering a neighbour's lot. That one message saves the visit that ends with nobody home and no way in.",
      },
    ],
    ms: [
      {
        question: "Unit luar kami meniup udara panas ke tingkap jiran. Boleh dipindahkan?",
        answer: "Boleh, pemindahan ialah kerja yang disebut harga: braket baharu, laluan paip lebih panjang, vakum baharu dan pelarasan gas mengikut panjang baharu. Persetujuan dengan jiran, dan jika dinding menghadap lorong kongsi, semak peraturan pihak berkuasa tempatan sebelum kami menggerudi.",
      },
      {
        question: "Akses melalui lorong kongsi dan pintu sempit. Apa yang anda perlukan daripada kami?",
        answer: "Gambar pintu dan unit luar, serta pengesahan bahawa unit boleh dicapai tanpa memasuki lot jiran. Satu mesej itu menyelamatkan lawatan yang berakhir dengan tiada orang di rumah dan tiada jalan masuk.",
      },
    ],
    zh: [
      {
        question: "我们的室外机把热风吹到邻居窗口，可以移机吗？",
        answer: "可以，移机是单独报价的工程：新支架、加长管路、重新抽真空并按新长度调整冷媒量。先和邻居谈好；如果墙面朝着共用巷道，钻孔前还要确认地方政府的规定。",
      },
      {
        question: "进出要走共用巷子和一道窄门，需要我们提供什么？",
        answer: "一张门和室外机的照片，以及确认不用进入邻居的地段就能接触到机器。这一条信息可以省掉那种「人不在、又进不去」的失败上门。",
      },
    ],
  },
};

export const kampungAttap: AreaContent = {
  slug: "kampung-attap",
  kind: "kampung",
  name: { en: "Kampung Attap", ms: "Kampung Attap", zh: "亚答屋村" },
  region: { en: "Kuala Lumpur", ms: "Kuala Lumpur", zh: "吉隆坡" },
  parent: { en: "Kuala Lumpur", ms: "Kuala Lumpur", zh: "吉隆坡" },
  headline: {
    en: "Air-Cond Service in Kampung Attap",
    ms: "Servis Aircond di Kampung Attap",
    zh: "亚答屋村空调服务",
  },
  summary: {
    en: "Pre-war shophouses turned into studios and offices, where the air-cond is often the only modern thing in the building — and the wiring is not.",
    ms: "Rumah kedai pra-perang yang diubah menjadi studio dan pejabat, di mana aircond sering satu-satunya perkara moden dalam bangunan itu — dan pendawaiannya bukan.",
    zh: "战前店屋改成的画室与办公室，空调常常是这栋楼里唯一现代的东西 —— 而布线不是。",
  },
  intro: {
    en: [
      "Kampung Attap sits between Chinatown and the old railway land, and its building stock is almost entirely pre-war: two- and three-storey shophouses built for trade, now occupied by design studios, small law firms, galleries, a couple of temples and a lot of storage.",
      "The air-cond work here is constrained by the buildings rather than the equipment. Party walls are load-bearing brick close to a century old; you cannot drill through them the way you would through a modern partition. Ceilings are often the original timber joists, so a cassette unit has nowhere to recess into and a wall unit ends up on a surface that was never designed for a bracket.",
      "The other constraint is the electrical supply, which in most of these units is a single-phase connection upgraded once in the 1980s and not since. A studio with four split units and a bank of computers will sit close to that limit, and the honest answer is sometimes that the supply needs work before the fifth unit goes in.",
    ],
    ms: [
      "Kampung Attap terletak antara Chinatown dan tanah keretapi lama, dan stok bangunannya hampir keseluruhannya pra-perang: rumah kedai dua dan tiga tingkat yang dibina untuk perdagangan, kini diduduki studio reka bentuk, firma guaman kecil, galeri, beberapa kuil dan banyak storan.",
      "Kerja aircond di sini dikekang oleh bangunan dan bukan peralatan. Dinding kongsi ialah bata menanggung beban yang hampir seabad; anda tidak boleh menggerudinya seperti sekatan moden. Siling sering merupakan gelegar kayu asal, jadi unit cassette tiada tempat untuk dilekukkan dan unit dinding berakhir pada permukaan yang tidak pernah direka untuk braket.",
      "Kekangan lain ialah bekalan elektrik, yang dalam kebanyakan unit ini ialah sambungan fasa tunggal yang dinaik taraf sekali pada 1980-an dan tidak sejak itu. Studio dengan empat unit split dan sederet komputer akan berada hampir pada had itu, dan jawapan jujurnya kadangkala ialah bekalan perlu dikerjakan sebelum unit kelima masuk.",
    ],
    zh: [
      "亚答屋村位于茨厂街和老铁路地之间，建筑存量几乎全是战前的：为商贸建的两三层店屋，如今是设计工作室、小律师事务所、画廊、几间庙宇，还有很多仓储。",
      "这里的空调活受限于建筑，而不是设备。共用墙是近百年的承重砖墙，不能像现代隔墙那样随便开孔。天花板往往是原来的木搁栅，嵌入式机无处可埋，壁挂机最后钉在一个根本不是为支架设计的面上。",
      "另一个约束是供电。这些单位大多是 1980 年代升级过一次的单相进线，之后再没动过。一个装了四台分体机、还摆着一排电脑的工作室，会贴着那条上限跑；而老实的答案有时是：装第五台之前，先把进线弄好。",
    ],
  },
  buildings: {
    en: [
      "Pre-war two- and three-storey shophouses with load-bearing party walls",
      "Original timber ceilings that cannot take a recessed cassette",
      "Design studios, galleries and small law offices in converted upper floors",
      "Temple and association buildings with high-volume halls",
    ],
    ms: [
      "Rumah kedai pra-perang dua dan tiga tingkat dengan dinding kongsi menanggung beban",
      "Siling kayu asal yang tidak boleh menampung cassette tenggelam",
      "Studio reka bentuk, galeri dan pejabat guaman kecil di tingkat atas yang diubah",
      "Bangunan kuil dan persatuan dengan dewan berisipadu tinggi",
    ],
    zh: [
      "战前两三层店屋，共用墙是承重墙",
      "原木天花板，装不了嵌入式机",
      "改过的楼上：设计工作室、画廊、小律所",
      "庙宇与会馆建筑，厅堂挑高",
    ],
  },
  localIssues: {
    en: [
      {
        title: "Fixing points that predate the bracket",
        body: "Party walls are old brick; a modern outdoor bracket bolted with shallow fixings will loosen over years of vibration. We use through-fixings or a frame, and we check existing brackets rather than re-tightening them.",
      },
      {
        title: "Ceilings that cannot hide a cassette",
        body: "Original timber joists mean a recessed unit has nowhere to go without structural work. The practical answer is a high-wall unit, priced from the approved wall-mounted rows. Running ductwork above the joists is someone else's job — ducted work is outside what we take — and the cost difference is worth knowing before anyone cuts.",
      },
      {
        title: "Single-phase supply at its limit",
        body: "A studio with four splits plus computers sits close to the connection's limit, and lights dim at compressor start. That is an electrician's upgrade, not an air-cond repair, and we will say so before quoting a fifth unit.",
      },
    ],
    ms: [
      {
        title: "Titik pemasangan yang lebih tua daripada braket",
        body: "Dinding kongsi ialah bata lama; braket luaran moden yang dibolkan dengan pengikat cetek akan longgar selepas bertahun getaran. Kami menggunakan pengikat tembus atau rangka, dan kami memeriksa braket sedia ada dan bukan mengetatkannya semula.",
      },
      {
        title: "Siling yang tidak boleh menyembunyikan cassette",
        body: "Gelegar kayu asal bermakna unit tenggelam tiada tempat tanpa kerja struktur. Jawapan praktikalnya ialah unit dinding tinggi, dihargakan daripada baris unit dinding yang diluluskan. Menjalankan salur di atas gelegar ialah kerja pihak lain — kerja bersalur di luar bidang kami — dan perbezaan kos itu wajar diketahui sebelum sesiapa memotong.",
      },
      {
        title: "Bekalan fasa tunggal pada hadnya",
        body: "Studio dengan empat split serta komputer berada hampir pada had sambungan, dan lampu malap ketika kompressor bermula. Itu peningkatan juruelektrik, bukan pembaikan aircond, dan kami akan menyatakannya sebelum menyebut harga unit kelima.",
      },
    ],
    zh: [
      {
        title: "固定点比支架还老",
        body: "共用墙是老砖墙；用浅埋件打上去的现代室外机托架，几年振动下来一定会松。我们用穿透式固定件或者做框架，而且会检查既有托架，而不是把它再拧一遍。",
      },
      {
        title: "藏不下嵌入式机的天花板",
        body: "原木搁栅意味着想装嵌入式机就得动结构。实际的做法是高墙机，按已核准的壁挂机价目行报。在搁栅上方走风管是别人接的活 —— 风管工程不在我们范围内 —— 但这个差价值得在任何人开始锯之前先弄清楚。",
      },
      {
        title: "贴着上限的单相进线",
        body: "四台分体机加一堆电脑的工作室，就贴着这条进线的上限，压缩机一启动灯就暗。那是电工的升级活，不是空调维修 —— 我们会先说明，再报第五台的价。",
      },
    ],
  },
  access: {
    en: [
      "Heritage buildings: no drilling into party walls without the owner's written agreement",
      "Loading is on foot from the main road in most cases — narrow five-foot ways",
      "Work in occupied studios is scheduled outside opening hours where possible",
      "Daytime parking is limited and enforced; we plan the arrival window tightly",
    ],
    ms: [
      "Bangunan warisan: tiada penggerudian ke dinding kongsi tanpa persetujuan bertulis pemilik",
      "Memuat biasanya dengan berjalan kaki dari jalan utama — lorong lima kaki yang sempit",
      "Kerja di studio yang beroperasi dijadualkan di luar waktu operasi jika boleh",
      "Parkir siang terhad dan dikuatkuasakan; kami merancang tetingkap ketibaan dengan ketat",
    ],
    zh: [
      "历史建筑：没有业主书面同意，不得在共用墙上开孔",
      "多数情况从大路步行搬运 —— 五脚基很窄",
      "在营业中的工作室施工，尽量排到非营业时间",
      "白天车位有限且执法严格；我们把到场时间窗排得很紧",
    ],
  },
  nearby: ["bukit-bintang", "kuala-lumpur-city", "bangsar", "cheras", "setapak"],
  postcodes: ["50460"],
  faqs: {
    en: [
      {
        question: "Can you work in the pre-war shophouses in Kampung Attap?",
        answer: "We can, but the building sets the method. Pre-war shophouses here have timber floors, shared party walls and almost no ceiling void, so the pipe runs on the surface and the unit is fixed to the wall rather than hung from a slab. We check the fixing and agree the route with the owner before starting.",
      },
    ],
    ms: [
      {
        question: "Bolehkah anda bekerja di lot kedai pra-perang di Kampung Attap?",
        answer: "Boleh, tetapi bangunannya menentukan kaedah. Lot kedai pra-perang di sini mempunyai lantai kayu, dinding kongsi dan hampir tiada ruang siling, jadi paip dipasang di permukaan dan unit dipasang pada dinding dan bukan digantung dari papak. Kami periksa pengikat dan bersetuju laluan dengan pemilik sebelum bermula.",
      },
    ],
    zh: [
      {
        question: "甘榜亚答的战前店屋你们能做吗？",
        answer: "能，但得照建筑条件来。这里的战前店屋是木楼板、共用隔墙，几乎没有天花夹层，所以管只能明装、机固定在墙上而不是吊在楼板下。开工前我们会先检查固定件，并跟屋主谈好走向。",
      },
    ],
  },
  confirmed: true,
};

export const kampungJawa: AreaContent = {
  slug: "kampung-jawa",
  kind: "kampung",
  name: { en: "Kampung Jawa", ms: "Kampung Jawa", zh: "爪哇村" },
  region: { en: "Kuala Lumpur", ms: "Kuala Lumpur", zh: "吉隆坡" },
  parent: { en: "Kuala Lumpur", ms: "Kuala Lumpur", zh: "吉隆坡" },
  headline: {
    en: "Air-Cond Service in Kampung Jawa",
    ms: "Servis Aircond di Kampung Jawa",
    zh: "爪哇村空调服务",
  },
  summary: {
    en: "A pocket of low-rise housing a walk from Bukit Bintang, where heritage rules, narrow lanes and a tourist-adjacent location all shape the job.",
    ms: "Kantong perumahan rendah dalam jarak berjalan kaki dari Bukit Bintang, di mana peraturan warisan, lorong sempit dan lokasi bersebelahan pelancong membentuk kerjanya.",
    zh: "离武吉免登几步路的一片低层住宅 —— 历史保护规定、窄巷和紧邻旅游区的位置，一起决定了这里的活怎么干。",
  },
  intro: {
    en: [
      "Kampung Jawa is a small settlement of low-rise houses and walk-up flats tucked behind the Jalan Pudu corridor, close enough to Bukit Bintang that a guest could walk to it and never know it was there. The housing is a mix of original village lots, 1980s flats and a few converted shophouses now used as budget accommodation.",
      "Two constraints dominate. The first is access: lanes are narrow, parking is metered and enforced, and a van cannot always get within carrying distance. The second is that many of these buildings sit in an area where exterior changes need approval, so an outdoor unit cannot simply be moved to a more convenient wall.",
      "The practical result is that we plan the outdoor position as carefully as the indoor one. Where a condenser has to stay where it is, the answer is often a deeper clean on a shorter interval rather than a relocation that will not be approved.",
    ],
    ms: [
      "Kampung Jawa ialah petempatan kecil rumah rendah dan flat walk-up yang tersembunyi di belakang koridor Jalan Pudu, cukup dekat dengan Bukit Bintang sehingga tetamu boleh berjalan ke situ tanpa mengetahui ia wujud. Perumahannya campuran lot kampung asal, flat 1980-an dan beberapa rumah kedai yang diubah menjadi penginapan bajet.",
      "Dua kekangan mendominasi. Pertama akses: lorong sempit, parkir bermeter dan dikuatkuasakan, dan van tidak selalu dapat menghampiri dalam jarak angkut. Kedua, banyak bangunan ini berada di kawasan di mana perubahan luaran memerlukan kelulusan, jadi unit luaran tidak boleh begitu sahaja dipindahkan ke dinding yang lebih sesuai.",
      "Hasil praktikalnya ialah kami merancang kedudukan luaran sama telitinya dengan dalaman. Di mana kondenser perlu kekal di tempatnya, jawapannya sering cucian lebih mendalam pada selang lebih pendek dan bukan pemindahan yang tidak akan diluluskan.",
    ],
    zh: [
      "爪哇村是藏在 Jalan Pudu 走廊背后的一小片低层住宅和无电梯公寓，离武吉免登近到一个游客可以走过去、却根本不知道它在那儿。房子是原村地块、1980 年代组屋，加上几家改成了廉价住宿的店屋的混合。",
      "两个约束主导一切。第一是进出：巷子窄、停车收费且执法，面包车有时根本进不到能搬的距离。第二是这些楼里很多处在「外立面改动需报批」的范围，所以室外机不是想挪到哪面墙就挪得过去。",
      "实际的结果是，我们规划室外机位和规划室内机一样认真。必须留在原位的冷凝器，答案通常是「间隔更短的、更彻底的清洗」，而不是一次批不下来的搬迁。",
    ],
  },
  buildings: {
    en: [
      "Original village lots with single-storey houses and small extensions",
      "1980s walk-up flats with external air-cond ledges and no lift",
      "Converted shophouses now used as budget accommodation",
      "Small food premises and workshops in the lane network",
    ],
    ms: [
      "Lot kampung asal dengan rumah setingkat dan sambungan kecil",
      "Flat walk-up 1980-an dengan birai aircond luaran dan tiada lif",
      "Rumah kedai yang diubah menjadi penginapan bajet",
      "Premis makanan kecil dan bengkel dalam rangkaian lorong",
    ],
    zh: [
      "原村地块上的单层屋与小扩建",
      "1980 年代无电梯组屋，外挂空调台，没有电梯",
      "改成廉价住宿的店屋",
      "巷子深处的小餐饮与作坊",
    ],
  },
  localIssues: {
    en: [
      {
        title: "Condensers that cannot be relocated",
        body: "Exterior changes in this pocket often need approval, so a badly placed outdoor unit stays badly placed. The workable answer is a shorter cleaning interval and a proper fin clean rather than a hose-down, because the unit is being asked to run in conditions it was not positioned for.",
      },
      {
        title: "Budget accommodation running units to failure",
        body: "Guest rooms here run continuously and are serviced when they stop. That is the worst possible pattern for a compressor. A fixed quarterly visit across all rooms costs less than one replacement and removes the emergency call from a fully booked weekend.",
      },
      {
        title: "Metered parking that eats the visit",
        body: "Parking is metered and enforced throughout, and lanes are too narrow for a van in places. We plan the arrival window and the carry distance, and we quote for the carry rather than discovering it on the day.",
      },
    ],
    ms: [
      {
        title: "Kondenser yang tidak boleh dipindahkan",
        body: "Perubahan luaran di kantong ini sering memerlukan kelulusan, jadi unit luaran yang terletak teruk kekal terletak teruk. Jawapan yang boleh dilaksanakan ialah selang cucian lebih pendek dan pembersihan sirip yang betul dan bukan siraman hos, kerana unit itu diminta beroperasi dalam keadaan yang bukan untuk kedudukannya.",
      },
      {
        title: "Penginapan bajet menjalankan unit sehingga gagal",
        body: "Bilik tetamu di sini beroperasi berterusan dan diservis apabila ia berhenti. Itu corak paling teruk untuk kompressor. Lawatan suku tahun tetap merentasi semua bilik berharga kurang daripada satu penggantian dan menghapuskan panggilan kecemasan pada hujung minggu yang penuh tempahan.",
      },
      {
        title: "Parkir bermeter yang memakan lawatan",
        body: "Parkir bermeter dan dikuatkuasakan sepanjang masa, dan lorong terlalu sempit untuk van di sesetengah tempat. Kami merancang tetingkap ketibaan dan jarak angkut, dan kami menyebut harga untuk angkutan itu dan bukan menemukannya pada hari kejadian.",
      },
    ],
    zh: [
      {
        title: "挪不了的冷凝器",
        body: "这一带的室外改动常常要报批，所以位置装坏了的室外机就一直是装坏了。可行的答案是缩短清洗间隔、做正经的翅片清洗而不是拿水管冲 —— 因为这台机正在一个不是为它选的位置上运转。",
      },
      {
        title: "跑到坏为止的廉价住宿",
        body: "这里的客房机器一直转，停了才修。那是对压缩机最糟的一种模式。全部房间一个固定的季度上门，比换一台便宜，还能把「满房周末的那通急修电话」消掉。",
      },
      {
        title: "吃掉工时的收费车位",
        body: "全区收费停车、全程执法，有些巷子窄到面包车进不来。我们排好到场时间窗和搬运距离，并且为搬运报价 —— 而不是当天才发现。",
      },
    ],
  },
  access: {
    en: [
      "Metered, enforced parking throughout — the arrival window is planned, not improvised",
      "Lanes too narrow for a van in places; equipment is carried and quoted for",
      "Exterior changes may need approval; we will not move an outdoor unit that cannot be moved",
      "Guest accommodation work is scheduled between check-outs",
    ],
    ms: [
      "Parkir bermeter dan dikuatkuasakan sepanjang masa — tetingkap ketibaan dirancang, bukan diimprovisasi",
      "Lorong terlalu sempit untuk van di sesetengah tempat; peralatan diangkut dan disebut harga",
      "Perubahan luaran mungkin memerlukan kelulusan; kami tidak akan memindahkan unit luaran yang tidak boleh dipindahkan",
      "Kerja penginapan tetamu dijadualkan antara waktu daftar keluar",
    ],
    zh: [
      "全区收费停车并执法 —— 到场时间窗是排好的，不是临时凑",
      "部分巷子进不了面包车；设备靠搬，并且单独报价",
      "室外改动可能需报批；挪不了的室外机我们不会硬挪",
      "住宿类的活排在退房与入住之间",
    ],
  },
  nearby: ["bukit-bintang", "kuala-lumpur-city", "bangsar", "cheras", "kampung-attap"],
  postcodes: ["55100"],
  faqs: {
    en: [
      {
        question: "The walk-up flats in Kampung Jawa have no lift. Can you still reach the outdoor unit?",
        answer: "Yes. On these blocks the outdoor unit is usually on an external ledge reached through the kitchen window, so the work is done from the inside with the unit secured rather than hanging outside. It takes longer than a ground-floor job, which is why the floor number is asked at booking.",
      },
      {
        question: "Some shophouses here have been converted into budget rooms. Is that a different job?",
        answer: "It is. Converted shophouses often have several small units added over the years, sharing one outdoor condenser and one drain. Before quoting we check whether that drain can carry the condensate from all of them, because a wash that clears the coil but not the drain leaves the ceiling stain in place.",
      },
    ],
    ms: [
      {
        question: "Flat rumah bertingkat di Kampung Jawa tiada lif. Masih boleh sampai ke unit luar?",
        answer: "Boleh. Pada blok begini unit luar biasanya terletak di birai luar yang dicapai melalui tingkap dapur, jadi kerja dibuat dari dalam dengan unit dikunci keselamatan dan bukan bergantung di luar. Ia mengambil masa lebih lama daripada kerja di tingkat bawah, sebab itulah nombor tingkat ditanya semasa menempah.",
      },
      {
        question: "Sesetengah kedai di sini telah diubah menjadi bilik sewa murah. Kerjanya berbeza?",
        answer: "Ya. Kedai yang diubah suai kerap mempunyai beberapa unit kecil ditambah sepanjang tahun, berkongsi satu kondenser luar dan satu saliran. Sebelum sebut harga kami periksa sama ada saliran itu mampu menampung kondensat semua unit, kerana cucian yang membersihkan gegelung tetapi bukan saliran meninggalkan kesan pada siling.",
      },
    ],
    zh: [
      {
        question: "甘榜爪哇的无升降机组屋，你们到得了室外机吗？",
        answer: "到得了。这类楼栋的室外机通常放在外侧平台，要从厨房窗口过去，所以是从室内作业、机组先做好固定，而不是挂在外面。比地面层的工程耗时，这也是预约时要问楼层的原因。",
      },
      {
        question: "这里有些店屋被改成廉价房间，工程不一样吗？",
        answer: "不一样。改装店屋往往多年陆续加装了好几台小机组，共用一个室外机与一条排水。报价前我们会先确认那条排水能否承受所有机组的冷凝水，因为只清盘管不清排水，天花板的水渍还是留着。",
      },
    ],
  },
  confirmed: true,
};
