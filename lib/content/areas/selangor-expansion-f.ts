import type { AreaContent } from "@/lib/content/types";

/**
 * Selangor expansion, batch six: the last Gombak and Sepang localities, and
 * the Putrajaya residential precincts. This closes the coverage queue.
 */

export const kuang: AreaContent = {
  slug: "kuang",
  kind: "town",
  name: { en: "Kuang", ms: "Kuang", zh: "光镇" },
  region: { en: "Selangor", ms: "Selangor", zh: "雪兰莪" },
  parent: { en: "Gombak", ms: "Gombak", zh: "鹅唛" },
  headline: {
    en: "Air-Cond Service in Kuang",
    ms: "Servis Aircond di Kuang",
    zh: "光镇空调服务",
  },
  summary: {
    en: "A small Gombak town built around a quarry and a railway line, where stone dust reaches every outdoor coil and most houses are on a single-phase supply.",
    ms: "Bandar kecil Gombak yang dibina di sekitar kuari dan landasan kereta api, di mana habuk batu sampai ke setiap gegelung luar dan kebanyakan rumah menggunakan bekalan fasa tunggal.",
    zh: "围绕采石场和铁路线长起来的鹅唛小镇 —— 石粉会飘到每一片室外盘管上，多数房子还是单相供电。",
  },
  intro: {
    en: [
      "Kuang is a small town on the old road north, and its two landmarks explain most of the local air-conditioning work: a working quarry on one side and the railway line on the other. The quarry produces a fine stone dust that settles on everything within a kilometre and does not brush off.",
      "The housing is low-rise and mixed. Terrace rows from several decades, workshop premises along the main road, and a handful of newer small estates on the edges. Many of the older houses have one unit, one circuit and a wall that was never designed to carry a bracket.",
      "Because Kuang sits between Sungai Buloh and Rawang, it is on the way to other jobs rather than at the end of a run, which makes scheduling easier than the map suggests. A visit here is usually combined with the Sungai Buloh side of the valley.",
    ],
    ms: [
      "Kuang ialah bandar kecil di jalan lama ke utara, dan dua mercu tandanya menjelaskan kebanyakan kerja penghawa dingin tempatan: kuari yang beroperasi di satu sisi dan landasan kereta api di sisi lain. Kuari menghasilkan habuk batu halus yang melekat pada segala-galanya dalam jarak satu kilometer dan tidak hilang dengan berus.",
      "Perumahannya rendah dan bercampur. Deretan teres dari beberapa dekad, premis bengkel di sepanjang jalan utama, dan beberapa estet kecil baharu di pinggir. Banyak rumah lama mempunyai satu unit, satu litar dan dinding yang tidak pernah direka untuk memikul pendakap.",
      "Kerana Kuang terletak antara Sungai Buloh dan Rawang, ia dalam perjalanan ke kerja lain dan bukan di hujung laluan, yang menjadikan penjadualan lebih mudah daripada yang peta gambarkan. Lawatan ke sini biasanya digabungkan dengan sebelah Sungai Buloh.",
    ],
    zh: [
      "光镇是旧北上路上的小镇，两个地标基本解释了这里的冷气活：一边是还在开采的采石场，另一边是铁路。采石场产生的细石粉会落在一公里内所有东西上，而且刷不掉。",
      "房子低矮混杂：几十年的排屋、主路旁的工坊，边缘几片新的小型社区。很多老房子只有一台机、一条回路，墙面也从没打算用来挂支架。",
      "因为光镇在双溪毛糯和万挠之间，它是在去别的活的路上，而不是路线的尽头，所以排期比地图看起来容易。这里的一趟通常会跟谷地双溪毛糯那边一起排。",
    ],
  },
  buildings: {
    en: [
      "Terrace rows from several decades, most with a single unit",
      "Workshop premises and light industry along the main road",
      "Kampung houses on the lanes behind the town centre",
      "Small newer estates on the edges, with two or three units per house",
      "Shop-lots with food premises and hardware shops",
    ],
    ms: [
      "Deretan teres dari beberapa dekad, kebanyakannya dengan satu unit",
      "Premis bengkel dan industri ringan di sepanjang jalan utama",
      "Rumah kampung di lorong di belakang pusat bandar",
      "Estet baharu kecil di pinggir, dengan dua atau tiga unit per rumah",
      "Lot kedai dengan premis makanan dan kedai perkakasan",
    ],
    zh: [
      "几十年的排屋，多数只有一台机",
      "主路旁的工坊与轻工业",
      "镇中心后方巷子的甘榜屋",
      "边缘的小型新社区，每户两三台机",
      "店屋，饮食与五金店",
    ],
  },
  localIssues: {
    en: [
      {
        title: "Quarry dust in the fins",
        body: "Stone dust is heavier than household dust and packs into the coil rather than sitting on top of it. A brush pushes it deeper; the coil needs water. Units facing the quarry need a rinse every six months, and filters need washing far more often than their owners expect.",
      },
      {
        title: "Single-phase houses with two units",
        body: "Most of the older terraces here were wired for one unit. Adding a second one on the same circuit is what makes the main trip when both start together. A dedicated circuit is the correct fix and is a small job compared with a burnt compressor.",
      },
      {
        title: "Timber walls and old brackets",
        body: "On the kampung lanes a modern condenser often hangs from a bracket fitted decades ago into timber or half-brick. We check the fixing rather than the rust, and we replace the anchors instead of reusing whatever was there.",
      },
    ],
    ms: [
      {
        title: "Habuk kuari dalam sirip",
        body: "Habuk batu lebih berat daripada habuk rumah dan memadat ke dalam gegelung dan bukan duduk di atasnya. Berus menolaknya lebih dalam; gegelung memerlukan air. Unit yang menghadap kuari perlu dibilas setiap enam bulan, dan penapis perlu dicuci jauh lebih kerap daripada jangkaan pemiliknya.",
      },
      {
        title: "Rumah fasa tunggal dengan dua unit",
        body: "Kebanyakan teres lama di sini didawai untuk satu unit. Menambah yang kedua pada litar sama itulah yang menyebabkan pemutus utama melompat apabila kedua-duanya bermula serentak. Litar khusus ialah pembetulan betul dan kerja kecil berbanding kompresor terbakar.",
      },
      {
        title: "Dinding kayu dan pendakap lama",
        body: "Di lorong kampung, kondenser moden sering tergantung pada pendakap yang dipasang puluhan tahun lalu ke kayu atau separuh bata. Kami memeriksa pengikat dan bukan karat, dan kami mengganti penambat dan bukan menggunakan semula apa yang ada.",
      },
    ],
    zh: [
      {
        title: "翅片里的采石粉",
        body: "石粉比家用灰尘重，是压实进盘管里，而不是浮在上面。刷子只会把它推得更深，得用水。正对采石场的机组要半年冲一次，滤网也要比屋主预期更常洗。",
      },
      {
        title: "两台机的单相老屋",
        body: "这里的老排屋大多只按一台机拉线。在同一回路加第二台，两台一起启动就跳总闸。拉专用回路才是对的，而且跟烧掉一颗压缩机比，是小活。",
      },
      {
        title: "木墙与老支架",
        body: "甘榜巷子里，现代冷凝器常挂在几十年前打进木头或半砖的支架上。我们查的是固定件，不是锈；是换锚栓，而不是沿用现有的。",
      },
    ],
  },
  access: {
    en: [
      "Main-road premises are easiest before 9am, when the workshop traffic has not built up.",
      "Some kampung lanes are unsealed and narrow; tell us if the van cannot turn at the end.",
      "Older houses may have no outdoor power point — we bring our own leads.",
      "Kuang is best paired with Sungai Buloh jobs, so a little notice helps the routing.",
    ],
    ms: [
      "Premis di jalan utama paling mudah sebelum 9 pagi, sebelum trafik bengkel meningkat.",
      "Sesetengah lorong kampung tidak bertar dan sempit; beritahu jika van tidak boleh berpusing di hujungnya.",
      "Rumah lama mungkin tiada titik kuasa luar — kami bawa kabel sendiri.",
      "Kuang paling baik digabungkan dengan kerja Sungai Buloh, jadi notis awal membantu laluan.",
    ],
    zh: [
      "主路旁的场所在早上九点前最好做，那时工坊车流还没起来。",
      "有些甘榜巷是泥路又窄；如果货车在尽头转不了头，请讲。",
      "老房子可能没有室外电源 —— 我们自己带线。",
      "光镇最好跟双溪毛糯的单一起排，所以提前讲一声有助路线。",
    ],
  },
  faqs: {
    en: [
      {
        question: "How often does a unit in Kuang need cleaning with the quarry nearby?",
        answer:
          "Every six months for anything facing the quarry, and every nine to twelve months further away. Stone dust compacts into the fins, so this is one of the few places where a wash without water does nothing useful. Filters should still be washed monthly by the household.",
      },
      {
        question: "Can I add a second unit to an old Kuang terrace?",
        answer:
          "Yes, but it needs its own circuit. These houses were wired for one unit, and a second one on the same circuit trips the main whenever both start together. We check the board first and quote the circuit with the installation rather than after the first failure.",
      },
    ],
    ms: [
      {
        question: "Berapa kerap unit di Kuang perlu dicuci dengan kuari berdekatan?",
        answer:
          "Setiap enam bulan untuk apa-apa yang menghadap kuari, dan setiap sembilan hingga dua belas bulan lebih jauh. Habuk batu memadat ke dalam sirip, jadi ini salah satu daripada sedikit tempat di mana cucian tanpa air tidak berguna. Penapis masih perlu dicuci setiap bulan oleh isi rumah.",
      },
      {
        question: "Bolehkah saya menambah unit kedua pada teres lama di Kuang?",
        answer:
          "Boleh, tetapi ia memerlukan litar sendiri. Rumah ini didawai untuk satu unit, dan unit kedua pada litar sama melompatkan pemutus utama setiap kali kedua-duanya bermula serentak. Kami periksa papan dahulu dan sebut harga litar bersama pemasangan dan bukan selepas kegagalan pertama.",
      },
    ],
    zh: [
      {
        question: "采石场就在旁边，光镇的机组多久洗一次？",
        answer:
          "正对采石场的每半年一次，远一点的九到十二个月一次。石粉会压实进翅片，所以这里属于「不用水洗等于没洗」的少数地方。滤网仍要由住家每月洗。",
      },
      {
        question: "光镇的老排屋能加第二台机吗？",
        answer:
          "能，但要有自己的回路。这些房子当初按一台机拉线，第二台接同一回路，一起启动就跳总闸。我们会先看电箱，把回路跟安装一起报，而不是等第一次出事才说。",
      },
    ],
  },
  nearby: ["sungai-buloh", "rawang", "selayang", "taman-melawati", "kepong"],
  postcodes: ["48050"],
  confirmed: true,
};

