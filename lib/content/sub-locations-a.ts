import type { Locale } from "@/lib/i18n/config";

/**
 * Sub-location data, part one.
 *
 * Every place here is named in our own area content — the `buildings` array or
 * the intro of its parent area — and the page quotes that line, so nothing in
 * this family is a name we invented. `note` is the only part written for the
 * page: what the place's building stock means for air-cond work there.
 */
export interface SubLocationData {
  /** Parent area slug — the page lives under it. */
  area: string;
  slug: string;
  /** Proper noun; identical in all three languages, as on the area pages. */
  name: string;
  kind: "terrace" | "flat" | "condo" | "shoplot" | "bungalow" | "mixed";
  note: Record<Locale, string>;
}

export const SUB_LOCATIONS_A: SubLocationData[] = [
  {
    area: "bukit-jalil",
    slug: "taman-bukit-jalil",
    name: "Taman Bukit Jalil",
    kind: "terrace",
    note: {
      en: "The terrace rows behind the LRT line are older than the towers around them, so a house here often has one original unit and one added later on a different pipe size. Two speeds of failure in one house is the usual reason a service here finds something the owner did not call about.",
      ms: "Deretan teres di belakang laluan LRT lebih lama daripada menara di sekelilingnya, jadi rumah di sini kerap mempunyai satu unit asal dan satu lagi ditambah kemudian pada saiz paip berbeza. Dua kadar kerosakan dalam satu rumah ialah sebab biasa servis di sini menemui perkara yang pemilik tidak adukan.",
      zh: "LRT 线后面的排屋比周围的高楼老，所以这里的房子常有一台原装机、一台后来加装、管径还不一样。一屋两种老化速度，就是保养时常查出屋主没报的问题的原因。",
    },
  },
  {
    area: "sri-hartamas",
    slug: "desa-sri-hartamas",
    name: "Desa Sri Hartamas",
    kind: "shoplot",
    note: {
      en: "Three- and four-storey shop-lots with F&B at street level: the cassette above a restaurant works twice as hard as one above an office, and the grease it pulls in sets on the blower. A wash here is a kitchen-adjacent wash, done after trading hours.",
      ms: "Kedai tiga dan empat tingkat dengan F&B di paras jalan: cassette di atas restoran bekerja dua kali lebih kuat daripada di atas pejabat, dan minyak yang ditariknya mengeras pada blower. Cucian di sini ialah cucian bersebelahan dapur, dibuat selepas waktu perniagaan.",
      zh: "三、四层店屋，底层是餐饮：餐厅上方的卡式机比办公室上方那台辛苦一倍，吸进去的油在风轮上结住。这里的清洗是“挨着厨房的清洗”，只能在打烊后做。",
    },
  },
  {
    area: "sri-hartamas",
    slug: "hartamas-heights",
    name: "Hartamas Heights",
    kind: "bungalow",
    note: {
      en: "Bungalows and semi-Ds on the hill with long pipe runs to a rear condenser and multi-split indoor units. When one room stops cooling here it is usually a branch of the pipework rather than the outdoor unit, and the diagnosis is a pressure reading at each head.",
      ms: "Bungalow dan semi-D di atas bukit dengan laluan paip panjang ke kondenser belakang dan unit dalaman multi-split. Apabila satu bilik berhenti sejuk di sini, biasanya ia cabang paip dan bukan unit luar, dan diagnosisnya ialah bacaan tekanan pada setiap kepala.",
      zh: "山上的独立式和半独立式，管路长、室外机在后、室内是多联机。这里某个房间不冷，通常是管路的某个分支，不是室外机 —— 诊断方法是每个室内机单独读压力。",
    },
  },
  {
    area: "desa-parkcity",
    slug: "the-waterfront",
    name: "The Waterfront",
    kind: "condo",
    note: {
      en: "The towers around The Waterfront give each apartment one recessed ledge for its condenser, which decides everything about a visit: the unit comes out to the ledge or the work is done from inside the recess, and the management office wants the ledge covered while it happens.",
      ms: "Menara di sekitar The Waterfront memberikan setiap apartmen satu birai tersorok untuk kondensernya, dan itu menentukan seluruh lawatan: unit keluar ke birai atau kerja dibuat dari dalam ceruk, dan pejabat pengurusan mahu birai ditutup sepanjang kerja.",
      zh: "The Waterfront 一圈的楼，每户只有一个凹进去的机位，这一条就决定了整趟活：机器要么搬到机位上，要么在凹位里做；而且管理处要求施工时机位要遮起来。",
    },
  },
  {
    area: "bangsar",
    slug: "bukit-bandaraya",
    name: "Bukit Bandaraya",
    kind: "bungalow",
    note: {
      en: "Bungalows with small multi-split systems, often installed when the house was rebuilt and rarely documented afterwards. On a first visit here we draw the pipe route before touching anything: which outdoor unit feeds which room is not somewhere to guess. Whole-house VRV is not work we take.",
      ms: "Bungalow dengan sistem multi-split kecil, kerap dipasang semasa rumah dibina semula dan jarang didokumenkan selepasnya. Pada lawatan pertama di sini kami lakarkan laluan paip sebelum menyentuh apa-apa: unit luar mana menyuap bilik mana bukan tempat untuk meneka. VRV seluruh rumah bukan kerja yang kami ambil.",
      zh: "独立式配小型多联机，多半是重建时装的，之后没人留下图纸。这里第一次上门，我们会先把管路画出来再动手 —— 哪台室外机带哪个房间，不是可以猜的。整套 VRV 不是我们接的活。",
    },
  },
  {
    area: "bangsar",
    slug: "bangsar-south",
    name: "Bangsar South",
    kind: "condo",
    note: {
      en: "Serviced residences with concealed fan coils and a ceiling access panel per room: the coil is reachable, the drain is not, and a blocked condensate here shows up as a stain on a bulkhead rather than water on the floor. We open the panel and trace the drain before washing.",
      ms: "Kediaman berkhidmat dengan gegelung kipas tersorok dan panel akses siling setiap bilik: gegelung boleh dicapai, saliran tidak, dan kondensat tersumbat di sini muncul sebagai kesan pada siling dan bukan air di lantai. Kami buka panel dan ikut saliran sebelum mencuci.",
      zh: "服务式住宅，风机盘管藏在吊顶里，每个房间留一个检修口：盘管够得到，排水够不到；这里堵了，表现是吊顶上的水痕，不是地上有水。所以洗之前先开检修口顺着排水走一遍。",
    },
  },
  {
    area: "bangsar",
    slug: "jalan-telawi",
    name: "Jalan Telawi",
    kind: "shoplot",
    note: {
      en: "The café row: ceiling cassettes over kitchens that never fully close, running from morning to late. Grease loading here is faster than any house, and the tell is a unit that still blows cold at the vent but leaves the room sticky by mid-afternoon.",
      ms: "Deretan kafe: cassette siling di atas dapur yang tidak pernah tutup sepenuhnya, beroperasi dari pagi hingga lewat malam. Beban minyak di sini lebih cepat daripada mana-mana rumah, dan tandanya ialah unit yang masih sejuk di penyembur tetapi bilik terasa lembap menjelang petang.",
      zh: "咖啡店那一排：厨房几乎不关火，卡式机从早开到晚。这里的油积得比任何住家都快；征兆是出风口还是冷的，但下午三四点房间已经开始发黏。",
    },
  },
  {
    area: "bangsar",
    slug: "jalan-maarof",
    name: "Jalan Maarof",
    kind: "flat",
    note: {
      en: "Walk-up apartments with window units and long external pipe drops. The unit is cheap to replace and the pipe run is what fails: a drop that has been opened twice for repairs is a drop we quote to replace rather than patch a third time.",
      ms: "Apartmen berjalan kaki dengan unit tingkap dan paip turun luaran yang panjang. Unitnya murah untuk diganti dan laluan paip itulah yang gagal: paip yang sudah dua kali dibuka untuk pembaikan ialah paip yang kami sebut harga untuk diganti, bukan ditampal kali ketiga.",
      zh: "无电梯公寓，窗式或壁挂机配很长的外露立管。机器便宜，坏的是管：一条已经开过两次修的立管，我们报价换掉，而不是补第三次。",
    },
  },
  {
    area: "cheras",
    slug: "taman-connaught",
    name: "Taman Connaught",
    kind: "terrace",
    note: {
      en: "Three- and four-bedroom terraces, usually with three units and one of them a hand-me-down from a relative. The wash here is a multi-unit visit: doing all three in one morning costs a household less than three separate call-outs, and it is the same crew either way.",
      ms: "Teres tiga dan empat bilik, biasanya dengan tiga unit dan satu daripadanya warisan daripada saudara. Cucian di sini ialah lawatan berbilang unit: tiga unit dalam satu pagi lebih murah daripada tiga panggilan berasingan, dengan krew yang sama.",
      zh: "三房四房排屋，通常有三台机，其中一台是亲戚让过来的。这里的清洗是多台一趟：一个上午洗三台，比叫三次上门便宜，人还是同一队。",
    },
  },
  {
    area: "cheras",
    slug: "taman-midah",
    name: "Taman Midah",
    kind: "terrace",
    note: {
      en: "Older terraces where the outdoor unit sits in the back lane, bracketed above head height. That lane decides the visit: a wash on four condensers in one shared lane is a different morning from four units on four driveways, and we plan the ladder and the harness around it.",
      ms: "Teres lama dengan unit luar di lorong belakang, dipasang braket melebihi ketinggian kepala. Lorong itu menentukan lawatan: mencuci empat kondenser dalam satu lorong berkongsi berbeza daripada empat unit di empat jalan masuk, dan kami rancang tangga serta abah-abah mengikutnya.",
      zh: "老排屋，室外机挂在后巷、高过人头。那条巷子决定这趟活怎么干：同一条巷子里洗四台外机，跟四个车位上的四台，是两种早上 —— 梯子和安全带的方案要照着来。",
    },
  },
  {
    area: "cheras",
    slug: "bandar-tun-hussein-onn",
    name: "Bandar Tun Hussein Onn",
    kind: "condo",
    note: {
      en: "The newer condo blocks here are a handover-wave stock: units from the last ten years, still on their original gas charge, with a single ledge per apartment. Failures are install-shaped — a flare made on a Friday, a drain with no fall — rather than worn parts.",
      ms: "Blok kondominium baharu di sini ialah stok gelombang penyerahan: unit sepuluh tahun terakhir, masih pada cas gas asal, dengan satu birai setiap apartmen. Kerosakannya berbentuk pemasangan — flare dibuat pada hari Jumaat, saliran tanpa kecerunan — bukan alat yang haus.",
      zh: "这里的新公寓是交楼潮的产物：十年内的机器、还是原厂雪种、每户一个机位。坏的多是安装留下的 —— 周五赶工做的喇叭口、没有坡度的排水 —— 不是零件磨损。",
    },
  },
  {
    area: "cheras",
    slug: "taman-len-seng",
    name: "Taman Len Seng",
    kind: "flat",
    note: {
      en: "Dense walk-up flats where the condenser sits on a ledge reachable only with a ladder and a harness. We do not send one person to a ledge: these are two-person visits, and that is why a flat here is quoted with the access in it rather than after.",
      ms: "Flat berjalan kaki yang padat, dengan kondenser di birai yang hanya boleh dicapai dengan tangga dan abah-abah. Kami tidak menghantar seorang ke birai: ini lawatan dua orang, dan sebab itu flat di sini disebut dengan aksesnya sekali, bukan kemudian.",
      zh: "密集的无电梯组屋，室外机在只有梯子加安全带才够得到的窗台上。我们不会一个人上窗台 —— 这类是两人一趟，所以这里的报价把进场条件算进去，不是事后加。",
    },
  },
  {
    area: "setapak",
    slug: "taman-bunga-raya",
    name: "Taman Bunga Raya",
    kind: "flat",
    note: {
      en: "Walk-up flats running 1.0 HP splits, one per household, on the same original pipework since the block went up. The common failure here is a flare that has been re-tightened three times; the wash is cheap, the pipe repair is what the visit costs.",
      ms: "Flat berjalan kaki dengan split 1.0 HP, satu setiap isi rumah, pada paip asal yang sama sejak blok dibina. Kerosakan biasa di sini ialah flare yang sudah tiga kali diketatkan semula; cucian murah, pembaikan paip itulah kos lawatan.",
      zh: "无电梯组屋，一户一台 1.0 匹，管还是当年那套。这里常见的是被反复拧紧过三次的喇叭口 —— 洗不贵，贵的是那截管的修复。",
    },
  },
  {
    area: "setapak",
    slug: "taman-setapak-indah",
    name: "Taman Setapak Indah",
    kind: "terrace",
    note: {
      en: "Terraces used by extended families, which usually means four or five units on one meter and a mix of ages. We quote by unit and book them together: one visit, one van, and the older units get the same wash as the newer ones.",
      ms: "Teres yang didiami keluarga besar, biasanya bermaksud empat atau lima unit pada satu meter dan bercampur usia. Kami sebut harga setiap unit dan tempah bersama: satu lawatan, satu van, dan unit lama mendapat cucian yang sama seperti yang baharu.",
      zh: "大家庭住的排屋，通常一个电表挂四五台机，新旧混杂。我们按台计价、一次约齐：一趟车、一个上午，老机器跟新机器洗得一样认真。",
    },
  },
  {
    area: "setapak",
    slug: "jalan-genting-klang",
    name: "Jalan Genting Klang",
    kind: "shoplot",
    note: {
      en: "Shop-lots with tuition centres and offices above street level: high occupancy in the evening, low in the morning, and a cassette that is asked to cool twenty people in a room sized for twelve. Sizing is as much a part of the conversation here as cleaning.",
      ms: "Kedai dengan pusat tuisyen dan pejabat di atas paras jalan: penghunian tinggi pada waktu petang, rendah pada pagi, dan cassette yang diminta menyejukkan dua puluh orang dalam bilik untuk dua belas. Saiz adalah sebahagian daripada perbualan di sini, sama seperti cucian.",
      zh: "店屋楼上多是补习中心和办公室：晚上满、早上空，一台卡式机被要求把二十个人塞进按十二人算的房间。在这里，谈机器够不够大跟谈清洗一样重要。",
    },
  },
  {
    area: "kepong",
    slug: "metro-prima",
    name: "Metro Prima",
    kind: "terrace",
    note: {
      en: "1970s and 1980s terraces around the Metro Prima shops, most with one original unit and a second added during a renovation. The renovation is usually where the trouble starts: a pipe run extended without a pressure test shows up as slow gas loss two years later.",
      ms: "Teres 1970-an dan 1980-an di sekitar kedai Metro Prima, kebanyakannya dengan satu unit asal dan satu lagi ditambah semasa pengubahsuaian. Pengubahsuaian itulah tempat masalah bermula: laluan paip dipanjangkan tanpa ujian tekanan muncul sebagai kehilangan gas perlahan dua tahun kemudian.",
      zh: "Metro Prima 店铺周边的七八十年代排屋，多半一台原装、一台装修时加的。麻烦就从装修开始：管路加长却没打压，两年后表现为慢慢漏雪种。",
    },
  },
  {
    area: "ampang",
    slug: "ampang-hilir",
    name: "Ampang Hilir",
    kind: "bungalow",
    note: {
      en: "Hillside bungalows with several units and a condenser bank on a rear wall that gets the afternoon sun. Heat rejection, not cleaning, is the limiting factor here; a wash buys the unit a cooler afternoon, and shade buys it more.",
      ms: "Bungalow di lereng bukit dengan beberapa unit dan deretan kondenser di dinding belakang yang menerima panas petang. Pembuangan haba, bukan cucian, ialah faktor pengehad di sini; cucian memberi unit petang yang lebih sejuk, dan teduhan memberi lebih.",
      zh: "山坡独立式，几台机、外机集中排在后墙、下午晒得到。这里的瓶颈是散热，不是脏；洗一次能让它下午凉快点，遮阳能给得更多。",
    },
  },
  {
    area: "ampang",
    slug: "ukay-heights",
    name: "Ukay Heights",
    kind: "bungalow",
    note: {
      en: "Bungalows on the slope with long runs down to the condenser. Elevation matters: a drain that was given fall by eye at the top of the slope is the reason a ceiling stains at the bottom of it.",
      ms: "Bungalow di lereng dengan laluan panjang ke kondenser. Ketinggian penting: saliran yang diberi kecerunan dengan mata di atas lereng itulah sebab siling berbekas di bawahnya.",
      zh: "坡上的独立式，管路一路下到室外机。高差是关键：坡顶靠目测定的排水坡度，就是坡底天花板泛黄的原因。",
    },
  },
  {
    area: "ampang",
    slug: "taman-ampang-utama",
    name: "Taman Ampang Utama",
    kind: "terrace",
    note: {
      en: "Linked terraces from the 1990s with two or three units and the original pipework still in the wall. Nothing here is unusual, which is the point: a straightforward house that is washed on schedule never becomes an emergency, and most calls from this street are the ones that were not.",
      ms: "Teres berangkai dari 1990-an dengan dua atau tiga unit dan paip asal masih di dalam dinding. Tiada yang luar biasa di sini, dan itulah maksudnya: rumah biasa yang dicuci mengikut jadual tidak menjadi kecemasan, dan kebanyakan panggilan dari jalan ini ialah yang tidak dijaga.",
      zh: "九十年代的相连排屋，两三台机，管还埋在墙里。这里没什么特别 —— 这正是重点：按时洗的普通房子不会变成急修，这条街打来的多半是没按时洗的那些。",
    },
  },
  {
    area: "ampang",
    slug: "taman-kosas",
    name: "Taman Kosas",
    kind: "mixed",
    note: {
      en: "Terraces and a small shop row facing each other, so the same street has household units and cassette tenancies. The two are priced from the same table but booked differently: a shop needs a slot outside trading hours, a house does not.",
      ms: "Teres dan deretan kedai kecil bertentangan, jadi jalan yang sama mempunyai unit rumah dan penyewa cassette. Kedua-duanya disebut daripada jadual yang sama tetapi ditempah berbeza: kedai perlukan slot di luar waktu perniagaan, rumah tidak.",
      zh: "排屋和一小排店铺面对面，同一条街上有住家机也有卡式机租户。价格同一张表，但约法不同：店要安排在打烊后，住家不用。",
    },
  },
  {
    area: "sentul",
    slug: "bandar-baru-sentul",
    name: "Bandar Baru Sentul",
    kind: "flat",
    note: {
      en: "PPR and low-cost flats with wall-mounted units behind window grilles. The grille is the whole job: nothing gets cleaned properly through a grille, so the visit includes taking the unit down, and we say that at booking rather than at the door.",
      ms: "Flat PPR dan kos rendah dengan unit dinding di sebalik jeriji tingkap. Jeriji itulah keseluruhan kerjanya: tiada yang dicuci dengan betul melalui jeriji, jadi lawatan termasuk menurunkan unit, dan kami beritahu semasa tempahan, bukan di pintu.",
      zh: "人民组屋和廉价 flats，壁挂机装在铁花后面。铁花就是全部难点：隔着铁花没有一样洗得干净，所以这趟活包含把机器拆下来 —— 约的时候就说清楚，不是到门口才说。",
    },
  },
  {
    area: "sentul",
    slug: "jalan-sentul-pasar",
    name: "Jalan Sentul Pasar",
    kind: "flat",
    note: {
      en: "1970s railway quarters and walk-ups with single-phase boards and original installations. An old board is not a reason to refuse the work, but it is a reason to check the circuit before adding a bigger unit — and we do that check in the same visit.",
      ms: "Kuarters keretapi 1970-an dan rumah berjalan kaki dengan papan fasa tunggal serta pemasangan asal. Papan lama bukan alasan menolak kerja, tetapi alasan memeriksa litar sebelum menambah unit lebih besar — dan pemeriksaan itu dibuat dalam lawatan yang sama.",
      zh: "七十年代的铁路宿舍和无电梯楼，单相电箱、原装线路。电箱旧不是不干的理由，但要加大机器之前得先查回路 —— 这个检查在同一趟里做完。",
    },
  },
  {
    area: "titiwangsa",
    slug: "titiwangsa-lake-gardens",
    name: "Titiwangsa Lake Gardens",
    kind: "condo",
    note: {
      en: "Mid-rise condominiums overlooking the lake, with units that run long hours and rarely get switched off. Continuous running is kind to the compressor and unkind to the coil: the film sets harder, and the wash interval here is shorter than the manual's.",
      ms: "Kondominium sederhana tinggi menghadap tasik, dengan unit yang berjalan berjam-jam dan jarang dimatikan. Berjalan berterusan baik untuk kompresor tetapi tidak baik untuk gegelung: filem mengeras lebih kuat, dan selang cucian di sini lebih pendek daripada buku panduan.",
      zh: "望湖的中层公寓，机器一开就是大半天、很少关。长时间运行对压缩机好、对盘管不好：油膜结得更硬，所以这里的清洗间隔比说明书短。",
    },
  },
  {
    area: "titiwangsa",
    slug: "pekeliling",
    name: "Pekeliling",
    kind: "terrace",
    note: {
      en: "Terraces in the Pekeliling pockets, a short walk from the flats and the lake. Houses here are often rented out whole, so the unit was installed by a landlord and the tenant books the service — which is why we photograph the drain pan before and after on this street.",
      ms: "Teres di poket Pekeliling, jarak berjalan kaki dari flat dan tasik. Rumah di sini kerap disewa sepenuhnya, jadi unit dipasang tuan rumah dan penyewa menempah servis — sebab itu kami mengambil gambar dulang saliran sebelum dan selepas di jalan ini.",
      zh: "Pekeliling 一带的排屋，离组屋和湖都很近。这里的房子常整栋出租，机器是房东装的、保养是租客约的 —— 所以这条街我们洗前洗后都拍水盘。",
    },
  },
  {
    area: "titiwangsa",
    slug: "jalan-pahang",
    name: "Jalan Pahang",
    kind: "flat",
    note: {
      en: "1980s walk-up flats with window units facing the main road. Road-facing condensers collect a film that is part dust and part diesel, and it does not rinse off — it needs the coil foamed, which is why a window unit here is quoted as a chemical wash rather than a service.",
      ms: "Flat berjalan kaki 1980-an dengan unit tingkap menghadap jalan utama. Kondenser menghadap jalan mengumpul filem separuh habuk separuh diesel, dan ia tidak hilang dengan bilasan — gegelung perlu dibuih, sebab itu unit tingkap di sini disebut sebagai cuci kimia dan bukan servis.",
      zh: "八十年代无电梯组屋，窗式机正对大马路。朝路的机器积的是一半灰一半柴油的膜，冲不掉 —— 盘管得打发泡，所以这里的窗机报的是化学清洗，不是普通保养。",
    },
  },
  {
    area: "taman-tun-dr-ismail",
    slug: "jalan-athinahapan",
    name: "Jalan Athinahapan",
    kind: "bungalow",
    note: {
      en: "Bungalows with multiple splits and original pipe runs from the 1980s still inside the walls. When a house like this loses cooling in one room the pipe is the suspect and the wall is the obstacle; we test before we open anything, because opening here means making good afterwards.",
      ms: "Bungalow dengan beberapa split dan paip asal 1980-an masih di dalam dinding. Apabila rumah seperti ini kehilangan penyejukan di satu bilik, paip ialah suspek dan dinding ialah halangan; kami uji sebelum membuka apa-apa, kerana membuka di sini bermakna membaiki semula selepasnya.",
      zh: "独立式，多台机、八十年原装管路还埋在墙里。这种房子某个房间不冷，嫌疑是管、障碍是墙；我们会先测再开 —— 在这里开墙，意味着之后要补回去。",
    },
  },
  {
    area: "taman-tun-dr-ismail",
    slug: "jalan-burhanuddin-helmi",
    name: "Jalan Burhanuddin Helmi",
    kind: "bungalow",
    note: {
      en: "The other half of TTDI's bungalow streets: bigger plots, more units, and often several splits on one outdoor bank. On these the service is a checklist rather than a wash — every indoor head tested, every drain trap cleared, and the outdoor bank given room to breathe.",
      ms: "Separuh lagi jalan bungalow TTDI: plot lebih besar, lebih banyak unit, dan kerap beberapa split pada satu deretan luar. Pada unit begini servis ialah senarai semak dan bukan cucian — setiap kepala dalaman diuji, setiap perangkap saliran dibersihkan, dan deretan luar diberi ruang bernafas.",
      zh: "TTDI 独立式街区的另一半：地块更大、机器更多，常常是几台分体机共用一组外机。这类保养是清单活、不是洗刷活 —— 每台室内机都测、每个存水弯都通、外机那组留出散热空间。",
    },
  },
];
