import type { AreaContent } from "@/lib/content/types";

/**
 * Selangor expansion, batch one: the Petaling and Shah Alam districts that
 * sit inside the Klang Valley footprint the owner confirmed.
 */

export const kelanaJaya: AreaContent = {
  slug: "kelana-jaya",
  kind: "subtown",
  name: { en: "Kelana Jaya", ms: "Kelana Jaya", zh: "格拉那再也" },
  region: { en: "Selangor", ms: "Selangor", zh: "雪兰莪" },
  parent: { en: "Petaling", ms: "Petaling", zh: "八打灵" },
  headline: {
    en: "Air-Cond Service in Kelana Jaya",
    ms: "Servis Aircond di Kelana Jaya",
    zh: "格拉那再也空调服务",
  },
  summary: {
    en: "Offices, a stadium, a lake and a wall of 1990s condominiums — one of the few places in Petaling where a weekday office booking and a weekend home booking are both normal.",
    ms: "Pejabat, stadium, tasik dan deretan kondominium 1990-an — antara tempat di Petaling di mana tempahan pejabat hari bekerja dan tempahan rumah hujung minggu kedua-duanya normal.",
    zh: "办公室、体育场、湖，还有一整排 1990 年代公寓 —— 八打灵少数同时常做工作日办公单与周末住宅单的地方。",
  },
  intro: {
    en: [
      "Kelana Jaya developed around a lake and a business park, and the two halves still set the rhythm. The SS4 to SS7 streets are 1980s and 1990s housing, mostly terraces and low-rise apartments. The commercial spine along the LRT line is offices, showrooms and food, with a stadium at one end that fills the roads on event nights.",
      "The condominiums are the interesting part technically. Most were built between 1994 and 2005, which means the original pipework is now thirty years old and the outdoor units sit on ledges designed for a smaller machine. We are regularly called to a leak that turns out to be a joint inside a wall that nobody has opened since handover.",
      "Office work here has its own constraint: the buildings run on a single chiller or split system for the whole floor, and nobody wants to be the tenant who lost cooling at 2pm. We work floor by floor, keep the rest live, and schedule the noisy parts before eight.",
    ],
    ms: [
      "Kelana Jaya berkembang di sekitar tasik dan taman perniagaan, dan kedua-dua bahagian itu masih menetapkan rentaknya. Jalan SS4 hingga SS7 ialah perumahan 1980-an dan 1990-an, kebanyakannya teres dan apartmen rendah. Tulang belakang komersial di sepanjang laluan LRT ialah pejabat, bilik pameran dan makanan, dengan stadium di satu hujung yang memenuhi jalan pada malam acara.",
      "Kondominiumnya ialah bahagian menarik dari segi teknikal. Kebanyakannya dibina antara 1994 dan 2005, bermakna paip asalnya kini berusia tiga puluh tahun dan unit luar berada di birai yang direka untuk mesin lebih kecil. Kami kerap dipanggil kerana kebocoran yang ternyata sambungan di dalam dinding yang tidak pernah dibuka sejak serahan.",
      "Kerja pejabat di sini mempunyai kekangannya sendiri: bangunan beroperasi dengan satu ciller atau sistem split untuk seluruh tingkat, dan tiada penyewa mahu menjadi orang yang kehilangan penyejukan pada pukul dua petang. Kami bekerja tingkat demi tingkat, biarkan yang lain berjalan, dan jadualkan bahagian berbunyi sebelum pukul lapan.",
    ],
    zh: [
      "格拉那再也围绕一个湖和一个商业园区发展起来，这两半至今还在决定节奏。SS4 到 SS7 是 1980、90 年代的住宅，以排屋和低层公寓为主。轻轨沿线的商业主轴是办公室、展示厅和餐饮，一端还有体育场，有赛事的晚上道路全满。",
      "公寓在技术上最有意思。多数建于 1994 到 2005 年，也就是说原来的管路已经三十年，室外机所在的平台当初是按更小的机器设计的。我们经常来处理漏水，最后发现是交屋以来从没打开过的那堵墙里的接头。",
      "这里的办公活有自己的限制：整层靠一台冷水机或一套分体系统运转，没有租户想成为下午两点没冷气的那一个。我们一层一层做，其余照常运行，吵的部分排在八点前。",
    ],
  },
  buildings: {
    en: [
      "1990s condominium towers with single ledges per unit",
      "Terraces and low-rise apartments in the SS4 to SS7 streets",
      "Office floors and showrooms along the LRT spine",
      "Shop-lots around the stadium with F&B on the ground floor",
      "A newer serviced residence belt on the former industrial plots",
    ],
    ms: [
      "Menara kondominium 1990-an dengan satu birai per unit",
      "Teres dan apartmen rendah di jalan SS4 hingga SS7",
      "Tingkat pejabat dan bilik pameran di sepanjang laluan LRT",
      "Lot kedai di sekitar stadium dengan F&B di tingkat bawah",
      "Jalur kediaman berperkhidmatan baharu di bekas plot perindustrian",
    ],
    zh: [
      "1990 年代公寓高楼，每户一条平台",
      "SS4 至 SS7 街道的排屋与低层公寓",
      "轻轨沿线的办公楼层与展示厅",
      "体育场周边店屋，地面层是餐饮",
      "旧工业地块上新建的服务式住宅带",
    ],
  },
  localIssues: {
    en: [
      {
        title: "Thirty-year-old joints inside walls",
        body: "The original pipework in these blocks was brazed and buried, and the first failures are appearing now. A leak shows as a damp patch two floors from the source, so the diagnostic work costs more than the repair. We pressure-test before opening anything.",
      },
      {
        title: "Ledges built for a smaller condenser",
        body: "When a 1.0 HP was replaced with a 1.5 HP, the new machine often overhangs the ledge it sits on. Vibration then travels into the slab and the neighbour hears it at night. Anti-vibration pads help; a proper frame helps more.",
      },
      {
        title: "Office floors that cannot lose cooling",
        body: "A single floor here can hold forty staff, and losing the system for a day is not an option. The trade-off is that the work runs in stages, which costs more in visits than in labour. We quote it as staged rather than pretending it is one stop.",
      },
    ],
    ms: [
      {
        title: "Sambungan berusia tiga puluh tahun dalam dinding",
        body: "Paip asal dalam blok ini dipateri dan ditanam, dan kegagalan pertama kini muncul. Kebocoran kelihatan sebagai tampalan lembap dua tingkat dari sumber, jadi kerja diagnostik lebih mahal daripada pembaikan. Kami menguji tekanan sebelum membuka apa-apa.",
      },
      {
        title: "Birai dibina untuk kondenser lebih kecil",
        body: "Apabila 1.0 HP diganti dengan 1.5 HP, mesin baharu sering terjulur keluar dari birai. Getaran kemudian merebak ke papak dan jiran mendengarnya pada malam hari. Pad anti-getaran membantu; rangka yang betul membantu lebih.",
      },
      {
        title: "Tingkat pejabat yang tidak boleh kehilangan penyejukan",
        body: "Satu tingkat di sini boleh memuatkan empat puluh kakitangan, dan kehilangan sistem sehari bukan pilihan. Keseimbangannya ialah kerja berperingkat, yang lebih mahal dari segi lawatan daripada buruh. Kami menyebutnya sebagai berperingkat dan bukan berpura-pura satu persinggahan.",
      },
    ],
    zh: [
      {
        title: "墙里三十年的接头",
        body: "这些楼栋原来的管路是钎焊后埋进去的，第一批失效现在开始出现。漏水表现为离源头两层远的湿痕，所以查漏的成本比修补还高。我们会先打压测试，再决定拆哪里。",
      },
      {
        title: "按更小冷凝器做的平台",
        body: "1.0 HP 换成 1.5 HP 之后，新机常常悬在平台外面。振动传进楼板，夜里邻居就听见了。减震垫有用；做正确的支架更有用。",
      },
      {
        title: "不能停冷气的办公楼层",
        body: "这里一层楼可以坐四十个人，停一天系统不是选项。代价是工程要分段做，花在跑趟上的钱比工钱多。我们照实报分段价，不会假装一趟就能完成。",
      },
    ],
  },
  access: {
    en: [
      "Office towers need a work permit, an insurance certificate and a named technician a day ahead; loading bay access is usually limited to a two-hour window.",
      "Condominiums here enforce weekday hours and require lift protection for anything carried above the third floor.",
      "Stadium event nights close the surrounding roads; avoid booking a Kelana Jaya tower for those evenings.",
      "Some older blocks have no visitor parking at all — tell us and we will arrive with a plan rather than circling.",
    ],
    ms: [
      "Menara pejabat memerlukan permit kerja, sijil insurans dan nama juruteknik sehari lebih awal; akses ruang memuat biasanya terhad kepada tetingkap dua jam.",
      "Kondominium di sini menguatkuasakan waktu hari bekerja dan memerlukan perlindungan lif untuk apa-apa yang dibawa melebihi tingkat tiga.",
      "Malam acara stadium menutup jalan sekitar; elakkan menempah menara Kelana Jaya pada malam itu.",
      "Sesetengah blok lama langsung tiada parkir pelawat — beritahu kami dan kami akan datang dengan rancangan dan bukan berpusing.",
    ],
    zh: [
      "办公大楼要工作许可、保险证明与提前一天的技师名单；上落货位通常只有两小时的窗口。",
      "这里的公寓限工作日施工，三楼以上要搬运的话还得做升降机保护。",
      "体育场赛事晚上周边道路封闭；别把格拉那再也的高楼约在那样的夜晚。",
      "有些老楼完全没有访客车位 —— 讲一声，我们会先想好方案，而不是绕着圈找位。",
    ],
  },
  faqs: {
    en: [
      {
        question: "A stain appeared two floors below my Kelana Jaya unit. Could it still be mine?",
        answer:
          "It could. In these blocks the condensate drain runs inside a common service duct, and a joint can fail a floor or two away from where the water finally shows. We pressure-test the drain run and trace it before opening ceilings, so the repair happens at the real leak rather than at the stain.",
      },
      {
        question: "Can office floors here be serviced without shutting the system down?",
        answer:
          "Yes, in stages. We isolate one indoor unit or one zone at a time so the rest of the floor keeps cooling, which means the visit takes longer than a single shutdown would. For a floor of forty staff that trade is usually the right one, and we quote it as staged work.",
      },
    ],
    ms: [
      {
        question: "Tampalan muncul dua tingkat di bawah unit saya di Kelana Jaya. Mungkinkah masih dari unit saya?",
        answer:
          "Mungkin. Dalam blok ini saliran kondensat berjalan di dalam duit servis kongsi, dan sambungan boleh gagal satu atau dua tingkat dari tempat air akhirnya kelihatan. Kami menguji tekanan laluan saliran dan mengesannya sebelum membuka siling, supaya pembaikan berlaku pada kebocoran sebenar dan bukan pada tampalan.",
      },
      {
        question: "Bolehkah tingkat pejabat di sini diservis tanpa mematikan sistem?",
        answer:
          "Boleh, secara berperingkat. Kami mengasingkan satu unit dalaman atau satu zon pada satu masa supaya seluruh tingkat masih menyejuk, bermakna lawatan lebih panjang daripada penutupan sekali gus. Bagi tingkat dengan empat puluh kakitangan, pertukaran itu biasanya betul, dan kami menyebutnya sebagai kerja berperingkat.",
      },
    ],
    zh: [
      {
        question: "水渍出现在我格拉那再也单位下面两层，还可能是我这台吗？",
        answer:
          "有可能。这些楼栋的冷凝水走在共用管井里，接头可能在离出水点一两层远的地方失效。我们会先打压测整条排水并追踪走向，再决定开哪里，让修补发生在真正的漏点上，而不是水渍那里。",
      },
      {
        question: "这里的办公楼层可以不停系统做保养吗？",
        answer:
          "可以，分段做。我们一次隔离一台室内机或一个分区，其余楼层照常降温，代价是这趟比一次停机更久。对四十人的整层来说，这个取舍通常是对的，我们也会照分段工程来报价。",
      },
    ],
  },
  nearby: ["petaling-jaya", "ara-damansara", "ss15-subang-jaya", "damansara", "subang-jaya"],
  postcodes: ["47300", "47301"],
  confirmed: true,
};

