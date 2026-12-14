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
  readingMinutes: 4,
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
      {
        heading: "Who pays, line by line",
        paragraphs: [
          "Rental air-cond arguments are rarely about the machine. They are about a line that nobody wrote down. This is the split most tenancy agreements in Malaysia land on once it is spelled out, and it is worth copying into yours.",
        ],
        table: {
          head: ["Item", "Landlord", "Tenant"],
          rows: [
            ["Annual wash and drain flush", "Usually, if the unit was rented out clean", "If the agreement makes servicing the tenant duty"],
            ["Gas top-up after a leak", "Yes — a leak is a fault in the machine", "No, unless a tenant-caused impact is proven"],
            ["Filter cleaning", "No", "Yes, monthly, and it is the cheapest habit in the flat"],
            ["Remote lost or broken", "No", "Yes"],
            ["Compressor or board failure", "Yes", "No"],
            ["Unit replaced at end of life", "Yes", "No"],
          ],
        },
      },
      {
        heading: "Four clauses that end the argument before it starts",
        paragraphs: [
          "These are not legal advice; they are the four sentences that stop a WhatsApp fight in month seven. A tenancy agreement with air-cond in it should say who does what, in words a technician can read.",
        ],
        bullets: [
          "How many units, with model numbers and their condition on the day of handover.",
          "Who books and pays for the annual service, and what happens if it is skipped for a year.",
          "That gas is not topped up without a leak check, and who pays for the check.",
          "A response time for a unit that stops cooling, who the tenant calls first, and what counts as out of hours.",
          "A photograph of each unit at handover, with the remote in frame, because the state of a filter in March is the whole argument in December.",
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
      {
        heading: "Siapa bayar, baris demi baris",
        paragraphs: [
          "Pertikaian aircond sewaan jarang tentang mesinnya. Ia tentang baris yang tiada siapa tulis. Ini pembahagian yang kebanyakan perjanjian sewa di Malaysia sampai kepadanya setelah dinyatakan, dan ia berbaloi disalin ke dalam perjanjian anda.",
        ],
        table: {
          head: ["Item", "Tuan rumah", "Penyewa"],
          rows: [
            ["Cucian tahunan dan kumbahan saliran", "Biasanya, jika unit disewa dalam keadaan bersih", "Jika perjanjian menjadikan servis tugas penyewa"],
            ["Tambah gas selepas kebocoran", "Ya — kebocoran ialah kerosakan mesin", "Tidak, kecuali kesan daripada perbuatan penyewa dibuktikan"],
            ["Cucian penapis", "Tidak", "Ya, setiap bulan, dan ia tabiat paling murah di flat itu"],
            ["Remote hilang atau rosak", "Tidak", "Ya"],
            ["Kerosakan kompressor atau papan", "Ya", "Tidak"],
            ["Unit diganti pada akhir hayat", "Ya", "Tidak"],
          ],
        },
      },
      {
        heading: "Empat klausa yang menamatkan pertikaian sebelum bermula",
        paragraphs: [
          "Ini bukan nasihat undang-undang; ia empat ayat yang menghentikan pergaduhan WhatsApp pada bulan ketujuh. Perjanjian sewa dengan aircond di dalamnya patut menyatakan siapa buat apa, dalam perkataan yang boleh dibaca juruteknik.",
        ],
        bullets: [
          "Berapa unit, dengan nombor model dan keadaan pada hari serah.",
          "Siapa menempah dan membayar servis tahunan, dan apa berlaku jika ia dilangkau selama setahun.",
          "Bahawa gas tidak ditambah tanpa pemeriksaan kebocoran, dan siapa membayar pemeriksaan itu.",
          "Masa tindak balas untuk unit yang berhenti menyejukkan, siapa yang dihubungi penyewa dahulu, dan apa yang dikira sebagai luar waktu.",
          "Gambar setiap unit semasa serah, dengan remote di dalam bingkai, kerana keadaan penapis pada Mac ialah keseluruhan hujah pada Disember.",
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
      {
        heading: "谁付钱，逐行看",
        paragraphs: [
          "租房里的冷气争吵，很少是关于机器的，而是关于一条没人写下来的条款。下面这个分法，是马来西亚租约一旦写明之后通常会落到的地方，值得抄进您那份。",
        ],
        table: {
          head: ["项目", "业主", "租户"],
          rows: [
            ["年度清洗与疏通排水", "通常是业主，如果交楼时机器是干净的", "若租约把保养定为租户责任"],
            ["漏气后加冷媒", "业主 —— 漏是机器本身的毛病", "租户，除非能证明是租户造成的"],
            ["洗滤网", "不用", "租户，每月一次，这是整间屋子最便宜的习惯"],
            ["遥控丢失或损坏", "不用", "租户"],
            ["压缩机或电板故障", "业主", "租户不用"],
            ["机器到寿命换新", "业主", "租户不用"],
          ],
        },
      },
      {
        heading: "四条条款，让争吵来不及发生",
        paragraphs: [
          "这不是法律意见；这是四句话，能让第七个月那场 WhatsApp 争执打不起来。有冷气的租约，应该用技师看得懂的字眼写清谁做什么。",
        ],
        bullets: [
          "几台机器，型号，以及交楼当天的状况。",
          "谁预约、谁付年度保养，整年跳过又会怎样。",
          "加冷媒之前必须先检漏，检漏的钱谁出。",
          "不冷的响应时间是多久，租户第一时间该打给谁，以及什么算非营业时段。",
          "交楼时给每台机器拍照，把遥控也拍进去 —— 三月的滤网状态，就是十二月的整场争论。",
        ],
      },
    ],
  },
  related: {
    services: ["maintenance", "chemicalWash", "servicing"],
    problems: ["notCooling", "waterLeaking"],
  },
  faqs: {
    en: [
      {
        question: "Can a landlord deduct cleaning from the deposit?",
        answer: "Only against damage beyond fair wear, and a dirty filter is not damage — it is maintenance that was never done. What holds up is a condition report with photographs from handover, compared with one taken at the end. Without those, it is one person word against another.",
      },
      {
        question: "How often does a short-stay unit need servicing?",
        answer: "More often than a home, for a dull reason: it runs long hours, its filters are cleaned by nobody, and guests never report a smell, they just leave a review. Twice a year is the working minimum for a unit averaging six hours a day; four times if it runs near round the clock.",
      },
      {
        question: "A guest broke the remote. Who pays?",
        answer: "The guest, through the platform deposit or the booking terms, if the breakage is reported with photographs at checkout. If it is discovered two weeks later, it usually becomes the owner cost — which is why short-stay handovers should include a two-minute photograph of each unit.",
      },
      {
        question: "The tenant says the air-cond is broken. Who arranges the repair?",
        answer:
          "The tenancy agreement should say, and it should name a service interval. In practice the landlord pays for the machine and the tenant pays for negligence, so the first step is a written report from one technician, not a new unit.",
      },
      {
        question: "Can a short-stay unit be serviced less often because guests are careful?",
        answer:
          "Guests are the reason it needs more. A unit running eight hours a day in a closed room collects moisture and dust faster, and the first complaint you hear is a smell no cleaner can fix on a Saturday night.",
      },
    ],
    ms: [
      {
        question: "Bolehkah tuan rumah memotong wang deposit untuk cucian?",
        answer: "Hanya untuk kerosakan melebihi haus wajar, dan penapis kotor bukan kerosakan — ia penyelenggaraan yang tidak pernah dibuat. Yang kukuh ialah laporan keadaan bergambar semasa serah, dibandingkan dengan yang diambil di akhir. Tanpanya, ia satu orang lawan satu orang.",
      },
      {
        question: "Berapa kerap unit penginapan jangka pendek perlu diservis?",
        answer: "Lebih kerap daripada rumah, atas sebab yang membosankan: ia berjalan berjam-jam, penapisnya tiada siapa cuci, dan tetamu tidak pernah mengadu bau, mereka hanya tinggalkan ulasan. Dua kali setahun ialah minimum kerja bagi unit yang purata enam jam sehari; empat kali jika ia berjalan hampir sepanjang masa.",
      },
      {
        question: "Tetamu merosakkan remote. Siapa bayar?",
        answer: "Tetamu, melalui deposit platform atau terma tempahan, jika kerosakan dilaporkan dengan gambar semasa daftar keluar. Jika ia ditemui dua minggu kemudian, ia biasanya menjadi kos pemilik — itulah sebabnya serah terima jangka pendek patut termasuk gambar dua minit bagi setiap unit.",
      },
      {
        question: "Penyewa kata aircond rosak. Siapa uruskan pembaikan?",
        answer:
          "Perjanjian sewa patut menyatakannya, dan ia patut menyebut selang servis. Dalam praktiknya tuan rumah bayar mesin dan penyewa bayar kecuaian, jadi langkah pertama ialah laporan bertulis daripada seorang juruteknik, bukan unit baru.",
      },
      {
        question: "Bolehkah unit penginapan jangka pendek diservis lebih jarang kerana tetamu berhati-hati?",
        answer:
          "Tetamu itulah sebabnya ia perlu lebih kerap. Unit yang berjalan lapan jam sehari dalam bilik tertutup mengumpul lembapan dan habuk lebih cepat, dan aduan pertama yang anda dengar ialah bau yang tiada tukang cuci boleh selesaikan pada malam Sabtu.",
      },
    ],
    zh: [
      {
        question: "业主可以从押金里扣清洗费吗？",
        answer: "只能针对超出正常损耗的损坏扣，而滤网脏不是损坏 —— 那是从来没做过的保养。站得住脚的是交楼时那份带照片的状况报告，和退租时那份对照。没有这两份，就是一个人对一个人。",
      },
      {
        question: "短租的房子多久保养一次？",
        answer: "比自住更勤，原因很闷：它一天开很久、滤网没人洗，而客人不会投诉味道，只会留一个评价。平均每天开六小时的，一年两次是工作底线；几乎全天开的，四次。",
      },
      {
        question: "客人弄坏遥控，谁付？",
        answer: "如果退房时拍照报备，就按平台押金或订房条款由客人付。如果两周后才发现，通常变成业主的成本 —— 这也是短租交房时该给每台机器拍两分钟照片的原因。",
      },
      {
        question: "房客说空调坏了，谁来安排修？",
        answer:
          "租约里应该写明，而且应该写明保养周期。实务上是房东付机器、房客付疏忽，所以第一步是让一位技师出一份书面报告，而不是换新机。",
      },
      {
        question: "短租的房子房客很小心，可以少保养吗？",
        answer:
          "房客正是要更勤的原因。每天在密闭房间里跑八小时，积湿积尘更快，而你听到的第一句投诉，是周六晚上没人能处理的异味。",
      },
    ],
  },
  };

export default post;
