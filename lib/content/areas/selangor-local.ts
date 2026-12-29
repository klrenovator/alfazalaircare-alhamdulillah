import type { AreaContent } from "@/lib/content/types";

/**
 * Batch 3 — the fine grain.
 *
 * One kampung, one sub-city, one neighbourhood and three commercial areas.
 * These exist because "aircond service near me" is asked from a shop-lot row and
 * a village lane, not only from a city name.
 */

export const kampungMelayuAmpang: AreaContent = {
  slug: "kampung-melayu-ampang",
  kind: "kampung",
  name: { en: "Kampung Melayu Ampang", ms: "Kampung Melayu Ampang", zh: "安邦马来村" },
  region: { en: "Selangor", ms: "Selangor", zh: "雪兰莪" },
  parent: { en: "Ampang Jaya", ms: "Ampang Jaya", zh: "安邦再也" },
  headline: {
    en: "Air-Cond Service in Kampung Melayu Ampang",
    ms: "Servis Aircond di Kampung Melayu Ampang",
    zh: "安邦马来村空调服务",
  },
  summary: {
    en: "A village that the city grew around, now hemmed in by condominiums — narrow lanes, shared walls, and electrical supplies that were sized for a different century.",
    ms: "Kampung yang bandar tumbuh mengelilinginya, kini terkepung kondominium — lorong sempit, dinding kongsi, dan bekalan elektrik yang disaizkan untuk abad berbeza.",
    zh: "被城市包住的村子，如今四周都是公寓 —— 窄巷、共墙，还有按另一个世纪配的电力容量。",
  },
  intro: {
    en: [
      "Kampung Melayu Ampang survived because the land was held in small parcels, and it now sits as a low-rise island between high-rises. That has three consequences for air-cond work. The lanes are one vehicle wide, so anything larger than a van cannot get in. The houses share walls and are often extended twice over, so the outdoor unit ends up on a rear wall facing a neighbour's kitchen window. And the electrical supply to many of these lots was sized decades ago for a house with one fan and one fridge.",
      "The last point is the one that catches people. A modern household with three air-cond units, an inverter fridge and an instant water heater draws far more than the original service connection was designed for. The symptom is lights dimming when a compressor starts, and a breaker that trips in hot weather but not in cool weather. That is not an air-cond fault, and replacing the unit will not fix it — the supply needs upgrading, and a licensed electrician, not an air-cond technician, is the right person.",
      "What we do here is straightforward servicing and installation within those constraints: measuring the supply before connecting a new unit, choosing outdoor positions that do not blow hot air into a neighbour's window, and routing drains so they do not run down a shared wall.",
    ],
    ms: [
      "Kampung Melayu Ampang bertahan kerana tanahnya dipegang dalam petak kecil, dan ia kini menjadi pulau rendah antara bangunan tinggi. Itu membawa tiga akibat untuk kerja aircond. Lorongnya selebar satu kenderaan, jadi apa-apa lebih besar daripada van tidak boleh masuk. Rumahnya berkongsi dinding dan sering disambung dua kali, jadi unit luaran berakhir di dinding belakang menghadap tingkap dapur jiran. Dan bekalan elektrik ke banyak lot ini disaizkan berpuluh tahun lalu untuk rumah dengan satu kipas dan satu peti sejuk.",
      "Perkara terakhir itulah yang mengejutkan orang. Isi rumah moden dengan tiga unit aircond, peti sejuk inverter dan pemanas air segera menarik jauh lebih banyak daripada yang direka untuk sambungan perkhidmatan asal. Gejalanya ialah lampu malap apabila kompressor bermula, dan pemutus yang trip dalam cuaca panas tetapi tidak dalam cuaca sejuk. Itu bukan kerosakan aircond, dan menggantikan unit tidak akan membaikinya — bekalan perlu dinaik taraf, dan juruelektrik berlesen, bukan juruteknik aircond, ialah orang yang betul.",
      "Apa yang kami lakukan di sini ialah servis dan pemasangan yang lurus dalam kekangan itu: mengukur bekalan sebelum menyambung unit baharu, memilih kedudukan luaran yang tidak meniup udara panas ke tingkap jiran, dan mengatur saliran supaya tidak mengalir menuruni dinding kongsi.",
    ],
    zh: [
      "安邦马来村能留下来，是因为地权被切成小块；如今它成了高楼之间的一座低层孤岛。这对空调工程有三个后果。巷子只有一辆车宽，比面包车大的东西进不来。房子共墙、而且往往扩建过两次，室外机最后就装在后墙上，正对着邻居的厨房窗。而这些地段的电力容量，是几十年前按「一台风扇一台冰箱」配的。",
      "最后一点最会咬人。一个现代家庭有三台空调、一台变频冰箱、一台即热热水器，用电远超当初设计的进线容量。症状是压缩机一启动灯就暗一下，还有天一热就跳、天一凉就不跳的断路器。那不是空调故障，换机器也修不好 —— 要升级的是进线，而该来的是持牌电工，不是空调技师。",
      "我们在这里做的，是在这些约束里老老实实做保养和安装：接新机之前先量进线、选不会把热风吹进邻居窗户的室外机位、把排水排成不走共墙的路线。",
    ],
  },
  buildings: {
    en: [
      "Original village houses on small lots, many extended twice over",
      "Single-storey timber and brick homes with wall units added later",
      "Small shophouses and workshops along the main village road",
      "Reconstructed bungalows on inherited plots between newer condominiums",
    ],
    ms: [
      "Rumah kampung asal di lot kecil, banyak disambung dua kali",
      "Rumah kayu dan bata setingkat dengan unit dinding ditambah kemudian",
      "Rumah kedai kecil dan bengkel sepanjang jalan kampung utama",
      "Banglo yang dibina semula di atas lot warisan antara kondominium baharu",
    ],
    zh: [
      "小块地皮上的原住民房，很多都扩建过两次",
      "单层木屋与砖屋，壁挂机是后来才加的",
      "村中主路旁的小店屋与修车棚",
      "夹在新公寓之间、建在继承地块上的重建洋房",
    ],
  },
  localIssues: {
    en: [
      {
        title: "Supply capacity sized for a 1980s household",
        body: "Lights dimming at compressor start and breakers tripping only in hot weather are supply symptoms, not air-cond symptoms. We measure the supply at the unit; if it is the incoming connection, the honest answer is that an electrician needs to upgrade it before a fourth unit is added.",
      },
      {
        title: "Outdoor units that exhaust into a neighbour's window",
        body: "On these shared lots the only available wall often faces the neighbour's kitchen. A unit that dumps hot air there is a dispute waiting to happen. We plan the discharge direction, and sometimes the answer is a bracket that turns the unit ninety degrees.",
      },
      {
        title: "One-lane access for equipment",
        body: "Chemical wash equipment comes in a van and needs a route to the unit. Where the lane is too narrow for the van, we carry from the nearest road and quote for that, rather than discovering it on the day.",
      },
    ],
    ms: [
      {
        title: "Kapasiti bekalan disaizkan untuk isi rumah 1980-an",
        body: "Lampu malap ketika kompressor bermula dan pemutus trip hanya dalam cuaca panas ialah gejala bekalan, bukan gejala aircond. Kami mengukur bekalan pada unit; jika ia sambungan masuk, jawapan jujurnya ialah juruelektrik perlu menaik tarafnya sebelum unit keempat ditambah.",
      },
      {
        title: "Unit luaran yang membuang udara ke tingkap jiran",
        body: "Di lot berkongsi ini, satu-satunya dinding yang ada sering menghadap dapur jiran. Unit yang membuang udara panas ke situ ialah pertikaian yang menunggu berlaku. Kami merancang arah buangan, dan kadangkala jawapannya ialah braket yang memusingkan unit sembilan puluh darjah.",
      },
      {
        title: "Akses satu lorong untuk peralatan",
        body: "Peralatan cucian kimia datang dengan van dan memerlukan laluan ke unit. Di mana lorong terlalu sempit untuk van, kami mengangkut dari jalan terdekat dan menyebut harga untuk itu, bukan menemukannya pada hari kejadian.",
      },
    ],
    zh: [
      {
        title: "按 1980 年代家庭配的进线容量",
        body: "压缩机一启动灯就暗、天一热就跳闸 —— 那是进线的症状，不是空调的。我们在机组端量供电；如果问题在入户线，老实的答案是：在加第四台机之前，得先让电工升级。",
      },
      {
        title: "把热气排进邻居窗户的室外机",
        body: "在这些共用地块上，唯一能用的墙往往正对邻居的厨房。往那儿排热风的机器，就是一场等着发生的纠纷。我们会规划排风方向，有时候答案是装一个把机组转九十度的托架。",
      },
      {
        title: "只有一条巷子能进设备",
        body: "化学清洗的设备是面包车拉来的，需要一条到机组的路线。巷子进不了车的，我们从最近的路口搬进去并按此报价 —— 而不是当天才发现。",
      },
    ],
  },
  access: {
    en: [
      "One-lane village roads: we confirm vehicle size and carry distance before quoting",
      "Shared walls mean rear access often needs the neighbour's agreement",
      "No lift anywhere — all equipment is carried",
      "Street parking is resident-only on the main road during weekday mornings",
    ],
    ms: [
      "Jalan kampung satu lorong: kami sahkan saiz kenderaan dan jarak angkut sebelum menyebut harga",
      "Dinding kongsi bermakna akses belakang sering memerlukan persetujuan jiran",
      "Tiada lif di mana-mana — semua peralatan diangkut",
      "Parkir jalan hanya untuk penduduk di jalan utama pada pagi hari bekerja",
    ],
    zh: [
      "单车道村路：报价前我们确认车辆尺寸和搬运距离",
      "共墙意味着后门进出往往要邻居同意",
      "完全没有电梯 —— 所有设备靠人抬",
      "主路在工作日上午只限居民停车",
    ],
  },
  nearby: ["ampang-jaya", "kuala-lumpur-city", "cheras", "setapak"],
  postcodes: ["68000"],
  confirmed: true,
  faqs: {
    en: [
      {
        question: "The lane is too narrow for a lorry. How do you get the equipment in?",
        answer: "Van, trolley and hands. Send a photo of the lane when you book and we will bring equipment that fits it, and we confirm where the van can legally stand before the morning rather than circling the block.",
      },
      {
        question: "Shared walls, an old fuse box. Can you still do a wet wash?",
        answer: "Only with a safe isolator. On the old rewireable boards still common here, or where the earth is missing, we stop and tell you what the electrician must correct first. One wash is not worth a shock.",
      },
    ],
    ms: [
      {
        question: "Lorong terlalu sempit untuk lori. Bagaimana peralatan dibawa masuk?",
        answer: "Van, troli dan tenaga kerja. Hantar gambar lorong semasa menempah dan kami bawa peralatan yang muat, serta sahkan tempat van boleh berhenti secara sah sebelum pagi, bukan berpusing sekeliling blok.",
      },
      {
        question: "Dinding kongsi, kotak fius lama. Masih boleh buat cucian basah?",
        answer: "Hanya dengan pengasing yang selamat. Pada papan boleh litar semula lama yang masih biasa di sini, atau jika pembumian tiada, kami berhenti dan beritahu apa yang juruelektrik perlu betulkan dahulu. Satu cucian tidak berbaloi dengan kejutan elektrik.",
      },
    ],
    zh: [
      {
        question: "巷子太窄，货车进不来，器材怎么搬？",
        answer: "用小型货车、推车加人力。预约时传一张巷子的照片，我们带能进得去的器材，并在当天早上之前确认车子合法停放的位置，而不是绕着街区转。",
      },
      {
        question: "房子共用墙、电箱老旧，还能做湿洗吗？",
        answer: "只有在能安全断电隔离的前提下才行。这里常见的旧式可重复使用保险丝电箱，或者没有接地的情况，我们会停下，说明电工必须先处理好什么。一次清洗不值得冒触电的险。",
      },
    ],
  },
};

