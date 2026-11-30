import type { AreaContent } from "@/lib/content/types";

/**
 * Batch 1a — Kuala Lumpur core.
 *
 * Every entry must pass the swap test in docs/phase-3-owner-decisions.md §5:
 * the paragraphs, building stock and local faults have to be specific to this
 * place. If a paragraph could be pasted onto another area unchanged, it is not
 * finished.
 *
 * `confirmed: false` keeps a page out of the build and the sitemap until the
 * owner confirms coverage. Coverage of the Klang Valley is the business's
 * stated operating area, so the places below are confirmed; anything the owner
 * later disowns is one flag away from being unpublished.
 */

export const kualaLumpurCity: AreaContent = {
  slug: "kuala-lumpur-city",
  kind: "metro",
  name: { en: "Kuala Lumpur City Centre", ms: "Pusat Bandar Kuala Lumpur", zh: "吉隆坡市中心" },
  region: { en: "Kuala Lumpur", ms: "Kuala Lumpur", zh: "吉隆坡" },
  headline: {
    en: "Air-Cond Service in Kuala Lumpur City Centre",
    ms: "Servis Aircond di Pusat Bandar Kuala Lumpur",
    zh: "吉隆坡市中心空调服务",
  },
  summary: {
    en: "Servicing and repair for CBD condominiums, serviced residences and shop-lot offices — booked around building management rules, not around our convenience.",
    ms: "Servis dan pembaikan untuk kondominium, kediaman berkhidmat dan pejabat kedai di pusat bandar — ditempah mengikut peraturan pengurusan bangunan, bukan keselesaan kami.",
    zh: "为中央商务区的公寓、服务式住宅与店屋办公室提供保养与维修 —— 配合大楼管理规定安排，而不是只按我们的方便。",
  },
  intro: {
    en: [
      "The city centre is the densest concentration of air-cond units in Malaysia, and almost none of them are easy to reach. A single Jalan Sultan Ismail tower can hold four hundred indoor units across thirty floors, each one behind a suspended ceiling, a built-in wardrobe, or a renovation that sealed the access panel.",
      "That shapes the work. In the CBD most of the job is access and coordination: booking the service lift, notifying the management office, protecting marble floors and finishings, and working within the hours the building allows. A chemical wash that takes ninety minutes in a terrace house can take two and a half hours in a serviced residence because of the lift booking alone.",
      "We also see a specific failure pattern here. Units in these buildings run almost continuously — offices from 9 to 6, residences overnight — and they sit in sealed, air-conditioned envelopes with little outside air. Coils load up with biological growth faster than the maintenance calendar assumes, and the first symptom is usually a smell complaint rather than a cooling complaint.",
    ],
    ms: [
      "Pusat bandar mempunyai kepadatan unit aircond tertinggi di Malaysia, dan hampir kesemuanya sukar dicapai. Satu menara di Jalan Sultan Ismail boleh menempatkan empat ratus unit dalaman di tiga puluh tingkat, setiap satu tersembunyi di sebalik siling gantung, almari terbina dalam, atau pengubahsuaian yang menutup panel akses.",
      "Itu menentukan bentuk kerja. Di pusat bandar, sebahagian besar kerja ialah akses dan penyelarasan: menempah lif servis, memaklumkan pejabat pengurusan, melindungi lantai marmar dan kemasan, serta bekerja dalam waktu yang dibenarkan bangunan. Cuci kimia yang mengambil sembilan puluh minit di rumah teres boleh mengambil dua setengah jam di kediaman berkhidmat semata-mata kerana tempahan lif.",
      "Kami juga melihat corak kerosakan yang khusus di sini. Unit di bangunan ini beroperasi hampir tanpa henti — pejabat dari 9 hingga 6, kediaman sepanjang malam — dan berada dalam sampul berhawa dingin tertutup dengan sedikit udara luar. Gegelung mengumpul pertumbuhan biologi lebih cepat daripada yang diandaikan jadual penyelenggaraan, dan simptom pertama biasanya aduan bau, bukan aduan sejuk.",
    ],
    zh: [
      "市中心是全马空调机组密度最高的地方，而其中几乎没有一台是容易接触的。单是一栋位于 Jalan Sultan Ismail 的大楼，就可能横跨三十层设有四百台室内机，每一台都藏在天花板、嵌入式衣柜，或被装修封住的检修口后面。",
      "这决定了工作的形态。在市中心，大部分工时要花在进出与协调上：预约服务电梯、通知管理处、保护大理石地面与装潢，以及在建筑物允许的时段内施工。一间排屋九十分钟能完成的化学清洗，在服务式住宅里光是因为电梯预约就可能要两个半小时。",
      "这里还有一种特定的故障模式。这类建筑的机组几乎不间断运行 —— 办公时间 9 点到 6 点，住宅整夜运转 —— 又处在密闭、少有外部新风的空调环境里。盘管上的生物膜累积速度比保养计划所假设的更快，而第一个征兆通常是气味投诉，不是不冷投诉。",
    ],
  },
  buildings: {
    en: [
      "Serviced residences and SOHO suites with concealed fan-coil units",
      "Grade-A office towers with ceiling-cassette and ducted split systems",
      "Heritage shophouses converted into offices along Jalan Tun H.S. Lee",
      "Hotel and short-stay apartments with high-turnover maintenance needs",
      "Older walk-up flats around Chow Kit and Kampung Baru",
    ],
    ms: [
      "Kediaman berkhidmat dan suite SOHO dengan unit fan-coil tersembunyi",
      "Menara pejabat Gred A dengan sistem cassette siling dan split berdukting",
      "Rumah kedai warisan yang diubah menjadi pejabat sepanjang Jalan Tun H.S. Lee",
      "Apartmen hotel dan penginapan jangka pendek dengan keperluan penyelenggaraan kerap",
      "Flat lama berjalan kaki di sekitar Chow Kit dan Kampung Baru",
    ],
    zh: [
      "服务式住宅与 SOHO 套房，配备隐藏式风机盘管",
      "甲级办公大楼，使用天花卡式与风管分体系统",
      "Jalan Tun H.S. Lee 一带改建为办公室的传统店屋",
      "酒店与短租公寓，保养周转频繁",
      "Chow Kit 与 Kampung Baru 周边的旧式无电梯组屋",
    ],
  },
  localIssues: {
    en: [
      {
        title: "Biological growth in sealed envelopes",
        body: "With windows shut all day, moisture from cooking, showers and even breathing stays in the air and condenses on the coldest surface — the coil. A nine-month-old building can already have visible mould on the blower wheel.",
      },
      {
        title: "Drainage blocked by renovation debris",
        body: "Fit-out works on the floor above are a common cause of water leaking from a unit that was previously fine. Cement dust and plaster fragments travel down the drain line and set hard.",
      },
      {
        title: "Access panels sealed by built-in joinery",
        body: "Wardrobes and kitchen cabinets installed after handover often cover the service hatch. We cut and reseal a proper access opening rather than forcing the unit out of a ceiling.",
      },
      {
        title: "Lift and after-hours restrictions",
        body: "Most CBD buildings restrict noisy work and lift bookings to weekday windows. We confirm the slot with the management office before the technician is dispatched, so nobody waits.",
      },
    ],
    ms: [
      {
        title: "Pertumbuhan biologi dalam sampul tertutup",
        body: "Dengan tingkap tertutup sepanjang hari, kelembapan daripada memasak, mandi dan juga pernafasan kekal di udara dan terkondensasi pada permukaan paling sejuk — gegelung. Bangunan berusia sembilan bulan pun boleh mempunyai kulat yang kelihatan pada roda blower.",
      },
      {
        title: "Saliran tersumbat oleh sisa pengubahsuaian",
        body: "Kerja ubah suai di tingkat atas sering menyebabkan air bocor dari unit yang sebelum ini baik. Habuk simen dan serpihan plaster turun melalui saluran dan mengeras.",
      },
      {
        title: "Panel akses tertutup oleh perabot terbina dalam",
        body: "Almari dan kabinet dapur yang dipasang selepas serahan sering menutup palka servis. Kami memotong dan menutup semula bukaan akses yang betul, bukan memaksa unit keluar dari siling.",
      },
      {
        title: "Kekangan lif dan waktu selepas kerja",
        body: "Kebanyakan bangunan pusat bandar menyekat kerja berbunyi dan tempahan lif pada hari bekerja. Kami mengesahkan slot dengan pejabat pengurusan sebelum juruteknik dihantar, supaya tiada siapa menunggu.",
      },
    ],
    zh: [
      {
        title: "密闭环境中的生物膜滋生",
        body: "窗户整天关着，烹饪、洗澡甚至呼吸产生的水气留在空气中，凝结在最冷的表面 —— 盘管。交楼才九个月的建筑，风轮上就可能有可见霉斑。",
      },
      {
        title: "装修碎屑堵塞排水",
        body: "楼上装修是「本来没事的机组突然漏水」的常见原因。水泥灰与石膏碎屑顺排水管流下，在管内结硬。",
      },
      {
        title: "检修口被嵌入式橱柜封住",
        body: "交楼后加装的衣柜与厨柜经常盖住检修口。我们会重新开一个规范的检修口再封回，而不是硬从天花板把机组拽出来。",
      },
      {
        title: "电梯与超时施工限制",
        body: "市中心大多数大楼把噪音工程与电梯预约限制在工作日时段。我们在派出技师前就与管理处确认时段，不让客户空等。",
      },
    ],
  },
  access: {
    en: [
      "Service lift must be booked through the management office; we supply the technician name and IC on request.",
      "Loading bay access is usually time-limited — confirm the slot when booking.",
      "Most buildings require a work permit and a refundable deposit from the contractor.",
      "After-hours and weekend work is possible in many towers at a premium set by the building, not by us.",
      "Parking: use visitor bays, not resident bays; we include the nearest paid car park in the quote.",
    ],
    ms: [
      "Lif servis mesti ditempah melalui pejabat pengurusan; kami membekalkan nama juruteknik dan kad pengenalan atas permintaan.",
      "Akses ruang muat biasanya terhad mengikut masa — sahkan slot semasa menempah.",
      "Kebanyakan bangunan memerlukan permit kerja dan deposit boleh pulang daripada kontraktor.",
      "Kerja selepas waktu dan hujung minggu boleh dilakukan di banyak menara dengan caj yang ditetapkan bangunan, bukan oleh kami.",
      "Parking: guna tempat letak pelawat, bukan penduduk; kami masukkan parkir berbayar terdekat dalam sebut harga.",
    ],
    zh: [
      "服务电梯须经管理处预约；我们可按要求提供技师姓名与身份证数据。",
      "卸货区使用通常有时段限制 —— 预约时请一并确认。",
      "多数大楼要求承包商办理施工许可并缴付可退押金。",
      "许多大楼允许加班与周末施工，费用由大楼规定，不由我们加价。",
      "停车：使用访客位而非住户位；最近收费停车场的费用已含在报价内。",
    ],
  },
  nearby: ["bukit-bintang", "mont-kiara", "bangsar", "kampung-baru", "setapak", "cheras"],
  postcodes: ["50000", "50100", "50200", "50300", "50400", "50450", "50500"],
  confirmed: true,
};

