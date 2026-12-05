import type { AreaContent } from "@/lib/content/types";

/**
 * Kuala Lumpur expansion batch.
 *
 * Localities the owner confirmed are covered but that had no page: the condo
 * belts, the older terrace districts and the industrial edges. Each entry
 * carries a property-type difference, an access difference or a real fault
 * pattern — never just a postcode swap.
 */

export const bukitJalil: AreaContent = {
  slug: "bukit-jalil",
  kind: "town",
  name: { en: "Bukit Jalil", ms: "Bukit Jalil", zh: "武吉加里尔" },
  region: { en: "Kuala Lumpur", ms: "Kuala Lumpur", zh: "吉隆坡" },
  parent: { en: "Bandar Tun Razak", ms: "Bandar Tun Razak", zh: "敦拉萨镇" },
  headline: {
    en: "Air-Cond Service in Bukit Jalil",
    ms: "Servis Aircond di Bukit Jalil",
    zh: "武吉加里尔空调服务",
  },
  summary: {
    en: "A stadium, two universities and a wall of new condominiums — so the work here is split between rented rooms that run all night and towers that have strict lift rules.",
    ms: "Sebuah stadium, dua universiti dan deretan kondominium baharu — jadi kerja di sini terbahagi antara bilik sewa yang beroperasi sepanjang malam dan menara yang mempunyai peraturan lif ketat.",
    zh: "一座体育场、两所大学，加上一整排新公寓 —— 这里的活分成两类：整夜运转的出租房间，以及电梯规定严格的高楼。",
  },
  intro: {
    en: [
      "Bukit Jalil changed shape twice. First it was the sports complex and the empty land around it; then, from about 2012, it became one of the fastest-selling condominium belts in Kuala Lumpur. Almost everything we service here was installed after 2015, which means the faults are young: handover workmanship, undersized pipe runs and units that were sized for a show unit rather than a west-facing bedroom.",
      "The student rental side behaves completely differently. Rooms around the universities are let per room, each with its own 1.0 HP unit, and the tenant pays the electricity. Nobody washes anything, the filters are opaque with dust by the second semester, and every unit runs from evening until morning. A block of eight rooms is one visit for us and a month of cleaner air for the landlord's next intake.",
      "The third thing here is the event calendar. On stadium nights the roads in and out are unusable for hours, so we do not book a Bukit Jalil tower for a Saturday evening and we do not promise a fixed arrival time on those days. We plan around the calendar instead of apologising for it afterwards.",
    ],
    ms: [
      "Bukit Jalil berubah bentuk dua kali. Dahulu ia kompleks sukan dan tanah kosong di sekelilingnya; kemudian, sekitar 2012, ia menjadi salah satu jalur kondominium paling laris di Kuala Lumpur. Hampir semua yang kami servis di sini dipasang selepas 2015, jadi kerosakannya masih muda: mutu kerja serahan, laluan paip bersaiz kecil dan unit yang disaiz untuk rumah contoh, bukan bilik menghadap barat.",
      "Bahagian rumah sewa pelajar berkelakuan sama sekali berbeza. Bilik di sekitar universiti disewakan per bilik, masing-masing dengan unit 1.0 HP sendiri, dan penyewa membayar elektrik. Tiada siapa mencucinya, penapis sudah legap dengan habuk menjelang semester kedua, dan setiap unit beroperasi dari petang hingga pagi. Blok lapan bilik ialah satu lawatan bagi kami dan sebulan udara lebih bersih untuk pengambilan seterusnya.",
      "Perkara ketiga di sini ialah kalendar acara. Pada malam perlawanan di stadium, jalan masuk dan keluar tidak boleh digunakan selama berjam-jam, jadi kami tidak menempah menara Bukit Jalil pada Sabtu petang dan tidak menjanjikan masa ketibaan tetap pada hari itu. Kami merancang mengikut kalendar dan bukan meminta maaf selepas itu.",
    ],
    zh: [
      "武吉加里尔变过两次样子。先是体育园区和周边空地；后来大约从 2012 年起，它成了吉隆坡销售最快的公寓带之一。这里我们清洗的机组几乎都是 2015 年之后装的，所以毛病都很年轻：交屋工艺、管径偏小的管路，以及按展示单位而不是西晒卧室来配的机量。",
      "学生出租那一边完全另一套逻辑。大学周边的房间按房出租，每间一台 1.0 HP，电费租客付。没人清洗，第二个学期滤网就被灰尘糊到不透光，每台机从傍晚开到天亮。八间房对我们是一趟上门，对房东的下一批租客则是一个月更干净的空气。",
      "这里的第三件事是活动日历。体育场有赛事的晚上，进出道路会堵上好几个小时，所以我们不会把武吉加里尔的高楼排在周六傍晚，那种日子也不承诺固定到达时间。我们是照日历排，而不是事后道歉。",
    ],
  },
  buildings: {
    en: [
      "High-rise condominiums from the 2015–2023 handover wave",
      "Per-room rental apartments around the two university campuses",
      "Terrace houses in Taman Bukit Jalil and the older pockets behind the LRT line",
      "Shop-lots along the main spine with clinics and tuition centres above",
      "Serviced residences with concealed fan coils and a single outdoor ledge per unit",
    ],
    ms: [
      "Kondominium bertingkat dari gelombang serahan 2015–2023",
      "Apartmen sewa per bilik di sekitar dua kampus universiti",
      "Rumah teres di Taman Bukit Jalil dan poket lama di belakang laluan LRT",
      "Kedai di sepanjang jalan utama dengan klinik dan pusat tuisyen di atas",
      "Kediaman berperkhidmatan dengan gegelung kipas tersembunyi dan satu birai luar per unit",
    ],
    zh: [
      "2015–2023 年交屋潮落成的高层公寓",
      "两所大学校园周边的按房出租公寓",
      "Taman Bukit Jalil 的排屋与轻轨线后方的老区",
      "主干道旁的店屋，楼上是诊所与补习中心",
      "风机盘管隐藏、每户一条室外机平台的服务式住宅",
    ],
  },
  localIssues: {
    en: [
      {
        title: "Handover faults that surface in year two",
        body: "New towers here are still inside or just past the developer's defect period when the first complaint lands. A flare joint that was never tightened, a drain that was glued but not primed, a condensate pipe that runs uphill for the last half metre. We document what we find so the owner can still claim against the builder.",
      },
      {
        title: "Bedrooms sized for 1.0 HP on a west wall",
        body: "A west-facing bedroom in a glass-fronted tower needs more capacity than the same room facing the corridor. The common result is a unit that runs continuously and never quite reaches the set temperature. We measure the actual load rather than selling a bigger unit on sight.",
      },
      {
        title: "Rental rooms with no maintenance history",
        body: "When a room is let per room, nobody owns the filter. By the time a tenant complains that the room smells, the coil is already fouled and the blower wheel is out of balance. The cheapest fix is a wash every twelve months between tenancies, not a repair after every complaint.",
      },
    ],
    ms: [
      {
        title: "Kerosakan serahan yang muncul pada tahun kedua",
        body: "Menara baharu di sini masih dalam atau baru melepasi tempoh kecacatan pemaju apabila aduan pertama masuk. Sambungan flare yang tidak diketatkan, saliran yang digam tetapi tidak disapu primer, paip kondensat yang menaik pada setengah meter terakhir. Kami dokumen apa yang ditemui supaya pemilik masih boleh menuntut daripada pemaju.",
      },
      {
        title: "Bilik tidur disaiz 1.0 HP di dinding barat",
        body: "Bilik menghadap barat dalam menara berpalis kaca memerlukan kapasiti lebih daripada bilik yang menghadap koridor. Hasil biasa ialah unit yang beroperasi tanpa henti dan tidak pernah cukup sejuk. Kami ukur beban sebenar dan bukan menjual unit lebih besar secara terus.",
      },
      {
        title: "Bilik sewa tanpa sejarah penyelenggaraan",
        body: "Apabila bilik disewakan per bilik, tiada siapa yang bertanggungjawab atas penapis. Apabila penyewa mengadu bilik berbau, gegelung sudah kotor dan roda blower tidak seimbang. Pembaikan termurah ialah cucian setiap dua belas bulan antara penyewa, bukan pembaikan selepas setiap aduan.",
      },
    ],
    zh: [
      {
        title: "第二年才浮现的交屋瑕疵",
        body: "这里的新高楼在第一宗投诉出现时，往往还在或刚过开发商的缺陷保修期。没拧紧的喇叭口接头、上了胶却没涂底剂的排水、最后半公尺往上走的冷凝水管。我们会把查到的写下来，屋主还可以据文件向发展商索赔。",
      },
      {
        title: "西晒墙面却按 1.0 HP 配的卧室",
        body: "玻璃幕墙高楼里朝西的卧室，需要的冷量比朝走廊的同面积房间多。常见结果是机组一直开着也到不了设定温度。我们量实际负荷，而不是一上门就推更大的机。",
      },
      {
        title: "没有保养记录的出租房间",
        body: "按房出租时，没人管滤网。等到租客说房间有味道，盘管早就脏了，风轮也失衡了。最省钱的不是每次投诉后修一次，而是每次换租客之间做一次清洗。",
      },
    ],
  },
  access: {
    en: [
      "Almost every tower here requires a JMB permit, a deposit and a named technician list 24 to 72 hours ahead. Give us the management office number with the booking.",
      "Visitor parking is the usual bottleneck; the loading bay is often the only place a van can stop, and it is booked in slots.",
      "Stadium event days close surrounding roads for hours — a weekday daytime slot or a Saturday morning is far safer.",
      "Outdoor units on the single service ledge need facade access rules checked before anyone leans out; on some blocks only an indoor approach is permitted.",
    ],
    ms: [
      "Hampir setiap menara di sini memerlukan permit JMB, deposit dan senarai nama juruteknik 24 hingga 72 jam lebih awal. Berikan nombor pejabat pengurusan bersama tempahan.",
      "Parkir pelawat ialah penyekat biasa; ruang memuat sering satu-satunya tempat van boleh berhenti, dan ia ditempah dalam slot.",
      "Hari acara stadium menutup jalan sekitar selama berjam-jam — slot siang hari bekerja atau pagi Sabtu jauh lebih selamat.",
      "Unit luar di birai servis tunggal memerlukan peraturan akses fasad disemak sebelum sesiapa menjenguk keluar; pada sesetengah blok hanya pendekatan dari dalam dibenarkan.",
    ],
    zh: [
      "这里几乎每栋高楼都要 JMB 许可证、押金和提前 24 至 72 小时的技师名单。预约时把管理处电话给我们。",
      "访客车位通常是瓶颈；上落货位常常是货车唯一能停的地方，还得排时段。",
      "体育场有赛事的日子周边道路会封几个小时 —— 工作日白天或周六早上安排，安全得多。",
      "室外机在单一检修平台上时，要先确认外墙作业规定；有些楼栋只允许从室内作业。",
    ],
  },
  faqs: {
    en: [
      {
        question: "Can you do all eight rooms in one student rental block?",
        answer:
          "Yes, and it is the cheapest way to do it. Eight wall-mounted units in one block is a half-day job at RM 120 per unit, and the filters, drain and blower all get done in the same pass. Booking between tenancies is better than mid-semester, because a wet wash needs the room empty for a few hours.",
      },
      {
        question: "My Bukit Jalil unit is still under the developer's defect period. Should I wait?",
        answer:
          "Do not wait for a small fault to become a big one, but do report it to the developer first. We photograph and note what we find so the defect claim still has evidence behind it. If the problem is a blocked drain the builder should fix, we say so rather than charging you for it.",
      },
    ],
    ms: [
      {
        question: "Bolehkah anda buat kelapan-lapan bilik dalam satu blok sewa pelajar?",
        answer:
          "Boleh, dan itu cara paling murah. Lapan unit dinding dalam satu blok ialah kerja setengah hari pada RM 120 seunit, dan penapis, saliran serta blower dibuat dalam satu pusingan. Menempah antara penyewa lebih baik daripada pertengahan semester, kerana cucian basah memerlukan bilik kosong beberapa jam.",
      },
      {
        question: "Unit saya di Bukit Jalil masih dalam tempoh kecacatan pemaju. Patut tunggu?",
        answer:
          "Jangan tunggu kerosakan kecil menjadi besar, tetapi laporkan kepada pemaju dahulu. Kami bergambar dan mencatat apa yang ditemui supaya tuntutan kecacatan masih mempunyai bukti. Jika masalahnya saliran tersumbat yang patut dibaiki pemaju, kami beritahu dan bukan mengenakan caj.",
      },
    ],
    zh: [
      {
        question: "一整栋学生出租屋的八间房，能一次做完吗？",
        answer:
          "能，而且这样最便宜。同一栋八台壁挂机是半天工程，每台 RM 120，滤网、排水与风轮一次过做完。在换租客之间预约比学期中好，因为水洗后房间要空几个小时。",
      },
      {
        question: "我在武吉加里尔的机组还在发展商缺陷保修期内，要不要等？",
        answer:
          "不要等小毛病变成大毛病，但要先向发展商报备。我们会拍照并写下发现的问题，让缺陷索赔还有证据。如果问题本就是发展商该修的排水堵塞，我们会直接讲，不会向您收费。",
      },
    ],
  },
  nearby: ["kuala-lumpur-city", "sri-petaling", "kota-kemuning", "bukit-bintang", "cheras"],
  postcodes: ["57000"],
  confirmed: true,
};

