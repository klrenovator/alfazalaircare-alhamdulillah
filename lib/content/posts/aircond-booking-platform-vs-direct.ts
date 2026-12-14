import type { BlogPost } from "@/lib/content/types";

/**
 * Written for someone comparing Kaodim, Recommend.my, ServisHero, Airtasker and
 * a direct booking. It explains the business model honestly, including the
 * cases where the marketplace is the better choice.
 */
const post: BlogPost = {
  slug: "aircond-booking-platform-vs-direct",
  categoryKey: "guides",
  category: { en: "Booking", ms: "Tempahan", zh: "预约" },
  title: {
    en: "Kaodim, Recommend.my, ServisHero or direct? How the platforms actually work",
    ms: "Kaodim, Recommend.my, ServisHero atau terus? Cara platform itu sebenarnya berfungsi",
    zh: "Kaodim、Recommend.my、ServisHero 还是直接约？这些平台实际怎么运作",
  },
  excerpt: {
    en: "Marketplaces sell choice and price comparison. They do not sell you the technician who will come back next year. Here is when each is the right call.",
    ms: "Platform menjual pilihan dan perbandingan harga. Mereka tidak menjual juruteknik yang akan kembali tahun depan. Ini bila setiap satu wajar dipilih.",
    zh: "平台卖的是选择与比价。它们不会给您那位明年还会回来的技师。这是各自适合的时机。",
  },
  date: "2026-11-30",
  readingMinutes: 4,
  image: {
    src: "/blog/aircond-booking-platform-vs-direct.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A smartphone showing a services marketplace app next to a phone call being made to a workshop number",
      ms: "Telefon pintar memaparkan aplikasi platform perkhidmatan di sebelah panggilan telefon ke nombor bengkel",
      zh: "手机屏幕上是服务平台 App，旁边是正在拨打维修公司电话的画面",
    },
  },
  body: {
    en: [
      {
        heading: "What a marketplace is selling",
        paragraphs: [
          "Kaodim, Recommend.my, ServisHero and Airtasker are marketplaces. Their product is a stream of jobs sent to independent providers, and their revenue comes from selling leads, taking a commission, or both.",
          "That is not a criticism — it is the business model, and it explains every behaviour you will notice: multiple quotes arriving quickly, prices that look competitive online, and a provider whose main interest is completing the job efficiently enough to make the commission worthwhile.",
        ],
      },
      {
        heading: "What you genuinely get",
        paragraphs: [
          "Choice, fast. On a Saturday morning with a dripping unit, a marketplace can put three providers in front of you in ten minutes, which is genuinely useful when you have no preferred company yet.",
          "Price transparency is real too. Seeing RM 99, RM 120 and RM 180 quoted for the same stated service tells you something about the market — even if the cheapest one is quoting for a smaller job.",
          "Some platforms hold payment until completion, which gives you leverage that a cash-on-completion arrangement does not.",
        ],
      },
      {
        heading: "What you do not get",
        paragraphs: [
          "You do not get the same technician next time. For a one-off wash that hardly matters. For a house with four units, a leak that has been chased twice, or an office where downtime costs money, continuity is the whole value — and it is exactly what a lead-generation model cannot promise.",
          "You also do not get the company's warranty in the same way. The provider is an independent business; when something fails two weeks later, your claim is with them, and the platform's role is usually limited to a review.",
        ],
      },
      {
        heading: "The quote problem nobody mentions",
        paragraphs: [
          "When several providers compete for the same job and the customer picks on price, the winner is the one who quoted the smallest job. Not the cheapest honest provider — the one who defined \"servis\" most narrowly.",
          "That is why the comparison that matters is not the headline price but what each quote says is included: is the blower cleaned, is the coil washed, is the drain flushed, is gas checked. A RM 99 wash that includes all four is cheaper than an RM 70 wash that includes one.",
        ],
      },
      {
        heading: "When a platform is the better call",
        paragraphs: [
          "You are new to an area and have no recommendation. It is a one-off, low-stakes job — a single wash on a spare-room unit. You want three prices before committing. Or you have a small non-urgent task, like moving a bracket, that no company wants to schedule on its own.",
          "In those cases the marketplace is doing exactly what it is designed for, and there is no reason to avoid it.",
        ],
      },
      {
        heading: "When direct booking wins",
        paragraphs: [
          "When you want the same person to know your building, your units and the leak they fixed last year. When the job is a diagnosis rather than a checklist — \"it cools, then stops\" needs someone who will come back if they are wrong.",
          "And when the price has to be predictable. A registered company quoting a fixed price per unit, in writing, with a stated warranty, is a different transaction from a marketplace estimate that becomes a conversation on site.",
        ],
      },
      {
        heading: "How to book direct without taking a risk",
        paragraphs: [
          "Three checks: the business registration number, a written quote that names the service level and the number of units, and a warranty period on the invoice. Then a fourth — ask what the technician will do, in order, so you can tell a real answer from a recital.",
          "A company that answers those four plainly is safer than any star rating. A company that avoids them is not made safer by a good rating.",
        ],
      },
      {
        heading: "Five things to check before you pay a platform",
        paragraphs: [
          "A platform is a payment rail and a dispatch desk. Neither of those is the service, and the questions that matter are about who turns up and who answers afterwards.",
        ],
        table: {
          head: ["Question", "A good answer sounds like", "A warning sounds like"],
          rows: [
            ["Who employs the technician?", "A named company with its own crew", "We have a network of partners"],
            ["Who holds the workmanship warranty?", "The company that did the work, in writing", "The platform guarantees satisfaction"],
            ["What if it drips again next month?", "A return visit, with a name and a number", "Open a ticket and we will review it"],
            ["Can I choose the date and the crew?", "Yes, with a stated window", "Someone will be in touch"],
            ["What is the deposit for, and is it refundable?", "Stated in the booking terms", "Paid to confirm, terms on request"],
          ],
        },
      },
      {
        heading: "What direct booking cannot give you",
        paragraphs: [
          "This page is written by a company that takes direct bookings, so the honest version of the trade is worth stating: there are things a platform does that a small operator simply cannot.",
        ],
        bullets: [
          "A platform can dispatch a different crew tomorrow if the first one is unavailable; a small firm has fewer crews.",
          "A platform holds your payment until the job is marked done; a direct booking usually pays after the work.",
          "A platform shows you prices from several providers side by side; a direct booking is one quote at a time.",
          "A platform absorbs a dispute with a refund policy; a small firm settles it by coming back.",
        ],
      },
    ],
    ms: [
      {
        heading: "Apa yang platform jual",
        paragraphs: [
          "Kaodim, Recommend.my, ServisHero dan Airtasker ialah platform. Produk mereka ialah aliran kerja yang dihantar kepada penyedia bebas, dan hasil mereka datang daripada menjual petunjuk (lead), mengambil komisen, atau kedua-duanya.",
          "Itu bukan kritikan — itu model perniagaan, dan ia menjelaskan setiap tingkah laku yang anda akan perhatikan: beberapa sebut harga tiba dengan cepat, harga yang kelihatan kompetitif dalam talian, dan penyedia yang minat utamanya ialah menyiapkan kerja dengan cukup cekap supaya komisen itu berbaloi.",
        ],
      },
      {
        heading: "Apa yang anda benar-benar dapat",
        paragraphs: [
          "Pilihan, dengan cepat. Pada pagi Sabtu dengan unit yang menitis, platform boleh memberikan tiga penyedia dalam sepuluh minit, yang memang berguna apabila anda belum ada syarikat pilihan.",
          "Ketelusan harga juga nyata. Melihat RM 99, RM 120 dan RM 180 untuk servis yang sama dinyatakan memberitahu sesuatu tentang pasaran — walaupun yang termurah sedang menyebut kerja yang lebih kecil.",
          "Sebahagian platform memegang bayaran sehingga kerja selesai, yang memberi anda kuasa yang tidak ada pada bayaran tunai selepas siap.",
        ],
      },
      {
        heading: "Apa yang anda tidak dapat",
        paragraphs: [
          "Anda tidak mendapat juruteknik yang sama lain kali. Untuk satu cucian sekali sekala, itu tidak penting. Untuk rumah empat unit, kebocoran yang sudah dua kali dikejar, atau pejabat yang masa hentinya berharga — kesinambungan ialah seluruh nilainya, dan itulah yang tidak boleh dijanjikan model petunjuk.",
          "Anda juga tidak mendapat jaminan syarikat dengan cara yang sama. Penyedia itu perniagaan bebas; apabila sesuatu gagal dua minggu kemudian, tuntutan anda dengannya, dan peranan platform biasanya terhad kepada ulasan.",
        ],
      },
      {
        heading: "Masalah sebut harga yang tiada siapa sebut",
        paragraphs: [
          "Apabila beberapa penyedia bersaing untuk kerja yang sama dan pelanggan memilih ikut harga, pemenangnya ialah yang menganggarkan kerja paling kecil. Bukan penyedia jujur yang termurah — tetapi yang mentakrifkan \"servis\" paling sempit.",
          "Sebab itulah perbandingan yang penting bukan harga tajuk tetapi apa yang setiap sebut harga kata termasuk: blower dicuci ke tidak, gegelung dicuci ke tidak, saliran dikumbah ke tidak, gas diperiksa ke tidak. Cucian RM 99 yang merangkumi keempat-empatnya lebih murah daripada cucian RM 70 yang merangkumi satu.",
        ],
      },
      {
        heading: "Bila platform pilihan yang lebih baik",
        paragraphs: [
          "Anda baharu di sesuatu kawasan dan tiada rujukan. Ia kerja sekali, berisiko rendah — satu cucian pada unit bilik simpanan. Anda mahu tiga harga sebelum komited. Atau anda ada kerja kecil tidak mendesak, seperti mengalihkan braket, yang tiada syarikat mahu menjadualkan sendiri.",
          "Dalam kes itu, platform sedang melakukan apa yang direka untuknya, dan tiada sebab untuk mengelakkannya.",
        ],
      },
      {
        heading: "Bila tempahan terus menang",
        paragraphs: [
          "Apabila anda mahu orang yang sama mengenali bangunan anda, unit anda, dan kebocoran yang dia baiki tahun lalu. Apabila kerja itu diagnosis, bukan senarai semak — \"sejuk, kemudian berhenti\" memerlukan orang yang akan kembali jika dia salah.",
          "Dan apabila harga mesti boleh dijangka. Syarikat berdaftar yang menyebut harga tetap setiap unit, secara bertulis, dengan jaminan yang dinyatakan, ialah transaksi yang berbeza daripada anggaran platform yang menjadi perbualan di lokasi.",
        ],
      },
      {
        heading: "Cara menempah terus tanpa mengambil risiko",
        paragraphs: [
          "Tiga semakan: nombor pendaftaran perniagaan, sebut harga bertulis yang menyatakan tahap servis dan bilangan unit, dan tempoh jaminan pada invois. Kemudian yang keempat — tanya apa yang juruteknik akan lakukan, mengikut urutan, supaya anda dapat membezakan jawapan sebenar daripada hafalan.",
          "Syarikat yang menjawab empat perkara itu dengan jelas lebih selamat daripada mana-mana penilaian bintang. Syarikat yang mengelakkannya tidak menjadi lebih selamat kerana penilaian yang baik.",
        ],
      },
      {
        heading: "Lima perkara untuk diperiksa sebelum membayar platform",
        paragraphs: [
          "Platform ialah landasan pembayaran dan meja penghantaran. Kedua-duanya bukan servisnya, dan soalan yang penting ialah siapa yang datang dan siapa yang menjawab selepas itu.",
        ],
        table: {
          head: ["Soalan", "Jawapan baik berbunyi seperti", "Amaran berbunyi seperti"],
          rows: [
            ["Siapa menggaji juruteknik?", "Syarikat bernama dengan krew sendiri", "Kami ada rangkaian rakan"],
            ["Siapa memegang waranti kerja?", "Syarikat yang membuat kerja, secara bertulis", "Platform menjamin kepuasan"],
            ["Bagaimana jika ia menitis semula bulan depan?", "Lawatan pulang, dengan nama dan nombor", "Buka tiket dan kami akan semak"],
            ["Boleh saya pilih tarikh dan krew?", "Ya, dengan tetingkap yang dinyatakan", "Seseorang akan menghubungi anda"],
            ["Deposit untuk apa, dan boleh dipulangkan?", "Dinyatakan dalam terma tempahan", "Bayar untuk mengesahkan, terma atas permintaan"],
          ],
        },
      },
      {
        heading: "Apa yang tempahan terus tidak boleh beri",
        paragraphs: [
          "Halaman ini ditulis oleh syarikat yang menerima tempahan terus, jadi versi jujur tentang pertukaran ini wajar dinyatakan: ada perkara yang platform boleh buat dan pengendali kecil tidak mampu.",
        ],
        bullets: [
          "Platform boleh menghantar krew lain esok jika krew pertama tidak ada; firma kecil ada krew terhad.",
          "Platform memegang bayaran anda sehingga kerja ditanda siap; tempahan terus biasanya dibayar selepas kerja.",
          "Platform menunjukkan harga daripada beberapa penyedia bersebelahan; tempahan terus ialah satu sebut harga pada satu masa.",
          "Platform menyerap pertikaian dengan polisi bayaran balik; firma kecil menyelesaikannya dengan kembali semula.",
        ],
      },
    ],
    zh: [
      {
        heading: "平台卖的到底是什么",
        paragraphs: [
          "Kaodim、Recommend.my、ServisHero、Airtasker 都是平台。它们的产品是把订单派给独立服务商，收入来自卖线索、抽佣金，或两者兼有。",
          "这不是批评 —— 这就是商业模式，也解释了您会注意到的每件事：报价来得很快、线上价格看起来很有竞争力、以及服务商最在意的是「做得够快，佣金才划算」。",
        ],
      },
      {
        heading: "您确实拿得到的",
        paragraphs: [
          "快速的「选择权」。星期六早上机器在滴水，平台十分钟内给您三个师傅 —— 在您还没有固定信任的公司时，这真的有用。",
          "价格透明也是真的。同一项服务看到 RM 99、RM 120、RM 180，本身就在告诉您市场行情 —— 即使最便宜那个报的是更小的一份工。",
          "有些平台会把款项押到完工才放，这份筹码，做完再付现金是拿不到的。",
        ],
      },
      {
        heading: "您拿不到的",
        paragraphs: [
          "下一次不会是同一位技师。一次性清洗，这无所谓。但四台机器的住家、追了两次的漏点、停机就亏钱的办公室 —— 连续性就是全部价值，而这正是「派单模式」保证不了的东西。",
          "公司的保固也拿不到同样的东西。服务商是独立生意；两周后出问题，您索赔的对象是他，平台的角色通常只剩一条评价。",
        ],
      },
      {
        heading: "没人提的报价问题",
        paragraphs: [
          "几个师傅抢同一单、客户按价钱挑，赢的永远是「把工作定义得最小」的那位 —— 不是最便宜的老实人，是最会缩范围的人。",
          "所以该比的不是标价，而是每份报价写了包含什么：风轮洗不洗、盘管洗不洗、排水通不通、冷媒查不查。包了这四样的 RM 99，比只包一样的 RM 70 便宜。",
        ],
      },
      {
        heading: "什么时候平台更合适",
        paragraphs: [
          "刚搬到一个新地区、没有熟人推荐。一次性、低风险的小活 —— 客房那台洗一洗。想先看三个报价再决定。或者是一件不急的小事（比如移个支架），没有公司愿意单独排期。",
          "这些情况下，平台正在做它设计来做的事，没有理由避开。",
        ],
      },
      {
        heading: "什么时候直接约更好",
        paragraphs: [
          "您希望同一个人认识您这栋楼、这几台机、和去年修过的那个漏点。工作性质是「诊断」而不是「清单」——「冷一阵就停」，需要的是判断错了还会回来的人。",
          "还有价格必须可预期的时候。注册公司按台报固定价、写在纸上、保固写明 —— 这跟平台上「先估个价、到场再谈」是两种交易。",
        ],
      },
      {
        heading: "直接约，怎么约得不冒险",
        paragraphs: [
          "三个检查：商业注册号、写明服务等级与台数的书面报价、发票上的保固期。再加第四个 —— 问技师会按什么顺序做什么，这样您分得出「真的懂」和「背台词」。",
          "能干脆答完这四题的，比任何星级评分都安全。答不出来的，也不会因为评分高就变安全。",
        ],
      },
      {
        heading: "付钱给平台之前，该查的五件事",
        paragraphs: [
          "平台是一条支付通道加一张派单台。这两样都不是服务本身，真正要紧的问题是：谁来，事后谁接电话。",
        ],
        table: {
          head: ["问题", "好的回答长这样", "警讯长这样"],
          rows: [
            ["技师是谁雇的？", "一家有自己班组的具名公司", "我们有一个合作网络"],
            ["工艺保修在谁手上？", "做活的那家公司，书面写明", "平台保证满意"],
            ["下个月又滴了怎么办？", "安排返工，给名字和电话", "开个工单，我们会审核"],
            ["日期和师傅能选吗？", "能，并给出时段", "会有人跟您联系"],
            ["定金是为什么，能退吗？", "写在订房条款里", "先付款确认，条款另外索取"],
          ],
        },
      },
      {
        heading: "直接预约给不了你什么",
        paragraphs: [
          "这一页是一家做直接预约的公司写的，所以这笔交易诚实的那一面也该讲：有些事平台做得到，小公司做不到。",
        ],
        bullets: [
          "第一组人来不了，平台明天能派另一组；小公司班组有限。",
          "平台会在工单标记完成之前扣住付款；直接预约通常是做完再付。",
          "平台把几家的价格并排给你看；直接预约一次就是一份报价。",
          "平台用退款政策吸收争议；小公司靠「再回来一趟」解决。",
        ],
      },
    ],
  },
  related: {
    services: ["servicing", "chemicalWash", "repair"],
    problems: ["waterLeaking", "notCooling"],
  },
  faqs: {
    en: [
      {
        question: "Is a platform booking more expensive than booking direct?",
        answer: "Not necessarily, and not for the reason people assume. The platform takes a share of it, but it also sets a standard price ceiling, so the customer often pays about the same. What changes is where the money goes — and who is accountable when the drain drips again.",
      },
      {
        question: "What if nobody turns up on the booked day?",
        answer: "That is the test to run before you need it: ask what the penalty is, and whether the booking terms say it. A platform with a stated no-show policy is worth more than a slightly cheaper one with nothing in writing.",
      },
      {
        question: "Can I get a written quotation before committing?",
        answer: "Yes, and you should. A quotation that names the unit type, the service, and what is excluded is the only document that helps if the invoice arrives higher than the price you were shown.",
      },
      {
        question: "Who do I call when a platform's technician damages something?",
        answer:
          "The platform, in writing, the same day, with photographs. The marketplace is the contracting party for the booking, so the complaint goes to it, not to a technician whose full name you were never given.",
      },
      {
        question: "Is a platform better for a one-off job in an unfamiliar area?",
        answer:
          "Often, yes. You get a vetted name without knowing the local market, and the payment trail is on record. For a building with repeated work, direct is cheaper because the margin the platform takes stops being worth paying.",
      },
    ],
    ms: [
      {
        question: "Adakah tempahan platform lebih mahal daripada tempahan terus?",
        answer: "Tidak semestinya, dan bukan atas sebab yang orang sangka. Platform mengambil bahagian daripadanya, tetapi ia juga menetapkan had harga standard, jadi pelanggan sering membayar lebih kurang sama. Yang berubah ialah ke mana wang itu pergi — dan siapa bertanggungjawab apabila saliran menitis semula.",
      },
      {
        question: "Bagaimana jika tiada siapa datang pada hari yang ditempah?",
        answer: "Itulah ujian yang perlu dibuat sebelum anda memerlukannya: tanya apa penaltinya, dan sama ada terma tempahan menyatakannya. Platform dengan polisi tidak-hadir yang jelas lebih bernilai daripada yang sedikit lebih murah tanpa apa-apa bertulis.",
      },
      {
        question: "Bolehkah saya dapat sebut harga bertulis sebelum komited?",
        answer: "Boleh, dan patut. Sebut harga yang menyatakan jenis unit, servis, dan apa yang dikecualikan ialah satu-satunya dokumen yang membantu jika invois datang lebih tinggi daripada harga yang ditunjukkan.",
      },
      {
        question: "Siapa perlu saya hubungi jika juruteknik platform merosakkan sesuatu?",
        answer:
          "Platform itu, secara bertulis, pada hari yang sama, dengan gambar. Marketplace ialah pihak berkontrak untuk tempahan itu, jadi aduan pergi kepadanya, bukan kepada juruteknik yang namanya tidak pernah diberikan.",
      },
      {
        question: "Adakah platform lebih baik untuk kerja sekali di kawasan yang tidak dikenali?",
        answer:
          "Selalunya ya. Anda dapat nama yang disaring tanpa mengenali pasaran setempat, dan jejak pembayaran tercatat. Untuk bangunan dengan kerja berulang, terus kepada operator lebih murah kerana margin platform tidak lagi berbaloi.",
      },
    ],
    zh: [
      {
        question: "通过平台预约会更贵吗？",
        answer: "不一定，而且原因跟多数人想的不一样。平台抽成，但它也给了价格上限，所以客人付的往往差不多。变的是钱去了哪里 —— 以及排水再滴时，谁负责。",
      },
      {
        question: "预约那天没人来怎么办？",
        answer: "这正是「还没需要它的时候」该做的测试：问违约金是多少，条款里写没写。有明文爽约政策的平台，比便宜一点但什么都没写下来的更值。",
      },
      {
        question: "可以先拿到书面报价再决定吗？",
        answer: "可以，而且应该。写明机型、服务内容、以及什么不包含的报价，是账单比当初显示的价格高时，唯一帮得上您的文件。",
      },
      {
        question: "平台技师弄坏东西，我该找谁？",
        answer:
          "找平台，当天书面提出，附照片。预约的合同方是平台，所以投诉对象是它，而不是那位你从没拿到全名的技师。",
      },
      {
        question: "在不熟悉的地区只做一次，平台更合适吗？",
        answer:
          "常常是。你不了解当地行情时，平台给的是筛过的名字，付款也有记录。但如果是一栋要反复做事的楼，直接找营运方更便宜，因为平台的抽成不再值得付。",
      },
    ],
  },
  };

export default post;
