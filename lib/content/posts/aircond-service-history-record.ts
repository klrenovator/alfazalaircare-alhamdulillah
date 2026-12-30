import type { BlogPost } from "@/lib/content/types";

/**
 * Maintenance guide — the record.
 *
 * A card per unit, filled in at every visit, is the cheapest piece of
 * maintenance equipment a household or a building can own. Written for both.
 */
const post: BlogPost = {
  slug: "aircond-service-history-record",
  categoryKey: "maintenance",
  category: { en: "Maintenance", ms: "Penyelenggaraan", zh: "保养" },
  title: {
    en: "The one-page record that saves money on every air-cond repair",
    ms: "Rekod satu halaman yang menjimatkan wang pada setiap pembaikan aircond",
    zh: "一张纸的记录，能在每一次空调维修上省钱",
  },
  excerpt: {
    en: "Model, serial, install date, and one line per visit. It is what makes a warranty claim possible, a repair diagnosable and a secondhand unit sellable.",
    ms: "Model, nombor siri, tarikh pemasangan, dan satu baris setiap lawatan. Ia yang menjadikan tuntutan jaminan mungkin, pembaikan boleh didiagnosis dan unit terpakai boleh dijual.",
    zh: "型号、序列号、安装日期，每一次上门一行。它让保修索赔有可能、让故障查得出来、让二手机卖得掉。",
  },
  date: "2026-11-30",
  pricesChecked: "2026-11-30",
  readingMinutes: 4,
  image: {
    src: "/blog/aircond-service-history-record.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A handwritten service log card clipped beside a wall-mounted air-conditioner, with a technician's pen and a small torch resting on a ledge below",
      ms: "Kad log servis bertulisan tangan dikepil di sebelah penghawa dingin dinding, dengan pen juruteknik dan lampu suluh kecil di atas birai di bawahnya",
      zh: "一张手写的保养记录卡夹在壁挂空调旁边，下面的台沿上放着师傅的笔和一支小手电",
    },
  },
  body: {
    en: [
      {
        heading: "What the record is for",
        paragraphs: [
          "Three things need the same six facts: a warranty claim, a fault that keeps coming back, and the sale of a unit or a flat. Those six facts are the model, the serial, the installation date, the refrigerant, what was done at each visit, and what was added — gas, a part, a pump.",
          "Without them, every one of those conversations starts from zero. A technician spends the first twenty minutes establishing what a card would have told him, and a buyer discounts what he cannot verify.",
          "The record is one page. It takes two minutes to start and one line per visit to keep, and it is the only maintenance item on this site that costs nothing at all.",
        ],
      },
      {
        heading: "What to write down, and where to find it",
        paragraphs: [
          "The model and serial are on the rating plate, on the side or underside of the indoor unit and on the outdoor unit. Photograph both plates on installation day, before the trunking goes on, and keep the photos with the invoice.",
          "The refrigerant is on the same plate — R32, R410A or R22 — and the charge in kilograms is sometimes there too. That line decides what can be put in the system later, and it is the line nobody remembers five years on.",
          "The installation date is on your invoice, and it is the start of every warranty clock: the manufacturer's, ours, and the pipework. If the invoice is lost, the plate gives a manufacturing date, which is not the same thing.",
        ],
        table: {
          head: ["Field", "Where it comes from", "What it decides later"],
          rows: [
            ["Model and serial", "The rating plate, both units", "Which parts fit, and whether a warranty claim is possible"],
            ["Installation date", "Your invoice", "The start of three warranties — unit, workmanship, pipework"],
            ["Refrigerant and charge", "The rating plate", "What can legally and safely be added"],
            ["Each visit: date and work done", "The technician, or you", "Whether a recurring fault is a pattern"],
            ["Gas added, and how much", "The technician's note", "Whether the system has a leak that was never found"],
            ["Parts replaced", "The invoice", "Whether a repair is worth repeating or the unit is done"],
            ["The complaint in the customer's words", "You, at the time", "What to check first on the next visit"],
          ],
        },
      },
      {
        heading: "The line that matters most: gas added",
        paragraphs: [
          "If the record shows gas added twice in two years and no leak was found either time, that is not a servicing history — it is the same leak being paid for twice. A system is sealed; it does not consume refrigerant. Every top-up is a repair that was not done.",
          "That single line is also the strongest argument in a repair-or-replace conversation. A compressor that has been running short of charge for a year is a compressor that has run hot, and the record is what tells you whether the unit has been living on top-ups.",
          "So ask for it to be written down. A technician who tops up gas without noting the quantity and the pressure is leaving you without the one fact that would end the cycle.",
        ],
      },
      {
        heading: "For a household",
        paragraphs: [
          "Keep a card taped inside a cupboard door or in the same folder as the invoice, one per unit if you have several. Note the visit date, what was done, and any number the technician mentions — pressures, a temperature drop, a part.",
          "If a unit has been washed twice and is still smelly, or serviced twice and still not cold, the card is what lets the next person see the pattern in thirty seconds rather than starting again. It also stops you being sold the same fix twice.",
          "A basic service is RM 120–170 and a wash RM 160–250 by band; the card is how you know which one you actually had, and how long ago. That is worth more than the two minutes it takes.",
        ],
      },
      {
        heading: "For a building or a business",
        paragraphs: [
          "Number the units to a floor plan and keep one sheet per unit, or one spreadsheet with a row per visit. The published annual maintenance rows — RM 1,299 and RM 2,199 for offices, RM 3,999 for commercial — are easier to justify, and easier to challenge, with a record behind them.",
          "The record is also what makes a handover possible. A new tenant, a new building manager or a buyer will ask what has been done and when; a folder answers it, and a blank look does not.",
          "We keep job records for seven years, which is the period our privacy notice states. That covers a warranty argument, a dispute and a repeat visit — but it does not cover the years before you became our customer, which is why the card in the cupboard still matters.",
        ],
      },
    ],
    ms: [
      {
        heading: "Untuk apa rekod itu",
        paragraphs: [
          "Tiga perkara memerlukan enam fakta yang sama: tuntutan jaminan, kerosakan yang berulang, dan penjualan unit atau flat. Enam fakta itu ialah model, nombor siri, tarikh pemasangan, refrigeran, apa yang dibuat setiap lawatan, dan apa yang ditambah — gas, bahagian, pam.",
          "Tanpanya, setiap perbualan itu bermula dari kosong. Juruteknik menghabiskan dua puluh minit pertama menetapkan apa yang kad sepatutnya beritahu, dan pembeli mendiskaun apa yang tidak dapat disahkan.",
          "Rekod itu satu halaman. Ia mengambil dua minit untuk dimulakan dan satu baris setiap lawatan untuk dikekalkan, dan ia satu-satunya item penyelenggaraan di laman ini yang tidak berbelanja apa-apa langsung.",
        ],
      },
      {
        heading: "Apa yang perlu ditulis, dan di mana mencarinya",
        paragraphs: [
          "Model dan nombor siri ada pada plat penilaian, di sisi atau bawah unit dalaman dan pada unit luaran. Gambar kedua-dua plat pada hari pemasangan, sebelum penutup dipasang, dan simpan gambar itu bersama invois.",
          "Refrigeran ada pada plat yang sama — R32, R410A atau R22 — dan cas dalam kilogram kadangkala turut ada. Baris itu menentukan apa yang boleh dimasukkan ke dalam sistem kemudian, dan ia baris yang tiada siapa ingat lima tahun kemudian.",
          "Tarikh pemasangan ada pada invois anda, dan ia permulaan setiap jam jaminan: pengeluar, kami, dan paip. Jika invois hilang, plat memberi tarikh pembuatan, yang bukan perkara yang sama.",
        ],
        table: {
          head: ["Medan", "Dari mana", "Apa yang ia tentukan kemudian"],
          rows: [
            ["Model dan nombor siri", "Plat penilaian, kedua-dua unit", "Bahagian mana yang muat, dan sama ada tuntutan jaminan mungkin"],
            ["Tarikh pemasangan", "Invois anda", "Permulaan tiga jaminan — unit, mutu kerja, paip"],
            ["Refrigeran dan cas", "Plat penilaian", "Apa yang boleh ditambah secara sah dan selamat"],
            ["Setiap lawatan: tarikh dan kerja", "Juruteknik, atau anda", "Sama ada kerosakan berulang itu satu corak"],
            ["Gas ditambah, dan berapa banyak", "Catatan juruteknik", "Sama ada sistem ada kebocoran yang tidak pernah ditemui"],
            ["Bahagian diganti", "Invois", "Sama ada pembaikan wajar diulang atau unit sudah tamat"],
            ["Aduan dalam kata pelanggan", "Anda, pada masa itu", "Apa yang perlu diperiksa dahulu pada lawatan seterusnya"],
          ],
        },
      },
      {
        heading: "Baris paling penting: gas ditambah",
        paragraphs: [
          "Jika rekod menunjukkan gas ditambah dua kali dalam dua tahun dan tiada kebocoran ditemui pada kedua-duanya, itu bukan sejarah servis — itu kebocoran yang sama dibayar dua kali. Sistem itu tertutup; ia tidak memakan refrigeran. Setiap tambahan ialah pembaikan yang tidak dibuat.",
          "Baris tunggal itu juga hujah terkuat dalam perbualan baiki-atau-ganti. Kompressor yang berjalan kekurangan cas selama setahun ialah kompressor yang berjalan panas, dan rekod itulah yang memberitahu sama ada unit telah hidup atas tambahan.",
          "Jadi minta ia ditulis. Juruteknik yang menambah gas tanpa mencatat kuantiti dan tekanan meninggalkan anda tanpa satu fakta yang akan menamatkan kitaran itu.",
        ],
      },
      {
        heading: "Untuk isi rumah",
        paragraphs: [
          "Simpan kad yang dilekatkan di dalam pintu almari atau dalam fail yang sama dengan invois, satu bagi setiap unit jika anda ada beberapa. Catat tarikh lawatan, apa yang dibuat, dan apa-apa angka yang disebut juruteknik — tekanan, penurunan suhu, sesuatu bahagian.",
          "Jika unit telah dicuci dua kali dan masih berbau, atau diservis dua kali dan masih tidak sejuk, kad itulah yang membolehkan orang seterusnya melihat coraknya dalam tiga puluh saat dan bukan bermula semula. Ia juga menghalang anda dijual pembaikan yang sama dua kali.",
          "Servis asas RM 120–170 dan cucian RM 160–250 mengikut jalur; kad itulah cara anda tahu yang mana sebenarnya anda dapat, dan berapa lama dahulu. Itu lebih bernilai daripada dua minit yang diambilnya.",
        ],
      },
      {
        heading: "Untuk bangunan atau perniagaan",
        paragraphs: [
          "Nomborkan unit sepadan pelan lantai dan simpan satu helaian bagi setiap unit, atau satu hamparan dengan satu baris setiap lawatan. Baris penyelenggaraan tahunan terbitan — RM 1,299 dan RM 2,199 untuk pejabat, RM 3,999 untuk komersial — lebih mudah dijustifikasi, dan lebih mudah dicabar, dengan rekod di belakangnya.",
          "Rekod itu juga yang menjadikan penyerahan mungkin. Penyewa baharu, pengurus bangunan baharu atau pembeli akan bertanya apa yang telah dibuat dan bila; fail menjawabnya, dan pandangan kosong tidak.",
          "Kami menyimpan rekod kerja selama tujuh tahun, iaitu tempoh yang dinyatakan dalam notis privasi kami. Itu meliputi hujah jaminan, pertikaian dan lawatan berulang — tetapi ia tidak meliputi tahun-tahun sebelum anda menjadi pelanggan kami, sebab itulah kad dalam almari masih penting.",
        ],
      },
    ],
    zh: [
      {
        heading: "这张记录是干什么的",
        paragraphs: [
          "有三件事需要同样的六个事实：保修索赔、反复出现的故障、以及卖机器或者卖房子。这六个事实是：型号、序列号、安装日期、冷媒、每次上门做了什么、以及加了什么 —— 冷媒、零件、泵。",
          "没有它们，上面每一次对话都从零开始。师傅花前二十分钟去确认一张卡片本来就能告诉他的事，而买家会给他核实不了的东西打折。",
          "记录就一页。开始写要两分钟，每次上门加一行，而它是这个站上唯一一分钱不花的保养项目。",
        ],
      },
      {
        heading: "写什么，在哪儿找",
        paragraphs: [
          "型号和序列号在铭牌上，室内机侧面或者底下、室外机上各有一块。安装那天、线槽盖上去之前，把两块都拍下来，照片跟发票放在一起。",
          "冷媒也在这块牌上 —— R32、R410A 或者 R22 —— 有时还写充注量。这一行决定以后能往系统里加什么，也正是五年后谁也记不住的那一行。",
          "安装日期在您的发票上，它是三个保修时钟的起点：厂家的、我们的、和管路的。发票丢了，铭牌上只有生产日期，那不是同一件事。",
        ],
        table: {
          head: ["字段", "从哪来", "以后决定什么"],
          rows: [
            ["型号和序列号", "两块铭牌", "哪个零件能装，以及保修索赔到底有没有可能"],
            ["安装日期", "您的发票", "三个保修的起点 —— 机器、工艺、管路"],
            ["冷媒与充注量", "铭牌", "什么能合法、安全地加进去"],
            ["每次上门的日期和工作", "师傅，或者您自己", "反复的故障到底是不是一个规律"],
            ["加了冷媒、加了多少", "师傅的记录", "系统里是不是有个从来没找到的漏"],
            ["换过的零件", "发票", "这次维修值不值得再来一次，或者机器到点了"],
            ["客户原话里的抱怨", "当时您自己", "下一次上门先查什么"],
          ],
        },
      },
      {
        heading: "最要紧的一行：加了多少冷媒",
        paragraphs: [
          "如果记录显示两年里加了两次冷媒、两次都没找到漏点，那不是保养史 —— 那是同一个漏，付了两次钱。系统是封闭的，它不消耗冷媒；每一次加气，都是一次没做的维修。",
          "这一行也是「修还是换」这场对话里最有力的论据。缺冷媒跑了一年的压缩机，是跑热了一年的压缩机；而记录告诉您，这台机器是不是一直靠加气活着。",
          "所以要让他们写下来。一个加了气、却不记数量、不记压力的师傅，等于把唯一能结束这个循环的事实拿走了。",
        ],
      },
      {
        heading: "给家庭",
        paragraphs: [
          "把卡片贴在柜门里面，或者跟发票放在同一个文件夹，有几台就几张。写上上门日期、做了什么，以及师傅提到的任何数字 —— 压力、温差、某个零件。",
          "一台机器洗了两次还有味，或者保养了两次还不冷，这张卡就是让下一个人三十秒内看见规律的东西，而不是从头再来一遍。它也免得您把同一个维修买两次。",
          "按档位基本保养 RM 120–170、清洗 RM 160–250；卡片让您知道上次做的到底是哪一样、多久以前。那比它花掉的两分钟值钱。",
        ],
      },
      {
        heading: "给楼宇和企业",
        paragraphs: [
          "按平面图给机器编号，一台一张纸，或者一张表、每次上门一行。公布的年保价目 —— 办公室 RM 1,299 和 RM 2,199、商用 RM 3,999 —— 背后有记录的时候，更容易说明它值，也更容易质疑它不值。",
          "记录也是让交楼成为可能的东西。新租户、新物业经理、或者买家都会问做过什么、什么时候做的；一个文件夹能回答，一脸茫然不能。",
          "我们保留工单记录七年，这是我们隐私声明里写的期限。那覆盖保修争议、纠纷和回访 —— 但它盖不到您成为我们客户之前那些年，这就是柜子里那张卡仍然重要的原因。",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "What should I record for each air-cond?",
        answer:
          "Model, serial, installation date, refrigerant, and one line per visit: the date, what was done, any gas added and any part replaced. Two minutes to start, a line per visit to keep.",
      },
      {
        question: "Why does the gas line matter so much?",
        answer:
          "Because a sealed system does not consume refrigerant. Gas added twice with no leak found twice means the same leak was paid for twice, and it changes the repair-or-replace decision.",
      },
      {
        question: "Does it help with a warranty claim?",
        answer:
          "It is often the difference between a claim and a refusal. Manufacturer warranties run from the original installation date, and the invoice plus the plate is what proves it.",
      },
      {
        question: "Do you keep records of your visits?",
        answer:
          "Yes — job records for seven years, which is what our privacy notice states. That covers disputes and repeat visits, but not the years before you became a customer.",
      },
      {
        question: "Is a spreadsheet worth it for one unit?",
        answer:
          "A card in the cupboard is enough for one unit. For a building, number units to a floor plan and keep a row per visit — it makes handovers and contracts far easier to justify.",
      },
    ],
    ms: [
      {
        question: "Apa yang patut saya rekod bagi setiap aircond?",
        answer:
          "Model, nombor siri, tarikh pemasangan, refrigeran, dan satu baris setiap lawatan: tarikh, apa yang dibuat, gas yang ditambah dan bahagian yang diganti. Dua minit untuk mula, satu baris setiap lawatan untuk kekal.",
      },
      {
        question: "Mengapa baris gas begitu penting?",
        answer:
          "Kerana sistem tertutup tidak memakan refrigeran. Gas ditambah dua kali tanpa kebocoran ditemui dua kali bermakna kebocoran yang sama dibayar dua kali, dan ia mengubah keputusan baiki-atau-ganti.",
      },
      {
        question: "Adakah ia membantu tuntutan jaminan?",
        answer:
          "Ia sering perbezaan antara tuntutan dan penolakan. Jaminan pengeluar berjalan dari tarikh pemasangan asal, dan invois serta plat itulah yang membuktikannya.",
      },
      {
        question: "Adakah anda menyimpan rekod lawatan anda?",
        answer:
          "Ya — rekod kerja selama tujuh tahun, iaitu apa yang dinyatakan notis privasi kami. Itu meliputi pertikaian dan lawatan berulang, tetapi tidak tahun-tahun sebelum anda menjadi pelanggan.",
      },
      {
        question: "Adakah hamparan berbaloi untuk satu unit?",
        answer:
          "Kad dalam almari cukup untuk satu unit. Untuk bangunan, nomborkan unit sepadan pelan lantai dan simpan satu baris setiap lawatan — ia menjadikan penyerahan dan kontrak jauh lebih mudah dijustifikasi.",
      },
    ],
    zh: [
      {
        question: "每台空调该记什么？",
        answer:
          "型号、序列号、安装日期、冷媒，加上每次上门一行：日期、做了什么、加了多少冷媒、换了什么零件。开始写两分钟，每次加一行。",
      },
      {
        question: "为什么「加冷媒」这一行这么要紧？",
        answer:
          "因为封闭系统不消耗冷媒。两年加了两次、两次都没找到漏，就是同一个漏付了两次钱，而它会影响「修还是换」的决定。",
      },
      {
        question: "对保修索赔有帮助吗？",
        answer:
          "它常常就是「赔」和「不赔」之间的差别。厂家保修从原始安装日算，而发票加铭牌就是证明。",
      },
      {
        question: "你们自己留存上门记录吗？",
        answer:
          "留存 —— 工单记录七年，这是隐私声明里写的。它覆盖争议和回访，但不覆盖您成为我们客户之前那些年。",
      },
      {
        question: "只有一台机器，值得做表格吗？",
        answer:
          "一台机器，柜子里一张卡就够了。楼宇就按平面图给机器编号、每次上门一行 —— 交楼和合同都会好解释得多。",
      },
    ],
  },
  related: {
    services: ["maintenance", "servicing"],
    problems: ["notCooling", "badSmell"],
    posts: ["aircond-amc-vs-one-time-service", "aircond-warranty-guide", "prepare-for-service-visit"],
  },
};

export default post;