export const kundang: AreaContent = {
  slug: "kundang",
  kind: "town",
  name: { en: "Kundang", ms: "Kundang", zh: "昆当" },
  region: { en: "Selangor", ms: "Selangor", zh: "雪兰莪" },
  parent: { en: "Gombak", ms: "Gombak", zh: "鹅唛" },
  headline: {
    en: "Air-Cond Service in Kundang",
    ms: "Servis Aircond di Kundang",
    zh: "昆当空调服务",
  },
  summary: {
    en: "New industrial lots and new housing growing side by side on the Rawang road, so the same street mixes a five-year-old terrace with a workshop that runs two shifts.",
    ms: "Lot perindustrian baharu dan perumahan baharu tumbuh bersebelahan di jalan Rawang, jadi jalan yang sama mencampurkan teres berusia lima tahun dengan bengkel dua syif.",
    zh: "万挠路上，新工业地块与新住宅并肩生长 —— 同一条街上，五年新的排屋和两班制的工坊混在一起。",
  },
  intro: {
    en: [
      "Kundang has changed quickly. What was estate land and small holdings is now a corridor of industrial lots, warehouses and gated housing, all built within the last decade or so. The result is an area where almost nothing is old and almost everything is still finding out what breaks first.",
      "The two sides have different failure modes. New houses fail at handover: a drain without fall, a condenser with no clearance, a flare joint that was never tested. Industrial lots fail from use: dust, long run hours and units sized for a smaller operation than the one now running.",
      "Because the area is still filling in, access changes month to month. Roads get closed for utility works, gates appear where there were none, and a route that worked last quarter may not work now. A phone call before the visit saves the trip.",
    ],
    ms: [
      "Kundang berubah dengan cepat. Yang dahulu tanah estet dan ladang kecil kini koridor lot perindustrian, gudang dan perumahan berpagar, semuanya dibina dalam dekad terakhir. Hasilnya kawasan di mana hampir tiada yang lama dan hampir semuanya masih mencari apa yang rosak dahulu.",
      "Kedua-dua bahagian mempunyai mod kegagalan berbeza. Rumah baharu gagal pada serahan: saliran tanpa kecerunan, kondenser tanpa ruang, sambungan flare yang tidak pernah diuji. Lot perindustrian gagal kerana penggunaan: habuk, jam operasi panjang dan unit yang disaiz untuk operasi lebih kecil daripada yang berjalan sekarang.",
      "Kerana kawasan ini masih dipenuhi, akses berubah bulan demi bulan. Jalan ditutup untuk kerja utiliti, pintu pagar muncul di tempat yang tiada, dan laluan yang berkesan suku lalu mungkin tidak berkesan sekarang. Satu panggilan sebelum lawatan menjimatkan perjalanan.",
    ],
    zh: [
      "昆当变得很快。从前的园丘地和小农地，现在是工业地块、仓库和围篱住宅连成的一条走廊，几乎全是这十年里建的。结果就是：这里几乎没有老东西，也几乎每样东西都还在摸索自己先坏哪里。",
      "两边坏法不同。新房坏在交屋：排水没坡度、冷凝器没间隙、喇叭口没试过。工业地块坏在使用：灰尘、长工时，以及按当年更小规模配的机组，现在撑不住了。",
      "因为还在填满，进出一个月一个样。管线工程会封路，本来没有闸的地方冒出个闸，上一季能走的路线这季未必能走。上门前打个电话，能省一趟空跑。",
    ],
  },
  buildings: {
    en: [
      "Terraces and cluster homes under ten years old, mostly inside or just past the defect period",
      "Industrial lots and warehouses with attached office blocks",
      "Workshops and equipment yards along the Rawang road",
      "Low-rise apartments near the newer commercial strip",
      "Shophouses with food premises and hardware",
    ],
    ms: [
      "Teres dan rumah kluster bawah sepuluh tahun, kebanyakannya dalam atau baru melepasi tempoh kecacatan",
      "Lot perindustrian dan gudang dengan blok pejabat bersambung",
      "Bengkel dan laman peralatan di sepanjang jalan Rawang",
      "Apartmen rendah berhampiran jalur komersial baharu",
      "Lot kedai dengan premis makanan dan perkakasan",
    ],
    zh: [
      "不到十年的排屋与围篱式住宅，多在缺陷保修期内或刚过",
      "工业地块与仓库，附带办公区",
      "万挠路沿线的工坊与器材场",
      "新商业带附近的低层公寓",
      "店屋，饮食与五金",
    ],
  },
  localIssues: {
    en: [
      {
        title: "Handover drains on new rows",
        body: "The newest streets here are the ones with the flat drains. It cools fine for a season, then a ceiling below stains. Reported inside the defect period the builder fixes it, so the date on the report matters more than the stain does.",
      },
      {
        title: "Industrial units that grew",
        body: "A warehouse office that started with two staff and now holds eight is still on the original unit. It runs all day and never keeps up. The fix is capacity, and saying so honestly is cheaper for the customer than a third wash in a year.",
      },
      {
        title: "Roads that change without notice",
        body: "Utility works and new gates appear constantly on this corridor. A crew that assumes last month's route will waste the slot. Confirm the entrance when you book and, if possible, on the morning of the visit.",
      },
    ],
    ms: [
      {
        title: "Saliran serahan pada deretan baharu",
        body: "Jalan terbaharu di sini ialah yang mempunyai saliran rata. Ia menyejuk dengan baik satu musim, kemudian siling di bawah bernoda. Dilaporkan dalam tempoh kecacatan, pemaju membaikinya, jadi tarikh pada laporan lebih penting daripada noda itu.",
      },
      {
        title: "Unit industri yang membesar",
        body: "Pejabat gudang yang bermula dengan dua kakitangan dan kini memuatkan lapan masih menggunakan unit asal. Ia beroperasi sepanjang hari dan tidak pernah memadai. Penyelesaiannya kapasiti, dan menyatakannya dengan jujur lebih murah bagi pelanggan daripada cucian ketiga dalam setahun.",
      },
      {
        title: "Jalan yang berubah tanpa notis",
        body: "Kerja utiliti dan pintu pagar baharu muncul berterusan di koridor ini. Krew yang menganggap laluan bulan lalu masih sah akan membazir slot. Sahkan pintu masuk semasa menempah dan, jika boleh, pada pagi lawatan.",
      },
    ],
    zh: [
      {
        title: "新排的交屋排水",
        body: "这里最新的街，就是排水做平的那些。能凉一个季节，然后楼下天花出印子。在缺陷保修期内报，发展商会修，所以报告上的日期比水渍本身更重要。",
      },
      {
        title: "长大的工业单位",
        body: "仓库办公室从两个人变成八个人，机组还是原来那台。整天开也跟不上。解法是容量，老实讲出来，比一年洗第三次对客户更省。",
      },
      {
        title: "说变就变的路",
        body: "这条走廊上管线工程和新闸门不断出现。假设上个月的路线还能走的队伍，会把时段浪费掉。预约时确认入口，可以的话，上门当天早上再确认一次。",
      },
    ],
  },
  access: {
    en: [
      "Industrial lots need a visitor pass and a named contact; new premises may not be on a map yet, so send a pin.",
      "Roads on this corridor close for utility works without much notice — confirm access on the day.",
      "Gated estates need guard registration and, in most, the resident's authorisation.",
      "Lorries occupy the frontage from early morning; mid-morning onwards is easier.",
    ],
    ms: [
      "Lot perindustrian memerlukan pas pelawat dan kenalan bernama; premis baharu mungkin belum ada dalam peta, jadi hantar pin.",
      "Jalan di koridor ini ditutup untuk kerja utiliti tanpa banyak notis — sahkan akses pada hari itu.",
      "Estet berpagar memerlukan pendaftaran pengawal dan, pada kebanyakan, kebenaran penduduk.",
      "Lori menduduki hadapan dari awal pagi; pertengahan pagi ke atas lebih mudah.",
    ],
    zh: [
      "工业地块要访客证和指定联系人；新场所可能还不在图上，请发定位。",
      "这条走廊的管线工程封路不太提前通知 —— 当天确认怎么进。",
      "围篱社区要保安登记，多数还要住户授权。",
      "罗里从清早就占着门口；上午中段之后比较顺。",
    ],
  },
  faqs: {
    en: [
      {
        question: "My Kundang house is new and the drain already overflows. Builder or you?",
        answer:
          "Builder, if it is a drain with no fall and you are inside the defect period. Report it in writing with a dated photo, and let us record the technical cause so the claim is specific rather than a complaint. We do not charge for a repair that should be covered.",
      },
      {
        question: "Can you get to an industrial lot that is not on the map yet?",
        answer:
          "Yes, if you send a pin and a landmark. This corridor is being built out quickly and new lots often have no address. A photo of the gate with the company sign is the fastest way for the crew to find you.",
      },
    ],
    ms: [
      {
        question: "Rumah saya di Kundang baharu dan saliran sudah melimpah. Pemaju atau anda?",
        answer:
          "Pemaju, jika ia saliran tanpa kecerunan dan anda masih dalam tempoh kecacatan. Laporkan secara bertulis dengan gambar bertarikh, dan biarkan kami merekod punca teknikal supaya tuntutan itu spesifik dan bukan aduan. Kami tidak mengenakan caj untuk pembaikan yang sepatutnya ditanggung.",
      },
      {
        question: "Bolehkah anda sampai ke lot perindustrian yang belum ada dalam peta?",
        answer:
          "Boleh, jika anda hantar pin dan mercu tanda. Koridor ini dibangunkan dengan cepat dan lot baharu sering tiada alamat. Gambar pintu pagar dengan papan tanda syarikat ialah cara terpantas untuk krew menemui anda.",
      },
    ],
    zh: [
      {
        question: "我在昆当的新房，排水已经溢出来了，找发展商还是找你们？",
        answer:
          "找发展商 —— 如果是没有坡度的排水、您还在缺陷保修期内的话。书面报备、附带日期的照片，再让我们把技术原因记录下来，索赔才是具体的，而不只是一宗抱怨。本该保修覆盖的修，我们不收费。",
      },
      {
        question: "还没上图的新工业地块，你们找得到吗？",
        answer:
          "找得到，只要发定位加一个地标。这条走廊填得快，新地块常常没门牌。拍一张带公司招牌的大门照片，是让师傅最快找到您的办法。",
      },
    ],
  },
  nearby: ["rawang", "kuang", "sungai-buloh", "selayang", "bandar-sri-damansara"],
  postcodes: ["48020"],
  confirmed: true,
};

