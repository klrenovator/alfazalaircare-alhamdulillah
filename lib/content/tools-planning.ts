import type { ToolContent } from "@/lib/content/tools-types";

/**
 * Supporting copy for the gas top-up estimator and the multi-room planner.
 *
 * Every figure quoted here is on the approved price list and every claim is one
 * the crew can keep: the top-up is a starting figure until the leak test is
 * done, and the planner stops at 3.5 HP for wall-mounted because that is where
 * the published table stops.
 */
export const planningToolContent: Record<string, ToolContent> = {
  "aircon-gas-top-up-estimator": {
    intro: {
      en: [
        "Gas is the one part of air-conditioning that is priced by pressure rather than by machine, and that is where quotes get vague. \"Top-up gas RM 150\" tells you nothing about how many PSI you are paying for, which gas is going in, or whether anyone looked for the leak that emptied the system in the first place.",
        "This estimator uses the approved per-PSI rows — R22 at RM 2.50 per PSI, R32 and R410A at RM 3.00 per PSI — so the arithmetic is visible: pressure added, times the rate, times the number of units. It is a starting figure, because the final charge depends on what the system actually takes once the gauges are on it.",
      ],
      ms: [
        "Gas ialah satu bahagian penghawa dingin yang dihargakan mengikut tekanan, bukan mesin, dan di situlah sebut harga menjadi kabur. \"Tambah gas RM 150\" tidak memberitahu berapa PSI anda bayar, gas apa yang dimasukkan, atau sama ada sesiapa mencari kebocoran yang mengosongkan sistem itu.",
        "Penganggar ini menggunakan baris rasmi setiap PSI — R22 pada RM 2.50 setiap PSI, R32 dan R410A pada RM 3.00 setiap PSI — jadi kiraannya jelas: tekanan ditambah, kali kadar, kali bilangan unit. Ia angka permulaan, kerana caj akhir bergantung pada apa yang sistem benar-benar terima apabila tolok dipasang.",
      ],
      zh: [
        "冷媒是空调里唯一按压力而不是按机器计价的部分，报价含糊也多半出在这里。“加冷媒 RM 150”既没说付的是多少 PSI，也没说是哪种冷媒，更没说有没有人去找那个把冷媒漏光的漏点。",
        "这个估算器用核准的每 PSI 价目 —— R22 每 PSI RM 2.50，R32 与 R410A 每 PSI RM 3.00 —— 算法摆在明面上：补充的压力 × 费率 × 台数。它只是起步价，因为最终充注量取决于接上压力表后系统实际吃进多少。",
      ],
    },
    steps: {
      en: [
        "Read the refrigerant on the indoor unit's nameplate — R22, R32 or R410A. It is printed next to the model number.",
        "Enter how many PSI the system is short. The technician's gauge reading tells you this; if you do not know it, leave the default and treat the result as an illustration.",
        "Set the number of units on the same visit.",
        "Send the summary to WhatsApp so the crew arrives knowing which gas and roughly how much.",
      ],
      ms: [
        "Baca refrigeran pada plat nama unit dalam — R22, R32 atau R410A. Ia tercetak di sebelah nombor model.",
        "Masukkan berapa PSI sistem kurang. Bacaan tolok juruteknik yang menentukannya; jika anda tidak tahu, biarkan nilai lalai dan anggap hasilnya sebagai gambaran.",
        "Tetapkan bilangan unit dalam lawatan sama.",
        "Hantar ringkasan ke WhatsApp supaya kru tiba dengan mengetahui gas mana dan lebih kurang berapa banyak.",
      ],
      zh: [
        "看室内机铭牌上的冷媒型号 —— R22、R32 或 R410A，就印在型号旁边。",
        "填入系统差多少 PSI。这要由技师的表压读数决定；不知道就保留默认值，把结果当作示意。",
        "设定同一次上门的台数。",
        "把摘要发到 WhatsApp，让上门的人先知道是哪种冷媒、大约要多少。",
      ],
    },
    method: {
      en: [
        "The rate comes from the approved price list: R22 is a starting RM 2.50 per PSI, R32 and R410A are a starting RM 3.00 per PSI. The tool multiplies that rate by the PSI you enter and by the number of units, and it labels the result \"from\" because the row itself is a starting price, not a fixed one.",
        "What it deliberately does not do is guess the repair. If the leak test finds a leak, the repair is a separate approved row — minor copper leak from RM 180, major refrigerant leak from RM 300 — and it is quoted before anything is cut or replaced. Adding gas to a leaking system works for a few weeks and then the same money is spent again.",
      ],
      ms: [
        "Kadar diambil daripada senarai harga yang diluluskan: R22 bermula RM 2.50 setiap PSI, R32 dan R410A bermula RM 3.00 setiap PSI. Alat ini mendarab kadar itu dengan PSI yang anda masukkan dan bilangan unit, dan melabelkan hasilnya \"dari\" kerana baris itu sendiri harga permulaan, bukan harga tetap.",
        "Apa yang sengaja tidak dilakukan ialah meneka pembaikan. Jika ujian kebocoran menemui kebocoran, pembaikan ialah baris berasingan yang diluluskan — kebocoran tembaga kecil dari RM 180, kebocoran besar dari RM 300 — dan ia disebut sebelum apa-apa dipotong atau diganti. Menambah gas pada sistem yang bocor berkesan beberapa minggu, kemudian wang yang sama dibelanjakan lagi.",
      ],
      zh: [
        "费率取自核准价目：R22 为每 PSI RM 2.50 起，R32 与 R410A 为每 PSI RM 3.00 起。工具把费率乘以你填入的 PSI 与台数，并把结果标为“起”，因为该行本身就是起步价，不是固定价。",
        "它刻意不去猜维修费。若测漏发现泄漏，维修是另一条核准价目 —— 铜管小漏 RM 180 起，严重冷媒泄漏 RM 300 起 —— 且在任何切割或更换之前先报价。给漏气的系统加冷媒，撑几周，然后同一笔钱再花一次。",
      ],
    },
    example: {
      en: "One wall-mounted unit on R32 that is short by 12 PSI comes to RM 36 as a starting figure (12 × RM 3.00). If the leak test finds a leaking flare, the repair is quoted on its own row before the gas goes back in — and then the gas is included in that job, not charged twice.",
      ms: "Satu unit dinding pada R32 yang kurang 12 PSI berjumlah RM 36 sebagai angka permulaan (12 × RM 3.00). Jika ujian kebocoran menemui flare bocor, pembaikan disebut pada barisnya sendiri sebelum gas dimasukkan semula — dan gas itu termasuk dalam kerja tersebut, bukan dicaj dua kali.",
      zh: "一台使用 R32 的壁挂机若差 12 PSI，起步价是 RM 36（12 × RM 3.00）。如果测漏发现喇叭口渗漏，维修会按自己的价目先报，然后才加回冷媒 —— 冷媒算在那次维修里，不会收两次。",
    },
    notes: {
      en: [
        "A system that needs gas more than once a year has a leak. Topping it up again is the expensive way to keep it running.",
        "R32 and R410A are charged by weight on larger systems; the per-PSI figure is the workshop shorthand for a small split unit, and the quotation states which method applies.",
        "Ask what pressure the system was left at. It is the one number that tells you whether the job was done or just billed.",
      ],
      ms: [
        "Sistem yang memerlukan gas lebih daripada sekali setahun mempunyai kebocoran. Menambah lagi ialah cara mahal untuk memastikannya berjalan.",
        "R32 dan R410A dicaj mengikut berat pada sistem lebih besar; angka setiap PSI ialah kependekan bengkel untuk unit split kecil, dan sebut harga menyatakan kaedah mana yang dipakai.",
        "Tanya berapa tekanan sistem ditinggalkan. Itulah satu angka yang memberitahu sama ada kerja benar-benar dibuat atau hanya dibilkan.",
      ],
      zh: [
        "一年要加不止一次冷媒的系统，就是有漏点。再加一次，只是用更贵的方式让它继续转。",
        "较大系统上的 R32 与 R410A 按重量充注；每 PSI 的算法是小匹数分体机的行业简写，报价单会写明采用哪一种。",
        "问一句系统最后被留在多少压力。这一个数字，能看出活到底做了，还是只是开了单。",
      ],
    },
    faqs: {
      en: [
        {
          question: "How much does aircon gas top-up cost in Malaysia?",
          answer:
            "On our approved list a top-up starts at RM 2.50 per PSI for R22 and RM 3.00 per PSI for R32 and R410A. A typical single wall unit that is 10 PSI short therefore starts around RM 25–30, and the exact figure is confirmed once the gauges are on the system and the leak test is done.",
        },
        {
          question: "Is it worth topping up gas without fixing the leak?",
          answer:
            "No. A sealed system does not consume gas — if it is low, it is leaking. A top-up buys weeks, not months, and the same gas is paid for again. The leak test and the repair come first; the gas goes back in afterwards, included in that job.",
        },
        {
          question: "Do you charge for the gas separately after a repair?",
          answer:
            "No. When the repair is what emptied the system, the refrigerant needed to refill it belongs to that repair and is quoted with it. Gas is only a separate line when the system is sound and simply low.",
        },
      ],
      ms: [
        {
          question: "Berapa kos tambah gas aircond di Malaysia?",
          answer:
            "Pada senarai lulusan kami, tambah gas bermula RM 2.50 setiap PSI untuk R22 dan RM 3.00 setiap PSI untuk R32 dan R410A. Unit dinding tunggal yang kurang 10 PSI lazimnya bermula sekitar RM 25–30, dan angka tepat disahkan apabila tolok dipasang dan ujian kebocoran dibuat.",
        },
        {
          question: "Adakah berbaloi tambah gas tanpa membaiki kebocoran?",
          answer:
            "Tidak. Sistem tertutup tidak menggunakan gas — jika rendah, ia bocor. Tambah gas membeli beberapa minggu, bukan bulan, dan gas yang sama dibayar lagi. Ujian kebocoran dan pembaikan didahulukan; gas dimasukkan semula selepas itu, termasuk dalam kerja tersebut.",
        },
        {
          question: "Adakah gas dicaj berasingan selepas pembaikan?",
          answer:
            "Tidak. Apabila pembaikan itulah yang mengosongkan sistem, refrigeran untuk mengisinya semula tergolong dalam pembaikan itu dan disebut bersama. Gas hanya baris berasingan apabila sistem sihat dan cuma rendah.",
        },
      ],
      zh: [
        {
          question: "马来西亚加冷媒要多少钱？",
          answer:
            "按我们的核准价目，R22 每 PSI RM 2.50 起，R32 与 R410A 每 PSI RM 3.00 起。一台差 10 PSI 的壁挂机，起步价大约 RM 25–30；接上压力表并完成测漏后，才会确认准确金额。",
        },
        {
          question: "不修漏点只加冷媒，值得吗？",
          answer:
            "不值得。密闭系统不会“消耗”冷媒 —— 少了就是漏了。加一次只买到几周，不是几个月，同一笔钱还要再付。测漏与维修要先做，冷媒在之后加回，算在那次维修里。",
        },
        {
          question: "维修之后冷媒还要另外收费吗？",
          answer:
            "不另收。如果正是那次维修把系统放空的，回填所需的冷媒属于该次维修，一并报价。只有在系统本身完好、只是偏低时，冷媒才是单独一行。",
        },
      ],
    },
  },

  "multi-room-aircon-planner": {
    intro: {
      en: [
        "A whole-house installation is usually quoted as one lump figure, which is why it is hard to check. This planner breaks it down the way the work actually happens: each room gets a cooling load, the standard horsepower that covers that load, and the published installation price for that horsepower band. The total at the end is the sum of those rows, not an average.",
        "It also shows the room where the arithmetic stops. Wall-mounted units on the approved table end at 3.5 HP, so a large living room that needs more is marked for a site check rather than quietly priced as if a bigger wall unit existed.",
      ],
      ms: [
        "Pemasangan seluruh rumah lazimnya disebut sebagai satu angka, dan sebab itu ia sukar disemak. Perancang ini memecahkannya mengikut cara kerja sebenarnya: setiap bilik mendapat beban penyejukan, kuasa kuda standard yang menampungnya, dan harga pemasangan yang diterbitkan bagi kategori kuasa kuda itu. Jumlah di hujung ialah hasil tambah baris itu, bukan purata.",
        "Ia juga menunjukkan bilik di mana kiraan berhenti. Unit dinding pada jadual lulusan berakhir pada 3.5 HP, jadi ruang tamu besar yang memerlukan lebih ditanda untuk pemeriksaan tapak, bukan dihargakan senyap seolah-olah unit dinding lebih besar wujud.",
      ],
      zh: [
        "整间屋子的安装通常只报一个总价，所以很难查。这个规划器按工程实际发生的方式拆开：每间房先得制冷负荷，再得覆盖该负荷的标准匹数，最后套上该匹数档公开的安装价。最后的合计是这些行相加，不是平均值。",
        "它也会指出算不下去的那间房。核准表上的壁挂机止于 3.5 匹，所以需要更大的客厅会被标为看场，而不是悄悄按“更大的壁挂机”报价。",
      ],
    },
    steps: {
      en: [
        "Add one row per room and enter its floor area in square metres.",
        "Choose how the room is used — a kitchen carries more load than a bedroom of the same size.",
        "Say how much sun the windows get. Afternoon sun on glass is often what pushes a room over the next capacity.",
        "Read the per-room advice, then send the summary to WhatsApp. The crew confirms the site before anything is ordered.",
      ],
      ms: [
        "Tambah satu baris bagi setiap bilik dan masukkan luas lantainya dalam meter persegi.",
        "Pilih kegunaan bilik — dapur membawa beban lebih daripada bilik tidur yang sama saiz.",
        "Nyatakan berapa banyak matahari masuk melalui tingkap. Matahari petang pada kaca sering mendorong bilik ke kapasiti seterusnya.",
        "Baca nasihat setiap bilik, kemudian hantar ringkasan ke WhatsApp. Kru mengesahkan tapak sebelum apa-apa ditempah.",
      ],
      zh: [
        "每间房加一行，填入以平方米计的楼面面积。",
        "选择房间用途 —— 同样大小的厨房，负荷比卧室高。",
        "说明窗户日照多少。玻璃上的下午西晒，往往就是把房间推到下一档容量的原因。",
        "看清每间房的建议，把摘要发到 WhatsApp。订购之前，师傅会先确认现场。",
      ],
    },
    method: {
      en: [
        "Each room runs through the same cooling-load model as the BTU calculator: a floor-area base chosen by room use, adjusted for ceiling height, occupants, glazing and sun, equipment heat and envelope quality. The load is rounded up to the next standard capacity, and that capacity is mapped to its nominal horsepower — a 24,000 BTU/hr unit is 2.5 HP here, as it is in the shop.",
        "The price rows come straight from the approved installation table: wall-mounted 1.0–1.5 HP RM 360, 2.0–2.5 HP RM 420, 3.0–3.5 HP RM 460; ceiling cassette from RM 390 to RM 650. Where a room needs more than the wall table carries, the planner says so instead of inventing a figure.",
      ],
      ms: [
        "Setiap bilik melalui model beban penyejukan yang sama seperti kalkulator BTU: asas luas lantai mengikut kegunaan bilik, disesuaikan untuk ketinggian siling, penghuni, kaca dan matahari, haba peralatan dan kualiti sampul. Beban dibundarkan ke kapasiti standard seterusnya, dan kapasiti itu dipetakan kepada kuasa kuda nominal — unit 24,000 BTU/jam ialah 2.5 HP di sini, seperti di kedai.",
        "Baris harga diambil terus daripada jadual pemasangan yang diluluskan: dinding 1.0–1.5 HP RM 360, 2.0–2.5 HP RM 420, 3.0–3.5 HP RM 460; cassette siling dari RM 390 hingga RM 650. Jika bilik memerlukan lebih daripada yang jadual dinding tampung, perancang menyatakannya dan tidak mereka angka.",
      ],
      zh: [
        "每间房都走与 BTU 计算器相同的制冷负荷模型：按用途取面积基准，再按净高、人数、玻璃与日照、设备发热与围护质量调整。负荷向上取到下一个标准容量，再映射到名义匹数 —— 24,000 BTU/小时在这里就是 2.5 匹，和店里标的一样。",
        "价格行直接取自核准安装表：壁挂 1.0–1.5 匹 RM 360、2.0–2.5 匹 RM 420、3.0–3.5 匹 RM 460；天花机 RM 390 至 RM 650。若某间房超出壁挂表能承载的范围，规划器会直接说明，而不是硬编一个数字。",
      ],
    },
    example: {
      en: "A 12 m² bedroom with some sun lands at 1.0–1.5 HP and RM 360. A 22 m² living room with strong afternoon sun lands at 2.0–2.5 HP and RM 420. Two units, RM 780 in installation labour — and if the living room instead came out above 3.5 HP, that row would read \"quoted after a look\" and the total would cover the bedroom only.",
      ms: "Bilik tidur 12 m² dengan sedikit matahari jatuh pada 1.0–1.5 HP dan RM 360. Ruang tamu 22 m² dengan matahari petang kuat jatuh pada 2.0–2.5 HP dan RM 420. Dua unit, RM 780 buruh pemasangan — dan jika ruang tamu itu melebihi 3.5 HP, baris itu akan tertulis \"disebut selepas pemeriksaan\" dan jumlah hanya meliputi bilik tidur.",
      zh: "12 平方米、有些日照的卧室落在 1.0–1.5 匹、RM 360；22 平方米、下午西晒强的客厅落在 2.0–2.5 匹、RM 420。两台，安装工费 RM 780 —— 若客厅算出来超过 3.5 匹，那一行会写“看场后报价”，合计只包含卧室。",
    },
    notes: {
      en: [
        "Two rooms can be served by two units or by one cassette on a duct — the second needs a ceiling void and is quoted after a look, so the planner does not pretend to price it.",
        "Multi-split systems change the copper and the wiring runs; the per-unit installation rows still apply to each indoor unit, and the extra pipe is charged per foot.",
        "Book the rooms on one visit. The labour rows are per unit on the same visit, and a second visit for one room costs a second trip.",
      ],
      ms: [
        "Dua bilik boleh dilayan oleh dua unit atau satu cassette berduk — yang kedua memerlukan ruang siling dan disebut selepas pemeriksaan, jadi perancang tidak berpura-pura menghargakannya.",
        "Sistem multi-split mengubah laluan tembaga dan pendawaian; baris pemasangan seunit masih terpakai bagi setiap unit dalam, dan paip tambahan dicaj setiap kaki.",
        "Tempah bilik-bilik dalam satu lawatan. Baris buruh ialah seunit dalam lawatan sama, dan lawatan kedua untuk satu bilik bermakna perjalanan kedua.",
      ],
      zh: [
        "两间房可以用两台机器，也可以用一台天花机接风管 —— 后者需要天花板空间，看场后才能报价，所以规划器不会假装算得出来。",
        "多联机系统会改变铜管与电线的走法；每台室内机仍按单台安装价，额外的管道按尺计。",
        "把房间安排在同一次上门。工费按同一次上门的台数计，为一间房再跑一趟，就是第二趟的成本。",
      ],
    },
    faqs: {
      en: [
        {
          question: "How much does it cost to install aircon in a whole house?",
          answer:
            "On the published rows, three bedrooms and a living room at 1.0–2.5 HP come to RM 1,560 in installation labour (four units at RM 360–420), before any extra pipe, hacking or a second outdoor position. Add the unit prices themselves and any work beyond the free 7 ft copper, 10 ft drain and their casing.",
        },
        {
          question: "How many aircon units does a house need?",
          answer:
            "One per room that needs cooling, sized individually. A planner total of four units for four rooms is normal; the mistake is buying one oversized unit and expecting it to reach two rooms through an open door, which cools neither properly.",
        },
        {
          question: "Why does the planner stop at 3.5 HP for wall-mounted units?",
          answer:
            "Because wall-mounted split units are not manufactured above 3.5 HP. A room that needs more is served by a ceiling cassette or by two smaller wall units, and both are priced after the ceiling void or the second position has been seen.",
        },
      ],
      ms: [
        {
          question: "Berapa kos memasang aircond untuk seluruh rumah?",
          answer:
            "Pada baris yang diterbitkan, tiga bilik tidur dan satu ruang tamu pada 1.0–2.5 HP berjumlah RM 1,560 buruh pemasangan (empat unit pada RM 360–420), sebelum paip tambahan, pemecahan dinding atau kedudukan luar kedua. Tambah harga unit itu sendiri dan sebarang kerja melebihi 7 kaki tembaga, 10 kaki saliran dan sarungnya yang percuma.",
        },
        {
          question: "Berapa unit aircond diperlukan sebuah rumah?",
          answer:
            "Satu bagi setiap bilik yang perlu disejukkan, disaizkan secara berasingan. Jumlah empat unit untuk empat bilik adalah normal; kesilapannya ialah membeli satu unit terlalu besar dan mengharapkannya sampai ke dua bilik melalui pintu terbuka, yang tidak menyejukkan mana-mana dengan betul.",
        },
        {
          question: "Mengapa perancang berhenti pada 3.5 HP untuk unit dinding?",
          answer:
            "Kerana unit split dinding tidak dikilangkan melebihi 3.5 HP. Bilik yang memerlukan lebih dilayan oleh cassette siling atau dua unit dinding lebih kecil, dan kedua-duanya dihargakan selepas ruang siling atau kedudukan kedua dilihat.",
        },
      ],
      zh: [
        {
          question: "整间屋子装空调要多少钱？",
          answer:
            "按公开价目，三间卧室加一个客厅、1.0–2.5 匹，安装工费合计 RM 1,560（四台，RM 360–420），这不含额外管道、打墙或第二个室外位置。还要加上机器本身，以及超出免费 7 英尺铜管、10 英尺排水管与线槽的部分。",
        },
        {
          question: "一间屋子需要几台空调？",
          answer:
            "每个需要制冷的房间一台，各自按面积定容量。四间房四台是正常的；真正的错误是买一台超大机器，指望它隔着打开的门吹到两间房 —— 结果两间都不凉。",
        },
        {
          question: "为什么壁挂机在 3.5 匹就停？",
          answer:
            "因为壁挂分体机不生产 3.5 匹以上的机型。需要更大的房间改用天花机，或两台较小的壁挂机，两者都要在看天花板空间或第二个机位后定价。",
        },
      ],
    },
  },
};