export const kotaDamansara: AreaContent = {
  slug: "kota-damansara",
  kind: "subcity",
  name: { en: "Kota Damansara", ms: "Kota Damansara", zh: "哥打白沙罗" },
  region: { en: "Selangor", ms: "Selangor", zh: "雪兰莪" },
  parent: { en: "Petaling", ms: "Petaling", zh: "八打灵" },
  headline: {
    en: "Air-Cond Service in Kota Damansara",
    ms: "Servis Aircond di Kota Damansara",
    zh: "哥打白沙罗空调服务",
  },
  summary: {
    en: "Sections 1 to 14, shop-offices stacked with restaurants, and mid-rise condominiums where the outdoor unit ledge is the only place a technician can stand.",
    ms: "Seksyen 1 hingga 14, kedai-pejabat bertindan dengan restoran, dan kondominium sederhana tinggi di mana birai unit luaran ialah satu-satunya tempat juruteknik boleh berdiri.",
    zh: "第 1 到第 14 区、底下是餐厅的店屋办公室，以及只剩一条空调台能让技师站的中层公寓。",
  },
  intro: {
    en: [
      "Kota Damansara is one of the few places in the Klang Valley where the dominant building type is the shop-office: three or four floors, ground floor food and beverage, upper floors offices, beauty salons and tuition centres. That stacking creates a specific air-cond problem, because every unit on the upper floors draws its fresh air past a row of restaurant exhausts. Grease and cooking vapour settle on the condenser and combine with dust into a film that a normal rinse cannot remove.",
      "The condominium stock around Sections 6, 7 and 8 has a different issue: the outdoor unit sits on a narrow concrete ledge with no guard rail and no space to kneel. A chemical wash there is a working-at-height job, not a cleaning job, and it needs to be planned and priced that way. Doing it off a ladder leant against the ledge is how technicians fall.",
      "The residential terraces toward Section 9 and the Sunway Giza side are more ordinary — ageing units, clogged drains, the usual. What is unusual is the parking. Almost everywhere in Kota Damansara charges for parking and enforces it, so a job that overruns becomes a ticket, and we build that into the schedule rather than passing it to you.",
    ],
    ms: [
      "Kota Damansara ialah salah satu daripada sedikit tempat di Lembah Klang di mana jenis bangunan dominan ialah kedai-pejabat: tiga atau empat tingkat, tingkat bawah makanan dan minuman, tingkat atas pejabat, salon kecantikan dan pusat tuisyen. Bertindan itu mewujudkan masalah aircond tertentu, kerana setiap unit di tingkat atas menarik udara segarnya melepasi deretan ekzos restoran. Gris dan wap masakan mendap pada kondenser dan bergabung dengan habuk menjadi filem yang tidak dapat ditanggalkan oleh bilasan biasa.",
      "Stok kondominium di sekitar Seksyen 6, 7 dan 8 mempunyai isu berbeza: unit luaran duduk di birai konkrit sempit tanpa pagar keselamatan dan tanpa ruang untuk berlutut. Cucian kimia di situ ialah kerja pada ketinggian, bukan kerja mencuci, dan ia perlu dirancang serta dihargakan begitu. Melakukannya dari tangga yang bersandar pada birai ialah cara juruteknik terjatuh.",
      "Teres kediaman menghadap Seksyen 9 dan sebelah Sunway Giza lebih biasa — unit menua, saliran tersumbat, perkara biasa. Yang luar biasa ialah parkir. Hampir semua tempat di Kota Damansara mengenakan bayaran parkir dan menguatkuasakannya, jadi kerja yang melebihi masa menjadi saman, dan kami memasukkan itu dalam jadual dan bukan menyerahkannya kepada anda.",
    ],
    zh: [
      "哥打白沙罗是巴生谷少数几个以「店屋办公」为主力建筑类型的地方：三四层，底层餐饮，楼上办公室、美容院、补习中心。这种叠加制造了一个很具体的空调问题 —— 楼上每一台机吸进来的新风，都要经过一整排餐厅排风口。油垢和油烟落在冷凝器上，和灰尘合成一层普通水冲洗不掉的膜。",
      "第 6、7、8 区一带的公寓是另一个问题：室外机坐在一条窄水泥台上，没有护栏，也没有地方跪下来。在那里的化学清洗是高空作业，不是清洗作业，得按高空作业来计划和报价。靠在台边支把梯子就干 —— 那是技师掉下去的方式。",
      "往第 9 区和 Sunway Giza 那边的住宅排屋就普通得多：机组老化、排水堵塞，老一套。不普通的是停车。哥打白沙罗几乎到处收费停车而且严格执法，所以一场超时的活会变成一张罚单 —— 我们把它排进时间表里，而不是转嫁给您。",
    ],
  },
  buildings: {
    en: [
      "Three- and four-storey shop-offices with ground-floor restaurants and upper-floor offices",
      "Mid-rise condominiums with narrow outdoor-unit ledges and no guard rails",
      "Terraces in Section 9 and toward Sunway Giza with original pipework",
      "Purpose-built office blocks around Dataran Sunway and Encorp Strand",
      "Tuition centres and salons with high internal heat loads from lighting and equipment",
    ],
    ms: [
      "Kedai-pejabat tiga dan empat tingkat dengan restoran tingkat bawah dan pejabat tingkat atas",
      "Kondominium sederhana tinggi dengan birai unit luaran sempit dan tanpa pagar keselamatan",
      "Teres di Seksyen 9 dan menghadap Sunway Giza dengan paip asal",
      "Blok pejabat yang dibina khas di sekitar Dataran Sunway dan Encorp Strand",
      "Pusat tuisyen dan salon dengan beban haba dalaman tinggi daripada pencahayaan dan peralatan",
    ],
    zh: [
      "三四层店屋办公，底层餐厅、楼上办公",
      "中层公寓，空调台很窄、没有护栏",
      "第 9 区与往 Sunway Giza 方向的排屋，管路多为原装",
      "Dataran Sunway、Encorp Strand 一带的专用办公大楼",
      "补习中心与美容院，灯光与设备带来的内部热负荷很高",
    ],
  },
  localIssues: {
    en: [
      {
        title: "Restaurant grease drawn into upper-floor condensers",
        body: "Every unit on the floors above a row of restaurants pulls cooking vapour through its condenser. The result is a hard, sticky film that only a solvent fin cleaner shifts, and it returns within a year. Cleaning frequency here is set by the kitchen below, not by the manufacturer's calendar.",
      },
      {
        title: "Working at height on a one-metre ledge",
        body: "Condominium outdoor units in this area are commonly on a ledge with no rail. Accessing them safely means harness and anchor points, which changes the quote. We will not do it off a ladder, and we will explain why when the price looks higher than a neighbour's.",
      },
      {
        title: "Enforced parking that eats into the job",
        body: "Paid parking is enforced almost everywhere here. A wash that overruns because the lift was busy becomes two tickets. We plan for it, and we tell you the arrival and finish window so you are not paying for our overrun.",
      },
    ],
    ms: [
      {
        title: "Gris restoran ditarik ke kondenser tingkat atas",
        body: "Setiap unit di tingkat atas deretan restoran menarik wap masakan melalui kondensernya. Hasilnya ialah filem keras dan melekit yang hanya pencuci sirip berpelarut boleh tanggalkan, dan ia kembali dalam setahun. Kekerapan cucian di sini ditentukan oleh dapur di bawah, bukan kalendar pengeluar.",
      },
      {
        title: "Kerja pada ketinggian di birai satu meter",
        body: "Unit luaran kondominium di kawasan ini lazimnya di birai tanpa pagar. Mengaksesnya dengan selamat bermakna abah-abah dan titik tautan, yang mengubah sebut harga. Kami tidak akan melakukannya dari tangga, dan kami akan menjelaskan mengapa apabila harganya kelihatan lebih tinggi daripada jiran.",
      },
      {
        title: "Parkir dikuatkuasakan yang memakan masa kerja",
        body: "Parkir berbayar dikuatkuasakan hampir di semua tempat di sini. Cucian yang melebihi masa kerana lif sibuk menjadi dua saman. Kami merancang untuknya, dan kami memberitahu tetingkap ketibaan dan selesai supaya anda tidak membayar lebihan masa kami.",
      },
    ],
    zh: [
      {
        title: "餐厅油垢被吸进楼上冷凝器",
        body: "一排餐厅楼上的每一台机，都把油烟吸过自己的冷凝器。结果是又硬又黏的一层膜，只有溶剂型翅片清洗剂能去掉，而且一年之内还会回来。这里的清洗频率由楼下的厨房决定，不是厂家的日历。",
      },
      {
        title: "在一米宽的台子上做高空作业",
        body: "这个区的公寓室外机普遍装在无护栏的台子上。要安全够得着，就得用安全带和锚点 —— 那会改变报价。我们不会靠一把梯子做，价钱看着比别人高时，我们会解释为什么。",
      },
      {
        title: "严格执法的停车，会吃掉工时",
        body: "这里几乎到处收费停车而且执行得严。因为等电梯而超时的清洗，会变成两张罚单。我们把它计划在内，并且告诉您到场和完工的时间窗，不让您为我们的超时买单。",
      },
    ],
  },
  access: {
    en: [
      "Paid parking enforced throughout — we schedule arrival slots to avoid overruns",
      "Condominium management requires a booking for lift and roof access",
      "Working-at-height method statement supplied for ledge-mounted units",
      "Shop-office rear lanes are used for loading and are locked after 10pm in some rows",
    ],
    ms: [
      "Parkir berbayar dikuatkuasakan sepanjang masa — kami menjadualkan slot ketibaan untuk mengelak lebihan masa",
      "Pengurusan kondominium memerlukan tempahan untuk akses lif dan bumbung",
      "Penyata kaedah kerja pada ketinggian dibekalkan untuk unit di birai",
      "Lorong belakang kedai-pejabat digunakan untuk memuat dan berkunci selepas 10 malam di sesetengah deretan",
    ],
    zh: [
      "全区收费停车且执法严格 —— 我们按到场上车位来排时间",
      "公寓管理处需要预约电梯与天台进出",
      "台架式机组提供高空作业方法说明",
      "店屋后巷用于装卸，部分街段晚上十点后上锁",
    ],
  },
  nearby: ["damansara", "petaling-jaya", "mont-kiara", "taman-tun-dr-ismail", "kepong"],
  postcodes: ["47810", "47830"],
  confirmed: true,
  faqs: {
    en: [
      {
        question: "A restaurant in a Section 7 shop-office has a grease-clogged blower. Can you clean it?",
        answer: "Yes, as an overhaul rather than a wash: the blower and coil are degreased, the drain is flushed and the drain pan is cleaned properly. We quote per unit after seeing the grease load, because two kitchens on the same street can differ by a factor of three.",
      },
      {
        question: "Our outdoor unit sits on a ledge with no railing. Does that change anything?",
        answer: "It changes the method, not the rate. Ledge work needs a second technician and fall protection, and we agree the anchor point with management before the visit instead of discovering it on the morning.",
      },
    ],
    ms: [
      {
        question: "Restoran di kedai-pejabat Seksyen 7 mempunyai blower tersumbat minyak. Boleh dicuci?",
        answer: "Boleh, sebagai overhaul dan bukan cucian biasa: blower dan gegelung dinyahgris, saliran dibersihkan dan dulang saliran dicuci betul. Kami sebut harga seunit selepas melihat beban minyak, kerana dua dapur di jalan yang sama boleh berbeza tiga kali ganda.",
      },
      {
        question: "Unit luar kami terletak di birai tanpa pagar. Adakah ia mengubah apa-apa?",
        answer: "Ia mengubah kaedah, bukan kadar. Kerja di birai memerlukan juruteknik kedua dan perlindungan jatuh, dan kami bersetuju titik sauh dengan pengurusan sebelum lawatan, bukan menemuinya pada pagi itu.",
      },
    ],
    zh: [
      {
        question: "Section 7 店屋餐厅的风轮被油堵住，能清吗？",
        answer: "能，但属于大修而不是清洗：风轮和盘管要去油，排水管要冲通，接水盘要彻底清洗。看到实际油污程度后才按台报价，因为同一条街的两家厨房可能相差三倍。",
      },
      {
        question: "室外机放在没有护栏的机位上，会有影响吗？",
        answer: "影响工法，不影响单价。机位作业需要第二名技师和防坠措施，我们会事前与管理处确认锚点，而不是当天早上才发现问题。",
      },
    ],
  },
};