export const sriHartamas: AreaContent = {
  slug: "sri-hartamas",
  kind: "subtown",
  name: { en: "Sri Hartamas", ms: "Sri Hartamas", zh: "斯里哈达马斯" },
  region: { en: "Kuala Lumpur", ms: "Kuala Lumpur", zh: "吉隆坡" },
  parent: { en: "Segambut", ms: "Segambut", zh: "泗岩沫" },
  headline: {
    en: "Air-Cond Service in Sri Hartamas",
    ms: "Servis Aircond di Sri Hartamas",
    zh: "斯里哈达马斯空调服务",
  },
  summary: {
    en: "Two different districts in one name: the low-rise shop rows of Desa Sri Hartamas, thick with restaurants, and the older condominiums on the slope behind them.",
    ms: "Dua daerah berbeza dalam satu nama: deretan kedai rendah Desa Sri Hartamas yang padat dengan restoran, dan kondominium lama di lereng bukit di belakangnya.",
    zh: "一个名字两个世界：Desa Sri Hartamas 满街餐厅的低层店屋排，以及后方山坡上的老公寓。",
  },
  intro: {
    en: [
      "Desa Sri Hartamas is a commercial grid built in the 1990s and never really stopped being busy. The shop rows hold restaurants, cafés, clinics and offices, often two or three tenants deep in one building, each with its own split units and its own hours. The grease load in these units is the highest we see anywhere in Kuala Lumpur outside a proper kitchen exhaust system.",
      "Behind it, up the slope, the condominiums date from the same decade. These are the blocks with concealed fan coils above bathroom ceilings, condensate pipes that run through three apartments before reaching a stack, and outdoor units on ledges that were sized for one unit and now hold two. When a stain appears on a ceiling here it can come from a floor above and a wall away.",
      "The tenancy churn is the other constant. A restaurant closes, another opens, and the new tenant inherits units nobody has cleaned in years. We are often asked to make a unit survive a fit-out rather than replace it, and sometimes the honest answer is that the coil is past saving — we say so before the invoice rather than after.",
    ],
    ms: [
      "Desa Sri Hartamas ialah grid komersial yang dibina pada 1990-an dan tidak pernah benar-benar sunyi. Deretan kedai menempatkan restoran, kafe, klinik dan pejabat, selalunya dua atau tiga penyewa dalam satu bangunan, masing-masing dengan unit split dan waktu sendiri. Beban minyak dalam unit ini adalah yang tertinggi kami lihat di Kuala Lumpur di luar sistem ekzos dapur sebenar.",
      "Di belakangnya, di lereng bukit, kondominiumnya dari dekad yang sama. Ini blok dengan gegelung kipas tersembunyi di atas siling bilik air, paip kondensat yang melalui tiga apartmen sebelum sampai ke stok, dan unit luar di birai yang disaiz untuk satu unit tetapi kini memuatkan dua. Apabila kesan muncul pada siling di sini, ia boleh datang dari tingkat atas dan dinding sebelah.",
      "Pusing ganti tenansi ialah satu lagi yang tetap. Sebuah restoran tutup, yang lain buka, dan penyewa baharu mewarisi unit yang tidak dicuci bertahun-tahun. Kami sering diminta memastikan unit bertahan melepasi kerja ubah suai dan bukan menggantikannya, dan kadang-kadang jawapan jujur ialah gegelung sudah tidak boleh diselamatkan — kami beritahu sebelum invois, bukan selepas.",
    ],
    zh: [
      "Desa Sri Hartamas 是 1990 年代建成的商业网格，从来没真正冷清过。店屋排里有餐厅、咖啡馆、诊所和办公室，一栋楼常常叠着两三个租户，各有自己的分体机和营业时间。这里的机组油垢负担，是我们在吉隆坡非专业厨房排烟系统里见过最高的。",
      "后方山坡上的公寓也是同一个年代。这些楼栋的风机盘管藏在浴室天花之上，冷凝水管要穿过三户才接到立管，室外机放在当初只按一台设计的平台、现在硬塞两台。这里天花出现水渍，来源可能是上一层、甚至隔一道墙。",
      "另一个不变的是租户更替。一家餐厅关门，另一家开张，新租户接手的是好几年没人洗过的机组。我们常被要求让机组撑过装修期而不是整台换掉，有时诚实的答案是盘管已经救不回来 —— 我们在开单之前讲，而不是之后。",
    ],
  },
  buildings: {
    en: [
      "Three- and four-storey shop-lots in Desa Sri Hartamas with F&B on the ground floor",
      "1990s condominiums on the slope with concealed fan coils and shared condensate stacks",
      "Small office suites above the shop rows, let to clinics and agencies",
      "Bungalows and semi-Ds in the Hartamas Heights pocket",
      "Serviced apartments with a single outdoor ledge per unit and strict facade rules",
    ],
    ms: [
      "Lot kedai tiga dan empat tingkat di Desa Sri Hartamas dengan F&B di tingkat bawah",
      "Kondominium 1990-an di lereng dengan gegelung kipas tersembunyi dan stok kondensat kongsi",
      "Suit pejabat kecil di atas deretan kedai, disewakan kepada klinik dan agensi",
      "Banglo dan semi-D di poket Hartamas Heights",
      "Apartmen berperkhidmatan dengan satu birai luar per unit dan peraturan fasad yang ketat",
    ],
    zh: [
      "Desa Sri Hartamas 的三、四层店屋，地面层多为餐饮",
      "山坡上的 1990 年代公寓，风机盘管隐藏、冷凝水共用立管",
      "店屋楼上的小型办公室，租给诊所与代理",
      "Hartamas Heights 一带的独立屋与半独立",
      "每户一条室外机平台、外墙规定严格的服务式公寓",
    ],
  },
  localIssues: {
    en: [
      {
        title: "Cooking grease baked onto the coil",
        body: "A restaurant unit two floors above a kitchen is not dealing with dust, it is dealing with aerosolised oil. That film traps dust and sets hard. A standard wash clears the surface and the smell comes back within weeks; only a full overhaul with the coil removed gets it back to bare fin.",
      },
      {
        title: "Condensate that crosses three apartments",
        body: "In these blocks the drain from one unit passes through neighbours' ceilings. When it leaks, the wrong flat gets blamed. We trace the whole run, not just the unit in front of us, because plugging the wrong joint just moves the stain.",
      },
      {
        title: "Outdoor ledges carrying two units where one was designed",
        body: "Second and third units get added over the years and the ledge never grows. Recirculation between the two condensers cuts capacity and cooks the compressor on hot afternoons. Spacing or a deflector is a cheap fix; ignoring it is not.",
      },
    ],
    ms: [
      {
        title: "Minyak masakan yang melekat pada gegelung",
        body: "Unit restoran dua tingkat di atas dapur bukan berhadapan dengan habuk, tetapi dengan minyak berkabus. Lapisan itu memerangkap habuk dan mengeras. Cucian biasa membersihkan permukaan dan bau kembali dalam beberapa minggu; hanya overhaul penuh dengan gegelung ditanggalkan dapat memulihkannya.",
      },
      {
        title: "Kondensat yang melintasi tiga apartmen",
        body: "Dalam blok ini saliran satu unit melalui siling jiran. Apabila bocor, flat yang salah dituduh. Kami mengesan seluruh laluan, bukan hanya unit di depan kami, kerana menutup sambungan yang salah hanya memindahkan kesan.",
      },
      {
        title: "Birai luar memikul dua unit sedangkan satu direka",
        body: "Unit kedua dan ketiga ditambah sepanjang tahun dan birai tidak pernah membesar. Peredaran semula antara dua kondenser mengurangkan kapasiti dan memasak kompresor pada petang panas. Jarak atau pemesong ialah pembaikan murah; mengabaikannya tidak.",
      },
    ],
    zh: [
      {
        title: "油烟烤在盘管上",
        body: "厨房楼上的餐厅机组面对的不是灰尘，而是雾化的油。那层油膜抓住灰尘并硬化。普通清洗只清表面，几周后味道又回来；只有把盘管拆下来大修，才能恢复见金属的翅片。",
      },
      {
        title: "穿过三户的冷凝水管",
        body: "这些楼栋里，一户的排水会穿过邻居的天花。一旦漏水，被怪罪的常是错的那一户。我们查整条管路，而不只是眼前这台机，因为堵错一个接头只是把水渍挪个地方。",
      },
      {
        title: "一条平台塞两台机",
        body: "多年来陆续加第二、第三台，平台却不会变大。两台冷凝器之间回流，热天的下午直接削掉冷量、烤坏压缩机。拉开间距或加导流是便宜的解法；放着不管不是。",
      },
    ],
  },
  access: {
    en: [
      "Shop-row work is best booked before 10am or after 4pm; the loading bays are occupied all day and the units are above the busiest tables.",
      "Condominiums here enforce work hours, usually weekdays only, and many require a deposit for lift protection.",
      "Basement car parks have height limits — tell us if your unit needs a ladder longer than two metres so we bring the right vehicle.",
      "Some shop-lots have no rear access; the outdoor unit is reached from the front, which means a permit from the landlord to work over the street.",
    ],
    ms: [
      "Kerja deretan kedai paling baik ditempah sebelum 10 pagi atau selepas 4 petang; ruang memuat penuh sepanjang hari dan unit berada di atas meja paling sibuk.",
      "Kondominium di sini menguatkuasakan waktu kerja, biasanya hari bekerja sahaja, dan banyak memerlukan deposit untuk perlindungan lif.",
      "Parkir bawah tanah mempunyai had ketinggian — beritahu jika unit anda memerlukan tangga melebihi dua meter supaya kami bawa kenderaan yang sesuai.",
      "Sesetengah lot kedai tiada akses belakang; unit luar dicapai dari depan, bermakna perlu kebenaran tuan tanah untuk bekerja di atas jalan.",
    ],
    zh: [
      "店屋排的活最好约在早上 10 点前或下午 4 点后；上落货位整天被占，机组又正好在最忙的桌位上方。",
      "这里的公寓会限制施工时间，通常只准工作日，很多还要收升降机保护押金。",
      "地下停车场有限高 —— 如果您的机组需要两米以上的梯子，请先讲，我们换对的车。",
      "有些店屋没有后巷；室外机要从前面作业，也就是要业主同意在街道上方施工。",
    ],
  },
  faqs: {
    en: [
      {
        question: "A restaurant unit in Desa Sri Hartamas smells even after a wash. Why?",
        answer:
          "Because a wash reaches the coil face, not the space behind it. Cooking oil film sits on both sides of the fins and inside the blower housing, and that is where the smell lives. A chemical overhaul removes the coil and blower, strips them, and reassembles — it is a longer visit and priced separately from a wash.",
      },
      {
        question: "The ceiling stain in my apartment comes from upstairs, not from my unit. Will you still check?",
        answer:
          "Yes. On these blocks the drain from an upper unit runs through your ceiling, so the leak often belongs to a neighbour. We trace the pipe run and photograph where it enters and leaves, so the management office has something factual to act on instead of two owners arguing.",
      },
    ],
    ms: [
      {
        question: "Unit restoran di Desa Sri Hartamas masih berbau walaupun sudah dicuci. Kenapa?",
        answer:
          "Kerana cucian hanya sampai ke permukaan gegelung, bukan ruang di belakangnya. Filem minyak masakan berada pada kedua-dua belah sirip dan di dalam selongsong blower, dan di situlah bau itu tinggal. Overhaul kimia menanggalkan gegelung dan blower, membersihkannya dan memasang semula — lawatan lebih panjang dan disebut berasingan daripada cucian.",
      },
      {
        question: "Kesan siling di apartmen saya datang dari tingkat atas, bukan unit saya. Anda masih periksa?",
        answer:
          "Ya. Dalam blok ini saliran unit atas melalui siling anda, jadi kebocoran sering milik jiran. Kami mengesan laluan paip dan bergambar di titik masuk dan keluar, supaya pejabat pengurusan mempunyai fakta untuk bertindak, bukan dua pemilik berbalah.",
      },
    ],
    zh: [
      {
        question: "Desa Sri Hartamas 的餐厅机组洗完还是有味道，为什么？",
        answer:
          "因为清洗只到盘管表面，到不了盘管背后。油膜附着在翅片两面和风轮壳里，味道就住在那里。化学大修会把盘管与风轮拆下来彻底清洗再装回 —— 工时更长，和普通清洗分开报价。",
      },
      {
        question: "我家的天花水渍是楼上漏的，不是我这一台，你们也查吗？",
        answer:
          "查。这些楼栋里上层的排水穿过您的天花，漏点往往属于邻居。我们会追整条管路，拍下进出位置，让管理处有事实可依，而不是两位业主各说各话。",
      },
    ],
  },
  nearby: ["mont-kiara", "kuala-lumpur-city", "segambut", "bandar-menjalara", "bangsar"],
  postcodes: ["50480", "51200"],
  confirmed: true,
};

