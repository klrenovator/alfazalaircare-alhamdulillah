import type { BlogPost } from "@/lib/content/types";

const post: BlogPost = {
  slug: "commercial-vs-residential-aircond-service",
  categoryKey: "commercial",
  category: { en: "Commercial", ms: "Komersial", zh: "商业" },
  title: {
    en: "Commercial and residential air-cond service are not the same job",
    ms: "Servis aircond komersial dan kediaman bukan kerja yang sama",
    zh: "商业冷气保养和住家保养，不是同一件事",
  },
  excerpt: {
    en: "Same refrigerant, same faults, different constraints: access hours, downtime, records, and who signs off. That changes the price and the schedule.",
    ms: "Refrigeran sama, kerosakan sama, kekangan berbeza: waktu akses, masa henti, rekod, dan siapa yang meluluskan. Itu mengubah harga dan jadual.",
    zh: "同样的冷媒、同样的故障，但约束不同：作业时间、停机、记录、谁签字。价格和排期就跟着变。",
  },
  date: "2026-11-30",
  readingMinutes: 4,
  image: {
    src: "/blog/commercial-vs-residential-aircond-service.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A technician servicing a ceiling cassette air-cond in an open-plan office while staff work at desks below",
      ms: "Juruteknik menservis aircond cassette siling di pejabat terbuka sementara kakitangan bekerja di meja bawah",
      zh: "技师在开放式办公室维修天花卡式冷气，下方员工照常办公",
    },
  },
  body: {
    en: [
      {
        heading: "The equipment is different before the work even starts",
        paragraphs: [
          "A home is mostly wall-mounted split units. Commercial premises are usually ceiling cassettes, ceiling-suspended units or floor-standers, sometimes on a small multi-split outdoor unit feeding several rooms.",
          "Cassettes need a ladder or a platform, four-sided access and usually two people. Ceiling-suspended units add a drain tray you can only see from underneath and a blower that hides the dust until output drops. None of that is a wall unit with a bigger price tag, and central VRV, VRF and ducted systems are not work we take.",
        ],
      },
      {
        heading: "Access hours decide the schedule",
        paragraphs: [
          "In a house, you pick a time and the work happens. In an office, the work either happens outside business hours, or it happens while people are trying to work through it.",
          "That is the single biggest driver of commercial pricing: night work, weekend work, and the coordination needed to shut down one zone without stopping the rest. A quote that ignores it is a quote that will change later.",
        ],
      },
      {
        heading: "Downtime has a number",
        paragraphs: [
          "A home unit that fails is uncomfortable. A unit over a restaurant's dining area that fails is a lost evening; one over a server room is worse. Commercial clients are buying uptime, not comfort.",
          "That is why the sensible commercial arrangement is planned servicing at low-demand times and a response time agreed in writing — not a cheaper price achieved by waiting for something to break.",
        ],
      },
      {
        heading: "Records become part of the job",
        paragraphs: [
          "Commercial clients keep service records for reasons beyond maintenance: tenancy conditions, insurance, audits, and warranty claims on equipment that cost far more than a home unit.",
          "A useful record has the unit ID, the date, what was done, readings where relevant, parts used, and the technician's name. Photographs of a coil before and after are worth more than a description when a landlord disputes a bill.",
        ],
      },
      {
        heading: "Pricing structure, plainly",
        paragraphs: [
          "Residential is usually priced per unit per visit. Commercial is often priced per unit, per zone, or as a scheduled programme — because the cost of getting a crew and a ladder into a building at 8 pm is not proportional to how many units they clean once they are there.",
          "Ask for the structure before the number: is this per unit, per visit, or per month? Does it include the cassette's drain pump, which is a part home units do not have? Are after-hours rates different?",
        ],
      },
      {
        heading: "What a home owner can learn from all this",
        paragraphs: [
          "The two things that make commercial servicing expensive — access and downtime — are the same two that make a home job take longer than expected. A room that is clear, a parked car moved, and a decision about where the unit goes made in advance saves real money on any installation or service.",
          "And the record habit is worth copying at home: keep the invoices with the dates and the unit numbers. It is the difference between a warranty claim and a conversation.",
        ],
      },
      {
        heading: "The same job, on two different clocks",
        paragraphs: [
          "Strip away the paperwork and the physical work is identical: a coil, a blower, a drain and a compressor. What changes is the clock. A home can wait until Saturday; a shop-lot with a queue at the counter cannot, and that single difference decides the crew size, the time of day and the invoice.",
        ],
        table: {
          head: ["What changes", "A home", "A commercial site"],
          rows: [
            ["When the work happens", "Weekday or Saturday, any two-hour window", "Before opening, after closing, or a scheduled shutdown"],
            ["Who approves it", "The person paying the bill", "Building management, a landlord, sometimes both"],
            ["How many units", "One to four, usually the same type", "Six to sixty, often three or four types on one site"],
            ["What the invoice needs", "A total and a warranty line", "Per-unit schedule, PO number, service report, photos"],
            ["What failure costs", "A warm night", "A closed counter, a refunded booking, staff sent home"],
            ["How often it is due", "Once a year, if remembered", "A calendar, or it does not happen"],
          ],
        },
      },
      {
        heading: "What every commercial quotation should contain",
        paragraphs: [
          "Most disputes on commercial jobs are not about the work, they are about what was never written down. Five lines turn a verbal arrangement into something a finance department can approve and a technician can be held to.",
        ],
        bullets: [
          "A per-unit schedule: type, horsepower, location in the building, and the service level for each.",
          "The access plan: which hours, which lift, who signs the permit, and who holds the keys.",
          "What happens if a unit cannot be reached that day — rebooked at no extra charge, stated in advance.",
          "A condition note per unit: what was found, what was done, what will fail next, with photographs.",
          "The workmanship warranty in writing — ours is one month, and it applies to commercial work exactly as it does at home.",
        ],
      },
      {
        heading: "Three things we will not do on a commercial site",
        paragraphs: [
          "A service contract is only as good as what it refuses. These are the three requests we turn down, because in each case the shortcut costs the client more than it saves them.",
        ],
        bullets: [
          "Work on a floor with no named person to approve it, and no permit if the building requires one.",
          "Invoice a site without a per-unit record, because an unexplained total is how disputes start.",
          "Park a crew in a trading area during peak hours when the same work fits into a two-hour window.",
        ],
      },
    ],
    ms: [
      {
        heading: "Peralatannya berbeza sebelum kerja bermula",
        paragraphs: [
          "Rumah kebanyakannya unit split dinding. Premis komersial biasanya cassette siling, unit gantung siling atau berdiri lantai, kadang-kadang pada unit luar multi-split kecil yang menyuap beberapa bilik.",
          "Cassette memerlukan tangga atau platform, akses empat sisi dan selalunya dua orang. Unit gantung siling menambah dulang saliran yang hanya kelihatan dari bawah dan blower yang menyembunyikan habuk sehingga aliran turun. Tiada satu pun daripada itu unit dinding dengan harga lebih tinggi, dan sistem pusat VRV, VRF serta bersalur bukan kerja yang kami ambil.",
        ],
      },
      {
        heading: "Waktu akses menentukan jadual",
        paragraphs: [
          "Di rumah, anda pilih masa dan kerja berlaku. Di pejabat, kerja berlaku di luar waktu perniagaan, atau berlaku sementara orang cuba bekerja melaluinya.",
          "Itulah pemacu terbesar harga komersial: kerja malam, kerja hujung minggu, dan penyelarasan yang diperlukan untuk mematikan satu zon tanpa menghentikan yang lain. Sebut harga yang mengabaikannya ialah sebut harga yang akan berubah kemudian.",
        ],
      },
      {
        heading: "Masa henti ada harganya",
        paragraphs: [
          "Unit rumah yang rosak bermakna tidak selesa. Unit di atas ruang makan restoran yang rosak bermakna satu malam yang hilang; unit di atas bilik pelayan lebih buruk. Pelanggan komersial membeli masa operasi, bukan keselesaan.",
          "Sebab itulah aturan komersial yang wajar ialah servis berjadual pada waktu permintaan rendah dan masa tindak balas yang dipersetujui secara bertulis — bukan harga lebih murah yang dicapai dengan menunggu sesuatu rosak.",
        ],
      },
      {
        heading: "Rekod menjadi sebahagian daripada kerja",
        paragraphs: [
          "Pelanggan komersial menyimpan rekod servis atas sebab melebihi penyelenggaraan: syarat penyewaan, insurans, audit, dan tuntutan jaminan pada peralatan yang jauh lebih mahal daripada unit rumah.",
          "Rekod yang berguna mempunyai ID unit, tarikh, apa yang dibuat, bacaan di mana relevan, alat ganti digunakan, dan nama juruteknik. Gambar gegelung sebelum dan selepas lebih bernilai daripada penerangan apabila tuan tanah mempertikaikan bil.",
        ],
      },
      {
        heading: "Struktur harga, secara jelas",
        paragraphs: [
          "Kediaman biasanya dinilai setiap unit setiap lawatan. Komersial sering dinilai setiap unit, setiap zon, atau sebagai program berjadual — kerana kos membawa kru dan tangga ke dalam bangunan pada pukul 8 malam tidak berkadar dengan berapa banyak unit yang mereka cuci setelah berada di sana.",
          "Tanya strukturnya sebelum angkanya: adakah ini setiap unit, setiap lawatan, atau setiap bulan? Adakah ia termasuk pam saliran cassette, yang merupakan komponen yang unit rumah tiada? Adakah kadar selepas waktu kerja berbeza?",
        ],
      },
      {
        heading: "Apa yang pemilik rumah boleh pelajari",
        paragraphs: [
          "Dua perkara yang menjadikan servis komersial mahal — akses dan masa henti — ialah dua yang sama yang menjadikan kerja rumah mengambil masa lebih lama daripada dijangka. Bilik yang kosong, kereta yang dialihkan, dan keputusan tentang kedudukan unit dibuat lebih awal menjimatkan wang sebenar pada mana-mana pemasangan atau servis.",
          "Dan tabiat merekod wajar ditiru di rumah: simpan invois dengan tarikh dan nombor unit. Itulah perbezaan antara tuntutan jaminan dan perbualan.",
        ],
      },
      {
        heading: "Kerja yang sama, pada dua jam yang berbeza",
        paragraphs: [
          "Ketepikan kertas kerja, kerja fizikalnya sama: gegelung, blower, saliran dan kompressor. Yang berubah ialah jamnya. Rumah boleh menunggu hingga Sabtu; kedai yang ada barisan di kaunter tidak, dan perbezaan tunggal itu menentukan saiz krew, waktu kerja dan invois.",
        ],
        table: {
          head: ["Apa yang berubah", "Rumah", "Tapak komersial"],
          rows: [
            ["Bila kerja dibuat", "Hari bekerja atau Sabtu, mana-mana tetingkap dua jam", "Sebelum buka, selepas tutup, atau penutupan berjadual"],
            ["Siapa yang meluluskan", "Orang yang membayar bil", "Pengurusan bangunan, tuan tanah, kadang-kadang kedua-duanya"],
            ["Berapa unit", "Satu hingga empat, biasanya jenis sama", "Enam hingga enam puluh, kerap tiga atau empat jenis di satu tapak"],
            ["Apa yang invois perlukan", "Jumlah dan baris waranti", "Jadual seunit, nombor PO, laporan servis, gambar"],
            ["Kos kegagalan", "Malam yang panas", "Kaunter tutup, tempahan dipulangkan, kakitangan dihantar pulang"],
            ["Kekerapan", "Setahun sekali, jika teringat", "Kalendar, atau ia tidak berlaku"],
          ],
        },
      },
      {
        heading: "Apa yang perlu ada dalam setiap sebut harga komersial",
        paragraphs: [
          "Kebanyakan pertikaian kerja komersial bukan tentang kerja itu, tetapi tentang apa yang tidak pernah ditulis. Lima baris menukar persetujuan lisan menjadi sesuatu yang boleh diluluskan jabatan kewangan dan boleh dipertanggungjawabkan kepada juruteknik.",
        ],
        bullets: [
          "Jadual seunit: jenis, kuasa kuda, lokasi dalam bangunan, dan tahap servis bagi setiap satu.",
          "Pelan akses: waktu mana, lif mana, siapa menandatangani permit, dan siapa memegang kunci.",
          "Apa berlaku jika sesuatu unit tidak dapat dicapai hari itu — ditempah semula tanpa caj tambahan, dinyatakan lebih awal.",
          "Nota keadaan setiap unit: apa ditemui, apa dibuat, apa akan rosak seterusnya, bersama gambar.",
          "Waranti kerja tangan secara bertulis — kami sebulan, dan ia terpakai pada kerja komersial sama seperti di rumah.",
        ],
      },
      {
        heading: "Tiga perkara yang kami tidak akan lakukan di tapak komersial",
        paragraphs: [
          "Kontrak servis hanya sebaik apa yang ditolaknya. Ini tiga permintaan yang kami tolak, kerana dalam setiap kes jalan pintas itu merugikan pelanggan lebih daripada yang dijimatkan.",
        ],
        bullets: [
          "Bekerja di tingkat tanpa orang bernama untuk meluluskannya, dan tanpa permit jika bangunan memerlukannya.",
          "Menginvois tapak tanpa rekod seunit, kerana jumlah yang tidak dijelaskan ialah cara pertikaian bermula.",
          "Meletakkan krew di kawasan perniagaan pada waktu puncak sedangkan kerja yang sama muat dalam tetingkap dua jam.",
        ],
      },
    ],
    zh: [
      {
        heading: "工作还没开始，设备就不一样",
        paragraphs: [
          "住家多是壁挂分体机。商业场所通常是天花机、吊顶机或座地机，有时是一台小型多联机带几个房间。",
          "天花机要梯子或平台、四面都要够得着、通常两个人。吊顶机还多了一个只能从下面看到的接水盘，和一个把灰尘藏到风量下降才被发现的风轮。这些都不是「贵一点的壁挂机」；中央 VRV、VRF 与风管系统不是我们接的活。",
        ],
      },
      {
        heading: "作业时间决定排期",
        paragraphs: [
          "在住家，您挑个时间就来。在办公室，要么在营业时间之外做，要么就在员工还要办公的时候做。",
          "这就是商业报价最大的推手：夜间、周末，以及「关掉一个分区但不能停整个系统」所需的协调。一份忽略这件事的报价，是一份之后会改的报价。",
        ],
      },
      {
        heading: "停机是有价钱的",
        paragraphs: [
          "住家机器坏了是不舒服。餐厅用餐区上方的机器坏了，是一个晚上没生意；机房上方那台更糟。商业客户买的是「不停机」，不是「舒服」。",
          "所以合理的商业安排是：在低谷时段做计划保养，加上写明的响应时间 —— 而不是靠「等它坏」换来的便宜价格。",
        ],
      },
      {
        heading: "记录变成工作的一部分",
        paragraphs: [
          "商业客户留保养记录，理由不止保养：租约条件、保险、审计，以及比家用机贵得多的设备保固索赔。",
          "一份有用的记录有：机号、日期、做了什么、相关读数、用掉的零件、技师姓名。盘管前后的照片，在房东争论账单时，比任何描述都值钱。",
        ],
      },
      {
        heading: "价格结构，说清楚",
        paragraphs: [
          "住家通常按台按次。商业常按台、按分区，或按排期方案 —— 因为晚上八点把一组人和梯子带进大楼的成本，不会因为他们顺便多洗几台就按比例增加。",
          "先问结构再问数字：按台、按次，还是按月？包不包含卡式机的排水泵（住家机没有这个件）？非工作时间费率是否不同？",
        ],
      },
      {
        heading: "住家能从这里学到什么",
        paragraphs: [
          "让商业保养变贵的两件事 —— 进出和停机 —— 正是让住家工程拖长的两件事。房间清空、车挪开、机器位置提前定好，在任何一次安装或保养上都是实打实的省钱。",
          "还有留记录的习惯，住家也值得学：发票写上日期和机号收好。那是「保固索赔」和「一场对话」之间的差别。",
        ],
      },
      {
        heading: "同样的工，跑在两种时钟上",
        paragraphs: [
          "把文件手续拿掉，实体工作是同一件事：盘管、风轮、排水、压缩机。不同的是时钟。住宅可以等到星期六；柜台前排着队的店屋不能，而这一个差别就决定了人手、施工时段和那张账单。",
        ],
        table: {
          head: ["变的是什么", "住宅", "商业场所"],
          rows: [
            ["什么时候做", "工作日或周六，任一两小时时段", "开店前、打烊后，或排定的停业时段"],
            ["谁批准", "付钱的那个人", "管理处、业主，有时两者都要"],
            ["多少台", "一到四台，通常同一机型", "六到六十台，一个场地常有三四种机型"],
            ["单据要什么", "总额和保修一行", "按台明细、采购单号、服务报告、照片"],
            ["故障的代价", "一个热的夜晚", "关柜台、退订、员工回家"],
            ["多久一次", "一年一次，记得才做", "照着日历，否则不会发生"],
          ],
        },
      },
      {
        heading: "每一份商业报价都该有的东西",
        paragraphs: [
          "商业工程的争议大多不是工作本身，而是从来没写下来的部分。五行字，就能把口头约定变成财务部敢批、技师能被追责的东西。",
        ],
        bullets: [
          "按台明细：机型、匹数、在楼里的位置，以及每一台的服务等级。",
          "进场方案：哪个时段、哪部电梯、谁签许可证、钥匙在谁手上。",
          "如果当天有一台进不去怎么办 —— 免费改约，事前写明。",
          "每台的状况记录：发现什么、做了什么、接下来会坏什么，附照片。",
          "书面的工艺保修 —— 我们是一个月，商业工程与住宅一模一样。",
        ],
      },
      {
        heading: "在商业场地我们不会做的三件事",
        paragraphs: [
          "一份服务合约的好坏，取决于它拒绝什么。下面三件事我们会拒绝，因为在每一种情况下，省下来的步骤会让客户付出更多。",
        ],
        bullets: [
          "在没有具名批准人、且大楼需要许可证时仍然动工。",
          "没有按台记录就开单，因为一笔说不清的总数，就是争议的起点。",
          "明明两小时窗口做得完，却把班组停在营业高峰的商业区里。",
        ],
      },
    ],
  },
  related: {
    services: ["commercial", "maintenance", "chemicalWash"],
    problems: ["notCooling", "waterLeaking"],
  },
  faqs: {
    en: [
      {
        question: "Do you charge more per unit for a commercial site?",
        answer: "No. The price follows the unit type and capacity — a 1.0HP wall unit is the same figure in a shop-lot as in a bedroom. What a commercial site pays for is the schedule: after-hours access, a per-unit report and a crew that can finish inside a shutdown window.",
      },
      {
        question: "Can a shopping-lot be serviced while it is trading?",
        answer: "Sometimes, one unit at a time, and we will say plainly which units can be worked on live and which cannot. A chemical wash on the cassette above a counter usually cannot — the panels come off and the ceiling gets wet — so it is booked before opening or after closing.",
      },
      {
        question: "Who signs off the work if the tenant is not the owner?",
        answer: "Whoever holds the authority to approve the spend, and that should be named on the quotation before the visit. We photograph and document every unit either way, so the owner, the tenant and the management office all end up with the same record.",
      },
      {
        question: "Can a home operator handle a small office?",
        answer:
          "Often yes, for a handful of split units in office hours. What changes is the paperwork: an office needs an invoice with the unit list, and a schedule that survives staff turnover.",
      },
      {
        question: "Why is after-hours work priced higher?",
        answer:
          "Because it costs more to run: technicians on shift, access escorts, lifts booked. A scope that assumes after-hours work for every visit is paying for flexibility it may not need every month.",
      },
    ],
    ms: [
      {
        question: "Adakah anda mengenakan caj lebih seunit untuk tapak komersial?",
        answer: "Tidak. Harga mengikut jenis dan kapasiti unit — unit dinding 1.0HP ialah angka yang sama di kedai dan di bilik tidur. Yang dibayar oleh tapak komersial ialah jadual: akses luar waktu, laporan seunit dan krew yang boleh selesai dalam tetingkap penutupan.",
      },
      {
        question: "Bolehkah kedai diservis semasa ia beroperasi?",
        answer: "Kadang-kadang, satu unit pada satu masa, dan kami akan katakan terus unit mana boleh dikerjakan secara langsung dan mana yang tidak. Cucian kimia pada cassette di atas kaunter biasanya tidak boleh — panelnya ditanggalkan dan siling akan basah — jadi ia ditempah sebelum buka atau selepas tutup.",
      },
      {
        question: "Siapa yang meluluskan kerja jika penyewa bukan pemilik?",
        answer: "Sesiapa yang memegang kuasa meluluskan perbelanjaan, dan itu perlu dinyatakan dalam sebut harga sebelum lawatan. Kami mengambil gambar dan mendokumenkan setiap unit sama ada, supaya pemilik, penyewa dan pejabat pengurusan mendapat rekod yang sama.",
      },
      {
        question: "Bolehkah operator kediaman mengendalikan pejabat kecil?",
        answer:
          "Selalunya boleh, untuk beberapa unit split dalam waktu pejabat. Yang berubah ialah dokumen: pejabat perlukan invois dengan senarai unit, dan jadual yang kekal walaupun kakitangan berganti.",
      },
      {
        question: "Kenapa kerja selepas waktu pejabat lebih mahal?",
        answer:
          "Kerana kos menjalankannya lebih tinggi: juruteknik syif, pengiring akses, lif ditempah. Skop yang menganggap kerja selepas waktu untuk setiap lawatan membayar fleksibiliti yang mungkin tidak diperlukan setiap bulan.",
      },
    ],
    zh: [
      {
        question: "商业场地每台收费更高吗？",
        answer: "不会。价格看机型和匹数 —— 1.0 匹壁挂机在店屋和在卧室是同一个数字。商业场地付的是「排程」：非营业时段进场、按台报告，以及能在停业窗口内收工的班组。",
      },
      {
        question: "店面在营业中可以做吗？",
        answer: "有时候可以，一次一台，而且我们会直接说哪几台能带电作业、哪几台不能。柜台上方那台天花机洗不了 —— 面板要拆、天花板会湿 —— 所以约在开店前或打烊后。",
      },
      {
        question: "租客不是业主，谁签核？",
        answer: "谁能批准这笔支出就由谁签，而且这个人的名字要在上门前写在报价上。无论如何我们每台都拍照记录，业主、租客和管理处最后拿到的是同一份记录。",
      },
      {
        question: "做住宅的师傅能应付小办公室吗？",
        answer:
          "往往可以，几台分体机、办公时间内没问题。变的是文书：办公室要的是带机器清单的发票，以及人员换了还照样运转的排期。",
      },
      {
        question: "为什么非办公时间的活更贵？",
        answer:
          "因为成本更高：技师要排班、要有人带路、电梯要预约。每次上门都按非办公时间报价，等于为一个不一定每个月都需要的弹性付费。",
      },
    ],
  },
  };

export default post;
