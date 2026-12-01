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
          "A home is mostly wall-mounted split units. Commercial premises are usually ceiling cassettes, floor-standers, or a multi-split and VRV system feeding several rooms from one outdoor unit.",
          "Cassettes need a ladder or a platform, four-sided access and usually two people. VRV systems add a controller, a network of branch pipes and, often, a building management interface. None of that is a wall unit with a bigger price tag.",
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
    ],
    ms: [
      {
        heading: "Peralatannya berbeza sebelum kerja bermula",
        paragraphs: [
          "Rumah kebanyakannya unit split dinding. Premis komersial biasanya cassette siling, unit berdiri, atau sistem multi-split dan VRV yang menyuap beberapa bilik dari satu unit luaran.",
          "Cassette memerlukan tangga atau platform, akses empat sisi dan selalunya dua orang. Sistem VRV menambah pengawal, rangkaian paip cawangan dan, selalunya, antara muka pengurusan bangunan. Tiada satu pun daripada itu unit dinding dengan harga lebih tinggi.",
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
    ],
    zh: [
      {
        heading: "工作还没开始，设备就不一样",
        paragraphs: [
          "住家多是壁挂分体机。商业场所通常是天花卡式、座地机，或者用一台室外机带几个房间的多联机、VRV 系统。",
          "卡式机要梯子或平台、四面都要够得着、通常两个人。VRV 还多一个控制器、一套分支管路，往往还要对接楼宇管理。这些都不是「贵一点的壁挂机」。",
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
    ],
  },
  related: {
    services: ["commercial", "maintenance", "chemicalWash"],
    problems: ["notCooling", "waterLeaking"],
  },
};

export default post;