export const dengkil: AreaContent = {
  slug: "dengkil",
  kind: "town",
  name: { en: "Dengkil", ms: "Dengkil", zh: "龙溪" },
  region: { en: "Selangor", ms: "Selangor", zh: "雪兰莪" },
  parent: { en: "Sepang", ms: "Sepang", zh: "雪邦" },
  headline: {
    en: "Air-Cond Service in Dengkil",
    ms: "Servis Aircond di Dengkil",
    zh: "龙溪空调服务",
  },
  summary: {
    en: "A corridor town between Putrajaya and the airport, where new housing has arrived faster than the roads and the first generation of units is still under warranty.",
    ms: "Bandar koridor antara Putrajaya dan lapangan terbang, di mana perumahan baharu tiba lebih pantas daripada jalan dan generasi pertama unit masih dalam waranti.",
    zh: "布城与机场之间的走廊城镇 —— 住宅来得比路快，第一代机组还在保修期内。",
  },
  intro: {
    en: [
      "Dengkil sits on the road between Putrajaya and KLIA, and that position explains everything about it. Civil servants, airport staff and people priced out of Cyberjaya all live here and commute in three different directions. The housing has grown quickly to meet them.",
      "Most of the stock is under fifteen years old, so the work is a mix of handover defects and first replacements. The drain problems are the same ones we see on every fast-build estate, and the installation problems are the same too: a condenser squeezed into the smallest possible space, a pipe run that was never topped up.",
      "Access is straightforward compared with the city, but distance is not. Dengkil is on the southern edge of our coverage, so visits are grouped. Tell us your postcode early and the day can be planned with the Cyberjaya and Putrajaya jobs around it.",
    ],
    ms: [
      "Dengkil terletak di jalan antara Putrajaya dan KLIA, dan kedudukan itu menjelaskan segalanya. Penjawat awam, kakitangan lapangan terbang dan mereka yang tidak mampu membeli di Cyberjaya tinggal di sini dan berulang-alik ke tiga arah berbeza. Perumahannya tumbuh cepat untuk menampung mereka.",
      "Kebanyakan stoknya bawah lima belas tahun, jadi kerjanya campuran kecacatan serahan dan penggantian pertama. Masalah saliran sama seperti yang kami lihat di setiap estet pembinaan pantas, dan masalah pemasangan juga sama: kondenser dihimpit ke ruang terkecil yang mungkin, laluan paip yang tidak pernah ditambah cas.",
      "Akses mudah berbanding bandar, tetapi jarak tidak. Dengkil di pinggir selatan liputan kami, jadi lawatan dikumpulkan. Beritahu poskod anda awal dan hari itu boleh dirancang bersama kerja Cyberjaya dan Putrajaya di sekitarnya.",
    ],
    zh: [
      "龙溪在布城和吉隆坡国际机场之间的路上，这个位置解释了它的一切。公务员、机场员工、买不起赛城房子的人住在这里，往三个不同方向通勤。住宅为了接住他们长得很快。",
      "这里的房子多在十五年以内，所以活是交屋瑕疵加第一次更换的混合。排水问题跟每个赶工社区一样，安装问题也一样：冷凝器塞进尽可能小的空间，管路从没补过雪种。",
      "跟市区比，进出容易；距离不容易。龙溪在我们覆盖范围的南缘，所以来一趟会并单。早点给邮区，那天就能跟赛城和布城的活一起排。",
    ],
  },
  buildings: {
    en: [
      "Terraces and cluster homes under fifteen years old",
      "Low-rise apartments and flats near the town centre",
      "Shophouses on the main road with clinics and eateries",
      "Newer gated rows on the edge of the corridor",
      "Farm and workshop premises on the lanes behind",
    ],
    ms: [
      "Teres dan rumah kluster bawah lima belas tahun",
      "Apartmen rendah dan flat berhampiran pusat bandar",
      "Lot kedai di jalan utama dengan klinik dan kedai makan",
      "Deretan berpagar baharu di pinggir koridor",
      "Premis ladang dan bengkel di lorong di belakang",
    ],
    zh: [
      "十五年以内的排屋与围篱式住宅",
      "镇中心附近的低层公寓与组屋",
      "主路旁店屋，诊所与食店",
      "走廊边缘较新的围篱住宅",
      "后方巷子的农庄与工坊",
    ],
  },
  localIssues: {
    en: [
      {
        title: "Fast-build drains",
        body: "The same defect appears on every estate that went up quickly: a condensate drain laid flat to reach the stack in the shortest distance. It works for a season and then stains a ceiling. Reported inside the defect period, it is the builder's cost, not yours.",
      },
      {
        title: "Condensers in the smallest possible gap",
        body: "On the narrower plots the outdoor unit is pushed into a gap between the wall and the boundary. It fits, so it passes, and then it runs hot for its whole life. Repositioning it is a small job that recovers capacity permanently.",
      },
      {
        title: "Distance that shapes the schedule",
        body: "Dengkil is the southern edge of our coverage, so a visit is planned with Cyberjaya and Putrajaya work rather than fitted between two jobs in Petaling. That means a day or two of notice, and it means the price does not change.",
      },
    ],
    ms: [
      {
        title: "Saliran pembinaan pantas",
        body: "Kecacatan yang sama muncul pada setiap estet yang dibina cepat: saliran kondensat diletakkan rata untuk sampai ke stok dalam jarak terpendek. Ia berfungsi satu musim dan kemudian menodakan siling. Dilaporkan dalam tempoh kecacatan, ia kos pemaju, bukan anda.",
      },
      {
        title: "Kondenser dalam jurang terkecil",
        body: "Pada plot lebih sempit, unit luar ditolak ke jurang antara dinding dan sempadan. Ia muat, jadi ia lulus, dan kemudian ia beroperasi panas sepanjang hayatnya. Mengalihkannya ialah kerja kecil yang memulihkan kapasiti secara kekal.",
      },
      {
        title: "Jarak yang membentuk jadual",
        body: "Dengkil ialah pinggir selatan liputan kami, jadi lawatan dirancang bersama kerja Cyberjaya dan Putrajaya dan bukan diselitkan antara dua kerja di Petaling. Itu bermakna notis sehari dua, dan bermakna harga tidak berubah.",
      },
    ],
    zh: [
      {
        title: "赶工排水",
        body: "每个赶工社区都出现同一个瑕疵：冷凝水排水做平的，只求最短距离接到立管。能用一个季节，然后天花出印子。在缺陷保修期内报，那是发展商的成本，不是您的。",
      },
      {
        title: "塞进最小缝隙的冷凝器",
        body: "地块窄的地方，室外机被推进墙与地界之间的缝里。装得进去、验收过得去，然后一辈子高温运转。挪出来是个小活，但换回的冷量是永久的。",
      },
      {
        title: "决定排期的距离",
        body: "龙溪是我们覆盖的南缘，所以这一趟会跟赛城、布城的活一起排，不会硬塞在八打灵两单之间。这意味着要提前一两天，也意味着价格不变。",
      },
    ],
  },
  access: {
    en: [
      "Main-road premises are easiest mid-morning; the school run and the commute both use that road.",
      "Some lanes behind the shop rows are unsealed — tell us if the van cannot pass.",
      "Newer estates need guard registration; older kampung lots may have no street number, so send a pin.",
      "Dengkil is best paired with Cyberjaya and Putrajaya jobs, so early notice improves the window.",
    ],
    ms: [
      "Premis di jalan utama paling mudah pertengahan pagi; hantar anak ke sekolah dan perjalanan kerja kedua-duanya menggunakan jalan itu.",
      "Sesetengah lorong di belakang deretan kedai tidak bertar — beritahu jika van tidak boleh lalu.",
      "Estet baharu memerlukan pendaftaran pengawal; lot kampung lama mungkin tiada nombor jalan, jadi hantar pin.",
      "Dengkil paling baik digabungkan dengan kerja Cyberjaya dan Putrajaya, jadi notis awal menambah baik tetingkap.",
    ],
    zh: [
      "主路旁的场所上午中段最好做；送孩子上学和通勤都走那条路。",
      "店屋排后面有些巷子是泥路 —— 货车过不去请先讲。",
      "新社区要保安登记；老甘榜地可能没门牌，请发定位。",
      "龙溪最好跟赛城、布城的活一起排，早点讲时段会更好。",
    ],
  },
  faqs: {
    en: [
      {
        question: "Is there a travel charge for Dengkil?",
        answer:
          "No. Our service prices are the same everywhere in the coverage area, including the southern edge. What changes is planning: Dengkil visits are grouped with Cyberjaya and Putrajaya work, so a day or two of notice usually gets you a better window.",
      },
      {
        question: "My new house here has a weak unit in one room. Warranty or repair?",
        answer:
          "It depends on the cause. If the pipe run was never topped up with refrigerant, that is an installation defect and the installer or developer should deal with it. If it is a blocked filter or a dirty coil, that is maintenance. We diagnose first and put the cause in writing either way.",
      },
    ],
    ms: [
      {
        question: "Adakah caj perjalanan untuk Dengkil?",
        answer:
          "Tidak. Harga servis kami sama di seluruh kawasan liputan, termasuk pinggir selatan. Yang berubah ialah perancangan: lawatan Dengkil dikumpulkan dengan kerja Cyberjaya dan Putrajaya, jadi notis sehari dua biasanya memberi tetingkap lebih baik.",
      },
      {
        question: "Rumah baharu saya di sini ada unit lemah di satu bilik. Waranti atau pembaikan?",
        answer:
          "Ia bergantung pada puncanya. Jika laluan paip tidak pernah ditambah refrigeran, itu kecacatan pemasangan dan pemasang atau pemaju patut mengendalikannya. Jika ia penapis tersumbat atau gegelung kotor, itu penyelenggaraan. Kami mendiagnosis dahulu dan menulis puncanya sama ada.",
      },
    ],
    zh: [
      {
        question: "龙溪要收车马费吗？",
        answer:
          "不用。服务价格在整个覆盖范围都一样，包括南缘。变的是排法：龙溪的行程会跟赛城、布城一起排，所以提前一两天通常能拿到更好的时段。",
      },
      {
        question: "我在这里的新房有一间不冷，算保修还是算维修？",
        answer:
          "看原因。管路从没补过雪种，那是安装瑕疵，该由安装方或发展商处理。滤网堵了、盘管脏了，那是保养。无论如何，我们先诊断，再把原因写在纸上。",
      },
    ],
  },
  nearby: ["cyberjaya", "putrajaya", "salak-tinggi", "sepang", "puchong"],
  postcodes: ["43800"],
  confirmed: true,
};