export const ss15SubangJaya: AreaContent = {
  slug: "ss15-subang-jaya",
  kind: "commercial",
  name: { en: "SS15 Subang Jaya", ms: "SS15 Subang Jaya", zh: "梳邦再也 SS15" },
  region: { en: "Selangor", ms: "Selangor", zh: "雪兰莪" },
  parent: { en: "Subang Jaya", ms: "Subang Jaya", zh: "梳邦再也" },
  headline: {
    en: "Air-Cond Service in SS15 Subang Jaya",
    ms: "Servis Aircond di SS15 Subang Jaya",
    zh: "梳邦再也 SS15 空调服务",
  },
  summary: {
    en: "The busiest shop-lot grid in Subang Jaya: food, bubble tea and student rentals stacked three floors high, running cooling sixteen hours a day.",
    ms: "Grid kedai paling sibuk di Subang Jaya: makanan, bubble tea dan sewa pelajar bertindan tiga tingkat, menjalankan penyejukan enam belas jam sehari.",
    zh: "梳邦再也最热闹的店屋方格：餐饮、奶茶、学生租房叠三层，一天制冷十六个小时。",
  },
  intro: {
    en: [
      "SS15 is a grid of three- and four-storey shop-lots that became a food destination and a student district at the same time. The ground floor is F&B, the upper floors are tuition centres, salons, small offices and rented rooms, and the whole block runs cooling from eleven in the morning until late at night. There is no quiet period for maintenance, which is why so much of the equipment here is serviced only when it fails.",
      "The dominant failure is grease. A cassette unit on the first floor above a kitchen draws cooking vapour continuously, and the coil face develops a film within months. The second failure is condensate: shop-lots here share a rear service lane, and drains frequently discharge onto it rather than into a proper stack, which is both a nuisance and a sign the drain is not being maintained.",
      "We book this area into the quiet windows instead — before eleven in the morning, or in the evening once the lunch rush has cleared — because a chemical wash above an open kitchen is not possible during service. Those windows are limited, so we say the date upfront rather than discovering the constraint when the quote is questioned.",
    ],
    ms: [
      "SS15 ialah grid kedai tiga dan empat tingkat yang menjadi destinasi makanan dan daerah pelajar pada masa yang sama. Tingkat bawah ialah F&B, tingkat atas ialah pusat tuisyen, salon, pejabat kecil dan bilik sewa, dan seluruh blok menjalankan penyejukan dari pukul sebelas pagi hingga lewat malam. Tiada tempoh tenang untuk penyelenggaraan, itulah sebabnya begitu banyak peralatan di sini hanya diservis apabila ia gagal.",
      "Kegagalan dominan ialah gris. Unit cassette di tingkat satu di atas dapur menarik wap masakan secara berterusan, dan muka gegelung membentuk filem dalam beberapa bulan. Kegagalan kedua ialah kondensat: kedai di sini berkongsi lorong servis belakang, dan saliran sering dilepaskan ke situ dan bukan ke susunan paip yang betul, yang kedua-duanya gangguan dan tanda saliran tidak diselenggara.",
      "Kami menempah kawasan ini ke dalam tetingkap tenang — sebelum sebelas pagi, atau pada waktu petang selepas puncak makan tengah hari — kerana cucian kimia di atas dapur yang beroperasi tidak mungkin semasa waktu servis. Tetingkap itu terhad, jadi kami menyatakan tarikh di hadapan dan bukan menemukan kekangan itu apabila sebut harga dipersoal.",
    ],
    zh: [
      "SS15 是一片三四层店屋的方格，同时长成了美食地标和学生区。底层是餐饮，楼上是补习中心、美容院、小办公室和出租房，整片从上午十一点制冷到深夜。这里没有安静的时段可以做保养 —— 所以这里的设备，大多只坏的时候才被保养一次。",
      "最主要的失效是油垢。厨房楼上的嵌入式机持续吸油烟，盘管表面几个月就结一层膜。第二个失效是冷凝水：这里的店屋共用后巷，排水常常直接排到巷子里而不是接进立管 —— 这既是麻烦，也是「排水没人管」的迹象。",
      "这个区我们主要在非营业时间做 —— 上午十一点之前，或者晚上十点以后，因为开着火的厨房上方没法做化学清洗。这意味着夜间费率，而我们一开始就说清楚，而不是等报价被质疑时才发现。",
    ],
  },
  buildings: {
    en: [
      "Three- and four-storey shop-lots with ground-floor restaurants and bubble tea outlets",
      "Upper-floor tuition centres, salons and small offices with cassette units",
      "Student rental rooms above commercial premises with individual wall units",
      "Rear service lanes shared between shop-lots with informal condensate discharge",
    ],
    ms: [
      "Kedai tiga dan empat tingkat dengan restoran tingkat bawah dan kedai bubble tea",
      "Pusat tuisyen, salon dan pejabat kecil tingkat atas dengan unit cassette",
      "Bilik sewa pelajar di atas premis komersial dengan unit dinding individu",
      "Lorong servis belakang dikongsi antara kedai dengan pelepasan kondensat tidak formal",
    ],
    zh: [
      "三四层店屋，底层餐厅与奶茶店",
      "楼上的补习中心、美容院与小办公室，用嵌入式机",
      "商业空间楼上的学生出租房，各自一台壁挂机",
      "店屋共用的后巷，冷凝水随意排放",
    ],
  },
  localIssues: {
    en: [
      {
        title: "Coils matted with cooking vapour within months",
        body: "A unit above a kitchen loads faster than any residential unit. Grease binds dust into a film that blocks airflow and traps moisture, and the smell complaint usually arrives before the cooling complaint. Cleaning every six months is the minimum here; quarterly is cheaper in the long run because it prevents the film setting.",
      },
      {
        title: "Condensate discharged into a shared lane",
        body: "When a drain is improvised it runs onto the back lane, which is a nuisance and a slipping hazard. It is also the first sign that the drain pan or hose is compromised. We route it properly rather than clearing and leaving it.",
      },
      {
        title: "No maintenance window during service hours",
        body: "There is no quiet period in this grid. A chemical wash above an open kitchen has to be done before eleven or after ten, which means night work and a rate to match. We say that at quoting rather than surprising you later.",
      },
    ],
    ms: [
      {
        title: "Gegelung dipenuhi wap masakan dalam beberapa bulan",
        body: "Unit di atas dapur menerima beban lebih cepat daripada mana-mana unit kediaman. Gris mengikat habuk menjadi filem yang menyekat aliran udara dan memerangkap kelembapan, dan aduan bau biasanya tiba sebelum aduan sejuk. Cucian setiap enam bulan ialah minimum di sini; setiap suku tahun lebih murah dalam jangka panjang kerana ia menghalang filem daripada mengeras.",
      },
      {
        title: "Kondensat dilepaskan ke lorong kongsi",
        body: "Apabila saliran dibuat secara improvisasi ia mengalir ke lorong belakang, yang merupakan gangguan dan bahaya tergelincir. Ia juga tanda pertama bahawa dulang atau hos saliran terjejas. Kami mengatur laluannya dengan betul dan bukan membersihkan lalu meninggalkannya.",
      },
      {
        title: "Tiada tetingkap penyelenggaraan semasa waktu servis",
        body: "Tiada tempoh tenang dalam grid ini. Cucian kimia di atas dapur yang beroperasi mesti dilakukan sebelum sebelas atau selepas sepuluh, yang bermakna kerja malam dan kadar yang sepadan. Kami menyatakannya semasa menyebut harga dan bukan mengejutkan anda kemudian.",
      },
    ],
    zh: [
      {
        title: "盘管几个月就被油烟糊住",
        body: "厨房楼上的机组，积垢速度比任何住宅机都快。油垢把灰尘粘成一层膜，既挡风又锁水，而气味投诉通常比不冷投诉先到。这里六个月洗一次是底线；一季度一次长期更便宜，因为能防止那层膜硬化。",
      },
      {
        title: "冷凝水排进共用后巷",
        body: "排水是临时凑出来的，它就会流到后巷 —— 既是麻烦，也是滑倒风险，更是接水盘或软管已经出问题的第一个迹象。我们把它接到正路，而不是通完就走。",
      },
      {
        title: "营业时间里没有保养窗口",
        body: "这片方格没有安静时段。开着火的厨房上方做化学清洗，只能在十一点前或十点后 —— 意味着夜间作业和对应的费率。我们报价时就说，不事后让您意外。",
      },
    ],
  },
  access: {
    en: [
      "Night or early-morning work is the default here; day slots are available for unoccupied upper floors",
      "Rear lane access is used for equipment; some rows lock the lane after 10pm",
      "Paid parking with enforcement — arrival slots are planned, not improvised",
      "Shared lane discharge must be redirected into a proper stack, and we will quote that separately",
    ],
    ms: [
      "Kerja malam atau awal pagi ialah lalai di sini; slot siang tersedia untuk tingkat atas yang tidak diduduki",
      "Akses lorong belakang digunakan untuk peralatan; sesetengah deretan mengunci lorong selepas 10 malam",
      "Parkir berbayar dengan penguatkuasaan — slot ketibaan dirancang, bukan diimprovisasi",
      "Pelepasan lorong kongsi mesti dialihkan ke susunan paip yang betul, dan kami akan menyebut harganya secara berasingan",
    ],
    zh: [
      "这里以夜间或清早作业为默认；无人使用的楼上可安排白天时段",
      "设备走后巷进出，部分街段晚上十点后锁巷",
      "收费停车且执法严格 —— 到场上车位是排好的，不是临时凑的",
      "共用后巷的排水必须改接进正规立管，这一项我们单独报价",
    ],
  },
  nearby: ["subang-jaya", "bandar-sunway", "petaling-jaya", "puchong", "shah-alam"],
  postcodes: ["47500"],
  confirmed: true,
  faqs: {
    en: [
      {
        question: "A bubble tea shop runs sixteen hours a day. When can you wash the units?",
        answer: "First thing at 9am, before the lunch peak, and we do the units in rotation so at least one keeps running. Two wall units can usually be finished before the queue builds.",
      },
      {
        question: "Six student rooms in one walk-up. Can that be one visit?",
        answer: "Yes, and it is the cheapest way: RM 120 per wall unit, filters, drain and blower in the same pass. Book between tenancies — a wet wash leaves a room unusable for a few hours, which is fine when it is empty and not fine mid-semester.",
      },
    ],
    ms: [
      {
        question: "Kedai bubble tea beroperasi enam belas jam sehari. Bila boleh dicuci?",
        answer: "Awal jam 9 pagi, sebelum puncak makan tengah hari, dan kami buat unit secara bergilir supaya sekurang-kurangnya satu terus beroperasi. Dua unit dinding biasanya selesai sebelum barisan memanjang.",
      },
      {
        question: "Enam bilik pelajar dalam satu walk-up. Boleh satu lawatan?",
        answer: "Boleh, dan itu cara paling murah: RM 120 seunit dinding, penapis, saliran dan blower dalam satu pusingan. Tempah antara penyewa — cucian basah membuat bilik tidak boleh digunakan beberapa jam, yang tidak mengapa bila kosong tetapi tidak sesuai pertengahan semester.",
      },
    ],
    zh: [
      {
        question: "奶茶店一天开十六小时，什么时候能洗？",
        answer: "上午 9 点第一件事，赶在午餐高峰前，机器轮着洗，至少留一台继续运转。两台壁挂机通常能在人潮排起之前做完。",
      },
      {
        question: "一栋走楼梯的楼里有六间学生房，能一次做完吗？",
        answer: "可以，而且最便宜：壁挂机每台 RM 120，滤网、排水、风轮一次过。最好在换房客的空档预约 —— 湿洗会让房间几小时不能用，空房时没问题，学期中就不合适。",
      },
    ],
  },
};