export const araDamansara: AreaContent = {
  slug: "ara-damansara",
  kind: "subtown",
  name: { en: "Ara Damansara", ms: "Ara Damansara", zh: "阿拉白沙罗" },
  region: { en: "Selangor", ms: "Selangor", zh: "雪兰莪" },
  parent: { en: "Petaling", ms: "Petaling", zh: "八打灵" },
  headline: {
    en: "Air-Cond Service in Ara Damansara",
    ms: "Servis Aircond di Ara Damansara",
    zh: "阿拉白沙罗空调服务",
  },
  summary: {
    en: "A township built on a former airport, so almost every building is under twenty years old and the complaints are handover complaints, not wear.",
    ms: "Bandar yang dibina di atas bekas lapangan terbang, jadi hampir setiap bangunan berusia bawah dua puluh tahun dan aduannya aduan serahan, bukan kehausan.",
    zh: "建在旧机场上的城镇，几乎每栋楼都不到二十年，所以投诉多是交屋问题，而不是磨损。",
  },
  intro: {
    en: [
      "Ara Damansara was laid out on the old Subang airport land and sold as a self-contained township: offices, a mall, low-rise apartments and a few terraces, all within a few minutes of each other. The oldest buildings are from the early 2000s, which makes the whole place a useful test of how a development ages when the pipework is still young.",
      "What ages first here is not the copper. It is the drain. Condensate pipes running through service shafts and behind bathroom walls were installed quickly during the boom, and the first joint failures show up at year twelve rather than year twenty-five. A leak in a service shaft can travel two floors before anyone sees it.",
      "The office parks add a second pattern: units that were sized for an empty floor and then filled with staff. A suite designed for cooling at 60 people working alone becomes marginal when it holds 90 at desks with monitors. We measure the room rather than the nameplate, and say when the honest answer is additional capacity.",
    ],
    ms: [
      "Ara Damansara dirancang di atas tanah bekas lapangan terbang Subang dan dijual sebagai bandar tersendiri: pejabat, pusat beli-belah, apartmen rendah dan beberapa teres, semuanya dalam beberapa minit antara satu sama lain. Bangunan tertua dari awal 2000-an, menjadikan seluruh kawasan ujian berguna tentang bagaimana pembangunan menua apabila paipnya masih muda.",
      "Yang menua dahulu di sini bukan tembaga. Ia saliran. Paip kondensat yang berjalan melalui syaf servis dan di belakang dinding bilik air dipasang dengan cepat semasa tempoh pesat, dan kegagalan sambungan pertama muncul pada tahun kedua belas dan bukan kedua puluh lima. Kebocoran dalam syaf servis boleh bergerak dua tingkat sebelum sesiapa melihatnya.",
      "Taman pejabat menambah corak kedua: unit yang disaiz untuk lantai kosong kemudian dipenuhi kakitangan. Suite yang direka untuk 60 orang bekerja bersendirian menjadi marginal apabila memuatkan 90 orang di meja dengan monitor. Kami mengukur bilik dan bukan plat nama, dan menyatakan apabila jawapan jujur ialah kapasiti tambahan.",
    ],
    zh: [
      "阿拉白沙罗建在旧梳邦机场的地上，当年是当自给自足的城镇卖的：办公楼、商场、低层公寓和少数排屋，彼此几分钟路程。最老的楼是 2000 年代初的，所以整个区正好用来观察管路还年轻的时候，一个开发项目是怎么老化的。",
      "这里先老的不是铜管，是排水。发展高峰时快速安装的冷凝水管走管井、藏在浴室墙后，第一批接头失效出现在第十二年，而不是第二十五年。管井里的漏水可以走两层楼才被人发现。",
      "办公园区还有第二种模式：机组按空楼层配，后来被员工填满。原本按 60 人独自办公设计的套间，坐了 90 个人、每人一台显示器之后就很勉强。我们量房间，不看铭牌，也会直说真正的答案是不是加大容量。",
    ],
  },
  buildings: {
    en: [
      "Mid-rise apartments from the 2000 to 2015 build-out, mostly two and three bedrooms",
      "Office suites in the business parks, let floor by floor to single tenants",
      "A small number of terraces and cluster homes on the older plots",
      "Shop-lots at the mall perimeter with clinics and cafés",
      "Serviced residences with concealed fan coils and single outdoor ledges",
    ],
    ms: [
      "Apartmen sederhana tinggi dari pembinaan 2000 hingga 2015, kebanyakannya dua dan tiga bilik",
      "Suit pejabat di taman perniagaan, disewakan tingkat demi tingkat kepada penyewa tunggal",
      "Sejumlah kecil teres dan rumah kluster di plot lama",
      "Lot kedai di perimeter pusat beli-belah dengan klinik dan kafe",
      "Kediaman berperkhidmatan dengan gegelung kipas tersembunyi dan birai luar tunggal",
    ],
    zh: [
      "2000 至 2015 年建成的中层公寓，多为两房三房",
      "商业园区的办公套间，按层整租给单一租户",
      "老地块上少量排屋与围篱式住宅",
      "商场外围店屋，诊所与咖啡馆",
      "风机盘管隐藏、单条室外机平台的服务式住宅",
    ],
  },
  localIssues: {
    en: [
      {
        title: "Drain joints failing at year twelve",
        body: "These are not old pipes, they are fast ones. Glue joints made in a hurry during the boom start to weep at around the twelve-year mark, and because the pipe is inside a shaft the first sign is a damp patch in a corridor or a neighbour's wardrobe. Testing the run costs less than opening a wall twice.",
      },
      {
        title: "Open-plan offices that outgrew their units",
        body: "A suite designed for 60 desks now holds 90, and the same units are expected to cope. The room is warmest at 3pm, which is exactly when people complain. Additional capacity or rebalancing ducts is the real fix; a bigger gas charge is not.",
      },
      {
        title: "Outdoor units on louvred ledges",
        body: "The standard detail here hides the condenser behind a screen, which looks good and starves the coil. Cleaning the coil restores some capacity; the permanent fix needs the louvre modified or the unit moved, and that needs management approval.",
      },
    ],
    ms: [
      {
        title: "Sambungan saliran gagal pada tahun kedua belas",
        body: "Ini bukan paip lama, tetapi paip cepat. Sambungan gam yang dibuat tergesa-gesa semasa tempoh pesat mula meresap sekitar tanda dua belas tahun, dan kerana paip berada dalam syaf, tanda pertama ialah tampalan lembap di koridor atau almari jiran. Menguji laluan lebih murah daripada membuka dinding dua kali.",
      },
      {
        title: "Pejabat pelan terbuka yang melebihi unitnya",
        body: "Suite yang direka untuk 60 meja kini memuatkan 90, dan unit yang sama dijangka mampu. Bilik paling panas pada pukul tiga petang, tepat ketika orang mengadu. Kapasiti tambahan atau pengimbangan semula duct ialah penyelesaian sebenar; cas gas lebih banyak bukan.",
      },
      {
        title: "Unit luar pada birai berlouvre",
        body: "Butiran standard di sini menyembunyikan kondenser di belakang skrin, yang kelihatan baik dan melaparkan gegelung. Mencuci gegelung memulihkan sebahagian kapasiti; penyelesaian kekal memerlukan louvre diubah suai atau unit dipindahkan, dan itu memerlukan kelulusan pengurusan.",
      },
    ],
    zh: [
      {
        title: "第十二年失效的排水接头",
        body: "这些不是老管，是赶工的管。高峰期为赶进度上的胶接，大约十二年开始渗水；因为管走在管井里，第一个征兆是走廊或邻居衣橱的湿痕。先测整条排水，比开两次墙便宜。",
      },
      {
        title: "被塞满的开放式办公室",
        body: "原本按 60 个工位设计的套间现在坐 90 人，还是同一批机组在撑。房间下午三点最热，也正是抱怨最多的时候。真正的解法是加容量或重新平衡风管，不是多加雪种。",
      },
      {
        title: "藏在百叶里的室外机",
        body: "这里的标准做法是把冷凝器藏在格栅后面，好看，但让盘管缺风。清洗盘管能拿回一点冷量；要彻底解决，得改格栅或移位，而这需要管理处批准。",
      },
    ],
  },
  access: {
    en: [
      "Business-park suites need a permit and a nominated contact; the lift lobby is often locked outside office hours, so anything after 6pm must be arranged in advance.",
      "Residential towers require a technician list a day ahead and restrict work to weekdays 9am to 5pm.",
      "Basement parking has a height limit of about 2.1 metres on most blocks — tell us if your unit needs a long ladder.",
      "Louvre panels on the facade cannot be removed without written approval; we ask for it as part of the booking.",
    ],
    ms: [
      "Suit taman perniagaan memerlukan permit dan kenalan yang dicalonkan; lobi lif sering berkunci di luar waktu pejabat, jadi apa-apa selepas 6 petang mesti diatur lebih awal.",
      "Menara kediaman memerlukan senarai juruteknik sehari lebih awal dan mengehadkan kerja pada hari bekerja 9 pagi hingga 5 petang.",
      "Parkir bawah tanah mempunyai had ketinggian kira-kira 2.1 meter pada kebanyakan blok — beritahu jika unit anda memerlukan tangga panjang.",
      "Panel louvre pada fasad tidak boleh ditanggalkan tanpa kelulusan bertulis; kami memintanya sebagai sebahagian tempahan.",
    ],
    zh: [
      "商业园区套间要许可和指定联系人；办公时间外电梯厅常常上锁，所以六点后的安排要事先谈好。",
      "住宅高楼要提前一天的技师名单，施工只限工作日 9 点到 5 点。",
      "多数楼栋地下停车场限高约 2.1 米 —— 需要长梯子的话请先讲。",
      "外墙百叶面板不能没批文就拆；我们在预约阶段就一并申请。",
    ],
  },
  faqs: {
    en: [
      {
        question: "My office suite in Ara Damansara is warm by mid-afternoon. Do I need more units?",
        answer:
          "Not always. The first thing to check is whether the units are clean and whether the return air is short-circuiting, because those two faults produce exactly the same complaint as undersized equipment. If the room genuinely holds more people than it was designed for, we say so and quote additional capacity separately.",
      },
      {
        question: "How can a drain leak appear two floors away from the unit?",
        answer:
          "Because the condensate pipe runs inside a service shaft that serves several floors, and water follows the shaft rather than the pipe route you expect. That is why we test the whole run under load before opening anything, and why the first visit may be diagnostic rather than a repair.",
      },
    ],
    ms: [
      {
        question: "Suit pejabat saya di Ara Damansara panas menjelang petang. Perlukah lebih banyak unit?",
        answer:
          "Tidak semestinya. Perkara pertama diperiksa ialah sama ada unit bersih dan sama ada udara balik memintas, kerana dua kerosakan itu menghasilkan aduan yang sama seperti peralatan kurang saiz. Jika bilik memang memuatkan lebih ramai daripada reka bentuknya, kami beritahu dan sebut harga kapasiti tambahan secara berasingan.",
      },
      {
        question: "Bagaimana kebocoran saliran muncul dua tingkat dari unit?",
        answer:
          "Kerana paip kondensat berjalan dalam syaf servis yang melayani beberapa tingkat, dan air mengikut syaf dan bukan laluan paip yang anda jangkakan. Itulah sebabnya kami menguji seluruh laluan di bawah beban sebelum membuka apa-apa, dan sebabnya lawatan pertama mungkin bersifat diagnostik.",
      },
    ],
    zh: [
      {
        question: "我的阿拉白沙罗办公套间下午就闷热，需要加机组吗？",
        answer:
          "不一定。第一件要查的是机组干不干净、回风有没有短路，因为这两个毛病产生的投诉和「设备不够大」一模一样。如果房间确实比当初设计时容纳更多人，我们会直说，并另外报加容量的价。",
      },
      {
        question: "排水漏水怎么会出现在离机组两层远的地方？",
        answer:
          "因为冷凝水管走在服务几层的管井里，水会顺着管井走，而不是照您以为的管路走。这就是我们开任何东西之前，先在负荷下测整条管路的原因，也是第一趟可能只是查漏、不是动工的原因。",
      },
    ],
  },
  nearby: ["kelana-jaya", "petaling-jaya", "subang-jaya", "ss15-subang-jaya", "damansara"],
  postcodes: ["47301"],
  confirmed: true,
};