export const salakTinggi: AreaContent = {
  slug: "salak-tinggi",
  kind: "town",
  name: { en: "Salak Tinggi", ms: "Salak Tinggi", zh: "沙叻丁宜" },
  region: { en: "Selangor", ms: "Selangor", zh: "雪兰莪" },
  parent: { en: "Sepang", ms: "Sepang", zh: "雪邦" },
  headline: {
    en: "Air-Cond Service in Salak Tinggi",
    ms: "Servis Aircond di Salak Tinggi",
    zh: "沙叻丁宜空调服务",
  },
  summary: {
    en: "Airport-adjacent housing where half the street works shifts, so a unit that runs at 3am is normal and a booking has to fit around sleep.",
    ms: "Perumahan bersebelahan lapangan terbang di mana separuh jalan bekerja syif, jadi unit yang beroperasi pada 3 pagi adalah normal dan tempahan mesti sesuai dengan waktu tidur.",
    zh: "机场旁的住宅，半条街的人轮班 —— 凌晨三点开冷气很正常，预约得配合人家的睡眠。",
  },
  intro: {
    en: [
      "Salak Tinggi exists because of the airport. Cabin crew, ground staff, engineers and contractors all live within a short drive of KLIA, and the townships here were built to house them. That produces a street where the lights are on at odd hours and the air-conditioners follow.",
      "The housing is mostly terraces, low-rise apartments and a growing number of rented rooms, all under twenty years old. The failures are ordinary — dirty coils, blocked drains, brackets that were never checked — but the timing is not, because a shift worker sleeping at 10am cannot have a crew drilling in the next room.",
      "The other local factor is air quality. Airport operations, building works and open ground around the corridor all contribute dust, and units on the windward side collect it faster. Coil rinses here are worth doing on schedule rather than on complaint.",
    ],
    ms: [
      "Salak Tinggi wujud kerana lapangan terbang. Kru kabin, kakitangan darat, jurutera dan kontraktor semuanya tinggal dalam jarak memandu singkat dari KLIA, dan bandar di sini dibina untuk menempatkan mereka. Itu menghasilkan jalan di mana lampu menyala pada waktu ganjil dan penghawa dingin mengikutinya.",
      "Perumahannya kebanyakannya teres, apartmen rendah dan bilik sewa yang bertambah, semuanya bawah dua puluh tahun. Kegagalannya biasa — gegelung kotor, saliran tersumbat, pendakap yang tidak pernah diperiksa — tetapi masanya tidak, kerana pekerja syif yang tidur pada 10 pagi tidak boleh ada krew menggerudi di bilik sebelah.",
      "Faktor tempatan yang lain ialah kualiti udara. Operasi lapangan terbang, kerja pembinaan dan tanah terbuka di sekitar koridor semuanya menyumbang habuk, dan unit di sebelah angin mengumpulnya lebih cepat. Bilasan gegelung di sini berbaloi dibuat mengikut jadual dan bukan mengikut aduan.",
    ],
    zh: [
      "沙叻丁宜是因为机场才存在的。空服、地勤、工程师和承包商都住在离 KLIA 一小段车程内，这里的城镇就是为他们建的。于是出现一条「灯在奇怪时间亮着、冷气跟着走」的街。",
      "房子多是排屋、低层公寓和越来越多的出租房，全部不到二十年。坏的都是普通毛病 —— 盘管脏、排水堵、支架从没检查过 —— 但时间点不普通，因为上午十点在睡觉的轮班工人，不能有队伍在隔壁钻孔。",
      "另一个本地因素是空气。机场运作、施工和走廊周边的空地都在贡献灰尘，迎风那侧的机组积得更快。这里的盘管冲洗，按计划做比等投诉更值得。",
    ],
  },
  buildings: {
    en: [
      "Terraces and cluster homes under twenty years old, many rented to airport staff",
      "Low-rise apartments and flats with communal corridors",
      "Rented rooms in converted houses near the commercial strip",
      "Shophouses with eateries that open around flight schedules",
      "Newer gated rows on the edge of the corridor",
    ],
    ms: [
      "Teres dan rumah kluster bawah dua puluh tahun, banyak disewakan kepada kakitangan lapangan terbang",
      "Apartmen rendah dan flat dengan koridor komunal",
      "Bilik sewa dalam rumah yang diubah suai berhampiran jalur komersial",
      "Lot kedai dengan kedai makan yang dibuka mengikut jadual penerbangan",
      "Deretan berpagar baharu di pinggir koridor",
    ],
    zh: [
      "二十年以内的排屋与围篱式住宅，很多租给机场员工",
      "低层公寓与组屋，共用走廊",
      "商业带附近改装房屋里的出租房",
      "店屋，营业时间跟着航班走的食店",
      "走廊边缘较新的围篱住宅",
    ],
  },
  localIssues: {
    en: [
      {
        title: "Shift sleep and drilling hours",
        body: "Half the street is asleep at ten in the morning. A crew that starts hammering at nine gets complaints and, on some rows, a management notice. We ask which shift the household works and set the noisy part of the job accordingly.",
      },
      {
        title: "Dust on the windward side",
        body: "Airport operations and open ground keep fine dust moving through this corridor. Units facing the prevailing wind collect it in the fins faster than the same unit two streets back, and a blocked coil is what turns a cheap wash into a capacity complaint.",
      },
      {
        title: "Rented rooms with no history",
        body: "Airport staff rent rooms on short tenancies, and nobody washes a filter between them. The units are used at every hour of the day, which is harder on a compressor than a normal household ever manages. A clean between tenants is the whole maintenance plan.",
      },
    ],
    ms: [
      {
        title: "Tidur syif dan waktu menggerudi",
        body: "Separuh jalan tidur pada pukul sepuluh pagi. Krew yang mula mengetuk pada pukul sembilan mendapat aduan dan, pada sesetengah deretan, notis pengurusan. Kami bertanya syif mana isi rumah itu bekerja dan menetapkan bahagian kerja yang berbunyi bersesuaian.",
      },
      {
        title: "Habuk di sebelah angin",
        body: "Operasi lapangan terbang dan tanah terbuka mengekalkan habuk halus bergerak melalui koridor ini. Unit yang menghadap angin lazim mengumpulnya dalam sirip lebih cepat daripada unit yang sama dua jalan di belakang, dan gegelung tersumbat itulah yang menukar cucian murah kepada aduan kapasiti.",
      },
      {
        title: "Bilik sewa tanpa sejarah",
        body: "Kakitangan lapangan terbang menyewa bilik untuk tempoh pendek, dan tiada siapa mencuci penapis di antaranya. Unit digunakan pada setiap jam hari, yang lebih keras pada kompresor daripada isi rumah biasa. Cucian antara penyewa ialah keseluruhan pelan penyelenggaraan.",
      },
    ],
    zh: [
      {
        title: "轮班睡眠与钻孔时段",
        body: "半条街早上十点在睡觉。九点开始敲的队伍会招来投诉，有些排还会收到管理处的通知。我们会问这家上哪个班，据此安排吵的那一段。",
      },
      {
        title: "迎风侧的灰",
        body: "机场运作和空地把细灰一直吹过这条走廊。迎风的机组比后两条街的同款机更快把灰积进翅片，而盘管一堵，便宜的清洗就变成了「冷量不足」的投诉。",
      },
      {
        title: "没有记录的出租房",
        body: "机场员工短租房间，中间没人洗滤网。机组一天二十四小时在用，比一般家庭更折腾压缩机。换租客之间的一次清洗，就是全部保养计划。",
      },
    ],
  },
  access: {
    en: [
      "Tell us the household's shift pattern so the noisy work lands at the right time.",
      "Rented rooms need the tenant's agreement and someone to isolate power.",
      "Some rows are gated with a residents' boom; give us the gate name.",
      "Salak Tinggi is the far southern edge of our run, so a day's notice is realistic.",
    ],
    ms: [
      "Beritahu corak syif isi rumah supaya kerja berbunyi jatuh pada masa yang betul.",
      "Bilik sewa memerlukan persetujuan penyewa dan seseorang untuk memutuskan kuasa.",
      "Sesetengah deretan berpagar dengan palang penduduk; berikan nama pintu.",
      "Salak Tinggi ialah pinggir selatan paling jauh dalam laluan kami, jadi notis sehari adalah realistik.",
    ],
    zh: [
      "告诉我们这家的班表，吵的活才会落在对的时间。",
      "出租房要租客同意，还要有人断电。",
      "有些排有居民栏杆；请给闸口名称。",
      "沙叻丁宜是我们路线最远的南缘，提前一天讲比较现实。",
    ],
  },
  faqs: {
    en: [
      {
        question: "Can you work around a night shift?",
        answer:
          "Yes, and we ask about it on purpose. The quiet parts of a wash are fine at any hour, but drilling and bracket work are not. Tell us when the household sleeps and we will place the noisy section at the other end of the day.",
      },
      {
        question: "Is a room-by-room booking cheaper here?",
        answer:
          "Yes, when the rooms are in one house. Eight units in a single visit share the access, the equipment and the travel, so the per-room cost is lower than eight separate bookings. It also fits the tenancy pattern here, where rooms turn over on short leases.",
      },
    ],
    ms: [
      {
        question: "Bolehkah anda bekerja mengikut syif malam?",
        answer:
          "Boleh, dan kami bertanya dengan sengaja. Bahagian senyap sesuatu cucian tidak mengapa pada bila-bila masa, tetapi penggerudian dan kerja pendakap tidak. Beritahu bila isi rumah tidur dan kami akan meletakkan bahagian berbunyi di hujung hari yang lain.",
      },
      {
        question: "Adakah tempahan bilik demi bilik lebih murah di sini?",
        answer:
          "Ya, apabila biliknya dalam satu rumah. Lapan unit dalam satu lawatan berkongsi akses, peralatan dan perjalanan, jadi kos sebilik lebih rendah daripada lapan tempahan berasingan. Ia juga sepadan dengan corak tenansi di sini, di mana bilik bertukar dalam pajakan pendek.",
      },
    ],
    zh: [
      {
        question: "能配合夜班吗？",
        answer:
          "能，而且我们是故意问的。清洗里安静的工序随时都行，钻孔和支架工程不行。告诉我们这家人什么时候睡，我们就把它排在一天的另一头。",
      },
      {
        question: "这里按间预约会更便宜吗？",
        answer:
          "同一栋房子里会。八台机一趟做完，共用进出、器材和车程，摊到每间比八次单独预约便宜。这也贴合这里的租约模式 —— 房间都是短租轮换。",
      },
    ],
  },
  nearby: ["sepang", "dengkil", "cyberjaya", "putrajaya", "bangi"],
  postcodes: ["43900"],
  confirmed: true,
};