export const setiaAlam: AreaContent = {
  slug: "setia-alam",
  kind: "commercial",
  name: { en: "Setia Alam", ms: "Setia Alam", zh: "实达阿南" },
  region: { en: "Selangor", ms: "Selangor", zh: "雪兰莪" },
  parent: { en: "Shah Alam", ms: "Shah Alam", zh: "莎阿南" },
  headline: {
    en: "Air-Cond Service in Setia Alam",
    ms: "Servis Aircond di Setia Alam",
    zh: "实达阿南空调服务",
  },
  summary: {
    en: "A planned township where almost every unit is under fifteen years old — so the work is handover defects and install corrections, not end-of-life repair.",
    ms: "Bandar terancang di mana hampir setiap unit bawah lima belas tahun — jadi kerjanya kecacatan serahan dan pembetulan pemasangan, bukan pembaikan hujung hayat.",
    zh: "一个规划出来的新镇，几乎每台机都不满十五年 —— 所以活是交屋缺陷和安装纠错，不是寿命末期的维修。",
  },
  intro: {
    en: [
      "Setia Alam is a rarity in the Klang Valley: a township built to a plan, in phases, with consistent building types. Setia City Mall and the commercial spine at Setia Alam served the residential precincts behind them, and those precincts all have the same housing vocabulary — link houses, cluster homes, semi-detached, and a growing number of high-rise blocks.",
      "Because the stock is young, we do very little end-of-life repair here. What we do instead is correct installations. The township pattern we see repeatedly is a small rear utility yard with the outdoor unit placed hard against a wall, a pipe run that exceeds the pre-charged length without the extra refrigerant being added, and handover documentation that does not include a single temperature reading. A new unit in this condition cools adequately in the cooler months and disappoints from March onward.",
      "The condominium blocks add a management layer. Chemical wash bookings need the lift, and some blocks restrict work to weekdays — which is exactly when the owners are at work. We handle that by dealing with the management office directly and confirming in writing, rather than asking the owner to relay messages.",
    ],
    ms: [
      "Setia Alam jarang ditemui di Lembah Klang: bandar yang dibina mengikut pelan, berperingkat, dengan jenis bangunan yang konsisten. Setia City Mall dan tulang belakang komersial di Setia Alam melayani precinct kediaman di belakangnya, dan semua precinct itu mempunyai perbendaharaan kata perumahan yang sama — rumah berangkai, rumah kluster, separa berasingan, dan bilangan blok tinggi yang bertambah.",
      "Kerana stoknya muda, kami melakukan sangat sedikit pembaikan hujung hayat di sini. Apa yang kami lakukan sebaliknya ialah membetulkan pemasangan. Corak bandar yang kami lihat berulang kali ialah halaman utiliti belakang yang kecil dengan unit luaran diletakkan rapat pada dinding, laluan paip melebihi panjang pra-cas tanpa refrigeran tambahan ditambah, dan dokumentasi serahan yang tidak mengandungi satu bacaan suhu pun. Unit baharu dalam keadaan ini menyejuk dengan memadai pada bulan lebih sejuk dan mengecewakan mulai Mac.",
      "Blok kondominium menambah lapisan pengurusan. Tempahan cucian kimia memerlukan lif, dan sesetengah blok mengehadkan kerja kepada hari bekerja — iaitu tepat ketika pemilik berada di tempat kerja. Kami mengendalikannya dengan berurusan terus dengan pejabat pengurusan dan mengesahkan secara bertulis, bukan meminta pemilik menyampaikan mesej.",
    ],
    zh: [
      "实达阿南在巴生谷里少见：一个按规划、分阶段建起来的城镇，建筑类型统一。Setia City Mall 和实达阿南的商业主轴服务着它后面的住宅区，而那些住宅区的词汇都一样 —— 连栋屋、围篱式住宅、半独立，还有越来越多的超高层。",
      "因为房子新，这里我们做很少的「寿命末期维修」。我们做的是纠正安装。反复看到的城镇病是：后院杂役区很小、室外机紧贴着墙、管路超过预充注长度却没补冷媒、交屋文件里连一个温度读数都没有。这种状态的新机在凉爽的月份还凑合，从三月起就开始让人失望。",
      "公寓楼又加了一层管理。化学清洗要预约电梯，有些楼只允许工作日施工 —— 而那正是业主在上班的时候。这我们直接跟管理处对接、书面确认，而不是让业主去传话。",
    ],
  },
  buildings: {
    en: [
      "Link houses and cluster homes in the newer Setia Alam precincts with compact utility yards",
      "High-rise condominiums with managed lift and work-hour restrictions",
      "Three-storey shop-offices along the commercial spine near Setia City Mall",
      "Semi-detached houses with long pipe runs across the first floor",
    ],
    ms: [
      "Rumah berangkai dan rumah kluster di precinct Setia Alam yang lebih baharu dengan halaman utiliti padat",
      "Kondominium tinggi dengan lif terurus dan sekatan waktu kerja",
      "Kedai-pejabat tiga tingkat sepanjang tulang belakang komersial berhampiran Setia City Mall",
      "Rumah separa berasingan dengan laluan paip panjang merentasi tingkat satu",
    ],
    zh: [
      "实达阿南较新小区的连栋屋与围篱式住宅，杂役区紧凑",
      "高层公寓，电梯需预约、有施工时间限制",
      "Setia City Mall 附近商业主轴的三层店屋办公",
      "半独立式，管路横穿整个二楼长度",
    ],
  },
  localIssues: {
    en: [
      {
        title: "Handover defects reported after the defect period",
        body: "A unit that was never commissioned cools badly from day one, but the owner often assumes it is the weather or the setting. By the time it is diagnosed, the developer's defect liability period has passed and the correction is the owner's cost. Ask for the commissioning readings at handover, in writing.",
      },
      {
        title: "Utility yards too small for the condenser to breathe",
        body: "The standard yard in these precincts leaves very little clearance. It is a design choice that costs capacity every day. Raising the unit, moving it to a side wall, or adding a louvred door recovers more cooling than any service will.",
      },
      {
        title: "Work-hour rules that clash with working owners",
        body: "Some blocks only allow weekday work, when owners are in the office. We coordinate directly with the management office and confirm the slot in writing, so the owner does not have to be present and does not have to relay messages.",
      },
    ],
    ms: [
      {
        title: "Kecacatan serahan dilaporkan selepas tempoh tanggungan",
        body: "Unit yang tidak pernah ditauliahkan menyejuk dengan teruk sejak hari pertama, tetapi pemilik sering menganggapnya cuaca atau tetapan. Menjelang ia didiagnosis, tempoh liabiliti kecacatan pemaju telah berlalu dan pembetulan menjadi kos pemilik. Minta bacaan pentauliahan semasa serahan, secara bertulis.",
      },
      {
        title: "Halaman utiliti terlalu kecil untuk kondenser bernafas",
        body: "Halaman standard di precinct ini meninggalkan sangat sedikit ruang. Ia pilihan reka bentuk yang membebankan kapasiti setiap hari. Menaikkan unit, memindahkannya ke dinding sisi, atau menambah pintu louvre memulihkan lebih banyak penyejukan daripada mana-mana servis.",
      },
      {
        title: "Peraturan waktu kerja yang bercanggah dengan pemilik bekerja",
        body: "Sesetengah blok hanya membenarkan kerja hari bekerja, ketika pemilik di pejabat. Kami menyelaras terus dengan pejabat pengurusan dan mengesahkan slot secara bertulis, jadi pemilik tidak perlu hadir dan tidak perlu menyampaikan mesej.",
      },
    ],
    zh: [
      {
        title: "缺陷期过了才报的交屋缺陷",
        body: "一台从没调试过的机，第一天就凉不好，但业主常以为是天气或设置。等它被诊断出来，开发商的缺陷责任期已经过了，整改就成了业主自己的账。交屋时就要那份调试读数，而且要写下来。",
      },
      {
        title: "杂役区小到冷凝器喘不过气",
        body: "这些小区标准的后院，留给冷凝器的间隙非常小。那是一个每天都在消耗制冷量的设计选择。抬高机组、挪到侧墙、或者加一道百叶门 —— 找回的制冷量比任何一次保养都多。",
      },
      {
        title: "和上班业主冲突的施工时间规定",
        body: "有些楼只允许工作日施工，而那正是业主在办公室的时候。我们直接跟管理处协调并书面确认时段，业主不必在场，也不必替我们传话。",
      },
    ],
  },
  access: {
    en: [
      "Gated precincts: guard-house registration and a named visitor for every visit",
      "Condominium work hours confirmed with the management office, not assumed",
      "Paid parking at Setia City Mall and enforced street parking on the commercial spine",
      "Long pipe runs quoted as a separate line item so the extra refrigerant is not a surprise",
    ],
    ms: [
      "Precinct berpagar: pendaftaran rumah pengawal dan pelawat bernama untuk setiap lawatan",
      "Waktu kerja kondominium disahkan dengan pejabat pengurusan, bukan diandaikan",
      "Parkir berbayar di Setia City Mall dan parkir jalan dikuatkuasakan di tulang belakang komersial",
      "Laluan paip panjang disebut harga sebagai item berasingan supaya refrigeran tambahan tidak mengejutkan",
    ],
    zh: [
      "围篱小区：每次上门都要保安亭登记、报访客姓名",
      "公寓施工时间跟管理处确认，不靠假设",
      "Setia City Mall 收费停车，商业主轴路边停车有执法",
      "超长管路单独列项报价，让追加冷媒不成为意外",
    ],
  },
  nearby: ["shah-alam", "klang", "kuala-selangor", "petaling-jaya", "puchong"],
  postcodes: ["40170", "40160"],
  confirmed: true,
  faqs: {
    en: [
      {
        question: "My unit was installed by the developer's contractor and the drain leaks. Who fixes it?",
        answer: "Report it to the developer first — this is what the defect period is for. We document what we find with photographs so the claim has evidence, and if they will not return we correct the fall and re-insulate the drain as a paid job.",
      },
      {
        question: "Does a two-year-old unit need a chemical wash already?",
        answer: "Usually not; a normal service is enough while the coil is still bright. The exception is a unit that ran through renovation: plaster dust packs the blower wheel and the coil face, and that needs a wash, not a filter clean.",
      },
    ],
    ms: [
      {
        question: "Unit saya dipasang oleh kontraktor pemaju dan saliran bocor. Siapa yang betulkan?",
        answer: "Laporkan kepada pemaju dahulu — inilah tujuan tempoh kecacatan. Kami dokumen apa yang ditemui dengan gambar supaya tuntutan ada bukti, dan jika mereka tidak kembali, kami betulkan cerun dan penebat semula saliran sebagai kerja berbayar.",
      },
      {
        question: "Unit berusia dua tahun perlu cuci kimia sudah?",
        answer: "Biasanya tidak; servis biasa mencukupi selagi gegelung masih cerah. Pengecualiannya unit yang beroperasi semasa pengubahsuaian: habuk plaster memadat dalam roda blower dan muka gegelung, dan itu perlukan cucian, bukan pembersihan penapis.",
      },
    ],
    zh: [
      {
        question: "我的机器是发展商承包商装的，排水漏水，该找谁？",
        answer: "先向发展商报修 —— 缺陷责任期就是为此而设。我们用照片记录发现的问题，让索赔有证据；如果他们不回来处理，我们再以收费工程改正坡度并重做保温。",
      },
      {
        question: "才两年的机器需要化学清洗吗？",
        answer: "通常不需要，盘管还亮的时候普通保养就够。例外是装修期间开过机的机器：石膏粉尘会压进风轮和盘管表面，那要清洗，不是清滤网。",
      },
    ],
  },
};