export const desaParkcity: AreaContent = {
  slug: "desa-parkcity",
  kind: "subtown",
  name: { en: "Desa ParkCity", ms: "Desa ParkCity", zh: "帝沙公园城" },
  region: { en: "Kuala Lumpur", ms: "Kuala Lumpur", zh: "吉隆坡" },
  parent: { en: "Segambut", ms: "Segambut", zh: "泗岩沫" },
  headline: {
    en: "Air-Cond Service in Desa ParkCity",
    ms: "Servis Aircond di Desa ParkCity",
    zh: "帝沙公园城空调服务",
  },
  summary: {
    en: "A gated township where the paperwork matters more than the pipework: registered contractors, scheduled hours, and no changes anyone can see from the street.",
    ms: "Bandar berpagar di mana dokumen lebih penting daripada paip: kontraktor berdaftar, waktu berjadual, dan tiada perubahan yang kelihatan dari jalan.",
    zh: "围篱城镇里，文件比管路更重要：须登记承包商、限定时段，而且从街上不能看出任何改动。",
  },
  intro: {
    en: [
      "Desa ParkCity is managed as one estate rather than a collection of projects. Guards at the gate, a single set of building rules, and a maintenance office that expects a registered contractor, an insurance certificate and a named technician before anyone is allowed past the barrier. That is a good thing for the residents and a real constraint for a service visit.",
      "The stock runs from linked houses and semi-Ds in the older phases to the towers around The Waterfront, all built within roughly fifteen years of each other. Handover quality is generally better than average for Kuala Lumpur, but the design of the towers creates its own problem: one narrow outdoor ledge per unit, often recessed behind a screen, with almost no clearance to the wall.",
      "That recessed ledge is why we ask what the outdoor unit looks like before booking. If it sits behind a fixed louvre panel, the panel comes off first, and on some blocks that needs the management office to sign off. Better to know on the phone than to arrive with a ladder and no permission.",
    ],
    ms: [
      "Desa ParkCity diuruskan sebagai satu estet dan bukan himpunan projek. Pengawal di pintu, satu set peraturan bangunan, dan pejabat penyelenggaraan yang menjangka kontraktor berdaftar, sijil insurans dan nama juruteknik sebelum sesiapa dibenarkan melepasi penghadang. Itu baik untuk penduduk dan kekangan sebenar untuk lawatan servis.",
      "Stoknya merangkumi rumah berangkai dan semi-D di fasa lama hingga menara di sekitar The Waterfront, semuanya dibina dalam lingkungan kira-kira lima belas tahun. Mutu serahan umumnya lebih baik daripada purata Kuala Lumpur, tetapi reka bentuk menaranya mencipta masalah sendiri: satu birai luar sempit per unit, sering tersorok di belakang skrin, hampir tiada ruang ke dinding.",
      "Birai tersorok itulah sebabnya kami bertanya rupa unit luar sebelum menempah. Jika ia berada di belakang panel louvre tetap, panel itu perlu dibuka dahulu, dan pada sesetengah blok ia memerlukan kelulusan pejabat pengurusan. Lebih baik tahu di telefon daripada tiba dengan tangga tanpa kebenaran.",
    ],
    zh: [
      "帝沙公园城是当作一个园区来管，而不是一堆各自为政的项目。门口有保安，一套统一的大楼规定，维修处要求承包商先登记、有保险证明、有指定技师名单才能过闸。这对住户是好事，对上门服务却是实实在在的限制。",
      "这里的房子从早期的连栋屋、半独立，到 The Waterfront 周边的高楼，前后大约十五年内建成。交屋质量比吉隆坡平均好，但高楼的设计自带问题：每户只有一条狭窄的室外机平台，常常藏在格栅后面，离墙几乎没有间距。",
      "就是因为这种内凹平台，我们在预约前会先问室外机长什么样。如果它在固定的百叶格栅后面，就要先拆格栅，有些楼栋还得管理处签字同意。在电话里先弄清楚，总比带着梯子到场却没许可好。",
    ],
  },
  buildings: {
    en: [
      "Linked houses and semi-Ds in the older phases, with rear utility courtyards",
      "High-rise towers around The Waterfront with one recessed ledge per unit",
      "Low-rise apartments with communal corridors and louvred service shafts",
      "Shop-lots at the township entrances, mostly clinics, cafés and tuition centres",
      "Clubhouse and community facilities with cassette units in the function rooms",
    ],
    ms: [
      "Rumah berangkai dan semi-D di fasa lama, dengan halaman utiliti belakang",
      "Menara tinggi di sekitar The Waterfront dengan satu birai tersorok per unit",
      "Apartmen rendah dengan koridor komunal dan syaf servis berlouvre",
      "Kedai di pintu masuk bandar, kebanyakannya klinik, kafe dan pusat tuisyen",
      "Rumah kelab dan kemudahan komuniti dengan unit kaset di bilik fungsi",
    ],
    zh: [
      "早期阶段的连栋屋与半独立，后院带杂役区",
      "The Waterfront 周边的高楼，每户一条内凹平台",
      "低层公寓，共用走廊与百叶检修井",
      "城镇入口的店屋，多为诊所、咖啡馆与补习中心",
      "会所与社区设施，多功能室里用嵌入式机组",
    ],
  },
  localIssues: {
    en: [
      {
        title: "Recessed ledges with no clearance",
        body: "A condenser boxed into a louvred recess pulls its own hot air back in. Capacity drops, the compressor runs longer, and the unit fails years early. Cleaning the coil restores some of it; nothing restores the airflow except opening the louvres or relocating the unit, and that needs approval.",
      },
      {
        title: "Rules that stop work mid-job",
        body: "Hours are limited, drilling into the facade is restricted, and a work permit is per technician. Turning up with one name on the list and two people on site ends the visit. Every booking here is checked against the estate's current rules before the crew is assigned.",
      },
      {
        title: "Fifteen-year-old drain lines in towers",
        body: "The condensate pipe in these towers is now at the age where the first joints fail. A leak shows up as a damp patch in the corridor ceiling two floors below, which makes the source hard to find. We test the drain run under load, not just at the unit.",
      },
    ],
    ms: [
      {
        title: "Birai tersorok tanpa ruang",
        body: "Kondenser yang terkepung dalam ruang berlouvre menyedut semula udara panasnya sendiri. Kapasiti menurun, kompresor berjalan lebih lama, dan unit gagal lebih awal. Mencuci gegelung memulihkan sebahagiannya; tiada yang memulihkan aliran udara melainkan membuka louvre atau memindahkan unit, dan itu memerlukan kelulusan.",
      },
      {
        title: "Peraturan yang menghentikan kerja di tengah jalan",
        body: "Waktu terhad, penggerudian fasad dilarang, dan permit kerja adalah per juruteknik. Hadir dengan satu nama dalam senarai tetapi dua orang di tapak menamatkan lawatan. Setiap tempahan di sini disemak dengan peraturan estet semasa sebelum krew ditugaskan.",
      },
      {
        title: "Laluan saliran berusia lima belas tahun di menara",
        body: "Paip kondensat di menara ini kini pada usia di mana sambungan pertama mula gagal. Kebocoran muncul sebagai tampalan lembap pada siling koridor dua tingkat di bawah, menjadikan sumbernya sukar dicari. Kami menguji laluan saliran di bawah beban, bukan hanya pada unit.",
      },
    ],
    zh: [
      {
        title: "没有间隙的内凹平台",
        body: "被困在百叶格栅里的冷凝器会把自己排出的热气吸回去。冷量下降、压缩机运转更久、提前几年报废。清洗盘管能挽回一部分；除了打开格栅或移位，没有任何办法恢复风量，而移位要审批。",
      },
      {
        title: "做到一半被规定叫停",
        body: "施工有时段限制，外墙不许随意钻孔，工作许可按技师姓名发。名单上一个人、现场来了两个，这趟就结束了。这里每一单在派工之前，都会先核对园区现行规定。",
      },
      {
        title: "十五年的冷凝水管",
        body: "这些高楼的冷凝水管已经到了第一批接头开始失效的年纪。漏水表现为楼下两层走廊天花的湿痕，来源很难找。我们会在负荷下测整条排水，而不只看机组那一头。",
      },
    ],
  },
  access: {
    en: [
      "Guard-house registration is compulsory for every visit: vehicle plate, technician names and the unit number are taken at the barrier.",
      "Work permits are usually issued per technician and per day, so the crew size on the booking must match the crew that arrives.",
      "Estate work hours apply to all trades, including ours — weekday daytime only, so the booking follows the estate's calendar, not ours.",
      "Facade panels and louvres need written approval from the maintenance office before removal — we ask for it as part of the booking, not on the day.",
    ],
    ms: [
      "Pendaftaran pondok pengawal adalah wajib bagi setiap lawatan: plat kenderaan, nama juruteknik dan nombor unit diambil di penghadang.",
      "Permit kerja biasanya dikeluarkan per juruteknik dan per hari, jadi saiz krew dalam tempahan mesti sepadan dengan krew yang tiba.",
      "Waktu kerja estet terpakai untuk semua tukang, termasuk kami — siang hari bekerja sahaja, jadi tempahan ikut kalendar estet, bukan kalendar kami.",
      "Panel fasad dan louvre memerlukan kelulusan bertulis daripada pejabat penyelenggaraan sebelum ditanggalkan — kami minta sebagai sebahagian tempahan, bukan pada hari itu.",
    ],
    zh: [
      "每次上门都要在保安亭登记：车牌、技师姓名和单位号码都在闸口记录。",
      "工作许可通常按技师、按天发，所以预约上的施工人数必须和到场人数一致。",
      "园区的施工时段对所有工种都适用，包括我们 —— 只限工作日白天，所以预约要跟着园区的日历走，不是我们的。",
      "拆外墙格栅或面板前需要维修处书面同意 —— 我们在预约阶段就一并申请，而不是当天才问。",
    ],
  },
  faqs: {
    en: [
      {
        question: "Does the estate need to approve a normal service visit?",
        answer:
          "For an indoor-only service, registration at the guardhouse is normally enough. Anything touching the facade — removing a louvre panel, working from a ledge, replacing an outdoor unit — needs written approval from the maintenance office, and we ask for it when you book so the day is not lost at the barrier.",
      },
      {
        question: "Why does my Desa ParkCity unit lose cooling in the afternoon?",
        answer:
          "Usually because the condenser sits in a recessed louvred box and cannot reject its own heat. As the day heats up, the air it draws in gets hotter, so capacity falls exactly when you need it. The fix is airflow, not refrigerant — a bigger gas charge hides the problem for a month and then returns.",
      },
    ],
    ms: [
      {
        question: "Adakah estet perlu meluluskan lawatan servis biasa?",
        answer:
          "Untuk servis dalaman sahaja, pendaftaran di pondok pengawal biasanya memadai. Apa-apa yang menyentuh fasad — menanggalkan panel louvre, bekerja dari birai, mengganti unit luar — memerlukan kelulusan bertulis daripada pejabat penyelenggaraan, dan kami memintanya semasa anda menempah supaya hari itu tidak hilang di penghadang.",
      },
      {
        question: "Kenapa unit saya di Desa ParkCity hilang penyejukan pada waktu petang?",
        answer:
          "Biasanya kerana kondenser berada dalam kotak louvre tersorok dan tidak dapat membuang habanya sendiri. Apabila hari makin panas, udara yang disedutnya lebih panas, jadi kapasiti jatuh tepat ketika anda memerlukannya. Penyelesaiannya aliran udara, bukan refrigeran — cas gas lebih banyak menyembunyikan masalah sebulan kemudian kembali.",
      },
    ],
    zh: [
      {
        question: "一般的清洗上门也需要园区批准吗？",
        answer:
          "只在室内作业的话，保安亭登记通常就够。任何动到外墙的 —— 拆百叶面板、在平台上作业、更换室外机 —— 都要维修处书面同意，我们在您预约时就一并申请，免得当天在闸口被挡。",
      },
      {
        question: "我帝沙公园城的机组为什么下午就不冷？",
        answer:
          "通常是因为冷凝器装在带百叶的内凹箱里，排不掉自己的热。白天越热，它吸进去的空气也越热，正好在最需要冷的时候冷量掉下来。解法是风量，不是雪种 —— 多加雪种只是把问题压一个月，然后照样回来。",
      },
    ],
  },
  nearby: ["bandar-menjalara", "kepong", "segambut", "mont-kiara", "kota-damansara"],
  postcodes: ["52200"],
  confirmed: true,
};

