import type { AreaContent } from "@/lib/content/types";

/**
 * Kuala Lumpur expansion, batch two.
 *
 * The districts that sit between the city and the industrial belt: hillside
 * terraces, the old new villages, the warehouse edges and the shop-lot rows
 * that carry most of the area's food trade.
 */

export const setiawangsa: AreaContent = {
  slug: "setiawangsa",
  kind: "town",
  name: { en: "Setiawangsa", ms: "Setiawangsa", zh: "瑟迪亚旺沙" },
  region: { en: "Kuala Lumpur", ms: "Kuala Lumpur", zh: "吉隆坡" },
  parent: { en: "Setiawangsa", ms: "Setiawangsa", zh: "Setiawangsa" },
  headline: {
    en: "Air-Cond Service in Setiawangsa",
    ms: "Servis Aircond di Setiawangsa",
    zh: "Setiawangsa 空调服务",
  },
  summary: {
    en: "Hillside living on the north-east edge of the city, where the slope decides how a unit is installed, how it drains and whether it can be reached at all.",
    ms: "Kediaman lereng bukit di pinggir timur laut bandar, di mana cerun menentukan cara unit dipasang, cara ia mengalir dan sama ada ia boleh dicapai langsung.",
    zh: "城市东北边缘的山坡住宅区 —— 坡度决定机组怎么装、怎么排水，甚至决定够不够得着。",
  },
  intro: {
    en: [
      "Setiawangsa is built on ground that falls away quickly, and that single fact shapes every job here. Terraces are stepped, so the outdoor unit of one house sits at the level of a neighbour's roof. Condominiums are cut into the slope with retaining walls behind them. Drain routes run downhill and then have to be lifted back up to a stack, which is where most of the leaks start.",
      "The housing is a mix of three generations: 1980s terraces from the first phase, the mid-2000s condominium towers around the LRT, and a steady trickle of rebuilds where an old house has been replaced by a four-storey modern one. The rebuilds matter, because a new house on an old plot often keeps the old unit positions and adds two more.",
      "Access is the practical constraint. Several roads here are steep enough that a loaded van struggles, and some lanes are gated by the residents' association. We ask which entrance you use and whether the guard needs a name, because arriving at the wrong gate on these hills can cost twenty minutes of reversing.",
    ],
    ms: [
      "Setiawangsa dibina di atas tanah yang menurun dengan cepat, dan fakta tunggal itu membentuk setiap kerja di sini. Teresnya bertangga, jadi unit luar sebuah rumah berada pada aras bumbung jiran. Kondominium dipotong ke dalam cerun dengan dinding penahan di belakangnya. Laluan saliran menuruni bukit dan kemudian perlu dinaikkan semula ke stok, di situlah kebanyakan kebocoran bermula.",
      "Perumahannya campuran tiga generasi: teres 1980-an dari fasa pertama, menara kondominium pertengahan 2000-an di sekitar LRT, dan aliran berterusan pembinaan semula di mana rumah lama diganti dengan rumah moden empat tingkat. Pembinaan semula ini penting, kerana rumah baharu di plot lama sering mengekalkan kedudukan unit lama dan menambah dua lagi.",
      "Akses ialah kekangan praktikal. Beberapa jalan di sini cukup curam sehingga van bermuatan bergelut, dan sesetengah lorong berpagar oleh persatuan penduduk. Kami bertanya pintu masuk mana yang anda guna dan sama ada pengawal memerlukan nama, kerana tiba di pintu yang salah di bukit ini boleh membazirkan dua puluh minit mengundur.",
    ],
    zh: [
      "Setiawangsa 建在落差很大的地上，这一个事实塑造了这里每一单工程。排屋是阶梯式排列的，所以一户的室外机可能正好在邻居屋顶的高度。公寓是切进山坡里的，后面还有挡土墙。排水往下走，然后又要被抬回升到立管，漏水大多就从那里开始。",
      "这里的房子横跨三代：第一期的 1980 年代排屋、轻轨一带 2000 年代中期的公寓高楼，还有持续不断的重建 —— 老房子拆掉，换成四层高的现代住宅。重建很关键，因为旧地块上的新房子常常沿用旧的机组位置，又多加了两个。",
      "真正的限制是进出。这里有几条坡道陡到满载的货车都吃力，有些巷子还被居民协会设了闸。我们会先问您用哪个入口、保安那边要不要报名字，因为在这种坡地上走错闸口，光是倒车就要二十分钟。",
    ],
  },
  buildings: {
    en: [
      "Stepped terraces from the 1980s, many now rebuilt as multi-storey homes",
      "Condominium towers cut into the slope with retaining walls behind them",
      "Walk-up flats on the lower roads, with brackets facing the valley",
      "Shophouses along the main road serving the residential streets above",
      "A small number of bungalow plots with long pipe runs to a rear condenser",
    ],
    ms: [
      "Teres bertangga dari 1980-an, banyak kini dibina semula sebagai rumah berbilang tingkat",
      "Menara kondominium dipotong ke dalam cerun dengan dinding penahan di belakang",
      "Flat tanpa lif di jalan bawah, dengan pendakap menghadap lembah",
      "Kedai di sepanjang jalan utama yang melayani jalan kediaman di atasnya",
      "Sebilangan kecil plot banglo dengan laluan paip panjang ke kondenser belakang",
    ],
    zh: [
      "1980 年代的阶梯式排屋，很多已重建为多层住宅",
      "切进山坡的公寓高楼，后方有挡土墙",
      "低处道路旁的无升降机组屋，支架朝向山谷",
      "大路旁的店屋，服务上方的住宅街",
      "少数独立屋地块，管路长到后方冷凝器",
    ],
  },
  localIssues: {
    en: [
      {
        title: "Drains that must climb before they fall",
        body: "On a slope the condensate pipe often leaves the unit downhill but the stack is uphill. The lift is done with a small pump on some houses and with a hopeful slope on others. When the slope route is wrong, water stands in the pipe, algae grows and the ceiling below stains in the first hot month.",
      },
      {
        title: "Outdoor units at a neighbour's roof level",
        body: "Stepped terraces put the condenser where the next house's roof meets yours, and leaves collect there. Debris on the coil plus warm air from the roof is a capacity problem every summer. Cleaning helps; a cover and a clear gap help more.",
      },
      {
        title: "Rebuilds that keep the old unit positions",
        body: "When an old terrace is replaced, the new house is often three times the volume and keeps the original two unit points. The result is a system sized for the old house running a new one. We measure the rooms rather than trusting what was there before.",
      },
    ],
    ms: [
      {
        title: "Saliran yang perlu mendaki sebelum menurun",
        body: "Di cerun, paip kondensat sering keluar menurun dari unit tetapi stok berada di atas. Angkatan dibuat dengan pam kecil pada sesetengah rumah dan dengan kecerunan penuh harapan pada yang lain. Apabila laluan kecerunan salah, air bertakung dalam paip, alga tumbuh dan siling di bawah bernoda pada bulan panas pertama.",
      },
      {
        title: "Unit luar pada aras bumbung jiran",
        body: "Teres bertangga meletakkan kondenser di tempat bumbung rumah sebelah bertemu rumah anda, dan daun berkumpul di situ. Serpihan pada gegelung ditambah udara panas dari bumbung ialah masalah kapasiti setiap musim panas. Cucian membantu; penutup dan jurang yang lapang membantu lebih.",
      },
      {
        title: "Pembinaan semula yang mengekalkan kedudukan unit lama",
        body: "Apabila teres lama diganti, rumah baharu sering tiga kali isipadu dan mengekalkan dua titik unit asal. Hasilnya sistem yang disaiz untuk rumah lama menjalankan rumah baharu. Kami mengukur bilik dan bukan mempercayai apa yang ada sebelum ini.",
      },
    ],
    zh: [
      {
        title: "要先爬升才往下流的排水",
        body: "在坡地上，冷凝水管往往从机组往下走，可是立管在上方。有的撑屋装了小水泵，有的就靠「希望坡度」。坡度路线不对时，水积在管里、长青苔，第一个热月楼下天花就出印子。",
      },
      {
        title: "室外机在邻居屋顶高度",
        body: "阶梯式排屋把冷凝器放在隔壁屋顶与您家相接的位置，落叶全积在那里。盘管上的杂物加上屋顶的热气，每个夏天都是冷量问题。清洗有用；加罩子、留出间距更有用。",
      },
      {
        title: "重建后沿用旧机组位",
        body: "老排屋拆掉重建成三倍体量的房子，却常常保留原来两个机组位。结果是按旧房子配的系统在跑新房子。我们会量房间，而不是相信以前怎么装就怎么装。",
      },
    ],
  },
  access: {
    en: [
      "Several roads are gated by residents' associations; tell us which gate your house uses and whether a name has to be given at the boom.",
      "Steep driveways and tight corners mean the van sometimes cannot reach the door — allow carrying time on the hillside lanes.",
      "Condominium blocks here usually need a permit 24 hours ahead and limit noisy work to weekday mornings.",
      "Retaining walls behind the towers restrict rear access; on some rows the outdoor unit can only be reached from the unit above.",
    ],
    ms: [
      "Beberapa jalan berpagar oleh persatuan penduduk; beritahu pintu mana rumah anda guna dan sama ada nama perlu diberi di palang.",
      "Lerengan curam dan selekoh sempit bermakna van kadang tidak dapat sampai ke pintu — sediakan masa mengusung di lorong bukit.",
      "Blok kondominium di sini biasanya memerlukan permit 24 jam lebih awal dan mengehadkan kerja berbunyi pada pagi hari bekerja.",
      "Dinding penahan di belakang menara menyekat akses belakang; pada sesetengah deretan unit luar hanya boleh dicapai dari unit di atas.",
    ],
    zh: [
      "有几条路被居民协会设了闸；告诉我们您家走哪个闸口、栏杆处要不要报名字。",
      "陡车道与急弯让货车有时到不了门口 —— 坡道巷子要预留搬运时间。",
      "这里的公寓一般要提前 24 小时办许可，吵闹的工程只准工作日早上。",
      "高楼后方的挡土墙限制了后侧进出；有些排的室外机只能从上一户过去。",
    ],
  },
  faqs: {
    en: [
      {
        question: "My Setiawangsa house drains slowly and the ceiling below is staining. What is happening?",
        answer:
          "On a slope the drain often has to rise to reach the stack, and if that lift is done with slope alone the water never fully clears. It sits, algae forms, and the joint that fails is always the lowest one. A small condensate pump or a rerouted fall fixes it properly; flushing alone buys a few weeks.",
      },
      {
        question: "Can you get a van up a steep Setiawangsa lane?",
        answer:
          "Usually, but not always to the door. Several lanes are too steep or too narrow for a loaded vehicle, so we park at the nearest flat point and carry. Tell us the gradient and whether there is a turning space when you book, and the crew will bring the right amount of equipment rather than everything.",
      },
    ],
    ms: [
      {
        question: "Rumah saya di Setiawangsa mengalir perlahan dan siling di bawah bernoda. Apa yang berlaku?",
        answer:
          "Di cerun, saliran sering perlu menaik untuk sampai ke stok, dan jika angkatan itu dibuat dengan kecerunan sahaja, air tidak pernah benar-benar kosong. Ia bertakung, alga terbentuk, dan sambungan yang gagal sentiasa yang paling rendah. Pam kondensat kecil atau laluan yang dibetulkan menyelesaikannya dengan betul; bilasan sahaja membeli beberapa minggu.",
      },
      {
        question: "Bolehkah van naik ke lorong curam di Setiawangsa?",
        answer:
          "Biasanya boleh, tetapi tidak selalu sampai ke pintu. Beberapa lorong terlalu curam atau sempit untuk kenderaan bermuatan, jadi kami parkir di titik rata terdekat dan mengusung. Beritahu kecerunan dan sama ada ada ruang pusing semasa menempah, dan krew akan bawa peralatan yang cukup dan bukan semuanya.",
      },
    ],
    zh: [
      {
        question: "我在 Setiawangsa 的房子排水很慢，楼下天花也出印子，是什么问题？",
        answer:
          "坡地上的排水往往要先升高才接得到立管，如果只靠斜度硬拉，水永远排不干净。它积着、长青苔，失效的接头永远是最低那个。装一个小冷凝水泵或把落水重新走位才是正解；光冲洗只能顶几个星期。",
      },
      {
        question: "货车能上 Setiawangsa 的陡巷吗？",
        answer:
          "通常能，但不一定到门口。有几条巷子对满载车辆来说太陡或太窄，我们会停在最近的平地再搬。预约时讲一下坡度、有没有回转空间，师傅就会带刚好的器材，而不是把全部家当搬来。",
      },
    ],
  },
  nearby: ["wangsa-maju", "keramat", "setapak", "ampang", "kuala-lumpur-city"],
  postcodes: ["54200"],
  confirmed: true,
};

