import type { BlogPost } from "@/lib/content/types";

/**
 * Comparison, 29 of 30 — replace the compressor or replace the unit.
 *
 * The word "compressor" gets used for three different faults, two of which are
 * cheap. RM 450–800 for the compressor itself only makes sense once the rest of
 * the machine is known to be worth keeping.
 */
const post: BlogPost = {
  slug: "compressor-repair-vs-new-unit",
  categoryKey: "troubleshooting",
  category: { en: "Fault diagnosis", ms: "Diagnosis kerosakan", zh: "故障诊断" },
  title: {
    en: "Compressor repair at RM 450–800, or a new unit? Decide after the capacitor, not before",
    ms: "Baiki kompressor RM 450–800, atau unit baharu? Putuskan selepas kapasitor, bukan sebelum",
    zh: "修压缩机 RM 450–800，还是换新机？先看电容，再决定",
  },
  excerpt: {
    en: "\"The compressor is gone\" is a diagnosis three different faults get called. One of them costs RM 180–230 to fix. What the RM 450–800 line actually buys, and when a ten-year-old machine is no longer worth it.",
    ms: "\"Kompressor dah rosak\" ialah diagnosis yang diberi kepada tiga kerosakan berbeza. Salah satunya berharga RM 180–230 untuk dibaiki. Apa yang baris RM 450–800 sebenarnya beli, dan bila mesin sepuluh tahun tidak lagi berbaloi.",
    zh: "「压缩机坏了」是三种不同故障共用的说法。其中一种修起来只要 RM 180–230。RM 450–800 这一行到底买到什么，以及一台十年的机器什么时候不再值得修。",
  },
  differentiator: {
    en: "A compressor that does not start is usually not a compressor: the capacitor at RM 180–230, the contactor at RM 180–250 and the board are all in front of it. The RM 120 diagnostic is what separates a RM 200 repair from a RM 800 one, and the age of everything else is what decides whether even that is worth it.",
    ms: "Kompressor yang tidak mula selalunya bukan kompressor: kapasitor pada RM 180–230, kontaktor pada RM 180–250 dan papan semuanya di hadapannya. Diagnostik RM 120 yang memisahkan pembaikan RM 200 daripada RM 800, dan usia segala-galanya yang menentukan sama ada itu pun berbaloi.",
    zh: "不启动的压缩机，通常不是压缩机：RM 180–230 的电容、RM 180–250 的接触器、还有电路板，都排在它前面。RM 120 的检查，把一次 RM 200 的修和一次 RM 800 的修分开；而其余部件的年纪，决定连那一次值不值得。",
  },
  date: "2026-11-30",
  pricesChecked: "2026-11-30",
  readingMinutes: 6,
  image: {
    src: "/blog/compressor-repair-vs-new-unit.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "An outdoor air-cond unit opened up on a service ledge with the compressor visible and a multimeter resting on the casing",
      ms: "Unit aircond luar dibuka di birai servis dengan kompressor kelihatan dan multimeter di atas selongsong",
      zh: "维修台上拆开的室外机，能看到压缩机，机壳上放着万用表",
    },
  },
  body: {
    en: [
      {
        heading: "Three faults, one sentence",
        paragraphs: [
          "\"The compressor is gone\" is what a customer is told, and it is what a technician sometimes says before measuring anything. Three different faults produce that sentence, and only one of them is the compressor.",
          "The capacitor is the first. It gives the compressor the phase shift it needs to start, it costs RM 180–230 to replace, and when it fails the compressor hums, trips the breaker, or sits there doing nothing — exactly like a seized compressor.",
          "The contactor or relay is the second: RM 150–250 depending on which, and it fails the same way, by not passing power. The board is the third, at RM 250–1,500 depending on what is wrong with it, and a board that will not energise the compressor output looks identical from the outside.",
          "So the honest order is: capacitor, contactor, board, then the compressor — and the diagnostic visit at RM 120 is the thing that walks that order with a meter rather than a guess.",
        ],
      },
      {
        heading: "How a compressor is actually condemned",
        paragraphs: [
          "Not by sound and not by the fact that the unit is not cooling. A compressor is condemned on measurements: winding resistance across the terminals, insulation to earth, the current it draws when it tries to start, and whether it starts at all when the start circuit is bypassed.",
          "There is also the mechanical case: a compressor that starts, draws normal current and still produces no pressure difference is not an electrical fault at all — it is a valve or an internal failure, and no capacitor will help. That is the one where the RM 450–800 line is the right answer, or the unit is not worth repairing.",
          "What none of this can be decided by is a phone call. We will not tell you the compressor is gone over the phone, because the sentence costs between RM 180 and RM 800 depending on which part is actually at fault.",
        ],
      },
      {
        heading: "What the repair actually costs, and what it does not include",
        paragraphs: [
          "Our list prices a compressor repair at RM 450–800, and that is the work on the compressor itself. It does not include the refrigerant the system will need afterwards, and it does not include anything else found while the system is open.",
          "That matters because a compressor replacement means recovering the charge, replacing the part, pressure-testing, vacuuming and recharging — which is why the honest total on an old system is the compressor line plus gas, and why the number on the invoice is not the number in the row.",
          "If the machine also needs a board (RM 250–1,500), a fan motor (RM 550–1,050) or a coil that has been leaking (RM 180–300 for a minor copper repair, RM 300+ for a major one), the arithmetic stops being about the compressor at all.",
        ],
      },
      {
        heading: "When a new unit is the honest answer",
        paragraphs: [
          "A compressor job is worth doing when the rest of the machine is demonstrably sound: a unit under about eight years old, a coil that holds pressure, a board that works, a drain and blower that are clean, and an outdoor position that can be worked on without a scaffold.",
          "It stops being worth doing when two or more of those are also failing, or when the machine is at the end of its service life and the compressor is simply the first part to reach the end. A ten-year-old split with a failed compressor and a board on its way out is a machine where the next two years are a series of RM 300–1,000 visits.",
          "The replacement is not priced by us — we do not sell the machine — but the installation is: RM 360–460 for a wall unit, RM 420–460 at the larger bands, plus bracket at RM 50 or RM 85 and copper at RM 23–32 a foot. If the old unit is dismantled and taken away, that is a separate line at RM 120–180 for a wall unit.",
        ],
        table: {
          head: ["The symptom", "Most likely part", "Published price", "Verdict"],
          rows: [
            ["Hums and trips the breaker", "Capacitor", "RM 180–230", "Repair — not a compressor"],
            ["No power reaching the compressor", "Contactor or relay", "RM 150–250", "Repair"],
            ["No compressor output from the board", "PCB", "RM 250–650 repair, RM 550–1,500 replace", "Repair or replace the board"],
            ["Starts, draws current, no cooling", "Compressor valves or charge", "Diagnose first, then RM 450–800", "Judgement call on age"],
            ["Compressor dead, everything else sound", "Compressor", "RM 450–800 plus gas", "Repair if under about eight years"],
            ["Compressor dead, board and coil also suspect", "Whole machine", "Repair rows add up past the unit's worth", "Replace"],
            ["Unit over ten years, second major fault in a year", "—", "—", "Replace"],
          ],
        },
      },
      {
        heading: "The four questions we ask before quoting a compressor",
        paragraphs: [
          "How old is the unit, and how many major repairs has it had? One compressor on a seven-year-old unit is a repair. A compressor a year after a board is a machine telling you something.",
          "Does the coil hold pressure? A compressor job on a system with a leaking coil is two jobs, and the second one is the reason the first one will be blamed when it does not cool.",
          "Is the outdoor position workable? A compressor is heavy and the job needs space. A unit on a high ledge with no access changes the labour, and sometimes changes the answer.",
          "Is the rest of the installation sound? If the pipe run is undersized, the drain is a hose over a ledge and the bracket is rusted through, the compressor is not the problem you should be spending on.",
        ],
      },
      {
        heading: "What we will not do",
        paragraphs: [
          "We will not condemn a compressor without measuring it, and we will not take a booking for a compressor repair on the strength of a description over WhatsApp.",
          "We will not replace a capacitor and call it a compressor repair, or the other way round: the invoice names the part that was fitted, and the old part stays with you if you want it.",
          "And we will not tell you a machine is beyond repair to sell you an installation. If the repair is the better money, we say so — and if the machine is genuinely finished, we say that too, with the rows that show why.",
        ],
      },
    ],
    ms: [
      {
        heading: "Tiga kerosakan, satu ayat",
        paragraphs: [
          "\"Kompressor dah rosak\" ialah apa yang diberitahu kepada pelanggan, dan kadangkala apa yang juruteknik katakan sebelum mengukur apa-apa. Tiga kerosakan berbeza menghasilkan ayat itu, dan hanya satu daripadanya kompressor.",
          "Kapasitor yang pertama. Ia memberi kompressor anjakan fasa yang diperlukan untuk mula, ia berharga RM 180–230 untuk diganti, dan apabila ia rosak kompressor berdengung, memutuskan pemutus, atau diam tidak berbuat apa-apa — sama seperti kompressor yang tersekat.",
          "Kontaktor atau relay yang kedua: RM 150–250 bergantung pada yang mana, dan ia rosak dengan cara yang sama, dengan tidak menyalurkan kuasa. Papan yang ketiga, pada RM 250–1,500 bergantung pada apa yang salah dengannya, dan papan yang tidak memberi tenaga kepada keluaran kompressor kelihatan sama dari luar.",
          "Jadi urutan jujurnya ialah: kapasitor, kontaktor, papan, kemudian kompressor — dan lawatan diagnostik RM 120 yang menyusuri urutan itu dengan meter dan bukan tekaan.",
        ],
      },
      {
        heading: "Bagaimana kompressor sebenarnya dihukum",
        paragraphs: [
          "Bukan dengan bunyi dan bukan dengan fakta bahawa unit tidak sejuk. Kompressor dihukum berdasarkan ukuran: rintangan belitan merentas terminal, penebat ke bumi, arus yang ditariknya apabila cuba mula, dan sama ada ia mula langsung apabila litar mula dipintas.",
          "Ada juga kes mekanikal: kompressor yang mula, menarik arus normal dan masih tidak menghasilkan perbezaan tekanan bukan kerosakan elektrik sama sekali — ia injap atau kegagalan dalaman, dan tiada kapasitor akan membantu. Itulah kes di mana baris RM 450–800 ialah jawapan yang betul, atau unit itu tidak berbaloi dibaiki.",
          "Apa yang tidak boleh diputuskan ialah melalui panggilan telefon. Kami tidak akan memberitahu anda kompressor sudah rosak di telefon, kerana ayat itu berharga antara RM 180 dan RM 800 bergantung pada bahagian mana yang sebenarnya bersalah.",
        ],
      },
      {
        heading: "Apa yang pembaikan itu sebenarnya kos, dan apa yang tidak termasuk",
        paragraphs: [
          "Senarai kami meletakkan harga pembaikan kompressor pada RM 450–800, dan itu kerja pada kompressor itu sendiri. Ia tidak termasuk refrigeran yang sistem perlukan selepasnya, dan ia tidak termasuk apa-apa lagi yang ditemui semasa sistem dibuka.",
          "Itu penting kerana penggantian kompressor bermakna mengeluarkan cas, mengganti bahagian, menguji tekanan, memvakum dan mengisi semula — sebab itulah jumlah jujur pada sistem lama ialah baris kompressor ditambah gas, dan sebabnya nombor pada invois bukan nombor dalam baris.",
          "Jika mesin itu juga memerlukan papan (RM 250–1,500), motor kipas (RM 550–1,050) atau gegelung yang telah bocor (RM 180–300 untuk pembaikan tembaga kecil, RM 300+ untuk besar), kiraannya berhenti menjadi tentang kompressor sama sekali.",
        ],
      },
      {
        heading: "Bila unit baharu ialah jawapan jujur",
        paragraphs: [
          "Kerja kompressor berbaloi apabila seluruh mesin terbukti kukuh: unit di bawah kira-kira lapan tahun, gegelung yang menahan tekanan, papan yang berfungsi, saliran dan blower yang bersih, dan kedudukan luar yang boleh dikerjakan tanpa perancah.",
          "Ia berhenti berbaloi apabila dua atau lebih daripada itu juga gagal, atau apabila mesin berada di penghujung hayat perkhidmatannya dan kompressor hanyalah bahagian pertama yang sampai ke penghujung. Split sepuluh tahun dengan kompressor rosak dan papan yang hampir rosak ialah mesin di mana dua tahun berikutnya ialah siri lawatan RM 300–1,000.",
          "Penggantian itu tidak diletakkan harganya oleh kami — kami tidak menjual mesin — tetapi pemasangannya ada: RM 360–460 untuk unit dinding, RM 420–460 pada julat lebih besar, ditambah braket RM 50 atau RM 85 dan tembaga RM 23–32 sekaki. Jika unit lama ditanggalkan dan dibawa pergi, itu baris berasingan pada RM 120–180 untuk unit dinding.",
        ],
        table: {
          head: ["Gejala", "Bahagian paling mungkin", "Harga diterbitkan", "Keputusan"],
          rows: [
            ["Berdengung dan memutuskan pemutus", "Kapasitor", "RM 180–230", "Baiki — bukan kompressor"],
            ["Tiada kuasa sampai ke kompressor", "Kontaktor atau relay", "RM 150–250", "Baiki"],
            ["Tiada keluaran kompressor dari papan", "PCB", "RM 250–650 baiki, RM 550–1,500 ganti", "Baiki atau ganti papan"],
            ["Mula, menarik arus, tiada penyejukan", "Injap kompressor atau cas", "Diagnosis dahulu, kemudian RM 450–800", "Penilaian mengikut usia"],
            ["Kompressor mati, selebihnya kukuh", "Kompressor", "RM 450–800 ditambah gas", "Baiki jika bawah kira-kira lapan tahun"],
            ["Kompressor mati, papan dan gegelung juga disyaki", "Seluruh mesin", "Baris pembaikan melebihi nilai unit", "Ganti"],
            ["Unit melebihi sepuluh tahun, kerosakan besar kedua dalam setahun", "—", "—", "Ganti"],
          ],
        },
      },
      {
        heading: "Empat soalan yang kami tanya sebelum menyebut harga kompressor",
        paragraphs: [
          "Berapa usia unit, dan berapa banyak pembaikan besar yang telah dibuat? Satu kompressor pada unit tujuh tahun ialah pembaikan. Kompressor setahun selepas papan ialah mesin yang memberitahu sesuatu.",
          "Adakah gegelung menahan tekanan? Kerja kompressor pada sistem dengan gegelung bocor ialah dua kerja, dan yang kedua sebabnya yang pertama akan dipersalahkan apabila ia tidak sejuk.",
          "Adakah kedudukan luar boleh dikerjakan? Kompressor itu berat dan kerja memerlukan ruang. Unit di birai tinggi tanpa akses mengubah buruh, dan kadangkala mengubah jawapan.",
          "Adakah pemasangan selebihnya kukuh? Jika laluan paip terlalu kecil, saliran hanyalah hos di atas birai dan braket sudah berkarat, kompressor bukan masalah yang patut anda belanjakan.",
        ],
      },
      {
        heading: "Apa yang kami tidak akan buat",
        paragraphs: [
          "Kami tidak akan menghukum kompressor tanpa mengukurnya, dan kami tidak akan menerima tempahan pembaikan kompressor berdasarkan penerangan melalui WhatsApp.",
          "Kami tidak akan mengganti kapasitor dan memanggilnya pembaikan kompressor, atau sebaliknya: invois menamakan bahagian yang dipasang, dan bahagian lama kekal dengan anda jika anda mahu.",
          "Dan kami tidak akan memberitahu mesin tidak boleh dibaiki untuk menjual pemasangan. Jika pembaikan itu wang yang lebih baik, kami katakan begitu — dan jika mesin itu benar-benar tamat, kami katakan itu juga, dengan baris yang menunjukkan sebabnya.",
        ],
      },
    ],
    zh: [
      {
        heading: "三种故障，一句话",
        paragraphs: [
          "「压缩机坏了」是客户听到的话，有时也是技师在量任何东西之前说的话。三种不同的故障都会得到这句话，而其中只有一种真的是压缩机。",
          "第一是电容。它给压缩机提供启动所需的相位差，换新 RM 180–230；电容坏掉时，压缩机嗡嗡响、跳闸、或者干脆没反应 —— 和卡死的压缩机一模一样。",
          "第二是接触器或继电器：RM 150–250，坏的方式也一样，不送电。第三是电路板，RM 250–1,500 不等，而一块不给压缩机输出供电的板，从外面看起来完全相同。",
          "所以诚实的顺序是：电容、接触器、电路板、最后才是压缩机 —— 而 RM 120 的检查上门，就是拿着表把这个顺序走一遍，而不是猜。",
        ],
      },
      {
        heading: "压缩机是怎么被判死刑的",
        paragraphs: [
          "不是靠声音，也不是靠「不冷」这个事实。判它，靠的是测量：端子之间的绕组电阻、对地绝缘、它尝试启动时拉的电流，以及旁路启动回路之后它到底转不转。",
          "还有一种机械上的情况：压缩机能启动、电流正常，却仍然做不出压差 —— 那根本就不是电气故障，而是阀片或内部故障，换电容没有任何用。那种情况才是 RM 450–800 这一行该用的时候，或者说，机器不值得修了。",
          "唯一不能用来决定的是电话。我们不会在电话里告诉您压缩机坏了，因为那句话的价格从 RM 180 到 RM 800 不等，取决于真正坏的是哪个零件。",
        ],
      },
      {
        heading: "这次维修实际要多少，以及不含什么",
        paragraphs: [
          "价目上压缩机维修是 RM 450–800，而那是压缩机本身的工。它不含系统之后要加的冷媒，也不含打开系统后发现的其它问题。",
          "这点很要紧：换压缩机意味着回收冷媒、换件、试压、抽真空、重新充注 —— 所以一台旧机器的诚实总价，是压缩机那一行加冷媒，而不是发票上等于价目上的数字。",
          "如果这台机器还需要电路板（RM 250–1,500）、风扇马达（RM 550–1,050），或者盘管本来就在漏（铜管小漏 RM 180–300 起、大漏 RM 300 起），那这笔账就已经跟压缩机无关了。",
        ],
      },
      {
        heading: "什么时候换新机才是诚实的答案",
        paragraphs: [
          "值得修压缩机的前提是：其余部分确实健康 —— 机器大约八年以内、盘管能保住压力、电路板正常、接水盘和风轮干净、室外位置不用搭棚就能施工。",
          "如果上面有两项以上也在坏，或者机器已经走到寿命尽头、压缩机只是第一个到终点的零件，那就不值得。一台十年、压缩机坏了、板也在撑的机器，接下来两年会是一串 RM 300–1,000 的上门。",
          "换机的机器钱我们不报 —— 我们不卖机器 —— 但安装是报的：壁挂机 RM 360–460、较大匹数 RM 420–460，另加支架 RM 50 或 RM 85、铜管每尺 RM 23–32。旧机拆走是单独一行，壁挂机 RM 120–180。",
        ],
        table: {
          head: ["症状", "最可能的零件", "公布价", "结论"],
          rows: [
            ["嗡嗡响并跳闸", "电容", "RM 180–230", "修 —— 不是压缩机"],
            ["电没送到压缩机", "接触器或继电器", "RM 150–250", "修"],
            ["电路板没有压缩机输出", "电路板", "修 RM 250–650，换 RM 550–1,500", "修板或换板"],
            ["能启动、有电流、不冷", "压缩机阀片或冷媒量", "先检查，再 RM 450–800", "看年纪再判断"],
            ["压缩机死了，其余都好", "压缩机", "RM 450–800 加冷媒", "八年以内就修"],
            ["压缩机死了，板和盘管也存疑", "整台机器", "维修各行加起来超过机器价值", "换"],
            ["超过十年、一年内第二次大修", "—", "—", "换"],
          ],
        },
      },
      {
        heading: "报压缩机之前我们问的四个问题",
        paragraphs: [
          "机器几年了、做过几次大修？七年机器换一次压缩机是维修；板换完一年又换压缩机，是机器在告诉您事情。",
          "盘管保得住压力吗？在有漏的盘管上做压缩机，是两个活；而不冷的时候，被怪罪的会是第一个。",
          "室外位置能干活吗？压缩机很重，需要空间。高台、没有通道的位置会改变工时，有时也改变答案。",
          "安装其余部分健康吗？如果管径不够、排水只是搭在台边的一根软管、支架已经锈穿，那压缩机不是您该花钱的那个问题。",
        ],
      },
      {
        heading: "我们不会做的事",
        paragraphs: [
          "不测量就不判压缩机死刑；也不会凭 WhatsApp 上的描述接一个压缩机维修的单。",
          "不会换了电容却把它叫做「修压缩机」，反过来也不会：发票上写的是装上去的零件，您要的话，旧件留给您。",
          "也不会为了让您装新机而说机器没救了。修更划算，我们就说修；机器确实到点了，我们也直说，并给出说明原因的那几行。",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "The technician says the compressor is gone. How do I know?",
        answer:
          "Ask what was measured: winding resistance, insulation to earth, starting current, and whether it starts with the start circuit bypassed. Also ask whether the capacitor and contactor were tested first — they fail more often and cost RM 180–250.",
      },
      {
        question: "What does a compressor repair include?",
        answer:
          "The work on the compressor, at RM 450–800. It does not include the refrigerant needed afterwards, and it does not include anything else found while the system is open. Ask for the gas line separately before you approve the job.",
      },
      {
        question: "Is it worth repairing a compressor on a ten-year-old unit?",
        answer:
          "Usually not, unless everything else is sound and this is the first major fault. Check the board, the coil and the drain first; if two of those are also failing, the next two years are a series of visits rather than one repair.",
      },
      {
        question: "Can a capacitor really look like a dead compressor?",
        answer:
          "Yes — the compressor hums, the breaker trips, or nothing happens at all, and from the outside it is indistinguishable. Capacitor replacement is RM 180–230; that is why the order of checks matters more than the diagnosis sounds.",
      },
      {
        question: "Do you supply the new unit if I replace it?",
        answer:
          "No. We install, service and repair; the machine is bought from a shop. Our rows are installation at RM 360–460 for a wall unit, dismantling at RM 120–180, bracket at RM 50–85 and copper at RM 23–32 a foot.",
      },
    ],
    ms: [
      {
        question: "Juruteknik kata kompressor sudah rosak. Bagaimana saya tahu?",
        answer:
          "Tanya apa yang diukur: rintangan belitan, penebat ke bumi, arus permulaan, dan sama ada ia mula dengan litar mula dipintas. Tanya juga sama ada kapasitor dan kontaktor diuji dahulu — ia lebih kerap rosak dan berharga RM 180–250.",
      },
      {
        question: "Apa yang termasuk dalam pembaikan kompressor?",
        answer:
          "Kerja pada kompressor, pada RM 450–800. Ia tidak termasuk refrigeran yang diperlukan selepasnya, dan tidak termasuk apa-apa lagi yang ditemui semasa sistem dibuka. Minta baris gas secara berasingan sebelum anda meluluskan kerja itu.",
      },
      {
        question: "Berbaloikah membaiki kompressor pada unit sepuluh tahun?",
        answer:
          "Biasanya tidak, melainkan segala-galanya kukuh dan ini kerosakan besar yang pertama. Periksa papan, gegelung dan saliran dahulu; jika dua daripadanya juga gagal, dua tahun berikutnya ialah siri lawatan dan bukan satu pembaikan.",
      },
      {
        question: "Bolehkah kapasitor benar-benar kelihatan seperti kompressor mati?",
        answer:
          "Boleh — kompressor berdengung, pemutus terpelantik, atau tiada apa berlaku, dan dari luar ia tidak dapat dibezakan. Penggantian kapasitor RM 180–230; sebab itulah urutan pemeriksaan lebih penting daripada bunyi diagnosis.",
      },
      {
        question: "Adakah anda membekalkan unit baharu jika saya menggantinya?",
        answer:
          "Tidak. Kami memasang, menservis dan membaiki; mesin dibeli dari kedai. Baris kami ialah pemasangan RM 360–460 untuk unit dinding, penanggalan RM 120–180, braket RM 50–85 dan tembaga RM 23–32 sekaki.",
      },
    ],
    zh: [
      {
        question: "技师说压缩机坏了，我怎么判断？",
        answer:
          "问他量了什么：绕组电阻、对地绝缘、启动电流，以及旁路启动回路后它转不转。也问电容和接触器有没有先测过 —— 它们坏得更勤，而且只要 RM 180–250。",
      },
      {
        question: "压缩机维修包含什么？",
        answer:
          "压缩机本身的工，RM 450–800。不含之后要加的冷媒，也不含打开系统后发现的其它问题。批准之前，请把冷媒那一行单独问清楚。",
      },
      {
        question: "十年的机器换压缩机值得吗？",
        answer:
          "通常不值得，除非其余部分都健康、而且这是第一次大修。先看电路板、盘管和排水；如果其中两项也在坏，那么接下来两年会是一串上门，而不是一次维修。",
      },
      {
        question: "电容真的会看起来像压缩机死了吗？",
        answer:
          "会 —— 压缩机嗡嗡响、跳闸，或者毫无反应，从外面分辨不出来。换电容 RM 180–230；所以检查的顺序，比诊断听起来的样子更重要。",
      },
      {
        question: "如果我换新机，你们供机器吗？",
        answer:
          "不供。我们做安装、保养和维修，机器从店里买。我们的行是：壁挂机安装 RM 360–460、拆机 RM 120–180、支架 RM 50–85、铜管每尺 RM 23–32。",
      },
    ],
  },
  related: {
    services: ["repair", "installation"],
    problems: ["compressor", "notCooling", "tripping"],
    posts: ["aircond-repair-or-replace", "aircond-lifespan-malaysia", "capacitor-vs-compressor-failure"],
  },
};

export default post;