export const bandarMenjalara: AreaContent = {
  slug: "bandar-menjalara",
  kind: "subtown",
  name: { en: "Bandar Menjalara", ms: "Bandar Menjalara", zh: "孟加拉拉镇" },
  region: { en: "Kuala Lumpur", ms: "Kuala Lumpur", zh: "吉隆坡" },
  parent: { en: "Kepong", ms: "Kepong", zh: "甲洞" },
  headline: {
    en: "Air-Cond Service in Bandar Menjalara",
    ms: "Servis Aircond di Bandar Menjalara",
    zh: "孟加拉拉镇空调服务",
  },
  summary: {
    en: "Dense mid-rise living on the Kepong side — a lot of two- and three-bedroom units installed at handover, and JMBs that control when anyone can touch them.",
    ms: "Kediaman sederhana tinggi yang padat di sebelah Kepong — banyak unit dua dan tiga bilik yang dipasang semasa serahan, dan JMB yang mengawal bila sesiapa boleh menyentuhnya.",
    zh: "甲洞这一侧的密集中层住宅 —— 大量交屋时统一安装的两房、三房机组，加上决定何时能施工的 JMB。",
  },
  intro: {
    en: [
      "Bandar Menjalara grew as an extension of Kepong rather than as a planned township, and it shows in the mix. Condominium towers sit directly behind 1980s terrace rows, the shop-lots on the main road are busy all day, and the side streets are narrow enough that a second van turns a simple job into a parking negotiation.",
      "Most of the residential units here were installed by the developer and have never been touched since. That means the same two failures repeat block after block: a drain that was run with too little fall and clogs at the same elbow every eighteen months, and an outdoor unit mounted so close to the wall that the coil face never gets cleaned because nobody can reach it.",
      "The JMBs are active, which is both good and inconvenient. Deposits, technician lists and week-day-only hours are normal, and a few blocks insist the outdoor unit is only accessible with a rope access plan. We book those blocks with the extra time they actually need instead of promising a one-hour stop.",
    ],
    ms: [
      "Bandar Menjalara berkembang sebagai lanjutan Kepong dan bukan bandar terancang, dan itu kelihatan dalam campurannya. Menara kondominium terletak betul-betul di belakang deretan teres 1980-an, lot kedai di jalan utama sibuk sepanjang hari, dan jalan sisinya cukup sempit sehingga van kedua menjadikan kerja mudah satu urusan parkir.",
      "Kebanyakan unit kediaman di sini dipasang oleh pemaju dan tidak pernah disentuh sejak itu. Ini bermakna dua kegagalan yang sama berulang blok demi blok: saliran yang dipasang dengan terlalu sedikit kecerunan dan tersumbat pada siku yang sama setiap lapan belas bulan, dan unit luar yang dipasang terlalu hampir ke dinding sehingga muka gegelung tidak pernah dicuci kerana tiada siapa dapat mencapainya.",
      "JMB di sini aktif, yang baik dan juga menyusahkan. Deposit, senarai juruteknik dan waktu hari bekerja sahaja adalah biasa, dan beberapa blok menegaskan unit luar hanya boleh dicapai dengan pelan akses tali. Kami menempah blok itu dengan masa tambahan yang memang diperlukan dan bukan menjanjikan persinggahan sejam.",
    ],
    zh: [
      "孟加拉拉镇是甲洞向外长出来的，不是规划出来的城镇，这一点从混杂的街景就看得出。公寓高楼就贴在 1980 年代的排屋后面，大路旁的店屋整天繁忙，小巷窄到第二辆货车一来，简单的一单就变成停车谈判。",
      "这里的住宅机组多半是发展商交屋时装上的，之后从来没动过。所以同样的两个毛病一栋接一栋：排水坡度不够，每十八个月在同一个弯头堵一次；室外机贴墙太近，盘管那一面永远清不到，因为根本没人够得着。",
      "这里的 JMB 很积极，这既是好事也是麻烦。押金、技师名单、只准工作日施工都是常态，还有几栋坚持室外机只能靠绳索作业方案接近。这类楼栋我们会按实际需要多留时间预约，而不是承诺一小时搞定。",
    ],
  },
  buildings: {
    en: [
      "Mid-rise condominiums from the late 1990s and 2000s, mostly two and three bedrooms",
      "1980s terrace rows behind the towers, many with a single unit added later",
      "Shop-lots on the main road with restaurants and tuition centres above",
      "Walk-up flats with external ledges and no lift",
      "Small office units above the shop rows, used by clinics and agencies",
    ],
    ms: [
      "Kondominium sederhana tinggi dari lewat 1990-an dan 2000-an, kebanyakannya dua dan tiga bilik",
      "Deretan teres 1980-an di belakang menara, banyak dengan satu unit ditambah kemudian",
      "Lot kedai di jalan utama dengan restoran dan pusat tuisyen di atas",
      "Flat tanpa lif dengan birai luar",
      "Unit pejabat kecil di atas deretan kedai, digunakan klinik dan agensi",
    ],
    zh: [
      "1990 年代末至 2000 年代的中层公寓，多为两房与三房",
      "高楼后方的 1980 年代排屋，很多后来加装了一台",
      "大路旁店屋，楼上是餐厅与补习中心",
      "没有升降机的组屋，室外机在外墙平台上",
      "店屋楼上的小型办公室，诊所与代理使用",
    ],
  },
  localIssues: {
    en: [
      {
        title: "One elbow that clogs every eighteen months",
        body: "The same drain route repeats across these blocks because they were built by the same contractors. When the fall is short, the water sits in one elbow and slimes up. A proper flush with the correct gradient reset buys years; another poke with a wire buys months.",
      },
      {
        title: "Outdoor units nobody can reach",
        body: "Brackets mounted at the wrong height leave no gap for a hand, let alone a cleaning head. The coil then runs fouled for years and the fault is blamed on the gas. We tell you whether the bracket needs moving, and what that involves with your management.",
      },
      {
        title: "Second units added without a load check",
        body: "When a family adds a unit to a third bedroom, the outdoor condenser often stays the same size as before. The result is two rooms fighting over one condenser on hot nights. Matching the condenser to the actual number of indoor units is cheaper than replacing compressors.",
      },
    ],
    ms: [
      {
        title: "Satu siku yang tersumbat setiap lapan belas bulan",
        body: "Laluan saliran yang sama berulang di blok ini kerana dibina oleh kontraktor yang sama. Apabila kecerunan pendek, air terkumpul dalam satu siku dan berlendir. Bilasan betul dengan kecerunan yang dibetulkan membeli beberapa tahun; cucuk dengan dawai hanya membeli beberapa bulan.",
      },
      {
        title: "Unit luar yang tiada siapa dapat capai",
        body: "Pendakap yang dipasang pada ketinggian salah tidak meninggalkan ruang untuk tangan, apalagi kepala pencuci. Gegelung kemudian beroperasi kotor bertahun-tahun dan kesalahannya dituduh pada gas. Kami beritahu sama ada pendakap perlu dialihkan, dan apa yang terlibat dengan pengurusan anda.",
      },
      {
        title: "Unit kedua ditambah tanpa semakan beban",
        body: "Apabila keluarga menambah unit di bilik ketiga, kondenser luar sering kekal saiz lama. Hasilnya dua bilik berebut satu kondenser pada malam panas. Memadankan kondenser dengan bilangan unit dalaman sebenar lebih murah daripada mengganti kompresor.",
      },
    ],
    zh: [
      {
        title: "每十八个月堵一次的弯头",
        body: "这些楼栋是同一批承包商建的，排水走向一模一样。坡度不够时，水积在一个弯头里发黏发臭。按正确坡度重新彻底冲洗能用好几年；再用铁线捅一捅只顶几个月。",
      },
      {
        title: "没人够得着的室外机",
        body: "支架装在错误高度，连手都伸不进去，更别说清洗头。盘管就这样脏着跑好几年，最后怪到雪种头上。我们会讲清楚支架要不要移位，以及在您管理处那边需要办什么。",
      },
      {
        title: "加装机却没核算负荷",
        body: "家里给第三间房加一台机时，室外冷凝器常常还是原来那台。结果是热夜两间房抢一台冷凝器。按实际室内机台数配好冷凝器，比换压缩机便宜得多。",
      },
    ],
  },
  access: {
    en: [
      "Most condominium blocks require the technician's name and vehicle number to be submitted a day ahead; a walk-in crew is turned away.",
      "Working hours are usually weekdays 9am to 5pm, with some blocks stopping all drilling after 4pm.",
      "Side streets off the main road are narrow — double parking is the norm, so allow for a longer stop than the job itself takes.",
      "Walk-up flats with external ledges need the unit secured before anyone works at the window; we do not work from an open ledge unroped.",
    ],
    ms: [
      "Kebanyakan blok kondominium memerlukan nama juruteknik dan nombor kenderaan dihantar sehari lebih awal; krew yang datang tanpa pemberitahuan akan dihalang.",
      "Waktu kerja biasanya hari bekerja 9 pagi hingga 5 petang, dengan sesetengah blok menghentikan semua penggerudian selepas 4 petang.",
      "Jalan sisi dari jalan utama sempit — parkir berganda adalah norma, jadi sediakan masa berhenti lebih lama daripada kerja itu sendiri.",
      "Flat tanpa lif dengan birai luar memerlukan unit dikunci sebelum sesiapa bekerja di tingkap; kami tidak bekerja dari birai terbuka tanpa tali.",
    ],
    zh: [
      "多数公寓要提前一天提交技师姓名与车牌；临时到场的队伍会被挡回。",
      "施工时间一般是工作日 9 点到 5 点，有些楼栋下午 4 点后一律不准钻孔。",
      "大路旁的小巷很窄，双重停车是常态，所以停留时间要比工程本身更长。",
      "室外机在平台的组屋，作业前要先把机组固定；我们不站在没有保护的平台上干活。",
    ],
  },
  faqs: {
    en: [
      {
        question: "My drain clogs every year or so. Is that just how it is?",
        answer:
          "No, it is how it was installed. A short fall or a badly glued elbow means water sits and slimes instead of draining away. We flush the whole run, check the gradient and reset the elbow where it is accessible, which usually turns an annual blockage into a problem that does not come back on schedule.",
      },
      {
        question: "Can one visit cover a whole three-bedroom unit in Menjalara?",
        answer:
          "Yes. Three indoor units typically take two to three hours together, and the shared outdoor condenser gets its coil cleaned in the same visit. If the block needs a permit with a day's notice, book the whole flat at once rather than one room at a time — the second visit costs the same permit again.",
      },
    ],
    ms: [
      {
        question: "Saliran saya tersumbat setiap tahun. Memang begitu keadaannya?",
        answer:
          "Tidak, itu cara ia dipasang. Kecerunan pendek atau siku yang digam buruk menyebabkan air bertakung dan berlendir bukan mengalir pergi. Kami membilas seluruh laluan, memeriksa kecerunan dan membetulkan siku jika boleh dicapai, yang biasanya menukar penyumbatan tahunan kepada masalah yang tidak kembali mengikut jadual.",
      },
      {
        question: "Bolehkah satu lawatan meliputi seluruh unit tiga bilik di Menjalara?",
        answer:
          "Boleh. Tiga unit dalaman biasanya mengambil dua hingga tiga jam bersama, dan kondenser luar yang dikongsi dicuci gegelungnya dalam lawatan sama. Jika blok memerlukan permit dengan notis sehari, tempah seluruh flat sekali gus dan bukan bilik demi bilik — lawatan kedua mengenakan permit yang sama sekali lagi.",
      },
    ],
    zh: [
      {
        question: "我家排水每年堵一次，是不是本来就这样？",
        answer:
          "不是，是安装的问题。坡度太短或弯头涂胶不良，水就会积住发黏而不是流走。我们会冲洗整条管路、检查坡度，在够得着的地方把弯头重新做，通常就把「每年一堵」变成不再按时间表回来。",
      },
      {
        question: "孟加拉拉的三房单位可以一次做完吗？",
        answer:
          "可以。三台室内机一起做通常两到三个小时，共用的室外冷凝器也在同一趟里清洗。如果楼栋要提前一天申请许可，就整间一次约好，别一间一间做 —— 第二趟要再付一次许可的麻烦。",
      },
    ],
  },
  nearby: ["kepong", "desa-parkcity", "segambut", "mont-kiara", "setapak"],
  postcodes: ["52200"],
  confirmed: true,
};