export const sungaiBesi: AreaContent = {
  slug: "sungai-besi",
  kind: "town",
  name: { en: "Sungai Besi", ms: "Sungai Besi", zh: "新街场" },
  region: { en: "Kuala Lumpur", ms: "Kuala Lumpur", zh: "吉隆坡" },
  parent: { en: "Bandar Tun Razak", ms: "Bandar Tun Razak", zh: "敦拉萨镇" },
  headline: {
    en: "Air-Cond Service in Sungai Besi",
    ms: "Servis Aircond di Sungai Besi",
    zh: "新街场空调服务",
  },
  summary: {
    en: "An old airfield, an army camp and a construction corridor that has been rebuilding itself for a decade — dust is the defining condition, and it changes the service interval.",
    ms: "Lapangan terbang lama, kem tentera dan koridor pembinaan yang membina semula dirinya sejak sedekad — habuk ialah keadaan yang menentukan, dan ia mengubah selang servis.",
    zh: "旧机场、军营，还有十年来一直在重建的施工走廊 —— 灰尘是这里的常态，也改变了保养周期。",
  },
  intro: {
    en: [
      "Sungai Besi has been a construction site for most of the last decade. Between the highway works, the redevelopment of the old airfield land and the steady stream of new residential towers, there is almost always something being cut, ground or demolished within sight of any unit we open. That dust does not stay outside.",
      "The building mix is unusually wide for one district. There are 1970s flats and quarters near the camp, low-cost walk-ups, a large belt of medium-cost apartments, and now serviced residences selling to buyers who work in the city. A single street can hold all of them.",
      "The practical consequence is that filters here clog two to three times faster than in, say, Damansara, and outdoor coils take a film of cement dust that sets when it gets damp. We adjust the advice rather than the price: wash the filter monthly, and expect an outdoor coil rinse more often than the standard yearly visit.",
    ],
    ms: [
      "Sungai Besi telah menjadi tapak pembinaan hampir sepanjang dekad lalu. Antara kerja lebuh raya, pembangunan semula tanah lapangan terbang lama dan aliran menara kediaman baharu, hampir selalu ada sesuatu yang dipotong, dikisar atau dirobohkan dalam pandangan mana-mana unit yang kami buka. Habuk itu tidak kekal di luar.",
      "Campuran bangunannya luar biasa luas untuk satu daerah. Terdapat flat dan kuarters 1970-an berhampiran kem, rumah bertingkat kos rendah, jalur besar apartmen kos sederhana, dan kini kediaman berperkhidmatan yang dijual kepada pembeli yang bekerja di bandar. Satu jalan boleh memuatkan semuanya.",
      "Kesan praktikalnya ialah penapis di sini tersumbat dua hingga tiga kali lebih cepat berbanding, contohnya, Damansara, dan gegelung luar menerima lapisan habuk simen yang mengeras apabila lembap. Kami menyesuaikan nasihat, bukan harga: cuci penapis setiap bulan, dan jangkakan bilasan gegelung luar lebih kerap daripada lawatan tahunan biasa.",
    ],
    zh: [
      "新街场在过去十年大部分时间都是工地。高速公路工程、旧机场地段的重新开发，加上源源不断的新住宅高楼 —— 我们打开任何一台机，视线范围内几乎总有什么在被切割、碾磨或拆除。那些灰尘不会乖乖留在外面。",
      "这里的建筑类型多得出奇。军营附近有 1970 年代的组屋与宿舍、廉价多层住宅、一大片中价公寓，现在还有卖给城市上班族的服务式住宅。一条街上可以同时有这几种。",
      "实际后果是：这里的滤网堵塞速度比八打灵再也那一带快两到三倍，室外盘管上会结一层水泥灰，受潮就硬化。我们调整的是建议而不是价格：滤网每月洗，室外盘管要比标准的每年一次更频繁地冲洗。",
    ],
  },
  buildings: {
    en: [
      "1970s flats and quarters near the army camp",
      "Low-cost walk-up blocks with brackets over shared corridors",
      "Medium-cost apartments from the 1990s, mostly two and three bedrooms",
      "New serviced residences along the highway frontage",
      "Contractor site offices, workshops and equipment yards at the industrial edges",
    ],
    ms: [
      "Flat dan kuarters 1970-an berhampiran kem tentera",
      "Blok rumah bertingkat kos rendah dengan pendakap di atas koridor kongsi",
      "Apartmen kos sederhana dari 1990-an, kebanyakannya dua dan tiga bilik",
      "Kediaman berperkhidmatan baharu di sepanjang hadapan lebuh raya",
      "Pejabat tapak kontraktor, bengkel dan laman peralatan di pinggir perindustrian",
    ],
    zh: [
      "军营附近的 1970 年代组屋与宿舍",
      "廉价多层楼，支架挂在共用走廊上方",
      "1990 年代中价公寓，多为两房三房",
      "高速公路旁新建的服务式住宅",
      "工业边缘的承包商工地办公室、工坊与器材场",
    ],
  },
  localIssues: {
    en: [
      {
        title: "Cement dust that sets on the coil",
        body: "Construction dust is not the same as household dust. It contains cement fines that harden when they take up moisture, so a coil that is merely dusty in another district becomes a coil with a crust here. Rinsing the outdoor coil every six to nine months is the honest recommendation for this postcode.",
      },
      {
        title: "Filters nobody checks in a rented flat",
        body: "In the low-cost walk-ups the tenant changes every year or two and no one ever washes a filter. When we open the unit the filter is opaque and the blower is coated. A cheap wash between tenancies is far better value than an overhaul once the motor has been running hot for two years.",
      },
      {
        title: "Site offices that run seven days",
        body: "Contractor offices near the works keep long hours and the portacabin units are small for the load. A 1.0 HP in a metal-walled cabin in full sun will run all day and still not cope; we say so rather than washing it twice.",
      },
    ],
    ms: [
      {
        title: "Habuk simen yang mengeras pada gegelung",
        body: "Habuk pembinaan tidak sama dengan habuk rumah. Ia mengandungi serbuk simen yang mengeras apabila menyerap lembapan, jadi gegelung yang hanya berdebu di daerah lain menjadi gegelung berkulit di sini. Membilas gegelung luar setiap enam hingga sembilan bulan ialah saranan jujur untuk poskod ini.",
      },
      {
        title: "Penapis yang tiada siapa periksa di flat sewa",
        body: "Di rumah bertingkat kos rendah, penyewa bertukar setiap tahun atau dua dan tiada siapa mencuci penapis. Apabila kami buka unit, penapis legap dan blower bersalut. Cucian murah antara penyewa jauh lebih berbaloi daripada overhaul selepas motor beroperasi panas dua tahun.",
      },
      {
        title: "Pejabat tapak yang beroperasi tujuh hari",
        body: "Pejabat kontraktor berhampiran tapak kerja beroperasi lama dan unit kabin portabel kecil untuk bebannya. 1.0 HP dalam kabin berdinding logam di bawah matahari penuh akan beroperasi sepanjang hari dan masih tidak memadai; kami beritahu terus dan bukan mencucinya dua kali.",
      },
    ],
    zh: [
      {
        title: "会在盘管上硬化的水泥灰",
        body: "施工灰尘和家用灰尘不一样。里面有水泥细粉，吸水就硬化，所以在别区只是「有灰」的盘管，在这里会结成壳。这个邮区老实的建议是每六到九个月冲洗一次室外盘管。",
      },
      {
        title: "出租组屋没人看滤网",
        body: "廉价多层楼一两年换一个租客，从来没人洗过滤网。我们打开的时候，滤网已经不透光，风轮上糊了一层。换租客之间做一次便宜的清洗，远比马达热跑两年后做一次大修划算。",
      },
      {
        title: "七天都开的工地办公室",
        body: "工地旁的承包商办公室工时长，组合屋的机组对负荷来说又偏小。铁皮墙、太阳直晒下的 1.0 HP 会开一整天还是不凉；我们会直说，而不是帮您洗两次。",
      },
    ],
  },
  access: {
    en: [
      "Construction traffic controls change weekly; tell us which entrance is open today rather than the one on the map.",
      "Site offices usually need a visitor pass and a nominated contact — give us the site manager's name with the booking.",
      "Walk-up blocks have no lift and no service bay; equipment is carried up and the slot is sized for it.",
      "Some lanes are blocked for utility works without notice; if you can send a photo of the street on the morning of the visit, the crew will not waste the trip.",
    ],
    ms: [
      "Kawalan trafik pembinaan berubah setiap minggu; beritahu pintu masuk mana yang dibuka hari ini dan bukan yang ada pada peta.",
      "Pejabat tapak biasanya memerlukan pas pelawat dan kenalan yang dicalonkan — berikan nama pengurus tapak bersama tempahan.",
      "Blok tanpa lif tiada lif dan tiada ruang servis; peralatan dibawa naik dan slot disesuaikan.",
      "Sesetengah lorong disekat untuk kerja utiliti tanpa notis; jika anda boleh hantar gambar jalan pada pagi lawatan, krew tidak akan membazir perjalanan.",
    ],
    zh: [
      "施工交通管制每周都在变；请告诉我们今天哪个入口开着，而不是地图上那个。",
      "工地办公室通常要访客证和指定联系人 —— 预约时把工地主管名字给我们。",
      "组屋没有升降机也没有工作车位，器材抬上楼，时段按此安排。",
      "有些巷子会因为管线工程临时封路；上门当天早上拍张街道照片来，师傅就不会白跑。",
    ],
  },
  faqs: {
    en: [
      {
        question: "How often should a unit in Sungai Besi be cleaned with all this construction dust?",
        answer:
          "Wash the indoor filter monthly yourself, and book a proper wash every nine to twelve months. The outdoor coil is the one to watch here: if it is near an active site, it may need a rinse every six to nine months because cement dust hardens on the fins and cannot be brushed off.",
      },
      {
        question: "Do you service contractor site offices and portacabins?",
        answer:
          "Yes, and we are honest about the outcome. A small unit in a metal cabin in full sun is doing more than it was designed for, so it will keep running long hours no matter how clean it is. We service it, tell you the limit, and quote a capacity change separately if the site wants one.",
      },
    ],
    ms: [
      {
        question: "Berapa kerap unit di Sungai Besi perlu dicuci dengan habuk pembinaan sebanyak ini?",
        answer:
          "Cuci penapis dalaman sendiri setiap bulan, dan tempah cucian betul setiap sembilan hingga dua belas bulan. Gegelung luar yang perlu diberi perhatian di sini: jika ia berhampiran tapak aktif, ia mungkin perlu dibilas setiap enam hingga sembilan bulan kerana habuk simen mengeras pada sirip dan tidak boleh diberus.",
      },
      {
        question: "Adakah anda menservis pejabat tapak kontraktor dan kabin portabel?",
        answer:
          "Ya, dan kami jujur tentang hasilnya. Unit kecil dalam kabin logam di bawah matahari penuh melakukan lebih daripada reka bentuknya, jadi ia akan beroperasi lama tidak kira berapa bersihnya. Kami servis, beritahu hadnya, dan sebut harga perubahan kapasiti secara berasingan jika tapak mahukannya.",
      },
    ],
    zh: [
      {
        question: "新街场灰尘这么大，机组多久该洗一次？",
        answer:
          "室内滤网您自己每月洗，正式清洗每九到十二个月一次。这里真正要留意的是室外盘管：如果靠近在施工的工地，可能每六到九个月就要冲一次，因为水泥灰会硬化在翅片上，刷不掉。",
      },
      {
        question: "承包商的工地办公室和组合屋你们做吗？",
        answer:
          "做，而且会老实讲结果。铁皮组合屋、太阳直晒下的小机组，本来就在超负荷工作，洗得再干净也照样长时间运转。我们会做、会说清楚极限，如果工地想改容量再另外报价。",
      },
    ],
  },
  nearby: ["bukit-jalil", "sri-petaling", "kota-kemuning", "salak-south", "cheras"],
  postcodes: ["57000", "57100"],
  confirmed: true,
};

