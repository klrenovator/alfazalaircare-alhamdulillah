import type { BlogPost } from "@/lib/content/types";

const post: BlogPost = {
  slug: "aircond-rental-airbnb-servicing",
  categoryKey: "maintenance",
  category: { en: "Maintenance", ms: "Penyelenggaraan", zh: "保养" },
  title: {
    en: "Servicing an air-cond in a rental or a short-stay unit",
    ms: "Servis aircond di rumah sewa atau unit penginapan jangka pendek",
    zh: "出租屋与短租房的冷气保养",
  },
  excerpt: {
    en: "In a rented home nobody books the service, and in an Airbnb nobody knows how to. Who pays, what to write into the agreement, and the schedule that protects both sides.",
    ms: "Di rumah sewa tiada siapa menempah servis, dan di Airbnb tiada siapa tahu caranya. Siapa membayar, apa yang perlu ditulis dalam perjanjian, dan jadual yang melindungi kedua-dua pihak.",
    zh: "在出租屋，没人去约保养；在短租房，没人知道怎么约。谁付钱、合约里该写什么，以及能保护双方的节奏。",
  },
  date: "2026-11-30",
  readingMinutes: 6,
  image: {
    src: "/blog/aircond-rental-airbnb-servicing.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A neatly furnished short-stay apartment living room with a wall-mounted air-cond and a key box by the door",
      ms: "Ruang tamu apartmen penginapan jangka pendek yang kemas dengan aircond dinding dan kotak kunci di pintu",
      zh: "布置整齐的短租公寓客厅，墙上有冷气机，门边挂着钥匙盒",
    },
  },
  body: {
    en: [
      {
        heading: "The core problem: nobody is responsible",
        paragraphs: [
          "In an owner-occupied home, the person who feels the weak airflow is the person who books the service. In a rental, that person is the tenant, who has no reason to spend money on someone else's machine — until it fails and becomes urgent.",
          "The result is predictable: three years of no service, then a compressor failure that everybody argues about. The argument is avoidable, and the fix is a paragraph in the agreement.",
        ],
      },
      {
        heading: "Who pays for what, in practice",
        paragraphs: [
          "The usual Malaysian split: the landlord maintains the equipment and pays for servicing and repairs; the tenant keeps filters clean and reports faults promptly. That is a fair division, but only if it is written down.",
          "Damage caused by misuse — a unit run with the windows open for months, a remote lost, a filter never cleaned long enough to clog the coil — is normally the tenant's. Wear and tear is the landlord's. The word \"normally\" is doing a lot of work there, which is why the agreement should say it explicitly.",
        ],
      },
      {
        heading: "What to put in the tenancy agreement",
        paragraphs: [
          "The number of services per year and who arranges them. That invoices are kept and shared. That the tenant reports a fault within a stated period — three days is reasonable for anything that affects cooling or leaks water. And that the landlord may arrange an inspection with notice.",
          "For a furnished unit with several air-conditioners, an annual service schedule is cheaper and much calmer than discovering four dead units at handover.",
        ],
      },
      {
        heading: "Short-stay: a different rhythm",
        paragraphs: [
          "In an Airbnb-style unit, guests do not clean filters and often run the unit at 16 °C with the balcony door open. That is not malice; it is how people behave on holiday.",
          "The practical routine is: filters cleaned by the cleaner between bookings (it takes five minutes and prevents most complaints), a chemical wash every six to twelve months depending on occupancy, and a remote check that the louvre and swing are not set to something odd for the next guest.",
        ],
      },
      {
        heading: "The complaints that are really maintenance",
        paragraphs: [
          "\"It smells\", \"it is not cold enough\", \"it drips\" and \"it is noisy\" are the four standard guest complaints, and all four are usually service issues rather than equipment failure. A musty smell is a wet coil; weak cooling is often a blocked filter or coil; a drip is a blocked drain; noise is often a loose panel.",
          "One chemical wash a year prevents most of them. A guest complaint that ends in a refund costs more than the wash.",
        ],
      },
      {
        heading: "Keep the paper trail",
        paragraphs: [
          "Keep every invoice with the unit number and the date. Photograph the units at move-in and move-out. If a dispute reaches a deposit deduction, a dated service record is the difference between \"the tenant broke it\" and \"it was already like that\".",
          "It also protects the landlord: a documented service history is evidence that the equipment was maintained, which matters if a tenant claims the failure was neglect.",
        ],
      },
      {
        heading: "A schedule that works for both",
        paragraphs: [
          "Landlord: chemical wash once a year per unit, arrange it yourself rather than asking the tenant to, and keep the invoice. Tenant: clean the filters monthly, report leaks the same week, and do not run the unit with the windows open.",
          "Written down, that is two paragraphs. Without it, it is a phone call every eighteen months and an argument about who caused what.",
        ],
      },
    ],
    ms: [
      {
        heading: "Masalah teras: tiada siapa bertanggungjawab",
        paragraphs: [
          "Di rumah milik sendiri, orang yang merasai aliran udara lemah ialah orang yang menempah servis. Di rumah sewa, orang itu ialah penyewa, yang tiada sebab membelanjakan wang pada mesin orang lain — sehingga ia rosak dan menjadi mendesak.",
          "Hasilnya mudah dijangka: tiga tahun tanpa servis, kemudian kegagalan kompressor yang semua orang bertengkar tentangnya. Pertengkaran itu boleh dielakkan, dan penyelesaiannya ialah satu perenggan dalam perjanjian.",
        ],
      },
      {
        heading: "Siapa membayar apa, dalam amalan",
        paragraphs: [
          "Pembahagian biasa di Malaysia: tuan rumah menyelenggara peralatan dan membayar servis serta pembaikan; penyewa menjaga penapis bersih dan melaporkan kerosakan dengan segera. Itu pembahagian yang adil, tetapi hanya jika ia ditulis.",
          "Kerosakan akibat salah guna — unit dijalankan dengan tingkap terbuka berbulan-bulan, remote hilang, penapis tidak pernah dicuci cukup lama sehingga gegelung tersumbat — biasanya tanggungan penyewa. Kehausan biasa tanggungan tuan rumah. Perkataan \"biasanya\" memikul banyak beban di situ, sebab itulah perjanjian wajar menyatakannya dengan jelas.",
        ],
      },
      {
        heading: "Apa yang perlu dimasukkan dalam perjanjian sewa",
        paragraphs: [
          "Bilangan servis setahun dan siapa yang mengaturnya. Bahawa invois disimpan dan dikongsi. Bahawa penyewa melaporkan kerosakan dalam tempoh yang dinyatakan — tiga hari wajar untuk apa-apa yang menjejaskan penyejukan atau membocorkan air. Dan bahawa tuan rumah boleh mengatur pemeriksaan dengan notis.",
          "Untuk unit berperabot dengan beberapa aircond, jadual servis tahunan lebih murah dan jauh lebih tenang daripada menemui empat unit mati semasa serah kunci.",
        ],
      },
      {
        heading: "Penginapan jangka pendek: rentak berbeza",
        paragraphs: [
          "Dalam unit gaya Airbnb, tetamu tidak mencuci penapis dan sering menjalankan unit pada 16 °C dengan pintu balkoni terbuka. Itu bukan niat jahat; begitulah orang berkelakuan semasa bercuti.",
          "Rutin praktikalnya: penapis dicuci oleh petugas pembersihan antara tempahan (lima minit dan menghalang kebanyakan aduan), cucian kimia setiap enam hingga dua belas bulan bergantung penghunian, dan semakan remote supaya louvre serta swing tidak ditetapkan pada sesuatu yang pelik untuk tetamu seterusnya.",
        ],
      },
      {
        heading: "Aduan yang sebenarnya soal penyelenggaraan",
        paragraphs: [
          "\"Berbau\", \"tidak cukup sejuk\", \"menitis\" dan \"bising\" ialah empat aduan standard tetamu, dan keempat-empatnya biasanya isu servis, bukan kegagalan peralatan. Bau hapak ialah gegelung basah; penyejukan lemah selalunya penapis atau gegelung tersumbat; titisan ialah saliran tersumbat; bunyi selalunya panel longgar.",
          "Satu cucian kimia setahun menghalang kebanyakan daripadanya. Satu aduan tetamu yang berakhir dengan bayaran balik lebih mahal daripada cucian itu.",
        ],
      },
      {
        heading: "Simpan jejak dokumen",
        paragraphs: [
          "Simpan setiap invois dengan nombor unit dan tarikh. Ambil gambar unit semasa masuk dan keluar. Jika pertikaian sampai ke potongan deposit, rekod servis bertarikh ialah perbezaan antara \"penyewa yang rosakkan\" dan \"memang sudah begitu\".",
          "Ia juga melindungi tuan rumah: sejarah servis berdokumen ialah bukti peralatan diselenggara, yang penting jika penyewa mendakwa kegagalan itu akibat pengabaian.",
        ],
      },
      {
        heading: "Jadual yang berkesan untuk kedua-dua pihak",
        paragraphs: [
          "Tuan rumah: cucian kimia setahun sekali setiap unit, aturkannya sendiri dan bukan meminta penyewa, dan simpan invois. Penyewa: cuci penapis setiap bulan, laporkan kebocoran pada minggu yang sama, dan jangan jalankan unit dengan tingkap terbuka.",
          "Ditulis, itu dua perenggan. Tanpanya, ia satu panggilan telefon setiap lapan belas bulan dan pertengkaran tentang siapa menyebabkan apa.",
        ],
      },
    ],
    zh: [
      {
        heading: "核心问题：没人负责",
        paragraphs: [
          "自住的房子，感觉到风变弱的人，就是会去约保养的人。出租屋不一样 —— 那个人是租客，他没有理由花钱在别人的机器上，直到它坏了、变成急事。",
          "结果可以预测：三年没人保养，然后压缩机坏了，大家开始吵。这场吵是可以避免的，解法就是合约里的一段话。",
        ],
      },
      {
        heading: "实务上谁付什么",
        paragraphs: [
          "马来西亚常见的分法：房东负责设备、付保养与维修；租客保持滤网干净、及时报告故障。这个分法公平，但前提是写下来。",
          "误用造成的损坏 —— 长期开着窗吹、遥控器丢了、滤网从不洗直到盘管堵死 —— 一般算租客的；自然磨损算房东的。「一般」这两个字承担的重量很大，所以合约应该把话说明白。",
        ],
      },
      {
        heading: "租约里该写的",
        paragraphs: [
          "一年几次保养、由谁来约。发票要保留并共享。租客须在约定时间内报修 —— 影响制冷或漏水的，三天算合理。房东有权提前通知后安排检查。",
          "配家具、有好几台冷气的单位，一年一次的保养排期，比在交屋时发现四台全死要便宜、也平静得多。",
        ],
      },
      {
        heading: "短租：不一样的节奏",
        paragraphs: [
          "在 Airbnb 这类单位，客人不会洗滤网，而且常开着阳台门吹 16 °C。这不是坏心 —— 人在度假就是这样。",
          "实际的做法是：保洁在两次入住之间洗滤网（五分钟，能省掉大多数投诉）；按入住率每六到十二个月做一次化学清洗；顺手看一眼遥控器，别让导风板停在一个奇怪的角度给下一位客人。",
        ],
      },
      {
        heading: "那些其实是保养问题的投诉",
        paragraphs: [
          "「有味道」「不够冷」「在滴水」「很吵」是客人的四大标准投诉，而这四样通常都是保养问题，不是设备故障。霉味＝湿盘管；不够冷多半是滤网或盘管堵了；滴水＝排水堵了；吵多半是面板松了。",
          "一年一次化学清洗能挡掉大部分。一次以退款收场的客人投诉，比那次清洗贵。",
        ],
      },
      {
        heading: "把单据留着",
        paragraphs: [
          "每张发票写上机号和日期，全部保留。入住和退租时给机器拍照。真要吵到扣押金，一份有日期的保养记录，就是「租客弄坏的」和「本来就这样」之间的差别。",
          "它同时保护房东：有记录的服务史，是「设备有在保养」的证据 —— 万一租客主张故障是疏于照顾造成的。",
        ],
      },
      {
        heading: "一套双方都能接受的节奏",
        paragraphs: [
          "房东：每台每年一次化学清洗，自己去约、不要叫租客约，发票留好。租客：每月洗滤网、漏水当周就报、不要开着窗吹。",
          "写下来，就两段话。不写，就是每十八个月一通电话，加一场「到底是谁弄坏的」的争论。",
        ],
      },
    ],
  },
  related: {
    services: ["maintenance", "chemicalWash", "servicing"],
    problems: ["notCooling", "waterLeaking"],
  },
};

export default post;