export const segambut: AreaContent = {
  slug: "segambut",
  kind: "town",
  name: { en: "Segambut", ms: "Segambut", zh: "泗岩沫" },
  region: { en: "Kuala Lumpur", ms: "Kuala Lumpur", zh: "吉隆坡" },
  parent: { en: "Segambut", ms: "Segambut", zh: "泗岩沫" },
  headline: {
    en: "Air-Cond Service in Segambut",
    ms: "Servis Aircond di Segambut",
    zh: "泗岩沫空调服务",
  },
  summary: {
    en: "Old Kuala Lumpur mixed with working industry — terrace houses, timber workshops and light factories in the same grid, often on the same electricity supply.",
    ms: "Kuala Lumpur lama bercampur dengan industri sebenar — rumah teres, bengkel kayu dan kilang ringan dalam grid yang sama, sering pada bekalan elektrik yang sama.",
    zh: "老吉隆坡与生产性工业混在一起 —— 排屋、木工坊与轻工厂在同一片街区，常常还共用一个电源。",
  },
  intro: {
    en: [
      "Segambut is one of the last places in Kuala Lumpur where a residential street and a working workshop share a back lane. That mix is the whole character of the area, and it is also why a single answer about air-conditioning here is impossible. A 1970s terrace with a single unit and a timber workshop running a 3.0 HP for twelve hours a day are two entirely different jobs on the same street.",
      "The housing stock is old and often extended. Original units have been replaced, then added to, then the extension was built over the outdoor unit's service access. We regularly find a condenser that cannot be reached without moving a washing machine or taking down a shelf somebody built in 1998.",
      "The industrial side has its own rhythm. Workshops want the unit working before the morning shift and are not interested in a two-hour wash in the middle of it. We book those around the shift, and we are honest when a workshop unit is simply undersized for the heat load it is carrying and a wash will not change it.",
    ],
    ms: [
      "Segambut ialah salah satu tempat terakhir di Kuala Lumpur di mana jalan kediaman dan bengkel beroperasi berkongsi lorong belakang. Campuran itu ialah keseluruhan watak kawasan ini, dan ia juga sebabnya satu jawapan tunggal tentang penghawa dingin di sini mustahil. Teres 1970-an dengan satu unit dan bengkel kayu yang menjalankan 3.0 HP dua belas jam sehari ialah dua kerja yang sama sekali berbeza di jalan yang sama.",
      "Stok perumahannya lama dan sering diperluas. Unit asal telah diganti, kemudian ditambah, kemudian sambungan dibina di atas akses servis unit luar. Kami kerap menemui kondenser yang tidak boleh dicapai tanpa mengalihkan mesin basuh atau menanggalkan rak yang dibina pada 1998.",
      "Bahagian industri mempunyai rentaknya sendiri. Bengkel mahu unit berfungsi sebelum syif pagi dan tidak berminat dengan cucian dua jam di tengahnya. Kami menempah mengikut syif, dan kami jujur apabila unit bengkel memang tidak cukup besar untuk beban haba yang dipikulnya dan cucian tidak akan mengubahnya.",
    ],
    zh: [
      "泗岩沫是吉隆坡最后几个住宅街与生产工坊共用后巷的地方之一。这种混杂就是这个区的性格，也正是这里不可能用一句话讲完空调的原因。1970 年代的排屋只装一台，与每天开十二小时的木工坊 3.0 HP，在同一条街上完全是两回事。",
      "这里的房子老，而且多半扩建过。原装机换过、加过，然后扩建就盖在室外机检修位上方。我们经常遇到冷凝器要先把洗衣机挪开、或拆掉屋主 1998 年钉的架子才够得着。",
      "工业那一侧有自己的节奏。工坊要机组在早班开始前就正常，不在乎中途来两个小时的清洗。这类我们照班表排，也会老实讲：有些工坊机组对现场热负荷来说根本不够大，洗多少次都改不了。",
    ],
  },
  buildings: {
    en: [
      "1970s and 1980s terrace houses, most with extensions and a second unit",
      "Timber and metal workshops with high ceilings and heavy daily run hours",
      "Light factories and warehouses with small attached office blocks",
      "Newer mid-rise apartments on the edges of the industrial lots",
      "Shophouses along the main road, mixing food premises with hardware and parts shops",
    ],
    ms: [
      "Rumah teres 1970-an dan 1980-an, kebanyakannya dengan sambungan dan unit kedua",
      "Bengkel kayu dan logam dengan siling tinggi dan jam operasi harian yang berat",
      "Kilang ringan dan gudang dengan blok pejabat kecil bersambung",
      "Apartmen sederhana tinggi baharu di pinggir lot perindustrian",
      "Kedai di sepanjang jalan utama, bercampur premis makanan dengan kedai perkakasan dan alat ganti",
    ],
    zh: [
      "1970、80 年代的排屋，多数扩建过并加装第二台",
      "木工与金属工坊，天花板高、每天运转时间长",
      "轻工厂与仓库，附带小型办公区",
      "工业地块边缘较新的中层公寓",
      "大路旁的店屋，饮食与五金零件店混在一起",
    ],
  },
  localIssues: {
    en: [
      {
        title: "Extensions built over the service access",
        body: "A rear extension often lands exactly where the outdoor unit needs to be reached. The unit keeps working, so nobody notices until it fails, and then the visit starts with moving furniture. We ask for a photo of the outdoor position before booking so the crew arrives able to work.",
      },
      {
        title: "Single-phase supply carrying too much",
        body: "Old terrace rows here are on a single-phase supply, and a 2.0 HP unit added to an existing 1.0 HP can trip the main on start-up. Adding a soft starter or moving to a smaller unit is often cheaper and safer than upgrading the supply.",
      },
      {
        title: "Workshop units running past their design",
        body: "A 3.0 HP unit in a workshop with an open roller shutter is fighting an open door all day. It will run continuously and still never satisfy. We say so plainly, because selling a wash on a unit that cannot win is not a fix.",
      },
    ],
    ms: [
      {
        title: "Sambungan dibina di atas akses servis",
        body: "Sambungan belakang sering mendarat tepat di tempat unit luar perlu dicapai. Unit terus berfungsi, jadi tiada siapa perasan sehingga ia gagal, dan kemudian lawatan bermula dengan mengalihkan perabot. Kami minta gambar kedudukan unit luar sebelum menempah supaya krew tiba dalam keadaan boleh bekerja.",
      },
      {
        title: "Bekalan fasa tunggal memikul terlalu banyak",
        body: "Deretan teres lama di sini menggunakan bekalan fasa tunggal, dan unit 2.0 HP yang ditambah kepada 1.0 HP sedia ada boleh melompat pemutus utama semasa mula. Menambah pemula lembut atau beralih ke unit lebih kecil selalunya lebih murah dan selamat daripada menaik taraf bekalan.",
      },
      {
        title: "Unit bengkel beroperasi melebihi reka bentuk",
        body: "Unit 3.0 HP dalam bengkel dengan pintu roller terbuka bergelut dengan pintu terbuka sepanjang hari. Ia akan berjalan tanpa henti dan masih tidak memadai. Kami beritahu terus, kerana menjual cucian pada unit yang tidak mungkin menang bukan penyelesaian.",
      },
    ],
    zh: [
      {
        title: "扩建盖住了检修位",
        body: "后院扩建常常正好盖在够得着室外机的位置上。机组照常运转，没人察觉，直到坏了才发现，那趟上门是从搬家具开始的。预约前请拍一张室外机位置的照片，师傅到场就能直接开工。",
      },
      {
        title: "单相电负载过重",
        body: "这里的老排屋是单相供电，原本一台 1.0 HP，再加一台 2.0 HP，启动时就会跳总闸。加软启动器或换小一点的机组，往往比申请加大电表更便宜也更安全。",
      },
      {
        title: "工坊机组超设计负荷",
        body: "卷帘门整天开着的工坊里，3.0 HP 是在跟一扇敞开的门较劲。它会一直转，也一直不达标。我们会直接讲，因为给一台注定赢不了的机组做清洗，不叫解决。",
      },
    ],
  },
  access: {
    en: [
      "Back lanes are narrow and often shared with workshops; a van stopping there can block a loading bay, so we ask for the nearest legal point.",
      "Some lots have no vehicle access to the rear at all and the equipment is carried in by hand — say so when booking and the slot is sized for it.",
      "Workshops usually want work before the morning shift or between shifts; give us the shift times rather than a preferred hour.",
      "Older shophouses have shared meters and no external drain, so wash water is collected rather than released into the lane.",
    ],
    ms: [
      "Lorong belakang sempit dan sering dikongsi dengan bengkel; van yang berhenti di situ boleh menyekat ruang memuat, jadi kami minta titik sah terdekat.",
      "Sesetengah lot tiada akses kenderaan ke belakang sama sekali dan peralatan diusung dengan tangan — beritahu semasa menempah supaya slot disesuaikan.",
      "Bengkel biasanya mahu kerja sebelum syif pagi atau antara syif; berikan waktu syif dan bukan jam pilihan.",
      "Lot kedai lama mempunyai meter kongsi dan tiada saliran luar, jadi air cucian dikumpul dan bukan dilepaskan ke lorong.",
    ],
    zh: [
      "后巷窄，而且常与工坊共用；货车停在那里会堵住上落货位，所以我们会问最近的合法停车点。",
      "有些地块车子根本到不了后面，器材要人工抬进去 —— 预约时讲清楚，时段才会排够。",
      "工坊通常要早班前或换班之间施工；请给我们班表时间，而不是一个「方便的时间」。",
      "老店屋是共用表、没有室外排水，所以清洗水是收集起来，不会倒进巷子。",
    ],
  },
  faqs: {
    en: [
      {
        question: "Can you service a workshop unit in Segambut during the day?",
        answer:
          "Only if the work can happen around the shift. A workshop that runs a 3.0 HP from eight in the morning cannot lose cooling for two hours, so we either come before the shift or split the job. If the unit is undersized for the space, we tell you before booking, because a wash will not make it keep up.",
      },
      {
        question: "My outdoor unit is behind a rear extension. Is that a problem?",
        answer:
          "It is the most common reason a Segambut visit runs long. If the unit can only be reached by moving something, that is part of the job time. Send a photo when you book — if the access needs two people or a different ladder, we would rather know before we arrive.",
      },
    ],
    ms: [
      {
        question: "Bolehkah anda menservis unit bengkel di Segambut pada siang hari?",
        answer:
          "Hanya jika kerja boleh dibuat mengikut syif. Bengkel yang menjalankan 3.0 HP dari pukul lapan pagi tidak boleh kehilangan penyejukan dua jam, jadi kami datang sebelum syif atau memecahkan kerja. Jika unit tidak cukup besar untuk ruang itu, kami beritahu sebelum menempah, kerana cucian tidak akan menjadikannya mampu menampung.",
      },
      {
        question: "Unit luar saya di belakang sambungan rumah. Adakah itu masalah?",
        answer:
          "Itulah sebab paling biasa lawatan di Segambut berlarutan. Jika unit hanya boleh dicapai dengan mengalihkan sesuatu, itu sebahagian daripada masa kerja. Hantar gambar semasa menempah — jika akses memerlukan dua orang atau tangga berbeza, lebih baik kami tahu sebelum tiba.",
      },
    ],
    zh: [
      {
        question: "泗岩沫的工坊机组，白天可以做吗？",
        answer:
          "只有在能配合班表的情况下。早上八点就开 3.0 HP 的工坊，不能停两小时没冷气，所以我们要么赶在班前，要么把工程拆开做。如果机组对这个空间本来就偏小，我们预约前就讲，因为清洗救不了冷量不足。",
      },
      {
        question: "我的室外机在扩建后方，会很麻烦吗？",
        answer:
          "这是泗岩沫最常让一趟活超时的原因。如果机组非得先搬东西才够得着，那段时间也算在工程里。预约时发张照片来 —— 要是需要两个人或别的梯子，我们宁可在出发前就知道。",
      },
    ],
  },
  nearby: ["bandar-menjalara", "kepong", "mont-kiara", "desa-parkcity", "kuala-lumpur-city"],
  postcodes: ["51200", "51100"],
  confirmed: true,
};

