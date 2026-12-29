import type { BlogPost } from "@/lib/content/types";

/**
 * Install versus relocate. Both end with the same machine on a wall; only one
 * of them has a dismantling line in front of it. Every figure used is an
 * approved row of the owner's price list.
 */
const post: BlogPost = {
  slug: "new-install-vs-relocation",
  categoryKey: "guides",
  category: { en: "Buying guides", ms: "Panduan membeli", zh: "选购指南" },
  title: {
    en: "Move the old aircond or install a new one? What relocation really costs",
    ms: "Pindah aircond lama atau pasang yang baharu? Kos sebenar pindahan",
    zh: "搬旧机还是装新机？移机到底花在哪里",
  },
  excerpt: {
    en: "A relocation is a dismantle plus an installation, and our list prices it as both: RM 530–690 for a wall unit against RM 360–460 to install one. Here is when moving the old machine is the right call — and when it quietly costs more.",
    ms: "Pindahan ialah bongkar ditambah pasang, dan senarai kami mengira kedua-duanya: RM 530–690 untuk unit dinding berbanding RM 360–460 untuk memasang satu. Inilah bila memindahkan mesin lama itu betul — dan bila ia diam-diam lebih mahal.",
    zh: "移机就是拆机加装机的合体，我们价目表也是两笔都算：壁挂移机 RM 530–690，而装一台只要 RM 360–460。什么时候搬旧机是对的，什么时候反而更贵，这一篇讲清楚。",
  },
  differentiator: {
    en: "The relocation service page tells you what the job includes. This is about the choice behind it: whether the machine you already own should be moved at all, what the old pipe and bracket are worth, and the age you carry into the new room along with the unit.",
    ms: "Halaman perkhidmatan pindahan memberitahu apa yang termasuk. Ini tentang pilihan di belakangnya: sama ada mesin yang anda sudah miliki patut dipindahkan langsung, berapa nilai paip dan braket lama, dan usia yang anda bawa masuk ke bilik baharu bersama unit itu.",
    zh: "移机服务页讲的是工程包含什么；这一篇讲的是背后的选择：手上这台机器到底该不该搬、旧管和旧支架值多少，以及您把多少年机龄一起搬进新房间。",
  },
  date: "2026-11-30",
  pricesChecked: "2026-11-30",
  readingMinutes: 5,
  image: {
    src: "/blog/new-install-vs-relocation.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A dismantled wall unit and its bracket resting on a floor beside coiled copper pipe, ready to be moved to another room",
      ms: "Unit dinding yang telah dibongkar dan braketnya terletak di lantai di sebelah paip tembaga bergulung, sedia dipindahkan ke bilik lain",
      zh: "拆下来的壁挂室内机和支架放在地上，旁边是盘好的铜管，等着搬到另一个房间",
    },
  },
  body: {
    en: [
      {
        heading: "Two jobs that end the same way",
        paragraphs: [
          "A new installation and a relocation both finish with a machine hanging on a wall, pipes in trunking and a vacuum pump running. The difference is what happens before the wall: an installation starts with a boxed unit and a bracket; a relocation starts with a machine that has to come off another wall first, its gas recovered, its pipes cut or unwound, and its bracket unscrewed.",
          "That is why our price list carries them as separate rows, and why the relocation row is not the installation row with a small surcharge. Dismantling a wall-mounted unit is RM 120, RM 150 and RM 180 at 1.0–1.5, 2.0–2.5 and 3.0–3.5 HP. Installation is RM 360, RM 420 and RM 460. The published relocation row — RM 530, RM 620 and RM 690 — is those two jobs added together, done properly, with the gas recovered rather than released into the room.",
          "Anyone quoting you less than the sum of those two rows is either skipping the recovery, skipping the pressure test, or reusing a pipe they have not looked inside.",
        ],
      },
      {
        heading: "Where the money actually goes",
        paragraphs: [
          "The unit is not the expensive part of a relocation, because there is no new unit. The money is in labour and in the parts of the old installation that cannot be moved: the bracket, the pipe, the casing, and in a ceiling cassette, the panel and the drain route.",
          "Copper pipe is priced per foot on our list — RM 23 at 1.0–1.5 HP, RM 27 at 2.0–2.5 HP and RM 32 at 3.0–3.5 HP — because pipe is the one material where the length of the new run decides the bill. Insulation is RM 9 per foot, extra electrical wire RM 12, extra drain pipe RM 7, small PVC casing RM 7 and metal trunking RM 18. A standard outdoor bracket is RM 50 and a heavy-duty one RM 85.",
          "A relocation into the next room of the same flat usually needs a short new run and reuses the bracket position. A relocation from a rented unit into a house across town needs the whole run again, and that is where the second half of the quote comes from.",
        ],
        bullets: [
          "Dismantling is priced separately from installation, and a real quote shows both.",
          "Copper is priced per foot, so the new room's distance from the outdoor position drives the bill.",
          "The old bracket is usually cheaper to replace — RM 50 or RM 85 — than to trust with a machine that has already been off a wall once.",
        ],
      },
      {
        heading: "The pipe question, which nobody asks and everybody pays for",
        paragraphs: [
          "Reusing an existing pipe run is legitimate when two things are true: the pipe is the right diameter for the unit going onto it, and it holds pressure. Neither can be established by looking at it. A pressure test before the new unit is connected is the only honest check, and it takes minutes if the pipe is already exposed.",
          "There is an age question inside the diameter question. Pipework installed for an older machine may be sized for a different capacity, and an R22-era system will have been running mineral oil. Before that pipe carries a modern refrigerant, it needs to be blown through, and the flare ends should be cut back and re-made rather than reused as they are — a flare that has been tightened once and loosened is the most common slow leak we find.",
          "In a wall installation the pipe is usually inside trunking and can be inspected at the ends; in a concealed installation the pipe is in the wall or the ceiling and cannot be. If you are relocating out of a concealed installation, the pipe stays behind. That is a fact worth knowing before you compare two quotes: one of them may be quoting for pipe you cannot take with you.",
        ],
      },
      {
        heading: "When moving the old machine is the wrong call",
        paragraphs: [
          "A relocation moves a machine and its age together. If the unit is ten or twelve years old, the room will have a ten- or twelve-year-old compressor by the time the pipes are back on the wall, and the money spent on the move is money that produces no new life.",
          "The arithmetic turns when the move plus a likely repair costs more than installation labour on a new unit. A compressor repair is RM 450–800 on our list; an indoor or outdoor fan motor is RM 550–1,050; a PCB major repair is RM 450–650 and an inverter board replacement RM 650–1,500. If any of those is already on the horizon, the honest advice is to move the problem less and replace more: pay for the dismantling of the old unit (RM 120–180) and the installation of a new one (RM 360–460), and leave the aging machine out of the plan.",
          "The other case where relocation loses is a mismatch of capacity. If the new room is bigger, moving a 1.0 HP unit into a 180 sq ft west-facing bedroom does not cool it — it just runs longer. Undersizing is the most common reason a moved unit 'stops working' in its new room, and no amount of gas fixes a unit that is simply too small for the space.",
        ],
        table: {
          head: ["Same job, two ways", "Relocate the old unit", "Dismantle old, install new"],
          rows: [
            ["Wall unit 1.0–1.5 HP, labour", "RM 530 (dismantle RM 120 + install RM 360, rounded to the row)", "RM 120 dismantle + RM 360 install"],
            ["Wall unit 3.0–3.5 HP, labour", "RM 690", "RM 180 + RM 460"],
            ["Ceiling cassette 1.0–1.5 HP, labour", "RM 640", "RM 200 + RM 390"],
            ["Machine age after the job", "Unchanged", "New"],
            ["If the old pipe is unsound", "New run: copper RM 23–32 per foot", "New run: copper RM 23–32 per foot"],
            ["Risk carried into the new room", "Compressor, board and coil of the old unit", "None beyond installation workmanship"],
            ["Cleaning worth doing at the same time", "Chemical wash RM 160–250 (wall)", "Not needed"],
          ],
        },
      },
      {
        heading: "The five questions to settle before either quote",
        paragraphs: [
          "A relocation quote and an installation quote can only be compared once these are answered, in writing, for both.",
        ],
        bullets: [
          "Is the gas being recovered into a cylinder, or released? Recovery is the difference between a professional move and a venting.",
          "Is the pipe being reused, and has it been pressure-tested and its flares re-made?",
          "Is the new bracket included, and at which rate — RM 50 standard or RM 85 heavy duty?",
          "How long is the new pipe run, and is it charged per foot on top of the row?",
          "If the moved unit does not cool in the new room, what happens then — and is that in writing?",
        ],
      },
    ],
    ms: [
      {
        heading: "Dua kerja yang berakhir sama",
        paragraphs: [
          "Pemasangan baharu dan pindahan kedua-duanya berakhir dengan mesin tergantung di dinding, paip dalam trunking dan pam vakum berjalan. Bezanya apa yang berlaku sebelum dinding: pemasangan bermula dengan unit dalam kotak dan braket; pindahan bermula dengan mesin yang perlu ditanggalkan dari dinding lain dahulu, gasnya dipulihkan, paipnya dipotong atau digulung semula, dan braketnya dibuka skru.",
          "Sebab itu senarai harga kami membawanya sebagai baris berasingan, dan sebab itu baris pindahan bukan baris pemasangan dengan caj kecil tambahan. Membongkar unit dinding ialah RM 120, RM 150 dan RM 180 pada 1.0–1.5, 2.0–2.5 dan 3.0–3.5 HP. Pemasangan ialah RM 360, RM 420 dan RM 460. Baris pindahan yang diterbitkan — RM 530, RM 620 dan RM 690 — ialah dua kerja itu dijumlahkan, dibuat dengan betul, dengan gas dipulihkan dan bukan dilepaskan ke dalam bilik.",
          "Sesiapa yang menyebut kurang daripada jumlah dua baris itu sama ada melangkau pemulihan gas, melangkau ujian tekanan, atau menggunakan semula paip yang tidak pernah dilihat dalamnya.",
        ],
      },
      {
        heading: "Ke mana wang itu sebenarnya pergi",
        paragraphs: [
          "Unit bukan bahagian mahal dalam pindahan, kerana tiada unit baharu. Wangnya ada pada buruh dan pada bahagian pemasangan lama yang tidak boleh dipindahkan: braket, paip, casing, dan pada cassette siling, panel serta laluan saliran.",
          "Paip tembaga dikira setiap kaki dalam senarai kami — RM 23 pada 1.0–1.5 HP, RM 27 pada 2.0–2.5 HP dan RM 32 pada 3.0–3.5 HP — kerana paip ialah satu bahan yang panjang laluan baharu menentukan bil. Penebat RM 9 setiap kaki, wayar elektrik tambahan RM 12, paip saliran tambahan RM 7, casing PVC kecil RM 7 dan trunking logam RM 18. Braket luar standard RM 50 dan heavy-duty RM 85.",
          "Pindahan ke bilik sebelah dalam flat yang sama selalunya memerlukan laluan baharu yang pendek dan menggunakan semula kedudukan braket. Pindahan dari unit sewa ke rumah di seberang bandar memerlukan seluruh laluan baharu, dan di situlah separuh kedua sebut harga datang.",
        ],
        bullets: [
          "Membongkar dikira berasingan daripada memasang, dan sebut harga sebenar menunjukkan kedua-duanya.",
          "Tembaga dikira setiap kaki, jadi jarak bilik baharu dari kedudukan luar menentukan bil.",
          "Braket lama selalunya lebih murah diganti — RM 50 atau RM 85 — daripada dipercayai membawa mesin yang sudah sekali ditanggalkan.",
        ],
      },
      {
        heading: "Persoalan paip, yang tiada siapa tanya dan semua orang bayar",
        paragraphs: [
          "Menggunakan semula laluan paip sedia ada sah apabila dua perkara benar: paip itu bersaiz betul untuk unit yang akan dipasang, dan ia menahan tekanan. Kedua-duanya tidak dapat dipastikan dengan melihat. Ujian tekanan sebelum unit baharu disambung ialah satu-satunya pemeriksaan jujur, dan ia mengambil beberapa minit jika paip sudah terdedah.",
          "Ada persoalan usia di dalam persoalan saiz. Paip yang dipasang untuk mesin lebih lama mungkin bersaiz untuk kapasiti berbeza, dan sistem era R22 telah berjalan dengan minyak mineral. Sebelum paip itu membawa gas moden, ia perlu ditiup, dan hujung flare sepatutnya dipotong dan dibuat semula dan bukan digunakan seperti ada — flare yang pernah diketatkan dan dilonggarkan ialah kebocoran perlahan paling biasa kami temui.",
          "Dalam pemasangan dinding paip biasanya di dalam trunking dan boleh diperiksa di hujungnya; dalam pemasangan tersembunyi paip ada di dalam dinding atau siling dan tidak boleh. Jika anda memindahkan keluar dari pemasangan tersembunyi, paip itu tertinggal. Itu fakta yang patut diketahui sebelum membandingkan dua sebut harga: salah satunya mungkin menyebut harga untuk paip yang tidak boleh anda bawa.",
        ],
      },
      {
        heading: "Bila memindahkan mesin lama ialah keputusan yang salah",
        paragraphs: [
          "Pindahan memindahkan mesin dan usianya sekali. Jika unit itu berusia sepuluh atau dua belas tahun, bilik itu akan mempunyai kompresor sepuluh atau dua belas tahun apabila paip kembali di dinding, dan wang yang dibelanjakan untuk pindahan itu ialah wang yang tidak menghasilkan hayat baharu.",
          "Kiraan berubah apabila kos pindahan ditambah pembaikan yang mungkin berlaku melebihi kos buruh pemasangan unit baharu. Pembaikan kompresor ialah RM 450–800 dalam senarai kami; motor kipas dalam atau luar RM 550–1,050; pembaikan besar PCB RM 450–650 dan penggantian papan inverter RM 650–1,500. Jika mana-mana itu sudah di ufuk, nasihat jujurnya ialah pindahkan masalah kurang dan ganti lebih: bayar pembongkaran unit lama (RM 120–180) dan pemasangan unit baharu (RM 360–460), dan tinggalkan mesin uzur itu daripada pelan.",
          "Kes lain di mana pindahan kalah ialah ketidakpadanan kapasiti. Jika bilik baharu lebih besar, memindahkan unit 1.0 HP ke bilik tidur 180 kaki persegi yang menghadap barat tidak menyejukkannya — ia hanya berjalan lebih lama. Saiz terlalu kecil ialah sebab paling biasa unit yang dipindahkan 'berhenti berfungsi' di bilik baharunya, dan tiada jumlah gas boleh membaiki unit yang memang terlalu kecil untuk ruang itu.",
        ],
        table: {
          head: ["Kerja sama, dua cara", "Pindah unit lama", "Bongkar lama, pasang baharu"],
          rows: [
            ["Unit dinding 1.0–1.5 HP, buruh", "RM 530 (bongkar RM 120 + pasang RM 360, dibundarkan pada baris)", "RM 120 bongkar + RM 360 pasang"],
            ["Unit dinding 3.0–3.5 HP, buruh", "RM 690", "RM 180 + RM 460"],
            ["Cassette siling 1.0–1.5 HP, buruh", "RM 640", "RM 200 + RM 390"],
            ["Usia mesin selepas kerja", "Tidak berubah", "Baharu"],
            ["Jika paip lama tidak kukuh", "Laluan baharu: tembaga RM 23–32 setiap kaki", "Laluan baharu: tembaga RM 23–32 setiap kaki"],
            ["Risiko dibawa ke bilik baharu", "Kompresor, papan dan gegelung unit lama", "Tiada selain mutu kerja pemasangan"],
            ["Pencucian yang wajar dibuat sekali", "Cuci kimia RM 160–250 (dinding)", "Tidak perlu"],
          ],
        },
      },
      {
        heading: "Lima soalan yang perlu diselesaikan sebelum mana-mana sebut harga",
        paragraphs: [
          "Sebut harga pindahan dan sebut harga pemasangan hanya boleh dibandingkan setelah ini dijawab, secara bertulis, untuk kedua-duanya.",
        ],
        bullets: [
          "Adakah gas dipulihkan ke dalam silinder, atau dilepaskan? Pemulihan ialah beza antara pindahan profesional dan pelepasan.",
          "Adakah paip digunakan semula, dan telahkah ia diuji tekanan serta flare-nya dibuat semula?",
          "Adakah braket baharu termasuk, dan pada kadar mana — RM 50 standard atau RM 85 heavy duty?",
          "Berapa panjang laluan paip baharu, dan adakah ia dicaj setiap kaki di atas baris?",
          "Jika unit yang dipindahkan tidak sejuk di bilik baharu, apa yang berlaku kemudian — dan adakah itu bertulis?",
        ],
      },
    ],
    zh: [
      {
        heading: "两件最后长一样的工程",
        paragraphs: [
          "新装和移机，最后都是机器挂在墙上、管子在线槽里、真空泵在转。区别在墙之前：新装从一台箱装机器和一个支架开始；移机从一台要先从别人墙上拆下来的机器开始 —— 收气、断管或盘管、拆支架。",
          "这也是我们价目表把它们分成两行的原因，也是移机行不是「安装行加一点手续费」的原因。拆一台壁挂机是 RM 120、RM 150、RM 180（1.0–1.5、2.0–2.5、3.0–3.5 HP）；安装是 RM 360、RM 420、RM 460。公布的移机行 —— RM 530、RM 620、RM 690 —— 就是这两件活加起来、按规矩做、气回收进钢瓶而不是放掉。",
          "报价低于这两行之和的人，不是在省回收，就是在省保压，或者是在用一根没看过的旧管。",
        ],
      },
      {
        heading: "钱到底花在哪里",
        paragraphs: [
          "移机里最贵的不是机器，因为没有新机器。钱花在工，和花在搬不走的旧安装上：支架、管子、线槽，卡式机还有面板和排水路线。",
          "铜管在我们表上按尺算 —— 1.0–1.5 HP 每尺 RM 23、2.0–2.5 HP RM 27、3.0–3.5 HP RM 32 —— 因为管长是唯一由新房间位置决定的材料。保温每尺 RM 9、加电源线 RM 12、加排水管 RM 7、小 PVC 线槽 RM 7、金属线槽 RM 18。标准室外支架 RM 50，重型 RM 85。",
          "搬到同一间屋子的隔壁房，通常只要一小段新管、沿用原来的支架位；从租的房子搬到城市另一头的家，整条路线要重做，报价的另一半就是这样来的。",
        ],
        bullets: [
          "拆和装分开计价，认真的报价两笔都写。",
          "铜管按尺算，所以新房间离外机多远，决定这张单。",
          "旧支架重买一个更划算 —— RM 50 或 RM 85 —— 比让一台已经拆过一次的机器再挂上去放心。",
        ],
      },
      {
        heading: "管子那件事，没人问，人人付钱",
        paragraphs: [
          "沿用旧管是正当的，前提有两个：管径对得上要装的机器，而且保得住压力。这两件事光看都看不出来。新机接上之前做一次保压，是唯一诚实的检查，管子露在外面的话只要几分钟。",
          "管径背后还有一个年纪的问题。早年按旧机配的管子，可能按另一种能力配的；R22 年代的系统一路跑的是矿物油。那根管子要装现代冷媒之前要吹扫，喇叭口要剪掉重做，不能照用 —— 拧过一次又松开的喇叭口，是我们找到最常见的慢漏。",
          "明装的管子通常在线槽里，两头能查；暗装的在墙里或天花里，查不了。如果是从暗装移机，管子是留下的。这件事在比较两份报价之前就该知道：其中一份，可能是在为一根带不走的管报价。",
        ],
      },
      {
        heading: "什么时候搬旧机是错的",
        paragraphs: [
          "移机搬走的是机器，也搬走了它的年纪。如果机器十年、十二年，等管子重新上墙，房间里还是一台十年前的压缩机，而花在搬家上的钱，没有换来任何新的寿命。",
          "账在什么时候翻过来：搬家费加上快要来的维修，超过装新机的工钱。我们表上压缩机维修 RM 450–800，室内或室外风扇马达 RM 550–1,050，PCB 大修 RM 450–650，变频板更换 RM 650–1,500。其中任何一项已经在路上，老实的建议就是少搬一点问题、多换一点机器：付旧机拆机（RM 120–180）和新机安装（RM 360–460），把那台老机器留在计划之外。",
          "另一种搬了不划算的情况，是能力对不上。新房间更大，把 1.0 HP 搬进 180 平方英尺、西晒的卧室，不会变凉，只会跑更久。匹数不够，是「搬过去就不冷了」最常见的原因；机器本来就不够大，加多少气都补不回来。",
        ],
        table: {
          head: ["同一件活，两条路", "搬旧机", "拆旧机、装新机"],
          rows: [
            ["壁挂 1.0–1.5 HP，工钱", "RM 530（拆 RM 120 + 装 RM 360，按行取整）", "RM 120 拆 + RM 360 装"],
            ["壁挂 3.0–3.5 HP，工钱", "RM 690", "RM 180 + RM 460"],
            ["卡式天花 1.0–1.5 HP，工钱", "RM 640", "RM 200 + RM 390"],
            ["做完之后的机龄", "不变", "新的"],
            ["如果旧管不能再用", "重做管路：铜管每尺 RM 23–32", "重做管路：铜管每尺 RM 23–32"],
            ["带进新房间的风险", "旧机的压缩机、板、盘管", "除施工质量外没有"],
            ["顺便值得做的一次清洗", "化学清洗 RM 160–250（壁挂）", "不需要"],
          ],
        },
      },
      {
        heading: "两份报价之前要问清的五件事",
        paragraphs: [
          "只有这五件事两边都书面答清楚，移机报价和安装报价才能比较。",
        ],
        bullets: [
          "气是回收进钢瓶，还是放掉？这是专业搬家跟放气之间的差别。",
          "管子是不是沿用？做过保压吗？喇叭口重做了吗？",
          "新支架含不含，按哪个价 —— RM 50 标准还是 RM 85 重型？",
          "新管多长，是否在行价之外按尺加收？",
          "搬过去的机器在新房间不冷，之后怎么办 —— 有没有写下来？",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "Why is relocation more expensive than a new installation?",
        answer: "Because it is two jobs. The relocation row is dismantling plus installation: RM 120–180 to dismantle a wall unit and RM 360–460 to install it, which is the published RM 530–690. A quote below that is cutting the gas recovery, the pressure test, or both.",
      },
      {
        question: "Can the old pipes be reused in the new room?",
        answer: "Only when the diameter matches the unit and the pipe holds pressure. Reused pipe needs a pressure test, a blow-through if it ran an older refrigerant, and re-made flares at the ends. In a concealed installation the pipe stays in the wall and cannot be reused at all.",
      },
      {
        question: "Is it worth relocating a ten-year-old unit?",
        answer: "Usually not, if a repair is already likely. A compressor repair is RM 450–800, a fan motor RM 550–1,050 and an inverter board RM 650–1,500. Moving the machine carries its age and its next repair into the new room; dismantling it and installing a new unit is RM 120–180 plus RM 360–460.",
      },
      {
        question: "Does the old gas get reused after the move?",
        answer: "It can be recovered into a cylinder and charged back, which is why recovery is part of the job. What is not acceptable is venting it into the room. Ask where the gas is going before the technician starts, and expect a pressure test before the system is refilled.",
      },
      {
        question: "What if the moved unit does not cool the new room?",
        answer: "The usual cause is capacity, not gas. A 1.0 HP unit moved into a larger or west-facing room is undersized, and no top-up fixes that. Check the room's size and sun exposure against the unit before paying for the move, and get the answer in writing.",
      },
    ],
    ms: [
      {
        question: "Mengapa pindahan lebih mahal daripada pemasangan baharu?",
        answer: "Kerana ia dua kerja. Baris pindahan ialah membongkar ditambah memasang: RM 120–180 untuk membongkar unit dinding dan RM 360–460 untuk memasangnya, iaitu RM 530–690 yang diterbitkan. Sebut harga di bawah itu memotong pemulihan gas, ujian tekanan, atau kedua-duanya.",
      },
      {
        question: "Bolehkah paip lama digunakan semula di bilik baharu?",
        answer: "Hanya apabila diameternya sepadan dengan unit dan paip itu menahan tekanan. Paip yang digunakan semula perlu ujian tekanan, tiupan jika ia pernah membawa gas lama, dan flare di hujungnya dibuat semula. Dalam pemasangan tersembunyi, paip kekal di dalam dinding dan tidak boleh digunakan semula langsung.",
      },
      {
        question: "Adakah berbaloi memindahkan unit berusia sepuluh tahun?",
        answer: "Biasanya tidak, jika pembaikan sudah dijangka. Pembaikan kompresor RM 450–800, motor kipas RM 550–1,050 dan papan inverter RM 650–1,500. Memindahkan mesin membawa usianya dan pembaikan seterusnya ke bilik baharu; membongkarnya dan memasang unit baharu ialah RM 120–180 ditambah RM 360–460.",
      },
      {
        question: "Adakah gas lama digunakan semula selepas pindahan?",
        answer: "Ia boleh dipulihkan ke dalam silinder dan diisi semula, sebab itu pemulihan ialah sebahagian daripada kerja. Yang tidak boleh diterima ialah melepaskannya ke dalam bilik. Tanya ke mana gas itu pergi sebelum juruteknik bermula, dan jangkakan ujian tekanan sebelum sistem diisi semula.",
      },
      {
        question: "Bagaimana jika unit yang dipindahkan tidak menyejukkan bilik baharu?",
        answer: "Sebab biasa ialah kapasiti, bukan gas. Unit 1.0 HP yang dipindahkan ke bilik lebih besar atau menghadap barat adalah terlalu kecil, dan tiada tambah gas boleh membaiki itu. Semak saiz bilik dan pendedahan matahari berbanding unit sebelum membayar pindahan, dan dapatkan jawapannya secara bertulis.",
      },
    ],
    zh: [
      {
        question: "为什么移机比新装还贵？",
        answer: "因为它是两件活。移机行就是拆加装：拆一台壁挂 RM 120–180，装一台 RM 360–460，加起来就是公布的 RM 530–690。低于这个数的报价，省的是收气、保压，或者两样都省。",
      },
      {
        question: "旧管可以在新房间沿用吗？",
        answer: "只有管径跟机器对得上、而且保得住压力才行。沿用的管子要做保压，跑过老冷媒的要吹扫，两头喇叭口要重做。暗装的管子留在墙里，根本没法沿用。",
      },
      {
        question: "用了十年的机器还值得搬吗？",
        answer: "通常不值得，尤其是维修已经隐约要来的时候。压缩机维修 RM 450–800、风扇马达 RM 550–1,050、变频板 RM 650–1,500。搬机器就是把它的年纪和下一次维修搬进新房间；拆掉它、装一台新的，是 RM 120–180 加 RM 360–460。",
      },
      {
        question: "搬完之后旧气还能用吗？",
        answer: "可以回收进钢瓶再充回去，这也是收气属于工程一部分的原因。不能接受的是直接放进房间里。技师开工前问一句气去哪里，并且要求在充注之前先做保压。",
      },
      {
        question: "搬过去的机器不冷怎么办？",
        answer: "最常见的原因是能力不够，不是气不够。1.0 HP 搬进更大或西晒的房间就是匹数不足，加多少气都补不回来。付搬家费之前，先按房间面积和日晒对一遍机器的能力，并且要书面答复。",
      },
    ],
  },
  related: {
    services: ["installation", "residential", "servicing"],
    problems: ["notCooling", "gasLeak", "undersizedUnit"],
    posts: ["aircond-piping-concealed-vs-exposed", "single-split-vs-multi-split"],
  },
};

export default post;
