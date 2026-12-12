import type { BlogPost } from "@/lib/content/types";

/**
 * The missing rung: dismantling and relocation at volume.
 *
 * Every other part of the bulk ladder has a guide — installation (#88) and
 * servicing — but strip-outs and moves did not, and they are the two lines a
 * client most often assumes are inside the installation price. They are not,
 * and they do not take the quantity discount either, which is the point this
 * post makes.
 */
const post: BlogPost = {
  slug: "bulk-aircond-dismantling-relocation",
  categoryKey: "commercial",
  category: { en: "Commercial", ms: "Komersial", zh: "商业" },
  title: {
    en: "Bulk air-cond dismantling and relocation: what is included, and why it is never discounted",
    ms: "Tanggal dan pindah aircond pukal: apa yang termasuk, dan mengapa ia tidak pernah didiskaun",
    zh: "批量拆机与移机：包含什么，以及为什么它从不打折",
  },
  excerpt: {
    en: "Stripping forty units out of a building, or moving them to the next one, is priced on its own rows and takes no quantity discount. What the work includes, what it leaves behind, and what a quotation for it must list.",
    ms: "Menanggalkan empat puluh unit dari bangunan, atau memindahkannya ke bangunan seterusnya, dinilai pada barisnya sendiri dan tidak menerima diskaun kuantiti. Apa yang termasuk, apa yang ditinggalkan, dan apa yang mesti disenaraikan dalam sebut harga.",
    zh: "把四十台从一栋楼里拆走、或搬到下一栋楼，是按独立价格行计价的，不享受数量折扣。工作包含什么、留下什么，以及报价单必须写清什么。",
  },
  date: "2026-11-30",
  pricesChecked: "2026-11-30",
  readingMinutes: 8,
  image: {
    src: "/blog/aircond-dismantle-and-relocate.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "Air-cond indoor and outdoor units taken down and stacked ready for a move",
      ms: "Unit aircond dalaman dan luaran ditanggalkan dan disusun untuk dipindahkan",
      zh: "拆下的空调室内机与室外机整齐堆放，准备搬迁",
    },
  },
  body: {
    en: [
      {
        heading: "Two lines clients assume are already included",
        paragraphs: [
          "Dismantling and relocation appear in almost every commercial quotation late, and almost every dispute about them starts from the same assumption: that taking the old unit away is part of fitting the new one, and that moving a unit to another room is a small favour rather than a priced job.",
          "Neither is true, and the reason is not commercial sharp practice. A dismantle is a job with its own risks — live refrigerant, condensate that has been sitting in a pan for years, a bracket that was drilled into a wall that has to be made good afterwards, and a machine that has to come down a stairwell without going through a railing. A relocation is two dismantles and one installation, in that order, with a van in the middle.",
          "The published rate card treats both as their own rows for exactly this reason. That makes them visible, comparable and easy to leave out of a bid by accident — which is why the first thing to check on a bulk quotation is whether they are on it.",
        ],
      },
      {
        heading: "What a dismantle actually includes",
        paragraphs: [
          "The job starts before anything is unscrewed. The refrigerant is pumped back into the outdoor unit and the valves are closed, so the pipes can be opened without venting the charge — that is standard practice on every unit we take down, not an optional extra. The power is isolated at the isolator, not at the remote.",
          "Then the indoor unit comes off its bracket, the drain is disconnected and drained into a container rather than onto the floor, the flare nuts are capped, and the pipework is either pulled out or left in the wall, depending on what the building wants. The outdoor unit comes off its bracket, the bracket comes off the wall, and the holes are filled and touched up.",
          "What is left afterwards is the part that surprises clients: the old unit itself, the pipework if it was left in, the packaging, and the question of where all of it goes. Removal from site is not the same as dismantling, and a quotation that says \"dismantle\" without saying whether the machine leaves the building is a quotation with a hole in it.",
        ],
        bullets: [
          "Pump-down and valve isolation before any pipe is opened.",
          "Power isolated at the isolator, condensate drained into a container.",
          "Indoor and outdoor units removed from their brackets, brackets removed.",
          "Wall holes filled and touched up; pipework left in or pulled out as agreed.",
          "Machine removed from site or left for the client — stated, not assumed.",
        ],
      },
      {
        heading: "What the rows say",
        paragraphs: [
          "Dismantling is priced by capacity band on its own approved rows, and cassette relocation is published as a range because the run between the old and new position changes the pipe and drain work. Where a capacity has no published row, the figure is confirmed in writing after a site check rather than estimated on the phone.",
        ],
        table: {
          head: ["Work", "Applies to", "Published rate"],
          rows: [
            ["Dismantling", "Wall-mounted 3.0–3.5 HP", "RM 180"],
            ["Dismantling", "Cassette 3.0–4.5 HP", "RM 280"],
            ["Dismantling", "Cassette 5.0–6.0 HP", "RM 350"],
            ["Relocation", "Cassette 3.0–4.5 HP", "RM 850–910"],
            ["Relocation", "Cassette 5.0–6.0 HP", "RM 1,050"],
            ["Installation (for reference)", "Wall 1.0–1.5 HP · 2.0–2.5 · 3.0–3.5", "RM 360 · 420 · 460"],
            ["Installation (for reference)", "Cassette 1.0–1.5 · 2.0–2.5 · 3.0–3.5 · 4.0–4.5 · 5.0–6.0", "RM 390 · 450 · 520 · 580 · 650"],
          ],
        },
      },
      {
        heading: "Why the quantity discount stops here",
        paragraphs: [
          "The 5–25% ladder applies to two things only: installation charges and servicing charges. Dismantling, relocation, copper, drain, wiring, insulation, trunking, brackets, hacking, transport and disposal are all charged at their published rates, however many units are involved.",
          "That is not a technicality to be argued at invoice stage. It is the reason the ladder can exist at all. A forty-unit strip-out costs forty times the labour and forty times the skip space, and it produces nothing to sell afterwards — the discount is a discount on the repeatable part of the work, not on the removal of an asset the building no longer wants.",
          "The practical consequence for a client comparing quotes is simple: divide the total by the number of units, and check whether the two quotations are discounting the same lines. One bidder applying 15% to everything, including the strip-out, is either about to lose money or about to find a way to make it back later.",
        ],
      },
      {
        heading: "Stripping a floor, or a building",
        paragraphs: [
          "A strip-out at volume is a sequence, not a day. The floor with the easiest access goes first so the crew learns the pipe runs and the lift timings on the cheap units; the machine room or the floor with the tightest riser goes last, when the crew is fast and the building has already seen how the work goes.",
          "Two decisions belong to the building and should be made before work starts: whether pipes stay in the wall or come out, and whether the machines leave the site or are stored for reuse. Both change the labour by hours per unit, and both are close to impossible to change halfway through a floor.",
          "Where a building is being renovated, the strip-out is usually the week before the ceiling closes — after the new positions are marked, before the old pipework is inaccessible. Doing it the other way round means paying twice for access.",
        ],
      },
      {
        heading: "The machine has to go somewhere",
        paragraphs: [
          "Refrigerant is recovered, not released, and the machine is carried out rather than left on a service balcony to rust. Where the client wants it disposed of, that is its own line; where the client wants the old units kept for a second building, they need somewhere dry to sit, because a cassette left on a loading dock for a month will need a wash before it is installed again.",
          "Copper has a value and tends to disappear from skips, which is worth knowing before a site is left unsecured overnight. Where a building has a store room, the simplest arrangement is one lockable space per phase, supervised by whoever holds the keys.",
        ],
      },
      {
        heading: "What a dismantling and relocation quotation must say",
        paragraphs: [
          "Six things, in writing: how many units and of which capacity, whether the machine leaves the site, whether the pipework is pulled out or left in the wall, who makes good the wall, whether the work happens inside the building's working hours, and what happens to the condensate and the refrigerant. Every one of those is a cost, and a quotation that leaves one out has simply moved it to a later conversation.",
          "The same six lines are what a building hands to the next contractor when it asks for the refit quote — which is why a strip-out done with a written scope is cheaper two years later than one done on a handshake.",
        ],
      },
    ],
    ms: [
      {
        heading: "Dua baris yang klien sangka sudah termasuk",
        paragraphs: [
          "Tanggal unit dan pindah unit muncul dalam hampir setiap sebut harga komersial pada saat akhir, dan hampir setiap pertikaian tentangnya bermula daripada andaian yang sama: bahawa membuang unit lama ialah sebahagian daripada memasang yang baharu, dan memindahkan unit ke bilik lain ialah jasa kecil, bukan kerja berharga.",
          "Kedua-duanya tidak benar, dan sebabnya bukan taktik perniagaan. Tanggal unit ialah kerja dengan risikonya sendiri — refrijeran hidup, kondensat yang sudah bertahun dalam dulang, braket yang digerudi ke dinding yang perlu ditampal semula, dan mesin yang perlu diturunkan melalui tangga tanpa merosakkan pagar.",
          "Senarai harga menerima kedua-duanya sebagai baris tersendiri kerana sebab itu. Ia menjadikannya kelihatan, boleh dibandingkan, dan mudah tertinggal secara tidak sengaja — sebab itu perkara pertama untuk diperiksa pada sebut harga pukal ialah sama ada kedua-duanya ada di dalamnya.",
        ],
      },
      {
        heading: "Apa yang sebenarnya termasuk dalam tanggal unit",
        paragraphs: [
          "Kerja bermula sebelum apa-apa dibuka. Refrijeran dipam balik ke unit luaran dan injap ditutup, supaya paip boleh dibuka tanpa melepaskan cas — itu amalan standard pada setiap unit yang kami tanggalkan, bukan tambahan pilihan. Kuasa diasingkan pada isolator, bukan pada alat kawalan jauh.",
          "Kemudian unit dalaman ditanggalkan dari braketnya, saliran dicabut dan dialirkan ke bekas dan bukan ke lantai, nat flare ditutup, dan paip sama ada dicabut atau ditinggalkan dalam dinding, mengikut kehendak bangunan. Unit luaran ditanggalkan, braket dibuka, dan lubang ditutup serta dicat semula.",
          "Yang tinggal selepas itu ialah bahagian yang mengejutkan klien: unit lama itu sendiri, paip jika ditinggalkan, bungkusan, dan persoalan ke mana semuanya pergi. Membuang dari tapak bukan sama dengan menanggalkan, dan sebut harga yang menyebut \"tanggal\" tanpa menyatakan sama ada mesin keluar dari bangunan ialah sebut harga yang berlubang.",
        ],
        bullets: [
          "Pam balik dan pengasingan injap sebelum paip dibuka.",
          "Kuasa diasingkan pada isolator, kondensat dialirkan ke bekas.",
          "Unit dalaman dan luaran ditanggalkan dari braket, braket dibuka.",
          "Lubang dinding ditutup dan dicat; paip ditinggal atau dicabut seperti dipersetujui.",
          "Mesin dibuang dari tapak atau ditinggal untuk klien — dinyatakan, bukan diandaikan.",
        ],
      },
      {
        heading: "Apa yang dikatakan baris kadar",
        paragraphs: [
          "Tanggal unit dinilai mengikut kelas kapasiti pada barisnya sendiri, dan pindah unit cassette diterbitkan sebagai julat kerana jarak antara kedudukan lama dan baharu mengubah kerja paip dan saliran. Jika sesuatu kapasiti tiada baris yang diterbitkan, angkanya disahkan secara bertulis selepas pemeriksaan tapak.",
        ],
        table: {
          head: ["Kerja", "Untuk", "Kadar diterbitkan"],
          rows: [
            ["Tanggal unit", "Dinding 3.0–3.5 HP", "RM 180"],
            ["Tanggal unit", "Cassette 3.0–4.5 HP", "RM 280"],
            ["Tanggal unit", "Cassette 5.0–6.0 HP", "RM 350"],
            ["Pindah unit", "Cassette 3.0–4.5 HP", "RM 850–910"],
            ["Pindah unit", "Cassette 5.0–6.0 HP", "RM 1,050"],
            ["Pemasangan (rujukan)", "Dinding 1.0–1.5 · 2.0–2.5 · 3.0–3.5", "RM 360 · 420 · 460"],
            ["Pemasangan (rujukan)", "Cassette 1.0–1.5 · 2.0–2.5 · 3.0–3.5 · 4.0–4.5 · 5.0–6.0", "RM 390 · 450 · 520 · 580 · 650"],
          ],
        },
      },
      {
        heading: "Mengapa diskaun kuantiti berhenti di sini",
        paragraphs: [
          "Tangga 5–25% terpakai pada dua perkara sahaja: caj pemasangan dan caj servis. Tanggal unit, pindah unit, tembaga, saliran, wayar, penebat, trunking, braket, hacking, pengangkutan dan pelupusan semuanya dicaj pada kadar yang diterbitkan, berapa banyak pun unit terlibat.",
          "Itu bukan hal teknikal untuk dihujah pada peringkat invois. Itulah sebabnya tangga itu boleh wujud. Tanggal empat puluh unit menelan empat puluh kali kerja dan empat puluh kali ruang pelupusan, dan ia tidak menghasilkan apa-apa untuk dijual semula.",
          "Kesan praktikalnya mudah: bahagikan jumlah dengan bilangan unit, dan periksa sama ada kedua-dua sebut harga mendiskaun baris yang sama. Pembida yang mengenakan 15% pada semua perkara, termasuk tanggal unit, sama ada akan rugi atau akan mencari jalan untuk mengambilnya balik kemudian.",
        ],
      },
      {
        heading: "Menanggalkan satu tingkat, atau satu bangunan",
        paragraphs: [
          "Tanggal pada skala besar ialah urutan, bukan sehari. Tingkat dengan akses paling mudah didahulukan supaya krew belajar laluan paip dan waktu lif pada unit yang murah; bilik mesin atau tingkat dengan riser paling sempit dibuat terakhir.",
          "Dua keputusan milik bangunan dan perlu dibuat sebelum kerja bermula: sama ada paip kekal dalam dinding atau dicabut, dan sama ada mesin dibuang atau disimpan untuk digunakan semula. Kedua-duanya mengubah kerja berjam-jam setiap unit.",
          "Jika bangunan diubah suai, tanggal biasanya minggu sebelum siling ditutup — selepas kedudukan baharu ditanda, sebelum paip lama tidak lagi boleh dicapai.",
        ],
      },
      {
        heading: "Mesin itu perlu pergi ke suatu tempat",
        paragraphs: [
          "Refrijeran dipulihkan, bukan dilepaskan, dan mesin dibawa keluar dan bukan ditinggalkan di balkoni servis untuk berkarat. Jika klien mahu ia dilupuskan, itu baris tersendiri; jika mahu disimpan untuk bangunan kedua, ia perlu tempat kering.",
          "Tembaga ada nilainya dan cenderung hilang dari tempat buangan, yang wajar diketahui sebelum tapak dibiarkan tidak berkunci semalaman. Jika ada stor, aturan paling mudah ialah satu ruang berkunci setiap fasa yang dijaga oleh pemegang kunci.",
        ],
      },
      {
        heading: "Apa yang mesti dinyatakan dalam sebut harga tanggal dan pindah",
        paragraphs: [
          "Enam perkara, secara bertulis: berapa unit dan kapasiti apa, sama ada mesin keluar dari tapak, sama ada paip dicabut atau ditinggal, siapa menampal dinding, sama ada kerja berlaku dalam waktu bangunan, dan apa yang berlaku pada kondensat serta refrijeran.",
          "Enam baris yang sama itulah yang diserahkan bangunan kepada kontraktor seterusnya apabila meminta sebut harga pemasangan semula — sebab itu tanggal yang dibuat dengan skop bertulis lebih murah dua tahun kemudian.",
        ],
      },
    ],
    zh: [
      {
        heading: "客户以为已经包含的两行",
        paragraphs: [
          "拆机与移机几乎总是在商业报价的最后才出现，而围绕它们的争议几乎都来自同一个假设：把旧机搬走是装新机的一部分，把机器挪到另一个房间是顺手的人情，而不是计价的工作。",
          "两者都不是，原因并不是商业套路。拆机是有自己风险的工作 —— 带压的冷媒、在接水盘里积了好几年的冷凝水、钻孔的支架要在事后修补的墙，以及必须从楼梯间抬下去而不能撞坏栏杆的机器。",
          "公布价目把两者都单列，正是这个原因。单列让它们可见、可比，也容易在投标时被无意漏掉 —— 所以看批量报价，第一件事就是看这两项在不在里面。",
        ],
      },
      {
        heading: "拆机实际包含什么",
        paragraphs: [
          "工作在拧第一颗螺丝之前就开始了。冷媒先收回到室外机，阀门关闭，管路才能在不排放冷媒的情况下打开 —— 这是我们拆每一台机器的标准做法，不是可选项。电源在隔离开关处切断，而不是在遥控器上关掉。",
          "然后室内机从支架上取下，排水管拆开并把水放进容器而不是地上，喇叭口加塞封好，管路按业主意思抽出或留在墙里。室外机下架、支架拆下、墙洞填补并补漆。",
          "之后留下的是让客户意外的那部分：旧机本体、留下的管路、包装，以及它们去哪儿的问题。「从现场搬走」不等于「拆下来」，一份只写「拆机」却没说机器是否离开大楼的报价，就是有窟窿的报价。",
        ],
        bullets: [
          "开管前先收回冷媒并关闭阀门。",
          "电源在隔离开关切断，冷凝水放进容器。",
          "室内机与室外机下架，支架一并拆除。",
          "墙洞填补补漆；管路按约定抽出或留在墙内。",
          "机器搬离现场或留给客户 —— 写明，而不是默认。",
        ],
      },
      {
        heading: "价目行怎么写的",
        paragraphs: [
          "拆机按匹数段在独立核准行上计价；天花机移机公布为一个区间，因为旧位置与新位置之间的走线会改变铜管与排水的工作量。若某个匹数没有公布行，价格在勘察后以书面确认，而不是电话里报一个数。",
        ],
        table: {
          head: ["工作", "适用", "公布价"],
          rows: [
            ["拆机", "壁挂机 3.0–3.5 匹", "RM 180"],
            ["拆机", "天花机 3.0–4.5 匹", "RM 280"],
            ["拆机", "天花机 5.0–6.0 匹", "RM 350"],
            ["移机", "天花机 3.0–4.5 匹", "RM 850–910"],
            ["移机", "天花机 5.0–6.0 匹", "RM 1,050"],
            ["安装（参考）", "壁挂 1.0–1.5 · 2.0–2.5 · 3.0–3.5", "RM 360 · 420 · 460"],
            ["安装（参考）", "天花 1.0–1.5 · 2.0–2.5 · 3.0–3.5 · 4.0–4.5 · 5.0–6.0", "RM 390 · 450 · 520 · 580 · 650"],
          ],
        },
      },
      {
        heading: "为什么数量折扣到此为止",
        paragraphs: [
          "5–25% 的阶梯只打在两件事上：安装费与保养费。拆机、移机、铜管、排水、电线、保温、线槽、支架、打墙、运输与清运，无论多少台，都按公布价收取。",
          "这不是到开票时才来争的技术细节，而是这条阶梯之所以能存在的原因。四十台的拆机花掉四十倍的工时和四十倍的清运空间，而且拆完没有任何东西可以再卖。",
          "对比较报价的客户来说，结论很简单：把总额除以台数，再看两份报价打折的是不是同一批行。一个把 15% 打在全部项目上（包括拆机）的投标方，要么准备亏钱，要么准备以后找回来。",
        ],
      },
      {
        heading: "拆一层，还是拆一栋",
        paragraphs: [
          "批量拆机是一个顺序，不是一天。先从进出最容易的那层开始，班组在便宜的机器上熟悉管路与电梯时间；机房或竖井最窄的那层放在最后。",
          "两件事属于大楼，必须在开工前定：管路是留在墙里还是抽出，机器是搬离现场还是留着再用。两者都会成小时地改变每台的人工，而且在一层做到一半时几乎改不动。",
          "如果大楼正在装修，拆机通常安排在吊顶封板前的那一周 —— 新位置标好之后、旧管路再也够不着之前。顺序反过来，就要为进出条件付两次钱。",
        ],
      },
      {
        heading: "机器总得有个地方去",
        paragraphs: [
          "冷媒回收而不是排放，机器抬走而不是丢在服务平台上生锈。客户要我们清运，那是单独一行；客户想把旧机留给下一栋楼，就需要一个干燥的地方 —— 在卸货区放一个月的天花机，重新安装前得先洗一遍。",
          "铜有价，也容易从废料堆里消失，这点值得在工地过夜无人看守之前知道。如果大楼有储藏室，最省事的安排是每一期一个可上锁的空间，由持钥匙的人看管。",
        ],
      },
      {
        heading: "拆机与移机的报价必须写明什么",
        paragraphs: [
          "六件事，书面写清：多少台、什么匹数；机器是否搬离现场；管路是抽出还是留在墙内；墙洞由谁修补；施工是否在大楼允许的时段内；冷凝水与冷媒如何处理。每一件都是成本，报价漏掉哪一件，只是把它推到后面再谈。",
          "同样这六行，也是大楼在要重新安装报价时交给下一个承包商的内容 —— 所以按书面范围做的拆机，两年后比握手成交的那次便宜。",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "Is dismantling included in the installation price?",
        answer:
          "No. Dismantling is its own approved row — RM 180 for a 3.0–3.5 HP wall unit, RM 280 for a cassette up to 4.5 HP and RM 350 from 5.0 HP. It is listed separately so the installation figure stays comparable between quotations.",
      },
      {
        question: "Does the bulk discount apply to dismantling or relocation?",
        answer:
          "No. The 5–25% ladder applies to installation charges and servicing charges only. Dismantling, relocation, copper, drain work, transport and disposal are charged at their published rates at any quantity.",
      },
      {
        question: "Does the old unit leave the site?",
        answer:
          "Only if the quotation says so. Removal from site is a separate line from taking the machine down, and a written quotation states which one is being bought.",
      },
      {
        question: "What happens to the refrigerant when a unit is taken down?",
        answer:
          "It is pumped back into the outdoor unit and the valves are closed before any pipe is opened, so the charge is not vented. That is standard practice on every dismantle, not an add-on.",
      },
      {
        question: "Can the units be reinstalled in another building?",
        answer:
          "Usually yes, if they are stored dry and the pipework is replaced rather than reused across buildings. The new installation is quoted from the installation rows; the move itself is quoted as a relocation.",
      },
      {
        question: "Are wall holes and paint damage made good?",
        answer:
          "Bracket holes are filled and touched up as part of the dismantle. Larger making-good — patching a whole wall, repainting a room — is agreed separately before the work starts.",
      },
    ],
    ms: [
      {
        question: "Adakah tanggal unit termasuk dalam harga pemasangan?",
        answer:
          "Tidak. Tanggal unit ialah baris tersendiri — RM 180 untuk unit dinding 3.0–3.5 HP, RM 280 untuk cassette hingga 4.5 HP dan RM 350 dari 5.0 HP. Ia disenaraikan berasingan supaya angka pemasangan kekal boleh dibandingkan.",
      },
      {
        question: "Adakah diskaun pukal terpakai pada tanggal atau pindah unit?",
        answer:
          "Tidak. Tangga 5–25% terpakai pada caj pemasangan dan caj servis sahaja. Tanggal, pindah, tembaga, kerja saliran, pengangkutan dan pelupusan dicaj pada kadar yang diterbitkan pada apa jua kuantiti.",
      },
      {
        question: "Adakah unit lama dibawa keluar dari tapak?",
        answer:
          "Hanya jika sebut harga menyatakannya. Membuang dari tapak ialah baris berasingan daripada menanggalkan mesin.",
      },
      {
        question: "Apa berlaku pada refrijeran apabila unit ditanggalkan?",
        answer:
          "Ia dipam balik ke unit luaran dan injap ditutup sebelum paip dibuka, supaya cas tidak dilepaskan. Itu amalan standard pada setiap tanggal, bukan tambahan.",
      },
      {
        question: "Bolehkah unit dipasang semula di bangunan lain?",
        answer:
          "Biasanya boleh, jika disimpan kering dan paip diganti dan bukan digunakan semula merentas bangunan. Pemasangan baharu disebut dari baris pemasangan; pemindahan itu sendiri disebut sebagai pindah unit.",
      },
      {
        question: "Adakah lubang dinding dan cat dipulihkan?",
        answer:
          "Lubang braket ditutup dan dicat semula sebagai sebahagian daripada tanggal. Pemulihan lebih besar — menampal seluruh dinding, mengecat semula bilik — dipersetujui berasingan sebelum kerja bermula.",
      },
    ],
    zh: [
      {
        question: "拆机包含在安装价里吗？",
        answer:
          "不包含。拆机是独立核准行 —— 壁挂机 3.0–3.5 匹 RM 180、天花机 4.5 匹以下 RM 280、5.0 匹起 RM 350。单列出来，安装价才能在不同报价之间比较。",
      },
      {
        question: "批量折扣适用于拆机或移机吗？",
        answer:
          "不适用。5–25% 的阶梯只打在安装费与保养费上。拆机、移机、铜管、排水工程、运输与清运，无论多少台都按公布价收取。",
      },
      {
        question: "旧机会搬离现场吗？",
        answer: "只有报价写明才会。从现场搬走与把机器拆下来是两回事，书面报价会写清买的是哪一项。",
      },
      {
        question: "拆机时冷媒怎么处理？",
        answer: "先收回到室外机并关闭阀门，才打开管路，冷媒不会被排放。这是每次拆机的标准做法，不是加购项。",
      },
      {
        question: "旧机可以再装到另一栋楼吗？",
        answer:
          "通常可以，前提是干燥存放，并且跨楼不重复使用旧管路。新安装按安装价目计，搬运本身按移机计。",
      },
      {
        question: "墙洞和油漆会修补吗？",
        answer: "支架孔洞在拆机范围内填补补漆。更大范围的修补 —— 整面墙批灰、整间重刷 —— 在开工前另行约定。",
      },
    ],
  },
  related: {
    services: ["installation", "commercial"],
    problems: ["notCooling"],
    posts: ["bulk-aircond-installation-malaysia", "aircond-dismantle-and-relocate"],
  },
};

export default post;