export const keramat: AreaContent = {
  slug: "keramat",
  kind: "town",
  name: { en: "Keramat", ms: "Keramat", zh: "克拉末" },
  region: { en: "Kuala Lumpur", ms: "Kuala Lumpur", zh: "吉隆坡" },
  parent: { en: "Setiawangsa", ms: "Setiawangsa", zh: "Setiawangsa" },
  headline: {
    en: "Air-Cond Service in Keramat",
    ms: "Servis Aircond di Keramat",
    zh: "克拉末空调服务",
  },
  summary: {
    en: "One of the oldest residential belts in the city: 1960s terraces, walk-up flats and government quarters, all with wiring and pipework that predate the units now hanging on them.",
    ms: "Salah satu jalur kediaman tertua di bandar: teres 1960-an, flat tanpa lif dan kuarters kerajaan, semuanya dengan pendawaian dan paip yang lebih tua daripada unit yang tergantung sekarang.",
    zh: "城里最老的住宅带之一：1960 年代排屋、无升降机组屋与政府宿舍，电线和管路都比现在挂着的机组更老。",
  },
  intro: {
    en: [
      "Keramat and the streets around Jalan Keramat were laid out when a house needed one ceiling fan and maybe a fridge. Sixty years later the same terraces carry two or three air-conditioners, a water heater, an induction hob and an electric vehicle charger in a few cases, all on wiring that was never designed for it.",
      "The physical fabric of these houses also limits what an installation can do. Walls are often single-brick with a shallow plaster depth, ceilings are low, and the original pipe route runs through the front bedroom rather than anywhere convenient. A replacement that ignores this becomes a chase across a living room wall.",
      "The flats and quarters are a different problem again. Walk-up blocks with communal corridors, outdoor units on brackets over the walkway and a management office that has seen every shortcut. Here the work is mostly about doing a thorough job without dripping on the neighbour's laundry three floors down.",
    ],
    ms: [
      "Keramat dan jalan di sekitar Jalan Keramat dirancang ketika sebuah rumah memerlukan satu kipas siling dan mungkin sebuah peti sejuk. Enam puluh tahun kemudian teres yang sama memikul dua atau tiga penghawa dingin, pemanas air, dapur induksi dan dalam beberapa kes pengecas kenderaan elektrik, semuanya pada pendawaian yang tidak pernah direka untuknya.",
      "Fizikal rumah ini juga mengehadkan apa yang pemasangan boleh lakukan. Dindingnya sering bata tunggal dengan kedalaman plaster cetek, siling rendah, dan laluan paip asal melalui bilik tidur depan dan bukan di tempat yang mudah. Penggantian yang mengabaikan ini menjadi kerja menebuk sepanjang dinding ruang tamu.",
      "Flat dan kuarters pula masalah lain. Blok tanpa lif dengan koridor komunal, unit luar pada pendakap di atas laluan pejalan kaki, dan pejabat pengurusan yang pernah melihat segala jalan pintas. Di sini kerja kebanyakannya tentang melakukan kerja dengan teliti tanpa menitis ke baju jiran tiga tingkat di bawah.",
    ],
    zh: [
      "克拉末与 Jalan Keramat 一带的街道，是在「一间屋子只要一盏吊扇、也许一台冰箱」的年代规划的。六十年后，同样的排屋挂着两三台冷气、热水器、电磁炉，有几户还加了电动车充电桩，全都压在那套从没为此设计的电线上。",
      "这些房子的实体条件也限制了安装能做多少。墙多是单砖、抹灰层薄，天花板低，原来的管路线从前面的卧室穿过去，而不是走在方便的位置。忽视这一点的更换工程，最后就变成在客厅墙上开一整条槽。",
      "组屋与宿舍又是另一个问题。无升降机的楼、共用走廊、室外机用支架挂走道上方，还有一个什么偷工减料都见过的管理处。这里的活，主要是做得彻底，又不把水滴到三层楼下邻居晒的衣服上。",
    ],
  },
  buildings: {
    en: [
      "1960s and 1970s single- and double-storey terraces, many extended twice",
      "Walk-up flats with communal corridors and brackets over the walkway",
      "Government quarters with uniform layouts and original single-phase boards",
      "Shophouses along Jalan Keramat with food premises on the ground floor",
      "A few newer mid-rise apartments filling in the gaps between the old rows",
    ],
    ms: [
      "Rumah teres satu dan dua tingkat 1960-an dan 1970-an, banyak diperluas dua kali",
      "Flat tanpa lif dengan koridor komunal dan pendakap di atas laluan pejalan kaki",
      "Kuarters kerajaan dengan susun atur seragam dan papan fasa tunggal asal",
      "Kedai di sepanjang Jalan Keramat dengan premis makanan di tingkat bawah",
      "Beberapa apartmen sederhana tinggi baharu mengisi ruang antara deretan lama",
    ],
    zh: [
      "1960、70 年代的一层与两层排屋，很多扩建过两次",
      "无升降机组屋，共用走廊，支架挂在走道上方",
      "政府宿舍，格局统一，原有单相电箱",
      "Jalan Keramat 沿街店屋，地面层多是饮食",
      "填补在老街区之间的一些较新中层公寓",
    ],
  },
  localIssues: {
    en: [
      {
        title: "Original wiring carrying modern load",
        body: "A 1960s board with the original circuit count will trip when a second air-conditioner and a heater start together. The fix is a dedicated circuit, not a bigger fuse. We flag it when we see it, because a warm cable in a timber ceiling is a fire risk, not an inconvenience.",
      },
      {
        title: "Ceilings too low for a cassette",
        body: "Owners ask for a ceiling cassette because it looks cleaner. In these houses the void is often under 200mm, which leaves no room for the body or the drain fall. A high-wall unit or a bulkhead is the honest answer, and it is cheaper than rebuilding a ceiling.",
      },
      {
        title: "Brackets over a shared walkway",
        body: "On the walk-up blocks the outdoor unit hangs above the corridor everyone uses. Every wash has to keep water off that walkway, and every bracket check has to be done properly because a failure lands on a person, not a car.",
      },
    ],
    ms: [
      {
        title: "Pendawaian asal memikul beban moden",
        body: "Papan 1960-an dengan bilangan litar asal akan melompat apabila penghawa dingin kedua dan pemanas air bermula serentak. Penyelesaiannya litar khusus, bukan fius lebih besar. Kami tandakan apabila melihatnya, kerana kabel panas dalam siling kayu ialah risiko kebakaran, bukan kesulitan.",
      },
      {
        title: "Siling terlalu rendah untuk kaset",
        body: "Pemilik meminta kaset siling kerana ia kelihatan lebih kemas. Dalam rumah ini ruang silingnya sering di bawah 200mm, tidak cukup untuk badan unit atau kecerunan saliran. Unit dinding tinggi atau bulkhead ialah jawapan jujur, dan lebih murah daripada membina semula siling.",
      },
      {
        title: "Pendakap di atas laluan kongsi",
        body: "Pada blok tanpa lif, unit luar tergantung di atas koridor yang semua orang guna. Setiap cucian mesti memastikan air tidak terkena laluan itu, dan setiap pemeriksaan pendakap mesti dibuat betul kerana kegagalannya menimpa orang, bukan kereta.",
      },
    ],
    zh: [
      {
        title: "老电线扛现代负载",
        body: "1960 年代的电箱、原来的回路数量，第二台冷气加一台热水器同时启动就会跳。解法是拉专用回路，而不是换更大的保险丝。我们看到就会讲，因为木天花里发热的电缆是火灾风险，不是小麻烦。",
      },
      {
        title: "天花板太低装不了嵌入式",
        body: "屋主想要嵌入式，因为看起来干净。这些房子的夹层常常不到 200mm，机身和排水坡度都放不下。高挂壁挂机或做局部吊顶才是老实的答案，也比重做天花便宜。",
      },
      {
        title: "支架挂在共用走道上方",
        body: "组屋的室外机就挂在大家要走的走廊上方。每次清洗都必须把水挡住，每次检查支架都必须做足，因为掉下来砸到的是人，不是车。",
      },
    ],
  },
  access: {
    en: [
      "These are narrow single-lane streets with driveway parking only; a van blocking a lane in Keramat is a problem for the whole row, so we park at the corner and carry in.",
      "Ceiling and wall work in older houses may need the owner present — say if the property is tenanted and we will coordinate with the tenant instead.",
      "Walk-up blocks have no lift and no service bay; equipment goes up the stairs and the slot is sized for that.",
      "Some quarters require written permission from the building management before any contractor enters; ask them first and we will supply the technician details.",
    ],
    ms: [
      "Ini jalan lorong tunggal yang sempit dengan parkir di laman sahaja; van yang menyekat lorong di Keramat menjadi masalah seluruh deretan, jadi kami parkir di persimpangan dan mengusung masuk.",
      "Kerja siling dan dinding di rumah lama mungkin memerlukan pemilik hadir — beritahu jika hartanah disewakan dan kami akan menyelaras dengan penyewa.",
      "Blok tanpa lif tiada lif dan tiada ruang servis; peralatan dibawa naik tangga dan slot disesuaikan untuk itu.",
      "Sesetengah kuarters memerlukan kebenaran bertulis daripada pengurusan bangunan sebelum kontraktor masuk; tanya mereka dahulu dan kami akan berikan butiran juruteknik.",
    ],
    zh: [
      "这些是只能停自家车道的单线窄巷；货车挡住克拉末的巷子，整排住户都受影响，所以我们会停在路口再把器材抬进去。",
      "老房子的天花与墙面工程可能需要屋主在场 —— 如果是出租单位请讲一声，我们改跟租客协调。",
      "组屋没有升降机也没有工作车位，器材走楼梯上，时段会按此安排。",
      "有些宿舍要管理处书面同意承包商才能进场；先问他们，我们把技师资料提供过去。",
    ],
  },
  faqs: {
    en: [
      {
        question: "My Keramat terrace trips the main when both units start. What is wrong?",
        answer:
          "The two units are sharing a circuit that was never sized for them, and the inrush current of two compressors starting close together is enough to trip the main. The correct fix is a dedicated circuit for the larger unit. A bigger fuse would stop the tripping and leave you with a cable running hot inside the ceiling.",
      },
      {
        question: "Can a ceiling cassette be fitted in an old Keramat house?",
        answer:
          "Sometimes, but the ceiling void usually decides it. Under about 250mm there is no room for the unit body plus the drain fall, and lowering the whole ceiling is an expensive way to get a cleaner look. In most of these houses a high-wall unit or a local bulkhead is the better trade.",
      },
    ],
    ms: [
      {
        question: "Teres saya di Keramat melompat pemutus utama apabila kedua-dua unit bermula. Apa masalahnya?",
        answer:
          "Kedua-dua unit berkongsi litar yang tidak pernah disaiz untuknya, dan arus permulaan dua kompresor yang bermula hampir serentak cukup untuk melompatkan pemutus utama. Pembetulan yang betul ialah litar khusus untuk unit lebih besar. Fius lebih besar akan menghentikan lompatan dan meninggalkan anda dengan kabel panas dalam siling.",
      },
      {
        question: "Bolehkah kaset siling dipasang di rumah lama di Keramat?",
        answer:
          "Kadang-kadang, tetapi ruang siling biasanya menentukan. Di bawah kira-kira 250mm tiada ruang untuk badan unit serta kecerunan saliran, dan menurunkan seluruh siling ialah cara mahal untuk mendapat rupa lebih kemas. Di kebanyakan rumah ini unit dinding tinggi atau bulkhead tempatan lebih berbaloi.",
      },
    ],
    zh: [
      {
        question: "我在克拉末的排屋，两台机一起启动就跳总闸，是什么问题？",
        answer:
          "两台机共用一条从来没按它们配过的回路，两个压缩机几乎同时启动的启动电流就足够跳闸。正确的做法是给较大的那台拉一条专用回路。换更大的保险丝只会止住跳闸，却让电缆在天花里发热。",
      },
      {
        question: "克拉末的老房子能装嵌入式机组吗？",
        answer:
          "有时候可以，但通常由天花夹层决定。低于约 250mm，机身加排水坡度就放不下，而整片天花下降是花大钱换一个「看起来干净」。这些房子里多数是高挂壁挂机或局部吊顶更划算。",
      },
    ],
  },
  nearby: ["wangsa-maju", "ampang", "setapak", "kuala-lumpur-city", "bukit-bintang"],
  postcodes: ["54000", "54200", "55000"],
  confirmed: true,
};
