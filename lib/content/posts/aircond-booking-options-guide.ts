import type { BlogPost } from "@/lib/content/types";

const post: BlogPost = {
  slug: "aircond-booking-options-guide",
  categoryKey: "guides",
  category: { en: "Guides", ms: "Panduan", zh: "指南" },
  title: {
    en: "Online, WhatsApp or a phone call: how to book an air-cond service properly",
    ms: "Dalam talian, WhatsApp atau panggilan: cara menempah servis aircond dengan betul",
    zh: "线上、WhatsApp 还是打电话：洗冷气到底该怎样预约",
  },
  excerpt: {
    en: "Most bad service experiences start with a bad booking message. Here is what to send, which channel suits which problem, and how slot windows actually work.",
    ms: "Kebanyakan pengalaman servis yang buruk bermula dengan mesej tempahan yang buruk. Ini apa yang perlu dihantar, saluran mana sesuai untuk masalah apa, dan cara tetingkap slot berfungsi.",
    zh: "大多数糟糕的服务体验，都从一句糟糕的预约消息开始。该发什么、哪种问题走哪个渠道、时段窗口怎么运作，一次讲清。",
  },
  date: "2026-11-30",
  readingMinutes: 4,
  image: {
    src: "/blog/aircond-booking-options-guide.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A homeowner messaging an air-cond service booking on WhatsApp while a wall calendar and a split unit are visible",
      ms: "Pemilik rumah menghantar mesej tempahan servis aircond melalui WhatsApp dengan kalendar dinding dan unit split kelihatan",
      zh: "屋主在 WhatsApp 上预约洗冷气，旁边可见挂历和一台挂机",
    },
  },
  body: {
    en: [
      {
        heading: "What same-day service really means",
        paragraphs: [
          "Same-day is a capacity claim, not a promise. A workshop can only offer it if a technician finishes early or a slot is cancelled, and most cut off same-day requests around 2 pm because a chemical wash started at 4 pm is a rushed job.",
          "It also usually carries a premium, or it means your job fills the last slot of the day, when everyone is tired. If the problem is a genuine emergency — water pouring through a ceiling, a burning smell — say so in the first line and expect to pay for priority.",
          "For anything non-urgent, next-day or a chosen two-hour window is the better booking. The work gets a fresh technician and you get a proper start time.",
        ],
      },
      {
        heading: "The three channels, honestly compared",
        paragraphs: [
          "WhatsApp is the default in Malaysia and still the best for anything with detail: photos of the unit, the model sticker, the leak, the error code. It creates a written record you can scroll back to, which matters when a price is disputed later.",
          "An online form is better for standard, priced work — a routine service on two units at a fixed rate. You get the package and the price without a conversation, and the booking is confirmed by email or SMS.",
          "Platform apps sit in between: they add a payment trail and a rating system, but the technician you get is whoever accepted the job, and the platform takes a cut that has to come from somewhere.",
        ],
      },
      {
        heading: "What to put in the message",
        paragraphs: [
          "Number of units, type (wall-mounted, ceiling cassette or floor-standing), and the brand and model if you can read the sticker. Horsepower matters for pricing the visit, not just the work.",
          "The symptom in plain words: \"not cold but the fan runs\", \"dripping from the right side\", \"blinking green light twice\". Photos of the indoor unit, the outdoor unit, and the model plate save an entire round of questions.",
          "Your address with the property type, the floor, and whether there is lift access and parking. A sixth-floor walk-up with no lift changes the arrival time and sometimes the price.",
        ],
      },
      {
        heading: "Why you get a window, not a time",
        paragraphs: [
          "A two-hour window exists because the job before yours may be a 40-minute basic service or a four-hour overhaul, and no one can know until they open the unit. Windows are the honest way to schedule that.",
          "Ask for the first slot of the morning if your day is tight. Morning slots slip least, because nothing has run late yet.",
          "Ask, too, whether the technician will call 30 minutes before arrival. A company that does this is organised; one that does not is the reason people wait half a day at home.",
        ],
      },
      {
        heading: "Deposits, rescheduling and no-shows",
        paragraphs: [
          "A deposit for a routine service is a warning sign. A deposit for a large installation — where materials are cut and ordered — is reasonable, provided it is paid to a company account and comes with a receipt.",
          "Confirm the rescheduling policy in writing: how much notice, and whether a reschedule costs anything. Rain is a legitimate reason to postpone outdoor work, not indoor servicing.",
          "If a technician does not arrive and does not call, that is information. Do not chase a second time; the reliability you are seeing is the reliability you are buying.",
        ],
      },
      {
        heading: "Booking around the Malaysian calendar",
        paragraphs: [
          "The three weeks before Chinese New Year and the week before Hari Raya are the busiest of the year — book ten days ahead or accept next week. The haze season and the first hot spell in March also fill slots quickly.",
          "The quietest windows are mid-week, mid-month, and the weeks right after a long holiday. If your service is not urgent, those are the dates when you get the first slot and the technician's full attention.",
          "For businesses, book before opening or after closing if the shop cannot shut. It costs more, but it costs less than a day of lost takings.",
        ],
      },
      {
        heading: "What a confirmation should contain",
        paragraphs: [
          "A booking is only as good as the message you get back. Five lines, and if any of them is missing you will be the one chasing on the day.",
        ],
        table: {
          head: ["Line", "Why it matters", "If it is missing"],
          rows: [
            ["Date and window", "You can plan the day around it", "You wait at home from morning to night"],
            ["How many units, and which type", "The crew and the timing are planned on this", "A one-unit slot arrives at a three-unit flat"],
            ["Price, and what triggers extra", "No argument at the door", "The invoice is higher than the message"],
            ["Company name and technician", "You know who is coming", "Anyone can turn up and say they were sent"],
            ["Reschedule and cancellation terms", "You know what a change costs", "A deposit disappears quietly"],
          ],
        },
      },
      {
        heading: "Three questions worth asking on the phone",
        paragraphs: [
          "They take thirty seconds and they separate a dispatch desk from a company that will still answer in a month.",
        ],
        bullets: [
          "Is the visit charge separate from the repair, and is it credited if I go ahead?",
          "If the technician is delayed, do you call me, or do I call you?",
          "Is the price for my unit type fixed, or does it change when he sees the unit?",
        ],
      },
    ],
    ms: [
      {
        heading: "Apa sebenarnya maksud servis hari sama",
        paragraphs: [
          "Hari sama ialah dakwaan kapasiti, bukan janji. Bengkel hanya boleh menawarkannya jika juruteknik selesai awal atau satu slot dibatalkan, dan kebanyakan menutup permintaan hari sama sekitar 2 petang kerana cuci kimia yang bermula 4 petang ialah kerja tergesa-gesa.",
          "Ia juga biasanya membawa caj tambahan, atau bermakna kerja anda mengisi slot terakhir hari itu, ketika semua orang sudah letih. Jika masalahnya benar-benar kecemasan — air mencurah melalui siling, bau terbakar — nyatakan pada baris pertama dan bersedia membayar untuk keutamaan.",
          "Untuk apa-apa yang tidak mendesak, esok atau tetingkap dua jam pilihan anda ialah tempahan yang lebih baik. Kerja mendapat juruteknik segar dan anda mendapat waktu mula yang betul.",
        ],
      },
      {
        heading: "Tiga saluran, dibandingkan dengan jujur",
        paragraphs: [
          "WhatsApp ialah lalai di Malaysia dan masih terbaik untuk apa-apa yang berperincian: gambar unit, pelekat model, kebocoran, kod ralat. Ia mewujudkan rekod bertulis yang boleh ditatal semula, penting apabila harga dipertikaikan kemudian.",
          "Borang dalam talian lebih baik untuk kerja standard berharga — servis rutin dua unit pada kadar tetap. Anda mendapat pakej dan harga tanpa perbualan, dan tempahan disahkan melalui e-mel atau SMS.",
          "Aplikasi platform berada di tengah: ia menambah jejak bayaran dan sistem penilaian, tetapi juruteknik yang anda dapat ialah siapa yang menerima kerja itu, dan platform mengambil bahagian yang perlu datang dari suatu tempat.",
        ],
      },
      {
        heading: "Apa yang perlu dimasukkan dalam mesej",
        paragraphs: [
          "Bilangan unit, jenis (dinding, kaset siling, berdiri lantai), dan jenama serta model jika anda boleh membaca pelekatnya. Kuasa kuda penting untuk harga lawatan, bukan hanya kerja.",
          "Gejala dalam kata biasa: \"tidak sejuk tetapi kipas berjalan\", \"menitis dari sebelah kanan\", \"lampu hijau berkelip dua kali\". Gambar unit dalaman, unit luaran, dan plat model menjimatkan satu pusingan soalan.",
          "Alamat anda dengan jenis hartanah, tingkat, dan sama ada ada lif serta tempat letak kereta. Rumah tingkat enam tanpa lif mengubah masa tiba dan kadangkala harga.",
        ],
      },
      {
        heading: "Mengapa anda dapat tetingkap, bukan waktu",
        paragraphs: [
          "Tetingkap dua jam wujud kerana kerja sebelum anda mungkin servis asas 40 minit atau overhaul empat jam, dan tiada siapa tahu sehingga unit dibuka. Tetingkap ialah cara jujur menjadualkannya.",
          "Minta slot pertama pagi jika hari anda ketat. Slot pagi paling jarang lewat, kerana belum ada apa-apa yang berlari lambat.",
          "Tanya juga sama ada juruteknik akan menelefon 30 minit sebelum tiba. Syarikat yang berbuat demikian teratur; yang tidak, itulah sebab orang menunggu separuh hari di rumah.",
        ],
      },
      {
        heading: "Deposit, penjadualan semula dan tidak hadir",
        paragraphs: [
          "Deposit untuk servis rutin ialah tanda amaran. Deposit untuk pemasangan besar — di mana bahan dipotong dan ditempah — adalah wajar, asalkan dibayar ke akaun syarikat dan disertai resit.",
          "Sahkan polisi penjadualan semula secara bertulis: berapa banyak notis, dan sama ada ia berharga. Hujan ialah alasan sah untuk menangguhkan kerja luar, bukan servis dalaman.",
          "Jika juruteknik tidak tiba dan tidak menelefon, itu maklumat. Jangan kejar kali kedua; kebolehpercayaan yang anda lihat itulah yang anda beli.",
        ],
      },
      {
        heading: "Menempah mengikut kalendar Malaysia",
        paragraphs: [
          "Tiga minggu sebelum Tahun Baru Cina dan seminggu sebelum Hari Raya ialah yang paling sibuk dalam setahun — tempah sepuluh hari awal atau terima minggu depan. Musim jerebu dan gelombang panas pertama pada Mac juga cepat memenuhi slot.",
          "Tetingkap paling tenang ialah pertengahan minggu, pertengahan bulan, dan minggu selepas cuti panjang. Jika servis anda tidak mendesak, itulah tarikh anda mendapat slot pertama dan perhatian penuh juruteknik.",
          "Untuk perniagaan, tempah sebelum buka atau selepas tutup jika kedai tidak boleh ditutup. Ia lebih mahal, tetapi lebih murah daripada kehilangan sehari pendapatan.",
        ],
      },
      {
        heading: "Apa yang patut ada dalam pengesahan",
        paragraphs: [
          "Tempahan hanya sebaik mesej yang anda terima balik. Lima baris, dan jika mana-mana tiada, andalah yang akan mengejar pada hari itu.",
        ],
        table: {
          head: ["Baris", "Kenapa penting", "Jika tiada"],
          rows: [
            ["Tarikh dan tetingkap", "Anda boleh merancang hari itu", "Anda menunggu di rumah dari pagi ke malam"],
            ["Berapa unit, dan jenis apa", "Krew dan masa dirancang atas ini", "Slot satu unit tiba di flat tiga unit"],
            ["Harga, dan apa yang mencetuskan tambahan", "Tiada hujah di pintu", "Invois lebih tinggi daripada mesej"],
            ["Nama syarikat dan juruteknik", "Anda tahu siapa datang", "Sesiapa boleh muncul dan kata dia dihantar"],
            ["Terma jadual semula dan pembatalan", "Anda tahu kos perubahan", "Deposit hilang tanpa bunyi"],
          ],
        },
      },
      {
        heading: "Tiga soalan wajar ditanya di telefon",
        paragraphs: [
          "Ia mengambil tiga puluh saat dan ia memisahkan meja penghantaran daripada syarikat yang masih akan menjawab sebulan kemudian.",
        ],
        bullets: [
          "Adakah caj lawatan berasingan daripada pembaikan, dan adakah ia dikreditkan jika saya teruskan?",
          "Jika juruteknik lewat, adakah anda menghubungi saya, atau saya menghubungi anda?",
          "Adakah harga untuk jenis unit saya tetap, atau berubah apabila dia melihat unit itu?",
        ],
      },
    ],
    zh: [
      {
        heading: "「当天上门」到底是什么意思",
        paragraphs: [
          "当天是一种产能说法，不是承诺。只有技师提早收工或有人取消，工场才排得出来；大多数工场下午两点就截止当天的单，因为四点才开始的化学清洗只能赶。",
          "它通常还要加价，或者意味着你这单填了一天的最后一格 —— 所有人都累的时候。如果真的是紧急状况（天花板灌水、有焦味），第一句就讲清楚，并且准备付优先费。",
          "不急的事，隔天或自己挑一个两小时的窗口反而更好：技师是刚上工的，你也有个正经的开工时间。",
        ],
      },
      {
        heading: "三个渠道，老实地比一比",
        paragraphs: [
          "在马来西亚，WhatsApp 是默认渠道，细节多的活也还是它最好用：机器的照片、型号贴纸、漏水位置、故障码。它留下可以往回翻的书面记录 —— 日后价钱有争议时，这很重要。",
          "线上表单适合标准化、已定价的活 —— 两台例行保养、固定价。不聊天就能拿到套餐和价格，确认信走邮件或短信。",
          "平台 App 在两者之间：多了一条付款轨迹和评分系统，但派来的是抢到单的那位技师，而平台抽成，总要有人来出。",
        ],
      },
      {
        heading: "预约消息里要写什么",
        paragraphs: [
          "几台、什么型式（挂机、天花卡式、座地机），能读到贴纸就写品牌和型号。匹数影响上门价，不只影响工时。",
          "症状用大白话：\"不冷但风在吹\"、\"右边滴水\"、\"绿灯闪两下\"。室内机、室外机、型号铭牌各拍一张，能省掉一整轮问答。",
          "地址加上房屋类型、楼层、有没有电梯和车位。六楼没电梯，到达时间和有时候的价格都不一样。",
        ],
      },
      {
        heading: "为什么给你一个时段，而不是一个时间点",
        paragraphs: [
          "两小时窗口存在的原因：你前面那单可能是 40 分钟的基本保养，也可能是四小时的大修，没拆开谁也不知道。窗口是排班唯一老实的办法。",
          "时间紧就要求当天第一个时段。早上的时段最少延误，因为前面还没有任何一单跑晚。",
          "顺便问一句：技师到之前 30 分钟会不会打电话。会打的，是有组织的公司；不会的，就是让人在家等半天的原因。",
        ],
      },
      {
        heading: "订金、改期和放鸽子",
        paragraphs: [
          "例行保养要订金，是警讯。大型安装要订金 —— 材料要裁、要订 —— 合理，但必须打进公司账户并给收据。",
          "改期政策要问清并留下书面：提前多久、要不要收费。下雨是延后室外工作的正当理由，不是室内保养的理由。",
          "技师没到也没打电话，这本身就是信息。不必追第二次；你现在看到的可靠度，就是你在买的可靠度。",
        ],
      },
      {
        heading: "跟着马来西亚的日历预约",
        paragraphs: [
          "农历新年前三周、开斋节前一周，是一年最忙的时候 —— 提前十天订，否则就认了下周。烟霾季和三月的第一波热浪，时段也很快被填满。",
          "最空的是周中、月中，以及长假刚过的那几周。不急的话，那才是你能拿到第一个时段、技师也能专心做你这一单的日子。",
          "做生意的，店不能关就订开门前或打烊后的时段。贵一点，但比损失一天营业额便宜。",
        ],
      },
      {
        heading: "一份确认该写清楚什么",
        paragraphs: [
          "预约的好坏，就看您收到的那条回复。五行内容，少任何一行，当天追人的就是您。",
        ],
        table: {
          head: ["那一行", "为什么重要", "少了的后果"],
          rows: [
            ["日期和时段", "您可以照这个安排一天", "从早等到晚，人没来"],
            ["几台、什么机型", "班组和人手是按这个排的", "按一台排的档期，到了三台的单位"],
            ["价格，以及什么情况会加钱", "门口不用争", "账单比那条消息高"],
            ["公司名和技师名", "您知道来的是谁", "随便一个人上门，说是被派来的"],
            ["改期和取消条款", "您知道改一次要付什么", "定金悄悄没了"],
          ],
        },
      },
      {
        heading: "电话里值得问的三个问题",
        paragraphs: [
          "花三十秒，却能分清楚「一张派单桌」和「一个月后还接电话的公司」。",
        ],
        bullets: [
          "上门费和维修费是分开的吗？决定要做，这笔会不会抵扣？",
          "技师迟到的话，是你们打给我，还是我打给你们？",
          "我这种机型的价格是固定的，还是他到了现场再看机定价？",
        ],
      },
    ],
  },
  related: {
    services: ["servicing", "chemicalWash"],
    problems: ["notCooling", "waterLeaking"],
  },
  faqs: {
    en: [
      {
        question: "Can I book by WhatsApp instead of calling?",
        answer: "Yes, and for most people it is better: the unit count, the model number and the photographs stay in one thread. What matters is that the reply repeats the five confirmation lines back, so the booking is a written record rather than an understanding.",
      },
      {
        question: "Is a deposit normal for a service booking?",
        answer: "It is common for installations and for site work that needs materials or a lift booking, and unusual for a routine wash. If a deposit is asked for, the terms should say what happens if you reschedule — and a company that will not put that in writing is telling you something.",
      },
      {
        question: "Why will nobody give me an exact time?",
        answer: "Because a wash runs longer on a dirty unit, and the visit before yours is the one that decides. A window of two to three hours is honest; a precise time given a week ahead is a guess wearing a suit.",
      },
      {
        question: "Is a phone call still the fastest way to book?",
        answer:
          "For a same-day job, usually yes: the person taking the call can see the day's route. WhatsApp is better when you need to send a photo of the unit or the fault. Neither replaces writing down the address and the unit count.",
      },
      {
        question: "What should I send so the quote is not changed on arrival?",
        answer:
          "The unit type, the number of units, the floor and whether there is lift access, and one photo of the indoor unit and one of the outdoor unit. That is enough to price the visit rather than guess at it.",
      },
    ],
    ms: [
      {
        question: "Bolehkah saya menempah melalui WhatsApp dan bukan menelefon?",
        answer: "Boleh, dan bagi kebanyakan orang ia lebih baik: bilangan unit, nombor model dan gambar kekal dalam satu urutan. Yang penting ialah balasan itu mengulangi lima baris pengesahan, supaya tempahan menjadi rekod bertulis dan bukan kefahaman.",
      },
      {
        question: "Adakah deposit biasa untuk tempahan servis?",
        answer: "Ia lazim untuk pemasangan dan kerja tapak yang memerlukan bahan atau tempahan lif, dan luar biasa untuk cucian rutin. Jika deposit diminta, termanya patut menyatakan apa berlaku jika anda menjadualkan semula — dan syarikat yang enggan menulisnya sedang memberitahu sesuatu.",
      },
      {
        question: "Kenapa tiada siapa boleh beri masa yang tepat?",
        answer: "Kerana cucian mengambil masa lebih lama pada unit kotor, dan lawatan sebelum anda yang menentukannya. Tetingkap dua hingga tiga jam itu jujur; masa tepat yang diberi seminggu lebih awal ialah tekaan berbaju.",
      },
      {
        question: "Adakah panggilan telefon masih cara terpantas untuk menempah?",
        answer:
          "Untuk kerja hari sama, biasanya ya: orang yang menjawab dapat melihat laluan hari itu. WhatsApp lebih baik apabila anda perlu menghantar gambar unit atau kerosakan. Kedua-duanya tidak menggantikan menulis alamat dan bilangan unit.",
      },
      {
        question: "Apa yang patut saya hantar supaya sebut harga tidak berubah semasa tiba?",
        answer:
          "Jenis unit, bilangan unit, tingkat dan sama ada ada lif, serta satu gambar unit dalam dan satu unit luar. Itu cukup untuk menilai lawatan dan bukan meneka.",
      },
    ],
    zh: [
      {
        question: "可以用 WhatsApp 预约，不用打电话吗？",
        answer: "可以，对多数人还更好：台数、型号和照片都留在同一条对话里。要紧的是对方把五条确认复述回来，让预约成为书面记录，而不是「我以为」。",
      },
      {
        question: "保养预约收定金正常吗？",
        answer: "安装、以及需要材料或订电梯的现场工程，很常见；例行清洗收定金就不寻常。如果收，条款要写清楚改期会怎样 —— 不愿写下来的公司，已经在告诉您一些事了。",
      },
      {
        question: "为什么没人肯给准确时间？",
        answer: "因为脏机器的清洗会拖长，而决定您这一趟的，是您前面那一趟。两到三小时的时段是诚实的；提前一周给出的精确时间，是穿了西装的猜测。",
      },
      {
        question: "打电话还是最快的预约方式吗？",
        answer:
          "当天要做的活，通常是的：接电话的人看得到当天的路线。需要发机器或故障照片时，WhatsApp 更好。两者都替代不了把地址和台数写清楚。",
      },
      {
        question: "要发什么，报价才不会到现场又变？",
        answer:
          "机型、台数、楼层以及有没有电梯，再各一张室内机和室外机的照片。有这些就能按实际的活报价，而不是猜。",
      },
    ],
  },
  };

export default post;
