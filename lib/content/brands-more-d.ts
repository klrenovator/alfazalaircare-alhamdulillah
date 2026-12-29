import type { BrandContent } from "@/lib/content/types";

/**
 * Brand pages, part five: Carrier, Gree and AUX — one commercial name and two
 * budget names with very different parts stories.
 */

export const carrier: BrandContent = {
  slug: "carrier",
  name: "Carrier",
  tier: 3,
  origin: { en: "United States", ms: "Amerika Syarikat", zh: "美国" },
  headline: {
    en: "Carrier Air-Cond Service & Installation",
    ms: "Servis & Pemasangan Aircond Carrier",
    zh: "开利空调保养与安装",
  },
  summary: {
    en: "Commercial ceiling cassettes, with a local support network that makes repair the sensible choice on almost any unit under fifteen years old.",
    ms: "Cassette komersial, dengan rangkaian sokongan tempatan yang menjadikan pembaikan pilihan wajar pada hampir setiap unit di bawah lima belas tahun.",
    zh: "商用天花机，本地支持网络齐全，十五年内几乎每一台都值得修，而不是换。",
  },
  overview: {
    en: [
      "Carrier's presence in Malaysia is mostly commercial: ceiling cassettes in offices and restaurants, and wall units in the older buildings where the developer specified the brand. The equipment is built for duty rather than for quiet, and that is the right trade-off for a room with twelve people in it.",
      "The service story is reassuring in a boring way. The electrics are conventional, the compressors are robust, and the parts network actually exists — Carrier has a Malaysian organisation behind it, so a fan motor or a contactor does not mean a two-week wait. Most of our Carrier work is maintenance and water rather than electronics.",
      "Two things dominate. Drainage: cassette pans and pumps in a hot ceiling fail quietly and then ruin a ceiling tile. Airflow: a cassette whose return grille was sealed during a fit-out delivers half its rated air while looking perfectly normal from the room. Ducted and concealed systems are not work we take, so the Carrier jobs here are cassettes and wall units.",
    ],
    ms: [
      "Kehadiran Carrier di Malaysia kebanyakannya komersial: cassette siling di pejabat dan restoran, dan unit dinding di bangunan lama tempat pemaju menetapkan jenama itu. Peralatannya dibina untuk tugas dan bukan untuk senyap, dan itu pertukaran yang betul untuk bilik yang menampung dua belas orang.",
      "Kisah servisnya meyakinkan dengan cara yang membosankan. Elektriknya lazim, kompresornya kukuh, dan rangkaian alat ganti benar-benar wujud — Carrier mempunyai organisasi Malaysia di belakangnya, jadi motor kipas atau kontaktor tidak bermakna menunggu dua minggu. Kebanyakan kerja Carrier kami ialah penyelenggaraan dan air, bukan elektronik.",
      "Dua perkara mendominasi. Saliran: dulang dan pam cassette dalam siling panas gagal secara senyap dan kemudian merosakkan jubin siling. Aliran udara: cassette yang gril pemulangannya dimeterai semasa kerja ubah suai menyalurkan separuh udara kadarnya sambil kelihatan normal dari bilik. Sistem bersalur dan tersorok bukan kerja yang kami ambil, jadi kerja Carrier di sini ialah cassette dan unit dinding.",
    ],
    zh: [
      "开利在马来西亚主要以商用为主：办公室与餐厅的天花板嵌入式，还有发展商当年指定品牌的旧楼里的壁挂机。设备是为耐用而造的，不是为安静而造——对于一个坐着十二个人的房间，这个取舍是对的。",
      "维修这块的故事，让人放心得很无趣。电气常规、压缩机结实，零件网络真的存在——开利在马来西亚有完整的机构，一个风扇马达或接触器不至于要等两个星期。我们的开利活，多半是保养和漏水，而不是电子。",
      "两件事占主导。排水：热天花板里的嵌入式水盘和水泵，总是悄无声息地坏，然后毁掉一块天花板。风量：装修时回风口被封掉的天花机，出风只有额定的一半，而从房间里看一切正常。风管机与隐藏式系统不是我们接的工程，所以这里的开利活是天花机与壁挂机。",
    ],
  },
  faults: {
    en: [
      {
        title: "Ceiling cassette drain pump failure",
        body: "The pump lifts condensate when gravity will not do it, and its float switch is the part that fails. The warning sign is a unit that drips only during long runs, or a pump that runs continuously. We clean the reservoir, test the float, and replace the pump rather than bypassing the switch — a bypassed float is how ceilings get ruined.",
      },
      {
        title: "Contactor chatter and capacitor decline",
        body: "On a busy commercial unit the contactor works thousands of times a year and the contacts pit. You hear a chatter, or the compressor drops out under load. Replacing the contactor is cheap; not replacing it welds the contacts and takes the compressor with them eventually.",
      },
      {
        title: "Sealed return grille on a cassette",
        body: "A Carrier cassette that 'does not cool like it used to' is often not short of gas at all. A return grille sealed during a fit-out, a filter nobody has changed in a year, or a blower caked in dust will halve the airflow. We measure before we touch the refrigerant circuit — a gas top-up on a restricted system makes the problem worse, not better.",
      },
    ],
    ms: [
      {
        title: "Kegagalan pam saliran cassette siling",
        body: "Pam mengangkat kondensat apabila graviti tidak cukup, dan suis pelampungnya ialah bahagian yang gagal. Tanda amaran ialah unit yang menitis hanya semasa operasi panjang, atau pam yang berjalan berterusan. Kami cuci takungan, uji pelampung, dan ganti pam dan bukan memintas suis — pelampung yang dipintas ialah cara siling rosak.",
      },
      {
        title: "Kontaktor bergetar dan kapasitor merosot",
        body: "Pada unit komersial yang sibuk, kontaktor bekerja beribu kali setahun dan kontaknya berlubang. Anda mendengar getaran, atau kompresor terputus di bawah beban. Mengganti kontaktor murah; tidak menggantinya melekatkan kontak dan akhirnya membawa kompresor bersama.",
      },
      {
        title: "Gril pemulangan cassette yang dimeterai",
        body: "Cassette Carrier yang 'tidak sejuk seperti dulu' selalunya bukan kekurangan gas. Gril pemulangan yang dimeterai semasa kerja ubah suai, penapis yang tidak ditukar setahun, atau blower yang tebal dengan habuk akan memotong aliran udara separuh. Kami ukur sebelum menyentuh litar refrigeren — tambahan gas pada sistem tersekat memburukkan masalah, bukan membaikinya.",
      },
    ],
    zh: [
      {
        title: "天花板嵌入式排水泵故障",
        body: "重力不够的地方，靠泵把冷凝水抬上去，而先坏的是它的浮子开关。警号是：只在长时间运行时滴水，或者泵一直转不停。我们清洗水槽、测试浮子，然后换泵——不短接开关，因为短接过的浮子，正是天花板被毁的原因。",
      },
      {
        title: "接触器抖动与电容衰减",
        body: "繁忙的商用机，接触器一年动作几千次，触点就烧凹了。你会听到抖动声，或者压缩机在负载下掉出来。换接触器很便宜；不换，触点会粘死，最后把压缩机一起带走。",
      },
      {
        title: "天花机回风口被封住",
        body: "「没以前那么冷」的开利天花机，很多时候根本不少气。装修时封掉的回风口、一年没换的滤网、积满灰的风轮，都能把风量砍掉一半。碰冷媒回路之前我们先量 —— 在受阻的系统上加气，问题会更糟，不会更好。",
      },
    ],
  },
  parts: {
    en: "Carrier's Malaysian organisation supplies parts for the commercial range, and standard electrical items are available through the same trade suppliers as the Japanese brands. Drain pumps and pans are stock items, which matters because they are what fails. Boards for older control systems can be slower, and on very old cassettes we sometimes have to work with a generic controller — we tell you that before starting, and we keep the original wiring diagram with the unit for the next person.",
    ms: "Organisasi Carrier Malaysia membekalkan alat ganti untuk rangkaian komersial, dan barang elektrik standard ada melalui pembekal perdagangan yang sama seperti jenama Jepun. Pam dan dulang saliran ialah barang stok, yang penting kerana itulah yang rosak. Papan untuk sistem kawalan lama mungkin lebih perlahan, dan pada cassette yang sangat lama kami kadang-kadang perlu bekerja dengan pengawal generik — kami beritahu sebelum mula, dan kami simpan gambar rajah pendawaian asal bersama unit untuk orang seterusnya.",
    zh: "开利马来西亚的机构供应商用系列的零件，标准电气件在同几家行家那里也有，跟日本品牌同一个渠道。排水泵和水盘是常备库存——这很重要，因为坏的正是它们。老控制系统的板会慢一些；非常老的天花机，有时只能用通用控制器——开工前我们会说，并且把原厂接线图留在机器上，给下一个人。",
  },
  installation: {
    en: "Commercial installation is a design job before it is a fitting job. We size the cassette against the actual heat load, including people, lighting and west-facing glass, because an undersized Carrier will run flat out and leak from a pan that never dries. The access panel and the return grille go where the filter and the coil can actually be reached, because a commercial system that cannot be maintained will not be maintained. Ducted and concealed systems are not installation work we take.",
    ms: "Pemasangan komersial ialah kerja reka bentuk sebelum kerja memasang. Kami saizkan cassette mengikut beban haba sebenar, termasuk orang, lampu dan kaca menghadap barat, kerana Carrier yang kurang kapasiti akan berjalan habis-habisan dan bocor dari dulang yang tidak pernah kering. Panel akses dan gril pemulangan diletakkan di tempat penapis dan gegelung benar-benar boleh dicapai, kerana sistem komersial yang tidak boleh diselenggara tidak akan diselenggara. Sistem bersalur dan tersorok bukan kerja pemasangan yang kami ambil.",
    zh: "商用安装，先是设计，才是施工。天花机要按真实热负荷配 —— 算上人数、灯光和朝西的玻璃，因为匹数不够的开利会一直满负荷跑，水盘永远干不了，最后就漏。检修口与回风口留在滤网和翅片真的够得到的位置，因为一套没法保养的商用系统，最后就是不会有人保养。风管机与隐藏式系统不是我们接的安装工程。",
  },
  faqs: {
    en: [
      {
        question: "Do you service Carrier ducted splits in restaurants?",
        answer:
          "No — ducted and concealed systems are outside what we do. What we do take in restaurants is the ceiling cassette: filter, coil and drain, and a wash every six months rather than yearly, because cooking grease is hard on coils.",
      },
      {
        question: "My office cassette is dripping only in the afternoon. Why?",
        answer:
          "Afternoon is peak condensate. A partially blocked drain or a weak pump copes in the morning and fails when the load rises. We clean the drain and test the pump under load rather than waiting for a dry day to prove nothing.",
      },
      {
        question: "Can you repair a Carrier unit that another contractor installed badly?",
        answer:
          "Often, yes. We will tell you what is wrong with the installation first, because some faults — a sealed access panel, a drain with no fall — cannot be fixed by servicing alone.",
      },
    ],
    ms: [
      {
        question: "Adakah anda menservis split bersalur Carrier di restoran?",
        answer:
          "Tidak — sistem bersalur dan tersorok di luar bidang kami. Yang kami ambil di restoran ialah cassette siling: penapis, gegelung dan saliran, dengan cucian setiap enam bulan dan bukan setahun sekali, kerana gris masakan keras pada gegelung.",
      },
      {
        question: "Cassette pejabat saya menitis hanya pada sebelah petang. Mengapa?",
        answer:
          "Petang ialah puncak kondensat. Saliran separuh tersumbat atau pam lemah mampu bertahan pada waktu pagi dan gagal apabila beban naik. Kami cuci saliran dan uji pam di bawah beban dan bukan menunggu hari kering untuk membuktikan tiada apa-apa.",
      },
      {
        question: "Bolehkah anda membaiki unit Carrier yang dipasang teruk oleh kontraktor lain?",
        answer:
          "Kerap boleh. Kami akan beritahu dahulu apa yang salah dengan pemasangan, kerana sesetengah kerosakan — panel akses yang dimeterai, saliran tanpa kecerunan — tidak boleh dibaiki dengan servis semata-mata.",
      },
    ],
    zh: [
      {
        question: "餐厅的开利风管机你们做吗？",
        answer:
          "不做 —— 风管机与隐藏式系统不在我们范围内。餐厅里我们接的是天花机：滤网、翅片和排水，半年洗一次而不是一年一次，因为厨房油烟对翅片很凶。",
      },
      {
        question: "办公室嵌入式只在下午滴水，为什么？",
        answer:
          "下午是冷凝水的高峰。半堵的排水或衰弱的水泵，早上撑得住，负荷一高就不行了。我们清排水、在带负荷的情况下测泵，不会等一个干燥的日子来证明没事。",
      },
      {
        question: "别人装坏了的开利，你们能修吗？",
        answer:
          "多数能。我们会先告诉你安装哪里错了，因为有些毛病——检修口被封、排水没有坡度——光靠保养是修不好的。",
      },
    ],
  },
  confirmed: true,
};

