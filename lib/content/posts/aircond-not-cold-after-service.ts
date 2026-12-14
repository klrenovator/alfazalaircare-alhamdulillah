import type { BlogPost } from "@/lib/content/types";

const post: BlogPost = {
  slug: "aircond-not-cold-after-service",
  categoryKey: "troubleshooting",
  category: { en: "Troubleshooting", ms: "Penyelesaian masalah", zh: "故障排查" },
  title: {
    en: "Air-cond not cold after a service? Seven reasons, and what your technician should have checked",
    ms: "Aircond tak sejuk selepas servis? Tujuh punca, dan apa yang juruteknik anda sepatutnya periksa",
    zh: "保养完还是不冷？七个原因，以及技师本该检查什么",
  },
  excerpt: {
    en: "A service cleans. It does not diagnose. That gap is where most \"it's still not cold\" complaints come from — and it is usually visible in the job sheet.",
    ms: "Servis mencuci. Ia tidak mendiagnosis. Jurang itulah punca kebanyakan aduan \"masih tak sejuk\" — dan biasanya ia kelihatan pada helaian kerja.",
    zh: "保养是清洗，不是诊断。大多数「还是不够冷」的投诉就出在这个缺口上 —— 而且通常能在工单上看出来。",
  },
  date: "2026-12-01",
  differentiator: {
    en:
      "This page is about a unit that was serviced and still is not cold — what the technician owes you, and which faults a service cannot reach. For a general symptom map, start with the not-cold causes guide.",
    ms:
      "Halaman ini tentang unit yang sudah diservis tetapi masih tidak sejuk — apa yang juruteknik tanggung, dan kerosakan mana yang tidak dapat dicapai servis. Untuk peta gejala umum, mulakan dengan panduan punca tidak sejuk.",
    zh:
      "这页讲「保养过还是不冷」—— 技师该负责什么、哪些故障保养根本够不着。要看一般的症状地图，请从不冷原因那篇开始。",
  },
  readingMinutes: 7,
  image: {
    src: "/blog/aircond-not-cold-after-service.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A homeowner checking the louvre of a wall-mounted air conditioner for cold air",
      ms: "Pemilik rumah memeriksa louvre aircond dinding untuk merasai udara sejuk",
      zh: "屋主伸手试探挂机出风口有没有冷风",
    },
  },
  body: {
    en: [
      {
        heading: "The distinction nobody explains at booking",
        paragraphs: [
          "A basic service is a cleaning task with some measurements attached. It removes what has accumulated on the surfaces the technician can reach, checks that the drain flows, and confirms the machine starts and runs. That is a maintenance job, and on a unit whose only problem was dust, it fixes the problem.",
          "It is not a diagnosis. A service does not tell you whether the compressor is weak, whether the system is undercharged, whether the thermistor reads correctly at 26 degrees, or whether the unit was ever the right capacity for the room. Those are different tests, done with different instruments, and most service prices do not include them.",
          "So when a unit is still not cold an hour after the technician leaves, the usual cause is not that the service was done badly. It is that the service was never going to solve that particular fault, and nobody said so before booking.",
        ],
        table: {
          head: ["What you noticed", "A service can fix it", "What it actually needs"],
          rows: [
            ["Cool, but airflow is weak", "Yes, if the filter or coil face is the cause", "Nothing further"],
            ["Not cold at all, gas pressure low", "No — a service does not add gas", "Leak test, then a top-up"],
            ["Musty smell returns within weeks", "Partly", "Chemical wash or overhaul"],
            ["Water dripping from the indoor unit", "Yes, if the drain was blocked", "Drain re-routed if it keeps blocking"],
          ],
        }
      },
      {
        heading: "One: the fault was never a cleaning problem",
        paragraphs: [
          "This is the most common reason and the least satisfying. The unit was cleaned correctly and it is still warm because the fault is mechanical or electrical: a failing capacitor that stops the compressor starting reliably, a thermistor reading high so the unit thinks the room is colder than it is, a control board not energising the outdoor unit, a compressor that has lost compression.",
          "A technician doing a service may notice some of these — a compressor that hums without starting is hard to miss — but the job he was booked for does not include proving them. If your complaint is performance rather than dirt, say so at booking so the visit is priced as a diagnostic instead.",
        ]
      },
      {
        heading: "Two: gas was low, and a service does not add gas",
        paragraphs: [
          "A basic service reads the gas pressure and reports it. It does not top the system up, because a correct service should never need to. If the pressure was low and the technician told you so, the unit will perform exactly as it did before the clean.",
          "The trap here is the reverse complaint, which is far more common: a company that quietly adds gas during a service to make the unit feel colder, without finding the leak. That looks like good service and costs you the same gas again in three months, plus whatever the leak did to the compressor in the meantime.",
        ],
      },
      {
        heading: "Three: the coil is fouled and only a wash or overhaul reaches it",
        paragraphs: [
          "A service cleans the accessible face of the coil. If the back face and the blower wheel are coated, the unit's heat transfer is still compromised, and the airflow is still restricted by a blower that cannot pass air properly.",
          "The tell is that the airflow is weak even though the filter is clean and the front of the coil looks better. Ask what the technician observed behind the blower — if he cannot answer, the coil's condition was never assessed.",
        ],
      },
      {
        heading: "Four: the drain was cleared but the unit is still wet",
        paragraphs: [
          "A blocked drain is a water problem, not a cooling problem, so clearing it will not change the temperature. But there is a related failure worth knowing: a drain that has been cleared still leaves a wet drain pan and wet insulation, and if the insulation around the copper has become saturated, the unit loses a noticeable amount of capacity to condensation on the pipe rather than cooling the room.",
          "Saturated pipe insulation is easy to check and rarely checked. Squeeze it. If it is wet through, it needs replacing, and that is a separate job from the service.",
        ],
      },
      {
        heading: "Five: the filter was washed and put back wet",
        paragraphs: [
          "A damp filter restricts airflow almost as badly as a dirty one until it dries, and it is a straight path to the musty smell returning within a week. Filters should go back bone dry, which in Malaysian humidity means twenty minutes in sun or an hour in front of a fan, not a quick shake.",
          "If the smell or the weak airflow appeared in the first day after a service, this is the first thing to suspect — and it costs nothing to fix.",
        ],
      },
      {
        heading: "Six: the unit is the wrong size, and cleaning cannot fix that",
        paragraphs: [
          "If the room needs 12,000 BTU and the unit is 9,000, then on a hot afternoon it will run continuously and still not reach the set temperature — whether the coil is spotless or not. Cleaning improves a marginal unit's performance by a few percent. It does not close a thirty percent capacity gap.",
          "This is worth knowing because it is the one cause on this list that a service can never resolve, no matter how many times you book one. If the unit has never really been cold since installation, that is the question to ask, not whether it needs another wash.",
        ],
      },
      {
        heading: "Seven: it was cleaned, but not commissioned",
        paragraphs: [
          "The last step of a proper job is a measurement: run the unit for fifteen minutes and record the supply and return air temperatures. The difference between them tells you whether the machine is actually doing work. A technician who leaves without that reading has no evidence his clean achieved anything, and you have no baseline to compare against next time.",
          "Ask for the reading. On a healthy wall unit in Malaysian conditions you should see a meaningful gap between the air going in and the air coming out. If the numbers are not on your job sheet, the job was not finished.",
        ],
      },
      {
        heading: "What to do about it",
        paragraphs: [
          "Before you call anyone back, check the two things you can check: are the filters dry and correctly seated, and is the remote in the mode you think it is. Both cause a surprising share of \"still not cold\" calls, and both take two minutes.",
          "If those are fine, describe the symptom precisely when you call: how long until it feels warm, whether the outdoor unit's fan is turning, whether anything clicks and stops, and what the display shows. That converts a second service visit into a diagnostic visit, which is the visit you actually need.",
          "And when you book, say what you want. \"Please clean it\" and \"please find out why it is not cold\" are different jobs at different prices, and choosing the right one first is the cheapest thing you will do all week.",
        ],
      },
    ],
    ms: [
      {
        heading: "Perbezaan yang tiada siapa jelaskan semasa tempahan",
        paragraphs: [
          "Servis biasa ialah kerja mencuci yang disertakan beberapa pengukuran. Ia membuang apa yang terkumpul pada permukaan yang boleh dicapai juruteknik, memeriksa saliran mengalir, dan mengesahkan mesin hidup dan berjalan. Itu kerja penyelenggaraan, dan pada unit yang satu-satunya masalah ialah habuk, ia menyelesaikan masalah itu.",
          "Ia bukan diagnosis. Servis tidak memberitahu anda sama ada kompressor lemah, sama ada sistem kurang cas, sama ada termistor membaca dengan betul pada 26 darjah, atau sama ada unit itu pernah bersaiz betul untuk bilik. Itu ujian berbeza, dengan alat berbeza, dan kebanyakan harga servis tidak memasukkannya.",
          "Jadi apabila unit masih tidak sejuk sejam selepas juruteknik beredar, punca biasa bukanlah servis dilakukan dengan teruk. Punca biasa ialah servis itu memang tidak akan menyelesaikan kerosakan tersebut, dan tiada siapa memberitahu anda sebelum tempahan.",
        ],
        table: {
          head: ["Apa yang anda perasan", "Servis boleh baiki", "Apa yang sebenarnya perlu"],
          rows: [
            ["Sejuk, tetapi aliran udara lemah", "Ya, jika penapis atau muka gegelung puncanya", "Tiada apa lagi"],
            ["Tidak sejuk langsung, tekanan gas rendah", "Tidak — servis tidak menambah gas", "Ujian kebocoran, kemudian tambah gas"],
            ["Bau hapak kembali dalam beberapa minggu", "Sebahagian", "Cuci kimia atau overhaul"],
            ["Air menitis dari unit dalaman", "Ya, jika saliran tersumbat", "Laluan saliran diubah jika berulang"],
          ],
        }
      },
      {
        heading: "Satu: kerosakan itu memang bukan masalah kebersihan",
        paragraphs: [
          "Ini punca paling biasa dan paling tidak memuaskan. Unit dicuci dengan betul dan ia masih hangat kerana kerosakannya mekanikal atau elektrik: kapasitor yang lemah sehingga kompressor tidak bermula dengan konsisten, termistor yang membaca tinggi sehingga unit menyangka bilik lebih sejuk daripada sebenarnya, papan kawalan yang tidak memberi tenaga kepada unit luaran, kompressor yang telah hilang mampatan.",
          "Juruteknik yang membuat servis mungkin perasan sebahagian daripadanya — kompressor yang berdengung tanpa bermula sukar dilepaskan — tetapi kerja yang ditempah tidak termasuk membuktikannya. Jika aduan anda tentang prestasi dan bukan kotoran, nyatakan semasa tempahan supaya lawatan dihargakan sebagai diagnostik.",
        ]
      },
      {
        heading: "Dua: gas rendah, dan servis tidak menambah gas",
        paragraphs: [
          "Servis biasa membaca tekanan gas dan melaporkannya. Ia tidak menambah cas sistem, kerana servis yang betul tidak sepatutnya perlu. Jika tekanan rendah dan juruteknik memberitahu anda, unit akan berprestasi sama seperti sebelum dicuci.",
          "Perangkap di sini ialah aduan sebaliknya, yang jauh lebih biasa: syarikat yang senyap-senyap menambah gas semasa servis untuk membuat unit terasa lebih sejuk, tanpa mencari kebocoran. Itu kelihatan seperti servis yang bagus dan membebankan anda gas yang sama dalam tiga bulan, tambah apa sahaja yang kebocoran itu lakukan kepada kompressor dalam tempoh itu.",
        ],
      },
      {
        heading: "Tiga: gegelung kotor dan hanya cucian atau overhaul sampai ke situ",
        paragraphs: [
          "Servis mencuci muka gegelung yang boleh dicapai. Jika muka belakang dan roda blower diselaputi, pemindahan haba unit masih terjejas, dan aliran udara masih terbatas oleh blower yang tidak dapat melepaskan udara dengan betul.",
          "Petandanya ialah aliran udara lemah walaupun penapis bersih dan bahagian hadapan gegelung kelihatan lebih baik. Tanya apa yang juruteknik perhatikan di belakang blower — jika dia tidak dapat menjawab, keadaan gegelung itu tidak pernah dinilai.",
        ],
      },
      {
        heading: "Empat: saliran dibersihkan tetapi unit masih basah",
        paragraphs: [
          "Saliran tersumbat ialah masalah air, bukan masalah penyejukan, jadi membersihkannya tidak akan mengubah suhu. Tetapi ada kegagalan berkaitan yang wajar diketahui: saliran yang telah dibersihkan masih meninggalkan dulang dan penebat yang basah, dan jika penebat di sekeliling tembaga telah tepu, unit kehilangan kapasiti yang ketara kepada pemeluwapan pada paip dan bukan menyejukkan bilik.",
          "Penebat paip yang tepu mudah diperiksa dan jarang diperiksa. Picit. Jika basah menembusi, ia perlu diganti, dan itu kerja berasingan daripada servis.",
        ],
      },
      {
        heading: "Lima: penapis dibasuh dan dipasang semula basah",
        paragraphs: [
          "Penapis lembap menyekat aliran udara hampir seteruk penapis kotor sehingga ia kering, dan ia laluan langsung kepada bau hapak kembali dalam seminggu. Penapis patut dipasang semula kering sepenuhnya, yang dalam kelembapan Malaysia bermakna dua puluh minit di bawah matahari atau sejam di hadapan kipas, bukan goncang sepintas lalu.",
          "Jika bau atau aliran udara lemah muncul pada hari pertama selepas servis, ini yang pertama patut disyaki — dan ia tidak memerlukan kos untuk diperbaiki.",
        ],
      },
      {
        heading: "Enam: saiz unit salah, dan cucian tidak boleh membaikinya",
        paragraphs: [
          "Jika bilik perlukan 12,000 BTU dan unit itu 9,000, maka pada petang panas ia akan berjalan berterusan dan masih tidak mencapai suhu yang ditetapkan — sama ada gegelungnya bersih atau tidak. Cucian memperbaiki prestasi unit marginal sebanyak beberapa peratus. Ia tidak menutup jurang kapasiti tiga puluh peratus.",
          "Ini wajar diketahui kerana ia satu-satunya punca dalam senarai ini yang tidak akan pernah diselesaikan oleh servis, tidak kira berapa kali anda menempahnya. Jika unit itu tidak pernah benar-benar sejuk sejak dipasang, itulah soalan yang perlu ditanya, bukan sama ada ia perlu cucian lagi.",
        ],
      },
      {
        heading: "Tujuh: ia dicuci, tetapi tidak ditauliahkan",
        paragraphs: [
          "Langkah terakhir kerja yang betul ialah pengukuran: jalankan unit selama lima belas minit dan catat suhu udara masuk dan keluar. Perbezaan antaranya memberitahu anda sama ada mesin itu benar-benar melakukan kerja. Juruteknik yang beredar tanpa bacaan itu tiada bukti cuciannya mencapai apa-apa, dan anda tiada garis dasar untuk dibandingkan lain kali.",
          "Minta bacaan itu. Pada unit dinding yang sihat dalam keadaan Malaysia anda sepatutnya melihat jurang yang bermakna antara udara masuk dan udara keluar. Jika angka itu tiada pada helaian kerja anda, kerja itu belum selesai.",
        ],
      },
      {
        heading: "Apa yang perlu dilakukan",
        paragraphs: [
          "Sebelum menghubungi sesiapa semula, periksa dua perkara yang anda boleh periksa: adakah penapis kering dan duduk dengan betul, dan adakah alat kawalan dalam mod yang anda sangka. Kedua-duanya menyebabkan bahagian yang mengejutkan daripada panggilan \"masih tak sejuk\", dan kedua-duanya mengambil dua minit.",
          "Jika kedua-duanya baik, terangkan gejala dengan tepat apabila anda menelefon: berapa lama sehingga ia terasa hangat, sama ada kipas unit luaran berpusing, sama ada ada bunyi klik kemudian berhenti, dan apa yang dipaparkan skrin. Itu menukar lawatan servis kedua menjadi lawatan diagnostik, iaitu lawatan yang anda sebenarnya perlukan.",
          "Dan apabila anda menempah, nyatakan apa yang anda mahu. \"Tolong cucikan\" dan \"tolong cari kenapa ia tak sejuk\" ialah kerja berbeza pada harga berbeza, dan memilih yang betul dahulu ialah perkara paling murah yang anda lakukan sepanjang minggu.",
        ],
      },
    ],
    zh: [
      {
        heading: "预约时没人解释的那个区别",
        paragraphs: [
          "常规保养是一项清洗工作，附带一些测量。它清除技师够得着的表面积垢，检查排水是否通畅，确认机器能启动运转。那是维护工作 —— 对一台唯一问题只是积灰的机器来说，它解决了问题。",
          "但它不是诊断。保养不会告诉您压缩机是否衰弱、系统是否缺冷媒、热敏电阻在 26 度时读数是否准确、或者这台机器当初匹数是否配得上这个房间。那些是另一种检测，用另一种仪表，而大多数保养报价并不包含。",
          "所以当技师走了一小时机器还是不冷，通常不是因为保养做得差，而是这次保养本来就不可能修好那个故障 —— 而预约时没人跟您说清楚。",
        ],
        table: {
          head: ["你注意到的现象", "保养能解决", "实际需要"],
          rows: [
            ["还冷，但风很弱", "能，如果原因是滤网或翅片表面", "不需要别的"],
            ["完全不冷，冷媒压力偏低", "不能 —— 保养不加冷媒", "先查漏，再补充"],
            ["霉味几周内回来", "部分", "化学清洗或大修"],
            ["室内机滴水", "能，如果是排水堵塞", "反复堵塞就要重排排水"],
          ],
        }
      },
      {
        heading: "一、这个故障本来就不是清洁问题",
        paragraphs: [
          "这是最常见、也最让人不甘心的原因。机器被正确清洗了，却依然不冷，因为故障是机械或电气的：电容衰弱导致压缩机启动不可靠；热敏电阻读数偏高，让机器以为房间比实际更凉；控制板不给室外机供电；压缩机已经失去压缩能力。",
          "做保养的技师可能会注意到其中一部分 —— 压缩机嗡嗡响却不启动很难被忽略 —— 但这不是他接的活。如果您的诉求是性能而不是脏，预约时就说清楚，让这次上门按诊断计价。",
        ]
      },
      {
        heading: "二、冷媒偏少，而保养不加冷媒",
        paragraphs: [
          "常规保养会读冷媒压力并报告，但不会补加，因为一次正确的保养本就不该需要。如果压力确实偏低而技师告诉了您，机器洗完以后的表现会和洗之前一模一样。",
          "真正的陷阱是反过来的情况，也更常见：某家公司趁保养悄悄给您加了冷媒，让机器摸起来更凉，却不找漏点。那看起来像贴心的服务，实际让您三个月后再付一次同样的冷媒钱 —— 外加这段时间里漏气对压缩机造成的损伤。",
        ],
      },
      {
        heading: "三、盘管很脏，只有清洗或大修才够得着",
        paragraphs: [
          "保养清洗的是可触及的盘管正面。如果背面和风轮都糊死了，机器的换热仍然受损，风量仍然被一个送不出风的风轮限制着。",
          "判断点是：滤网干净、盘管正面看起来也变好了，但风量还是弱。问技师在风轮后面看到了什么 —— 如果他答不出来，说明盘管的真实状况从来没有被评估过。",
        ],
      },
      {
        heading: "四、排水通了，机器却还是湿的",
        paragraphs: [
          "排水堵塞是水的问题，不是制冷的问题，所以通了排水不会改变温度。但有一个相关的失效值得知道：排水通了以后，接水盘和保温层仍然是湿的；如果铜管外那层保温棉已经吸透，机器会有一部分制冷量消耗在管子的结露上，而不是用来降房间的温度。",
          "吸透的保温棉很容易检查，却几乎没人检查。捏一下。如果里面是湿透的，就该换 —— 而那是和保养分开的一项工作。",
        ],
      },
      {
        heading: "五、滤网洗了，湿着就装回去了",
        paragraphs: [
          "潮湿的滤网在干透之前，对风量的阻碍几乎和脏滤网一样严重，而且这是霉味一周内回来的直通车。滤网应该完全干透再装回 —— 在马来西亚的湿度下，那是晒二十分钟或对着风扇吹一小时，而不是甩两下。",
          "如果异味或风量变弱出现在保养后的第一天，这是第一个该怀疑的点，而且修起来不花钱。",
        ],
      },
      {
        heading: "六、匹数本来就选错了，清洗救不了",
        paragraphs: [
          "如果房间需要 12,000 BTU 而机器只有 9,000，那么炎热的下午它会一直转却仍达不到设定温度 —— 跟盘管干净与否无关。清洗能把一台勉强够用的机器提升几个百分点，它填不平 30% 的制冷量缺口。",
          "这一点值得知道，因为它是这份清单上唯一一项无论您预约多少次保养都永远解决不了的原因。如果这台机从装上去那天起就从来没有真正冷过，那该问的是这个，而不是要不要再洗一次。",
        ],
      },
      {
        heading: "七、洗了，但没做调试",
        paragraphs: [
          "一项正规工作的最后一步是测量：让机器跑十五分钟，记录送风与回风温度。两者的差值告诉您这台机器究竟有没有在做功。技师没测就走的，手上没有任何证据说明这次清洗起了作用，而您下次也没有基准可以对比。",
          "跟他要那个读数。在马来西亚的条件下，一台健康的壁挂机，回风与送风之间应该有明显的温差。如果工单上没有数字，这项工作就没有做完。",
        ],
      },
      {
        heading: "那该怎么办",
        paragraphs: [
          "在打电话之前，先查两件您自己查得了的事：滤网是不是干透并且装到位了，遥控器是不是在您以为的那个模式上。这两项造成了「还是不够冷」电话里相当大的一部分，而且每项只要两分钟。",
          "如果这两项都没问题，打电话时把症状说准确：多久之后开始觉得热、室外机风扇有没有转、有没有「咔」一声就停、面板显示了什么。这样能把第二次「保养」变成一次「诊断」，而那才是您真正需要的上门。",
          "还有，预约时把话说清楚。「帮我洗一下」和「帮我查为什么不冷」是两项不同的工作、不同的价钱；先把该选的那一项选对，是您这周能做得最省钱的一件事。",
        ],
      },
    ],
  },
  related: {
    services: ["repair", "chemicalWash"],
    problems: ["notCooling", "weakAirflow"],
  },
