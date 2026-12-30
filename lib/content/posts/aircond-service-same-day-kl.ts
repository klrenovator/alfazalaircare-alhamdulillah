import type { BlogPost } from "@/lib/content/types";

/**
 * The same-day post. It exists because "same-day available" is the easiest claim
 * on a service site to make and the easiest to break. The rule here is the one
 * the crew actually runs: a 12:00 cut-off inside KL, Selangor and Putrajaya,
 * subject to a free slot, with the exceptions named.
 */
const post: BlogPost = {
  slug: "aircond-service-same-day-kl",
  categoryKey: "guides",
  category: { en: "Buying guides", ms: "Panduan membeli", zh: "选购指南" },
  title: {
    en: "Same-day air-cond service in KL: how the 12pm cut-off actually works",
    ms: "Servis aircond hari sama di KL: bagaimana potongan 12 tengah hari berfungsi",
    zh: "吉隆坡当天上门：中午 12 点这条线到底怎么算",
  },
  excerpt: {
    en: "Message before noon and, if today's route has a free slot, the crew comes today. After noon it is normally tomorrow. Here is the rule, the areas it covers, and the cases where same-day is not offered.",
    ms: "Hantar mesej sebelum tengah hari dan, jika laluan hari ini ada slot kosong, kru datang hari ini. Selepas tengah hari biasanya esok. Inilah peraturannya, kawasan yang diliputi, dan kes yang tidak ditawarkan.",
    zh: "中午前发消息，当天路线上还有空档，师傅当天就到；过了中午通常排到下个工作日。规则、覆盖区域，以及不做当天承诺的情况，都写在这里。",
  },
  differentiator: {
    en: "The pricing posts explain what work costs. This one explains when it can happen, because a same-day promise is a scheduling claim, not a price claim — and it is the one customers test first.",
    ms: "Pos harga menerangkan kos kerja. Pos ini menerangkan bila ia boleh berlaku, kerana janji hari sama ialah janji jadual, bukan janji harga — dan itulah yang pelanggan uji dahulu.",
    zh: "价格那两篇讲的是工程多少钱。这一篇讲的是什么时候能做 —— 当天上门是排期承诺，不是价格承诺，而客户最先试的正是这一条。",
  },
  date: "2026-12-30",
  pricesChecked: "2026-12-30",
  readingMinutes: 5,
  image: {
    src: "/blog/aircond-service-same-day-kl.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A technician with a tool bag at a condominium door in the late morning, service van visible in the car park below",
      ms: "Juruteknik dengan beg alat di pintu kondominium pada waktu pagi lewat, van servis kelihatan di tempat letak kereta di bawah",
      zh: "上午稍晚，技师提着工具包站在公寓门口，楼下停着服务车",
    },
  },
  body: {
    en: [
      {
        heading: "The rule, in one paragraph",
        paragraphs: [
          "Send the message before 12:00 and, if there is a free slot on that day's route, we come today. That applies across Kuala Lumpur, Selangor and Putrajaya. After 12:00 the earliest slot is normally the next working day, because the afternoon is already committed to jobs booked earlier and a crew that leaves a half-finished chemical wash to answer a new message serves nobody well.",
          "One base, in Mont Kiara on Jalan Kiara, one crew. There are no branch offices, so the person answering your message and the crew that arrives are the same operation — which is why the arrival window we give is a real window and not a whole-day range.",
        ],
      },
      {
        heading: "What makes a job same-day-able",
        paragraphs: [
          "Not every job fits, and it is worth knowing which ones do before you plan your afternoon around it.",
        ],
        bullets: [
          "Routine servicing, chemical wash and gas top-up on one to three units: usually yes, because the parts are on the van.",
          "A single-unit standard installation within the free pipe lengths: yes if the slot is free and the site is ready.",
          "A repair with a known, common fault — a capacitor, a remote, a blocked drain: yes, because the likely part is carried.",
          "A repair that needs a diagnosis first: the visit can be today, but the fix may need a second visit and a part.",
          "Anything needing a management-office lift booking, a method statement or technician IDs: 24–72 hours to clear, so it is planned, not squeezed.",
        ],
      },
      {
        heading: "When we do not offer same-day",
        paragraphs: [
          "Same-day is not offered when a part has to be ordered, when a second visit is needed after a diagnosis, during festive-week peaks, or where a building's access rules need clearing first. In each of those cases we say so when you book, not after the crew is on the way — because the alternative is a technician who arrives, confirms what the message already said, and leaves.",
          "Peak weeks are worth naming plainly: the days before Hari Raya, Chinese New Year and Deepavali, and the first hot week after a rainy spell, when every unit in the building fails at once. On those days the cut-off moves earlier, sometimes to 10:00, and we tell you at the time of booking.",
        ],
      },
      {
        heading: "What to send so the slot is actually usable",
        paragraphs: [
          "A same-day slot is only as good as the information behind it. Four things decide whether the visit finishes in one trip.",
        ],
        bullets: [
          "The area and the building name, plus the unit number if the guardhouse needs it.",
          "How many units, and the capacity from the nameplate — 1.0 HP, 1.5 HP, 2.5 HP, cassette.",
          "What the unit is doing: not cold, leaking water, noisy, tripping the breaker, blinking a code.",
          "A photograph of the indoor unit and, if you can reach it, the outdoor unit's position.",
        ],
      },
      {
        heading: "Why the window matters more than the promise",
        paragraphs: [
          "A \"same-day\" badge on a website costs nothing to print. What a customer actually needs is to know whether to take the afternoon off, and that depends on a two-hour window rather than on a slogan. We give the window in writing on WhatsApp once the route is set, and we message again if a job ahead of yours runs long.",
          "If the slot is gone, we say the earliest real time instead of promising today and arriving tomorrow. A missed window costs you an afternoon; a false promise costs you the afternoon and the trust.",
        ],
      },
    ],
    ms: [
      {
        heading: "Peraturannya, dalam satu perenggan",
        paragraphs: [
          "Hantar mesej sebelum 12:00 dan, jika ada slot kosong pada laluan hari itu, kami datang hari ini. Itu terpakai di seluruh Kuala Lumpur, Selangor dan Putrajaya. Selepas 12:00 slot terawal biasanya hari bekerja berikutnya, kerana sebelah petang sudah ditempah untuk kerja lebih awal dan kru yang meninggalkan cuci kimia separuh siap untuk menjawab mesej baharu tidak melayani sesiapa dengan baik.",
          "Satu pangkalan, di Mont Kiara di Jalan Kiara, satu kru. Tiada pejabat cawangan, jadi orang yang menjawab mesej anda dan kru yang tiba ialah operasi yang sama — sebab itu tetingkap ketibaan yang kami beri ialah tetingkap sebenar, bukan julat sehari penuh.",
        ],
      },
      {
        heading: "Apa yang menjadikan kerja boleh hari sama",
        paragraphs: [
          "Bukan setiap kerja sesuai, dan elok tahu yang mana sebelum anda merancang sebelah petang anda.",
        ],
        bullets: [
          "Servis rutin, cuci kimia dan tambah gas untuk satu hingga tiga unit: biasanya ya, kerana alat ganti ada dalam van.",
          "Pemasangan standard satu unit dalam panjang paip percuma: ya jika slot kosong dan tapak sedia.",
          "Pembaikan dengan kerosakan biasa yang diketahui — kapasitor, remote, saliran tersumbat: ya, kerana bahagian yang mungkin dibawa.",
          "Pembaikan yang perlu diagnosis dahulu: lawatan boleh hari ini, tetapi pembaikan mungkin perlukan lawatan kedua dan alat ganti.",
          "Apa-apa yang memerlukan tempahan lif pejabat pengurusan, method statement atau ID juruteknik: 24–72 jam untuk diluluskan, jadi ia dirancang, bukan dihimpit.",
        ],
      },
      {
        heading: "Bila kami tidak menawarkan hari sama",
        paragraphs: [
          "Hari sama tidak ditawarkan apabila alat ganti perlu ditempah, apabila lawatan kedua diperlukan selepas diagnosis, pada puncak minggu perayaan, atau apabila peraturan akses bangunan perlu diluluskan dahulu. Dalam setiap kes itu kami nyatakan semasa tempahan, bukan selepas kru dalam perjalanan — kerana alternatifnya ialah juruteknik yang tiba, mengesahkan apa yang mesej sudah katakan, lalu pergi.",
          "Minggu puncak wajar dinamakan terus: hari sebelum Hari Raya, Tahun Baru Cina dan Deepavali, dan minggu panas pertama selepas musim hujan, apabila setiap unit dalam bangunan rosak serentak. Pada hari itu potongan bergerak lebih awal, kadang-kadang ke 10:00, dan kami beritahu semasa tempahan.",
        ],
      },
      {
        heading: "Apa yang perlu dihantar supaya slot benar-benar berguna",
        paragraphs: [
          "Slot hari sama hanya sebaik maklumat di belakangnya. Empat perkara menentukan sama ada lawatan selesai dalam satu perjalanan.",
        ],
        bullets: [
          "Kawasan dan nama bangunan, serta nombor unit jika pondok pengawal memerlukannya.",
          "Berapa unit, dan kapasiti dari plat nama — 1.0 HP, 1.5 HP, 2.5 HP, cassette.",
          "Apa yang unit lakukan: tidak sejuk, bocor air, bising, memutuskan pemutus, berkelip kod.",
          "Foto unit dalam dan, jika boleh dicapai, kedudukan unit luar.",
        ],
      },
      {
        heading: "Mengapa tetingkap lebih penting daripada janji",
        paragraphs: [
          "Lencana \"hari sama\" di laman web tidak berharga apa-apa untuk dicetak. Yang pelanggan benar-benar perlukan ialah tahu sama ada perlu ambil cuti separuh hari, dan itu bergantung pada tetingkap dua jam, bukan pada slogan. Kami beri tetingkap itu secara bertulis di WhatsApp apabila laluan ditetapkan, dan kami mesej lagi jika kerja sebelum anda berlarutan.",
          "Jika slot habis, kami beritahu masa sebenar terawal dan bukan berjanji hari ini lalu tiba esok. Tetingkap yang terlepas merugikan anda satu petang; janji palsu merugikan petang itu dan kepercayaan.",
        ],
      },
    ],
    zh: [
      {
        heading: "规则，一段话讲完",
        paragraphs: [
          "中午 12:00 前发消息，当天路线上有空档，我们就当天到。范围覆盖吉隆坡、雪兰莪与布城。12:00 之后，最早的时段通常排到下个工作日 —— 因为下午已经承诺给更早预约的活，而一个半途放下化学清洗去回新消息的师傅，对谁都不好。",
          "一个基地，在 Mont Kiara 的 Jalan Kiara；一支队伍。没有分店，所以回你消息的人和处理上门的队伍是同一个运作 —— 这也是我们给出的到达时段是真时段、而不是一句“全天”的原因。",
        ],
      },
      {
        heading: "什么样的活能当天做",
        paragraphs: [
          "并不是每个活都合适，先知道自己属于哪一种，再决定要不要留出一个下午。",
        ],
        bullets: [
          "一到三台的常规保养、化学清洗、加冷媒：通常可以，零件就在车上。",
          "在免费管长以内的单台标准安装：空档有、现场就绪，就可以。",
          "已知常见故障的维修 —— 电容、遥控、排水堵塞：可以，因为大概率要换的件有带。",
          "需要先诊断的维修：上门可以当天，但修复可能需要第二次上门和订件。",
          "需要管理处预约电梯、方法说明或技师证件登记的：要 24–72 小时审批，属于排期，不是硬塞。",
        ],
      },
      {
        heading: "什么时候不做当天承诺",
        paragraphs: [
          "需要订零件、诊断后要第二次上门、节庆高峰周、以及楼宇出入规定要先审批的情况，我们都不做当天承诺。以上每一种，我们在预约时就说清楚，而不是等师傅上路之后才说 —— 否则结果就是师傅到了、确认了消息里早就写过的事，然后离开。",
          "高峰周值得直接点名：开斋节、农历新年、屠妖节前几天，以及雨季后的第一个热周 —— 那时整栋楼的机器一起坏。那些天截止线会提前，有时到 10:00，预约时我们会讲。",
        ],
      },
      {
        heading: "预约时要发什么，这个时段才真的有用",
        paragraphs: [
          "当天时段的价值，取决于它背后的信息。四件事决定这一趟能不能一次做完。",
        ],
        bullets: [
          "区域与楼名，如果保安亭需要，再加门牌号。",
          "几台机器，以及铭牌上的匹数 —— 1.0 匹、1.5 匹、2.5 匹、天花机。",
          "机器的表现：不冷、漏水、吵、跳闸、闪故障码。",
          "室内机的照片，够得到的话，再拍一张室外机的位置。",
        ],
      },
      {
        heading: "为什么时段比口号更重要",
        paragraphs: [
          "网站上印一个“当天上门”的标记不要成本。客户真正需要知道的，是要不要请半天假，而这取决于两小时的时段，不是一句口号。路线定下来后，我们会用 WhatsApp 文字把时段发给你；如果前面的活拖长了，我们会再发一次。",
          "如果时段没了，我们就说最早的真实时间，而不是答应今天、明天才到。误了时段，你损失一个下午；假承诺，你损失那个下午和信任。",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "Can I get an air-cond service today in Kuala Lumpur?",
        answer:
          "Message before 12:00 and, if today's route has a free slot, yes — across KL, Selangor and Putrajaya. After 12:00 the earliest slot is normally the next working day, and we tell you which before you book.",
      },
      {
        question: "Does same-day cost more?",
        answer:
          "No. Servicing, chemical wash, gas top-up and standard installation are charged on the same published rows whatever day they happen. There is no same-day surcharge, and no after-hours premium inside our Mon–Sat 9am–7pm hours.",
      },
      {
        question: "What if the technician needs a part that is not on the van?",
        answer:
          "The visit still happens, the fault is confirmed, and the part is ordered with a second visit booked at the time. You are told the price of the part and the second visit before anything is ordered.",
      },
    ],
    ms: [
      {
        question: "Bolehkah saya dapat servis aircond hari ini di Kuala Lumpur?",
        answer:
          "Hantar mesej sebelum 12:00 dan, jika laluan hari ini ada slot kosong, ya — di seluruh KL, Selangor dan Putrajaya. Selepas 12:00 slot terawal biasanya hari bekerja berikutnya, dan kami beritahu yang mana sebelum anda menempah.",
      },
      {
        question: "Adakah hari sama lebih mahal?",
        answer:
          "Tidak. Servis, cuci kimia, tambah gas dan pemasangan standard dicaj pada baris rasmi yang sama tanpa mengira hari. Tiada caj tambahan hari sama, dan tiada premium selepas waktu dalam waktu Isnin–Sabtu 9 pagi–7 petang kami.",
      },
      {
        question: "Bagaimana jika juruteknik perlukan alat ganti yang tiada dalam van?",
        answer:
          "Lawatan tetap berlaku, kerosakan disahkan, dan alat ganti ditempah dengan lawatan kedua ditempah pada masa itu. Harga alat ganti dan lawatan kedua diberitahu sebelum apa-apa ditempah.",
      },
    ],
    zh: [
      {
        question: "吉隆坡今天能安排上门吗？",
        answer:
          "中午 12:00 前发消息，当天路线上有空档就可以 —— 覆盖吉隆坡、雪兰莪与布城。12:00 之后最早的时段通常是下个工作日，预约前我们会告诉你具体是哪一天。",
      },
      {
        question: "当天上门会比较贵吗？",
        answer:
          "不会。保养、化学清洗、加冷媒与标准安装，不论哪天做，都按同一份公开价目计。没有当天附加费，在我们的周一至周六 9:00–19:00 内也没有加班溢价。",
      },
      {
        question: "如果师傅需要车上没有的零件呢？",
        answer:
          "上门照常进行，先确认故障，然后订件，并当场约第二次上门。零件与第二次上门的费用，会在订任何东西之前告诉你。",
      },
    ],
  },
  related: {
    services: ["servicing", "chemicalWash"],
    problems: ["freezing", "remote"],
    posts: ["aircond-installation-whats-included", "why-cheap-aircond-quote-costs-more"],
  },
};

export default post;