export const gree: BrandContent = {
  slug: "gree",
  name: "Gree",
  tier: 3,
  origin: { en: "China", ms: "China", zh: "中国" },
  headline: {
    en: "Gree Air-Cond Service & Installation",
    ms: "Servis & Pemasangan Aircond Gree",
    zh: "格力空调保养与安装",
  },
  summary: {
    en: "The world's largest air-cond manufacturer, sold here at a budget price. Parts are cheap and close by; the electronics are what you end up paying for.",
    ms: "Pengeluar penghawa dingin terbesar dunia, dijual di sini pada harga bajet. Alat ganti murah dan dekat; elektroniknya yang akhirnya anda bayar.",
    zh: "全球产量最大的空调制造商，在这里以平价出售。零件便宜、就在附近；最后让你掏钱的，是电子部分。",
  },
  overview: {
    en: [
      "Gree builds more air-conditioners than anyone else, under its own name and for others, and the units sold in Malaysia are the straightforward inverter splits you see in new low-cost apartments and refurbished shop offices. On paper the specifications are competitive with brands costing half as much again.",
      "In service the pattern is consistent. The mechanical side — compressor, valves, fan — gives very little trouble. The inverter board is the part that takes the money, and on a Gree it is usually the outdoor board that goes after a supply event or a season of rain driven into the terminal cover.",
      "The one thing we would flag to a buyer is noise and vibration on the smaller sizes. A 1.0 horsepower Gree mounted on a hollow partition wall will transmit compressor vibration into the room in a way a heavier unit does not. Vibration pads and a solid bracket fix most of it, which is why we quote them as standard rather than an extra.",
    ],
    ms: [
      "Gree membina lebih banyak penghawa dingin daripada sesiapa pun, atas namanya sendiri dan untuk pihak lain, dan unit yang dijual di Malaysia ialah split inverter lurus yang anda lihat di apartmen kos rendah baharu dan pejabat kedai yang diubah suai. Di atas kertas spesifikasinya bersaing dengan jenama yang berharga separuh lebih.",
      "Dalam servis coraknya konsisten. Bahagian mekanikal — kompresor, injap, kipas — hampir tidak mendatangkan masalah. Papan inverter ialah bahagian yang mengambil wang, dan pada Gree biasanya papan luaran yang rosak selepas kejadian bekalan atau satu musim hujan yang masuk ke penutup terminal.",
      "Satu perkara yang kami bangkitkan kepada pembeli ialah bunyi dan getaran pada saiz kecil. Gree 1.0 kuasa kuda yang dipasang pada dinding sekatan berongga akan menyalurkan getaran kompresor ke dalam bilik dengan cara yang tidak berlaku pada unit lebih berat. Pad getaran dan pendakap kukuh membaikinya sebahagian besar, sebab itu kami sebut harganya sebagai standard dan bukan tambahan.",
    ],
    zh: [
      "格力的产量比谁都多，做自家品牌也替别人做；在马来西亚卖的，是新建廉价公寓和翻新店屋里那种很直接的变频分体机。纸面规格，跟贵上五成的牌子比并不吃亏。",
      "维修上的规律很一致。机械那一半——压缩机、阀门、风扇——很少找麻烦。真正花钱的是变频板，而格力通常是室外板：供电出一次事，或者一个雨季的雨水打进接线盖之后。",
      "要提醒买家的一点，是小匹数的噪音和振动。1.0 匹的格力装在空心隔墙上，压缩机的振动会一路传进房间，重一点的机器不会这样。减震垫加一个扎实的支架能解决大部分，所以我们把它算进标准报价，而不是另外加钱。",
    ],
  },
  faults: {
    en: [
      {
        title: "Outdoor inverter board failure",
        body: "The same story as the other volume brands, with one Gree-specific detail: the terminal cover seal perishes faster than on the Japanese units, so rain reaches the board from behind. We reseal the cover whenever we are inside it, because replacing a board and leaving the leak is how the same repair happens twice.",
      },
      {
        title: "Compressor vibration through a light wall",
        body: "A constant low rumble in a bedroom, strongest when the compressor is at full speed, is usually a mounting problem rather than a mechanical failure. Rubber pads under the feet, a bracket that does not flex, and checking that the pipes are not touching the wall solve it. We do this on installation, and we can retrofit it.",
      },
      {
        title: "Fan motor bearing on units used at low speed",
        body: "Gree indoor blowers run quietly for years and then develop a dry whine that the owner hears at night. It is a bearing, not a board, and a motor replacement is not expensive. We test the fan capacitor first, because a weak capacitor makes a good motor sound bad.",
      },
    ],
    ms: [
      {
        title: "Kegagalan papan inverter luaran",
        body: "Kisah yang sama seperti jenama volum lain, dengan satu butiran khusus Gree: kedap penutup terminal rosak lebih cepat daripada unit Jepun, jadi hujan sampai ke papan dari belakang. Kami mengedap semula penutup setiap kali membukanya, kerana mengganti papan dan membiarkan kebocoran ialah cara pembaikan yang sama berlaku dua kali.",
      },
      {
        title: "Getaran kompresor melalui dinding ringan",
        body: "Dengung rendah yang berterusan di bilik tidur, paling kuat apabila kompresor pada kelajuan penuh, biasanya masalah pemasangan dan bukan kegagalan mekanikal. Pad getah di bawah kaki, pendakap yang tidak melentur, dan memastikan paip tidak menyentuh dinding menyelesaikannya. Kami lakukan semasa pemasangan, dan kami boleh memasangnya kemudian.",
      },
      {
        title: "Bearing motor kipas pada unit kelajuan rendah",
        body: "Blower dalaman Gree berjalan senyap bertahun-tahun kemudian mengeluarkan dengung kering yang didengar pemilik pada waktu malam. Ia bearing, bukan papan, dan penggantian motor tidak mahal. Kami uji kapasitor kipas dahulu, kerana kapasitor lemah membuat motor yang baik kedengaran buruk.",
      },
    ],
    zh: [
      {
        title: "室外变频板烧坏",
        body: "跟其他走量品牌是同一个故事，但有一个格力独有的细节：接线盖的密封比日本机老化得快，雨水是从后面进板的。每次打开盖子我们都会重新密封，因为换了板却留着那个漏水点，等于同一个维修做两次。",
      },
      {
        title: "压缩机振动透过轻质墙",
        body: "卧房里持续的低频隆隆声，压缩机全速时最大，通常是安装问题，不是机械故障。脚上加橡胶垫、换成不会弹的支架、确认管子没碰到墙，就能解决。我们安装时就做，也可以后补。",
      },
      {
        title: "低风速使用后的风机轴承",
        body: "格力的室内风轮能安静跑好几年，然后出现只有夜里才听得到的干涩尖鸣。那是轴承，不是板，换马达不贵。我们先测风扇电容，因为一个衰弱电容会让好马达听起来像坏的。",
      },
    ],
  },
  parts: {
    en: "Gree parts are the cheapest of any brand we service, and the supply is close: almost everything is on a shelf in Puchong, Klang or Jalan Pasar. Genuine Gree boards exist and compatible ones exist, and the price gap between them is wide. We quote both and tell you what we would do in your position. What we will not do is fit a compatible board without saying so — that is your decision, not ours to make quietly.",
    ms: "Alat ganti Gree ialah yang termurah antara semua jenama yang kami servis, dan bekalannya dekat: hampir semuanya ada di rak di Puchong, Klang atau Jalan Pasar. Papan Gree tulen ada dan yang serasi pun ada, dan jurang harga antara keduanya lebar. Kami sebut harga kedua-duanya dan beritahu apa yang kami akan lakukan jika berada di tempat anda. Yang kami tidak akan lakukan ialah memasang papan serasi tanpa memberitahu — itu keputusan anda, bukan hak kami membuatnya secara senyap.",
    zh: "格力是我们做过的牌子里零件最便宜的，而且供应就在附近：几乎所有东西都在蒲种、巴生或茨厂街的架上。原厂格力板和兼容板都有，价差也大。两个价都报，并告诉你换作是我会怎么做。我们不会做的，是不说一声就装兼容板——那是你的决定，不是我们悄悄替你做的。",
  },
  installation: {
    en: "Gree units are light, which is an advantage on a wall and a disadvantage on vibration. We mount them on a bracket with rubber isolation, keep the pipe run supported so it cannot transmit movement into the wall, and make sure the outdoor unit has at least the clearance the manual asks for at the back. The flare and vacuum discipline is the same as any inverter: fifteen minutes minimum, then hold and check.",
    ms: "Unit Gree ringan, yang menguntungkan di dinding dan merugikan pada getaran. Kami memasangnya pada pendakap dengan pengasing getah, memastikan laluan paip disokong supaya ia tidak menyalurkan pergerakan ke dinding, dan memastikan unit luaran mendapat sekurang-kurangnya ruang yang diminta manual di belakang. Disiplin flare dan vakum sama seperti mana-mana inverter: lima belas minit minimum, kemudian tahan dan periksa.",
    zh: "格力轻，挂在墙上方便，在振动上却吃亏。我们装在带橡胶隔振的支架上，管路一路有支撑，不让它把动作传进墙里，室外机背面至少留出说明书要求的空间。扩口和抽真空的纪律跟任何变频机一样：最少十五分钟，然后保压、复查。",
  },
  faqs: {
    en: [
      {
        question: "Is a Gree reliable enough for a rental unit?",
        answer:
          "For a rental, yes — cheap to buy and cheap to repair, and tenants rarely complain about the brand. For a bedroom you sleep in every night, look at the noise level and consider spending more.",
      },
      {
        question: "Why is my Gree so loud at night?",
        answer:
          "Usually vibration, not the compressor itself. Pads, a solid bracket and pipe isolation fix most cases. If the noise is a whine from the indoor fan, it is the motor bearing.",
      },
      {
        question: "Do you fit compatible parts on Gree?",
        answer:
          "When you choose to, yes, and we price them separately from genuine parts. We do not do it silently.",
      },
    ],
    ms: [
      {
        question: "Adakah Gree cukup boleh dipercayai untuk rumah sewa?",
        answer:
          "Untuk sewa, ya — murah dibeli dan murah dibaiki, dan penyewa jarang mengadu tentang jenama. Untuk bilik tidur yang anda tidur setiap malam, lihat tahap bunyinya dan pertimbangkan berbelanja lebih.",
      },
      {
        question: "Mengapa Gree saya begitu kuat berbunyi pada waktu malam?",
        answer:
          "Biasanya getaran, bukan kompresor itu sendiri. Pad, pendakap kukuh dan pengasing paip menyelesaikan kebanyakan kes. Jika bunyinya dengung dari kipas dalaman, ia bearing motor.",
      },
      {
        question: "Adakah anda memasang alat ganti serasi pada Gree?",
        answer:
          "Apabila anda memilihnya, ya, dan kami menghargakannya berasingan daripada alat ganti tulen. Kami tidak melakukannya secara senyap.",
      },
    ],
    zh: [
      {
        question: "格力放在出租房够可靠吗？",
        answer:
          "出租房够——买得便宜、修得便宜，租客也很少嫌牌子。要是你每晚都睡的卧房，就先看噪音，再考虑多花一点。",
      },
      {
        question: "为什么我的格力晚上那么吵？",
        answer:
          "通常是振动，不是压缩机本身。减震垫、扎实的支架、管路隔振，能解决大多数情况。如果是室内风机发出的尖鸣，那是马达轴承。",
      },
      {
        question: "格力你们会装兼容件吗？",
        answer:
          "你选择要装的时候会，而且跟原厂件分开报价。我们不会不声不响地装。",
      },
    ],
  },
  confirmed: true,
};

