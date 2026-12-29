import type { BlogPost } from "@/lib/content/types";

/**
 * A refrigerant comparison for the person paying the bill, not for the trade.
 * The only numbers used are ones printed on a nameplate or on our own approved
 * price list; the rest is what changes on site when the gas changes.
 */
const post: BlogPost = {
  slug: "r32-vs-r410a",
  categoryKey: "technical",
  category: { en: "How it works", ms: "Cara ia berfungsi", zh: "原理与维修" },
  title: {
    en: "R32 or R410A? What the nameplate decides, and why mixing them ruins the unit",
    ms: "R32 atau R410A? Apa yang plat nama tentukan, dan mengapa mencampurnya merosakkan unit",
    zh: "R32 还是 R410A？铭牌决定什么，为什么混用会毁掉机器",
  },
  excerpt: {
    en: "Most units sold here since about 2018 are R32; anything older is usually R410A. The two are never interchangeable — and the top-up price on our list says so.",
    ms: "Kebanyakan unit yang dijual di sini sejak sekitar 2018 ialah R32; yang lebih lama biasanya R410A. Kedua-duanya tidak boleh ditukar ganti — dan harga tambah gas dalam senarai kami menyatakannya.",
    zh: "本地大约 2018 年起卖的机器多是 R32，更早的通常是 R410A。两者永远不能互换 —— 我们价目表上的补气价也写明了这一点。",
  },
  differentiator: {
    en: "The inverter-versus-non-inverter guide is about how a machine modulates. This one is about what is inside the pipes: which refrigerant your unit uses, what changes on site because of it, and why a top-up without a leak test is money spent twice.",
    ms: "Panduan inverter-lawan-bukan-inverter tentang bagaimana mesin mengawal kapasiti. Yang ini tentang apa yang ada dalam paip: gas apa yang digunakan unit anda, apa yang berubah di tapak kerananya, dan mengapa tambah gas tanpa ujian kebocoran ialah wang dibelanjakan dua kali.",
    zh: "变频对定频那篇讲的是机器怎么调节；这一篇讲管子里装的是什么：您的机器用哪种冷媒、因为它现场会有什么不同，以及为什么不做查漏就补气，是同一笔钱花两次。",
  },
  date: "2026-11-30",
  pricesChecked: "2026-11-30",
  readingMinutes: 5,
  image: {
    src: "/blog/r32-vs-r410a.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "An outdoor unit's blank nameplate beside the service valves with manifold gauge hoses connected",
      ms: "Plat nama kosong unit luar di sebelah injap servis dengan hos tolok manifold disambungkan",
      zh: "室外机检修阀旁的空铭牌，接着歧管压力表的软管",
    },
  },
  body: {
    en: [
      {
        heading: "Start at the nameplate, not the brochure",
        paragraphs: [
          "Every outdoor unit states its refrigerant on a plate near the service valves, and that plate is the only authority that matters. In Malaysia, the pattern is straightforward: most units sold from around 2018 onwards are R32, most units from the decade before that are R410A, and anything older than about fifteen years is usually R22.",
          "The two modern refrigerants cool equally well. What differs is the pressure they run at, how they are charged, and what happens to the machine if the wrong one goes in. R32 is a single-component refrigerant; R410A is a blend, which is why it has to be charged as a liquid and why a partially emptied cylinder cannot simply be topped up from.",
        ],
      },
      {
        heading: "What actually happens when they are mixed",
        paragraphs: [
          "A system charged with the wrong refrigerant does not fail dramatically in the first minute. It fails quietly: pressures that do not match the temperature, a compressor working against a charge it was not built for, and cooling that is never right no matter how much gas is added.",
          "The expensive part is what comes after. Once a system has been contaminated, the correct repair is recovery, a leak test, a flush where the oil has been affected, a new filter drier, and a recharge with the right refrigerant — measured by weight, not by watching a gauge. That is a different job from the top-up somebody was originally sold, and it costs accordingly.",
          "This is the reason our price list separates the rows: an R32 top-up is from RM 3 per PSI, an R410A top-up is from RM 3 per PSI, and an R22 top-up is from RM 2.50 per PSI. A technician who quotes you one figure without asking which gas is on the plate is quoting a job they have not identified yet.",
        ],
        bullets: [
          "R32 and R410A are never mixed, and neither is ever topped up with R22.",
          "R410A is a blend: it leaves the cylinder as a liquid, and a vapour charge changes the mixture.",
          "An R22 machine is not 'upgraded' by putting modern gas in it. It is either serviced as R22 or replaced.",
        ],
      },
      {
        heading: "Why the pressure matters on site",
        paragraphs: [
          "R32 runs at a higher pressure than the R22 units it replaced, and that changes the parts of an installation that fail first. On R32 systems the flare connections and the torque on them matter more than pipe length; a flare that was made quickly and tightened by feel is the most common leak point we find, and it leaks slowly enough that nobody notices for a season.",
          "It also changes the safety practice around the machine. R32 is classified as mildly flammable (A2L), which does not make it dangerous in normal use but does mean no open flame near a leaking system, proper ventilation while working, and no brazing on a pipe that has not been purged. A technician who lights a torch next to an un-purged R32 line is not being brave, they are being careless.",
          "For the customer, the practical version of all this is simple: after any installation, ask for the pressure test and the vacuum to be done in front of you, or at least recorded. A system that was never pressure-tested is a system that will need a top-up within a year, and that top-up is the leak telling you it exists.",
        ],
      },
      {
        heading: "What the refrigerant does to running cost",
        paragraphs: [
          "Almost nothing, directly. A watt of cooling costs about the same whether it is made with R32 or R410A — the efficiency of the machine, its sizing for the room, and whether the coil is clean decide the bill. What the refrigerant changes is the environmental cost of the gas itself: the published global warming potential of R32 is roughly a third of R410A's, which is why the industry moved.",
          "That number matters at the point of disposal and after a leak, not at the meter. If your unit is R32 and it has a slow leak, the honest sequence is: find the leak, repair it, pressure-test, then recharge. Topping up an R32 system twice a year is paying for the same gas repeatedly while the real fault stays in the pipe.",
        ],
      },
      {
        heading: "If you are buying a new unit",
        paragraphs: [
          "The unit you buy today will almost certainly be R32, and that is fine — the machines are mature, parts are stocked, and the gas is available everywhere in the Klang Valley. Do not let a seller talk you into an older R410A unit on the grounds that the gas is 'stronger'; it is not stronger, it is a different pressure and a different charge procedure.",
          "If your building has a mixed fleet — an R22 unit from 2008 in one room, R410A from 2014 in another, R32 installed last year — label them. A sticker on the outdoor unit with the refrigerant and the year saves a technician a phone call and saves you a wrong top-up. We do this as standard on fleet work, and it is the cheapest thing on the invoice.",
        ],
        table: {
          head: ["What matters", "R32", "R410A"],
          rows: [
            ["Typical age in Malaysia", "From about 2018 onwards", "About 2006 to 2018"],
            ["What it is", "Single-component refrigerant", "Blend — charged as a liquid"],
            ["Top-up price on our list", "From RM 3 per PSI", "From RM 3 per PSI"],
            ["Most common leak point we find", "Flare connections, if torqued by feel", "Flare connections and aged pipe joints"],
            ["Running cost of the same cooling", "About the same", "About the same"],
            ["Published global warming potential", "Roughly a third of R410A", "The higher of the two"],
          ],
        },
      },
      {
        heading: "The three questions to ask before any gas work",
        paragraphs: [
          "These three questions separate a repair from a repeat visit, on any refrigerant and any brand.",
        ],
        bullets: [
          "Which refrigerant is on the plate, and is that what you are putting in? If the technician has not looked at the nameplate, stop.",
          "Has the system been leak-tested and pressure-tested, and where was the leak? A top-up without a leak test is a subscription, not a repair.",
          "How much is going in, and by what measure? Weight or a pressure reading taken at a known ambient temperature — not 'until it felt cold'.",
        ],
      },
    ],
    ms: [
      {
        heading: "Mula pada plat nama, bukan brosur",
        paragraphs: [
          "Setiap unit luar menyatakan gasnya pada plat berhampiran injap servis, dan plat itulah satu-satunya rujukan yang penting. Di Malaysia coraknya lurus: kebanyakan unit yang dijual sekitar 2018 dan selepasnya ialah R32, kebanyakan unit sedekad sebelumnya ialah R410A, dan apa-apa yang lebih lama daripada kira-kira lima belas tahun biasanya R22.",
          "Kedua-dua gas moden menyejukkan sama baik. Yang berbeza ialah tekanan ia beroperasi, cara ia diisi, dan apa yang berlaku kepada mesin jika yang salah dimasukkan. R32 ialah gas satu komponen; R410A ialah campuran, sebab itu ia mesti diisi sebagai cecair dan sebab itu silinder yang separa kosong tidak boleh hanya ditambah.",
        ],
      },
      {
        heading: "Apa sebenarnya berlaku apabila dicampur",
        paragraphs: [
          "Sistem yang diisi dengan gas salah tidak gagal secara dramatik pada minit pertama. Ia gagal secara senyap: tekanan yang tidak sepadan dengan suhu, kompresor bekerja melawan cas yang ia tidak dibina untuknya, dan penyejukan yang tidak pernah betul walau berapa banyak gas ditambah.",
          "Bahagian mahalnya ialah apa yang menyusul. Sebaik sistem tercemar, pembaikan yang betul ialah pemulihan gas, ujian kebocoran, pembilasan di tempat minyak terjejas, penapis pengering baharu, dan pengisian semula dengan gas yang betul — diukur mengikut berat, bukan dengan melihat tolok. Itu kerja yang berbeza daripada tambah gas yang asalnya dijual, dan kosnya berbeza.",
          "Sebab itu senarai harga kami mengasingkan barisnya: tambah R32 dari RM 3 setiap PSI, tambah R410A dari RM 3 setiap PSI, dan tambah R22 dari RM 2.50 setiap PSI. Juruteknik yang menyebut satu angka tanpa bertanya gas mana pada plat sedang menyebut kerja yang belum dikenal pasti.",
        ],
        bullets: [
          "R32 dan R410A tidak pernah dicampur, dan tidak satu pun pernah ditambah dengan R22.",
          "R410A ialah campuran: ia keluar dari silinder sebagai cecair, dan cas wap mengubah campurannya.",
          "Mesin R22 tidak 'dinaik taraf' dengan memasukkan gas moden. Ia diservis sebagai R22 atau diganti.",
        ],
      },
      {
        heading: "Mengapa tekanan penting di tapak",
        paragraphs: [
          "R32 beroperasi pada tekanan lebih tinggi daripada unit R22 yang digantikannya, dan itu mengubah bahagian pemasangan yang gagal dahulu. Pada sistem R32, sambungan flare dan torknya lebih penting daripada panjang paip; flare yang dibuat tergesa-gesa dan diketatkan dengan rasa ialah titik kebocoran paling biasa kami temui, dan ia bocor cukup perlahan sehingga tiada siapa perasan selama satu musim.",
          "Ia juga mengubah amalan keselamatan di sekeliling mesin. R32 dikelaskan sebagai mudah terbakar sederhana (A2L), yang tidak menjadikannya berbahaya dalam penggunaan biasa tetapi bermakna tiada api terbuka berhampiran sistem yang bocor, pengudaraan yang betul semasa bekerja, dan tiada brazing pada paip yang belum dibersihkan. Juruteknik yang menyalakan obor di sebelah talian R32 yang belum dibersihkan bukan berani, dia cuai.",
          "Bagi pelanggan, versi praktikal semua ini mudah: selepas mana-mana pemasangan, minta ujian tekanan dan vakum dilakukan di depan anda, atau sekurang-kurangnya direkodkan. Sistem yang tidak pernah diuji tekanan ialah sistem yang akan memerlukan tambah gas dalam setahun, dan tambah gas itu ialah kebocoran yang memberitahu anda ia wujud.",
        ],
      },
      {
        heading: "Apa kesan gas terhadap kos penggunaan",
        paragraphs: [
          "Hampir tiada, secara langsung. Satu watt penyejukan berharga lebih kurang sama sama ada ia dihasilkan dengan R32 atau R410A — kecekapan mesin, kesesuaian saiznya dengan bilik, dan sama ada gegelung bersih menentukan bil. Apa yang diubah oleh gas ialah kos alam sekitar gas itu sendiri: potensi pemanasan global yang diterbitkan bagi R32 kira-kira satu pertiga daripada R410A, sebab itu industri beralih.",
          "Angka itu penting pada titik pelupusan dan selepas kebocoran, bukan pada meter. Jika unit anda R32 dan ia bocor perlahan, urutan yang jujur ialah: cari kebocoran, baiki, uji tekanan, kemudian isi semula. Menambah gas pada sistem R32 dua kali setahun ialah membayar gas yang sama berulang-ulang sementara kerosakan sebenar kekal dalam paip.",
        ],
      },
      {
        heading: "Jika anda membeli unit baharu",
        paragraphs: [
          "Unit yang anda beli hari ini hampir pasti R32, dan itu baik — mesinnya matang, alat ganti ada stok, dan gasnya ada di mana-mana di Lembah Klang. Jangan biarkan penjual memujuk anda membeli unit R410A lama atas alasan gasnya 'lebih kuat'; ia bukan lebih kuat, ia tekanan berbeza dan prosedur cas berbeza.",
          "Jika bangunan anda mempunyai armada bercampur — unit R22 dari 2008 di satu bilik, R410A dari 2014 di bilik lain, R32 dipasang tahun lepas — labelkan. Pelekat pada unit luar dengan jenis gas dan tahunnya menjimatkan satu panggilan telefon juruteknik dan menjimatkan tambah gas yang salah. Kami lakukan ini sebagai standard pada kerja armada, dan ia item paling murah dalam invois.",
        ],
        table: {
          head: ["Apa yang penting", "R32", "R410A"],
          rows: [
            ["Usia biasa di Malaysia", "Sejak sekitar 2018", "Sekitar 2006 hingga 2018"],
            ["Apakah ia", "Gas satu komponen", "Campuran — diisi sebagai cecair"],
            ["Harga tambah dalam senarai kami", "Dari RM 3 setiap PSI", "Dari RM 3 setiap PSI"],
            ["Titik bocor paling biasa kami temui", "Sambungan flare, jika diketatkan dengan rasa", "Sambungan flare dan sambungan paip lama"],
            ["Kos penggunaan penyejukan sama", "Hampir sama", "Hampir sama"],
            ["Potensi pemanasan global diterbitkan", "Kira-kira satu pertiga R410A", "Lebih tinggi antara keduanya"],
          ],
        },
      },
      {
        heading: "Tiga soalan sebelum sebarang kerja gas",
        paragraphs: [
          "Tiga soalan ini memisahkan pembaikan daripada lawatan berulang, pada mana-mana gas dan mana-mana jenama.",
        ],
        bullets: [
          "Gas mana pada plat, dan adakah itu yang dimasukkan? Jika juruteknik belum melihat plat nama, berhenti.",
          "Adakah sistem diuji kebocoran dan diuji tekanan, dan di mana kebocorannya? Tambah gas tanpa ujian kebocoran ialah langganan, bukan pembaikan.",
          "Berapa banyak yang dimasukkan, dan dengan ukuran apa? Berat atau bacaan tekanan pada suhu ambien yang diketahui — bukan 'sehingga terasa sejuk'.",
        ],
      },
    ],
    zh: [
      {
        heading: "先看铭牌，不看宣传单",
        paragraphs: [
          "每台室外机在检修阀旁边都有一块铭牌，写明它用哪种冷媒，那块牌是唯一算数的。在马来西亚，规律很直：大约 2018 年起卖的机器多是 R32，之前那十年多是 R410A，超过大约十五年的通常是 R22。",
          "两种现代冷媒制冷效果一样好。不同的是运行压力、充注方式，以及装错之后机器会怎样。R32 是单一成分的冷媒；R410A 是混合物，所以必须按液态充注，也用剩一半的钢瓶不能直接补。",
        ],
      },
      {
        heading: "混用之后到底会发生什么",
        paragraphs: [
          "充错冷媒的系统不会在第一分钟就戏剧性地坏掉。它是安静地坏：压力对不上温度、压缩机顶着它本来不是为它设计的充注量工作，而且不管再加多少气，冷气永远不对。",
          "贵的是后面那一段。系统一旦被污染，正确的修法是回收、查漏、在油受影响的地方冲洗、换新的干燥过滤器，再用对的冷媒按重量重新充注 —— 不是看表估。这跟当初卖给您的「补气」不是同一件工程，价钱也自然不一样。",
          "这也是我们价目表把行分开的原因：R32 补气每 PSI 从 RM 3 起，R410A 也是每 PSI 从 RM 3 起，R22 每 PSI 从 RM 2.50 起。不问铭牌上是什么气就报一个数的技师，报的是一门还没搞清楚的活。",
        ],
        bullets: [
          "R32 与 R410A 从不混用，两者也从不拿 R22 去补。",
          "R410A 是混合物：出瓶时是液态，用气态充注会改掉配比。",
          "R22 的老机不会因为装了现代冷媒就「升级」。它要么按 R22 保养，要么换掉。",
        ],
      },
      {
        heading: "为什么现场压力这么要紧",
        paragraphs: [
          "R32 的运行压力比它替换掉的 R22 机器更高，这就改变了安装里最先失效的部位。R32 系统上，喇叭口的做法和扭力比管路长度更要紧；做得急、凭手感拧紧的喇叭口，是我们找到最常见的漏点，它漏得很慢，一个季节都没人发现。",
          "它也改变了机器周围的安全做法。R32 属于微燃（A2L），日常使用不危险，但意味着漏气系统旁边不能有明火、作业时要通风、没吹扫过的管不能烧焊。在没吹扫的 R32 管旁边点焊枪的技师不是勇敢，是粗心。",
          "对客人来说，这一切的实用版本很简单：安装之后，要求当着您的面做保压和抽真空，或者至少记录在案。没做过保压的系统，一年内一定需要补气，而那次补气就是漏点在告诉您它存在。",
        ],
      },
      {
        heading: "冷媒对电费的影响",
        paragraphs: [
          "直接影响几乎没有。同样一瓦的制冷量，用 R32 还是 R410A 差不多 —— 决定电费的是机器效率、配得对不对，以及盘管干不干净。冷媒改变的是气体本身的环境代价：R32 公布的地球暖化潜势大约是 R410A 的三分之一，这也是整个行业转过去的原因。",
          "那个数字在报废时和漏气之后要紧，不在电表上。如果您的机器是 R32 而且慢漏，诚实的顺序是：找漏点、修、保压、再充注。一年给 R32 补两次气，就是同一笔气钱反复付，而真正的毛病还留在管子里。",
        ],
      },
      {
        heading: "如果您正要买新机",
        paragraphs: [
          "今天买的机器几乎一定是 R32，这没问题 —— 机型成熟、零件有货、巴生谷到处有气。别让销售用「那种气更够力」说服您买旧的 R410A 机；它不是更够力，是另一个压力、另一套充注程序。",
          "如果楼里是混合机队 —— 一间房 2008 年的 R22、另一间 2014 年的 R410A、去年装的 R32 —— 请贴标签。室外机上贴一张写明冷媒和年份的贴纸，能替技师省一通电话，也替您省一次充错气。机队工程我们一律这样做，而且是整张单上最便宜的一项。",
        ],
        table: {
          head: ["看重的点", "R32", "R410A"],
          rows: [
            ["在马来西亚的常见年份", "约 2018 年起", "约 2006 至 2018"],
            ["它是什么", "单一成分冷媒", "混合物 —— 按液态充注"],
            ["我们价目表的补气价", "每 PSI 从 RM 3 起", "每 PSI 从 RM 3 起"],
            ["我们最常见的漏点", "凭手感拧紧的喇叭口", "喇叭口与老化管接头"],
            ["同样制冷的运行成本", "差不多", "差不多"],
            ["公布的地球暖化潜势", "约为 R410A 的三分之一", "两者中较高"],
          ],
        },
      },
      {
        heading: "动任何冷媒之前，问这三句",
        paragraphs: [
          "这三句话能把「修好」和「再回访一次」分开，不分冷媒、不分牌子。",
        ],
        bullets: [
          "铭牌上是哪种冷媒，您现在加的是不是这一种？技师没看铭牌，就停下来。",
          "做过查漏和保压吗，漏点在哪里？不做查漏就补气，是订阅，不是维修。",
          "加了多少、用什么量的？按重量，或者在已知环境温度下读压力 —— 不是「加到摸着凉」。",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "Can R32 be topped up into an R410A unit?",
        answer:
          "No. They are different refrigerants at different pressures, and mixing them leaves a system that never cools correctly and cannot be fixed by adding more gas. The repair then becomes recovery, a leak test, a new filter drier and a weighed recharge — several times the cost of the top-up that was avoided.",
      },
      {
        question: "My unit is R22. Can it be converted?",
        answer:
          "Not by simply putting modern gas in it. R22 runs at a different pressure and uses a different oil, so a conversion means changing the oil, the drier and often the seals, on a machine that is usually over fifteen years old. In practice, servicing it as R22 until it fails and replacing it is the honest recommendation — and R22 is being phased out, so its price only goes one way.",
      },
      {
        question: "Why does a gas top-up cost more than I expected?",
        answer:
          "Two reasons. The gas itself is priced per PSI on a published row — from RM 3 per PSI for R32 and R410A, from RM 2.50 for R22 — and a proper job includes a leak test. If a system needs gas, it has a leak somewhere; paying for the gas without finding the leak means paying again next season.",
      },
      {
        question: "Is R32 dangerous?",
        answer:
          "It is classified as mildly flammable (A2L), which is a working-practice classification, not a warning label for the household. In normal use it is safe. What it requires is that nobody brazes or uses an open flame near an un-purged line, and that a leaking system is ventilated while it is worked on.",
      },
      {
        question: "Which refrigerant will my new unit use?",
        answer:
          "Almost certainly R32 — it has been the standard on units sold here since around 2018. Check the nameplate on the outdoor unit when it is installed, note the refrigerant and the year, and keep the commissioning readings; those three pieces of information answer most questions for the next decade.",
      },
    ],
    ms: [
      {
        question: "Bolehkah R32 ditambah ke dalam unit R410A?",
        answer:
          "Tidak. Kedua-duanya gas berbeza pada tekanan berbeza, dan mencampurnya meninggalkan sistem yang tidak pernah menyejuk dengan betul dan tidak boleh dibaiki dengan menambah lebih banyak gas. Pembaikannya kemudian menjadi pemulihan, ujian kebocoran, penapis pengering baharu dan pengisian semula mengikut berat — beberapa kali ganda kos tambah gas yang dielakkan.",
      },
      {
        question: "Unit saya R22. Bolehkah ia ditukar?",
        answer:
          "Bukan dengan hanya memasukkan gas moden. R22 beroperasi pada tekanan berbeza dan menggunakan minyak berbeza, jadi penukaran bermakna menukar minyak, pengering dan selalunya kedap, pada mesin yang biasanya melebihi lima belas tahun. Dalam praktiknya, servis sebagai R22 sehingga ia gagal dan kemudian ganti ialah cadangan yang jujur — dan R22 sedang dihentikan, jadi harganya hanya menuju satu arah.",
      },
      {
        question: "Mengapa tambah gas lebih mahal daripada jangkaan saya?",
        answer:
          "Dua sebab. Gasnya sendiri dihargakan setiap PSI pada baris diterbitkan — dari RM 3 setiap PSI untuk R32 dan R410A, dari RM 2.50 untuk R22 — dan kerja yang betul termasuk ujian kebocoran. Jika sistem perlukan gas, ia ada kebocoran di suatu tempat; membayar gas tanpa mencari kebocoran bermakna membayar lagi musim depan.",
      },
      {
        question: "Adakah R32 berbahaya?",
        answer:
          "Ia dikelaskan sebagai mudah terbakar sederhana (A2L), iaitu klasifikasi amalan kerja, bukan label amaran untuk isi rumah. Dalam penggunaan biasa ia selamat. Yang diperlukan ialah tiada siapa memateri atau menggunakan api terbuka berhampiran talian yang belum dibersihkan, dan sistem yang bocor dikudarakan semasa dikerjakan.",
      },
      {
        question: "Gas apa akan digunakan unit baharu saya?",
        answer:
          "Hampir pasti R32 — ia standard pada unit yang dijual di sini sejak sekitar 2018. Periksa plat nama pada unit luar semasa ia dipasang, catat gas dan tahunnya, dan simpan bacaan pentauliahan; tiga maklumat itu menjawab kebanyakan soalan untuk sedekad akan datang.",
      },
    ],
    zh: [
      {
        question: "R410A 的机器能补 R32 吗？",
        answer:
          "不能。两者是不同的冷媒、不同的压力；混进去之后，系统永远不会正常制冷，再加多少气也救不回来。接下来的维修是回收、查漏、换干燥过滤器、按重量重新充注 —— 比省掉的那次补气贵好几倍。",
      },
      {
        question: "我的机器是 R22，能改吗？",
        answer:
          "不是光灌现代冷媒就叫改。R22 压力不同、用的油也不同，所谓改，要换油、换干燥过滤器、往往还要换密封件，而机器通常已经超过十五年。实务上，诚实的建议是按 R22 保养到它坏、然后换机 —— 而且 R22 正在淘汰，价钱只会往一个方向走。",
      },
      {
        question: "补气为什么比我想的贵？",
        answer:
          "两个原因。气本身按公布价每 PSI 计 —— R32 与 R410A 每 PSI 从 RM 3 起，R22 从 RM 2.50 起 —— 而做得对的活包含查漏。系统需要加气，就说明某处有漏；只付气的钱、不找漏，下一季还要再付一次。",
      },
      {
        question: "R32 危险吗？",
        answer:
          "它属于微燃（A2L），这是作业规范的分类，不是给住户的警告标签。正常使用是安全的。它要求的是：没吹扫过的管旁边不许烧焊、不许有明火；漏气的系统在作业时要通风。",
      },
      {
        question: "我的新机用哪种冷媒？",
        answer:
          "几乎一定是 R32 —— 本地大约 2018 年起就是标准。安装时看一眼室外机铭牌，记下冷媒和年份，把调试读数留着；这三样东西能回答往后十年里的大部分问题。",
      },
    ],
  },
  related: {
    services: ["gasTopUp", "repair", "chemicalWash"],
    problems: ["gasLeak", "wrongGas", "frequentGasTopUp"],
    posts: ["inverter-vs-non-inverter-aircond", "daikin-vs-panasonic", "capacitor-vs-compressor-failure"],
  },
};

export default post;