export const bandarSriDamansara: AreaContent = {
  slug: "bandar-sri-damansara",
  kind: "town",
  name: { en: "Bandar Sri Damansara", ms: "Bandar Sri Damansara", zh: "斯里白沙罗镇" },
  region: { en: "Selangor", ms: "Selangor", zh: "雪兰莪" },
  parent: { en: "Petaling", ms: "Petaling", zh: "八打灵" },
  headline: {
    en: "Air-Cond Service in Bandar Sri Damansara",
    ms: "Servis Aircond di Bandar Sri Damansara",
    zh: "斯里白沙罗镇空调服务",
  },
  summary: {
    en: "Terrace streets on rolling ground built through the 1990s, with shop rows that serve them and a hill that decides how long every visit takes.",
    ms: "Jalan teres di tanah beralun yang dibangunkan sepanjang 1990-an, dengan deretan kedai yang melayaninya dan bukit yang menentukan tempoh setiap lawatan.",
    zh: "1990 年代在起伏地形上建起来的排屋街区，服务这些住家的店屋排，以及一座决定每趟要花多久的小山。",
  },
  intro: {
    en: [
      "Bandar Sri Damansara was built out through the 1990s on ground that rises and falls, so the streets are rarely flat and the houses rarely sit at the same level as their neighbours. That matters for air-conditioning in a way that is easy to miss: an outdoor unit on a slope-facing wall gets more sun and less airflow than the same unit two doors down.",
      "The housing stock is uniform in age and varied in alteration. Almost every terrace has had a kitchen extension, a porch roof or an extra room added at some point, and the air-conditioning followed the extension rather than the other way round. Pipe runs frequently cross a room that did not exist in 1995.",
      "The shop rows along the main road carry the usual mix of restaurants, clinics and tuition centres. Those units work harder than the houses, and a grease-laden coil on a first floor above a kitchen is the single most common commercial job here. We quote it as an overhaul, not a wash, when the coil has gone that far.",
    ],
    ms: [
      "Bandar Sri Damansara dibangunkan sepanjang 1990-an di tanah yang naik turun, jadi jalannya jarang rata dan rumahnya jarang berada pada aras sama dengan jiran. Itu penting untuk penghawa dingin dengan cara yang mudah terlepas pandang: unit luar pada dinding menghadap cerun mendapat lebih banyak matahari dan kurang aliran udara berbanding unit yang sama dua pintu jauhnya.",
      "Stok perumahannya seragam dari segi usia dan pelbagai dari segi ubah suai. Hampir setiap teres pernah mendapat sambungan dapur, bumbung serambi atau bilik tambahan, dan penghawa dingin mengikut sambungan itu dan bukan sebaliknya. Laluan paip kerap melintasi bilik yang tidak wujud pada 1995.",
      "Deretan kedai di sepanjang jalan utama membawa campuran biasa restoran, klinik dan pusat tuisyen. Unit itu bekerja lebih keras daripada rumah, dan gegelung berminyak di tingkat satu di atas dapur ialah kerja komersial paling biasa di sini. Kami menyebutnya overhaul, bukan cucian, apabila gegelung sudah sampai ke tahap itu.",
    ],
    zh: [
      "斯里白沙罗镇在 1990 年代沿着起伏的地形建起来，所以街道很少是平的，房子也很少与邻居在同一高度。这对冷气的影响很容易被忽略：装在朝坡那面墙上的室外机，比隔两户的同款机晒得多、进风少。",
      "这里的房子年代一致，改动却各不相同。几乎每间排屋都曾经加过厨房扩建、门廊顶或一间房，冷气是跟着扩建走的，不是反过来。管路线经常穿过一间 1995 年还不存在的房间。",
      "大路旁的店屋是常见的餐厅、诊所与补习中心组合。这些机组比住家辛苦，一楼厨房上方的油腻盘管是这里最常见的商业工程。盘管到了那个程度，我们照大修报价，不叫清洗。",
    ],
  },
  buildings: {
    en: [
      "1990s terraces, most with a kitchen extension and a second or third unit",
      "Shop rows along the main road with F&B, clinics and tuition centres",
      "Low-rise apartments on the higher streets with communal corridors",
      "Semi-detached houses with long pipe runs to a rear condenser",
      "A few newer low-rise blocks filling in the remaining plots",
    ],
    ms: [
      "Teres 1990-an, kebanyakannya dengan sambungan dapur dan unit kedua atau ketiga",
      "Deretan kedai di sepanjang jalan utama dengan F&B, klinik dan pusat tuisyen",
      "Apartmen rendah di jalan lebih tinggi dengan koridor komunal",
      "Rumah sesebuah dengan laluan paip panjang ke kondenser belakang",
      "Beberapa blok rendah baharu mengisi plot yang tinggal",
    ],
    zh: [
      "1990 年代排屋，多数加了厨房扩建与第二、第三台机",
      "大路旁店屋排，餐饮、诊所与补习中心",
      "地势较高街道上的低层公寓，共用走廊",
      "半独立屋，管路长到后方冷凝器",
      "填补剩余地块的几栋新低层楼",
    ],
  },
  localIssues: {
    en: [
      {
        title: "Extensions that moved the unit but not the pipe",
        body: "A new kitchen takes the wall the old unit hung on, so the unit moves and the pipe is extended rather than replaced. Two extra joints in a hot roof void is where the leak starts. When we see a pipe that has been joined three times, we say so before it fails.",
      },
      {
        title: "Slope-facing walls with full afternoon sun",
        body: "The same unit will perform differently at the top of the street and the bottom. A west-facing condenser with no shade loses capacity every afternoon, and the fix is often a simple sunshade or a repositioned bracket, not a bigger machine.",
      },
      {
        title: "Grease on a first-floor shop unit",
        body: "A restaurant below and an office above is the standard arrangement here. That office unit is breathing cooking vapour daily, and a wash every year is maintenance, not a repair. Skipping it turns a RM 160 job into a RM 380 overhaul.",
      },
    ],
    ms: [
      {
        title: "Sambungan yang mengalihkan unit tetapi bukan paip",
        body: "Dapur baharu mengambil dinding tempat unit lama tergantung, jadi unit dialihkan dan paip disambung dan bukan diganti. Dua sambungan tambahan dalam ruang bumbung panas ialah tempat kebocoran bermula. Apabila kami melihat paip yang telah disambung tiga kali, kami beritahu sebelum ia gagal.",
      },
      {
        title: "Dinding menghadap cerun dengan matahari petang penuh",
        body: "Unit yang sama akan berprestasi berbeza di hujung atas dan hujung bawah jalan. Kondenser menghadap barat tanpa teduhan kehilangan kapasiti setiap petang, dan penyelesaiannya sering penutup matahari mudah atau pendakap yang dialihkan, bukan mesin lebih besar.",
      },
      {
        title: "Minyak pada unit kedai tingkat satu",
        body: "Restoran di bawah dan pejabat di atas ialah susunan biasa di sini. Unit pejabat itu menghirup wap masakan setiap hari, dan cucian tahunan ialah penyelenggaraan, bukan pembaikan. Melangkaunya menukar kerja RM 160 kepada overhaul RM 380.",
      },
    ],
    zh: [
      {
        title: "扩建动了机组却没换管",
        body: "新厨房用掉了原来挂机的那面墙，于是机组移位、管跟着接长而不是换新。热屋顶里多出来的两个接头就是漏水的起点。看到一条接过三次的管，我们会在它出事前讲。",
      },
      {
        title: "朝坡墙面、整个下午西晒",
        body: "同一条街的上段和下段，同一台机表现就不一样。朝西、没有遮荫的冷凝器每个下午都掉冷量，解法常常只是加遮阳或改支架位置，不是换更大的机器。",
      },
      {
        title: "一楼店屋的油垢",
        body: "楼下餐厅、楼上办公室，是这里的标准组合。楼上那台机天天吸油烟，每年清洗属于保养，不是修理。跳过它，RM 160 的活就变成 RM 380 的大修。",
      },
    ],
  },
  access: {
    en: [
      "Streets are on a slope with limited turning space; vans stop on the road, so allow a few minutes for parking on every visit.",
      "Shop rows have rear service lanes shared with restaurants — we carry equipment in rather than block a loading bay at lunch.",
      "Terraces with gate locks need someone home or a key arrangement confirmed the day before.",
      "Low-rise apartments here have no lift; a third-floor unit is carried up and the slot reflects it.",
    ],
    ms: [
      "Jalan berada di cerun dengan ruang pusing terhad; van berhenti di jalan, jadi sediakan beberapa minit untuk parkir setiap lawatan.",
      "Deretan kedai mempunyai lorong servis belakang yang dikongsi dengan restoran — kami mengusung peralatan dan bukan menyekat ruang memuat pada waktu makan tengah hari.",
      "Teres dengan pintu berpagar memerlukan seseorang di rumah atau pengaturan kunci yang disahkan sehari sebelum.",
      "Apartmen rendah di sini tiada lif; unit tingkat tiga diusung naik dan slot menggambarkan itu.",
    ],
    zh: [
      "街道在坡上，回转空间有限；货车停路边，每趟都要预留几分钟找位。",
      "店屋后巷与餐厅共用 —— 我们把器材抬进去，不在午餐时间堵上落货位。",
      "有门锁的排屋，要么有人在家，要么前一天谈好钥匙安排。",
      "这里的低层公寓没有升降机，三楼单位要抬上去，时段会照此安排。",
    ],
  },
  faqs: {
    en: [
      {
        question: "The pipe run in my extended kitchen has already been joined twice. Should it be replaced?",
        answer:
          "Probably, but it depends where the joints sit. A joint in a dry, accessible position is fine; two joints inside a hot roof void with no access is a leak waiting to happen. If replacing the run is not practical, we will at least tell you where the risk is and what it would cost to do properly.",
      },
      {
        question: "Why is my unit weaker than my neighbour's identical one?",
        answer:
          "Usually because of the wall it faces. On this slope, a condenser facing west with no shade runs in hotter air than one that faces north, so it delivers less cooling from the same machine. Cleaning helps, but the real difference is the position, and a shade or a bracket move is cheaper than a new unit.",
      },
    ],
    ms: [
      {
        question: "Laluan paip di dapur sambungan saya sudah disambung dua kali. Patut diganti?",
        answer:
          "Mungkin, tetapi ia bergantung di mana sambungan itu berada. Sambungan di tempat kering dan mudah dicapai tidak mengapa; dua sambungan dalam ruang bumbung panas tanpa akses ialah kebocoran yang menunggu masa. Jika mengganti seluruh laluan tidak praktikal, kami sekurang-kurangnya beritahu di mana risikonya dan berapa kos untuk melakukannya dengan betul.",
      },
      {
        question: "Kenapa unit saya lebih lemah daripada unit jiran yang sama?",
        answer:
          "Biasanya kerana dinding yang dihadapinya. Di cerun ini, kondenser menghadap barat tanpa teduhan beroperasi dalam udara lebih panas daripada yang menghadap utara, jadi ia memberi penyejukan kurang daripada mesin yang sama. Cucian membantu, tetapi perbezaan sebenar ialah kedudukan, dan penutup matahari atau pendakap yang dialihkan lebih murah daripada unit baharu.",
      },
    ],
    zh: [
      {
        question: "我扩建厨房那段管已经接过两次，要不要换掉？",
        answer:
          "可能要，但得看接头在哪。接头在干燥、够得着的位置没问题；两个接头塞在没有检修口的热屋顶里，就是等着漏。如果整段换不现实，至少我们会告诉您风险在哪里、做正确的要多少钱。",
      },
      {
        question: "为什么我这台比邻居同款的弱？",
        answer:
          "通常是朝向那面墙的差别。在这样的坡地上，朝西没有遮荫的冷凝器吸入的空气更热，同一台机器出的冷量就更少。清洗有帮助，但真正的差别在位置，加个遮阳或把支架挪一挪，比换新机便宜。",
      },
    ],
  },
  nearby: ["kota-damansara", "damansara", "bandar-utama", "kepong", "mont-kiara"],
  postcodes: ["52200"],
  confirmed: true,
};

