import type { SubLocationData } from "@/lib/content/sub-locations-a";

/**
 * Sub-location data, part two — the Selangor side.
 *
 * Same rule as part one: every place is named in our own area content, and the
 * page quotes the line that names it.
 */
export const SUB_LOCATIONS_B: SubLocationData[] = [
  {
    area: "petaling-jaya",
    slug: "pj-old-town",
    name: "PJ Old Town",
    kind: "terrace",
    note: {
      en: "Single-storey terraces from the 1960s with one original unit and wiring that has been added to for sixty years. The candidates here are the unit and the circuit, in that order, and the second one is why we look at the board before quoting a bigger replacement.",
      ms: "Teres satu tingkat dari 1960-an dengan satu unit asal dan pendawaian yang ditambah selama enam puluh tahun. Calon di sini ialah unit dan litar, mengikut urutan itu, dan yang kedua sebab kami melihat papan sebelum menyebut pengganti lebih besar.",
      zh: "六十年代的单层排屋，一台老机、线路加了六十年。这里要查的是机器和回路，顺序就是如此；正因为回路，我们在报更大匹数之前会先看电箱。",
    },
  },
  {
    area: "petaling-jaya",
    slug: "ss2",
    name: "SS2",
    kind: "mixed",
    note: {
      en: "Double-storey terraces behind the SS2 shop row, where the houses and the hawker lots share the same afternoon. Both sides run units hard; the houses get washed on a schedule, the shops usually after a smell — and the shop smell is grease, not dirt.",
      ms: "Teres dua tingkat di belakang deretan kedai SS2, tempat rumah dan gerai berkongsi petang yang sama. Kedua-dua pihak menggunakan unit dengan keras; rumah dicuci mengikut jadual, kedai biasanya selepas berbau — dan bau kedai itu minyak, bukan habuk.",
      zh: "SS2 店铺后面的双层排屋，住家和熟食档共享同一个下午。两边机器都用得狠；住家按计划洗，店铺多半是闻到味才洗 —— 而店铺那味是油，不是灰。",
    },
  },
  {
    area: "petaling-jaya",
    slug: "section-17",
    name: "Section 17",
    kind: "terrace",
    note: {
      en: "1980s double-storey terraces, mostly owner-occupied, with two or three units and a service history going back years. The work here is maintenance rather than rescue: booked on schedule, one van, and the same technician who saw it last time.",
      ms: "Teres dua tingkat 1980-an, kebanyakannya didiami pemilik, dengan dua atau tiga unit dan sejarah servis bertahun-tahun. Kerja di sini ialah penyelenggaraan dan bukan penyelamatan: ditempah mengikut jadual, satu van, dan juruteknik sama yang melihatnya kali lalu.",
      zh: "八十年代双层排屋，多为自住，两三台机、保养记录能追好几年。这里是维护活不是抢救活：按计划约、一趟车，还是上次那位技师。",
    },
  },
  {
    area: "petaling-jaya",
    slug: "damansara-heights",
    name: "Damansara Heights",
    kind: "bungalow",
    note: {
      en: "Bungalows with multi-split and ducted systems and plant that was specified properly when the house was built. On these, records matter more than tools: we photograph the plant, note the pressures and keep them, so the next visit starts from data rather than from zero.",
      ms: "Bungalow dengan sistem multi-split dan bersalur serta loji yang ditentukan dengan betul semasa rumah dibina. Pada unit begini, rekod lebih penting daripada alat: kami mengambil gambar loji, mencatat tekanan dan menyimpannya, supaya lawatan seterusnya bermula dengan data dan bukan dari kosong.",
      zh: "独立式配多联机和风管机，建房时的设备规格就定得规矩。这类机器，记录比工具重要：拍设备、记压力、留档，下一次上门是从数据开始，不是从零开始。",
    },
  },
  {
    area: "shah-alam",
    slug: "seksyen-7",
    name: "Seksyen 7",
    kind: "flat",
    note: {
      en: "Student flats and rentals around the campus belt: one unit per room in some blocks, high turnover, and a tenant who moves out before the smell becomes a complaint. The visits here are usually a batch of rooms rather than a house, quoted per unit and done in one morning.",
      ms: "Flat dan sewaan pelajar di sekitar tali pinggang kampus: satu unit setiap bilik pada sesetengah blok, pusing ganti tinggi, dan penyewa berpindah sebelum bau menjadi aduan. Lawatan di sini biasanya sekumpulan bilik dan bukan sebuah rumah, disebut setiap unit dan dibuat dalam satu pagi.",
      zh: "校园一带的学生公寓和出租房：有些楼一间房一台机，人换得勤，租客搬走了味道还没变成投诉。这里的活通常是一批房间而不是一栋房，按台报价、一个上午做完。",
    },
  },
  {
    area: "shah-alam",
    slug: "seksyen-13",
    name: "Seksyen 13",
    kind: "shoplot",
    note: {
      en: "Shop-lots with F&B below and offices above, the busiest mix in Shah Alam. A cassette serving a restaurant and a cassette serving an office look identical and fail a year apart; the visit here always starts by asking which one it is.",
      ms: "Kedai dengan F&B di bawah dan pejabat di atas, campuran paling sibuk di Shah Alam. Cassette untuk restoran dan cassette untuk pejabat kelihatan sama tetapi gagal setahun berbeza; lawatan di sini sentiasa bermula dengan bertanya yang mana satu.",
      zh: "底层餐饮、楼上办公的店屋，莎阿南最忙的一种组合。服务餐厅的卡式机和服务办公室的长得一样，坏的时间差一年；所以这里的活，第一句总是先问是哪一种。",
    },
  },
  {
    area: "shah-alam",
    slug: "bukit-kemuning",
    name: "Bukit Kemuning",
    kind: "mixed",
    note: {
      en: "Factory office blocks where the same building has a cooled office at the front and an uncooled floor behind it. Dust from the floor is what loads the office coil, so the wash interval here is set by the factory's shift pattern, not by the calendar.",
      ms: "Blok pejabat kilang yang mempunyai pejabat berhawa dingin di hadapan dan lantai tanpa penghawa di belakang. Habuk dari lantai itulah yang membebankan gegelung pejabat, jadi selang cucian di sini ditentukan oleh syif kilang, bukan kalendar.",
      zh: "工厂办公块：前面是空调办公室，后面是不带空调的车间。车间扬起的粉尘才是办公室盘管的负担，所以这里的清洗间隔由工厂班次决定，不由日历决定。",
    },
  },
  {
    area: "subang-jaya",
    slug: "usj",
    name: "USJ",
    kind: "terrace",
    note: {
      en: "Terraces and townhouses built in phases, so two houses on one street can be a decade apart. That matters at resale and at repair: the older phase has the pipe run that was sized for a 1.0 HP, and the newer owner is asking it to carry a 1.5.",
      ms: "Teres dan rumah bandar yang dibina berperingkat, jadi dua rumah di satu jalan boleh berbeza satu dekad. Itu penting semasa jual beli dan pembaikan: fasa lama mempunyai laluan paip bersaiz 1.0 HP, dan pemilik baharu memintanya membawa 1.5.",
      zh: "分阶段建成的排屋和联排，同一条街两栋房子可能差十年。卖房和修机时这一点很关键：老那期是按 1.0 匹配的管，新业主却让它扛 1.5 匹。",
    },
  },
  {
    area: "puchong",
    slug: "bandar-puteri",
    name: "Bandar Puteri",
    kind: "terrace",
    note: {
      en: "Terraces with the split that came with the house, installed by the developer's contractor on a schedule. These are the units we see most often with a flare that was never torqued and a drain that was never given fall — two faults that surface in year three, not year one.",
      ms: "Teres dengan split yang disertakan bersama rumah, dipasang kontraktor pemaju mengikut jadual. Inilah unit yang paling kerap kami lihat dengan flare yang tidak pernah ditorkan dan saliran yang tidak pernah diberi kecerunan — dua kerosakan yang muncul pada tahun ketiga, bukan tahun pertama.",
      zh: "房子交楼时配的机器，由开发商的承包商赶工装。我们最常在这类机器上看到两件事：喇叭口从没按扭矩拧、排水从没给坡度 —— 两个毛病都在第三年才冒出来，不是第一年。",
    },
  },
  {
    area: "puchong",
    slug: "kinrara",
    name: "Kinrara",
    kind: "terrace",
    note: {
      en: "Linked houses under ten years old, still in the defect period on many roads. That changes the advice: a leak on a flare is the developer's to fix first, and we tell owners when the right move is a warranty claim rather than a quotation from us.",
      ms: "Rumah berangkai di bawah sepuluh tahun, masih dalam tempoh kecacatan pada banyak jalan. Itu mengubah nasihat: kebocoran pada flare ialah tanggungjawab pemaju dahulu, dan kami beritahu pemilik apabila langkah betul ialah tuntutan waranti dan bukan sebut harga daripada kami.",
      zh: "十年内的相连房屋，不少路还在缺陷责任期。这会改变建议：喇叭口漏首先是开发商的责任 —— 该走保修的时候，我们会直接告诉业主，而不是先报个价。",
    },
  },
  {
    area: "puchong",
    slug: "bukit-puchong",
    name: "Bukit Puchong",
    kind: "terrace",
    note: {
      en: "Linked houses on the rise above the LRT corridor, mostly with one unit downstairs and two upstairs. The upstairs condensers here face the afternoon sun across open ground, which is the single biggest reason a Puchong unit runs hot in a Bukit Puchong house.",
      ms: "Rumah berangkai di cerun atas koridor LRT, kebanyakannya satu unit di bawah dan dua di atas. Kondenser di atas menghadap matahari petang merentas tanah lapang, dan itulah sebab terbesar unit Puchong berjalan panas di rumah Bukit Puchong.",
      zh: "LRT 走廊上方坡地的相连房屋，一般楼下 1 台、楼上 2 台。楼上外机隔着空地正对下午太阳 —— 蒲种的机器在武吉蒲种的房子里发烫，最大的原因就是这个。",
    },
  },
  {
    area: "klang",
    slug: "berkeley-gardens",
    name: "Berkeley Gardens",
    kind: "terrace",
    note: {
      en: "1970s and 1980s terraces where the air-cond has outlived two renovations. The units are usually fine and the bracket is not: a condenser that has hung on the same rusted angle for thirty years is a safety question before it is a cooling question.",
      ms: "Teres 1970-an dan 1980-an yang penghawa dinginnya bertahan melepasi dua pengubahsuaian. Unitnya biasanya elok dan braketnya tidak: kondenser yang tergantung pada sudut berkarat sama selama tiga puluh tahun ialah soal keselamatan sebelum soal penyejukan.",
      zh: "七八十年代排屋，冷气熬过了两次装修。机器通常还好，挂架不好了：一台外机挂在同一副锈角铁上三十年，先是安全问题，然后才是冷不冷的问题。",
    },
  },
  {
    area: "batu-caves",
    slug: "taman-batu-caves",
    name: "Taman Batu Caves",
    kind: "flat",
    note: {
      en: "1980s low-cost flats with one window or wall unit each and shared corridors. Cement dust from the surrounding works is the local speciality: it sets on the coil like a skin, and it is the reason a wash here is booked more often than the household thinks it needs.",
      ms: "Flat kos rendah 1980-an dengan satu unit tingkap atau dinding setiap satu dan koridor berkongsi. Habuk simen dari kerja sekitar ialah keistimewaan tempatan: ia mengeras pada gegelung seperti kulit, dan sebab itu cucian di sini ditempah lebih kerap daripada yang disangka isi rumah.",
      zh: "八十年代廉价组屋，一户一台窗机或壁挂，共用走廊。这一带的特色是水泥灰：落在盘管上像结了一层皮，所以这里的清洗总比住户自己以为的要勤。",
    },
  },
  {
    area: "selayang",
    slug: "selayang-baru",
    name: "Selayang Baru",
    kind: "terrace",
    note: {
      en: "Multi-generational terraces with four or five units and a house that has grown twice. Bookings here are often for the whole house at once, and the practical question is water and power: five units need a working tap and a board that can take the load of the wash equipment.",
      ms: "Teres berbilang generasi dengan empat atau lima unit dan rumah yang sudah berkembang dua kali. Tempahan di sini kerap untuk seluruh rumah sekali gus, dan soalan praktikalnya ialah air dan kuasa: lima unit memerlukan paip yang berfungsi dan papan yang mampu menampung beban peralatan cucian.",
      zh: "几代同住的排屋，四五台机、房子加盖过两次。这里的预约常是整栋一次做，实际要考虑的是水和电：五台机需要能用的水龙头，和扛得住清洗设备的电箱。",
    },
  },
  {
    area: "selayang",
    slug: "selayang-jaya",
    name: "Selayang Jaya",
    kind: "terrace",
    note: {
      en: "Terraces close to the wholesale market, which means early mornings and a lot of loading and unloading outside. Outdoor units here sit in air that carries market dust and diesel, so the condenser needs the coil combed as well as washed.",
      ms: "Teres berhampiran pasar borong, bermakna pagi awal dan banyak memuat serta memunggah di luar. Unit luar di sini berada dalam udara yang membawa habuk pasar dan diesel, jadi kondenser perlu disisir durinya selain dicuci.",
      zh: "靠近批发市场的排屋，早上很早、门口天天装卸。这里的外机吸的是市场灰和柴油，所以冷凝器除了洗，翅片还要梳。",
    },
  },
  {
    area: "selayang",
    slug: "taman-selayang",
    name: "Taman Selayang",
    kind: "condo",
    note: {
      en: "Newer medium-cost apartments where the condo's rules shape the visit as much as the machine: work hours, lift protection, and a ledge that has to be covered. We book around the management office's window rather than turning up and asking.",
      ms: "Apartmen kos sederhana baharu yang peraturannya membentuk lawatan sama seperti mesinnya: waktu kerja, perlindungan lif, dan birai yang perlu ditutup. Kami menempah mengikut tetingkap pejabat pengurusan dan bukan datang lalu bertanya.",
      zh: "较新的中等价位公寓，管理处规矩和机器本身一样决定这趟活：施工时段、电梯保护、机位要遮盖。我们按管理处的窗口约，不是上门再问。",
    },
  },
  {
    area: "kota-damansara",
    slug: "dataran-sunway",
    name: "Dataran Sunway",
    kind: "shoplot",
    note: {
      en: "Purpose-built office blocks over the shop row, let floor by floor. Cooling here is ducted or cassette over a ceiling that also holds the lighting load, so a unit that cannot keep up is often a ceiling-full-of-heat problem before it is a gas problem.",
      ms: "Blok pejabat yang dibina khas di atas deretan kedai, disewa tingkat demi tingkat. Penyejukan di sini bersalur atau cassette di bawah siling yang juga menampung beban lampu, jadi unit yang tidak mampu mengejar selalunya masalah haba siling sebelum masalah gas.",
      zh: "店铺上方专门建的办公楼层，一层一层租。这里的冷气是风管或卡式，吊顶里同时塞着灯的热量 —— 机器跟不上时，先是吊顶太热的问题，再才是雪种的问题。",
    },
  },
  {
    area: "kota-damansara",
    slug: "section-9",
    name: "Section 9",
    kind: "terrace",
    note: {
      en: "Terraces toward Sunway Giza with the original pipework from the 1990s still in service. When the owner replaces a 1.0 HP with a 1.5, the pipe stays: a line sized for the smaller unit restricts the bigger one, and the symptom is a compressor that runs long and cools little.",
      ms: "Teres menghala ke Sunway Giza dengan paip asal 1990-an masih digunakan. Apabila pemilik menggantikan 1.0 HP dengan 1.5, paip kekal: talian bersaiz unit kecil menyekat unit besar, dan gejalanya kompresor berjalan lama tetapi menyejukkan sedikit.",
      zh: "往 Sunway Giza 方向的排屋，九十年代的原装管还在用。业主把 1.0 匹换成 1.5 匹时，管没换：按小机器配的管会憋住大机器，症状就是压缩机跑得久、却不太冷。",
    },
  },
  {
    area: "rawang",
    slug: "bandar-country-homes",
    name: "Bandar Country Homes",
    kind: "condo",
    note: {
      en: "High-rise apartments on the Rawang side where the outdoor unit is often on a shared service balcony. Shared means two things: the neighbour's condenser heats yours, and any work needs the management office's permission before the ladder goes up.",
      ms: "Apartmen tinggi di sebelah Rawang yang unit luarnya kerap di balkoni servis berkongsi. Berkongsi bermaksud dua perkara: kondenser jiran memanaskan unit anda, dan apa-apa kerja memerlukan kebenaran pejabat pengurusan sebelum tangga dinaikkan.",
      zh: "万挠这边的高层公寓，室外机常在共用工作阳台。共用意味着两件事：邻居的外机在烤你的机器；任何施工，梯子上去之前先要管理处点头。",
    },
  },
  {
    area: "rawang",
    slug: "rawang-perdana",
    name: "Rawang Perdana",
    kind: "terrace",
    note: {
      en: "Terraces with original pipe runs, and a town where the water is hard. Hard water scales the drain pan and the spout faster than in the city, so a Rawang wash includes descaling the pan rather than only wiping it.",
      ms: "Teres dengan laluan paip asal, di bandar yang airnya keras. Air keras menyebatikan kerak pada dulang dan muncung lebih cepat daripada di bandar, jadi cucian di Rawang termasuk menghilangkan kerak dan bukan sekadar mengelap.",
      zh: "原装管路的排屋，这里的水偏硬。硬水让水盘和出水嘴结垢比市区快，所以万挠的清洗包含除垢，不只是擦一遍。",
    },
  },
  {
    area: "bangi",
    slug: "bandar-baru-bangi",
    name: "Bandar Baru Bangi",
    kind: "terrace",
    note: {
      en: "The original sections of Bandar Baru Bangi: 1980s and 1990s terraces with university households and units that are looked after. Most calls here are planned rather than emergency, which is exactly the pattern that keeps a compressor alive past fifteen years.",
      ms: "Seksyen asal Bandar Baru Bangi: teres 1980-an dan 1990-an dengan isi rumah universiti dan unit yang dijaga. Kebanyakan panggilan di sini terancang dan bukan kecemasan, dan itulah corak yang mengekalkan kompresor melepasi lima belas tahun.",
      zh: "Bandar Baru Bangi 最早那几区：八九十年代排屋，大学教职工家庭，机器有人照顾。这里多半是计划性保养而不是急修 —— 正是这种节奏让压缩机活过十五年。",
    },
  },
  {
    area: "bangi",
    slug: "bangi-avenue",
    name: "Bangi Avenue",
    kind: "terrace",
    note: {
      en: "Newer link houses and cluster homes, many still under ten years old and inside a warranty. On a young Bangi house the first visit is usually a commissioning check: flare torques, drain fall, and whether the charge matches the pipe run the developer actually installed.",
      ms: "Rumah berangkai dan kluster baharu, banyak masih di bawah sepuluh tahun dan dalam waranti. Pada rumah Bangi yang muda, lawatan pertama biasanya pemeriksaan pentauliahan: tork flare, kecerunan saliran, dan sama ada cas sepadan dengan panjang paip yang sebenarnya dipasang pemaju.",
      zh: "较新的相连房屋和组团住宅，多在十年内、还在保修期。班吉的新房子，第一次上门通常是验收式检查：喇叭口扭矩、排水坡度，以及充填量是否对得上开发商实际装的管长。",
    },
  },
  {
    area: "bangi",
    slug: "bandar-seri-putra",
    name: "Bandar Seri Putra",
    kind: "terrace",
    note: {
      en: "Cluster homes on the southern edge of the Bangi corridor, with gated access and a guard post. The gate is part of the job: a booking here includes telling you the visitor process, because a van that arrives without a name at the guardhouse loses twenty minutes of a booked slot.",
      ms: "Rumah kluster di pinggir selatan koridor Bangi, dengan akses berpagar dan pos pengawal. Pintu pagar ialah sebahagian kerja: tempahan di sini termasuk memberitahu proses pelawat, kerana van yang tiba tanpa nama di pondok pengawal kehilangan dua puluh minit daripada slot.",
      zh: "班吉走廊南边的组团住宅，有闸门和保安亭。大门也算这趟活的一部分：这里预约要把访客流程讲清楚 —— 车到了保安亭报不出名字，二十分钟就没了。",
    },
  },
  {
    area: "semenyih",
    slug: "setia-ecohill",
    name: "Setia EcoHill",
    kind: "terrace",
    note: {
      en: "New township link houses with tight utility yards and the condenser squeezed against a wall. Clearance is the issue on these: a unit that cannot breathe at the back runs hot all afternoon, and the fix is sometimes a bracket moved ten centimetres rather than a repair.",
      ms: "Rumah berangkai bandar baharu dengan laman utiliti sempit dan kondenser dihimpit ke dinding. Jarak ialah isunya: unit yang tidak boleh bernafas di belakang berjalan panas sepanjang petang, dan penyelesaiannya kadangkala braket dialih sepuluh sentimeter, bukan pembaikan.",
      zh: "新镇的相连房屋，后院很窄，外机贴着墙。这类机器的问题是间距：背后喘不过气，整个下午都在发烫，解法有时只是把挂架挪十公分，不是修什么。",
    },
  },
  {
    area: "sepang",
    slug: "bandar-baru-salak-tinggi",
    name: "Bandar Baru Salak Tinggi",
    kind: "shoplot",
    note: {
      en: "Low-rise shophouses near the airport corridor, with eateries that keep flight-shift hours. A kitchen that opens at four in the morning and closes mid-afternoon needs its cassette on a slot nobody else wants — which is why a booking here is usually the first of the day.",
      ms: "Kedai rendah berhampiran koridor lapangan terbang, dengan kedai makan yang mengikut syif penerbangan. Dapur yang dibuka pukul empat pagi dan tutup tengah petang memerlukan cassette pada slot yang tiada siapa mahu — sebab itu tempahan di sini biasanya yang pertama dalam hari.",
      zh: "机场走廊一带的低层店屋，餐饮跟着航班班次走。凌晨四点开门、下午中段收档的厨房，机器只能用别人不要的时段 —— 所以这里的预约常是当天第一趟。",
    },
  },
  {
    area: "banting",
    slug: "bandar-saujana-putra",
    name: "Bandar Saujana Putra",
    kind: "terrace",
    note: {
      en: "New gated terraces on the Banting growth corridor, many bought off-plan and fitted before anyone moved in. Off-plan installs are the ones we find with a condenser on the wrong side of the wall: chosen on a drawing, not on which way the sun actually goes.",
      ms: "Teres berpagar baharu di koridor pertumbuhan Banting, banyak dibeli sebelum siap dan dipasang sebelum sesiapa berpindah. Pemasangan pra-siap inilah yang kami temui dengan kondenser di sebelah dinding yang salah: dipilih berdasarkan pelan, bukan arah matahari sebenar.",
      zh: "万津发展走廊上的新围篱排屋，很多是楼花，人还没搬进来机器就装好了。这种先装的，我们常发现外机挂在墙的错误一侧 —— 照图纸选的，不是照太阳实际怎么走选的。",
    },
  },
  {
    area: "kuala-selangor",
    slug: "bukit-melawati",
    name: "Bukit Melawati",
    kind: "mixed",
    note: {
      en: "Homestays and guesthouses on the hill, with units that sit idle for a week and then run all weekend. Idle-then-loaded is hard on a coil that never dries; the wash here is booked at the start of a season rather than in the middle of one.",
      ms: "Rumah tumpangan dan guesthouse di atas bukit, dengan unit yang terbiar seminggu dan kemudian berjalan sepanjang hujung minggu. Terbiar-kemudian-beban keras pada gegelung yang tidak pernah kering; cucian di sini ditempah pada awal musim dan bukan di tengahnya.",
      zh: "山上的民宿和客栈，机器闲一周、然后整个周末不停。闲完再猛开，对一层永远干不了的盘管最伤；所以这里的清洗约在旺季开头，而不是旺季当中。",
    },
  },
];
