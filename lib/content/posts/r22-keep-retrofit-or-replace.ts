import type { BlogPost } from "@/lib/content/types";

/**
 * The R22 decision, which is not "which gas" but "keep, retrofit or replace".
 * Every number here is one of our own approved rows; the unit itself is quoted
 * separately and is deliberately not guessed at.
 */
const post: BlogPost = {
  slug: "r22-keep-retrofit-or-replace",
  categoryKey: "technical",
  category: { en: "How it works", ms: "Cara ia berfungsi", zh: "原理与维修" },
  title: {
    en: "An R22 aircond in 2026: keep it, retrofit it, or replace it",
    ms: "Aircond R22 pada 2026: kekalkan, tukar gas, atau ganti",
    zh: "2026 年还在用 R22 的空调：留、换冷媒，还是换机",
  },
  excerpt: {
    en: "R22 units are still cooling Malaysian bedrooms. Keeping one is often the cheapest honest answer — a retrofit is a workshop job, not a top-up, and the arithmetic for replacing it starts with the repair quote.",
    ms: "Unit R22 masih menyejukkan bilik tidur di Malaysia. Mengekalkannya selalunya jawapan paling jujur dan paling murah — tukar gas ialah kerja bengkel, bukan tambah gas, dan kiraan untuk menggantinya bermula dengan sebut harga pembaikan.",
    zh: "马来西亚还有不少 R22 老机在吹冷气。留着它，往往是最诚实也最便宜的选择 —— 换冷媒是车间工程，不是补气；要不要换机，从维修报价开始算。",
  },
  differentiator: {
    en: "R32 versus R410A is a question about a machine you are buying. This is a question about a machine you already own and have to decide on: what R22 does to the repair calculus, why a retrofit is not a top-up, and the point at which the money stops making sense.",
    ms: "R32 lawan R410A ialah soalan tentang mesin yang anda mahu beli. Ini soalan tentang mesin yang anda sudah miliki dan perlu putuskan: apa R22 lakukan kepada kiraan pembaikan, mengapa tukar gas bukan tambah gas, dan bila wang itu berhenti masuk akal.",
    zh: "R32 对 R410A，讲的是您要买的机器。这一篇讲的是您手上已经在用的机器：R22 怎么改变维修这笔账、为什么换冷媒不等于补气，以及钱从哪里开始不值。",
  },
  date: "2026-11-30",
  pricesChecked: "2026-11-30",
  readingMinutes: 5,
  image: {
    src: "/blog/r22-keep-retrofit-or-replace.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "An older outdoor unit with faded paint and rust at the base, a manifold gauge connected to its service port by a technician's hand",
      ms: "Unit luar lama dengan cat pudar dan karat di pangkalannya, tolok manifold disambungkan ke port servis oleh tangan juruteknik",
      zh: "一台漆面褪色、底部生锈的老室外机，技师的手把歧管表接到检修口",
    },
  },
  body: {
    en: [
      {
        heading: "What R22 means on a nameplate today",
        paragraphs: [
          "R22 has not been used in new domestic air-conditioning equipment for years, so a unit that still runs on it is old — usually fifteen years or more. That age is the real subject of this article, not the gas. A fifteen-year-old machine has a fifteen-year-old compressor, a fifteen-year-old coil and a control board that was designed when nobody expected it to still be running in 2026.",
          "What has not changed is that R22 still cools, still holds pressure when the circuit is sound, and is still available for top-ups at RM 2.50 per PSI on our list — the cheapest of the three refrigerants we carry. So the question is rarely \"is R22 bad\". It is \"what is the cheapest way to keep this room cool for the next few years\".",
          "There are three honest answers, and they are not equally available to every unit. Which one applies depends on two things you can establish in an hour: whether the system holds pressure, and whether the fault is in an accessible pipe or inside the sealed machine.",
        ],
      },
      {
        heading: "Keep it — the case nobody argues for",
        paragraphs: [
          "If the unit cools well, holds its pressure through a leak test and the coil is not rotten, keeping it is the cheapest correct answer. A normal service on our list is RM 120 for a 1.0–1.5 HP wall unit, RM 140 for 2.0–2.5 HP and RM 170 for 3.0–3.5 HP; a chemical wash is RM 160, RM 210 and RM 250. That is the whole cost of another year of cooling.",
          "The condition is the leak test. A unit that needs a top-up every few months is not \"a bit low on gas\", it is a system with an open leak, and the refill is the symptom. Our leak detection is RM 120 per job, and knowing where the gas is going is what decides between keeping and replacing. A leak in an accessible copper run is a repair: minor copper leak repair is RM 180, major is RM 300. A leak inside the evaporator coil or the compressor circuit is a different conversation.",
          "This is also the option that suits an older unit in a room that is rarely used, or in a property being rented out where the next tenant may replace the machine anyway. Replacing a working unit because the gas is old is spending money to solve a problem the customer does not have.",
        ],
        bullets: [
          "Leak test first: RM 120 per job, and it is what makes every later decision honest.",
          "Repair an accessible copper leak: RM 180 minor, RM 300 major, plus the gas.",
          "A unit that cools and holds pressure needs servicing, not replacing.",
        ],
      },
      {
        heading: "Retrofit — what it actually involves",
        paragraphs: [
          "A retrofit means removing the R22, dealing with the oil, and charging the system with a replacement refrigerant the compressor was not built around. R22 systems circulate mineral oil; the HFC replacements that are used for retrofits do not carry that oil the way R22 does, so the oil has to be addressed as part of the job — drained, flushed or substituted according to the refrigerant and the manufacturer's instruction.",
          "That is why a retrofit is a workshop-grade job and not something done in twenty minutes on a balcony. It means full recovery of the old gas, a leak test and repair, a new filter drier, a deep vacuum, and a charge measured by weight. It also means accepting that the capacity and the pressures will not be exactly what the nameplate says, because the machine is now running a refrigerant it was not designed for.",
          "Done properly, a retrofit makes sense on a system that is otherwise sound — a unit with a leaking pipe that has already been repaired, where the customer wants to keep using the machine for several more years and the R22 supply in the area is a concern. Done cheaply — old gas partly recovered, no drier, charge by gauge — it makes a machine that is already old into a machine that fails twice.",
          "What we will not do is present a retrofit as a way to get \"modern gas\" performance. It does not raise the capacity, and it does not lower the electricity bill. The cooling you get after a retrofit is the cooling the machine was always capable of, once the leak is gone.",
        ],
      },
      {
        heading: "Replace — when the arithmetic turns",
        paragraphs: [
          "The moment to replace is when the money spent on the old machine stops buying cooling. In practice that is one of these: a leak inside the evaporator coil or the sealed circuit, repeated compressor trouble, a board that can no longer be sourced, or a repair quote that is a large fraction of what a new unit plus installation would cost.",
          "Our installation rows are published — RM 360 for a 1.0–1.5 HP wall unit, RM 420 for 2.0–2.5 HP, RM 460 for 3.0–3.5 HP — so the labour half of a replacement is knowable before you decide. The unit itself is quoted separately and in writing, because prices move and a guess would be worse than a quotation.",
          "Two things are worth putting on the same page before deciding. First, a new unit will be R32, and the piping question matters: if the existing pipework is sound and the right size, it can often be reused, and if it is not, re-piping changes the job. Second, the electricity argument is weaker than it sounds — a fifteen-year-old non-inverter unit does use more than a modern inverter for the same cooling, but the saving is spread over years, and it should not be the reason alone to replace a machine that still works.",
        ],
        table: {
          head: ["Your situation", "Keep and service", "Retrofit", "Replace"],
          rows: [
            ["Cools well, holds pressure", "Correct — RM 120–RM 170 per service", "Not needed", "Not needed"],
            ["Accessible copper leak", "Repair RM 180–RM 300, then recharge", "Only after the leak is fixed", "Consider if the unit is otherwise worn"],
            ["Leak inside the coil or sealed circuit", "Not worth it", "No — the leak is still there", "Yes"],
            ["R22 top-up price on our list", "From RM 2.50 per PSI", "Not applicable", "Not applicable"],
            ["Leak detection", "RM 120 per job", "RM 120 per job, before any gas", "—"],
            ["Installation labour on our list", "—", "—", "RM 360 / RM 420 / RM 460 by band"],
            ["Room rarely used", "Keep it", "Rarely worth it", "Only if it fails"],
          ],
        },
      },
      {
        heading: "How to decide in ten minutes",
        paragraphs: [
          "Ask for a leak test before any gas goes in. That single result splits the decision in two: no leak means the machine is sound and the question is only whether you like it; a leak means you now know where it is, and whether it is in a pipe (repairable) or in the coil (not worth repairing on a fifteen-year-old unit).",
          "Then ask for two numbers in writing: the repair cost including the gas, and the cost of a new unit plus installation at your band. Compare the repair against the replacement, not against zero. A RM 300 repair on a machine that then runs for three more years is cheaper than a replacement; the same repair on a machine that fails again in four months is the most expensive option on the table.",
          "Finally, ask what happens to the pipes. A replacement that reuses sound existing pipework is a smaller job than one that does not, and the answer depends on the pipe size and condition, not on the age of the indoor unit. Any quotation that does not mention the pipework has not finished being written.",
        ],
      },
    ],
    ms: [
      {
        heading: "Apa maksud R22 pada plat nama hari ini",
        paragraphs: [
          "R22 tidak lagi digunakan dalam peralatan penghawa dingin domestik baharu sejak bertahun-tahun, jadi unit yang masih berjalan dengannya sudah tua — biasanya lima belas tahun atau lebih. Usia itulah subjek sebenar artikel ini, bukan gasnya. Mesin lima belas tahun mempunyai kompresor lima belas tahun, gegelung lima belas tahun, dan papan litar yang direka ketika tiada siapa menjangka ia masih berjalan pada 2026.",
          "Yang tidak berubah ialah R22 masih menyejukkan, masih menahan tekanan apabila litar baik, dan masih ada untuk tambah gas pada RM 2.50 setiap PSI dalam senarai kami — paling murah antara tiga gas yang kami bawa. Jadi soalannya jarang \"adakah R22 buruk\". Ia ialah \"apakah cara paling murah untuk memastikan bilik ini sejuk untuk beberapa tahun akan datang\".",
          "Ada tiga jawapan jujur, dan tidak semuanya tersedia untuk setiap unit. Yang mana terpakai bergantung pada dua perkara yang boleh dipastikan dalam sejam: sama ada sistem menahan tekanan, dan sama ada kerosakan itu pada paip yang mudah dicapai atau di dalam mesin tertutup.",
        ],
      },
      {
        heading: "Kekalkan — pilihan yang tiada siapa hujahkan",
        paragraphs: [
          "Jika unit menyejukkan dengan baik, menahan tekanan melalui ujian kebocoran dan gegelungnya tidak reput, mengekalkannya ialah jawapan betul yang paling murah. Servis biasa dalam senarai kami RM 120 untuk unit dinding 1.0–1.5 HP, RM 140 untuk 2.0–2.5 HP dan RM 170 untuk 3.0–3.5 HP; cuci kimia RM 160, RM 210 dan RM 250. Itulah keseluruhan kos setahun penyejukan lagi.",
          "Syaratnya ialah ujian kebocoran. Unit yang perlu tambah gas setiap beberapa bulan bukan \"kurang sedikit gas\", ia sistem dengan kebocoran terbuka, dan pengisian semula itu ialah gejalanya. Pengesanan kebocoran kami RM 120 setiap kerja, dan mengetahui ke mana gas pergi ialah yang menentukan antara kekal dan ganti. Kebocoran pada laluan tembaga yang mudah dicapai ialah pembaikan: pembaikan bocor tembaga kecil RM 180, besar RM 300. Kebocoran di dalam gegelung penyejat atau litar kompresor ialah perbualan lain.",
          "Ini juga pilihan yang sesuai untuk unit lama di bilik yang jarang digunakan, atau di hartanah yang disewakan di mana penyewa seterusnya mungkin menggantikan mesin itu juga. Menggantikan unit yang berfungsi kerana gasnya sudah lama ialah membelanjakan wang untuk menyelesaikan masalah yang pelanggan tidak ada.",
        ],
        bullets: [
          "Ujian kebocoran dahulu: RM 120 setiap kerja, dan itulah yang menjadikan setiap keputusan kemudian jujur.",
          "Baiki kebocoran tembaga yang mudah dicapai: RM 180 kecil, RM 300 besar, ditambah gas.",
          "Unit yang menyejukkan dan menahan tekanan perlu diservis, bukan diganti.",
        ],
      },
      {
        heading: "Tukar gas — apa sebenarnya terlibat",
        paragraphs: [
          "Tukar gas bermaksud mengeluarkan R22, mengendalikan minyaknya, dan mengisi sistem dengan gas pengganti yang kompresornya tidak dibina untuknya. Sistem R22 mengedarkan minyak mineral; pengganti HFC yang digunakan untuk retrofit tidak membawa minyak itu seperti R22, jadi minyaknya mesti diuruskan sebagai sebahagian daripada kerja — disalirkan, dibersihkan atau diganti mengikut gas dan arahan pengeluar.",
          "Sebab itu tukar gas ialah kerja bertaraf bengkel dan bukan sesuatu yang dibuat dalam dua puluh minit di balkoni. Ia bermakna pemulihan penuh gas lama, ujian kebocoran dan pembaikan, penapis pengering baharu, vakum dalam, dan cas yang diukur mengikut berat. Ia juga bermakna menerima bahawa kapasiti dan tekanan tidak akan sama tepat dengan plat nama, kerana mesin itu kini berjalan dengan gas yang ia tidak direka untuknya.",
          "Jika dibuat dengan betul, tukar gas masuk akal pada sistem yang selain itu baik — unit dengan paip bocor yang sudah dibaiki, di mana pelanggan mahu terus menggunakan mesin itu beberapa tahun lagi dan bekalan R22 di kawasan itu menjadi kebimbangan. Jika dibuat murah — gas lama dipulihkan separuh, tiada pengering, cas mengikut tolok — ia menjadikan mesin yang sudah tua itu mesin yang gagal dua kali.",
          "Apa yang kami tidak akan lakukan ialah membentangkan tukar gas sebagai cara mendapat prestasi \"gas moden\". Ia tidak menaikkan kapasiti, dan ia tidak menurunkan bil elektrik. Penyejukan yang anda dapat selepas tukar gas ialah penyejukan yang mesin itu memang mampu, setelah kebocorannya hilang.",
        ],
      },
      {
        heading: "Ganti — bila kiraannya berubah",
        paragraphs: [
          "Masa untuk mengganti ialah apabila wang yang dibelanjakan pada mesin lama berhenti membeli penyejukan. Dalam praktiknya salah satu daripada ini: kebocoran di dalam gegelung penyejat atau litar tertutup, masalah kompresor berulang, papan yang tiada lagi sumbernya, atau sebut harga pembaikan yang merupakan pecahan besar daripada kos unit baharu serta pemasangan.",
          "Baris pemasangan kami diterbitkan — RM 360 untuk unit dinding 1.0–1.5 HP, RM 420 untuk 2.0–2.5 HP, RM 460 untuk 3.0–3.5 HP — jadi separuh kos buruh penggantian sudah diketahui sebelum anda memutuskan. Unitnya sendiri disebut berasingan dan secara bertulis, kerana harga bergerak dan tekaan lebih buruk daripada sebut harga.",
          "Dua perkara patut diletakkan pada halaman yang sama sebelum memutuskan. Pertama, unit baharu akan menggunakan R32, dan persoalan paip penting: jika paip sedia ada baik dan bersaiz betul, ia selalunya boleh digunakan semula; jika tidak, pemasangan paip baharu mengubah kerja itu. Kedua, hujah elektrik lebih lemah daripada bunyinya — unit bukan inverter lima belas tahun memang menggunakan lebih daripada inverter moden untuk penyejukan yang sama, tetapi penjimatan itu tersebar bertahun-tahun, dan ia tidak sepatutnya menjadi satu-satunya sebab mengganti mesin yang masih berfungsi.",
        ],
        table: {
          head: ["Keadaan anda", "Kekal dan servis", "Tukar gas", "Ganti"],
          rows: [
            ["Menyejukkan baik, menahan tekanan", "Betul — RM 120–RM 170 setiap servis", "Tidak perlu", "Tidak perlu"],
            ["Kebocoran tembaga yang mudah dicapai", "Baiki RM 180–RM 300, kemudian isi semula", "Hanya selepas kebocoran dibaiki", "Pertimbang jika unit sudah uzur"],
            ["Kebocoran dalam gegelung atau litar tertutup", "Tidak berbaloi", "Tidak — kebocoran masih ada", "Ya"],
            ["Harga tambah R22 dalam senarai kami", "Dari RM 2.50 setiap PSI", "Tidak berkenaan", "Tidak berkenaan"],
            ["Pengesanan kebocoran", "RM 120 setiap kerja", "RM 120 setiap kerja, sebelum sebarang gas", "—"],
            ["Buruh pemasangan dalam senarai kami", "—", "—", "RM 360 / RM 420 / RM 460 mengikut julat"],
            ["Bilik jarang digunakan", "Kekalkan", "Jarang berbaloi", "Hanya jika ia gagal"],
          ],
        },
      },
      {
        heading: "Cara memutuskan dalam sepuluh minit",
        paragraphs: [
          "Minta ujian kebocoran sebelum sebarang gas masuk. Keputusan tunggal itu membahagikan keputusan kepada dua: tiada kebocoran bermakna mesin itu baik dan soalannya hanya sama ada anda sukakannya; ada kebocoran bermakna anda kini tahu di mana, dan sama ada ia pada paip (boleh dibaiki) atau dalam gegelung (tidak berbaloi dibaiki pada unit lima belas tahun).",
          "Kemudian minta dua angka secara bertulis: kos pembaikan termasuk gas, dan kos unit baharu serta pemasangan pada julat anda. Bandingkan pembaikan dengan penggantian, bukan dengan sifar. Pembaikan RM 300 pada mesin yang kemudian berjalan tiga tahun lagi lebih murah daripada penggantian; pembaikan yang sama pada mesin yang gagal lagi dalam empat bulan ialah pilihan paling mahal di meja.",
          "Akhir sekali, tanya apa yang berlaku kepada paip. Penggantian yang menggunakan semula paip sedia ada yang baik ialah kerja lebih kecil daripada yang tidak, dan jawapannya bergantung pada saiz serta keadaan paip, bukan usia unit dalam. Sebut harga yang tidak menyebut paip belum selesai ditulis.",
        ],
      },
    ],
    zh: [
      {
        heading: "今天铭牌上的 R22 意味着什么",
        paragraphs: [
          "R22 已经有很多年不出现在新的家用空调设备里，所以还在用它运行的机器一定老 —— 通常十五年以上。这篇文章真正讲的是这个年龄，不是那种气。十五年的机器，压缩机是十五年的、盘管是十五年的，控制板还是当年设计时没人想过 2026 年还在跑的那块。",
          "没变的是：R22 还能制冷，管路完好时还能保住压力，而且在我们价目表上补气每 PSI 从 RM 2.50 起 —— 我们备的三种冷媒里最便宜。所以问题很少是「R22 好不好」，而是「让这个房间再凉几年，最便宜的办法是哪一种」。",
          "诚实的答案有三个，但不是每台机器都三个都能选。选哪一个，取决于一小时内能查清的两件事：系统保不保得住压力，以及故障是在够得到的管子上，还是在封死的机器里面。",
        ],
      },
      {
        heading: "留着 —— 没人替它说话的那个选择",
        paragraphs: [
          "如果机器制冷好、查漏时保得住压力、盘管没有烂，留着它是最便宜也最正确的答案。我们价目表上的普通保养：壁挂 1.0–1.5 HP RM 120、2.0–2.5 HP RM 140、3.0–3.5 HP RM 170；化学清洗 RM 160、RM 210、RM 250。再凉一年的全部成本就是这个。",
          "条件是那份查漏报告。每隔几个月就要补一次气的机器，不是「气有点少」，而是一个有开口漏点的系统，加气只是症状。我们的查漏是每个工程 RM 120，知道气漏去哪里，才是决定「留还是换」的东西。漏在够得到的铜管上，就是维修：小铜管漏修 RM 180，大漏修 RM 300。漏在蒸发器盘管里或压缩机回路上，是另一场对话。",
          "这也是适合「很少开的房间」里的老机、或者准备出租、下一个租客说不定自己换机的房子的选择。因为气旧就去换一台还在工作的机器，是花钱解决客人没有的问题。",
        ],
        bullets: [
          "先查漏：每个工程 RM 120，后面每一个决定都靠它才诚实。",
          "够得到的铜管漏就修：小 RM 180、大 RM 300，再加冷媒。",
          "能制冷、保得住压力的机器，需要保养，不需要换。",
        ],
      },
      {
        heading: "换冷媒 —— 实际要做什么",
        paragraphs: [
          "换冷媒的意思是：把 R22 抽出来、处理油、再充进一种压缩机本来不是为它设计的替代冷媒。R22 系统里循环的是矿物油；用于替代的 HFC 冷媒不像 R22 那样带着这种油走，所以油必须作为工程的一部分来处理 —— 按冷媒种类和厂家说明放掉、冲洗或替换。",
          "这就是为什么换冷媒是车间级别的活，不是阳台上二十分钟的事。它意味着旧气全部回收、查漏并修好、换新的干燥过滤器、深度抽真空、按重量充注。它也意味着接受能力与压力不会再跟铭牌一模一样，因为机器现在跑的不是它设计时的那种气。",
          "做得对，换冷媒适合本来状况就好的系统 —— 管子漏过但已经修好、客人想再用几年、而这一带的 R22 供应让人不放心。做得便宜 —— 旧气只抽一半、不换过滤器、看表估着充 —— 就是把一台本来就老的机器，变成一台要坏两次的机器。",
          "我们不会把换冷媒说成「用上现代冷媒的性能」。它不提升能力，也不降低电费。换完之后得到的冷气，是这台机器本来就能给的分量，只是漏点不再吃了它。",
        ],
      },
      {
        heading: "换机 —— 账从哪里开始反过来",
        paragraphs: [
          "该换机的时刻，是花在老机上的钱不再买到冷气的时候。实际情况通常是其中一种：漏在蒸发器盘管或封闭回路里、压缩机反复出问题、控制板再也找不到货，或者维修报价占了一台新机加安装的很大一部分。",
          "我们的安装行是公开的 —— 壁挂 1.0–1.5 HP RM 360、2.0–2.5 HP RM 420、3.0–3.5 HP RM 460 —— 所以换机里「工钱」那一半，在下决定之前就能知道。机器本身另外书面报价，因为价格会动，猜一个数比给一份报价更糟。",
          "下决定前，有两件事要放在同一页上看。第一，新机一定是 R32，管路的问题很要紧：现有管子如果状况好、管径对，常常可以沿用；不对的话，重新布管会改变整个工程的量。第二，省电这个理由比听起来弱 —— 十五年的定频机，同样的制冷确实比现代变频费电，但省下来的钱摊在好几年里，不该成为换掉一台还能用的机器的唯一理由。",
        ],
        table: {
          head: ["您的情况", "留着保养", "换冷媒", "换机"],
          rows: [
            ["制冷好、保得住压力", "对 —— 每次保养 RM 120–RM 170", "不需要", "不需要"],
            ["够得到的铜管漏", "修 RM 180–RM 300，再充注", "只在漏修好之后", "机器已老就考虑"],
            ["漏在盘管或封闭回路里", "不值", "不行 —— 漏还在", "换"],
            ["我们价目表的 R22 补气价", "每 PSI 从 RM 2.50 起", "不适用", "不适用"],
            ["查漏", "每个工程 RM 120", "每个工程 RM 120，在任何冷媒之前", "—"],
            ["我们价目表上的安装工钱", "—", "—", "按档 RM 360 / RM 420 / RM 460"],
            ["房间极少开", "留着", "很少值得", "只在它坏了的时候"],
          ],
        },
      },
      {
        heading: "十分钟内怎么决定",
        paragraphs: [
          "在任何冷媒进去之前，先要查漏。这一个结果把决定分成两半：没漏，说明机器是好的，问题只剩您喜不喜欢它；有漏，您就终于知道漏在哪里，也知道了它是在管子上（能修）还是在盘管里（十五年的机器不值得修）。",
          "然后要两个书面数字：含冷媒的维修费，以及您那个档位的新机加安装费。拿维修费跟换机比，不要跟零比。RM 300 的维修换来再跑三年，比换机便宜；同样的维修四个月后又坏，就是桌上最贵的选择。",
          "最后问管子怎么办。沿用状况良好的旧管，是一件更小的工程；答案取决于管径和状况，不是室内机的年龄。任何一份没提到管路的报价，都还没写完。",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "Can you just put R32 into an R22 unit?",
        answer: "No. Different refrigerant, different oil behaviour and different pressures. A system charged with a refrigerant it was not built for loses capacity and reliability, and the correct fix afterwards costs more than the machine is worth. R22 units run on R22 until they are retrofitted properly or replaced.",
      },
      {
        question: "Is R22 banned in Malaysia?",
        answer: "R22 is being phased out globally under the Montreal Protocol, which is why no new domestic equipment uses it here. That is a reason not to buy new R22 equipment. It is not a reason to throw away a working unit — existing machines continue to be serviced, and the gas remains available for them.",
      },
      {
        question: "Will a retrofit make my aircond colder?",
        answer: "No. Cooling comes from the capacity of the machine and the condition of the coil, not from the refrigerant's age. A retrofit restores the unit to what it could always do, once the leak is fixed. If the unit was weak because the coil was blocked, a retrofit will not change that — a chemical wash will.",
      },
      {
        question: "How do I know whether my unit is R22?",
        answer: "Read the plate near the outdoor unit's service valves. As a rule of thumb, a unit older than about fifteen years is usually R22, one from roughly 2006 to 2018 is usually R410A, and one from about 2018 onwards is R32 — but the plate is the authority, not the age.",
      },
      {
        question: "Is it worth repairing a fifteen-year-old unit?",
        answer: "It depends on where the fault is. A leak in an accessible copper run — RM 180 to RM 300 plus gas — is usually worth repairing. A leak inside the evaporator coil, a failing compressor, or a board that cannot be sourced is usually not. Ask for the leak test first; the answer decides the rest.",
      },
    ],
    ms: [
      {
        question: "Bolehkah R32 dimasukkan terus ke dalam unit R22?",
        answer: "Tidak. Gas berbeza, kelakuan minyak berbeza dan tekanan berbeza. Sistem yang diisi dengan gas yang ia tidak dibina untuknya kehilangan kapasiti dan kebolehpercayaan, dan pembaikan betul selepas itu lebih mahal daripada nilai mesin itu. Unit R22 berjalan dengan R22 sehingga ia ditukar gas dengan betul atau diganti.",
      },
      {
        question: "Adakah R22 diharamkan di Malaysia?",
        answer: "R22 sedang dihapuskan secara global di bawah Protokol Montreal, sebab itu tiada peralatan domestik baharu menggunakannya di sini. Itu sebab untuk tidak membeli peralatan R22 baharu. Ia bukan sebab untuk membuang unit yang berfungsi — mesin sedia ada terus diservis, dan gasnya masih ada untuk mereka.",
      },
      {
        question: "Adakah tukar gas akan menjadikan aircond saya lebih sejuk?",
        answer: "Tidak. Penyejukan datang daripada kapasiti mesin dan keadaan gegelung, bukan usia gas. Tukar gas mengembalikan unit kepada apa yang ia memang mampu, setelah kebocoran dibaiki. Jika unit lemah kerana gegelung tersumbat, tukar gas tidak mengubahnya — cuci kimia yang mengubahnya.",
      },
      {
        question: "Bagaimana saya tahu unit saya R22?",
        answer: "Baca plat berhampiran injap servis unit luar. Sebagai panduan, unit lebih tua daripada kira-kira lima belas tahun biasanya R22, yang dari sekitar 2006 hingga 2018 biasanya R410A, dan yang sekitar 2018 ke atas ialah R32 — tetapi plat itu rujukannya, bukan usia.",
      },
      {
        question: "Adakah berbaloi membaiki unit lima belas tahun?",
        answer: "Bergantung pada di mana kerosakannya. Kebocoran pada laluan tembaga yang mudah dicapai — RM 180 hingga RM 300 ditambah gas — biasanya berbaloi dibaiki. Kebocoran di dalam gegelung penyejat, kompresor yang hampir gagal, atau papan yang tiada sumbernya biasanya tidak. Minta ujian kebocoran dahulu; jawapannya menentukan selebihnya.",
      },
    ],
    zh: [
      {
        question: "可以直接把 R32 打进 R22 的机器吗？",
        answer: "不行。冷媒不同、油的行为不同、压力也不同。充进它不是为之设计的冷媒，系统会失去能力和可靠性，而事后的正确修法比这台机器还值钱。R22 机器就用 R22，直到它被正确换冷媒或者换掉。",
      },
      {
        question: "马来西亚禁用 R22 了吗？",
        answer: "R22 正在《蒙特利尔议定书》下全球淘汰，所以本地不再有新的家用设备用它。这是不要买新的 R22 设备的理由，不是把还能用的机器丢掉的理由 —— 现有的机器继续保养，气仍然供得上。",
      },
      {
        question: "换了冷媒，空调会更冷吗？",
        answer: "不会。冷气来自机器的能力和盘管的状况，不是冷媒的年纪。漏修好之后，换冷媒只是让机器回到它本来就能给的分量。如果机器弱是因为盘管堵了，换冷媒改变不了 —— 化学清洗才能。",
      },
      {
        question: "怎么知道我的机器是不是 R22？",
        answer: "看室外机检修阀旁边那块铭牌。大致来说，超过大约十五年的多为 R22，2006 到 2018 年之间的多为 R410A，2018 年之后的多为 R32 —— 但算数的是铭牌，不是年龄。",
      },
      {
        question: "十五年的机器还值得修吗？",
        answer: "看坏在哪里。够得到的铜管漏 —— RM 180 到 RM 300 再加冷媒 —— 一般值得修。漏在蒸发器盘管里、压缩机快不行了、或者板子找不到货，一般不值得。先要查漏；答案决定后面所有的事。",
      },
    ],
  },
  related: {
    services: ["gasTopUp", "repair", "chemicalWash"],
    problems: ["gasLeak", "wrongGas", "frequentGasTopUp", "notCooling"],
    posts: ["r32-vs-r410a", "aircond-repair-or-replace"],
  },
};

export default post;