export const salakSouth: AreaContent = {
  slug: "salak-south",
  kind: "subtown",
  name: { en: "Salak South", ms: "Salak South", zh: "沙叻秀" },
  region: { en: "Kuala Lumpur", ms: "Kuala Lumpur", zh: "吉隆坡" },
  parent: { en: "Sungai Besi", ms: "Sungai Besi", zh: "新街场" },
  headline: {
    en: "Air-Cond Service in Salak South",
    ms: "Servis Aircond di Salak South",
    zh: "沙叻秀空调服务",
  },
  summary: {
    en: "An old new village inside the city limits, with light industry on one side and single-storey timber houses on the other — two power supplies, two fault patterns, one postcode.",
    ms: "Kampung baru lama di dalam sempadan bandar, dengan industri ringan di satu sisi dan rumah kayu satu tingkat di sisi lain — dua bekalan kuasa, dua corak kerosakan, satu poskod.",
    zh: "城市边界内的老新村，一边是轻工业，一边是单层木屋 —— 两种供电、两种故障模式、同一个邮区。",
  },
  intro: {
    en: [
      "Salak South began as a resettlement village and was swallowed by the city as it grew. What remains is a tight grid of single-storey houses, many still timber, sitting directly against light industrial lots and warehouse yards. The two halves of the neighbourhood have almost nothing in common except the street they share.",
      "On the housing side, the constraint is the building itself: timber walls, low ceilings, single-phase supply and roofs that were never designed to carry an outdoor unit. Brackets have to go into a wall that will hold them, and the pipe route is often surface-run because there is no ceiling void to hide it in.",
      "On the industrial side the units are bigger and the loads are heavier. Warehouses want cooling in an office pod at the front, not the storage area, and they want it working before the drivers arrive. A 3-phase supply makes a bigger unit possible here, but only if the circuit was actually run for it — we check before quoting.",
    ],
    ms: [
      "Salak South bermula sebagai kampung penempatan semula dan ditelan bandar apabila ia berkembang. Yang tinggal ialah grid padat rumah satu tingkat, banyak masih kayu, terletak terus bersebelahan lot industri ringan dan laman gudang. Dua bahagian kejiranan ini hampir tiada persamaan kecuali jalan yang dikongsi.",
      "Di bahagian perumahan, kekangannya ialah bangunan itu sendiri: dinding kayu, siling rendah, bekalan fasa tunggal dan bumbung yang tidak pernah direka untuk memikul unit luar. Pendakap perlu masuk ke dinding yang mampu memegangnya, dan laluan paip sering dipasang di permukaan kerana tiada ruang siling untuk menyembunyikannya.",
      "Di bahagian industri, unit lebih besar dan bebannya lebih berat. Gudang mahu penyejukan di pod pejabat di hadapan, bukan kawasan simpanan, dan mereka mahu ia berfungsi sebelum pemandu tiba. Bekalan 3 fasa membolehkan unit lebih besar di sini, tetapi hanya jika litar benar-benar dipasang untuknya — kami periksa sebelum sebut harga.",
    ],
    zh: [
      "沙叻秀原本是安置新村，城市长大后被吞了进来。留下的是紧密的单层房屋网格，很多还是木屋，直接贴着轻工业地块与仓库场。这两半街区除了共用一条街，几乎没有共同点。",
      "住宅这一边，限制来自建筑本身：木墙、低天花、单相供电，屋顶从没设计要挂室外机。支架必须打进撑得住的墙，管路常常只能明装，因为没有天花夹层可以藏。",
      "工业那一边机组更大、负荷更重。仓库要的是前面办公隔间的冷气，不是仓储区，而且要在司机到场前就正常。三相电能支持更大的机组，但前提是回路真的拉过 —— 我们报价前会先查。",
    ],
  },
  buildings: {
    en: [
      "Single-storey timber and brick houses from the resettlement era",
      "Light industrial sheds and warehouse offices on the eastern edge",
      "Two- and three-storey shophouses with workshops on the ground floor",
      "Low-rise flats and quarters on the boundary with Sungai Besi",
      "Small food premises and coffee shops serving the industrial workers",
    ],
    ms: [
      "Rumah kayu dan bata satu tingkat dari era penempatan semula",
      "Bangsal industri ringan dan pejabat gudang di pinggir timur",
      "Lot kedai dua dan tiga tingkat dengan bengkel di tingkat bawah",
      "Flat rendah dan kuarters di sempadan dengan Sungai Besi",
      "Premis makanan kecil dan kedai kopi yang melayani pekerja industri",
    ],
    zh: [
      "安置新村年代的单层木屋与砖屋",
      "东侧的轻工业棚屋与仓库办公室",
      "两三层店屋，地面层是工坊",
      "与新街场交界处的低层组屋与宿舍",
      "服务工业工人的小食店与茶室",
    ],
  },
  localIssues: {
    en: [
      {
        title: "Timber walls that will not take a bracket",
        body: "A modern outdoor unit on a timber wall needs a spreader plate or a purpose-built frame; screwed straight in, it will pull loose within a season. We check the fixing rather than reusing whatever was there, because the second installer often did not.",
      },
      {
        title: "Roof voids too shallow for concealed pipe",
        body: "Single-storey houses here have almost no ceiling void, so the pipe has to run on the surface or through the wall. That is not a shortcoming to hide; it is what the building allows. Surface runs clipped properly and painted last longer than a pipe forced through a 100mm void and crushed.",
      },
      {
        title: "Warehouse offices calling for a domestic unit",
        body: "A front office pod in a warehouse can be 25 square metres with a metal roof above it, and a 1.0 HP unit is asked to cool it. It will not, on any afternoon in March. We size it properly rather than selling the same unit twice.",
      },
    ],
    ms: [
      {
        title: "Dinding kayu yang tidak dapat memikul pendakap",
        body: "Unit luar moden pada dinding kayu memerlukan plat penyebar atau rangka khas; diskru terus, ia akan tercabut dalam satu musim. Kami memeriksa pengikat dan bukan menggunakan semula apa yang ada, kerana pemasang kedua selalunya tidak berbuat demikian.",
      },
      {
        title: "Ruang bumbung terlalu cetek untuk paip tersembunyi",
        body: "Rumah satu tingkat di sini hampir tiada ruang siling, jadi paip perlu dipasang di permukaan atau melalui dinding. Itu bukan kekurangan untuk disembunyikan; itulah yang dibenarkan bangunan. Laluan permukaan yang diklip betul dan dicat bertahan lebih lama daripada paip yang dipaksa melalui ruang 100mm dan penyek.",
      },
      {
        title: "Pejabat gudang meminta unit kediaman",
        body: "Pod pejabat hadapan dalam gudang boleh berkeluasan 25 meter persegi dengan bumbung logam di atasnya, dan unit 1.0 HP diminta menyejukkannya. Ia tidak akan berjaya pada mana-mana petang bulan Mac. Kami menyaiZ dengan betul dan bukan menjual unit sama dua kali.",
      },
    ],
    zh: [
      {
        title: "撑不住支架的木墙",
        body: "现代室外机装在木墙上，要加垫板或专用框架；直接锁螺丝，一个季节就会松脱。我们会检查固定方式，而不是沿用现有的，因为上一个安装的人通常没做对。",
      },
      {
        title: "藏不了管的浅屋顶",
        body: "这里的单层屋几乎没有天花夹层，管只能走明管或穿墙。这不是要遮掩的缺点，而是建筑给的条件下限。明管用管夹固定好、最后上漆，比硬塞进 100mm 夹层被压扁的管耐用得多。",
      },
      {
        title: "仓库办公间用家用机",
        body: "仓库前面的办公隔间可能只有 25 平方米，上面是铁皮屋顶，却要一台 1.0 HP 来降温。三月的任何一个下午它都做不到。我们会按实际配，而不是同一台机卖两次。",
      },
    ],
  },
  access: {
    en: [
      "Lanes are shared with lorries loading at the warehouses; morning is the worst time and after 3pm the best.",
      "Some premises have no gate wide enough for a van — tell us and we will come with a smaller vehicle.",
      "Timber houses need the owner present for anything involving the wall or roof fixing.",
      "Industrial lots often have a 3-phase board but no labelled circuit; we trace it before connecting anything larger than a 1.0 HP.",
    ],
    ms: [
      "Lorong dikongsi dengan lori memuat di gudang; pagi ialah waktu paling teruk dan selepas 3 petang yang terbaik.",
      "Sesetengah premis tiada pintu pagar cukup lebar untuk van — beritahu kami dan kami akan datang dengan kenderaan lebih kecil.",
      "Rumah kayu memerlukan pemilik hadir untuk apa-apa yang melibatkan pengikat dinding atau bumbung.",
      "Lot industri sering mempunyai papan 3 fasa tetapi tiada litar berlabel; kami mengesannya sebelum menyambung apa-apa yang lebih besar daripada 1.0 HP.",
    ],
    zh: [
      "巷子与在仓库上落货的罗里共用；早上最糟，下午三点后最好。",
      "有些场所的大门货车进不去 —— 讲一声，我们换小车来。",
      "木屋凡涉及墙面或屋顶固定，都要屋主在场。",
      "工业地块常有三个电箱却没有标示回路；接任何大于 1.0 HP 的机组前，我们会先查清楚。",
    ],
  },
  faqs: {
    en: [
      {
        question: "Can an outdoor unit be mounted on a timber wall in Salak South?",
        answer:
          "Yes, but not directly. It needs a spreader plate or a frame that distributes the load across the studs, and the fixing has to be checked every couple of years. Screwed straight into the boards, a 30 kg condenser will work loose, and the first symptom is a rattle that people ignore until the bracket fails.",
      },
      {
        question: "Do you service warehouse offices and workshop units here?",
        answer:
          "Yes. The units are usually bigger and the circuits are 3-phase, so we check what the board can carry before quoting anything larger than a 1.0 HP. Warehouse front offices frequently need more capacity than they were given, and we say that as part of the quote rather than after.",
      },
    ],
    ms: [
      {
        question: "Bolehkah unit luar dipasang pada dinding kayu di Salak South?",
        answer:
          "Boleh, tetapi bukan terus. Ia memerlukan plat penyebar atau rangka yang menyebarkan beban merentasi stud, dan pengikatnya perlu diperiksa setiap dua tahun. Diskru terus ke papan, kondenser 30 kg akan longgar, dan gejala pertama ialah bunyi berdetar yang diabaikan sehingga pendakap gagal.",
      },
      {
        question: "Adakah anda menservis pejabat gudang dan unit bengkel di sini?",
        answer:
          "Ya. Unitnya biasanya lebih besar dan litarnya 3 fasa, jadi kami memeriksa keupayaan papan sebelum menyebut harga apa-apa yang lebih besar daripada 1.0 HP. Pejabat hadapan gudang kerap memerlukan kapasiti lebih daripada yang diberikan, dan kami menyatakannya sebagai sebahagian daripada sebut harga, bukan selepasnya.",
      },
    ],
    zh: [
      {
        question: "沙叻秀的木墙能装室外机吗？",
        answer:
          "能，但不能直接装。要加垫板或框架把重量分散到立柱上，而且每两年要检查一次固定件。直接锁在木板上，30 公斤的冷凝器会慢慢松，第一个征兆是异响，大家都忽略，直到支架出事。",
      },
      {
        question: "这里的仓库办公室和工坊机组你们做吗？",
        answer:
          "做。机组通常更大、回路是三电的，所以接任何大于 1.0 HP 的机组前，我们会先确认电箱能不能扛。仓库前办公间常常需要比当初给的更大容量，我们会写在报价里，而不是报价后才讲。",
      },
    ],
  },
  nearby: ["sungai-besi", "bukit-jalil", "sri-petaling", "kota-kemuning", "cheras"],
  postcodes: ["57100"],
  confirmed: true,
};