export const putrajayaPrecincts: AreaContent = {
  slug: "putrajaya-precincts",
  kind: "subtown",
  name: { en: "Putrajaya residential precincts", ms: "Presint kediaman Putrajaya", zh: "布城住宅区" },
  region: { en: "Putrajaya", ms: "Putrajaya", zh: "布城" },
  parent: { en: "Putrajaya", ms: "Putrajaya", zh: "布城" },
  headline: {
    en: "Air-Cond Service in the Putrajaya Residential Precincts",
    ms: "Servis Aircond di Presint Kediaman Putrajaya",
    zh: "布城住宅区空调服务",
  },
  summary: {
    en: "Presint 8, 9, 11, 14 and 15: government housing and apartments built to a common standard, where the same unit appears in the same place on every floor.",
    ms: "Presint 8, 9, 11, 14 dan 15: perumahan kerajaan dan apartmen yang dibina mengikut standard sama, di mana unit yang sama muncul di tempat yang sama pada setiap tingkat.",
    zh: "第 8、9、11、14、15 区：按同一标准建的政府住宅与公寓 —— 同一台机，在每一层的同一个位置。",
  },
  intro: {
    en: [
      "Putrajaya's residential precincts were planned as one project, and it shows. The housing in Presint 8, 9, 11, 14 and 15 repeats the same floor plans, the same pipe positions and the same outdoor ledges, block after block. A technician who has worked in one tower knows the next one before opening the door.",
      "That repetition is useful for diagnostics. The same faults appear at the same age in the same place: the drain elbow behind the second bathroom, the outdoor bracket on the north ledge, the unit that was replaced once and never matched to the original pipe size.",
      "The other constant is administration. These are managed precincts with permits, lift protection, restricted hours and, in the government quarters, a facility team that expects to see a contractor registration before anyone starts. That is not a reason to avoid the work; it is the first thing to organise.",
    ],
    ms: [
      "Presint kediaman Putrajaya dirancang sebagai satu projek, dan itu kelihatan. Perumahan di Presint 8, 9, 11, 14 dan 15 mengulangi pelan lantai, kedudukan paip dan birai luar yang sama, blok demi blok. Juruteknik yang pernah bekerja di satu menara tahu menara seterusnya sebelum membuka pintu.",
      "Pengulangan itu berguna untuk diagnostik. Kerosakan yang sama muncul pada usia yang sama di tempat yang sama: siku saliran di belakang bilik air kedua, pendakap luar di birai utara, unit yang pernah diganti sekali dan tidak pernah dipadankan dengan saiz paip asal.",
      "Satu lagi yang tetap ialah pentadbiran. Ini presint terurus dengan permit, perlindungan lif, waktu terhad dan, dalam kuarters kerajaan, pasukan fasiliti yang menjangka melihat pendaftaran kontraktor sebelum sesiapa bermula. Itu bukan alasan untuk mengelak kerja; ia perkara pertama yang perlu diatur.",
    ],
    zh: [
      "布城住宅区是当一个项目规划的，看得出来。第 8、9、11、14、15 区的房子，一栋接一栋重复同样的平面、同样的管位、同样的室外机平台。做过其中一栋高楼的师傅，开门之前就知道下一栋。",
      "这种重复对诊断很有用。同样的毛病在同样的年纪、同样的位置出现：第二个浴室后面的排水弯头、北侧平台的室外支架、换过一次却没对上原来管径的机组。",
      "另一个不变的是行政。这些是管理式小区，有许可、升降机保护、限定时段；政府宿舍的设施组还要先看到承包商登记才准开工。这不是回避工作的理由，而是第一件要办的事。",
    ],
  },
  buildings: {
    en: [
      "Government quarters with repeated layouts across precincts 8, 9, 11, 14 and 15",
      "Mid-rise apartments with communal corridors and shared ledges",
      "Terraces on the precinct edges, mostly civil-service housing",
      "Surau, school and community buildings within the precincts",
      "A small commercial strip serving each precinct",
    ],
    ms: [
      "Kuarters kerajaan dengan susun atur berulang di presint 8, 9, 11, 14 dan 15",
      "Apartmen sederhana tinggi dengan koridor komunal dan birai kongsi",
      "Teres di pinggir presint, kebanyakannya perumahan penjawat awam",
      "Bangunan surau, sekolah dan komuniti dalam presint",
      "Jalur komersial kecil yang melayani setiap presint",
    ],
    zh: [
      "政府宿舍，第 8、9、11、14、15 区格局重复",
      "中层公寓，共用走廊与平台",
      "小区边缘的排屋，多为公务员住宅",
      "小区内的祈祷室、学校与社区建筑",
      "服务各区的小型商业带",
    ],
  },
  localIssues: {
    en: [
      {
        title: "The same drain elbow, every floor",
        body: "Because the layouts repeat, the same elbow behind the second bathroom fails at the same age across the precinct. Knowing that turns a two-hour search into a ten-minute check, and it is why we ask which precinct and which block first.",
      },
      {
        title: "Replaced units that never matched",
        body: "When a quarter's unit is replaced, the new one is often a different capacity on the original pipework and bracket. That mismatch shows up later as weak cooling or a vibration complaint from the flat below. Matching the replacement to the pipe size matters more than the badge.",
      },
      {
        title: "Permits before anyone starts",
        body: "These precincts run on permits, and the facility team wants a contractor registration, a technician name and a work window. A crew that arrives without them is sent away, which is why the paperwork is part of the booking rather than a formality.",
      },
    ],
    ms: [
      {
        title: "Siku saliran yang sama, setiap tingkat",
        body: "Kerana susun aturnya berulang, siku yang sama di belakang bilik air kedua gagal pada usia yang sama di seluruh presint. Mengetahui itu menukar pencarian dua jam kepada pemeriksaan sepuluh minit, dan sebab itulah kami bertanya presint dan blok mana dahulu.",
      },
      {
        title: "Unit ganti yang tidak pernah dipadankan",
        body: "Apabila unit kuarters diganti, unit baharu sering berkapasiti berbeza pada paip dan pendakap asal. Ketidakpadanan itu muncul kemudian sebagai penyejukan lemah atau aduan getaran dari flat di bawah. Memadankan ganti dengan saiz paip lebih penting daripada jenamanya.",
      },
      {
        title: "Permit sebelum sesiapa bermula",
        body: "Presint ini beroperasi dengan permit, dan pasukan fasiliti mahukan pendaftaran kontraktor, nama juruteknik dan tetingkap kerja. Krew yang tiba tanpanya dihantar pulang, sebab itulah dokumen adalah sebahagian daripada tempahan dan bukan formaliti.",
      },
    ],
    zh: [
      {
        title: "每一层同一个排水弯头",
        body: "格局重复，所以第二个浴室后面那个弯头在全区同一个年纪失效。知道这一点，两小时的查找就变成十分钟的检查 —— 这也是我们先问哪个区、哪一栋的原因。",
      },
      {
        title: "对不上号的更换机组",
        body: "宿舍换机时，新机常常容量不同，却沿用原来的管路和支架。这种不匹配后来会表现为不冷，或楼下投诉震动。换机对得上管径，比牌子重要。",
      },
      {
        title: "开工前先把许可办好",
        body: "这些小区靠许可运作，设施组要承包商登记、技师姓名和施工时段。没带的队伍会被请回；所以文件属于预约的一部分，不是形式。",
      },
    ],
  },
  access: {
    en: [
      "Facility-team registration, a work permit and a named technician are standard; the permit is per day.",
      "Lift protection and floor mats are required for anything carried above the first floor.",
      "Work hours are restricted, usually weekday office hours, and the window is fixed once issued.",
      "Precinct entrances differ — tell us the presint and the block, not just the street name.",
    ],
    ms: [
      "Pendaftaran pasukan fasiliti, permit kerja dan juruteknik bernama adalah standard; permit adalah per hari.",
      "Perlindungan lif dan tikar lantai diperlukan untuk apa-apa yang dibawa melebihi tingkat pertama.",
      "Waktu kerja terhad, biasanya waktu pejabat hari bekerja, dan tetingkap ditetapkan sebaik dikeluarkan.",
      "Pintu masuk presint berbeza — beritahu presint dan blok, bukan hanya nama jalan.",
    ],
    zh: [
      "设施组登记、工作许可、指定技师是标准；许可按天发。",
      "二楼以上搬运要升降机保护和地垫。",
      "施工时段受限，通常工作日办公时间；许可一发，时段就定了。",
      "各入口不同 —— 请给区和楼栋，不要只给路名。",
    ],
  },
  faqs: {
    en: [
      {
        question: "Do you need special permission to work in a Putrajaya precinct?",
        answer:
          "In most blocks yes. The facility team wants a contractor registration, a technician name and a work window, and issues a permit for the day. We ask for those details at booking so the permit is arranged before the crew travels.",
      },
      {
        question: "Why did my replacement unit never cool like the original?",
        answer:
          "Because a replacement is often a different capacity on the original pipework and bracket, and nobody matched them. On a repeated layout that mismatch is easy to check: we compare the pipe size, the charge and the bracket rating before blaming the new unit.",
      },
    ],
    ms: [
      {
        question: "Adakah anda memerlukan kebenaran khas untuk bekerja di presint Putrajaya?",
        answer:
          "Pada kebanyakan blok ya. Pasukan fasiliti mahukan pendaftaran kontraktor, nama juruteknik dan tetingkap kerja, dan mengeluarkan permit untuk hari itu. Kami minta butiran itu semasa menempah supaya permit diatur sebelum krew bertolak.",
      },
      {
        question: "Kenapa unit ganti saya tidak pernah menyejuk seperti yang asal?",
        answer:
          "Kerana ganti selalunya berkapasiti berbeza pada paip dan pendakap asal, dan tiada siapa memadankannya. Pada susun atur berulang, ketidakpadanan itu mudah diperiksa: kami bandingkan saiz paip, cas dan kadar pendakap sebelum menyalahkan unit baharu.",
      },
    ],
    zh: [
      {
        question: "在布城小区施工要特别许可吗？",
        answer:
          "多数楼栋要。设施组要承包商登记、技师姓名和施工时段，然后按天发许可。我们在预约时就把这些资料收齐，队伍出发前许可已经办妥。",
      },
      {
        question: "我换的机组为什么一直没有原来那台冷？",
        answer:
          "因为换机常常容量不同，却沿用原来的管路和支架，没人去对。在重复格局里这很容易查：我们先比对管径、充注量和支架等级，再去怪新机。",
      },
    ],
  },
  nearby: ["putrajaya", "cyberjaya", "dengkil", "bangi", "kajang"],
  postcodes: ["62000", "62200", "62300", "62500"],
  confirmed: true,
};