export const damansaraDamai: AreaContent = {
  slug: "damansara-damai",
  kind: "subtown",
  name: { en: "Damansara Damai", ms: "Damansara Damai", zh: "白沙罗达迈" },
  region: { en: "Selangor", ms: "Selangor", zh: "雪兰莪" },
  parent: { en: "Petaling", ms: "Petaling", zh: "八打灵" },
  headline: {
    en: "Air-Cond Service in Damansara Damai",
    ms: "Servis Aircond di Damansara Damai",
    zh: "白沙罗达迈空调服务",
  },
  summary: {
    en: "Dense walk-up flats and low-cost apartments on the Sungai Buloh side — a rental market where the unit is often older than the tenancy and nobody has the service history.",
    ms: "Flat tanpa lif dan apartmen kos rendah yang padat di sebelah Sungai Buloh — pasaran sewa di mana unit sering lebih tua daripada tenansi dan tiada siapa mempunyai sejarah servisnya.",
    zh: "双溪毛糯这一侧密集的无升降机组屋与廉价公寓 —— 出租市场里，机组往往比租约更老，而且没人有保养记录。",
  },
  intro: {
    en: [
      "Damansara Damai is a working neighbourhood, not a showpiece. Four- and five-storey walk-ups, low-cost apartments and a few terrace rows, all built to house people who commute into Petaling Jaya and Kuala Lumpur every morning. The flats are small, the units are 1.0 HP, and the run hours are long because the rooms are hot by mid-morning.",
      "The technical reality of a five-storey walk-up is that everything is manual. There is no lift for the vacuum, no service shaft, no roof access for the condenser pipe and often no external drain. Wash water has to be carried out in containers and the outdoor unit is worked on from a window with the machine secured.",
      "The rental market adds its own pattern. Tenants change every twelve to eighteen months, and each new tenant arrives with a unit that has not been cleaned since the last one. The landlord's calculation is usually simple: a RM 120 wash between tenancies costs less than one complaint, one lost month of rent, or one emergency call.",
    ],
    ms: [
      "Damansara Damai ialah kejiranan pekerja, bukan pameran. Rumah bertingkat empat dan lima tingkat, apartmen kos rendah dan beberapa deretan teres, semuanya dibina untuk menempatkan mereka yang berulang-alik ke Petaling Jaya dan Kuala Lumpur setiap pagi. Flatnya kecil, unitnya 1.0 HP, dan jam operasinya panjang kerana bilik sudah panas menjelang pertengahan pagi.",
      "Realiti teknikal rumah bertingkat lima tingkat ialah semuanya manual. Tiada lif untuk pembersih vakum, tiada syaf servis, tiada akses bumbung untuk paip kondenser dan selalunya tiada saliran luar. Air cucian perlu diusung keluar dalam bekas dan unit luar dikerjakan dari tingkap dengan mesin dikunci.",
      "Pasaran sewa menambah coraknya sendiri. Penyewa bertukar setiap dua belas hingga lapan belas bulan, dan setiap penyewa baharu tiba dengan unit yang tidak dicuci sejak yang sebelumnya. Kiraan tuan rumah biasanya mudah: cucian RM 120 antara penyewa lebih murah daripada satu aduan, satu bulan sewa hilang, atau satu panggilan kecemasan.",
    ],
    zh: [
      "白沙罗达迈是劳动阶层的社区，不是展示品。四五层的无升降机楼、廉价公寓，加几排排屋，都是建给每天早上通勤到八打灵再也和吉隆坡的人。单位小、机组是 1.0 HP，而且运转时间长，因为房间到上午就热了。",
      "五层无升降机楼的技术现实就是：全靠人手。吸尘机没有电梯可搭，没有管井，冷凝水管上不了屋顶，往往也没有室外排水。清洗水要用桶抬出去，室外机是从窗口作业、机器先固定好。",
      "租赁市场又加了它自己的一套。租客每十二到十八个月换一次，每个新租客接手的是上一个租客之后就没洗过的机。房东的算法通常很简单：换租客之间花 RM 120 洗一次，比一宗投诉、一个月空租、或一通紧急电话都便宜。",
    ],
  },
  buildings: {
    en: [
      "Four- and five-storey walk-up flats with external corridors",
      "Low-cost apartments with small two-bedroom layouts",
      "Terrace rows on the older plots, mostly with one or two units",
      "Shop-lots at the entrance with clinics, mini markets and workshops",
      "A newer mid-rise block or two on the redeveloped plots",
    ],
    ms: [
      "Flat rumah bertingkat empat dan lima tingkat dengan koridor luar",
      "Apartmen kos rendah dengan susun atur dua bilik kecil",
      "Deretan teres di plot lama, kebanyakannya dengan satu atau dua unit",
      "Lot kedai di pintu masuk dengan klinik, pasar mini dan bengkel",
      "Satu dua blok sederhana tinggi baharu di plot yang dibangunkan semula",
    ],
    zh: [
      "四五层无升降机组屋，外部走廊",
      "廉价公寓，小型两房格局",
      "老地块上的排屋，多为一到两台机",
      "入口的店屋，诊所、迷你市场与工坊",
      "重新开发地块上的一两栋较新中层楼",
    ],
  },
  localIssues: {
    en: [
      {
        title: "No lift, no shaft, no drain",
        body: "A wash on the fourth floor here is a different job from a wash on the ground floor. Water comes out in containers, the coil is cleaned with a contained method, and the outdoor unit is worked on from inside the window. Anyone quoting the same as a landed house has not seen the building.",
      },
      {
        title: "Units older than the tenancy, every time",
        body: "The service history is usually unknown, and the new tenant is the one who discovers that the blower is coated. Photographing the unit at handover and booking a wash between tenancies is the cheapest possible maintenance plan for a landlord here.",
      },
      {
        title: "Brackets that outlive their fixing",
        body: "On these blocks the outdoor unit hangs over a corridor that children walk under. A bracket fixed with the wrong anchor into a rendered wall can look fine for years. We check the fixing, not just the rust, whenever we are on a ladder here.",
      },
    ],
    ms: [
      {
        title: "Tiada lif, tiada syaf, tiada saliran",
        body: "Cucian di tingkat empat di sini ialah kerja berbeza daripada cucian di tingkat bawah. Air keluar dalam bekas, gegelung dicuci dengan kaedah terkawal, dan unit luar dikerjakan dari dalam tingkap. Sesiapa yang menyebut harga sama seperti rumah teres belum melihat bangunan ini.",
      },
      {
        title: "Unit lebih tua daripada tenansi, setiap kali",
        body: "Sejarah servis biasanya tidak diketahui, dan penyewa baharu ialah orang yang menemui blower bersalut. Bergambar unit semasa serahan dan menempah cucian antara penyewa ialah pelan penyelenggaraan termurah untuk tuan rumah di sini.",
      },
      {
        title: "Pendakap yang hidup lebih lama daripada pengikatnya",
        body: "Di blok ini unit luar tergantung di atas koridor yang dilalui kanak-kanak. Pendakap yang dipasang dengan penambat salah pada dinding berlepa boleh kelihatan baik bertahun-tahun. Kami memeriksa pengikat, bukan hanya karat, setiap kali kami naik tangga di sini.",
      },
    ],
    zh: [
      {
        title: "没电梯、没管井、没排水",
        body: "这里四楼的清洗和底楼完全是两回事。水要用桶抬出来，盘管用控水方式洗，室外机从窗口内侧作业。报价跟有地住宅一样的，肯定没看过这栋楼。",
      },
      {
        title: "机组永远比租约老",
        body: "保养记录通常查不到，发现风轮上糊了一层的是新租客。交屋时拍照、换租客之间约一次清洗，是这里房东最便宜的保养方案。",
      },
      {
        title: "比固定件活得更久的支架",
        body: "这些楼栋的室外机挂在小孩会走过的走廊上方。用错膨胀螺栓打进抹灰墙的支架，可以好几年看起来都没事。只要在这里上梯子，我们查的是固定件，不只是锈。",
      },
    ],
  },
  access: {
    en: [
      "No lift and no service bay — a fourth-floor unit takes noticeably longer, and the slot is booked accordingly.",
      "Parking is on-street and tight in the evenings; a morning slot is easier for everyone.",
      "Some blocks have no external drain point, so wash water is collected and removed.",
      "If the unit is tenanted, we coordinate with the tenant directly rather than asking the landlord to attend.",
    ],
    ms: [
      "Tiada lif dan tiada ruang servis — unit tingkat empat mengambil masa lebih lama, dan slot ditempah bersesuaian.",
      "Parkir di tepi jalan dan sesak pada waktu petang; slot pagi lebih mudah untuk semua.",
      "Sesetengah blok tiada titik saliran luar, jadi air cucian dikumpul dan dibuang.",
      "Jika unit disewakan, kami menyelaras terus dengan penyewa dan bukan meminta tuan rumah hadir.",
    ],
    zh: [
      "没有电梯也没有工作车位 —— 四楼单位明显更久，时段会照此安排。",
      "路边停车，晚上很紧张；早上的时段对大家都方便。",
      "有些楼栋没有室外排水点，清洗水会收集起来带走。",
      "单位是出租的话，我们直接跟租客协调，不用房东到场。",
    ],
  },
  faqs: {
    en: [
      {
        question: "Is a fourth-floor walk-up more expensive to service?",
        answer:
          "It takes longer, so the visit is priced as a bigger job rather than the same as a ground-floor unit. There is no lift for the equipment, water has to be carried out, and the outdoor unit is worked on from the window. It is still a normal wash, just one that needs more time and two people.",
      },
      {
        question: "I rent out a flat here. How often should I book a wash?",
        answer:
          "Once every twelve months, or between tenancies if they turn over more often. A unit cleaned on schedule does not smell, does not drip and does not produce the complaint call that costs you a month of rent. At RM 120 for a wash it is the cheapest line in the whole tenancy.",
      },
    ],
    ms: [
      {
        question: "Adakah rumah bertingkat tingkat empat lebih mahal untuk diservis?",
        answer:
          "Ia mengambil masa lebih lama, jadi lawatan disebut sebagai kerja lebih besar dan bukan sama dengan unit tingkat bawah. Tiada lif untuk peralatan, air perlu diusung keluar, dan unit luar dikerjakan dari tingkap. Ia masih cucian biasa, hanya memerlukan lebih masa dan dua orang.",
      },
      {
        question: "Saya menyewakan flat di sini. Berapa kerap perlu tempah cucian?",
        answer:
          "Sekali setiap dua belas bulan, atau antara penyewa jika bertukar lebih kerap. Unit yang dicuci mengikut jadual tidak berbau, tidak menitis dan tidak menghasilkan panggilan aduan yang merugikan sebulan sewa. Pada RM 120 untuk cucian, ia baris termurah dalam seluruh tenansi.",
      },
    ],
    zh: [
      {
        question: "四楼无电梯单位清洗会比较贵吗？",
        answer:
          "耗时更长，所以按较大的工程报价，而不是跟地面层一样。器材没有电梯可搭，水要抬出去，室外机从窗口做。仍然是普通清洗，只是需要更多时间和两个人。",
      },
      {
        question: "我在这里出租单位，多久该约一次清洗？",
        answer:
          "每十二个月一次；如果换租客更频繁，就在换租客之间做。按时的单位不会臭、不会滴水，也不会带来那通让您损失一个月租金的投诉电话。一次清洗 RM 120，是整份租约里最便宜的一项。",
      },
    ],
  },
  nearby: ["bandar-sri-damansara", "kepong", "sungai-buloh", "petaling-jaya"],
  postcodes: ["47830"],
  confirmed: true,
};