export const jinjang: AreaContent = {
  slug: "jinjang",
  kind: "town",
  name: { en: "Jinjang", ms: "Jinjang", zh: "增江" },
  region: { en: "Kuala Lumpur", ms: "Kuala Lumpur", zh: "吉隆坡" },
  parent: { en: "Kepong", ms: "Kepong", zh: "甲洞" },
  headline: {
    en: "Air-Cond Service in Jinjang",
    ms: "Servis Aircond di Jinjang",
    zh: "增江空调服务",
  },
  summary: {
    en: "The densest low-rise belt in Kepong: flats, timber houses and shop rows packed together, with high rental turnover and wiring that has been added to for fifty years.",
    ms: "Jalur bangunan rendah paling padat di Kepong: flat, rumah kayu dan deretan kedai rapat bersama, dengan pusing ganti sewa tinggi dan pendawaian yang ditambah selama lima puluh tahun.",
    zh: "甲洞最密集的低层住宅带：组屋、木屋与店屋挤在一起，租客流转换快，电线五十年来一层层往上加。",
  },
  intro: {
    en: [
      "Jinjang Utara and Jinjang Selatan are among the most densely populated parts of Kuala Lumpur, and they were built in stages with whatever was available. A single lane can hold a 1960s timber house, a 1980s four-storey walk-up and a shophouse with three separate tenancies above it. Working out what is behind a wall is part of the job.",
      "The electricity supply is the recurring theme. Most of these homes started with a single circuit, then gained a fridge, a heater, a second air-conditioner and a water pump. The board is often full, and the last addition was made by whoever was cheapest that year. When a unit trips the main, we look at the whole board, not at the unit.",
      "Rental turnover is the other constant. Rooms and flats here change tenants often, and each change brings a new complaint about a unit nobody has serviced. A wash between tenancies is the single cheapest thing a landlord can do, and it is also the thing most often skipped until a tenant refuses to sign.",
    ],
    ms: [
      "Jinjang Utara dan Jinjang Selatan ialah antara bahagian Kuala Lumpur paling padat penduduk, dan ia dibina berperingkat dengan apa sahaja yang ada. Satu lorong boleh memuatkan rumah kayu 1960-an, rumah bertingkat empat tingkat 1980-an dan lot kedai dengan tiga tenansi berasingan di atasnya. Menentukan apa yang ada di sebalik dinding ialah sebahagian daripada kerja.",
      "Bekalan elektrik ialah tema berulang. Kebanyakan rumah ini bermula dengan satu litar, kemudian mendapat peti sejuk, pemanas air, penghawa dingin kedua dan pam air. Papan sering penuh, dan tambahan terakhir dibuat oleh sesiapa yang paling murah tahun itu. Apabila unit melompatkan pemutus utama, kami memeriksa seluruh papan, bukan unit itu.",
      "Pusing ganti sewa ialah satu lagi yang tetap. Bilik dan flat di sini kerap bertukar penyewa, dan setiap pertukaran membawa aduan baharu tentang unit yang tiada siapa servis. Cucian antara penyewa ialah perkara termurah yang boleh dibuat tuan rumah, dan juga yang paling kerap dilangkau sehingga penyewa enggan menandatangani.",
    ],
    zh: [
      "增江北区与南区是吉隆坡人口最密的地方之一，而且是有什么材料就分阶段建起来的。一条巷子可以同时有 1960 年代木屋、1980 年代四层楼，以及楼上分成三个租户的店屋。搞清楚墙后面是什么，本身就是工作的一部分。",
      "电的问题反复出现。这些房子大多从一条回路开始，后来加了冰箱、热水器、第二台冷气、抽水泵。电箱常常满了，最后一次加装是当年谁最便宜就谁做的。机组一跳总闸，我们看的是整块电箱，而不是那台机。",
      "另一个不变的是租客流动。这里的房间和组屋经常换人，每换一次就来一宗「没人保养过的机组」的投诉。换租客之间做一次清洗，是房东能做的最便宜的事，也最常被跳过 —— 直到租客不肯签约。",
    ],
  },
  buildings: {
    en: [
      "Four-storey walk-up flats from the 1980s with external corridors",
      "1960s timber houses, many extended and re-roofed in stages",
      "Shophouses with two or three tenancies stacked above the ground floor",
      "Rebuilt three-storey houses on the original village lots",
      "Light workshops and small factories along the northern boundary",
    ],
    ms: [
      "Flat rumah bertingkat empat tingkat dari 1980-an dengan koridor luar",
      "Rumah kayu 1960-an, banyak diperluas dan dibumbung semula berperingkat",
      "Lot kedai dengan dua atau tiga tenansi bertindan di atas tingkat bawah",
      "Rumah tiga tingkat yang dibina semula di lot kampung asal",
      "Bengkel ringan dan kilang kecil di sepanjang sempadan utara",
    ],
    zh: [
      "1980 年代四层无升降机组屋，外部走廊",
      "1960 年代木屋，很多分阶段扩建、重铺屋顶",
      "店屋，地面层上方叠着两三个租户",
      "在原村地上重建的三层住宅",
      "北边边界沿线的轻工坊与小工厂",
    ],
  },
  localIssues: {
    en: [
      {
        title: "A board with no spare way",
        body: "The most common cause of a tripping unit here is not the unit. It is an old board carrying a heater, a pump and two air-conditioners with the last one wired into whatever was free. The fix is a dedicated circuit and a properly rated breaker, and it is a fraction of the cost of a burnt-out compressor.",
      },
      {
        title: "Units installed for one tenant, used by three",
        body: "A shophouse with three tenancies often has one outdoor condenser serving all of them. When one tenant adds a unit, the others lose capacity and nobody knows why. Mapping which indoor unit belongs to which tenant is worth doing once, properly.",
      },
      {
        title: "Corridor brackets over a communal walkway",
        body: "On the walk-ups the outdoor unit hangs above the corridor everyone uses. Every wash has to keep water off that walkway and every bracket has to be checked — a failed bracket here lands on a neighbour, not on grass.",
      },
    ],
    ms: [
      {
        title: "Papan tanpa laluan lapang",
        body: "Punca paling biasa unit melompat di sini bukan unit itu. Ia papan lama yang memikul pemanas air, pam dan dua penghawa dingin dengan yang terakhir disambung ke mana-mana yang lapang. Penyelesaiannya litar khusus dan pemutus berkadar betul, dan ia sebahagian kecil daripada kos kompresor terbakar.",
      },
      {
        title: "Unit dipasang untuk satu penyewa, digunakan tiga",
        body: "Lot kedai dengan tiga tenansi sering mempunyai satu kondenser luar yang melayani semuanya. Apabila seorang penyewa menambah unit, yang lain kehilangan kapasiti dan tiada siapa tahu sebabnya. Memetakan unit dalaman mana milik penyewa mana berbaloi dibuat sekali dengan betul.",
      },
      {
        title: "Pendakap koridor di atas laluan komunal",
        body: "Pada rumah bertingkat, unit luar tergantung di atas koridor yang semua orang guna. Setiap cucian mesti memastikan air tidak terkena laluan itu dan setiap pendakap mesti diperiksa — pendakap yang gagal di sini menimpa jiran, bukan rumput.",
      },
    ],
    zh: [
      {
        title: "没有空位的电箱",
        body: "这里最难搞的跳闸，原因常常不在机组，而在那块老电箱：热水器、抽水泵、两台冷气，最后一台接到哪个空位就接哪里。解法是拉专用回路、配额定正确的断路器，成本只是烧掉压缩机的一小部分。",
      },
      {
        title: "为一户装的机，三户在用",
        body: "分成三个租户的店屋，常常只有一台室外冷凝器供全部使用。其中一个租户加机，其他两户就冷量不足，还没人知道为什么。把哪台室内机属于哪个租户画清楚，值得认真做一次。",
      },
      {
        title: "走道上方的支架",
        body: "多层楼里，室外机就挂在大家走的走廊上方。每次清洗都要保证水不落到走道，每次检查支架都要做足 —— 这里的支架一掉，砸到的是邻居，不是草地。",
      },
    ],
  },
  access: {
    en: [
      "Streets are narrow and parking is on-street only; expect to walk equipment in from the corner on most jobs.",
      "Walk-up blocks have no lift and no service bay, so the floor number decides the length of the visit.",
      "Shop rows have shared rear lanes with workshops; a van stopping there blocks loading, so we carry in.",
      "Rental flats often need the landlord's permission for any wall work — we ask for a name before booking.",
    ],
    ms: [
      "Jalan sempit dan parkir hanya di tepi jalan; jangkakan mengusung peralatan dari persimpangan pada kebanyakan kerja.",
      "Blok tanpa lif tiada lif dan tiada ruang servis, jadi nombor tingkat menentukan tempoh lawatan.",
      "Deretan kedai berkongsi lorong belakang dengan bengkel; van yang berhenti di situ menyekat pemuatan, jadi kami mengusung masuk.",
      "Flat sewa sering memerlukan kebenaran tuan rumah untuk kerja dinding — kami minta nama sebelum menempah.",
    ],
    zh: [
      "街道窄，只能路边停车；多数工程要预计从路口把器材搬进去。",
      "组屋没有升降机也没有工作车位，楼层数字决定这趟要多久。",
      "店屋与工坊共用后巷，货车一停就堵住上落货，所以我们把器材抬进去。",
      "出租单位凡动到墙，通常要房东同意 —— 预约前我们会先问清楚名字。",
    ],
  },
  faqs: {
    en: [
      {
        question: "My Jinjang flat trips whenever the air-cond starts. Is the unit faulty?",
        answer:
          "Usually not. It is the circuit: an old board carrying a heater, a pump and two units, with the newest one wired into whichever way was free. That is a fire risk in a timber-ceiling flat, so we check the board before touching the unit and quote a dedicated circuit if that is what is needed.",
      },
      {
        question: "One condenser serves three tenants in our shophouse. Can that be sorted out?",
        answer:
          "It can, and it is worth doing once. We map which indoor unit belongs to which tenancy, check whether the condenser was ever sized for three, and then either balance the system or recommend a second condenser. Without that map, every complaint gets answered twice and fixed neither time.",
      },
    ],
    ms: [
      {
        question: "Flat saya di Jinjang melompat setiap kali penghawa dingin bermula. Unit rosak?",
        answer:
          "Biasanya tidak. Ia litarnya: papan lama yang memikul pemanas air, pam dan dua unit, dengan yang terbaru disambung ke mana-mana laluan yang lapang. Itu risiko kebakaran di flat bersiling kayu, jadi kami periksa papan sebelum menyentuh unit dan sebut harga litar khusus jika itu yang diperlukan.",
      },
      {
        question: "Satu kondenser melayani tiga penyewa di lot kedai kami. Boleh diselesaikan?",
        answer:
          "Boleh, dan berbaloi dibuat sekali. Kami memetakan unit dalaman mana milik tenansi mana, memeriksa sama ada kondenser pernah disaiz untuk tiga, kemudian sama ada mengimbangi sistem atau mencadangkan kondenser kedua. Tanpa peta itu, setiap aduan dijawab dua kali dan tidak dibaiki sekali pun.",
      },
    ],
    zh: [
      {
        question: "我在增江的组屋，冷气一开就跳闸，是机组坏了吗？",
        answer:
          "通常不是。是回路问题：一块老电箱扛着热水器、抽水泵和两台机，最新的那台接到哪个空位就接哪里。木天花的组屋里这是火灾风险，所以我们会先查电箱再动机组；如果确实需要，就报一条专用回路。",
      },
      {
        question: "我们店屋一台冷凝器供三个租户用，能理顺吗？",
        answer:
          "能，而且值得认真做一次。我们会查清哪台室内机属于哪个租户、那台冷凝器当初有没有按三户配，然后要么平衡系统，要么建议加第二台冷凝器。没有这张图，每宗投诉都要回答两次，而且一次也没修好。",
      },
    ],
  },
  nearby: ["kepong", "bandar-menjalara", "selayang", "setapak", "segambut"],
  postcodes: ["52000"],
  confirmed: true,
};