export const kotaKemuning: AreaContent = {
  slug: "kota-kemuning",
  kind: "subtown",
  name: { en: "Kota Kemuning", ms: "Kota Kemuning", zh: "哥打哥文宁" },
  region: { en: "Selangor", ms: "Selangor", zh: "雪兰莪" },
  parent: { en: "Shah Alam", ms: "Shah Alam", zh: "莎阿南" },
  headline: {
    en: "Air-Cond Service in Kota Kemuning",
    ms: "Servis Aircond di Kota Kemuning",
    zh: "哥打哥文宁空调服务",
  },
  summary: {
    en: "A township beside the Klang river and a lot of cleared land — which means airborne dust that shortens the service interval by months.",
    ms: "Bandar di tepi Sungai Klang dan banyak tanah yang dibersihkan — bermakna habuk bawaan udara yang memendekkan selang servis beberapa bulan.",
    zh: "紧邻巴生河、周边大量清表土地 —— 意味着空气中的粉尘把保养间隔缩短好几个月。",
  },
  intro: {
    en: [
      "Kota Kemuning is a mature, mostly landed township with a golf course at its centre and a lot of development still happening around its edges. That combination is what makes it distinctive: established houses with established problems, plus dust from clearing and construction that settles on every condenser within a kilometre.",
      "The dust effect is real and measurable. The standard advice of servicing every six months assumes a certain rate of accumulation, and a house within sight of active earthworks accumulates at roughly twice that rate. Owners here who follow a six-month calendar find the unit running warm by month four, and blame the unit rather than the calendar.",
      "The township also has a good stock of larger terraces and semi-detached homes where the original installation used a single unit for a double-volume living room. In this climate a room like that needs either a larger unit or two, and the single original unit will always struggle — more so in a year with more dust, which makes people think servicing is not helping.",
    ],
    ms: [
      "Kota Kemuning ialah bandar matang yang kebanyakannya landed dengan padang golf di tengahnya dan banyak pembangunan masih berlaku di pinggirnya. Gabungan itu yang menjadikannya tersendiri: rumah yang sudah lama dengan masalah yang sudah lama, ditambah habuk daripada pembersihan dan pembinaan yang mendap pada setiap kondenser dalam satu kilometer.",
      "Kesan habuk itu nyata dan boleh diukur. Nasihat standard servis setiap enam bulan mengandaikan kadar pengumpulan tertentu, dan rumah yang memandang kerja tanah aktif mengumpul kira-kira dua kali kadar itu. Pemilik di sini yang mengikut kalendar enam bulan mendapati unit berjalan hangat menjelang bulan keempat, dan menyalahkan unit dan bukan kalendar.",
      "Bandar ini juga mempunyai stok teres dan rumah separa berasingan yang lebih besar di mana pemasangan asal menggunakan satu unit untuk ruang tamu dua tingkat. Dalam iklim ini bilik sebegitu memerlukan unit lebih besar atau dua unit, dan satu unit asal akan sentiasa bergelut — lebih-lebih lagi dalam tahun yang lebih berhabuk, yang membuatkan orang fikir servis tidak membantu.",
    ],
    zh: [
      "哥打哥文宁是一个成熟、以有地住宅为主的城镇，中心有个高尔夫球场，边缘却还在大量开发。就是这种组合让它变得特别：老房子的老问题，加上清表和施工带来的粉尘，落在一公里内每一台冷凝器上。",
      "粉尘的影响是真实且可测的。「六个月保养一次」这条标准建议，假设了一定的积垢速率；而一座能看见土方工程的房子，积垢速率大约是它的两倍。照六个月日历走的业主，到第四个月机器就开始发温，然后怪机器，而不是怪日历。",
      "这个镇还有一批更大的排屋和半独立，当初安装用一台机去管一个挑高客厅。在这种气候里，那样的房间要么配大一号的机、要么配两台 —— 而原来那一台永远吃力，遇上粉尘更多的年份就更明显，于是大家以为「保养没用」。",
    ],
  },
  buildings: {
    en: [
      "Mature terraces and semi-detached houses around the golf course",
      "Double-volume living rooms cooled by a single original unit",
      "Newer phases on the township edge with fresh construction dust",
      "Three-storey shop-offices at the Kota Kemuning commercial centre",
      "Cluster homes in gated precincts with restricted work hours",
    ],
    ms: [
      "Teres matang dan rumah separa berasingan di sekitar padang golf",
      "Ruang tamu dua tingkat disejukkan oleh satu unit asal",
      "Fasa lebih baharu di pinggir bandar dengan habuk pembinaan baharu",
      "Kedai-pejabat tiga tingkat di pusat komersial Kota Kemuning",
      "Rumah kluster dalam precinct berpagar dengan waktu kerja terhad",
    ],
    zh: [
      "高尔夫球场周边的成熟排屋与半独立式",
      "挑高客厅，靠当初那一台机撑着",
      "城镇边缘的新阶段，带着新的施工粉尘",
      "哥打哥文宁商业中心的三层店屋办公",
      "围篱小区里的围篱式住宅，施工时间受限",
    ],
  },
  localIssues: {
    en: [
      {
        title: "Dust from adjacent earthworks",
        body: "Active construction within a kilometre roughly doubles the rate at which a condenser loads. Where that is happening, four-month servicing is the honest interval, not six. A filter clean every month also helps more here than the standard advice suggests.",
      },
      {
        title: "One unit carrying a double-volume room",
        body: "A single original unit in a two-storey-high living room will run flat out on hot afternoons and still miss the setpoint. This is a capacity problem, not a servicing problem, and no number of washes will close it.",
      },
      {
        title: "River-adjacent humidity in the low-lying rows",
        body: "Rows closest to the Klang river hold moisture longer into the morning, so units there start the day wet and stay wet. Drains need more frequent flushing and the coil biofilm returns faster than on higher ground.",
      },
    ],
    ms: [
      {
        title: "Habuk daripada kerja tanah bersebelahan",
        body: "Pembinaan aktif dalam satu kilometer kira-kira menggandakan kadar kondenser menerima beban. Di mana itu berlaku, servis empat bulan ialah selang yang jujur, bukan enam. Pembersihan penapis setiap bulan juga membantu lebih di sini daripada yang dicadangkan nasihat standard.",
      },
      {
        title: "Satu unit menanggung ruang tamu dua tingkat",
        body: "Satu unit asal dalam ruang tamu setinggi dua tingkat akan berjalan habis-habisan pada petang panas dan masih terlepas setpoint. Ini masalah kapasiti, bukan masalah servis, dan berapa kali pun dicuci ia tidak akan tertutup.",
      },
      {
        title: "Kelembapan tepi sungai di deretan tanah rendah",
        body: "Deretan paling dekat dengan Sungai Klang mengekalkan lembapan lebih lama sehingga pagi, jadi unit di situ memulakan hari dalam keadaan basah dan kekal basah. Saliran perlu dibilas lebih kerap dan biofilm gegelung kembali lebih cepat daripada di tanah tinggi.",
      },
    ],
    zh: [
      {
        title: "旁边土方工程带来的粉尘",
        body: "一公里内有在建工程，冷凝器积垢的速率大约翻倍。那种情况下，老实的间隔是四个月，不是六个月。每月清一次滤网，在这里也比标准建议更有用。",
      },
      {
        title: "一台机扛一个挑高客厅",
        body: "两层层高的客厅里那台原装机，炎热的下午会满负荷跑，却仍然到不了设定温度。这是匹数问题，不是保养问题 —— 洗多少次都补不上。",
      },
      {
        title: "低洼街段靠河的湿度",
        body: "最靠近巴生河的几排，湿气留到上午更久，所以那里的机器从早上开始就是湿的、并且一直湿着。排水要更勤地冲，盘管生物膜回来得也比地势高处更快。",
      },
    ],
  },
  access: {
    en: [
      "Gated precincts require guard-house registration and sometimes an owner-present rule",
      "Golf-course-fronting roads have event-day closures — we check before scheduling",
      "Construction-adjacent streets can be barricaded without notice; we confirm access the morning of the visit",
      "Shop-office rear access is via a shared service lane used by deliveries until mid-morning",
    ],
    ms: [
      "Precinct berpagar memerlukan pendaftaran rumah pengawal dan kadangkala peraturan pemilik hadir",
      "Jalan menghadap padang golf ditutup pada hari acara — kami memeriksa sebelum menjadualkan",
      "Jalan bersebelahan pembinaan boleh disekat tanpa notis; kami mengesahkan akses pada pagi lawatan",
      "Akses belakang kedai-pejabat melalui lorong servis kongsi yang digunakan penghantaran sehingga pertengahan pagi",
    ],
    zh: [
      "围篱小区要保安亭登记，有时还规定业主必须在家",
      "面朝高尔夫球场的道路在赛事日封闭 —— 排期前我们会先查",
      "紧邻工地的街道可能临时封路；上门当天早上我们会再确认一次",
      "店屋后门走共用服务巷，送货车辆用到上午中段",
    ],
  },
  nearby: ["shah-alam", "setia-alam", "klang", "puchong", "subang-jaya"],
  postcodes: ["40460"],
  faqs: {
    en: [
      {
        question: "Is a Kota Kemuning condo booking different from a landed house here?",
        answer: "Yes. The gated precincts and condominium blocks need guard registration, sometimes a JMB permit and lift protection, and most restrict work to weekday hours. A terrace on the older streets is booked directly and can often be done the same week. Tell us which type you are in when you message.",
      },
    ],
    ms: [
      {
        question: "Adakah tempahan kondominium di Kota Kemuning berbeza daripada rumah teres di sini?",
        answer: "Ya. Precinct berpagar dan blok kondominium memerlukan pendaftaran pengawal, kadang-kadang permit JMB dan perlindungan lif, dan kebanyakannya mengehadkan kerja pada hari bekerja. Teres di jalan lama ditempah terus dan selalunya boleh dibuat dalam minggu yang sama. Beritahu jenis kediaman anda semasa menghantar mesej.",
      },
    ],
    zh: [
      {
        question: "哥打哥文宁的公寓预约跟这里有地住宅不一样吗？",
        answer: "不一样。围篱小区与公寓楼要保安登记，有时要 JMB 许可和升降机保护，多数只准工作日施工。老街道上的排屋是直接预约，常常当周就能做。传讯息时告诉我们您属于哪一种。",
      },
    ],
  },
  confirmed: true,
};