export const bukitJelutong: AreaContent = {
  slug: "bukit-jelutong",
  kind: "subtown",
  name: { en: "Bukit Jelutong", ms: "Bukit Jelutong", zh: "武吉日落洞" },
  region: { en: "Selangor", ms: "Selangor", zh: "雪兰莪" },
  parent: { en: "Shah Alam", ms: "Shah Alam", zh: "莎阿南" },
  headline: {
    en: "Air-Cond Service in Bukit Jelutong",
    ms: "Servis Aircond di Bukit Jelutong",
    zh: "武吉日落洞空调服务",
  },
  summary: {
    en: "Large semi-Ds and bungalows on generous plots, where the air-conditioning is usually a multi-split with long pipe runs and the outdoor units are hidden out of sight.",
    ms: "Semi-D besar dan banglo di plot lapang, di mana penghawa dingin biasanya multi-split dengan laluan paip panjang dan unit luar disembunyikan dari pandangan.",
    zh: "地块宽敞的大型半独立与独立屋，冷气多用多联分体机、管线长，室外机藏在看不见的地方。",
  },
  intro: {
    en: [
      "Bukit Jelutong was planned as a low-density township on the Shah Alam side, and the housing reflects that: semi-detached houses and bungalows on plots large enough for a garden, a rear courtyard and usually a covered porch big enough for two cars. It is a comfortable place to live and an awkward place to run air-conditioning properly.",
      "The reason is distance. A four-bedroom house here can be 4,000 square feet with a bedroom at each corner, and every one of those rooms has its own unit. The outdoor condensers end up in a rear service yard, which means pipe runs of twenty metres or more. Every metre beyond the manufacturer's pre-charged length needs additional refrigerant, and that step is frequently skipped.",
      "The other common detail is concealment. Because the plots are large and the frontage matters, outdoor units are often boxed in with louvres or tucked under a rear roof overhang where they get no airflow at all. The house looks tidy and the compressors work twice as hard, which shows up as a short compressor life rather than a comfort complaint.",
    ],
    ms: [
      "Bukit Jelutong dirancang sebagai bandar berkepadatan rendah di sebelah Shah Alam, dan perumahannya mencerminkan itu: rumah sesebuah dan banglo di plot yang cukup luas untuk taman, halaman belakang dan biasanya serambi berbumbung untuk dua kereta. Ia tempat tinggal yang selesa dan tempat yang menyusahkan untuk menjalankan penghawa dingin dengan betul.",
      "Sebabnya jarak. Rumah empat bilik di sini boleh berkeluasan 4,000 kaki persegi dengan bilik tidur di setiap penjuru, dan setiap bilik mempunyai unit sendiri. Kondenser luar berakhir di halaman servis belakang, bermakna laluan paip dua puluh meter atau lebih. Setiap meter melebihi panjang pra-cas pengeluar memerlukan refrigeran tambahan, dan langkah itu sering dilangkau.",
      "Butiran biasa yang lain ialah penyembunyian. Kerana plotnya luas dan hadapan rumah penting, unit luar sering dikotakkan dengan louvre atau disorok di bawah bumbung belakang yang tidak memberi aliran udara langsung. Rumah kelihatan kemas dan kompresor bekerja dua kali lebih kuat, yang muncul sebagai hayat kompresor pendek dan bukan aduan keselesaan.",
    ],
    zh: [
      "武吉日落洞是莎阿南一侧规划的低密度城镇，房子也反映这一点：半独立与独立屋，地块大到能种花园、有后院，通常还有能停两辆车的门廊。住起来舒服，要把冷气做对却不容易。",
      "原因在距离。这里一间四房可以有 4000 平方英尺，四个角各一间卧房，每间都有自己的机。室外冷凝器最后放在后院杂役区，意味着管路线二十米以上。超过厂家预充长度之后每一米都要追加雪种，而这一步经常被跳过。",
      "另一个常见做法是藏。地块大、门面重要，室外机常被百叶箱起来，或塞在后方屋檐下，完全进不了风。房子看起来整齐，压缩机却在双倍辛苦，最后表现为压缩机寿命短，而不是「不够冷」的投诉。",
    ],
  },
  buildings: {
    en: [
      "Semi-detached houses with four to five bedrooms and two or three condensers",
      "Bungalows with multi-split systems and pipe runs over twenty metres",
      "Cluster and link homes in the newer phases, with rear service yards",
      "A commercial centre with offices and clinics above the shop row",
      "Clubhouse and community facilities with cassette units in the halls",
    ],
    ms: [
      "Rumah sesebuah dengan empat hingga lima bilik tidur dan dua atau tiga kondenser",
      "Banglo dengan sistem multi-split dan laluan paip melebihi dua puluh meter",
      "Rumah kluster dan berangkai dalam fasa baharu, dengan halaman servis belakang",
      "Pusat komersial dengan pejabat dan klinik di atas deretan kedai",
      "Rumah kelab dan kemudahan komuniti dengan unit kaset di dewan",
    ],
    zh: [
      "四到五房半独立屋，配两三台冷凝器",
      "独立屋，多联系统，管线超过二十米",
      "新阶段的围篱式与连栋住宅，后院杂役区",
      "商业中心，店屋楼上是办公室与诊所",
      "会所与社区设施，大厅用嵌入式机组",
    ],
  },
  localIssues: {
    en: [
      {
        title: "Pipe runs longer than the factory charge",
        body: "A rear condenser serving a front bedroom can be twenty-five metres away. Beyond the pre-charged length the system needs more refrigerant, and without it the unit cools well in the morning and disappoints at three o'clock. It is measurable in ten minutes and corrected in one visit.",
      },
      {
        title: "Condensers boxed in for looks",
        body: "Louvred enclosures and under-eave positions are common here because they keep the facade tidy. The cost is recirculated hot air and a compressor that runs at its limit. Every degree of extra condensing temperature shortens the compressor's life, quietly.",
      },
      {
        title: "Whole-house systems with one weak room",
        body: "In a multi-split, one bedroom that never cools is rarely that bedroom's fault. It is usually the branch pipe length, a kinked line, or a joint that was never pressure-tested. We test each branch rather than assuming the indoor unit is at fault.",
      },
    ],
    ms: [
      {
        title: "Laluan paip melebihi cas kilang",
        body: "Kondenser belakang yang melayani bilik tidur hadapan boleh berjarak dua puluh lima meter. Melebihi panjang pra-cas, sistem memerlukan lebih refrigeran, dan tanpanya unit menyejuk baik pada waktu pagi dan mengecewakan pada pukul tiga. Ia boleh diukur dalam sepuluh minit dan dibetulkan dalam satu lawatan.",
      },
      {
        title: "Kondenser dikotak untuk rupa",
        body: "Penutup berlouvre dan kedudukan bawah cucur atap biasa di sini kerana ia memastikan fasad kemas. Kosnya ialah udara panas berperedaran dan kompresor yang beroperasi pada had. Setiap darjah suhu pemeluwapan tambahan memendekkan hayat kompresor, secara senyap.",
      },
      {
        title: "Sistem seluruh rumah dengan satu bilik lemah",
        body: "Dalam multi-split, satu bilik tidur yang tidak pernah sejuk jarang kesalahan bilik itu. Biasanya panjang paip cawangan, talian terlipat, atau sambungan yang tidak pernah diuji tekanan. Kami menguji setiap cawangan dan bukan menganggap unit dalaman bersalah.",
      },
    ],
    zh: [
      {
        title: "超过出厂充注量的管路",
        body: "后院冷凝器服务前面卧房，距离可以有二十五米。超过预充长度就要补雪种，不补的话早上还行、下午三点就不行。十分钟就量得出来，一趟就能补好。",
      },
      {
        title: "为了好看把冷凝器封起来",
        body: "百叶箱、屋檐下，在这里很常见，因为门面要整齐。代价是热气回流、压缩机一直在极限上跑。冷凝温度每高一度，压缩机寿命就悄悄短一点。",
      },
      {
        title: "全屋系统里有一间不冷",
        body: "多联系统里某间卧房不冷，很少是那间房的错。通常是支管长度、管子折扁，或一个从没打压测试过的接头。我们会逐支路测，而不是先怪室内机。",
      },
    ],
  },
  access: {
    en: [
      "Gated precincts require guard registration and, in some phases, a resident's authorisation for any contractor vehicle.",
      "Rear service yards are often locked or shared with a neighbour's boundary — confirm access before the visit.",
      "Louvred enclosures usually need a panel removed; tell us the type so we bring the right tools.",
      "Large plots mean long carries from the van; allow time for it and park where the guard directs.",
    ],
    ms: [
      "Precinct berpagar memerlukan pendaftaran pengawal dan, dalam sesetengah fasa, kebenaran penduduk untuk mana-mana kenderaan kontraktor.",
      "Halaman servis belakang sering berkunci atau dikongsi dengan sempadan jiran — sahkan akses sebelum lawatan.",
      "Penutup berlouvre biasanya memerlukan panel ditanggalkan; beritahu jenisnya supaya kami bawa alat yang betul.",
      "Plot besar bermakna usungan jauh dari van; sediakan masa dan parkir di tempat pengawal arahkan.",
    ],
    zh: [
      "围篱小区要保安登记，有些阶段还要住户授权承包商车辆才能进。",
      "后院杂役区常常上锁，或与邻居地界共用 —— 上门前先确认能不能进。",
      "百叶箱通常要拆面板；告诉我们类型，我们带对工具。",
      "地块大，从货车搬得远；预留时间，照保安指示停车。",
    ],
  },
  faqs: {
    en: [
      {
        question: "My farthest bedroom never cools as well as the others. Is the unit faulty?",
        answer:
          "Usually not. In a multi-split the furthest branch has the longest pipe, and if the additional refrigerant was never added it will always underperform. The other common cause is a line that was kinked during installation. We test the branch pressure rather than replacing a unit that is working correctly.",
      },
      {
        question: "Can the louvred box around my condenser be opened up?",
        answer:
          "Yes, and on most of these houses it should be. A condenser needs free air on at least two sides; a tight louvre box starves it and shortens the compressor's life. We can advise on a modified panel or a relocated bracket, and the change usually costs far less than a compressor.",
      },
    ],
    ms: [
      {
        question: "Bilik tidur saya yang paling jauh tidak pernah sejuk seperti yang lain. Unit rosak?",
        answer:
          "Biasanya tidak. Dalam multi-split, cawangan terjauh mempunyai paip terpanjang, dan jika refrigeran tambahan tidak pernah ditambah ia akan sentiasa kurang berprestasi. Punca biasa yang lain ialah talian yang terlipat semasa pemasangan. Kami menguji tekanan cawangan dan bukan mengganti unit yang sebenarnya berfungsi.",
      },
      {
        question: "Bolehkah kotak berlouvre di sekeliling kondenser saya dibuka?",
        answer:
          "Boleh, dan pada kebanyakan rumah ini ia patut dibuka. Kondenser memerlukan udara bebas pada sekurang-kurangnya dua sisi; kotak louvre ketat melaparkannya dan memendekkan hayat kompresor. Kami boleh nasihatkan panel yang diubah suai atau pendakap yang dialihkan, dan perubahannya biasanya jauh lebih murah daripada kompresor.",
      },
    ],
    zh: [
      {
        question: "我最远那间卧房一直没其他房那么冷，是机组坏了吗？",
        answer:
          "通常不是。多联系统里最远的支路管最长，如果当初没补雪种，它就永远追不上。另一个常见原因是安装时把管折扁了。我们会测支路压力，而不是换一台其实正常的机。",
      },
      {
        question: "包着我冷凝器的百叶箱能打开吗？",
        answer:
          "能，而且这些房子多数都该打开。冷凝器至少要两面自由进风；百叶箱太密会让它缺风、压缩机寿命变短。我们可以建议改面板或挪支架，改动的花费通常比换压缩机少得多。",
      },
    ],
  },
  nearby: ["setia-alam", "shah-alam", "kota-damansara", "sungai-buloh", "petaling-jaya"],
  postcodes: ["40150"],
  confirmed: true,
};

