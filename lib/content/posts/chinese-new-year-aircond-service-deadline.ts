import type { BlogPost } from "@/lib/content/types";

/**
 * Seasonal cluster, 2 of 8 — Chinese New Year.
 *
 * The angle is not "book early". It is the two things that actually decide the
 * week: grease from a reunion dinner, and a spare-room unit that has been off
 * for eleven months and is expected to work on the night eight people arrive.
 */
const post: BlogPost = {
  slug: "chinese-new-year-aircond-service-deadline",
  categoryKey: "maintenance",
  category: { en: "Maintenance", ms: "Penyelenggaraan", zh: "保养" },
  title: {
    en: "Chinese New Year 2027: the air-cond deadline is 15 January, not 5 February",
    ms: "Tahun Baru Cina 2027: tarikh akhir aircond ialah 15 Januari, bukan 5 Februari",
    zh: "2027 农历新年：空调的截止日是 1 月 15 日，不是 2 月 5 日",
  },
  excerpt: {
    en: "Reunion dinner on 5 February, ten days of school holidays, and a spare-room unit that has not run since last March. What to book, what to check yourself, and the triage order if you left it late.",
    ms: "Makan malam reunian pada 5 Februari, sepuluh hari cuti sekolah, dan unit bilik tetamu yang tidak berjalan sejak Mac lalu. Apa yang perlu ditempah, apa yang boleh anda periksa sendiri, dan urutan keutamaan jika anda terlambat.",
    zh: "2 月 5 日的团圆饭、十天的学校假期，还有一台从去年三月就没开过的客房空调。该预约什么、自己能检查什么，以及拖到最后一刻时的优先顺序。",
  },
  date: "2026-12-01",
  pricesChecked: "2026-12-01",
  readingMinutes: 6,
  image: {
    src: "/blog/chinese-new-year-aircond-service-deadline.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A wall-mounted air-cond above a dining table set for a reunion dinner, steam rising from a steamboat pot",
      ms: "Unit aircond dinding di atas meja makan yang disediakan untuk makan malam reunian, wap naik dari periuk steamboat",
      zh: "团圆饭餐桌上方的一台壁挂空调，火锅的蒸汽正往上冒",
    },
  },
  body: {
    en: [
      {
        heading: "The dates that matter",
        paragraphs: [
          "Chinese New Year 2027 falls on Saturday 6 February, with the second day on Sunday 7 February and Monday 8 February as the replacement holiday in most states. Reunion dinner is the evening before, Friday 5 February, and school holidays run for about ten days around it.",
          "That gives the week a shape: the house fills up from the Thursday, the kitchen runs from morning to night, and every unit in the house runs at once for four days. The failures that show up on the Friday have usually been sitting there since November.",
        ],
      },
      {
        heading: "Why 15 January",
        paragraphs: [
          "A chemical wash is not a part you can order in a day. It is a slot: a technician, two hours, and a machine that has to be tested afterwards. In the fortnight before the festival those slots are gone, and what is left is emergency repair — which is fine for a leak and useless for a unit that merely needs cleaning.",
          "Book the wash in the first half of January. If you are reading this later than that, skip to the triage section: there is still a useful order of work, it just is not the one you wanted.",
        ],
      },
      {
        heading: "The reunion dinner is a grease event, not a dust event",
        paragraphs: [
          "A steamboat or a wok running for six hours puts far more oil vapour into the air than a normal week of cooking, and in a house where the dining area and the kitchen share one unit, that vapour goes into the coil and stays there.",
          "Grease does not rinse out. It bonds to the aluminium fins, then catches dust, and the coil goes from silver to felted in a single season. That is why a unit that smelled fine in December can smell of last year's dinner by March — the film is still there, just cooler.",
          "The wash that removes it is the chemical wash rather than the basic service: RM 160 for a 1.0–1.5 HP wall unit, RM 210 at 2.0–2.5 HP, RM 250 at 3.0–3.5 HP. A basic service at RM 120–170 cleans the filter, the blower and the drain — necessary, but it does not dissolve a grease film on the coil.",
        ],
      },
      {
        heading: "The spare room's unit has been off since March",
        paragraphs: [
          "This is where most years' problems come from. A unit that has not run for eleven months has a drain pan with a skin of dried biofilm, a filter that has absorbed whatever the room did in that time, and a remote with dead batteries that nobody has noticed.",
          "Run it for an hour, at least three days before the guests arrive — not the night they arrive. Three days gives you time to find out that it trips the breaker, or that the remote is not the problem and the receiver is. On the night, it gives you a hot room and an apology.",
          "If the air from it smells musty for more than ten minutes, do not spray anything into it. That smell is on the coil and in the blower housing, and an aerosol covers it for a week.",
        ],
      },
      {
        heading: "Eight people in a room sized for four",
        paragraphs: [
          "The other complaint on the first night is \"the air-cond is not cold\". In a living room with eight adults, a hot kitchen behind it and a door opening every few minutes, a correctly sized unit is doing very well to hold 25°C. That is a load problem, and it is not solved by gas.",
          "Before anyone sells you a top-up, check the filter and the outdoor unit's airflow. If the unit is a 1.5 HP serving a room that now has four extra people in it, the honest answer is a second unit or a lower setpoint and a fan — not refrigerant.",
        ],
      },
      {
        heading: "If you left it late: the order to do things",
        paragraphs: [
          "A week out there is still a useful sequence, but it is a triage sequence rather than the one you planned.",
        ],
        bullets: [
          "Wash the filters tonight. Ten minutes, no tools beyond a chair, and it is the single biggest airflow gain available at this point.",
          "Test every unit for an hour, one at a time. A unit that trips the breaker in the test is a unit you can still book before the weekend; one that trips with guests in the house is an emergency call.",
          "Pour a litre of water into the drain pan of the unit above the dining table and watch it leave. If it is slow, book a visit and put a towel down in the meantime.",
          "Clear the outdoor unit of anything stacked against it — boxes, plants, the ladder that lives there since the renovation.",
          "Do not buy a RM 99 wash voucher in the last week. The voucher economics only work for the seller when the calendar is empty, and it is not empty now.",
        ],
      },
      {
        heading: "What the week actually costs",
        paragraphs: [
          "The figures below are the published rows, per unit. What changes in February is not the price — we do not raise rates for the season — but the lead time and what is still available.",
        ],
        table: {
          head: ["Job", "1.0–1.5 HP", "2.0–2.5 HP", "3.0–3.5 HP"],
          rows: [
            ["Basic service, wall unit", "RM 120", "RM 140", "RM 170"],
            ["Chemical wash, wall unit", "RM 160", "RM 210", "RM 250"],
            ["Basic service, cassette", "RM 160", "RM 200", "RM 230"],
            ["Chemical wash, cassette", "RM 190", "RM 230", "RM 270"],
            ["Installation, wall unit", "RM 360", "RM 420", "RM 460"],
          ],
        },
      },
      {
        heading: "What we will not do to hit the date",
        paragraphs: [
          "We will not rush a wash into a slot that does not exist, and we will not send a technician to a unit that needs two hours into a one-hour gap. A wash that is done at speed leaves the drain half-flushed and the blower half-cleaned, and the smell is back in six weeks.",
          "If the date cannot be met, we say so on the phone and offer the week after the festival — the coil is no dirtier for waiting nine days, and the unit is not in use during the holiday anyway.",
        ],
      },
    ],
    ms: [
      {
        heading: "Tarikh yang penting",
        paragraphs: [
          "Tahun Baru Cina 2027 jatuh pada Sabtu 6 Februari, dengan hari kedua pada Ahad 7 Februari dan Isnin 8 Februari sebagai cuti ganti di kebanyakan negeri. Makan malam reunian ialah petang sebelumnya, Jumaat 5 Februari, dan cuti sekolah berjalan kira-kira sepuluh hari di sekelilingnya.",
          "Itu memberi bentuk kepada minggu itu: rumah mula penuh dari Khamis, dapur berjalan dari pagi ke malam, dan setiap unit dalam rumah berjalan serentak selama empat hari. Kegagalan yang muncul pada Jumaat biasanya sudah ada di situ sejak November.",
        ],
      },
      {
        heading: "Mengapa 15 Januari",
        paragraphs: [
          "Cucian kimia bukan alat ganti yang boleh ditempah dalam sehari. Ia satu slot: seorang juruteknik, dua jam, dan mesin yang perlu diuji selepasnya. Dalam dua minggu sebelum perayaan, slot itu habis, dan yang tinggal ialah pembaikan kecemasan — bagus untuk kebocoran, tidak berguna untuk unit yang hanya perlu dicuci.",
          "Tempah cucian pada separuh pertama Januari. Jika anda membaca ini lebih lewat, terus ke bahagian keutamaan: masih ada urutan kerja yang berguna, cuma bukan yang anda mahu.",
        ],
      },
      {
        heading: "Makan malam reunian ialah peristiwa minyak, bukan habuk",
        paragraphs: [
          "Steamboat atau kuali yang berjalan enam jam melepaskan lebih banyak wap minyak ke udara daripada seminggu memasak biasa, dan di rumah yang ruang makannya berkongsi satu unit dengan dapur, wap itu masuk ke gegelung dan kekal di situ.",
          "Minyak tidak hilang dengan bilasan. Ia melekat pada sirip aluminium, kemudian menangkap habuk, dan gegelung bertukar daripada perak kepada seperti felt dalam satu musim. Itulah sebabnya unit yang berbau normal pada Disember boleh berbau makan malam tahun lalu menjelang Mac — filemnya masih ada, cuma lebih sejuk.",
          "Cucian yang menghilangkannya ialah cucian kimia dan bukan servis biasa: RM 160 untuk unit dinding 1.0–1.5 HP, RM 210 pada 2.0–2.5 HP, RM 250 pada 3.0–3.5 HP. Servis biasa pada RM 120–170 membersihkan penapis, blower dan saliran — perlu, tetapi ia tidak melarutkan filem minyak pada gegelung.",
        ],
      },
      {
        heading: "Unit bilik tetamu sudah mati sejak Mac",
        paragraphs: [
          "Di sinilah masalah kebanyakan tahun bermula. Unit yang tidak berjalan sebelas bulan mempunyai dulang saliran dengan lapisan biofilem kering, penapis yang menyerap apa sahaja yang bilik itu lakukan dalam tempoh itu, dan alat kawalan dengan bateri mati yang tiada siapa perasan.",
          "Jalankannya selama sejam, sekurang-kurangnya tiga hari sebelum tetamu tiba — bukan pada malam mereka tiba. Tiga hari memberi masa untuk mengetahui ia memutuskan pemutus, atau alat kawalan bukan masalahnya dan penerimanya yang rosak. Pada malam itu, ia memberi anda bilik panas dan satu permohonan maaf.",
          "Jika udara daripadanya berbau hapak lebih daripada sepuluh minit, jangan sembur apa-apa ke dalamnya. Bau itu ada pada gegelung dan dalam selongsong blower, dan aerosol hanya menutupnya selama seminggu.",
        ],
      },
      {
        heading: "Lapan orang dalam bilik yang dibina untuk empat",
        paragraphs: [
          "Aduan lain pada malam pertama ialah \"aircond tak sejuk\". Dalam ruang tamu dengan lapan orang dewasa, dapur panas di belakang dan pintu dibuka setiap beberapa minit, unit yang bersaiz betul sudah melakukan kerja yang sangat baik untuk kekal pada 25°C. Itu masalah beban, dan ia tidak diselesaikan dengan gas.",
          "Sebelum sesiapa menjual tambahan gas kepada anda, periksa penapis dan aliran udara unit luar. Jika unit itu 1.5 HP yang menyajikan bilik yang kini ada empat orang tambahan, jawapan jujurnya ialah unit kedua atau suhu lebih rendah dengan kipas — bukan refrigeran.",
        ],
      },
      {
        heading: "Jika anda terlambat: urutan kerja",
        paragraphs: [
          "Seminggu sebelum, masih ada urutan yang berguna, tetapi ia urutan keutamaan dan bukan yang anda rancang.",
        ],
        bullets: [
          "Cuci penapis malam ini. Sepuluh minit, tiada alat melebihi kerusi, dan ia peningkatan aliran udara terbesar yang masih ada pada peringkat ini.",
          "Uji setiap unit selama sejam, satu demi satu. Unit yang memutuskan pemutus semasa ujian masih boleh ditempah sebelum hujung minggu; yang memutuskan ketika tetamu ada ialah panggilan kecemasan.",
          "Tuang satu liter air ke dalam dulang saliran unit di atas meja makan dan perhatikan ia keluar. Jika perlahan, tempah lawatan dan letakkan tuala buat sementara.",
          "Kosongkan ruang di sekeliling unit luar — kotak, pokok, tangga yang tinggal di situ sejak renovasi.",
          "Jangan beli baucar cucian RM 99 pada minggu terakhir. Ekonomi baucar hanya berkesan untuk penjual apabila kalendar kosong, dan sekarang ia tidak kosong.",
        ],
      },
      {
        heading: "Kos sebenar minggu itu",
        paragraphs: [
          "Angka di bawah ialah baris yang diterbitkan, seunit. Yang berubah pada Februari bukan harga — kami tidak menaikkan kadar untuk musim — tetapi masa menunggu dan apa yang masih tersedia.",
        ],
        table: {
          head: ["Kerja", "1.0–1.5 HP", "2.0–2.5 HP", "3.0–3.5 HP"],
          rows: [
            ["Servis biasa, unit dinding", "RM 120", "RM 140", "RM 170"],
            ["Cuci kimia, unit dinding", "RM 160", "RM 210", "RM 250"],
            ["Servis biasa, cassette", "RM 160", "RM 200", "RM 230"],
            ["Cuci kimia, cassette", "RM 190", "RM 230", "RM 270"],
            ["Pemasangan, unit dinding", "RM 360", "RM 420", "RM 460"],
          ],
        },
      },
      {
        heading: "Apa yang kami tidak akan buat untuk mengejar tarikh",
        paragraphs: [
          "Kami tidak akan memasukkan cucian ke dalam slot yang tidak wujud, dan kami tidak akan menghantar juruteknik ke unit yang perlukan dua jam ke dalam ruang sejam. Cucian yang dibuat secara tergesa-gesa meninggalkan saliran separuh dibilas dan blower separuh dicuci, dan baunya kembali dalam enam minggu.",
          "Jika tarikh tidak dapat dipenuhi, kami beritahu di telefon dan menawarkan minggu selepas perayaan — gegelung tidak lebih kotor kerana menunggu sembilan hari, dan unit itu tidak digunakan sepanjang cuti.",
        ],
      },
    ],
    zh: [
      {
        heading: "要记住的日期",
        paragraphs: [
          "2027 年农历新年是 2 月 6 日（星期六），第二天是 2 月 7 日（星期日），多数州属把 2 月 8 日（星期一）列为补假。团圆饭在除夕 2 月 5 日（星期五）晚上，前后还有约十天的学校假期。",
          "这一周的样子很固定：星期四开始家里满人，厨房从早忙到晚，全屋每一台机器连着四天同时开。星期五才出问题的机器，通常是十一月就已经在等着了。",
        ],
      },
      {
        heading: "为什么是 1 月 15 日",
        paragraphs: [
          "化学清洗不是隔天就能到的零件，它是一个时段：一位技师、两个小时、事后还要测试。节前那两周，这些时段已经排满，剩下的只有紧急维修 —— 对漏水有用，对一台只是需要洗的机器毫无用处。",
          "一月上半月把清洗订下来。如果读到这段时已经过了那个时间，请直接看下面的优先顺序：还有一套有用的做法，只是不是您原本想要的那套。",
        ],
      },
      {
        heading: "团圆饭是油的事，不是灰的事",
        paragraphs: [
          "火锅或炒锅连续开六个小时，跑进空气里的油雾比平常一星期的做饭多得多；在饭厅和厨房共用一台机器的房子里，那些油雾会进盘管，然后留在那里。",
          "油不是冲得掉的。它粘在铝翅片上，再抓住灰尘，一个季节里盘管就从银色变成毛毡状。所以十二月闻起来正常的机器，到三月会有去年那顿晚饭的味道 —— 油膜还在，只是凉了。",
          "能去掉它的是化学清洗，不是普通保养：1.0–1.5 匹壁挂机 RM 160、2.0–2.5 匹 RM 210、3.0–3.5 匹 RM 250。RM 120–170 的普通保养清滤网、风轮与排水 —— 必要，但它溶不掉盘管上的油膜。",
        ],
      },
      {
        heading: "客房那台，从三月就没开过",
        paragraphs: [
          "多数年份的问题都出在这里。十一个月不用的机器，接水盘上有一层干掉的生物膜，滤网吸饱了那间房这段时间里的一切，遥控器电池没电也没人发现。",
          "至少提前三天，让它连续跑一个小时 —— 不是客人到的那晚。三天够您发现它会跳闸，或者问题不在遥控器而在接收器。客人到的那晚才发现，换来的是一间热房和一句道歉。",
          "如果出风有霉味超过十分钟，别往机器里喷任何东西。那味道在盘管和风轮壳上，气雾剂只能盖住一个星期。",
        ],
      },
      {
        heading: "八个人挤在按四个人配的房间里",
        paragraphs: [
          "第一晚的另一句抱怨是「不冷」。客厅里八个大人、背后一个热厨房、门每隔几分钟开一次 —— 一台匹数配得刚好的机器能把室温压在 25°C，已经做得很好。那是负荷问题，加雪种解决不了。",
          "在有人卖您加气之前，先看滤网和室外机的出风。如果那台 1.5 匹现在要服务多四个人，诚实的答案是加一台机器，或者把温度调低再开风扇 —— 不是冷媒。",
        ],
      },
      {
        heading: "拖到最后一刻：按这个顺序做",
        paragraphs: [
          "只剩一周时，还是有一套有用的顺序，但那是筛选式的顺序，不是您原本计划的那套。",
        ],
        bullets: [
          "今晚洗滤网。十分钟，除了椅子不需要工具，而且这是这个阶段还拿得到的最大的风量提升。",
          "一台一台，每台试一个小时。测试时跳闸的机器，周末前还订得到；客人已经在家才跳闸的，是紧急上门。",
          "往饭厅上方那台机器的接水盘倒一升水，看它多久流走。慢，就预约上门，期间先垫毛巾。",
          "清掉室外机周围堆着的东西 —— 纸箱、花盆、装修后一直放在那里的梯子。",
          "最后一周不要买 RM 99 的洗机券。券的账只在档期空的时候对卖家有利，而现在档期不空。",
        ],
      },
      {
        heading: "这一周实际要花多少",
        paragraphs: [
          "下表是公布价目，按台计。二月改变的不是价格 —— 我们不为季节涨价 —— 而是等候时间，以及还有什么能排得上。",
        ],
        table: {
          head: ["工程", "1.0–1.5 匹", "2.0–2.5 匹", "3.0–3.5 匹"],
          rows: [
            ["壁挂机普通保养", "RM 120", "RM 140", "RM 170"],
            ["壁挂机化学清洗", "RM 160", "RM 210", "RM 250"],
            ["天花机普通保养", "RM 160", "RM 200", "RM 230"],
            ["天花机化学清洗", "RM 190", "RM 230", "RM 270"],
            ["壁挂机安装", "RM 360", "RM 420", "RM 460"],
          ],
        },
      },
      {
        heading: "为了赶日期，我们不会做的事",
        paragraphs: [
          "我们不会把一次清洗塞进不存在的时段，也不会让技师把两小时的活压进一小时的空档。赶出来的清洗，排水只冲了一半、风轮只洗了一半，六周后味道就回来。",
          "如果日期真的排不上，我们会在电话里直说，并给节后那一周的档期 —— 盘管不会因为多等九天就更脏，何况整个假期机器本来就不用。",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "When should I book a wash before Chinese New Year 2027?",
        answer:
          "The first half of January. Reunion dinner is 5 February and the holiday runs to about 8 February, so the fortnight before it is the busiest of the year. A wash booked after 20 January usually lands in the week after the festival.",
      },
      {
        question: "Is a basic service enough, or do I need the chemical wash?",
        answer:
          "If the unit is in a kitchen or a dining area that shares a unit with cooking, the chemical wash is the one that removes the grease film. For a bedroom unit that only needs its filter, blower and drain cleaned, the basic service at RM 120–170 is the correct and cheaper job.",
      },
      {
        question: "The unit has not been used for a year. What should I check first?",
        answer:
          "Batteries in the remote, then the filter, then a one-hour test run three days before you need it. Run it long enough to get past the first ten minutes — that is when a musty coil announces itself and when a failing capacitor shows up as a unit that starts and stops.",
      },
      {
        question: "Do prices go up over the festive season?",
        answer:
          "No. The published rows are the same in February as in July. What changes is availability, and we would rather say a date is full than charge a premium for the same two hours of work.",
      },
      {
        question: "My living room is full of guests and the air-cond is struggling. Gas top-up?",
        answer:
          "Almost certainly not. Eight people, a hot kitchen and an open door are a load the unit was not sized for. Check the filter, clear the outdoor unit, and expect a 1.5 HP unit to hold about 25°C, not 18°C. A top-up on a system that is not short of gas changes nothing except the bill.",
      },
    ],
    ms: [
      {
        question: "Bilakah saya patut tempah cucian sebelum Tahun Baru Cina 2027?",
        answer:
          "Separuh pertama Januari. Makan malam reunian ialah 5 Februari dan cuti berjalan hingga sekitar 8 Februari, jadi dua minggu sebelumnya ialah yang paling sibuk dalam setahun. Cucian yang ditempah selepas 20 Januari biasanya jatuh pada minggu selepas perayaan.",
      },
      {
        question: "Servis biasa cukup, atau saya perlukan cucian kimia?",
        answer:
          "Jika unit berada di dapur atau ruang makan yang berkongsi unit dengan memasak, cucian kimia ialah yang menghilangkan filem minyak. Untuk unit bilik tidur yang hanya perlu penapis, blower dan saliran dicuci, servis biasa pada RM 120–170 ialah kerja yang betul dan lebih murah.",
      },
      {
        question: "Unit tidak digunakan setahun. Apa yang perlu diperiksa dahulu?",
        answer:
          "Bateri alat kawalan, kemudian penapis, kemudian ujian sejam tiga hari sebelum anda memerlukannya. Jalankan cukup lama untuk melepasi sepuluh minit pertama — di situlah gegelung hapak memberitahu dan kapasitor yang hampir rosak muncul sebagai unit yang hidup dan mati.",
      },
      {
        question: "Adakah harga naik pada musim perayaan?",
        answer:
          "Tidak. Baris yang diterbitkan sama pada Februari dan Julai. Yang berubah ialah ketersediaan, dan kami lebih suka berkata tarikh penuh daripada mengenakan tambahan untuk dua jam kerja yang sama.",
      },
      {
        question: "Ruang tamu penuh tetamu dan aircond tercungap. Tambah gas?",
        answer:
          "Hampir pasti tidak. Lapan orang, dapur panas dan pintu terbuka ialah beban yang unit itu tidak direka untuknya. Periksa penapis, bersihkan unit luar, dan jangkakan unit 1.5 HP kekal sekitar 25°C, bukan 18°C. Tambahan gas pada sistem yang tidak kekurangan gas tidak mengubah apa-apa melainkan bil.",
      },
    ],
    zh: [
      {
        question: "2027 农历新年前，什么时候该预约清洗？",
        answer:
          "一月上半月。团圆饭在 2 月 5 日，假期到 2 月 8 日左右，所以之前那两周是一年中最忙的。1 月 20 日之后才订的清洗，多半会排到节后那一周。",
      },
      {
        question: "普通保养够吗，还是需要化学清洗？",
        answer:
          "如果机器在厨房，或者饭厅那台与做饭共用，去掉油膜的是化学清洗。卧室机只需要清滤网、风轮与排水，RM 120–170 的普通保养才是正确也更便宜的做法。",
      },
      {
        question: "机器一年没用了，先检查什么？",
        answer:
          "先看遥控器电池，再看滤网，然后在需要用的三天前试机一个小时。要跑过最初那十分钟 —— 发霉的盘管就是在那时说出来的，而快坏的电容会表现为一台反复启停的机器。",
      },
      {
        question: "过节期间会涨价吗？",
        answer:
          "不会。公布价目在二月和七月一样。变的是档期，而我们宁愿说「排满了」，也不想为同样的两个小时多收钱。",
      },
      {
        question: "客厅满是客人，冷气出力不足。要加气吗？",
        answer:
          "几乎肯定不要。八个人、热厨房、门一直开，是这台机器的匹数没有覆盖的负荷。洗滤网、清室外机，然后接受 1.5 匹在 25°C 左右，而不是 18°C。系统不缺气时加气，唯一会变的是账单。",
      },
    ],
  },
  related: {
    services: ["chemicalWash", "servicing", "installation"],
    problems: ["notCooling", "badSmell", "undersizedUnit"],
    posts: ["chemical-wash-vs-basic-service", "aircond-smelly-causes", "aircond-booking-options-guide"],
  },
};

export default post;