export const portKlang: AreaContent = {
  slug: "port-klang",
  kind: "commercial",
  name: { en: "Port Klang", ms: "Pelabuhan Klang", zh: "巴生港" },
  region: { en: "Selangor", ms: "Selangor", zh: "雪兰莪" },
  parent: { en: "Klang", ms: "Klang", zh: "巴生" },
  headline: {
    en: "Air-Cond Service in Port Klang",
    ms: "Servis Aircond di Pelabuhan Klang",
    zh: "巴生港空调服务",
  },
  summary: {
    en: "Port air is salt air. Offices, godowns and canteens here corrode at a rate that surprises people who moved their equipment from Shah Alam.",
    ms: "Udara pelabuhan ialah udara masin. Pejabat, godam dan kantin di sini terkakis pada kadar yang mengejutkan mereka yang memindahkan peralatan dari Shah Alam.",
    zh: "港口的空气是咸的。这里的办公室、仓库和食堂腐蚀的速度，会让那些把设备从莎阿南搬过来的人吃惊。",
  },
  intro: {
    en: [
      "Port Klang is a working port, not a residential area, and the air-cond work reflects it. The buildings are godowns, container-yard offices, freight-forwarding premises, canteens serving shift workers, and the older shophouse rows along Jalan Tengku Kelana and the town centre. Cooling loads are high and the environment is aggressive.",
      "Salt is the defining factor. Within a couple of kilometres of the water, condenser fins pit and the painted casing on outdoor units blisters within a few years. Fan motor bearings fail before windings, and the failure is often diagnosed as an electrical fault because the symptom is a motor that hums and does not turn. Anyone servicing here should be able to tell the difference between a failed bearing and a failed capacitor in one visit.",
      "The second factor is dust from bulk cargo. Coal, cement, palm kernel and fertiliser all move through this port, and the fine fraction travels. A condenser on a yard-facing wall will clog with a grey paste that is not ordinary house dust and will not rinse out at domestic pressure. It needs a proper fin clean, and it needs it more often than a residential schedule would suggest.",
    ],
    ms: [
      "Pelabuhan Klang ialah pelabuhan yang beroperasi, bukan kawasan kediaman, dan kerja aircondnya mencerminkan itu. Bangunannya ialah godam, pejabat halaman kontena, premis penghantaran barang, kantin yang melayani pekerja syif, dan deretan rumah kedai lama sepanjang Jalan Tengku Kelana dan pusat bandar. Beban penyejukan tinggi dan persekitarannya agresif.",
      "Garam ialah faktor penentu. Dalam beberapa kilometer dari air, sirip kondenser berlubang dan selongsong bercat pada unit luaran melepuh dalam beberapa tahun. Bearing motor kipas gagal sebelum belitan, dan kegagalan itu sering didiagnosis sebagai kerosakan elektrik kerana gejalanya motor yang berdengung dan tidak berpusing. Sesiapa yang membuat servis di sini wajar dapat membezakan bearing yang gagal daripada kapasitor yang gagal dalam satu lawatan.",
      "Faktor kedua ialah habuk daripada kargo pukal. Arang batu, simen, isirung sawit dan baja semuanya bergerak melalui pelabuhan ini, dan pecahan halusnya terbang. Kondenser pada dinding menghadap halaman akan tersumbat dengan pes kelabu yang bukan habuk rumah biasa dan tidak akan larut pada tekanan domestik. Ia memerlukan pembersihan sirip yang betul, dan ia memerlukannya lebih kerap daripada yang dicadangkan jadual kediaman.",
    ],
    zh: [
      "巴生港是一个在运营的港口，不是住宅区，空调的活也反映了这一点。这里的建筑是仓库、堆场办公室、货运代理行、服务轮班工人的食堂，以及 Jalan Tengku Kelana 和镇中心沿线的老店屋。制冷负荷高，环境也凶。",
      "盐是决定性因素。离水几公里之内，室外机的冷凝器翅片点蚀，喷漆外壳几年就起泡。风扇电机轴承比绕组先坏，而这个失效常被当成电气故障诊断 —— 因为症状是电机嗡嗡响却不转。在这里做保养的人，应该能在一次上门里分清风扇轴承坏了、还是电容坏了。",
      "第二个因素是散货的粉尘。煤、水泥、棕仁和化肥都从这个港口进出，细的那部分会飞。面朝堆场一面墙上的冷凝器，会被一层灰浆糊住 —— 那不是家用灰尘，家用压力冲不掉。它要一次正经的翅片清洗，而且频率要比住宅排期高。",
    ],
  },
  buildings: {
    en: [
      "Container-yard and freight-forwarding offices with split systems facing the yard",
      "Godowns with office pods cooled by wall and cassette units",
      "Canteens and shift-worker facilities running cooling around the clock",
      "Heritage shophouses along Jalan Tengku Kelana with improvised installations",
      "Port-adjacent workshops and equipment rooms with high internal heat loads",
    ],
    ms: [
      "Pejabat halaman kontena dan penghantaran barang dengan sistem split menghadap halaman",
      "Godam dengan pod pejabat disejukkan oleh unit dinding dan cassette",
      "Kantin dan kemudahan pekerja syif yang menjalankan penyejukan sepanjang masa",
      "Rumah kedai warisan sepanjang Jalan Tengku Kelana dengan pemasangan improvisasi",
      "Bengkel dan bilik peralatan bersebelahan pelabuhan dengan beban haba dalaman tinggi",
    ],
    zh: [
      "堆场与货代办公室，分体机朝着堆场",
      "仓库里的办公隔间，用壁挂机与嵌入式机",
      "食堂与轮班工人设施，24 小时制冷",
      "Jalan Tengku Kelana 沿线的历史店屋，安装多为临时凑出",
      "港口旁的车间与设备房，内部热负荷很高",
    ],
  },
  localIssues: {
    en: [
      {
        title: "Salt corrosion reaching the fan motor first",
        body: "Coastal air attacks bearings before windings, so the unit hums and will not turn. That is regularly misdiagnosed as a board or capacitor fault. Replacing the motor with a standard part without protection just restarts the clock — a sealed or coated motor lasts several times longer here.",
      },
      {
        title: "Bulk-cargo dust that behaves like paste",
        body: "Cement, coal and fertiliser dust combines with condensate into a grey paste on the fins that domestic pressure cannot shift. It has to be cleaned with a fin cleaner and flushed from the inside out, and on yard-facing units the interval is months, not years.",
      },
      {
        title: "Shift-worker canteens with no maintenance owner",
        body: "Canteens and crew facilities are often operated by a contractor whose agreement does not mention air-cond servicing. The unit runs 24 hours and is serviced when it dies. A quarterly filter and drain visit on these units is the highest-return spend on the site.",
      },
    ],
    ms: [
      {
        title: "Kakisan garam menyerang motor kipas dahulu",
        body: "Udara pesisir menyerang bearing sebelum belitan, jadi unit berdengung dan tidak berpusing. Itu kerap disalahtafsir sebagai kerosakan papan atau kapasitor. Menggantikan motor dengan alat ganti standard tanpa perlindungan hanya memulakan semula jam — motor tertutup atau bersalut bertahan beberapa kali lebih lama di sini.",
      },
      {
        title: "Habuk kargo pukal yang berkelakuan seperti pes",
        body: "Habuk simen, arang batu dan baja bergabung dengan kondensat menjadi pes kelabu pada sirip yang tidak dapat ditanggalkan tekanan domestik. Ia perlu dibersihkan dengan pencuci sirip dan dibilas dari dalam ke luar, dan pada unit menghadap halaman selangnya bulan, bukan tahun.",
      },
      {
        title: "Kantin pekerja syif tanpa pemilik penyelenggaraan",
        body: "Kantin dan kemudahan kru sering dikendalikan kontraktor yang perjanjiannya tidak menyebut servis aircond. Unit berjalan 24 jam dan diservis apabila ia mati. Lawatan penapis dan saliran setiap suku tahun pada unit ini ialah perbelanjaan pulangan tertinggi di tapak.",
      },
    ],
    zh: [
      {
        title: "盐腐蚀先打到风扇电机",
        body: "海边空气先伤轴承再伤绕组，所以机器嗡嗡响却不转。这常被误判成板子或电容故障。换一个没做防护的标准电机，只是把时钟重新拨一遍 —— 在这里，密封或带涂层的电机能多撑好几倍时间。",
      },
      {
        title: "像浆糊一样的散货粉尘",
        body: "水泥、煤和化肥的粉尘跟冷凝水混成一层灰浆糊在翅片上，家用压力冲不掉。得用翅片清洗剂、从里往外冲；面朝堆场的机组，间隔是几个月，不是几年。",
      },
      {
        title: "没有保养责任人的轮班食堂",
        body: "食堂和员工设施往往由承包商经营，而合同里根本没提空调保养。机器 24 小时转，死了才修。对这类机组做一季度一次的滤网加排水上门，是整个场地上回报最高的一笔钱。",
      },
    ],
  },
  access: {
    en: [
      "Port-area sites require a permit-to-work, safety induction and often PPE beyond the norm",
      "Godown and yard offices are accessed through a gatehouse — visitor names in advance",
      "Shift patterns mean a site contact may change between booking and arrival; we reconfirm",
      "Salt-exposed work is scheduled in the dry part of the day where possible",
    ],
    ms: [
      "Lokasi kawasan pelabuhan memerlukan permit kerja, induksi keselamatan dan selalunya PPE melebihi kebiasaan",
      "Pejabat godam dan halaman diakses melalui rumah pintu — nama pelawat lebih awal",
      "Corak syif bermakna kenalan tapak mungkin berubah antara tempahan dan ketibaan; kami mengesahkan semula",
      "Kerja terdedah garam dijadualkan pada bahagian hari yang kering jika boleh",
    ],
    zh: [
      "港区场地需要作业许可、安全培训，往往还要超常规的劳保装备",
      "仓库和堆场办公室经门岗进出 —— 访客姓名要提前报",
      "轮班制意味着预约时和到场时的现场联系人可能不是同一个人；我们会再确认",
      "暴露在盐雾里的工程，尽量排在一天中干燥的时段",
    ],
  },
  nearby: ["klang", "shah-alam", "setia-alam", "banting", "kuala-selangor"],
  postcodes: ["42000", "42007"],
  confirmed: true,
  faqs: {
    en: [
      {
        question: "Outdoor units here rust within a couple of years. What actually helps?",
        answer: "Coil care and timing, not more frequent servicing. Salt attacks the aluminium fins and the fan guard, so rinsing the condenser every three to four months and keeping the unit off wet ground extends life far more than any additive or spray.",
      },
      {
        question: "Do you cover godowns and canteens, or only homes?",
        answer: "Godowns, canteens, offices and workshops — wall-mounted units and ceiling cassettes, priced per unit by capacity. Ducted and concealed systems are not work we take. Pricing is per unit by capacity, and we schedule around shift changes so a crew is not cooling a room nobody is in.",
      },
    ],
    ms: [
      {
        question: "Unit luar di sini berkarat dalam beberapa tahun. Apa yang benar-benar membantu?",
        answer: "Penjagaan gegelung dan jadualnya, bukan servis lebih kerap. Garam menyerang sirip aluminium dan pelindung kipas, jadi membilas kondenser setiap tiga hingga empat bulan dan memastikan unit tidak duduk di tanah basah memanjangkan hayat jauh lebih baik daripada apa-apa bahan tambahan.",
      },
      {
        question: "Adakah anda meliputi gudang dan kantin, atau rumah sahaja?",
        answer: "Gudang, kantin, pejabat dan bengkel — unit dinding dan cassette siling, dihargakan seunit mengikut kapasiti. Sistem ducted dan tersorok bukan kerja yang kami ambil. Harga seunit mengikut kapasiti, dan kami jadualkan mengikut pertukaran syif supaya krew tidak menyejukkan bilik yang tiada orang.",
      },
    ],
    zh: [
      {
        question: "这里的室外机两三年就锈，真正有用的是什么？",
        answer: "是对盘管的照顾和频率，而不是更勤的「保养」。盐分会侵蚀铝翅片和风扇网罩，所以每三到四个月冲洗一次冷凝器、别让机器泡在湿地面上，比任何添加剂都更能延长寿命。",
      },
      {
        question: "你们做货仓和食堂，还是只做住家？",
        answer: "货仓、食堂、办公室和工场都做 —— 壁挂机和天花机，按匹数单台报价。风管机与隐藏式系统不是我们接的活。我们配合换班时间安排，避免为一间没人的房间开着冷气施工。",
      },
    ],
  },
};