export const sungaiBuloh: AreaContent = {
  slug: "sungai-buloh",
  kind: "town",
  name: { en: "Sungai Buloh", ms: "Sungai Buloh", zh: "双溪毛糯" },
  region: { en: "Selangor", ms: "Selangor", zh: "雪兰莪" },
  parent: { en: "Petaling", ms: "Petaling", zh: "八打灵" },
  headline: {
    en: "Air-Cond Service in Sungai Buloh",
    ms: "Servis Aircond di Sungai Buloh",
    zh: "双溪毛糯空调服务",
  },
  summary: {
    en: "New townships meeting old kampung land along the northern edge of the valley — handover faults on one side of the road, fifty-year-old wiring on the other.",
    ms: "Bandar baharu bertemu tanah kampung lama di pinggir utara lembah — kerosakan serahan di satu sisi jalan, pendawaian lima puluh tahun di sisi lain.",
    zh: "谷地北缘，新城镇与老甘榜地交界 —— 路的一边是交屋瑕疵，另一边是五十年的电线。",
  },
  intro: {
    en: [
      "Sungai Buloh is where the Klang Valley runs out of city and starts again as a series of new townships. Along the main road there are still kampung houses on their original lots, and behind them the gated developments that sold on the promise of a shorter drive and a bigger house. Both are inside our coverage and both need different treatment.",
      "The new houses are usually under ten years old, so the work is handover work: a drain that was never given enough fall, a unit that was sized from a plan rather than a room, a flare joint that has been seeping since day one. Those are the things a builder's defect period exists for, and we document them clearly so a claim can still be made.",
      "The older houses are the opposite. Single-phase supply, timber or half-brick walls, and a roof that was built before anyone thought about pipe routes. A 2.0 HP unit on that supply will trip the main, and the honest answer is often a smaller unit or a supply upgrade, not a cheaper brand of air-conditioner.",
    ],
    ms: [
      "Sungai Buloh ialah tempat Lembah Klang kehabisan bandar dan bermula semula sebagai rangkaian bandar baharu. Di sepanjang jalan utama masih ada rumah kampung di lot asal, dan di belakangnya pembangunan berpagar yang dijual dengan janji perjalanan lebih singkat dan rumah lebih besar. Kedua-duanya dalam liputan kami dan kedua-duanya memerlukan pendekatan berbeza.",
      "Rumah baharu biasanya berusia bawah sepuluh tahun, jadi kerjanya kerja serahan: saliran yang tidak pernah diberi kecerunan cukup, unit yang disaiz daripada pelan dan bukan bilik, sambungan flare yang meresap sejak hari pertama. Itulah perkara yang tempoh kecacatan pemaju wujud untuknya, dan kami mendokumenkannya dengan jelas supaya tuntutan masih boleh dibuat.",
      "Rumah lama sebaliknya. Bekalan fasa tunggal, dinding kayu atau separuh bata, dan bumbung yang dibina sebelum sesiapa memikirkan laluan paip. Unit 2.0 HP pada bekalan itu akan melompatkan pemutus utama, dan jawapan jujur selalunya unit lebih kecil atau naik taraf bekalan, bukan jenama penghawa dingin yang lebih murah.",
    ],
    zh: [
      "双溪毛糯是巴生谷「城市用完了」的地方，再往外又是一串新城镇。大路旁还有留在原地段上的甘榜屋，后面则是打着「车程更短、房子更大」卖出去的围篱社区。两边都在我们的服务范围，但处理方式完全不同。",
      "新房子通常不到十年，所以活是交屋活：排水从没给够坡度、机组按图纸而不是按房间配、喇叭口从第一天就在渗。这些正是发展商缺陷保修期存在的理由，我们会写清楚，让索赔还有依据。",
      "老房子反过来。单相供电、木墙或半砖墙，屋顶是在还没人想到管路之前盖的。那种供电上装 2.0 HP 一定跳总闸，老实的答案往往是小一点的机组或加大供电，而不是换个便宜牌子的冷气。",
    ],
  },
  buildings: {
    en: [
      "New link houses and cluster homes in the gated townships, mostly under ten years old",
      "Kampung houses on original lots, some still timber with single-phase supply",
      "Low-rise apartments near the commuter station",
      "Shophouses and workshops along the old main road",
      "Nurseries and agricultural premises on the outer plots, with office cabins",
    ],
    ms: [
      "Rumah berangkai dan rumah kluster baharu di bandar berpagar, kebanyakannya bawah sepuluh tahun",
      "Rumah kampung di lot asal, sesetengah masih kayu dengan bekalan fasa tunggal",
      "Apartmen rendah berhampiran stesen komuter",
      "Lot kedai dan bengkel di sepanjang jalan utama lama",
      "Tapak semaian dan premis pertanian di plot luar, dengan kabin pejabat",
    ],
    zh: [
      "围篱城镇里的新连栋屋与围篱式住宅，多在十年以内",
      "原地段上的甘榜屋，有些还是木屋、单相供电",
      "通勤车站附近的低层公寓",
      "老主路旁的店屋与工坊",
      "外围地块的苗圃与农业场所，附带办公组合屋",
    ],
  },
  localIssues: {
    en: [
      {
        title: "Handover drains with no fall",
        body: "In the newer townships the most common defect is a condensate drain laid almost flat, sometimes even rising at the last bend. It works for six months, then stains a ceiling. Reporting it inside the defect period gets it fixed by the builder; reporting it in year three does not.",
      },
      {
        title: "Single-phase supply and a 2.0 HP unit",
        body: "On the older lots a 2.0 HP unit starting on a shared single-phase supply will trip the main often enough to be unusable. The correct options are a smaller unit, a soft starter, or an upgrade — and the wrong option, which we will not quote, is a bigger breaker.",
      },
      {
        title: "Long drives that change the booking",
        body: "Sungai Buloh is the northern edge of the area we cover, and a visit here is planned rather than squeezed in. Tell us the township and the gate, because two estates with similar names can be ten minutes apart.",
      },
    ],
    ms: [
      {
        title: "Saliran serahan tanpa kecerunan",
        body: "Di bandar baharu, kecacatan paling biasa ialah saliran kondensat yang hampir rata, kadang-kadang menaik pada selekoh terakhir. Ia berfungsi enam bulan, kemudian menodakan siling. Melaporkannya dalam tempoh kecacatan membolehkan pemaju membetulkannya; melaporkannya pada tahun ketiga tidak.",
      },
      {
        title: "Bekalan fasa tunggal dan unit 2.0 HP",
        body: "Di lot lama, unit 2.0 HP yang bermula pada bekalan fasa tunggal kongsi akan melompatkan pemutus utama cukup kerap untuk tidak boleh digunakan. Pilihan betul ialah unit lebih kecil, pemula lembut, atau naik taraf — dan pilihan salah, yang kami tidak akan sebut harga, ialah pemutus lebih besar.",
      },
      {
        title: "Perjalanan jauh yang mengubah tempahan",
        body: "Sungai Buloh ialah pinggir utara kawasan liputan kami, dan lawatan ke sini dirancang dan bukan diselitkan. Beritahu nama bandar dan pintu pagar, kerana dua estet dengan nama serupa boleh berjarak sepuluh minit.",
      },
    ],
    zh: [
      {
        title: "没有坡度的交屋排水",
        body: "新城镇最常见的瑕疵是冷凝水排水几乎做平的，有时最后一道弯还往上走。能用六个月，然后天花出印子。在缺陷保修期内报，发展商会修；到第三年才报就不会。",
      },
      {
        title: "单相供电配 2.0 HP",
        body: "老地段上共用单相电，2.0 HP 启动会把总闸跳到不能用。正确的选项是小一点的机组、软启动器，或加大供电；错误的选项是换更大的断路器 —— 那个我们不报。",
      },
      {
        title: "路程较远，排期方式不同",
        body: "双溪毛糯是我们覆盖范围的北边，来一趟是排进去的，不是顺路塞的。请告诉我们城镇名与闸口，因为名字相近的两个社区可能相差十分钟车程。",
      },
    ],
  },
  access: {
    en: [
      "Gated townships need the guard to have your unit number and our vehicle plate before entry.",
      "Kampung lanes on the older lots can be unsealed and narrow — tell us if a van cannot turn around at the end.",
      "Commuter-hour traffic on the main road adds real time; morning slots before 8am are usually the smoothest.",
      "Some agricultural premises have no fixed address; send a location pin rather than a street name.",
    ],
    ms: [
      "Bandar berpagar memerlukan pengawal mempunyai nombor unit anda dan plat kenderaan kami sebelum masuk.",
      "Lorong kampung di lot lama boleh berturap tanah dan sempit — beritahu jika van tidak boleh berpusing di hujungnya.",
      "Trafik waktu komuter di jalan utama menambah masa sebenar; slot pagi sebelum 8 pagi biasanya paling lancar.",
      "Sesetengah premis pertanian tiada alamat tetap; hantar pin lokasi dan bukan nama jalan.",
    ],
    zh: [
      "围篱城镇要让保安有您的单位号码与我们的车牌才能进。",
      "老地段的甘榜巷可能是泥路又窄 —— 如果货车在尽头转不了头，请先讲。",
      "主路通勤时段确实会拖时间；早上八点前的时段通常最顺。",
      "有些农业场所没有固定地址；请发定位，不要只给路名。",
    ],
  },
  faqs: {
    en: [
      {
        question: "My new house in Sungai Buloh has a ceiling stain already. Is that covered by the developer?",
        answer:
          "Often yes, if it is a drain or workmanship defect and you are still inside the defect period. Photograph the stain, note the date it appeared and report it in writing. We can inspect and document what we find so the claim has technical evidence, and we will not sell you a repair the builder should be doing.",
      },
      {
        question: "Will a 2.0 HP unit work on the old house wiring here?",
        answer:
          "Usually not without a change. On a single-phase supply shared with the rest of the house, a 2.0 HP starting current will trip the main. A soft starter sometimes helps, a smaller unit often does, and a supply upgrade is the durable answer. We check the board before quoting a unit that will not run.",
      },
    ],
    ms: [
      {
        question: "Rumah baharu saya di Sungai Buloh sudah ada kesan siling. Adakah ia ditanggung pemaju?",
        answer:
          "Selalunya ya, jika ia kecacatan saliran atau mutu kerja dan anda masih dalam tempoh kecacatan. Bergambar kesan itu, catat tarikh ia muncul dan laporkan secara bertulis. Kami boleh memeriksa dan mendokumen apa yang ditemui supaya tuntutan mempunyai bukti teknikal, dan kami tidak akan menjual pembaikan yang patut dilakukan pemaju.",
      },
      {
        question: "Adakah unit 2.0 HP berfungsi pada pendawaian rumah lama di sini?",
        answer:
          "Biasanya tidak tanpa perubahan. Pada bekalan fasa tunggal yang dikongsi dengan seluruh rumah, arus permulaan 2.0 HP akan melompatkan pemutus utama. Pemula lembut kadang membantu, unit lebih kecil sering membantu, dan naik taraf bekalan ialah jawapan tahan lama. Kami periksa papan sebelum menyebut harga unit yang tidak akan berjalan.",
      },
    ],
    zh: [
      {
        question: "我在双溪毛糯的新房已经有天花水渍，发展商负责吗？",
        answer:
          "通常负责，前提是排水或工艺瑕疵，而且还在缺陷保修期内。拍下照片、记下出现的日期，并书面报备。我们可以上门检查并把发现写成文件，让索赔有技术依据，也不会把发展商该做的修，卖给您。",
      },
      {
        question: "这里老房子的电线能带 2.0 HP 吗？",
        answer:
          "通常要改。全屋共用的单相供电上，2.0 HP 的启动电流会跳总闸。软启动器有时有帮助，换成小一点的机组常常有效，加大供电才是长久的答案。我们会先查电箱，再报一台根本跑不起来的机。",
      },
    ],
  },
  nearby: ["kota-damansara", "bukit-jelutong", "bandar-sri-damansara", "setia-alam", "rawang"],
  postcodes: ["47000", "40160"],
  confirmed: true,
};