export const aux: BrandContent = {
  slug: "aux",
  name: "AUX",
  tier: 3,
  origin: { en: "China", ms: "China", zh: "中国" },
  headline: {
    en: "AUX Air-Cond Service & Installation",
    ms: "Servis & Pemasangan Aircond AUX",
    zh: "奥克斯空调保养与安装",
  },
  summary: {
    en: "A budget brand sold mostly online. The units work; the difficulty is finding a part for a model that was never widely distributed here.",
    ms: "Jenama bajet yang kebanyakannya dijual dalam talian. Unitnya berfungsi; kesukarannya ialah mencari alat ganti untuk model yang tidak pernah diedarkan secara meluas di sini.",
    zh: "主要在网店卖的平价牌子。机器能用；难的是给一个在这里从来没广泛铺开的型号找零件。",
  },
  overview: {
    en: [
      "AUX entered Malaysia through online sellers and small installation outfits, and the units are usually found in rented rooms, homestays and small offices where the purchase was made on price. There is nothing wrong with the machine itself: it is a conventional inverter split with a reasonable compressor.",
      "The practical difficulty is the supply chain. Because the brand has a thin distribution footprint here, a board or a fan motor for a specific AUX model can mean a search rather than a phone call. We are honest about that at the first visit, because a customer who is told 'we will find out' and then gets silence for a week is a customer who has been misled.",
      "Where we can help is on the mechanical and installation side, which is where most AUX problems actually sit. A leaking flare, a drain with no fall, a unit that was never chemically washed — those are fixable on any brand, and they account for the majority of the calls we get on AUX.",
    ],
    ms: [
      "AUX masuk ke Malaysia melalui penjual dalam talian dan kedai pemasangan kecil, dan unitnya biasanya ditemui di bilik sewa, homestay dan pejabat kecil tempat pembelian dibuat atas dasar harga. Tiada apa yang salah dengan mesinnya sendiri: ia split inverter lazim dengan kompresor yang munasabah.",
      "Kesukaran praktikalnya ialah rantaian bekalan. Kerana jenama ini mempunyai jejak pengedaran yang nipis di sini, papan atau motor kipas untuk model AUX tertentu boleh bermakna pencarian dan bukan panggilan telefon. Kami jujur tentang itu pada lawatan pertama, kerana pelanggan yang diberitahu 'kami akan cari' dan kemudian dibiarkan senyap seminggu ialah pelanggan yang telah disesatkan.",
      "Di mana kami boleh membantu ialah dari segi mekanikal dan pemasangan, iaitu tempat kebanyakan masalah AUX sebenarnya berada. Flare bocor, saliran tanpa cerun, unit yang tidak pernah dicuci chemical — semua itu boleh dibaiki pada mana-mana jenama, dan itulah majoriti panggilan yang kami terima untuk AUX.",
    ],
    zh: [
      "奥克斯靠网店和小型安装队进入马来西亚，机器多半出现在出租房、民宿和小办公室，买的时候看的是价钱。机器本身没什么问题：常规的变频分体机，压缩机算合理。",
      "实际的难处是供应链。这个牌子在这里铺得薄，某一个奥克斯型号的板或风扇马达，可能要去找，而不是打个电话就有。第一次上门我们就老实讲，因为被告知「我们去查」然后一个星期没消息的客人，是被糊弄了。",
      "我们能帮上的，是机械和安装那部分，而奥克斯的问题其实大多就坐在那里。漏的扩口、没有落差的排水、从来没化学清洗过的机器——这些在任何牌子上都能修，而我们接到奥克斯的电话，大部分就是这些。",
    ],
  },
  faults: {
    en: [
      {
        title: "Leaking flare joints",
        body: "The most common AUX fault we find is not inside the machine at all. A flare that was made without a torque wrench and has been weeping since installation shows up as a unit that needs gas every year. We cut and re-flare, pressure-test with nitrogen, and only then recharge. A top-up without that work is a subscription, not a repair.",
      },
      {
        title: "Control board with no local stock",
        body: "When an AUX board fails, the question is availability rather than diagnosis. We photograph the board and the nameplate, search the specialist suppliers, and give you a yes or a no with a date. If the answer is no, an alternative is a generic controller for a basic split — less elegant, functional, and priced accordingly.",
      },
      {
        title: "Never-washed coil and a blocked drain",
        body: "Many AUX units are installed in rooms where nobody thinks about maintenance. By year three the coil is matted and the drain is silted, and the unit both smells and under-cools. A chemical wash and a drain flush is the highest-value money you can spend on this brand.",
      },
    ],
    ms: [
      {
        title: "Sambungan flare bocor",
        body: "Kerosakan AUX paling kerap kami temui bukan di dalam mesin. Flare yang dibuat tanpa kunci tork dan telah meresap sejak pemasangan muncul sebagai unit yang perlu gas setiap tahun. Kami potong dan flare semula, uji tekanan dengan nitrogen, dan hanya kemudian mengecas. Tambahan tanpa kerja itu ialah langganan, bukan pembaikan.",
      },
      {
        title: "Papan kawalan tanpa stok tempatan",
        body: "Apabila papan AUX rosak, persoalannya ketersediaan dan bukan diagnosis. Kami mengambil gambar papan dan plat nama, mencari pembekal khusus, dan memberi anda ya atau tidak berserta tarikh. Jika jawapannya tidak, alternatifnya ialah pengawal generik untuk split asas — kurang elegan, berfungsi, dan dihargakan setimpal.",
      },
      {
        title: "Gegelung tidak pernah dicuci dan saliran tersumbat",
        body: "Banyak unit AUX dipasang di bilik yang tiada siapa fikirkan penyelenggaraan. Menjelang tahun ketiga gegelungnya padat dan salirannya berlumpur, dan unit berbau serta kurang sejuk. Cuci chemical dan bilas saliran ialah wang paling berharga yang boleh anda belanjakan pada jenama ini.",
      },
    ],
    zh: [
      {
        title: "扩口接头渗漏",
        body: "我们找到最常见的奥克斯故障，根本不在机器里面。没用扭力扳手做、从装好那天起就在渗的扩口，表现是每年都要加一次气。我们切掉重做、用氮气打压，然后才加注。不做这些只加气，那叫订阅，不叫维修。",
      },
      {
        title: "本地没现货的控制板",
        body: "奥克斯的板坏了，问题在有没有货，不在诊断。我们拍下板和铭牌，去专门供应商那里查，然后给你一个有日期的「有」或「没有」。如果没有，基础分体机可以用通用控制器——不优雅，但能用，价钱也照这个算。",
      },
      {
        title: "从没洗过的翅片与堵塞的排水",
        body: "很多奥克斯装在没人会想到保养的房间里。到了第三年，翅片糊死、排水淤塞，机器又臭又不冷。一次化学清洗加通排水，是这个牌子上最值的一笔钱。",
      },
    ],
  },
  parts: {
    en: "AUX parts are the hardest of any brand on this list to guarantee. Some models share components with other Chinese platforms and can be fixed quickly; others need a part that simply is not imported. We will search, we will tell you what we find, and we will not pretend a part is on its way when it is not. If a repair is not economic we will say so and quote a replacement instead — usually a brand with a local parts network.",
    ms: "Alat ganti AUX ialah yang paling sukar dijamin antara semua jenama dalam senarai ini. Sesetengah model berkongsi komponen dengan platform China lain dan boleh dibaiki dengan cepat; yang lain memerlukan alat ganti yang memang tidak diimport. Kami akan mencari, kami akan beritahu apa yang kami temui, dan kami tidak akan berpura-pura alat ganti sedang dalam perjalanan sedangkan tidak. Jika pembaikan tidak ekonomik kami akan beritahu dan sebut harga penggantian — biasanya jenama dengan rangkaian alat ganti tempatan.",
    zh: "这份名单上，奥克斯的零件是最难保证的。有些型号跟别的中国平台共用元件，能很快修好；有些则要一个根本没进口的件。我们会去找，找到了会告诉你；不会假装零件正在路上，其实没这回事。如果修不划算，我们会直说，然后报一台替换机——通常是本地有零件网的那个牌子。",
  },
  installation: {
    en: "On AUX our installation work is mostly corrective. We re-flare every joint we can reach, pressure-test before charging, and give the drain a proper fall instead of relying on the installer's eye. We also check the electrical supply: some online-sold units are supplied with a plug and flex that is not rated for the starting current of the size on the box, and that is a fire risk rather than a performance issue.",
    ms: "Pada AUX, kerja pemasangan kami kebanyakannya pembetulan. Kami membuat flare semula pada setiap sambungan yang boleh dicapai, uji tekanan sebelum mengecas, dan memberi saliran cerun yang betul dan bukan bergantung pada mata pemasang. Kami juga periksa bekalan elektrik: sesetengah unit yang dijual dalam talian dibekalkan dengan palam dan kabel yang tidak berkadar untuk arus permulaan saiz pada kotak, dan itu risiko kebakaran dan bukan isu prestasi.",
    zh: "奥克斯这边，我们的安装工作多半是纠正。够得到的接头全部重做扩口、加注之前打压、排水给出真正的落差，而不是靠安装师傅的眼力。供电我们也查：有些网售机器配的插头和软线，根本不够箱子上那个匹数的启动电流——那是火灾风险，不是性能问题。",
  },
  faqs: {
    en: [
      {
        question: "Can you get spare parts for an AUX air-cond in Malaysia?",
        answer:
          "Sometimes. Common electrical parts are usually findable; model-specific boards often are not. We will search and give you a straight answer, usually within a few days.",
      },
      {
        question: "My AUX needs gas every year. Is that normal?",
        answer:
          "No. A sealed system does not consume refrigerant. Needing gas annually means a leak, most often at a flare. We find and fix the leak before recharging.",
      },
      {
        question: "Would you install an AUX unit I bought online?",
        answer:
          "Yes, with a pressure test and a proper drain. If the unit is the wrong capacity for the room we will tell you before we start, not after.",
      },
    ],
    ms: [
      {
        question: "Bolehkah anda dapatkan alat ganti untuk aircond AUX di Malaysia?",
        answer:
          "Kadang-kadang. Alat ganti elektrik biasa biasanya boleh ditemui; papan khusus model selalunya tidak. Kami akan mencari dan memberi jawapan terus, biasanya dalam beberapa hari.",
      },
      {
        question: "AUX saya perlu gas setiap tahun. Adakah itu normal?",
        answer:
          "Tidak. Sistem tertutup tidak menggunakan refrigeren. Perlu gas setiap tahun bermakna ada kebocoran, selalunya pada flare. Kami cari dan baiki kebocoran sebelum mengecas semula.",
      },
      {
        question: "Adakah anda akan memasang unit AUX yang saya beli dalam talian?",
        answer:
          "Ya, dengan ujian tekanan dan saliran yang betul. Jika unit itu salah kapasiti untuk bilik, kami akan beritahu sebelum mula, bukan selepas.",
      },
    ],
    zh: [
      {
        question: "在马来西亚，奥克斯的零件你们找得到吗？",
        answer:
          "有时找得到。常用电气件通常有；型号专属的板往往没有。我们会去找，然后给你一个明确的答复，一般几天内。",
      },
      {
        question: "我的奥克斯每年都要加气，正常吗？",
        answer:
          "不正常。密闭系统不消耗冷媒。每年要加一次，说明有漏，最常见在扩口。加注之前我们会先找到并修好那个漏点。",
      },
      {
        question: "网上买的奥克斯你们装吗？",
        answer:
          "装，但要做打压测试、排水也要做对。如果匹数跟房间不配，我们开工前就讲，不是装完才说。",
      },
    ],
  },
  confirmed: true,
};
