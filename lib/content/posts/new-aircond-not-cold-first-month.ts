import type { BlogPost } from "@/lib/content/types";

const post: BlogPost = {
  slug: "new-aircond-not-cold-first-month",
  categoryKey: "troubleshooting",
  category: { en: "Troubleshooting", ms: "Mengatasi masalah", zh: "故障排查" },
  title: {
    en: "A new air-cond that does not feel cold: what to check before you blame the brand",
    ms: "Aircond baharu yang tidak terasa sejuk: apa yang perlu disemak sebelum menyalahkan jenama",
    zh: "新装的冷气不觉得冷：怪牌子之前，先查这些",
  },
  excerpt: {
    en: "In the first month, almost every \"not cold\" complaint is an installation or sizing issue — not a faulty machine. Here is how to prove which one it is.",
    ms: "Pada bulan pertama, hampir setiap aduan \"tidak sejuk\" ialah isu pemasangan atau saiz — bukan mesin rosak. Ini cara membuktikan yang mana satu.",
    zh: "头一个月里，几乎每一宗「不冷」投诉都是安装或匹数问题 —— 不是机器坏。这是分辨的方法。",
  },
  date: "2026-11-30",
  readingMinutes: 4,
  image: {
    src: "/blog/new-aircond-not-cold-first-month.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A newly installed white air-cond unit in a freshly painted room with its cover still protected by film",
      ms: "Unit aircond putih yang baru dipasang dalam bilik yang baru dicat dengan penutupnya masih dilindungi filem",
      zh: "刚刷好漆的房间里，新装的白色冷气机外壳还覆着保护膜",
    },
  },
  body: {
    en: [
      {
        heading: "Month one is the best time to complain",
        paragraphs: [
          "If something is wrong, it is almost certainly an installation fault, and the installer's warranty covers it now. Six months later, the same fault is a repair you pay for — or an argument about who caused it.",
          "So do not wait to see if it \"settles down\". Measure, document, and call while the install is fresh in everybody's memory.",
        ],
      },
      {
        heading: "First, measure the thing you think you feel",
        paragraphs: [
          "Set 24 °C, fan on high, run it fifteen minutes, and put a thermometer in the airflow — about 15 cm from the louvre. Healthy is roughly 8–11 °C below room temperature.",
          "If you get that but the room still feels warm, the machine is working and the problem is sizing, heat gain or airflow direction. If the air is only 2–3 °C below room temperature, the machine is not refrigerating and the fault is in the install.",
        ],
      },
      {
        heading: "Installation faults that show up immediately",
        paragraphs: [
          "No vacuum, or not enough of it: moisture left in the line set, which shows as poor cooling and, later, as a failed compressor.",
          "Undercharge or overcharge for the actual pipe length: the unit cools, but never properly, and the outdoor unit runs unusually hot or unusually quiet.",
          "A kinked or crushed pipe behind the unit, or a flare joint that is seeping slowly. All three are the installer's work and should be found and fixed free in the first weeks.",
        ],
      },
      {
        heading: "Sizing and placement, which are not the machine's fault",
        paragraphs: [
          "A 1.0 HP unit in a 250 sq ft living room open to a corridor will never make the room cold, no matter how long it runs. That is not a warranty claim; it is a sizing decision that should have been made before the purchase.",
          "Also check the obvious: is the room actually closed, is the afternoon sun coming straight through a west window, is the outdoor unit boxed into a corner where it cannot reject heat, and is the indoor unit blowing into a wardrobe rather than into the room?",
        ],
      },
      {
        heading: "Expectation, which is real too",
        paragraphs: [
          "A newly installed unit cools the air faster than it removes humidity, so the first day can feel cold and clammy at once. Give it two or three days of normal use before judging comfort.",
          "And if the room has just been painted or renovated, dust in the air will load the filter within days. Clean the filters in the first week — most \"the new unit is weak\" complaints are a filter full of renovation dust.",
        ],
      },
      {
        heading: "What to say when you call",
        paragraphs: [
          "Give the installer the numbers: room temperature, vent temperature, the setpoint, how long it has run, and the room's dimensions. Then ask them to check the vacuum, the charge for the pipe length, and the flare joints.",
          "A company that sold the unit and did the installation should want to come back in the first month. If they do not, that tells you more than the brochure did.",
        ],
      },
      {
        heading: "Month-one symptoms and who is responsible",
        paragraphs: [
          "The useful question in the first month is not ‘what is wrong with the machine’ but ‘whose obligation is this’. Each symptom below belongs to the installer, the brand, or the room — and getting that wrong is how people end up paying twice.",
        ],
        table: {
          head: ["What you see", "Most likely cause", "Who should fix it"],
          rows: [
            ["Air from the vent is barely colder than the room", "Air left in the line set, or under-charged", "Installer, under the workmanship warranty"],
            ["Water drips from the indoor unit", "Drain with the wrong fall or a blocked outlet", "Installer"],
            ["Ice on the indoor coil", "Restricted airflow or a slow leak at a flare", "Installer first, then the brand if the coil is faulty"],
            ["Error code on the remote", "Sensor or communication fault", "Brand, under its own warranty"],
            ["Cool but never cold enough", "Sizing or room heat gain", "Nobody — this is a purchase decision"],
          ],
        },
      },
      {
        heading: "What to send when you complain",
        paragraphs: [
          "Complaints that get resolved quickly are the ones with evidence attached. Five things, photographed in the first week, make the conversation short and leave no room for ‘it is probably your usage’.",
        ],
        bullets: [
          "A thermometer reading at the vent and at the same height in the middle of the room.",
          "A photo of the outdoor unit, including how much space it has around it.",
          "A photo of the indoor unit with the filter removed.",
          "The model number from the nameplate, and the installation date on the invoice.",
          "A short note of the drain outlet, and whether water is reaching it.",
        ],
      },
      {
        heading: "A seven-day diary that settles the argument",
        paragraphs: [
          "If the installer is resisting, a week of notes turns a dispute into a record. Nothing here needs equipment beyond a thermometer and a phone.",
        ],
        bullets: [
          "Day one: vent temperature and room temperature, twice — once at 2 pm, once at 9 pm.",
          "Day two: the same two readings, plus a photograph of the outdoor unit in place.",
          "Day three: note whether the unit reaches its setpoint within twenty minutes, or runs all night.",
          "Day five: check the drain outlet for flow, and look for any water under the indoor unit.",
          "Day seven: send the whole set in one message, with the invoice number attached.",
        ],
      },
    ],
    ms: [
      {
        heading: "Bulan pertama ialah masa terbaik untuk mengadu",
        paragraphs: [
          "Jika ada sesuatu yang tidak kena, ia hampir pasti kesilapan pemasangan, dan jaminan pemasang melindunginya sekarang. Enam bulan kemudian, kerosakan yang sama ialah pembaikan yang anda bayar — atau pertengkaran tentang siapa puncanya.",
          "Jadi jangan tunggu untuk melihat sama ada ia \"menjadi baik\". Ukur, dokumenkan, dan telefon semasa pemasangan masih segar dalam ingatan semua orang.",
        ],
      },
      {
        heading: "Pertama, ukur perkara yang anda rasa",
        paragraphs: [
          "Tetapkan 24 °C, kipas tinggi, jalankan lima belas minit, dan letakkan termometer di aliran udara — kira-kira 15 sm dari louvre. Sihat ialah kira-kira 8–11 °C di bawah suhu bilik.",
          "Jika anda dapat itu tetapi bilik masih terasa hangat, mesin berfungsi dan masalahnya saiz, perolehan haba atau arah aliran udara. Jika udara hanya 2–3 °C di bawah suhu bilik, mesin tidak menyejukkan dan kesilapan ada pada pemasangan.",
        ],
      },
      {
        heading: "Kesilapan pemasangan yang muncul serta-merta",
        paragraphs: [
          "Tiada vakum, atau tidak cukup: kelembapan tertinggal dalam set paip, yang muncul sebagai penyejukan lemah dan, kemudian, kompressor rosak.",
          "Cas kurang atau berlebihan untuk panjang paip sebenar: unit menyejukkan, tetapi tidak pernah betul-betul, dan unit luar berjalan luar biasa panas atau luar biasa senyap.",
          "Paip tersepit atau remuk di belakang unit, atau sambungan flare yang meresap perlahan. Ketiga-tiganya kerja pemasang dan wajar ditemui serta dibaiki percuma dalam minggu-minggu pertama.",
        ],
      },
      {
        heading: "Saiz dan kedudukan, yang bukan salah mesin",
        paragraphs: [
          "Unit 1.0 HP di ruang tamu 250 kaki persegi yang terbuka ke koridor tidak akan menjadikan bilik sejuk, tidak kira berapa lama ia berjalan. Itu bukan tuntutan jaminan; itu keputusan saiz yang sepatutnya dibuat sebelum pembelian.",
          "Periksa juga yang jelas: bilik benar-benar tertutup ke tidak, matahari petang masuk terus melalui tingkap barat ke tidak, unit luar terkurung di sudut yang tidak boleh membuang haba ke tidak, dan unit dalaman menghembus ke almari dan bukan ke bilik ke tidak.",
        ],
      },
      {
        heading: "Jangkaan, yang juga nyata",
        paragraphs: [
          "Unit yang baru dipasang menyejukkan udara lebih cepat daripada ia membuang kelembapan, jadi hari pertama boleh terasa sejuk dan melekit serentak. Beri dua atau tiga hari penggunaan normal sebelum menilai keselesaan.",
          "Dan jika bilik baru dicat atau diubah suai, habuk dalam udara akan memenuhi penapis dalam beberapa hari. Cuci penapis pada minggu pertama — kebanyakan aduan \"unit baharu lemah\" ialah penapis penuh habuk renovasi.",
        ],
      },
      {
        heading: "Apa yang perlu dikatakan apabila menelefon",
        paragraphs: [
          "Berikan pemasang angka itu: suhu bilik, suhu lubang angin, setpoint, berapa lama ia berjalan, dan dimensi bilik. Kemudian minta mereka memeriksa vakum, cas untuk panjang paip, dan sambungan flare.",
          "Syarikat yang menjual unit dan membuat pemasangan sepatutnya mahu kembali pada bulan pertama. Jika tidak, itu memberitahu anda lebih daripada brosur.",
        ],
      },
      {
        heading: "Simptom bulan pertama dan siapa yang bertanggungjawab",
        paragraphs: [
          "Soalan berguna pada bulan pertama bukan ‘apa yang rosak pada mesin’ tetapi ‘tanggungjawab siapa ini’. Setiap simptom di bawah milik pemasang, jenama, atau bilik itu sendiri — dan salah menentukannya ialah cara orang membayar dua kali.",
        ],
        table: {
          head: ["Apa yang anda lihat", "Punca paling mungkin", "Siapa patut betulkan"],
          rows: [
            ["Udara dari lubang angin hampir tidak lebih sejuk daripada bilik", "Udara tertinggal dalam set paip, atau kurang cas", "Pemasang, di bawah waranti kerja tangan"],
            ["Air menitis dari unit dalaman", "Saliran cerun salah atau alur keluar tersumbat", "Pemasang"],
            ["Ais pada gegelung dalaman", "Aliran udara terhad atau kebocoran perlahan pada flare", "Pemasang dahulu, kemudian jenama jika gegelung rosak"],
            ["Kod ralat pada remote", "Kerosakan sensor atau komunikasi", "Jenama, di bawah warantinya sendiri"],
            ["Sejuk tetapi tidak cukup sejuk", "Saiz atau haba masuk ke bilik", "Tiada sesiapa — ini keputusan pembelian"],
          ],
        },
      },
      {
        heading: "Apa yang perlu dihantar semasa membuat aduan",
        paragraphs: [
          "Aduan yang diselesaikan cepat ialah yang ada bukti. Lima perkara, digambar pada minggu pertama, memendekkan perbualan dan tidak memberi ruang untuk ‘itu mungkin cara penggunaan anda’.",
        ],
        bullets: [
          "Bacaan termometer di lubang angin dan pada ketinggian sama di tengah bilik.",
          "Gambar unit luaran, termasuk berapa ruang di sekelilingnya.",
          "Gambar unit dalaman dengan penapis ditanggalkan.",
          "Nombor model dari pelekat, dan tarikh pemasangan pada invois.",
          "Catatan ringkas alur keluar saliran, dan sama ada air sampai ke situ.",
        ],
      },
      {
        heading: "Diari tujuh hari yang menyelesaikan perdebatan",
        paragraphs: [
          "Jika pemasang berdegil, seminggu catatan menukar pertikaian menjadi rekod. Tiada apa di sini memerlukan peralatan selain termometer dan telefon.",
        ],
        bullets: [
          "Hari satu: suhu lubang angin dan suhu bilik, dua kali — sekali 2 petang, sekali 9 malam.",
          "Hari dua: dua bacaan yang sama, ditambah gambar unit luaran di tempatnya.",
          "Hari tiga: catat sama ada unit mencapai suhu ditetapkan dalam dua puluh minit, atau berjalan sepanjang malam.",
          "Hari lima: periksa aliran di alur keluar saliran, dan cari air di bawah unit dalaman.",
          "Hari tujuh: hantar keseluruhan set dalam satu mesej, dengan nombor invois disertakan.",
        ],
      },
    ],
    zh: [
      {
        heading: "第一个月，是投诉的最好时机",
        paragraphs: [
          "真有问题，几乎一定是安装的问题，而安装保固现在正好覆盖它。六个月后，同一个问题就变成您自己付钱的维修 —— 或者一场「谁弄坏的」争论。",
          "所以别等它「自己稳定下来」。量数字、留记录，趁大家都还记得这次安装的时候打电话。",
        ],
      },
      {
        heading: "先量您以为自己感觉到的东西",
        paragraphs: [
          "设 24 °C、风速最大，跑十五分钟，把温度计放在出风口前约 15 公分。健康状态是比室温低 8–11 °C。",
          "量到这个数、房间还是觉得热 —— 机器没问题，问题在匹数、得热或风向。出风只比室温低 2–3 °C —— 机器没在制冷，问题在安装。",
        ],
      },
      {
        heading: "会马上现形的安装问题",
        paragraphs: [
          "没抽真空、或抽得不够：管路里留下水气 —— 表现为制冷差，之后表现为压缩机坏死。",
          "没按实际管长调整充填量：冷是冷，但永远差一点；室外机异常烫、或异常安静。",
          "机器背后的管子被压扁、或者接头慢慢渗漏。这三样都是安装的工作，头几周内应该免费查出来、免费修好。",
        ],
      },
      {
        heading: "匹数与位置 —— 不是机器的错",
        paragraphs: [
          "1.0 匹装在 250 平方英尺、还连着走廊的客厅，跑多久都不会冷。那不是保固索赔，那是买之前就该做对的决定。",
          "也看看显眼的地方：门真的关上了吗？西晒的窗是不是直射进来？室外机是不是被塞在排不了热的角落？室内机是不是对着衣柜吹，而不是对着房间吹？",
        ],
      },
      {
        heading: "「期待」也是真实因素",
        paragraphs: [
          "新机器降温比除湿快，所以第一天可能又冷又黏。给它两三天正常使用，再判断舒不舒服。",
          "如果房间刚刷漆或刚装修，空气里的灰几天就能把滤网喂饱。第一周就洗滤网 —— 多数「新机很弱」的投诉，都是滤网里塞满了装修灰。",
        ],
      },
      {
        heading: "打电话时该说什么",
        paragraphs: [
          "把数字给安装方：室温、出风温度、设定温度、跑了多久、房间多大。然后请他们检查真空、按管长的充填量、以及各个接头。",
          "卖机器又装机的那家公司，第一个月应该愿意回来。如果他们不愿意 —— 那比宣传册更能说明问题。",
        ],
      },
      {
        heading: "第一个月的症状，以及该找谁",
        paragraphs: [
          "第一个月里真正有用的问题不是「机器哪里坏了」，而是「这是谁的责任」。下面每个症状属于安装方、品牌，还是房间本身 —— 判断错了，就会花两次钱。",
        ],
        table: {
          head: ["你看到的", "最可能的原因", "该由谁修"],
          rows: [
            ["出风几乎不比室温凉", "管路里有空气，或冷媒不足", "安装方，走工艺保修"],
            ["室内机滴水", "排水坡度做反，或出口堵塞", "安装方"],
            ["室内盘管结冰", "风量不足，或喇叭口慢性漏气", "先找安装方；盘管本身有问题才找品牌"],
            ["遥控出现错误码", "传感器或通讯故障", "品牌，走原厂保修"],
            ["凉，但不够冷", "匹数不足或房间进热", "没有人 —— 这是购买决定"],
          ],
        },
      },
      {
        heading: "投诉时该发什么",
        paragraphs: [
          "能快速解决的投诉，都是带着证据来的。五样东西，在第一个星期拍下来，对话就会很短，也没人再说「大概是你使用方式的问题」。",
        ],
        bullets: [
          "出风口和房间中央同一高度的两支温度读数。",
          "室外机的照片，连同它周围留了多少空间。",
          "拆掉滤网后的室内机照片。",
          "铭牌上的型号，以及单据上的安装日期。",
          "排水出口的简短记录，水到底有没有流到那里。",
        ],
      },
      {
        heading: "一份七天的记录，能结束一场争论",
        paragraphs: [
          "如果安装方在推，一个星期的笔记就能把争执变成记录。这里除了温度计和手机，什么都不需要。",
        ],
        bullets: [
          "第一天：出风温度和室温，量两次 —— 下午两点一次，晚上九点一次。",
          "第二天：同样两个读数，外加一张室外机就位的照片。",
          "第三天：记录机器是否在二十分钟内达到设定温度，还是整夜都在跑。",
          "第五天：看排水出口有没有水流出，室内机下面有没有水。",
          "第七天：把整套内容放在一条消息里发过去，附上单据编号。",
        ],
      },
    ],
  },
  related: {
    services: ["installation", "repair"],
    problems: ["notCooling", "weakAirflow"],
    posts: ["aircond-installation-mistakes", "aircond-not-cold-causes", "aircond-installation-checklist"],
  },
  faqs: {
    en: [
      {
        question: "The installer says it is normal for a new unit to take a week to settle. Is that true?",
        answer: "No. A correctly installed and correctly charged unit reaches its setpoint on the first afternoon. What can take a week is the room drying out — plaster, paint and new furniture release moisture — but the air at the vent should be 8 to 11 degrees colder than the room from day one.",
      },
      {
        question: "Who pays if the unit turns out to be short of gas?",
        answer: "The installer, if the system was never charged correctly or is leaking at a joint they made. The brand, if the coil itself is faulty. You should not be paying for gas in month one on a new installation, and a top-up offered as ‘goodwill’ is usually a leak being papered over.",
      },
      {
        question: "Can complaining too early be a problem?",
        answer: "Only if you have nothing to show. Photographs and two temperature readings cost nothing and are what turn a conversation into a decision. Without them, month one becomes an argument about perception, and month thirteen becomes your problem.",
      },
      {
        question: "How long should I give it before complaining?",
        answer:
          "A day, not a month. Measure the air off the vent and the room temperature a metre away, and write both down. A new unit that cannot pull a room down in normal conditions is a warranty conversation, not a preference.",
      },
      {
        question: "Can a bad installation make a good unit feel weak?",
        answer:
          "Yes, and that is the usual answer: a short charge, a kinked line set, an outdoor unit boxed in without airflow or a room whose door does not close. The machine is rarely the culprit in month one.",
      },
    ],
    ms: [
      {
        question: "Pemasang kata unit baharu biasa mengambil seminggu untuk stabil. Betulkah?",
        answer: "Tidak. Unit yang dipasang dan diisi dengan betul mencapai suhu yang ditetapkan pada petang pertama. Yang mungkin mengambil seminggu ialah bilik menjadi kering — plaster, cat dan perabot baharu melepaskan kelembapan — tetapi udara di lubang angin sepatutnya sudah 8 hingga 11 darjah lebih sejuk daripada bilik sejak hari pertama.",
      },
      {
        question: "Siapa yang bayar jika unit didapati kurang gas?",
        answer: "Pemasang, jika sistem tidak pernah diisi dengan betul atau bocor pada sambungan yang mereka buat. Jenama, jika gegelung itu sendiri rosak. Anda tidak sepatutnya membayar gas pada bulan pertama pemasangan baharu, dan tambahan yang ditawarkan sebagai ‘ihsan’ biasanya ialah kebocoran yang ditutup kertas.",
      },
      {
        question: "Adakah mengadu terlalu awal itu masalah?",
        answer: "Hanya jika anda tiada apa-apa untuk ditunjukkan. Gambar dan dua bacaan suhu tidak berharga apa-apa dan itulah yang menukar perbualan menjadi keputusan. Tanpanya, bulan pertama menjadi perdebatan tentang tanggapan, dan bulan ketiga belas menjadi masalah anda.",
      },
      {
        question: "Berapa lama patut saya tunggu sebelum membuat aduan?",
        answer:
          "Satu hari, bukan sebulan. Ukur suhu udara keluar dari lubang dan suhu bilik satu meter jauhnya, dan catat kedua-duanya. Unit baru yang tidak dapat menyejukkan bilik dalam keadaan normal ialah perbualan waranti, bukan pilihan.",
      },
      {
        question: "Bolehkah pemasangan buruk membuat unit baik terasa lemah?",
        answer:
          "Ya, dan itulah jawapan biasa: isian kurang, set paip terlipat, unit luar terkurung tanpa aliran udara atau bilik yang pintunya tidak tertutup. Mesin jarang menjadi punca pada bulan pertama.",
      },
    ],
    zh: [
      {
        question: "师傅说新机要一个星期才「稳定」，真的吗？",
        answer: "不是。安装正确、充注正确的机器，第一个下午就达到设定温度。真正要一个星期的是房间在干 —— 石灰、油漆和新家具在放湿 —— 但出风从第一天起就该比室温低 8 到 11 度。",
      },
      {
        question: "如果查出冷媒不足，谁付钱？",
        answer: "是他做的接头漏、或从一开始就没充够，就由安装方付；是盘管本身坏，就由品牌负责。新装第一个月不该由您付冷媒钱，而以「人情」名义送的补气，通常是在把漏用纸糊起来。",
      },
      {
        question: "太早投诉会有问题吗？",
        answer: "只有在您什么证据都没有的时候才有。照片和两支温度读数不花钱，却能把一场对话变成一次决定。没有它们，第一个月就变成「感觉」之争，第十三个月就变成您自己的问题。",
      },
      {
        question: "该等多久才去投诉？",
        answer:
          "等一天，不是等一个月。量出风口温度和一米外的室温，两个都记下来。正常情况下拉不下温度的新机，是保修问题，不是偏好问题。",
      },
      {
        question: "安装做得差会让好机器显得没力吗？",
        answer:
          "会，而且这通常就是答案：充注不足、管路折扁、室外机被围住没有风、或房间门关不严。第一个月出问题，很少是机器的错。",
      },
    ],
  },
  };

export default post;