faqs: {
  en: [
    {
      question: "The unit was washed yesterday and it is still not cold. What first?",
      answer: "Check that the filters went back dry and that the unit is on the mode you think it is. If the vent air is barely below room temperature, the fault was never a cleaning problem — the next step is a pressure reading, not another wash.",
    },
    {
      question: "Can a service make the cooling worse?",
      answer: "It can look that way for an hour if the filters went back damp, or if the coil was so fouled that a partial clean changed the airflow pattern without clearing the block. Neither is a reason to book a second wash; both are reasons to measure the vent temperature.",
    },
    {
      question: "Should the workshop come back for free?",
      answer: "If the visit was for a no-cooling complaint and nothing was measured, yes — a wash was sold as a diagnosis. If you booked a wash and the problem is gas or a failing part, the return is a new job, and the quotation should have said so at booking.",
    },
    {
      question: "Can a service itself cause a unit to stop cooling?",
      answer:
        "It can: a dislodged sensor, a wire left unclipped, a drain pump unplugged or a valve not reopened after a pump-down. That is why the first call is to the operator who did the work, not to a new one.",
    },
    {
      question: "How soon should I call back?",
      answer:
        "Within 48 hours, while the visit is fresh and the paperwork is open. A week later it becomes a new fault on both sides, and the second technician will tell you so.",
    },
  ],
  ms: [
    {
      question: "Unit dicuci semalam dan masih tidak sejuk. Apa dahulu?",
      answer: "Periksa bahawa penapis dipasang semula kering dan unit berada pada mod yang anda sangka. Jika udara lubang angin hampir tidak lebih sejuk daripada bilik, kerosakan itu tidak pernah masalah cucian — langkah seterusnya ialah bacaan tekanan, bukan cucian lagi.",
    },
    {
      question: "Bolehkah servis menjadikan penyejukan lebih teruk?",
      answer: "Ia boleh kelihatan begitu untuk sejam jika penapis dipasang semula lembap, atau jika gegelung begitu kotor sehingga cucian separa mengubah corak aliran udara tanpa membuang sekatan. Kedua-duanya bukan sebab menempah cucian kedua; kedua-duanya sebab mengukur suhu lubang angin.",
    },
    {
      question: "Patutkah bengkel kembali secara percuma?",
      answer: "Jika lawatan itu untuk aduan tidak sejuk dan tiada apa diukur, ya — cucian dijual sebagai diagnosis. Jika anda menempah cucian dan masalahnya gas atau alat yang gagal, kepulangan itu kerja baharu, dan sebut harga sepatutnya menyatakannya semasa tempahan.",
    },
    {
      question: "Bolehkah servis itu sendiri menyebabkan unit tidak sejuk?",
      answer:
        "Boleh: sensor tersasar, wayar tidak diklip, pam saliran tercabut atau injap tidak dibuka semula selepas pump-down. Sebab itulah panggilan pertama kepada operator yang membuat kerja itu, bukan yang baru.",
    },
    {
      question: "Berapa cepat saya patut menelefon semula?",
      answer:
        "Dalam 48 jam, selagi lawatan masih baru dan dokumen masih terbuka. Seminggu kemudian ia menjadi kerosakan baru bagi kedua-dua pihak, dan juruteknik kedua akan memberitahu anda begitu.",
    },
  ],
  zh: [
    {
      question: "昨天刚洗，还是不冷。先看什么？",
      answer: "先确认滤网是干着装回去的、机器在您以为的那个模式上。如果出风几乎不比室温低，那问题从来不是「洗不洗」的问题 —— 下一步是测压力，不是再洗一次。",
    },
    {
      question: "保养会让制冷变差吗？",
      answer: "如果滤网湿着装回去，或者盘管脏得太厉害、只洗了一部分反而改变了风路却没有清掉堵塞，看起来会「变差」一个小时。这两种都不是「再约一次清洗」的理由，都是「量一下出风温度」的理由。",
    },
    {
      question: "工场该免费回来吗？",
      answer: "如果这趟是为了「不冷」而来、又什么数据都没量，那该 —— 他们把洗机当诊断卖了。如果您约的就是洗机，而问题是冷媒或零件，那就是新的一单；报价在预约时就该讲清楚。",
    },
    {
      question: "保养本身会不会让机器不冷？",
      answer:
        "会：传感器被碰歪、线没卡回去、排水泵插头掉了、或收氟后阀门没重开。所以第一个电话应该打给做这趟活的人，而不是换一个新技师。",
    },
    {
      question: "多久内该回电？",
      answer:
        "48 小时内，趁着这趟活还新、单子还开着。拖到一周后，两边都会当成新的故障，第二位技师也会这么告诉你。",
    },
  ],
},
};

export default post;
