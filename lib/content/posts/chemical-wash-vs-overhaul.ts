import type { BlogPost } from "@/lib/content/types";

const post: BlogPost = {
  slug: "chemical-wash-vs-overhaul",
  categoryKey: "maintenance",
  category: { en: "Maintenance", ms: "Penyelenggaraan", zh: "保养" },
  title: {
    en: "Chemical wash vs chemical overhaul: which one does your unit actually need?",
    ms: "Cuci kimia vs overhaul kimia: yang mana benar-benar diperlukan oleh unit anda?",
    zh: "化学清洗 vs 化学大修：您的空调到底需要哪一种？",
  },
  excerpt: {
    en: "They are not interchangeable, and the price difference is real. This is the honest way to decide.",
    ms: "Kedua-duanya tidak boleh saling menggantikan, dan perbezaan harga itu nyata. Ini cara jujur untuk membuat keputusan.",
    zh: "两者不能互相替代，价差也是实打实的。以下是诚实的判断方式。",
  },
  date: "2026-11-28",
  differentiator: {
    en:
      "This page compares a chemical wash with a full overhaul. For the step before it — a normal service against a wash — read the basic-service comparison.",
    ms:
      "Halaman ini membandingkan cuci kimia dengan overhaul penuh. Untuk langkah sebelumnya — servis biasa berbanding cucian — baca perbandingan servis biasa.",
    zh:
      "这页比较化学清洗与完整大修。它前一级 —— 常规保养对清洗 —— 请看常规保养对比那篇。",
  },
  readingMinutes: 4,
  image: {
    src: "/blog/chemical-wash-vs-overhaul.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "Two evaporator coils side by side, one lightly dusty and one clogged with matted grime",
      ms: "Dua gegelung penyejat bersebelahan, satu berdebu ringan dan satu tersumbat kotoran berketul",
      zh: "两片蒸发器盘管并排摆放，一片只有薄尘，另一片糊满结块的污垢",
    },
  },
  body: {
    en: [
      {
        heading: "The one-line difference",
        paragraphs: [
          "A chemical wash cleans the unit in place. A chemical overhaul removes it from the wall and cleans every component individually, including the back face of the coil.",
          "That is the whole distinction. Everything else — price, duration, when it is appropriate — follows from it.",
        ],
      },
      {
        heading: "When a wash is enough",
        paragraphs: [
          "If the unit has been serviced regularly and this is its first deep clean in 12–18 months, a wash is almost always sufficient. The coil face is accessible, the blower is reachable, and the contamination has not yet packed into the fins.",
          "A wash is also the right call for a unit that smells slightly musty but still cools well — the growth is on the accessible surfaces.",
        ],
      },
      {
        heading: "When you need the overhaul",
        paragraphs: [
          "Choose the overhaul when: the unit has not been deep-cleaned for more than two years; a wash did not remove the smell; the blower is visibly caked; or the unit is in a greasy environment such as a restaurant kitchen.",
          "The back face of the coil is the deciding factor. A wash cannot reach it, and on heavily fouled units that is where most of the biological growth sits.",
        ],
      },
      {
        heading: "The money question",
        paragraphs: [
          "An overhaul costs more because it takes longer and requires refrigerant recovery and recharge. On a healthy unit that is still worth it against replacement.",
          "On a unit over about ten years old with a corroded coil, neither is good value — put the money towards a new, correctly sized unit instead. We will tell you that on site rather than sell you the bigger job.",
        ],
      },
      {
        heading: "What actually happens, in order",
        paragraphs: [
          "A wash: a cleaning bag is fixed under the indoor unit, the drain is flushed, the coil face and blower are sprayed with a foaming cleaner, everything is rinsed into the bag, the casing and filters are wiped, and the unit stays on the wall the whole time. Expect 45 to 90 minutes per unit.",
          "An overhaul: the refrigerant is pumped down or recovered, the pipes are disconnected and capped, the indoor unit comes off its bracket and goes to the floor or a bench, the casing, blower wheel and coil are separated, the coil is cleaned in a bath or with a pressure washer, then it is reassembled, vacuumed and recharged. Expect two to four hours, and a room you cannot use while it happens.",
          "That difference — pipes disconnected, gas handled, unit dismantled — is why the two jobs have different prices and different risks, and why one of them is a two-man job.",
        ],
      },
      {
        heading: "What each one costs, and what should be included",
        paragraphs: [
          "On our own rate card a chemical wash is RM 160 for a wall-mounted 1.0–1.5 HP unit, a chemical overhaul is RM 640 and a normal service is RM 120. Travel inside the covered area is included; anything above the first floor without a lift, or a cassette in a high ceiling, legitimately costs more.",
          "For the wash, the price should include the coil, the blower, the drain pan and the drain line. If the quote is for the coil face only, it is a basic service with a fancier name.",
          "For the overhaul, ask what the price covers: dismantling, the chemical clean, the refit and the test. A quote that names one figure and then adds a gas charge on the day is not an overhaul price — ask for the written scope before you book.",
        ],
      },
      {
        heading: "How to tell what you actually received",
        paragraphs: [
          "A wash leaves the unit on the wall and never touches the flare connections. An overhaul requires the pipes to be opened, so ask what the pressure reading was before and after, and expect it on the invoice.",
          "Photos are the simplest check: a proper overhaul produces before-and-after photographs of a dismantled blower and a coil that was cleaned on both faces. Ask for them and keep them.",
          "If the technician never removed the indoor unit, you did not get an overhaul, whatever the receipt says. That is the one thing that cannot be faked.",
        ],
      },

      {
        heading: "Which one your symptom actually needs",
        paragraphs: [
          "The decision is rarely a matter of taste. Each symptom below points at one of the two services, and the third column is the mistake to watch for — because an overhaul sold on a unit that needed a wash is the most common overcharge in this trade.",
        ],
        table: {
          head: ["What you notice", "What it needs", "The trap"],
          rows: [
            ["Musty smell, weak airflow", "Chemical wash", "Being sold an overhaul for a smell"],
            ["Water dripping from the casing", "Chemical wash plus a drain flush", "Being told the whole coil must come out"],
            ["Coil front grey and matted", "Chemical wash", "A high-pressure blast that bends the fins"],
            ["Cooling weak after one wash", "Overhaul", "A second wash at full price with no improvement"],
            ["Water pours out when the fan starts", "Overhaul — the pan is blocked", "Washing again and calling it fixed"],
            ["Unit ices up, then cools fine", "Diagnose the leak first", "Either service sold before the leak is found"],
          ],
        },
      },
      {
        heading: "What an overhaul should never involve",
        paragraphs: [
          "Because the unit comes off the wall, an overhaul is where corner-cutting does the most damage — and where a customer is least able to see it. These four are not negotiable, whatever the price quoted.",
        ],
        bullets: [
          "No flushing of the coil with acid that is not neutralised afterwards; the residue eats the fins from the inside.",
          "No bending the coil back into shape by hand — a flattened fin block never passes air properly again.",
          "No reusing a drain hose that has gone hard or is full of slime; it is the cheapest part of the job and the first to fail.",
          "No reassembly without a vacuum and a leak check, and no handover without the unit running and the drain tested in front of you.",
        ],
      },
    ],
    ms: [
      {
        heading: "Perbezaan satu baris",
        paragraphs: [
          "Cuci kimia membersihkan unit di tempatnya. Overhaul kimia menanggalkannya dari dinding dan membersihkan setiap komponen secara berasingan, termasuk bahagian belakang gegelung.",
          "Itulah keseluruhan perbezaannya. Segala-galanya — harga, tempoh, bila ia wajar — mengikut dari situ.",
        ],
      },
      {
        heading: "Bila cucian sudah cukup",
        paragraphs: [
          "Jika unit diservis secara berkala dan ini cucian mendalam pertamanya dalam 12–18 bulan, cucian hampir selalu mencukupi. Permukaan gegelung boleh diakses, blower boleh dicapai, dan pencemaran belum terpadat ke dalam sirip.",
          "Cucian juga pilihan tepat untuk unit yang berbau sedikit hapak tetapi masih sejuk dengan baik — pertumbuhan itu pada permukaan yang boleh dicapai.",
        ],
      },
      {
        heading: "Bila anda perlukan overhaul",
        paragraphs: [
          "Pilih overhaul apabila: unit belum dicuci mendalam lebih dua tahun; cucian tidak menghilangkan bau; blower jelas terkumpul kotoran; atau unit berada dalam persekitaran berminyak seperti dapur restoran.",
          "Bahagian belakang gegelung ialah faktor penentu. Cucian tidak dapat mencapainya, dan pada unit yang sangat kotor di situlah kebanyakan pertumbuhan biologi berada.",
        ],
      },
      {
        heading: "Soal wang",
        paragraphs: [
          "Overhaul lebih mahal kerana mengambil masa lebih lama dan memerlukan pemulihan serta pengisian semula refrigeran. Pada unit sihat, ia masih berbaloi berbanding penggantian.",
          "Pada unit melebihi kira-kira sepuluh tahun dengan gegelung berkarat, kedua-duanya tidak berbaloi — gunakan wang itu untuk unit baharu yang bersaiz betul. Kami akan beritahu di lokasi daripada menjual kerja yang lebih besar.",
        ],
      },
      {
        heading: "Apa yang sebenarnya berlaku, mengikut urutan",
        paragraphs: [
          "Cuci: beg pembersih dipasang di bawah unit dalaman, saliran disiram, muka gegelung dan blower disembur pencuci berbuih, semuanya dibilas ke dalam beg, selongsong dan penapis dilap, dan unit kekal di dinding sepanjang masa. Jangkakan 45 hingga 90 minit seunit.",
          "Overhaul: refrigeran dipam turun atau dipulihkan, paip ditanggalkan dan ditutup, unit dalaman diturunkan dari pendakap ke lantai atau bangku, selongsong, roda blower dan gegelung diasingkan, gegelung dicuci dalam tab atau dengan pencuci tekanan, kemudian dipasang semula, divakum dan diisi semula. Jangkakan dua hingga empat jam, dan bilik yang tidak boleh digunakan sepanjang itu.",
          "Perbezaan itulah — paip ditanggalkan, gas dikendalikan, unit dibuka — sebabnya dua kerja ini berbeza harga dan risiko, dan sebabnya salah satunya kerja dua orang.",
        ],
      },
      {
        heading: "Kos setiap satu, dan apa yang patut termasuk",
        paragraphs: [
          "Pada kad kadar kami, cuci kimia ialah RM 160 untuk unit dinding 1.0–1.5 HP, overhaul kimia RM 640 dan servis biasa RM 120. Perjalanan dalam kawasan liputan termasuk; apa-apa melebihi tingkat pertama tanpa lif, atau kaset pada siling tinggi, wajar dikenakan tambahan.",
          "Untuk cucian, harga patut termasuk gegelung, blower, dulang saliran dan talian saliran. Jika sebut harga hanya untuk muka gegelung, itu servis asas dengan nama yang lebih mewah.",
          "Untuk overhaul, tanya apa yang diliputi harga: penanggalan, cucian kimia, pemasangan semula dan ujian. Sebut harga yang menyebut satu angka kemudian menambah caj gas pada hari itu bukan harga overhaul — minta skop bertulis sebelum menempah.",
        ],
      },
      {
        heading: "Cara mengetahui apa yang sebenarnya anda terima",
        paragraphs: [
          "Cucian meninggalkan unit di dinding dan tidak pernah menyentuh sambungan flare. Overhaul memerlukan paip dibuka, jadi tanya bacaan tekanan sebelum dan selepas, dan jangkakan ia pada invois.",
          "Gambar ialah pemeriksaan paling mudah: overhaul betul menghasilkan gambar sebelum dan selepas bagi blower yang dibuka dan gegelung yang dicuci pada kedua-dua muka. Minta dan simpan.",
          "Jika juruteknik tidak pernah menanggalkan unit dalaman, anda tidak mendapat overhaul, walau apa pun yang tertulis pada resit. Itulah satu perkara yang tidak boleh dipalsukan.",
        ],
      },

      {
        heading: "Simptom anda sebenarnya perlukan yang mana",
        paragraphs: [
          "Keputusan ini jarang soal citarasa. Setiap simptom di bawah menunjuk kepada salah satu daripada dua servis, dan lajur ketiga ialah kesilapan yang perlu diperhatikan — kerana overhaul yang dijual pada unit yang hanya perlukan cucian ialah caj berlebihan paling biasa dalam bidang ini.",
        ],
        table: {
          head: ["Apa yang anda perasan", "Apa yang diperlukan", "Perangkapnya"],
          rows: [
            ["Bau hapak, aliran udara lemah", "Cucian kimia", "Dijual overhaul untuk sekadar bau"],
            ["Air menitis dari selongsong", "Cucian kimia serta kumbahan saliran", "Diberitahu seluruh gegelung perlu ditanggalkan"],
            ["Muka gegelung kelabu dan padat", "Cucian kimia", "Semburan tekanan tinggi yang membengkokkan sirip"],
            ["Sejuk lemah selepas satu cucian", "Overhaul", "Cucian kedua pada harga penuh tanpa perubahan"],
            ["Air mencurah apabila kipas mula", "Overhaul — dulang tersumbat", "Dicuci lagi dan dikatakan selesai"],
            ["Unit berais, kemudian sejuk semula", "Diagnosis kebocoran dahulu", "Mana-mana servis dijual sebelum kebocoran ditemui"],
          ],
        },
      },
      {
        heading: "Apa yang overhaul tidak sepatutnya libatkan",
        paragraphs: [
          "Kerana unit diturunkan dari dinding, overhaul ialah tempat kerja semberono menyebabkan kerosakan paling besar — dan tempat pelanggan paling sukar melihatnya. Empat perkara ini tidak boleh dirunding, walau apa pun harga yang disebut.",
        ],
        bullets: [
          "Tiada pembilasan gegelung dengan asid yang tidak dineutralkan selepasnya; sisa itu memakan sirip dari dalam.",
          "Tiada membengkokkan gegelung kembali dengan tangan — blok sirip yang penyek tidak akan membenarkan udara melaluinya dengan betul.",
          "Tiada penggunaan semula hos saliran yang sudah keras atau penuh lendir; ia bahagian paling murah dan yang pertama gagal.",
          "Tiada pemasangan semula tanpa vakum dan pemeriksaan kebocoran, dan tiada penyerahan tanpa unit berjalan serta saliran diuji di hadapan anda.",
        ],
      },
    ],
    zh: [
      {
        heading: "一句话说清差别",
        paragraphs: [
          "化学清洗是原地清洗机器。化学大修是把机器从墙上拆下，逐一清洗每个部件，包括盘管背面。",
          "区别就这么多。其余的一切 —— 价格、时长、何时合适 —— 都由此而来。",
        ],
      },
      {
        heading: "什么时候清洗就够",
        paragraphs: [
          "若机器一直定期保养，而这是 12–18 个月来的第一次深度清洗，化学清洗几乎总是足够。盘管表面可及、风轮可及，脏污也还没压实进翅片里。",
          "对于略带霉味但制冷仍正常的机器，清洗也是正确选择 —— 滋生只在可触及的表面上。",
        ],
      },
      {
        heading: "什么时候需要大修",
        paragraphs: [
          "以下情况选大修：超过两年未深度清洗；清洗后异味仍在；风轮明显结垢；或机器处于餐厅厨房这类油污环境。",
          "盘管背面是关键。清洗碰不到它，而重度脏污的机器，大部分生物膜就在那里。",
        ],
      },
      {
        heading: "钱的问题",
        paragraphs: [
          "大修更贵，因为耗时更久，还需要回收并重新充注冷媒。对状况良好的机器，相对换机仍然值得。",
          "若机器已超过约十年且盘管锈蚀，两者都不划算 —— 把这笔钱投入到匹数正确的新机更好。我们会在现场直说，而不是把更大的工程卖给您。",
        ],
      },
      {
        heading: "两件事各自按什么顺序做",
        paragraphs: [
          "化学清洗：室内机下方挂接水袋，通排水，盘管正面和风轮喷泡沫清洁剂，全部冲进袋里，擦外壳和滤网 —— 机器始终挂在墙上。一台 45 到 90 分钟。",
          "化学大修：先把冷媒回收或收回机内，拆管、封口，室内机从挂板卸下放到地上或工作台，外壳、风轮、盘管分离，盘管用洗槽或高压水枪清洗，再装回、抽真空、重新充填。要两到四个小时，而且这期间房间没法用。",
          "差别就在这里 —— 拆管、动冷媒、整机分解 —— 所以两件事价钱不同、风险不同，其中一件事必须两个人做。",
        ],
      },
      {
        heading: "各自多少钱，价格里该包含什么",
        paragraphs: [
          "在我们的价目表上，壁挂 1.0–1.5 匹的化学清洗是 RM 160、化学大修 RM 640、常规保养 RM 120。覆盖范围内的车马费已包含；一楼以上没电梯，或者高吊顶里的卡式机，加价是合理的。",
          "清洗的价，应该包含盘管、风轮、接水盘和排水管。如果报价只写「盘管正面」，那就是基本保养换了个好听的名字。",
          "大修的价，要写清楚包含什么：拆机、化学清洗、装回与测试。报一个数、当天再加冷媒的，那不叫大修价 —— 预约前先问清楚。",
        ],
      },
      {
        heading: "怎样判断你到底得到了哪一项",
        paragraphs: [
          "清洗不会把机器从墙上拆下来，也从不碰喇叭口接头。大修必须开管，所以要问清洗前、清洗后的压力读数，并要求写在发票上。",
          "照片是最简单的核对：正规大修会有分解后的风轮和两面都洗过的盘管的「前后对比」照。要过来，留着。",
          "技师从头到尾没把室内机拆下来，你就没做大修 —— 不管收据上怎么写。这一项是造不了假的。",
        ],
      },

      {
        heading: "你的症状到底需要哪一种",
        paragraphs: [
          "这个决定很少是口味问题。下面每个症状都指向两种服务中的一种，而第三栏是值得留意的坑 —— 因为对一台只需要清洗的机器卖大修，是这一行最常见的多收钱方式。",
        ],
        table: {
          head: ["你注意到的", "它需要什么", "坑在哪里"],
          rows: [
            ["霉味、风量变弱", "化学清洗", "为了一个味道被卖了大修"],
            ["机壳滴水", "化学清洗 ＋ 疏通排水", "被告知整个盘管必须拆下来"],
            ["盘管正面灰白发板", "化学清洗", "高压乱冲，把翅片打歪"],
            ["洗过一次还是不冷", "大修", "原价再洗一次，毫无改善"],
            ["风扇一开就涌水", "大修 —— 接水盘堵了", "再洗一次，然后说修好了"],
            ["结冰后又恢复正常", "先查漏", "漏还没找到就先卖服务"],
          ],
        },
      },
      {
        heading: "大修绝对不该包括的事",
        paragraphs: [
          "因为机器要下墙，大修是最容易偷工、也最难被客人看见的地方。下面四条，无论报价多少都没有商量余地。",
        ],
        bullets: [
          "不可以用酸洗盘管却不做中和 —— 残酸会从里面把翅片吃掉。",
          "不可以用手把盘管掰回去 —— 压扁的翅片组再也过不好风。",
          "不可以沿用已经发硬或塞满黏液的排水管；它是整份工里最便宜的件，也是最先坏的。",
          "不可以不抽真空、不检漏就装回去，也不可以在没有当着你面开机、试排水的情况下交机。",
        ],
      },
    ],
  },
  related: {
    services: ["chemicalWash", "chemicalOverhaul"],
    problems: ["badSmell"],
  },