export const bukitBintang: AreaContent = {
  slug: "bukit-bintang",
  kind: "commercial",
  name: { en: "Bukit Bintang", ms: "Bukit Bintang", zh: "武吉免登" },
  region: { en: "Kuala Lumpur", ms: "Kuala Lumpur", zh: "吉隆坡" },
  parent: { en: "Kuala Lumpur City Centre", ms: "Pusat Bandar Kuala Lumpur", zh: "吉隆坡市中心" },
  headline: {
    en: "Air-Cond Service in Bukit Bintang",
    ms: "Servis Aircond di Bukit Bintang",
    zh: "武吉免登空调服务",
  },
  summary: {
    en: "Retail, F&B and hospitality units along the Jalan Bukit Bintang spine — serviced early morning or overnight so trading hours are never lost.",
    ms: "Unit runcit, F&B dan hospitaliti di sepanjang Jalan Bukit Bintang — diservis awal pagi atau sepanjang malam supaya waktu perniagaan tidak terjejas.",
    zh: "Jalan Bukit Bintang 沿线的零售、餐饮与酒店单位 —— 安排在清晨或夜间施工，绝不影响营业时段。",
  },
  intro: {
    en: [
      "Bukit Bintang runs on air-cond. A restaurant with a failed ceiling cassette cannot open, a retail floor with a blocked drain starts staining the display, and a hotel room that smells of damp gets a refund request before it gets a repair order.",
      "The units here are also the hardest-worked in the city. Kitchen exhaust heat, mall doors opening onto the street every few seconds, and foot traffic that keeps loads high from 10am to 10pm mean compressors and coils live a shorter life than a residential unit installed the same year.",
      "Practically, that means scheduling. We work inside the two windows these businesses actually have — before 10am or after closing — and we keep a stock of the parts that fail most in F&B environments: fan motors, capacitors and drain pumps. A repair that needs a part ordered from overseas is a repair that costs the outlet a weekend of trading.",
    ],
    ms: [
      "Bukit Bintang bergantung pada aircond. Restoran dengan cassette siling rosak tidak boleh dibuka, tingkat runcit dengan saliran tersumbat mula mengotorkan paparan, dan bilik hotel yang berbau lembap menerima permintaan bayaran balik sebelum menerima pesanan pembaikan.",
      "Unit di sini juga yang paling bekerja keras di bandar ini. Haba ekzos dapur, pintu pusat beli-belah yang terbuka ke jalan setiap beberapa saat, dan lalu lintas kaki yang mengekalkan beban tinggi dari 10 pagi hingga 10 malam bermakna kompressor dan gegelung hidup lebih pendek daripada unit kediaman yang dipasang tahun sama.",
      "Secara praktikal, itu bermakna penjadualan. Kami bekerja dalam dua tetingkap yang benar-benar ada untuk perniagaan ini — sebelum 10 pagi atau selepas tutup — dan kami menyimpan stok alat ganti yang paling kerap rosak dalam persekitaran F&B: motor kipas, kapasitor dan pam saliran. Pembaikan yang memerlukan alat ganti ditempah dari luar negara ialah pembaikan yang merugikan kedai satu hujung minggu perniagaan.",
    ],
    zh: [
      "武吉免登是靠空调运转的。餐厅天花卡式机一坏就开不了门，零售楼层排水一堵就开始弄脏陈列，酒店房间一有潮湿气味，客人会先要求退款才轮到维修单。",
      "这里的机组也是全城最操劳的。厨房排烟的热气、商场大门每隔几秒就开向街道、从早上十点到晚上十点不间断的人流，让压缩机与盘管的寿命比同年安装的住宅机组短得多。",
      "实务上，这就是档期问题。我们只在这类生意真正拥有的两个时段施工 —— 早上十点前，或打烊后 —— 并且常备餐饮环境最常坏的零件：风扇马达、电容与排水泵。需要海外订货的维修，等于让店家损失一个周末的营业额。",
    ],
  },
  buildings: {
    en: [
      "Mall tenancies with concealed ducted units above the shopfront",
      "Street-front F&B lots with ceiling cassettes and kitchen make-up air units",
      "Boutique hotels and short-stay suites with individual fan coils",
      "Upper-floor beauty, clinic and salon units with strict humidity needs",
      "Office suites in mixed-use towers along Jalan Pudu and Jalan Imbi",
    ],
    ms: [
      "Penyewa pusat beli-belah dengan unit berdukting tersembunyi di atas hadapan kedai",
      "Lot F&B menghadap jalan dengan cassette siling dan unit udara tambahan dapur",
      "Hotel butik dan suite penginapan singkat dengan fan coil individu",
      "Unit kecantikan, klinik dan salun di tingkat atas dengan keperluan kelembapan ketat",
      "Suite pejabat dalam menara bercampur sepanjang Jalan Pudu dan Jalan Imbi",
    ],
    zh: [
      "商场租户，店面天花上方设有隐藏式风管机组",
      "临街餐饮单位，配天花卡式机与厨房补风机组",
      "精品酒店与短租套房，配置独立风机盘管",
      "楼上的美容、诊所与发廊单位，对湿度要求严格",
      "Jalan Pudu 与 Jalan Imbi 混合用途大楼内的办公单位",
    ],
  },
  localIssues: {
    en: [
      {
        title: "Grease loading on coils",
        body: "Cooking vapour is pulled into return air and coats the coil fins in a sticky film that dust then binds to. Water alone will not shift it; this is the classic case where a chemical wash is the only fix.",
      },
      {
        title: "Drain pumps failing before drain lines",
        body: "In mall tenancies the indoor unit often sits below the drain outlet, so a small pump lifts condensate. Pump failure looks exactly like a blocked pipe — we test the pump before quoting a pipe run.",
      },
      {
        title: "Compressor short-cycling from door traffic",
        body: "Constant door opening keeps return air warm, the unit never reaches setpoint, and the compressor cycles without rest. The fault is sizing and air balance, not a broken part.",
      },
      {
        title: "Condensate staining on ceilings",
        body: "Long-running units in humid tenancies develop insulation breaks on the drain tray. Water then drips onto ceiling boards and leaves a brown ring that costs more to repaint than the repair.",
      },
    ],
    ms: [
      {
        title: "Gris melekat pada gegelung",
        body: "Wap masakan ditarik ke udara pulangan dan menyaluti sirip gegelung dengan lapisan melekit yang kemudiannya memerangkap habuk. Air sahaja tidak akan menghilangkannya; ini kes klasik di mana cuci kimia satu-satunya penyelesaian.",
      },
      {
        title: "Pam saliran rosak sebelum paip saliran",
        body: "Dalam penyewaan pusat beli-belah, unit dalaman sering berada di bawah alur keluar saliran, jadi pam kecil mengangkat kondensat. Pam rosak kelihatan sama seperti paip tersumbat — kami menguji pam sebelum menyebut harga laluan paip.",
      },
      {
        title: "Kompressor berhenti-mula akibat lalu lintas pintu",
        body: "Pintu yang kerap dibuka mengekalkan udara pulangan hangat, unit tidak mencapai titik set, dan kompressor berbasikal tanpa rehat. Kerosakan ialah saiz dan imbangan udara, bukan alat ganti rosak.",
      },
      {
        title: "Kesan kondensat pada siling",
        body: "Unit yang beroperasi lama dalam penyewaan lembap mengalami kerosakan penebat pada dulang saliran. Air kemudian menitis ke papan siling dan meninggalkan cincin perang yang lebih mahal untuk dicat semula daripada pembaikan itu sendiri.",
      },
    ],
    zh: [
      {
        title: "油垢附着盘管",
        body: "烹饪油烟被回风带入，在盘管翅片上形成黏性薄膜，再吸附灰尘。单用水冲不掉，这正是化学清洗是唯一解法的经典情况。",
      },
      {
        title: "排水泵比排水管更早坏",
        body: "商场租户的室内机常低于排水出口，需要小水泵抽走冷凝水。水泵故障的表现和管路堵塞一模一样 —— 所以我们先测水泵，才报管路工程。",
      },
      {
        title: "门流导致压缩机频繁启停",
        body: "门不断开合让回风持续偏热，机组永远到不了设定温度，压缩机没有休息地反复启停。问题在于冷量与风量平衡，不是零件坏了。",
      },
      {
        title: "冷凝水在天花留下水痕",
        body: "潮湿场所长时间运行的机组，接水盘保温层会破损。水渗到天花板板材上留下褐色水痕，重新油漆的钱往往比维修本身更贵。",
      },
    ],
  },
  access: {
    en: [
      "Mall tenancies need a contractor pass issued by the mall's operations office — allow one working day.",
      "Deliveries and tool trolleys must use the service corridor, not customer escalators.",
      "Work in trading malls is restricted to 10pm–8am; we plan the job to finish before the first staff arrive.",
      "Street-front lots: confirm whether the five-foot way can be closed; DBKL enforcement is active.",
    ],
    ms: [
      "Penyewaan pusat beli-belah memerlukan pas kontraktor daripada pejabat operasi pusat beli-belah — sediakan satu hari bekerja.",
      "Penghantaran dan troli alat mesti menggunakan koridor servis, bukan eskalator pelanggan.",
      "Kerja di pusat beli-belah yang beroperasi terhad kepada 10 malam–8 pagi; kami merancang kerja selesai sebelum staf pertama tiba.",
      "Lot menghadap jalan: sahkan sama ada lima kaki boleh ditutup; penguatkuasaan DBKL aktif.",
    ],
    zh: [
      "商场租户需向商场营运部申请承包商通行证 —— 需预留一个工作日。",
      "送货与工具车必须走服务通道，不可使用顾客扶手电梯。",
      "营业中的商场只允许晚上 10 点至早上 8 点施工；我们安排在第一班员工到达前收工。",
      "临街店铺：请先确认五脚基能否封闭，DBKL 执法频繁。",
    ],
  },
  nearby: ["kuala-lumpur-city", "bangsar", "ampang", "kampung-baru", "cheras"],
  postcodes: ["55100", "50200"],
  confirmed: true,
};
