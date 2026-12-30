import type { BlogPost } from "@/lib/content/types";

/**
 * Comparison, 30 of 30 — a paid diagnostic against a free quotation.
 *
 * The two documents answer different questions. A quotation prices work; a
 * diagnosis names a fault. For a wash the first is enough and costs nothing.
 * For "it is not cold" or "it keeps tripping" the first cannot exist yet,
 * which is what the RM 120 buys.
 */
const post: BlogPost = {
  slug: "paid-diagnostic-vs-free-quotation",
  categoryKey: "pricing",
  category: { en: "Pricing", ms: "Harga", zh: "价格" },
  title: {
    en: "A free quotation or a RM 120 diagnostic? They answer different questions",
    ms: "Sebut harga percuma atau diagnostik RM 120? Kedua-duanya menjawab soalan berbeza",
    zh: "免费的报价，还是 RM 120 的检查？它们回答的不是同一个问题",
  },
  excerpt: {
    en: "For a wash, the price is already on the list and a quotation costs nothing. For a unit that trips or will not cool, nobody can quote honestly until somebody has measured it — and that is what the RM 120 buys, absorbed into the repair if it is fixed on the visit.",
    ms: "Untuk cucian, harganya sudah ada dalam senarai dan sebut harga tidak berharga apa-apa. Untuk unit yang terpelantik atau tidak sejuk, tiada siapa boleh menyebut harga dengan jujur sehingga seseorang mengukurnya — dan itulah yang dibeli oleh RM 120, diserap ke pembaikan jika dibaiki pada lawatan itu.",
    zh: "清洗的价钱价目表上已有，报价不花钱。至于跳闸、不冷的机器，在有人量过之前，没有人能诚实报价 —— RM 120 买的就是这一次测量，当天修好就并入维修费。",
  },
  differentiator: {
    en: "A quotation is a price for work already defined; a diagnostic is the work of defining it. Published rows cover the first for free — there is nothing to survey about a wash — while a fault has to be found before it can be priced, and finding it is the RM 120.",
    ms: "Sebut harga ialah harga untuk kerja yang sudah ditentukan; diagnostik ialah kerja menentukan itu. Baris yang diterbitkan meliputi yang pertama secara percuma — tiada apa untuk disurvei tentang cucian — manakala kerosakan perlu dicari sebelum ia boleh dihargakan, dan mencarinya ialah RM 120.",
    zh: "报价是对已经定义好的工作给价；检查是把工作定义出来的那件事。公布价目已经免费覆盖了前者 —— 一次清洗没什么可勘察的 —— 而故障必须先找到才能报价，找到它，就是那 RM 120。",
  },
  date: "2026-11-30",
  pricesChecked: "2026-11-30",
  readingMinutes: 5,
  image: {
    src: "/blog/paid-diagnostic-vs-free-quotation.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A technician's manifold gauge set and clamp meter on a cloth beside an open air-cond unit, with a printed price list on the table",
      ms: "Set tolok manifold dan meter pengapit juruteknik di atas kain di sebelah unit aircond terbuka, dengan senarai harga bercetak di atas meja",
      zh: "摊开的冷气机旁，布上放着技师的压力表和钳形表，桌上一份打印的价目表",
    },
  },
  body: {
    en: [
      {
        heading: "Two documents, two questions",
        paragraphs: [
          "\"How much to wash a 1.5 HP wall unit?\" has an answer before anybody visits: RM 160. It is a published row, the work is the same on every wall unit of that size, and a quotation for it is a formality.",
          "\"Why does it trip after an hour?\" has no answer until somebody measures the current, checks the capacitor, and looks at what the unit does when it is asked to start hot. A quotation for that question would be a guess with a price attached.",
          "So the comparison is not free against paid. It is a document that prices known work against a visit that makes the work knowable — and the second one costs RM 120, which is absorbed into the repair when the repair happens on that visit.",
        ],
      },
      {
        heading: "What a free quotation is genuinely good for",
        paragraphs: [
          "Anything on the published list. A service is RM 120–170 depending on capacity, a chemical wash is RM 160–250, an installation is RM 360–460 for a wall unit at the standard bands, a cassette installation is RM 390–520. Those are the prices; there is nothing to survey.",
          "It is also the right tool for a job whose scope depends on the site rather than the fault: how many metres of copper a room needs, whether a bracket or a stand is required, whether an extra plug point is needed at RM 150. Those are questions a photograph and a measurement answer, and they are not faults.",
          "And it is fair to ask any company for a written quotation for that kind of work. If somebody will not put a number in writing for a standard job on a published list, that is a reason to keep looking.",
        ],
      },
      {
        heading: "What a free quotation cannot do, and what it costs you when it tries",
        paragraphs: [
          "A fault cannot be priced from a description. \"Not cold\" is at least six different things — a blocked filter, a dirty coil, a low charge, a failing capacitor, a board, an undersized unit for the room — and they range from a RM 120 service to a RM 1,500 inverter board. A company that quotes one of those over the phone is guessing, and the guess is usually the cheap one, because the cheap number wins the booking.",
          "That is how a RM 99 wash voucher ends up costing more than a RM 160 wash: the voucher covers a service that was never the problem, and the actual fault is found on a second visit that the voucher does not cover.",
          "The other pattern to recognise is the free survey that is really a sales visit: a technician arrives, declares the machine unsafe or beyond repair, and offers a replacement on the spot. We do not do that, because the only thing a survey can establish without measuring is how old the casing looks.",
        ],
      },
      {
        heading: "What the RM 120 actually buys",
        paragraphs: [
          "A diagnostic visit is a measurement, and the report names a fault rather than a feeling. In practice that means: supply and return air temperatures so the unit's actual cooling can be calculated, refrigerant pressures against the ambient, the current the compressor draws, the drain's flow rate, the error code if the board is reporting one, and a look at the coil and blower through the flap.",
          "The rows are specific, because the measurements differ: a no-cooling diagnosis is RM 120, a water leakage diagnosis RM 120, refrigerant leak detection RM 120, basic troubleshooting RM 120. A PCB fault diagnosis is RM 150, an advanced electrical diagnosis RM 150 and an inverter system diagnosis RM 180, because those take longer and need the meter in more places.",
          "What you leave with is a named fault, a price for the repair from the same list, and a decision you can take a day to make. If the repair happens on that visit, the RM 120 comes off the total — you are not paying twice for the same visit.",
        ],
        table: {
          head: ["The question", "Free quotation", "Paid diagnostic (RM 120)"],
          rows: [
            ["Wash or service price", "Yes — it is the published row", "Unnecessary"],
            ["Installation scope and pipe length", "Yes, from a photo or a site check", "Unnecessary"],
            ["Why it is not cold", "Only a guess", "Measured: air temperatures, pressures, current"],
            ["Why it trips after an hour", "Cannot be answered", "Measured: current draw and capacitor"],
            ["Which board fault it is", "Cannot be answered", "PCB diagnosis at RM 150"],
            ["What you get in writing", "A price", "A named fault and a price for the fix"],
            ["Cost when the repair happens the same visit", "Nothing", "Nothing — RM 120 absorbed into the repair"],
            ["Cost when no work is done", "Nothing, and no answer", "RM 120, and an answer"],
          ],
        },
      },
      {
        heading: "When the RM 120 feels like money wasted, and when it does not",
        paragraphs: [
          "It feels wasted when the fault turns out to be a filter that needed washing, because that is a thing you could have done yourself for nothing. That is the honest risk, and it is why the first check on our list for any \"not cold\" complaint is the filter — we would rather tell you to wash it than sell you a visit.",
          "It does not feel wasted when the alternative is a second visit, or a part replaced on a guess, or a machine condemned by someone who never put a meter on it. A RM 180–230 capacitor found on a RM 120 visit is cheaper than a RM 450–800 compressor replaced on a hunch.",
          "The middle case is the one worth naming: if you call with a description and we can name the likely cause from it, we say so on the phone and tell you what the visit will check. What we will not do is name a price for a repair before the fault is found.",
        ],
      },
      {
        heading: "What we will not do",
        paragraphs: [
          "We will not quote a repair price from a WhatsApp description, and we will not take a booking for a specific part on the strength of a symptom. Both are guesses, and the invoice that follows a guess is the one that damages trust.",
          "We will not charge a diagnostic fee and then hand you a quote that ignores what was measured. If the measurement says the unit is fine and the room is too big for it, that is what the report will say, even though there is nothing to sell you.",
          "And we will not run a \"free survey\" that becomes a sales visit. The diagnostic is priced, it is written down, and it is deducted when the repair happens — that is the whole arrangement.",
        ],
      },
    ],
    ms: [
      {
        heading: "Dua dokumen, dua soalan",
        paragraphs: [
          "\"Berapa kos cuci unit dinding 1.5 HP?\" ada jawapan sebelum sesiapa datang: RM 160. Ia baris yang diterbitkan, kerjanya sama pada setiap unit dinding saiz itu, dan sebut harga untuknya ialah formaliti.",
          "\"Mengapa ia terpelantik selepas sejam?\" tiada jawapan sehingga seseorang mengukur arus, memeriksa kapasitor, dan melihat apa yang unit lakukan apabila diminta mula dalam keadaan panas. Sebut harga untuk soalan itu ialah tekaan yang dilampirkan harga.",
          "Jadi perbandingannya bukan percuma lawan berbayar. Ia dokumen yang menghargakan kerja yang sudah diketahui lawan lawatan yang menjadikan kerja itu boleh diketahui — dan yang kedua berharga RM 120, yang diserap ke pembaikan apabila pembaikan berlaku pada lawatan itu.",
        ],
      },
      {
        heading: "Apa yang sebut harga percuma benar-benar baik untuk",
        paragraphs: [
          "Apa-apa dalam senarai yang diterbitkan. Servis ialah RM 120–170 bergantung pada kapasiti, cucian kimia RM 160–250, pemasangan RM 360–460 untuk unit dinding pada julat standard, pemasangan cassette RM 390–520. Itulah harganya; tiada apa untuk disurvei.",
          "Ia juga alat yang betul untuk kerja yang skopnya bergantung pada tapak dan bukan pada kerosakan: berapa meter tembaga yang diperlukan sesebuah bilik, sama ada braket atau tapak diperlukan, sama ada titik plag tambahan RM 150 diperlukan. Itu soalan yang dijawab oleh gambar dan ukuran, dan ia bukan kerosakan.",
          "Dan wajar meminta mana-mana syarikat memberikan sebut harga bertulis untuk kerja sebegitu. Jika seseorang enggan meletakkan nombor secara bertulis untuk kerja standard dalam senarai yang diterbitkan, itu sebab untuk terus mencari.",
        ],
      },
      {
        heading: "Apa yang sebut harga percuma tidak boleh buat, dan kosnya apabila ia mencuba",
        paragraphs: [
          "Kerosakan tidak boleh dihargakan daripada penerangan. \"Tidak sejuk\" ialah sekurang-kurangnya enam perkara berbeza — penapis tersumbat, gegelung kotor, cas rendah, kapasitor yang hampir rosak, papan, unit yang kurang saiz untuk bilik — dan ia berjulat dari servis RM 120 hingga papan inverter RM 1,500. Syarikat yang menyebut salah satunya di telefon sedang meneka, dan tekaan itu selalunya yang murah, kerana nombor murah memenangi tempahan.",
          "Itulah cara baucar cucian RM 99 berakhir lebih mahal daripada cucian RM 160: baucar itu meliputi servis yang bukan punca masalah, dan kerosakan sebenar ditemui pada lawatan kedua yang tidak diliputi baucar.",
          "Corak lain yang perlu dikenali ialah tinjauan percuma yang sebenarnya lawatan jualan: juruteknik tiba, mengisytiharkan mesin tidak selamat atau tidak boleh dibaiki, dan menawarkan penggantian serta-merta. Kami tidak berbuat begitu, kerana satu-satunya perkara yang boleh ditentukan oleh tinjauan tanpa mengukur ialah berapa tua rupa selongsongnya.",
        ],
      },
      {
        heading: "Apa yang RM 120 sebenarnya beli",
        paragraphs: [
          "Lawatan diagnostik ialah ukuran, dan laporannya menamakan kerosakan dan bukan perasaan. Dalam praktiknya itu bermakna: suhu udara masuk dan keluar supaya penyejukan sebenar unit dapat dikira, tekanan refrigeran berbanding persekitaran, arus yang ditarik kompressor, kadar aliran saliran, kod ralat jika papan melaporkannya, dan pandangan pada gegelung serta blower melalui flap.",
          "Barisnya khusus, kerana ukurannya berbeza: diagnostik tidak sejuk RM 120, diagnostik kebocoran air RM 120, pengesanan kebocoran refrigeran RM 120, penyelesaian masalah asas RM 120. Diagnostik kerosakan PCB RM 150, diagnostik elektrik lanjutan RM 150 dan diagnostik sistem inverter RM 180, kerana yang itu mengambil masa lebih lama dan memerlukan meter di lebih banyak tempat.",
          "Apa yang anda bawa pulang ialah kerosakan yang dinamakan, harga pembaikan daripada senarai yang sama, dan keputusan yang boleh anda ambil sehari untuk membuatnya. Jika pembaikan berlaku pada lawatan itu, RM 120 ditolak daripada jumlah — anda tidak membayar dua kali untuk lawatan yang sama.",
        ],
        table: {
          head: ["Soalan", "Sebut harga percuma", "Diagnostik berbayar (RM 120)"],
          rows: [
            ["Harga cucian atau servis", "Ya — ia baris yang diterbitkan", "Tidak perlu"],
            ["Skop pemasangan dan panjang paip", "Ya, daripada gambar atau tinjauan tapak", "Tidak perlu"],
            ["Mengapa tidak sejuk", "Hanya tekaan", "Diukur: suhu udara, tekanan, arus"],
            ["Mengapa terpelantik selepas sejam", "Tidak boleh dijawab", "Diukur: arus dan kapasitor"],
            ["Kerosakan papan yang mana", "Tidak boleh dijawab", "Diagnostik PCB pada RM 150"],
            ["Apa yang anda dapat secara bertulis", "Harga", "Kerosakan yang dinamakan dan harga pembaikannya"],
            ["Kos jika dibaiki pada lawatan sama", "Tiada", "Tiada — RM 120 diserap ke pembaikan"],
            ["Kos jika tiada kerja dibuat", "Tiada, dan tiada jawapan", "RM 120, dan satu jawapan"],
          ],
        },
      },
      {
        heading: "Bila RM 120 terasa membazir, dan bila tidak",
        paragraphs: [
          "Ia terasa membazir apabila kerosakannya ternyata penapis yang perlu dicuci, kerana itu perkara yang boleh anda buat sendiri secara percuma. Itu risiko yang jujur, dan sebabnya pemeriksaan pertama dalam senarai kami untuk apa-apa aduan \"tidak sejuk\" ialah penapis — kami lebih suka memberitahu anda mencucinya daripada menjual lawatan.",
          "Ia tidak terasa membazir apabila pilihannya ialah lawatan kedua, atau bahagian yang diganti atas tekaan, atau mesin yang dihukum oleh seseorang yang tidak pernah meletakkan meter padanya. Kapasitor RM 180–230 yang ditemui pada lawatan RM 120 lebih murah daripada kompressor RM 450–800 yang diganti atas agakan.",
          "Kes tengah itulah yang wajar dinamakan: jika anda menelefon dengan penerangan dan kami boleh menamakan punca yang mungkin daripadanya, kami katakan di telefon dan beritahu apa yang lawatan akan periksa. Apa yang kami tidak akan buat ialah menamakan harga pembaikan sebelum kerosakan ditemui.",
        ],
      },
      {
        heading: "Apa yang kami tidak akan buat",
        paragraphs: [
          "Kami tidak akan menyebut harga pembaikan daripada penerangan WhatsApp, dan kami tidak akan menerima tempahan untuk bahagian tertentu atas kekuatan sesuatu gejala. Kedua-duanya tekaan, dan invois yang menyusul selepas tekaan itulah yang merosakkan kepercayaan.",
          "Kami tidak akan mengenakan bayaran diagnostik dan kemudian memberikan sebut harga yang mengabaikan apa yang diukur. Jika ukuran mengatakan unit itu baik dan bilik itu terlalu besar untuknya, itulah yang laporan akan katakan, walaupun tiada apa untuk dijual kepada anda.",
          "Dan kami tidak akan menjalankan \"tinjauan percuma\" yang menjadi lawatan jualan. Diagnostik itu berharga, ia ditulis, dan ia ditolak apabila pembaikan berlaku — itulah keseluruhan aturannya.",
        ],
      },
    ],
    zh: [
      {
        heading: "两份文件，两个问题",
        paragraphs: [
          "「洗一台 1.5 匹壁挂机多少钱？」在有人上门之前就有答案：RM 160。它是公布价目里的一行，这个尺寸的壁挂机工作量都一样，为此出一份报价只是走形式。",
          "「为什么开一小时就跳闸？」在有人量过电流、测过电容、看过机器在热态启动时的表现之前，没有答案。为这个问题报价，就是给一个猜测贴上价钱。",
          "所以这比较不是「免费对收费」，而是「给已知的活定价的文件」对「让活变得可知的那次上门」—— 后者是 RM 120，当天修好就并入维修费。",
        ],
      },
      {
        heading: "免费报价真正擅长的事",
        paragraphs: [
          "公布价目上的任何一项。保养按匹数 RM 120–170、化学清洗 RM 160–250、壁挂机标准安装 RM 360–460、天花机安装 RM 390–520。价钱就在这里，没什么可勘察的。",
          "对于「范围取决于现场、而不是取决于故障」的活，它也是对工具：一间房要几米铜管、要不要支架或基座、要不要加一个 RM 150 的插座。这些是照片和尺子能回答的问题，不是故障。",
          "而且，为这类工作向任何公司索要书面报价都是合理的。如果连公布价目上的标准活都不肯写成数字，那就是该继续找别家的理由。",
        ],
      },
      {
        heading: "免费报价做不到的事，以及硬要做时的代价",
        paragraphs: [
          "故障无法凭描述定价。「不冷」至少是六件不同的事 —— 滤网堵、盘管脏、冷媒不足、电容衰退、电路板、匹数不够 —— 而从 RM 120 的保养到 RM 1,500 的变频板都有。在电话里报出其中之一的公司是在猜，而猜的通常是便宜的那个，因为便宜的数字才拿到单。",
          "RM 99 洗机券最后比 RM 160 的清洗更贵，就是这么来的：券卖的是那次没对上问题的保养，真正的故障在第二次上门才被发现，而那次券不覆盖。",
          "另一种要认得的样子，是「免费勘察」其实是一次销售上门：技师到了，宣布机器不安全或没救了，当场推销换机。我们不做这件事 —— 因为不测量的话，勘察唯一能确定的是机壳看上去有多旧。",
        ],
      },
      {
        heading: "RM 120 到底买到什么",
        paragraphs: [
          "检查上门是一次测量，报告给的是一个被命名的故障，不是一种感觉。具体是：进出风温度（据此算出实际冷量）、相对环境温度的压力、压缩机拉多少电流、排水流速、电路板若在报错则读码，以及从出风口看盘管和风轮。",
          "价目分得很细，因为测量不一样：不冷检查 RM 120、漏水检查 RM 120、冷媒泄漏检测 RM 120、基础排障 RM 120；电路板故障检查 RM 150、进阶电路检查 RM 150、变频系统检查 RM 180 —— 后几项更费时，表要伸到更多地方。",
          "您带走的是一个被命名的故障、一个出自同一份价目的维修价，以及可以隔一天再决定的时间。如果当天就修，RM 120 从总额里扣掉 —— 同一次上门，不会收两次钱。",
        ],
        table: {
          head: ["问题", "免费报价", "付费检查（RM 120）"],
          rows: [
            ["清洗或保养价格", "可以 —— 就是公布的那一行", "不需要"],
            ["安装范围与管长", "可以，看照片或看现场", "不需要"],
            ["为什么不冷", "只能猜", "量出来：进出风温度、压力、电流"],
            ["为什么开一小时就跳", "回答不了", "量出来：电流与电容"],
            ["是哪一块板的问题", "回答不了", "电路板检查 RM 150"],
            ["书面拿到什么", "一个价格", "一个被命名的故障，和修它的价格"],
            ["当天就修的代价", "零", "零 —— RM 120 并入维修费"],
            ["什么都没做时的代价", "零，也没有答案", "RM 120，换一个答案"],
          ],
        },
      },
      {
        heading: "什么时候 RM 120 像白花钱，什么时候不像",
        paragraphs: [
          "如果最后发现只是滤网该洗了，那就像白花 —— 那件事您自己不要钱就能做。这是诚实的风险，也是为什么任何「不冷」投诉，我们清单上第一项都是先看滤网：我们宁愿叫您去洗，也不想卖您一次上门。",
          "当另一种选择是第二次上门、是按猜换件、或者是一个从没上过表的人宣判机器报废时，它就不像白花。RM 120 上门里找到的 RM 180–230 的电容，比凭感觉换掉的 RM 450–800 的压缩机便宜。",
          "中间那种情况值得说清楚：如果您带着描述来电、而我们可以据此说出可能的原因，我们会在电话里说，并告诉您上门会查什么。我们不会做的，是在找到故障之前给维修定价。",
        ],
      },
      {
        heading: "我们不会做的事",
        paragraphs: [
          "不会凭 WhatsApp 上的描述报维修价，也不会凭一个症状接「换某个零件」的单。两者都是猜，而猜完之后那张发票，才是伤信任的东西。",
          "不会收了检查费，再给一份不理会测量结果的报价。如果测量说机器没问题、只是房间对它来说太大，报告就会这么写 —— 哪怕这里面没有任何东西可以卖给您。",
          "也不会搞那种「免费勘察」变成销售上门。检查是收费的、是写下来的、修了就扣掉 —— 整个安排就这些。",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "Do you charge for a quotation on a normal service or an installation?",
        answer:
          "No. Those are published rows — RM 120–170 for a service, RM 160–250 for a wash, RM 360–460 to install a wall unit — so there is nothing to survey. The paid visit exists for faults, where the work has to be found before it can be priced.",
      },
      {
        question: "What exactly does the RM 120 diagnostic include?",
        answer:
          "Air temperatures in and out so the cooling can be calculated, refrigerant pressures against ambient, compressor current, drain flow, error codes if any, and a look at the coil and blower. It ends with a named fault and a price from the same list, and the fee comes off if the repair is done on that visit.",
      },
      {
        question: "Why is a PCB diagnosis RM 150 and not RM 120?",
        answer:
          "Because it takes longer and needs the meter in more places — supply rails, sensors, the inverter section. Advanced electrical diagnosis is also RM 150, and an inverter system diagnosis is RM 180.",
      },
      {
        question: "What if the problem turns out to be something I could have fixed myself?",
        answer:
          "Then the report says so, and you have paid RM 120 for a definite answer rather than another week of guessing. It is why we ask about the filter first on any \"not cold\" call — if that is the answer, you do not need us.",
      },
      {
        question: "Is a free survey from another company a bad sign?",
        answer:
          "Not on its own — a free site check for an installation is normal. It is the free survey of a fault that ends in a same-day replacement offer that is worth questioning, because no survey can identify a fault without measuring it.",
      },
    ],
    ms: [
      {
        question: "Adakah anda mengenakan bayaran untuk sebut harga servis biasa atau pemasangan?",
        answer:
          "Tidak. Itu baris yang diterbitkan — RM 120–170 untuk servis, RM 160–250 untuk cucian, RM 360–460 untuk memasang unit dinding — jadi tiada apa untuk disurvei. Lawatan berbayar wujud untuk kerosakan, di mana kerja perlu dicari sebelum ia boleh dihargakan.",
      },
      {
        question: "Apa sebenarnya yang termasuk dalam diagnostik RM 120?",
        answer:
          "Suhu udara masuk dan keluar supaya penyejukan dapat dikira, tekanan refrigeran berbanding persekitaran, arus kompressor, aliran saliran, kod ralat jika ada, dan pandangan pada gegelung serta blower. Ia berakhir dengan kerosakan yang dinamakan dan harga daripada senarai yang sama, dan bayaran itu ditolak jika pembaikan dibuat pada lawatan itu.",
      },
      {
        question: "Mengapa diagnostik PCB RM 150 dan bukan RM 120?",
        answer:
          "Kerana ia mengambil masa lebih lama dan memerlukan meter di lebih banyak tempat — rel bekalan, penderia, bahagian inverter. Diagnostik elektrik lanjutan juga RM 150, dan diagnostik sistem inverter RM 180.",
      },
      {
        question: "Bagaimana jika masalahnya ternyata sesuatu yang boleh saya baiki sendiri?",
        answer:
          "Maka laporan akan menyatakannya, dan anda telah membayar RM 120 untuk jawapan yang pasti dan bukan seminggu lagi meneka. Sebab itulah kami bertanya tentang penapis dahulu pada setiap panggilan \"tidak sejuk\" — jika itu jawapannya, anda tidak memerlukan kami.",
      },
      {
        question: "Adakah tinjauan percuma daripada syarikat lain tanda buruk?",
        answer:
          "Bukan dengan sendirinya — pemeriksaan tapak percuma untuk pemasangan adalah normal. Tinjauan percuma untuk kerosakan yang berakhir dengan tawaran penggantian hari yang sama itulah yang wajar dipersoalkan, kerana tiada tinjauan boleh mengenal pasti kerosakan tanpa mengukurnya.",
      },
    ],
    zh: [
      {
        question: "普通保养或安装，你们收报价费吗？",
        answer:
          "不收。那些都是公布价目 —— 保养 RM 120–170、清洗 RM 160–250、壁挂机安装 RM 360–460 —— 没什么可勘察的。付费上门是为故障存在的：得先把活找出来，才能给它定价。",
      },
      {
        question: "RM 120 的检查具体包含什么？",
        answer:
          "进出风温度（据此算冷量）、相对环境的冷媒压力、压缩机电流、排水流量、有错码就读码，以及查看盘管和风轮。最后给一个被命名的故障和出自同一价目的价格；当天就修，这笔费用扣掉。",
      },
      {
        question: "为什么电路板检查是 RM 150 而不是 RM 120？",
        answer:
          "因为它更费时、表要伸到更多地方 —— 供电、传感器、变频部分。进阶电路检查也是 RM 150，变频系统检查是 RM 180。",
      },
      {
        question: "如果问题最后是我自己能解决的呢？",
        answer:
          "那报告会这么说；您花 RM 120 换的是一个确定的答案，而不是再猜一个星期。这也是为什么任何「不冷」来电，我们都先问滤网 —— 如果答案就是这个，您不需要我们。",
      },
      {
        question: "别家给「免费勘察」，是不好的信号吗？",
        answer:
          "单看不是 —— 安装前免费看现场很正常。值得追问的是「对故障的免费勘察」，最后以当天换机收场；因为没有测量，任何勘察都认不出故障。",
      },
    ],
  },
  related: {
    services: ["repair", "servicing"],
    problems: ["notCooling", "tripping", "pcb"],
    posts: ["cheap-aircond-service-vouchers-and-ads", "aircond-troubleshooting-guide", "aircond-booking-platform-vs-direct"],
  },
};

export default post;