faqs: {
  en: [
    {
      question: "How much longer does an overhaul take than a wash?",
      answer: "Two to three hours for one wall unit, against about an hour for a wash, because the indoor unit comes off the wall, the coil comes out of the casing and the parts are washed separately. If someone claims a full overhaul in forty minutes, ask what exactly was removed.",
    },
    {
      question: "Does an overhaul include new gas?",
      answer: "It includes recovering the charge and putting the same gas back, and a leak test before that. It does not include a free top-up of gas you lost to a leak — that is a separate line, and if the leak is not repaired first, the gas is wasted either way.",
    },
    {
      question: "Will an overhaul damage an old coil?",
      answer: "It can, if it is done carelessly. Old aluminium fins are brittle and a coil that has been eaten thin by years of unneutralised chemical can fail during handling. That is one of the reasons we inspect and pressure-test before quoting an overhaul rather than after.",
    },
    {
      question: "If the overhaul is better, why not do it every time?",
      answer:
        "Because it costs two to three times a wash and the coil has to come out of the unit. On a clean unit that is money and risk for nothing. An overhaul earns its place when a wash no longer holds.",
    },
    {
      question: "Can a unit be washed and overhauled on the same visit?",
      answer:
        "It can, but ask what the second one adds. If the coil is coming out anyway, the wash is inside the overhaul, and a line for both on one invoice should be explained, not assumed.",
    },
  ],
  ms: [
    {
      question: "Berapa lama overhaul berbanding cucian?",
      answer: "Dua hingga tiga jam untuk satu unit dinding, berbanding kira-kira sejam untuk cucian, kerana unit dalaman diturunkan dari dinding, gegelung dikeluarkan dari selongsong dan bahagian-bahagiannya dicuci berasingan. Jika seseorang mendakwa overhaul penuh dalam empat puluh minit, tanya apa sebenarnya yang ditanggalkan.",
    },
    {
      question: "Adakah overhaul termasuk gas baharu?",
      answer: "Ia termasuk mengeluarkan cas dan memasukkan gas yang sama semula, serta ujian kebocoran sebelum itu. Ia tidak termasuk tambahan gas percuma yang hilang akibat kebocoran — itu item berasingan, dan jika kebocoran tidak dibaiki dahulu, gas itu tetap terbuang.",
    },
    {
      question: "Adakah overhaul merosakkan gegelung lama?",
      answer: "Boleh, jika dilakukan dengan cuai. Sirip aluminium lama rapuh dan gegelung yang telah menipis akibat bahan kimia tidak dineutralkan selama bertahun-tahun boleh gagal semasa dikendalikan. Itulah salah satu sebab kami memeriksa dan menguji tekanan sebelum menyebut harga overhaul, bukan selepas.",
    },
    {
      question: "Jika overhaul lebih baik, kenapa tidak buat setiap kali?",
      answer:
        "Kerana kosnya dua hingga tiga kali cucian dan gegelung perlu dikeluarkan. Pada unit yang bersih itu wang dan risiko tanpa faedah. Overhaul berbaloi apabila cucian tidak lagi bertahan.",
    },
    {
      question: "Bolehkah unit dicuci dan di-overhaul dalam lawatan sama?",
      answer:
        "Boleh, tetapi tanya apa yang ditambah oleh yang kedua. Jika gegelung memang dikeluarkan, cucian berada di dalam overhaul, dan dua baris pada satu invois patut dijelaskan, bukan diandaikan.",
    },
  ],
  zh: [
    {
      question: "大修比清洗多花多久？",
      answer: "一台壁挂机两到三个小时，清洗大约一小时，因为室内机要下墙、盘管要取出机壳、部件分开洗。若有人声称四十分钟做完一次完整大修，请问他到底拆了什么。",
    },
    {
      question: "大修含新冷媒吗？",
      answer: "含的是把原来的冷媒回收、洗干净后再装回去，以及之前的一次检漏。不含因为漏掉而免费补的那部分 —— 那是单独一项；而且如果漏没先修，补进去的冷媒怎么都是浪费。",
    },
    {
      question: "大修会弄坏旧盘管吗？",
      answer: "手法粗就会。老旧铝翅片变脆，被多年未中和的药水吃薄的盘管，在搬动时确实可能坏掉。这也是我们先检查、先做压力测试、再报大修价的原因。",
    },
    {
      question: "既然大修更彻底，为什么不每次都做？",
      answer:
        "因为费用是清洗的两到三倍，而且要把翅片拆出来。干净的机器上，那是白花的钱和白担的风险。清洗撑不住的时候，大修才值。",
    },
    {
      question: "可以在同一次上门里既清洗又大修吗？",
      answer:
        "可以，但要问第二项到底加了什么。翅片既然要拆，清洗就已经含在大修里；一张单上收两笔，应该被解释，而不是被默认。",
    },
  ],
},
};

export default post;
