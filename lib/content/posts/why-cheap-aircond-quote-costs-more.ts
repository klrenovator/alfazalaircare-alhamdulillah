import type { BlogPost } from "@/lib/content/types";

/**
 * The price-objection post. Deliberately names no competitor: the argument is
 * about quote structure — labour-only headline plus on-site additions — and it
 * is proven with a worked example built entirely from approved rows, so every
 * figure in it can be checked on the price list.
 */
const post: BlogPost = {
  slug: "why-cheap-aircond-quote-costs-more",
  categoryKey: "pricing",
  category: { en: "Pricing", ms: "Harga", zh: "价格" },
  title: {
    en: "Why the RM 199 air-cond installation quote often ends up costing more than RM 360",
    ms: "Mengapa sebut harga pemasangan aircond RM 199 sering berakhir lebih mahal daripada RM 360",
    zh: "为什么 RM 199 的空调安装，最后常比 RM 360 还贵",
  },
  excerpt: {
    en: "It is not a scam, it is a different scope. Here is the arithmetic of a labour-only headline once the copper, casing, bracket and switch are added on the day — using nothing but our published rates.",
    ms: "Ia bukan penipuan, ia skop berbeza. Inilah kiraan harga tajuk buruh sahaja apabila tembaga, sarung, braket dan suis ditambah pada hari kejadian — menggunakan kadar rasmi kami sahaja.",
    zh: "不是骗局，是范围不同。用我们公开的费率算一遍：只含工钱的标题价，在当天加上铜管、线槽、挂架和开关之后，会变成多少。",
  },
  differentiator: {
    en: "The inclusions post lists what a price covers. This one takes the comparison people actually face — a cheaper advert against our RM 360 — and prices the gap line by line, so the decision is about scope rather than about trust.",
    ms: "Pos inklusi menyenaraikan apa yang diliputi harga. Pos ini mengambil perbandingan yang benar-benar dihadapi orang — iklan lebih murah berbanding RM 360 kami — dan menghargakan jurang itu baris demi baris, supaya keputusan dibuat atas skop, bukan atas kepercayaan.",
    zh: "包含清单那篇讲的是价格覆盖什么。这一篇处理真实的选择 —— 更便宜的广告对上我们的 RM 360 —— 并把差额逐项算出来，让决定落在范围上，而不是信任上。",
  },
  date: "2026-12-30",
  pricesChecked: "2026-12-30",
  readingMinutes: 6,
  image: {
    src: "/blog/why-cheap-aircond-quote-costs-more.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A printed air-cond quotation on a clipboard with a measuring tape alongside it, a wall unit in the background",
      ms: "Sebut harga aircond bercetak di atas papan klip bersama pita pengukur, unit dinding di latar belakang",
      zh: "夹纸板上的空调报价单与旁边的卷尺，背景是一台壁挂机",
    },
  },
  body: {
    en: [
      {
        heading: "Two quotes, two different jobs",
        paragraphs: [
          "A RM 199 installation advert and our RM 360 row are not the same product at two prices. The lower figure is almost always labour: mount the indoor unit, hang the outdoor unit, pull a vacuum, hand over. Everything that makes an installation last — the casing that keeps the copper off the wall, the bracket rated for the condenser's weight, the switch, the length of pipe — is treated as an extra, and priced when the unit is already out of its box.",
          "That is not illegal and it is not always dishonest. Some customers genuinely want the cheapest possible mount, and a labour-only quote serves them. The problem is that the advert does not say which one it is, and by the time the additions appear, the decision has already been made.",
        ],
      },
      {
        heading: "The arithmetic, using only published rates",
        paragraphs: [
          "Take a normal bedroom job: the outdoor unit sits about 15 ft from the indoor unit, with the cable and copper needing casing along a corridor. A labour-only headline of RM 199 plus the parts it left out, at our approved rates, comes out like this:",
        ],
        table: {
          head: ["Line", "Rate", "Amount"],
          rows: [
            ["Headline (mount, vacuum, handover)", "—", "RM 199"],
            ["Copper beyond 7 ft — 8 ft", "RM 23/ft", "RM 184"],
            ["PVC casing beyond 7 ft — 8 ft", "RM 7/ft", "RM 56"],
            ["Standard outdoor bracket", "RM 50/set", "RM 50"],
            ["Extra plug point", "RM 150/point", "RM 150"],
            ["Total on the day", "—", "RM 639"],
          ],
        },
      },
      {
        heading: "What the RM 360 row already contains",
        paragraphs: [
          "Our wall-mounted 1.0–1.5 HP installation is RM 360, and it includes the 7 ft of copper, 7 ft of wiring with its PVC casing, 7 ft of copper casing over the copper and insulation, 10 ft of bare drain pipe, the standard outdoor bracket and one power switch — plus the pressure test, the vacuum and the recorded temperature split. The same corridor job above, at 15 ft, adds 8 ft of copper at RM 23 and 8 ft of casing at RM 7: RM 240 on top, for RM 600 total, with the bracket and switch already inside the price.",
          "So the honest comparison on that job is RM 639 against RM 600 — and the RM 600 one was known before the crew arrived. On a shorter run, under 7 ft, the gap widens: RM 199 plus a bracket and a plug point is already RM 399 before any pipe is mentioned, against a fixed RM 360.",
        ],
      },
      {
        heading: "The three questions that settle it",
        paragraphs: [
          "You do not need to distrust anybody to compare two installation quotes. You need four numbers from each side, and most quotes will not have them until you ask.",
        ],
        bullets: [
          "What is the rate per foot for copper beyond the free length, and how many feet does my job need?",
          "Is the casing included, and is the bracket?",
          "Is there a power switch in the price, or is that a plug point at RM 150?",
          "Is the total fixed, or is it \"from\" and subject to change on the day?",
        ],
      },
      {
        heading: "Why we publish the higher number",
        paragraphs: [
          "A fixed RM 360 with a written scope is harder to sell than RM 199 on a banner. It is also the only version we can stand behind at the door: the figure that was quoted is the figure that gets billed, and if the site turns out to need something the quotation could not see — hacking, a second bracket, a longer run — the rate is told to you before any drilling, and you can decline it.",
          "That is what price transparency means here. Not the lowest number on the page, but the number that does not move.",
        ],
      },
    ],
    ms: [
      {
        heading: "Dua sebut harga, dua kerja berbeza",
        paragraphs: [
          "Iklan pemasangan RM 199 dan baris RM 360 kami bukan produk sama pada dua harga. Angka lebih rendah hampir selalu buruh: pasang unit dalam, gantung unit luar, sedut vakum, serah. Segala yang membuat pemasangan tahan lama — sarung yang menjauhkan tembaga dari dinding, braket yang menanggung berat kondenser, suis, panjang paip — dianggap tambahan, dan dihargakan apabila unit sudah keluar dari kotak.",
          "Itu bukan haram dan bukan selalu tidak jujur. Sesetengah pelanggan memang mahu pemasangan paling murah, dan sebut harga buruh sahaja melayani mereka. Masalahnya, iklan tidak menyatakan yang mana satu, dan apabila tambahan muncul, keputusan sudah dibuat.",
        ],
      },
      {
        heading: "Kiraannya, menggunakan kadar rasmi sahaja",
        paragraphs: [
          "Ambil kerja bilik tidur biasa: unit luar terletak kira-kira 15 kaki dari unit dalam, dengan kabel dan tembaga memerlukan sarung di sepanjang koridor. Harga tajuk buruh sahaja RM 199 campur bahagian yang ditinggalkannya, pada kadar lulusan kami, keluar begini:",
        ],
        table: {
          head: ["Baris", "Kadar", "Jumlah"],
          rows: [
            ["Harga tajuk (pasang, vakum, serah)", "—", "RM 199"],
            ["Tembaga melebihi 7 kaki — 8 kaki", "RM 23/kaki", "RM 184"],
            ["Sarung PVC melebihi 7 kaki — 8 kaki", "RM 7/kaki", "RM 56"],
            ["Braket luar standard", "RM 50/set", "RM 50"],
            ["Titik palam tambahan", "RM 150/titik", "RM 150"],
            ["Jumlah pada hari kejadian", "—", "RM 639"],
          ],
        },
      },
      {
        heading: "Apa yang baris RM 360 sudah mengandungi",
        paragraphs: [
          "Pemasangan dinding 1.0–1.5 HP kami ialah RM 360, dan ia termasuk 7 kaki tembaga, 7 kaki pendawaian dengan sarung PVC, 7 kaki sarung tembaga menutup tembaga dan penebat, 10 kaki paip saliran kosong, braket luar standard dan satu suis kuasa — serta ujian tekanan, vakum dan perbezaan suhu direkod. Kerja koridor yang sama di atas, pada 15 kaki, menambah 8 kaki tembaga pada RM 23 dan 8 kaki sarung pada RM 7: RM 240 tambahan, menjadikan RM 600, dengan braket dan suis sudah di dalam harga.",
          "Jadi perbandingan jujur pada kerja itu ialah RM 639 berbanding RM 600 — dan yang RM 600 sudah diketahui sebelum kru tiba. Pada larian lebih pendek, di bawah 7 kaki, jurangnya melebar: RM 199 campur braket dan titik palam sudah RM 399 sebelum paip disebut, berbanding RM 360 tetap.",
        ],
      },
      {
        heading: "Tiga soalan yang menyelesaikannya",
        paragraphs: [
          "Anda tidak perlu mengesyaki sesiapa untuk membandingkan dua sebut harga pemasangan. Anda perlukan empat angka dari setiap pihak, dan kebanyakan sebut harga tidak akan ada sehingga anda bertanya.",
        ],
        bullets: [
          "Berapa kadar sekaki untuk tembaga melebihi panjang percuma, dan berapa kaki kerja saya perlukan?",
          "Adakah sarung termasuk, dan braket?",
          "Adakah suis kuasa dalam harga, atau itu titik palam pada RM 150?",
          "Adakah jumlah tetap, atau \"dari\" dan boleh berubah pada hari kejadian?",
        ],
      },
      {
        heading: "Mengapa kami menerbitkan angka yang lebih tinggi",
        paragraphs: [
          "RM 360 tetap dengan skop bertulis lebih sukar dijual daripada RM 199 pada sepanduk. Ia juga satu-satunya versi yang boleh kami pertahankan di pintu: angka yang disebut ialah angka yang dibilkan, dan jika tapak memerlukan sesuatu yang tidak dapat dilihat semasa sebut harga — pemecahan, braket kedua, larian lebih panjang — kadarnya diberitahu sebelum penggerudian, dan anda boleh menolaknya.",
          "Itulah maksud ketelusan harga di sini. Bukan angka terendah pada halaman, tetapi angka yang tidak berganjak.",
        ],
      },
    ],
    zh: [
      {
        heading: "两份报价，两种活",
        paragraphs: [
          "RM 199 的安装广告和我们的 RM 360 不是同一件东西的两个价。低的那一个几乎总只是工钱：挂室内机、挂室外机、抽真空、交付。让一次安装耐用的东西 —— 遮住铜管的线槽、承得住冷凝器重量的挂架、开关、管长 —— 都被当作追加，等机器拆了箱才报价。",
          "这不违法，也不总是不老实。确实有客户要最便宜的挂机，只含工钱的报价正好服务他们。问题在于广告不会说自己是哪一种，而等追加出现时，决定已经做完了。",
        ],
      },
      {
        heading: "只用手上的公开费率，算一遍",
        paragraphs: [
          "拿一个普通卧室的活：室外机离室内机大约 15 尺，电线和铜管要沿走廊走线槽。一个只含工钱的 RM 199 标题价，加上它省掉的部分，按我们的核准费率，是这样：",
        ],
        table: {
          head: ["项目", "费率", "金额"],
          rows: [
            ["标题价（挂机、抽真空、交付）", "—", "RM 199"],
            ["超出 7 尺的铜管 —— 8 尺", "RM 23/尺", "RM 184"],
            ["超出 7 尺的 PVC 线槽 —— 8 尺", "RM 7/尺", "RM 56"],
            ["标准室外挂架", "RM 50/套", "RM 50"],
            ["额外插座点", "RM 150/点", "RM 150"],
            ["当天合计", "—", "RM 639"],
          ],
        },
      },
      {
        heading: "RM 360 那一行已经包含什么",
        paragraphs: [
          "我们的壁挂 1.0–1.5 匹安装是 RM 360，包含铜管 7 尺、电线 7 尺并含 PVC 线槽、包覆铜管与保温的铜管线槽 7 尺、光排水管 10 尺（不包保温、不加线槽）、标准室外挂架与一个电源开关，还包括打压、抽真空与记录温差。上面同一个走廊活，15 尺，加 8 尺铜管 RM 23 与 8 尺线槽 RM 7：多 RM 240，合计 RM 600，挂架和开关本来就在价里。",
          "所以那个活的诚实比较是 RM 639 对 RM 600 —— 而 RM 600 在师傅上门前就已经知道了。走线更短、不到 7 尺时，差距更大：RM 199 加一个挂架和一个插座点就已经 RM 399，还没提管子，而我们是固定的 RM 360。",
        ],
      },
      {
        heading: "三个问题就能定案",
        paragraphs: [
          "比较两份安装报价，不需要怀疑任何人，只需要向每一方拿到四个数字 —— 而大多数报价，你不问就不会有。",
        ],
        bullets: [
          "超出免费长度的铜管，每尺多少钱？我这个活需要多少尺？",
          "线槽包含吗？挂架包含吗？",
          "价格里有电源开关吗？还是那是一个 RM 150 的插座点？",
          "总价是固定的，还是“起”，当天还可能变？",
        ],
      },
      {
        heading: "我们为什么公开那个更高的数字",
        paragraphs: [
          "固定的 RM 360 加书面范围，比横幅上的 RM 199 难卖。它也是我们唯一能在门口站得住的版本：报的数字就是开的数字；如果现场出现报价时看不到的东西 —— 打墙、第二个挂架、更长的走管 —— 费率会在打孔前告诉你，你可以不做。",
          "这就是我们说的价格透明：不是页面上最低的数字，而是不会动的那个数字。",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "Does a cheaper installation quote always mean hidden charges?",
        answer:
          "No. A labour-only quote is legitimate if the customer wants it — it just is not the same scope as a fixed installation price. The question to ask is what happens when the job needs casing, a bracket or a switch, and at what rate.",
      },
      {
        question: "Can I get a fixed total before the visit?",
        answer:
          "Yes, for a standard installation: the band price plus any measured extras, quoted in writing. If the site has something a photo cannot show, such as a wall that needs hacking, the rate is given before the work and you can decline it.",
      },
      {
        question: "Why is casing charged at two different rates?",
        answer:
          "Small PVC casing is RM 7 per foot and copper casing is RM 15 per foot, because they are different products: the small one hides the cable to the switch, the larger one covers the copper, wire and insulation out to the outdoor unit. Both are included for the first 7 ft, and the drain pipe takes no casing at all.",
      },
    ],
    ms: [
      {
        question: "Adakah sebut harga pemasangan murah selalu bermakna caj tersembunyi?",
        answer:
          "Tidak. Sebut harga buruh sahaja sah jika pelanggan mahukannya — ia cuma bukan skop yang sama dengan harga pemasangan tetap. Soalan yang perlu ditanya ialah apa berlaku apabila kerja memerlukan sarung, braket atau suis, dan pada kadar berapa.",
      },
      {
        question: "Bolehkah saya dapat jumlah tetap sebelum lawatan?",
        answer:
          "Boleh, untuk pemasangan standard: harga jalur campur tambahan yang diukur, disebut secara bertulis. Jika tapak ada sesuatu yang foto tidak dapat tunjukkan, seperti dinding yang perlu dipecah, kadarnya diberitahu sebelum kerja dan anda boleh menolaknya.",
      },
      {
        question: "Mengapa sarung dicaj pada dua kadar berbeza?",
        answer:
          "Sarung PVC kecil RM 7 sekaki dan sarung tembaga RM 15 sekaki, kerana ia produk berbeza: yang kecil menutup wayar ke suis, yang besar menutup tembaga, wayar dan penebat ke unit luar. Kedua-duanya termasuk 7 kaki pertama, dan paip saliran langsung tidak bersarung dan tidak bertebat.",
      },
    ],
    zh: [
      {
        question: "便宜的安装报价一定藏着加价吗？",
        answer:
          "不一定。只含工钱的报价如果客户要，是合理的 —— 只是它和固定安装价不是同一个范围。要问的是：当这个活需要线槽、挂架或开关时怎么办，按什么费率。",
      },
      {
        question: "上门前能拿到固定总价吗？",
        answer:
          "标准安装可以：档位价加已量度的追加，书面报出。如果现场有照片看不出来的情况，例如墙体需要打凿，费率会在动工前告知，你可以选择不做。",
      },
      {
        question: "为什么线槽有两种费率？",
        answer:
          "小 PVC 线槽每尺 RM 7，铜管线槽每尺 RM 15，是两种不同的产品：小的包电线到开关，大的包铜管、电线与保温到室外机。两者各免费 7 英尺，排水管则完全不加线槽、不包保温。",
      },
    ],
  },
  related: {
    services: ["installation", "servicing"],
    problems: ["tripping", "compressor"],
    posts: ["aircond-installation-whats-included", "aircond-service-same-day-kl"],
  },
};

export default post;
