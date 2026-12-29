import type { BlogPost } from "@/lib/content/types";

const post: BlogPost = {
  slug: "commercial-hvac-maintenance",
  categoryKey: "commercial",
  category: { en: "Commercial", ms: "Komersial", zh: "商业" },
  title: {
    en: "Designing a maintenance programme for a shop, office or restaurant",
    ms: "Mereka bentuk program penyelenggaraan untuk kedai, pejabat atau restoran",
    zh: "为店铺、办公室或餐厅设计一套保养方案",
  },
  excerpt: {
    en: "The frequency is not a guess: it comes from hours of use, air quality and what a breakdown costs you. Here is how to set one that holds.",
    ms: "Kekerapan bukan tekaan: ia datang daripada jam penggunaan, kualiti udara dan kos kegagalan kepada anda. Ini cara menetapkannya supaya bertahan.",
    zh: "频率不是猜的：它来自使用时长、空气品质，以及停一次机要您多少钱。这是把它定下来的方法。",
  },
  date: "2026-11-30",
  readingMinutes: 4,
  image: {
    src: "/blog/commercial-hvac-maintenance.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A row of ceiling cassette air-cond units above a cafe dining area with pendant lights",
      ms: "Barisan unit aircond cassette siling di atas ruang makan kafe dengan lampu gantung",
      zh: "咖啡馆用餐区上方的一排天花卡式冷气机与吊灯",
    },
  },
  body: {
    en: [
      {
        heading: "Start from the cost of failure, not from a calendar",
        paragraphs: [
          "Two premises can have identical units and need completely different programmes. A boutique that closes on Mondays can afford to wait for a fault; a restaurant that turns tables from 11 am to 10 pm cannot.",
          "So the first question is not \"how often\", but \"what does a lost afternoon cost here\". That number sets how much preventive work is worth paying for.",
        ],
      },
      {
        heading: "A frequency that matches the premises",
        paragraphs: [
          "An office with fixed hours, sealed windows and a dozen cassettes: quarterly filter and drain service, one chemical clean a year, and a check on drain pumps each visit. Comfort degrades slowly and nobody complains until the ceiling tiles are stained.",
          "A restaurant: monthly filter and drain attention, chemical cleaning two to three times a year. Grease is the difference — kitchen vapour coats the coil and the blower, and it holds dust in a way household dust never does.",
          "Retail with open doors and heavy footfall: quarterly, with more attention to the outdoor units, which often sit in a service yard shared with other tenants.",
          "A clinic or a room used by people who are unwell: quarterly servicing with a heavier emphasis on coil and drain hygiene, because the air quality requirement is not the same as an office.",
        ],
      },
      {
        heading: "Cassettes and wall units need different attention",
        paragraphs: [
          "Ceiling cassettes have a condensate pump — a small device that lifts water to the drain instead of relying on gravity. When it fails, the water goes into the ceiling, not onto the floor, and you find out when the plaster stains.",
          "A cassette hides the coil and the drain behind a ceiling panel, so a leak is invisible until it is expensive. That is an argument for scheduled drain testing rather than reactive calls, and for access panels being where they were promised. Ducted and concealed systems, VRV and VRF we do not take, so the commercial work here is cassettes, ceiling-suspended and wall units.",
        ],
      },
      {
        heading: "What a visit should actually include",
        paragraphs: [
          "Filters washed, drain pan cleaned and drain tested with water, coil inspected and cleaned when needed, blower checked for build-up, drain pump tested, gas pressures checked, electrical connections checked for heat at the terminals, and the outdoor coil hosed.",
          "Anything less than that is a filter service with extra paperwork. Ask for the checklist before signing, and compare two providers against the same list rather than against the price.",
        ],
      },
      {
        heading: "Scheduling around the business",
        paragraphs: [
          "Split the site into zones so one can be shut down while the rest keeps running. Set the visits for your quietest hours, and agree them a quarter ahead so staff can plan.",
          "If your building has a JMB or a management office, settle the access, the lift booking and the after-hours approval in advance. Those three admin items cause more missed appointments than any technical problem.",
        ],
      },
      {
        heading: "Records that are actually useful",
        paragraphs: [
          "One log per unit: date, work done, readings, parts, technician. Plus photographs at the start of the contract and after each chemical clean.",
          "That log does three jobs: it proves the equipment was maintained if a landlord or insurer asks, it tells the next technician what was already tried, and it turns \"the air-cond is always breaking\" into a specific, fixable pattern.",
        ],
      },
      {
        heading: "When to replace instead of maintaining",
        paragraphs: [
          "Beyond about ten years, on a refrigerant that is being phased out, with parts taking weeks to arrive, maintenance becomes a subscription to breakdowns. Price a replacement against two years of reactive repairs — the arithmetic is usually clearer than it feels.",
          "Replace in the low season, zone by zone, not in the week the system fails. Planned replacement costs the price of the equipment; emergency replacement costs the equipment plus a week of lost business.",
        ],
      },
      {
        heading: "Who signs off, and what happens when they are on leave",
        paragraphs: [
          "A commercial contract fails more often on approvals than on the technical work. The unit is ready, the technician is at the gate, and nobody who can sign the access form is in the building. Write the chain down before the first visit, not during it.",
        ],
        table: {
          head: ["Role", "What they decide", "What happens if it is missing"],
          rows: [
            ["Facilities executive", "Access, escort, which rooms are done when", "The crew waits, and the slot is lost"],
            ["Finance or admin", "Purchase order, payment terms", "The job is done and the invoice sits for months"],
            ["Building management", "Ledge access, lift booking, after-hours entry", "Outdoor work is refused on the day"],
            ["Landlord or owner", "Any work beyond the agreed scope", "A repair is deferred and becomes a breakdown"],
            ["Tenant contact", "Which unit is urgent, which can wait", "Everything is treated as urgent, or nothing is"],
          ],
        },
      },
      {
        heading: "Three numbers worth tracking, and none of them are cost",
        paragraphs: [
          "Facilities teams usually report spend, which is the least useful figure. These three tell you whether next quarter will be cheaper or more expensive, and all of them come from records you already have.",
        ],
        bullets: [
          "Breakdowns per unit per year — a rising number means the plan is not working, whatever the plan says.",
          "Reactive visits as a share of all visits; above a third, you are paying for emergencies instead of maintenance.",
          "The age of the oldest unit still in daily use, because that is where next year budget will go.",
        ],
      },
    ],
    ms: [
      {
        heading: "Mulakan dari kos kegagalan, bukan dari kalendar",
        paragraphs: [
          "Dua premis boleh mempunyai unit yang sama dan memerlukan program yang sama sekali berbeza. Butik yang tutup pada hari Isnin boleh menunggu kerosakan; restoran yang mengalihkan meja dari 11 pagi hingga 10 malam tidak boleh.",
          "Jadi soalan pertama bukan \"berapa kerap\", tetapi \"berapa kos satu petang yang hilang di sini\". Angka itu menetapkan berapa banyak kerja pencegahan wajar dibayar.",
        ],
      },
      {
        heading: "Kekerapan yang sepadan dengan premis",
        paragraphs: [
          "Pejabat dengan waktu tetap, tingkap tertutup dan selusin cassette: servis penapis dan saliran setiap suku tahun, satu cucian kimia setahun, dan semakan pam saliran setiap lawatan. Keselesaan merosot perlahan dan tiada siapa mengadu sehingga siling berbekas.",
          "Restoran: perhatian penapis dan saliran setiap bulan, cucian kimia dua hingga tiga kali setahun. Gris ialah perbezaannya — wap dapur menyaluti gegelung dan blower, dan ia menahan habuk dengan cara habuk rumah tidak pernah lakukan.",
          "Runcit dengan pintu terbuka dan lalu lintas tinggi: setiap suku tahun, dengan lebih perhatian pada unit luar, yang sering terletak di ruang servis dikongsi dengan penyewa lain.",
          "Klinik atau bilik yang digunakan oleh orang sakit: servis setiap suku tahun dengan penekanan lebih pada kebersihan gegelung dan saliran, kerana keperluan kualiti udara tidak sama dengan pejabat.",
        ],
      },
      {
        heading: "Cassette dan unit dinding perlukan perhatian berbeza",
        paragraphs: [
          "Cassette siling mempunyai pam kondensat — peranti kecil yang menaikkan air ke saliran dan bukan bergantung pada graviti. Apabila ia gagal, air masuk ke siling, bukan ke lantai, dan anda tahu apabila plaster berbekas.",
          "Cassette menyembunyikan gegelung dan saliran di sebalik panel siling, jadi kebocoran tidak kelihatan sehingga mahal. Itu hujah untuk ujian saliran berjadual dan bukan panggilan reaktif, serta panel akses yang benar-benar di tempat yang dijanjikan. Sistem bersalur dan tersorok, VRV dan VRF tidak kami ambil, jadi kerja komersial di sini ialah cassette, gantung siling dan unit dinding.",
        ],
      },
      {
        heading: "Apa yang sepatutnya ada dalam satu lawatan",
        paragraphs: [
          "Penapis dicuci, dulang dibersihkan dan saliran diuji dengan air, gegelung diperiksa dan dicuci bila perlu, blower diperiksa untuk timbunan, pam saliran diuji, tekanan gas diperiksa, sambungan elektrik diperiksa untuk haba pada terminal, dan gegelung luar disiram.",
          "Apa-apa kurang daripada itu ialah servis penapis dengan kertas kerja tambahan. Minta senarai semak sebelum menandatangani, dan bandingkan dua penyedia terhadap senarai yang sama, bukan terhadap harga.",
        ],
      },
      {
        heading: "Menjadualkan mengikut perniagaan",
        paragraphs: [
          "Bahagikan premis kepada zon supaya satu boleh dimatikan sementara yang lain terus berjalan. Tetapkan lawatan pada waktu paling sunyi, dan persetujui satu suku lebih awal supaya kakitangan boleh merancang.",
          "Jika bangunan anda mempunyai JMB atau pejabat pengurusan, selesaikan akses, tempahan lif dan kelulusan selepas waktu kerja lebih awal. Tiga perkara pentadbiran itu menyebabkan lebih banyak janji temu terlepas daripada sebarang masalah teknikal.",
        ],
      },
      {
        heading: "Rekod yang benar-benar berguna",
        paragraphs: [
          "Satu log setiap unit: tarikh, kerja dibuat, bacaan, alat ganti, juruteknik. Serta gambar pada permulaan kontrak dan selepas setiap cucian kimia.",
          "Log itu membuat tiga kerja: ia membuktikan peralatan diselenggara jika tuan tanah atau penginsurans bertanya, ia memberitahu juruteknik seterusnya apa yang sudah dicuba, dan ia menukar \"aircond selalu rosak\" menjadi corak khusus yang boleh dibaiki.",
        ],
      },
      {
        heading: "Bila perlu ganti, bukan selenggara",
        paragraphs: [
          "Melebihi kira-kira sepuluh tahun, dengan refrigeran yang sedang dihapuskan, dan alat ganti mengambil minggu untuk tiba, penyelenggaraan menjadi langganan kerosakan. Nilai penggantian berbanding dua tahun pembaikan reaktif — kiraannya selalunya lebih jelas daripada yang terasa.",
          "Ganti pada musim rendah, zon demi zon, bukan pada minggu sistem gagal. Penggantian terancang berharga harga peralatan; penggantian kecemasan berharga peralatan ditambah seminggu perniagaan yang hilang.",
        ],
      },
      {
        heading: "Siapa yang meluluskan, dan apa berlaku bila mereka bercuti",
        paragraphs: [
          "Kontrak komersial lebih kerap gagal pada kelulusan daripada pada kerja teknikal. Unit sudah sedia, juruteknik sudah di pintu pagar, dan tiada siapa yang boleh menandatangani borang akses berada di dalam bangunan. Tulis rantaian itu sebelum lawatan pertama, bukan semasa ia berlaku.",
        ],
        table: {
          head: ["Peranan", "Apa yang mereka putuskan", "Apa berlaku jika tiada"],
          rows: [
            ["Eksekutif fasiliti", "Akses, pengiring, bilik mana dibuat bila", "Krew menunggu, dan slot itu hilang"],
            ["Kewangan atau admin", "Pesanan belian, terma bayaran", "Kerja siap dan invois tertunggak berbulan-bulan"],
            ["Pengurusan bangunan", "Akses birai, tempahan lif, masuk luar waktu", "Kerja luaran ditolak pada hari itu"],
            ["Tuan tanah atau pemilik", "Sebarang kerja melebihi skop yang dipersetujui", "Pembaikan ditangguh dan menjadi kerosakan"],
            ["Kenalan penyewa", "Unit mana mendesak, mana boleh tunggu", "Semua dianggap mendesak, atau tiada satu pun"],
          ],
        },
      },
      {
        heading: "Tiga angka wajar dipantau, dan tiada satu pun kos",
        paragraphs: [
          "Pasukan fasiliti biasanya melaporkan perbelanjaan, iaitu angka paling kurang berguna. Tiga ini memberitahu sama ada suku tahun depan akan lebih murah atau lebih mahal, dan semuanya datang dari rekod yang anda sudah ada.",
        ],
        bullets: [
          "Kerosakan seunit setahun — angka yang menaik bermakna pelan tidak berkesan, walau apa pun pelan itu kata.",
          "Lawatan reaktif sebagai bahagian daripada semua lawatan; melebihi satu pertiga, anda membayar untuk kecemasan dan bukan penyelenggaraan.",
          "Usia unit paling tua yang masih digunakan setiap hari, kerana di situlah bajet tahun depan akan pergi.",
        ],
      },
    ],
    zh: [
      {
        heading: "从「坏一次要多少钱」开始，不是从日历开始",
        paragraphs: [
          "两家店的机器可以一模一样，需要的方案却完全不同。周一休息的精品店等得起；从早上十一点翻台到晚上十点的餐厅等不起。",
          "所以第一个问题不是「多久一次」，而是「在这里，丢一个下午值多少钱」。那个数字决定了预防性保养值不值得付。",
        ],
      },
      {
        heading: "跟场地匹配的频率",
        paragraphs: [
          "固定作息、窗封死、十几台卡式机的办公室：每季度洗滤网和排水，一年一次化学清洗，每次上门都测排水泵。舒适度是慢慢掉的，没人投诉 —— 直到天花出现水渍。",
          "餐厅：每月照顾滤网和排水，一年两到三次化学清洗。差别在油 —— 厨房的油烟裹住盘管和风轮，它粘灰的方式跟家里的灰完全不一样。",
          "门常开、人流大的零售店：每季度，室外机要更上心 —— 它们常跟别的租户挤在同一个服务阳台。",
          "诊所或接待病人的房间：每季度，重点放在盘管和排水的卫生上 —— 那里的空气品质要求跟办公室不是一回事。",
        ],
      },
      {
        heading: "天花机和壁挂机要另眼相看",
        paragraphs: [
          "天花卡式机有一个冷凝水提升泵 —— 小东西，把水往上送到排水管，不靠重力。它一坏，水进的是天花板，不是地板，等您发现时是石膏板上的黄印。",
          "天花机把盘管和排水藏在吊顶面板后，漏水在变贵之前看不见。这就是「按计划试排水」而不是「等它漏」的理由，也是「检修口要在当初答应的位置」的理由。风管机与隐藏式系统、VRV 与 VRF 我们不接，所以这里的商用活是天花机、吊顶机和壁挂机。",
        ],
      },
      {
        heading: "一次上门到底该做什么",
        paragraphs: [
          "洗滤网、洗水盘并倒水试排水、检查盘管并在需要时清洗、检查风轮积灰、测排水泵、查冷媒压力、检查电气端子有没有发热、冲洗室外盘管。",
          "少过这些，就是「洗个滤网加一份文件」。签约前要清单，比较两家时对着同一张清单比，而不是对着价格比。",
        ],
      },
      {
        heading: "排期要跟着生意走",
        paragraphs: [
          "把场地分成几个区，关一个、其它照跑。把上门排在您最闲的时段，并提前一个季度定下来，让员工能安排。",
          "如果楼里有管理处，进出、电梯预约、非工作时间批准这三件事要提前搞定。这三件行政小事造成的爽约，比任何技术问题都多。",
        ],
      },
      {
        heading: "真正有用的记录",
        paragraphs: [
          "每台机一本日志：日期、做了什么、读数、零件、技师。加上合同开始时和每次化学清洗后的照片。",
          "这本日志干三件事：房东或保险来问时证明设备有保养；让下一位技师知道已经试过什么；把「冷气老是坏」变成一个有规律、可以修的具体问题。",
        ],
      },
      {
        heading: "什么时候该换，不是该保养",
        paragraphs: [
          "超过十年、冷媒正在淘汰、零件要等几周 —— 这时候保养就变成「订阅故障」。拿换机的钱跟两年被动维修的钱比一比，算术通常比感觉清楚。",
          "在淡季换、一个区一个区换，不要等系统瘫的那一周。计划好的更换是设备钱；紧急更换是设备钱加一周没生意。",
        ],
      },
      {
        heading: "谁签字，以及他去休假时会发生什么",
        paragraphs: [
          "商用合约失败在审批上，比失败在技术上更多。机器准备好了、技师到了门口，而能签进场表的人不在楼里。把这条链条在第一次上门之前写下来，不要等它发生。",
        ],
        table: {
          head: ["角色", "他决定什么", "缺失时会发生什么"],
          rows: [
            ["设施执行员", "进场、陪同、哪个房间什么时候做", "班组在等，档期就没了"],
            ["财务或行政", "采购单、付款条件", "活干完了，账单压几个月"],
            ["物业管理处", "机位作业、电梯预约、非办公时段进场", "室外作业当天被拒"],
            ["业主或房东", "超出约定范围的任何工程", "维修被拖，然后变成故障"],
            ["租户联络人", "哪台急、哪台可以等", "全部当急件，或者全都不是"],
          ],
        },
      },
      {
        heading: "值得盯的三个数字，没有一个是花费",
        paragraphs: [
          "设施团队通常报的是支出，那是最没用的一个数。下面三个能告诉您下个季度会更便宜还是更贵，而且全部来自您已经有的记录。",
        ],
        bullets: [
          "每台每年故障次数 —— 这个数在涨，说明计划没起作用，不管计划怎么写。",
          "临时上门占总上门的比例；超过三分之一，您付的是救火，不是保养。",
          "仍在天天使用的最老那台机器的机龄，因为明年的预算会花在那里。",
        ],
      },
    ],
  },
  related: {
    services: ["commercial", "maintenance", "chemicalWash"],
    problems: ["waterLeaking", "notCooling"],
  },
  faqs: {
    en: [
      {
        question: "Can this be done outside office hours so the staff are not disturbed?",
        answer: "Our hours are Monday to Saturday, 09:00 to 19:00, and a site that can only give access outside that window needs a different arrangement — which we will state up front rather than promise and then miss. Most offices solve it by doing one floor at a time during the working day.",
      },
      {
        question: "Do we need a purchase order before the first visit?",
        answer: "For a contract, yes, and getting it issued before the schedule is agreed saves everyone a month later. For a one-off breakdown visit, the usual practice is a written quotation with a work order number your finance team accepts as the commitment.",
      },
      {
        question: "How many units can one crew cover in a day?",
        answer: "For a standard chemical wash on wall units, a two-person crew plans around four to six, and fewer if the units are cassettes with ceiling access or the rooms need to be cleared first. A schedule that assumes more than that is a schedule that will run late.",
      },
      {
        question: "How often should a restaurant's units be washed?",
        answer:
          "More often than an office's. Grease and cooking vapour coat the coil and the blower, and a quarterly wash is normal where food is cooked daily. The frequency should follow the dirt, not the invoice cycle.",
      },
      {
        question: "Do we need a contract to get a proper service?",
        answer:
          "No, but a contract buys the two things ad-hoc visits cannot: a named schedule and a written history. If the building has more than a handful of units, the history is what keeps renewals and budgets sane.",
      },
    ],
    ms: [
      {
        question: "Bolehkah kerja dibuat di luar waktu pejabat supaya kakitangan tidak terganggu?",
        answer: "Waktu kami ialah Isnin hingga Sabtu, 09:00 hingga 19:00, dan tapak yang hanya boleh memberi akses di luar waktu itu memerlukan pengaturan lain — yang akan kami nyatakan di hadapan dan bukan janjikan kemudian terlepas. Kebanyakan pejabat menyelesaikannya dengan membuat satu tingkat pada satu masa dalam waktu bekerja.",
      },
      {
        question: "Perlukah pesanan belian sebelum lawatan pertama?",
        answer: "Untuk kontrak, ya, dan mengeluarkannya sebelum jadual dipersetujui menjimatkan sebulan kemudian. Untuk lawatan kerosakan sekali, amalannya ialah sebut harga bertulis dengan nombor pesanan kerja yang diterima pasukan kewangan anda sebagai komitmen.",
      },
      {
        question: "Berapa unit boleh diliputi satu krew sehari?",
        answer: "Untuk cucian kimia standard pada unit dinding, krew dua orang merancang sekitar empat hingga enam, dan kurang jika unit ialah cassette dengan akses siling atau bilik perlu dikosongkan dahulu. Jadual yang menganggap lebih daripada itu ialah jadual yang akan lewat.",
      },
      {
        question: "Berapa kerap unit restoran perlu dicuci?",
        answer:
          "Lebih kerap daripada pejabat. Lemak dan wap masakan menyaluti gegelung dan blower, dan cucian setiap suku tahun adalah normal di tempat makanan dimasak setiap hari. Kekerapan patut mengikut kotoran, bukan kitaran invois.",
      },
      {
        question: "Perlukah kami kontrak untuk mendapat servis yang betul?",
        answer:
          "Tidak, tetapi kontrak membeli dua perkara yang lawatan ad-hoc tidak boleh beri: jadual bernama dan sejarah bertulis. Jika bangunan ada lebih daripada beberapa unit, sejarah itulah yang memastikan pembaharuan dan bajet terkawal.",
      },
    ],
    zh: [
      {
        question: "可以安排在非办公时间做，不打扰员工吗？",
        answer: "我们的时间是周一至周六 09:00–19:00。只能在这个时段之外进场的工地，需要另一种安排 —— 我们会事先讲清楚，而不是先答应、到时候做不到。多数办公室的做法是工作日里一层一层地做。",
      },
      {
        question: "第一次上门之前需要采购单吗？",
        answer: "签合约的话需要，而且在对排期之前先开出来，一个月后能省很多麻烦。单次故障上门，通常的做法是书面报价加一个财务部认可的工单号，作为承诺。",
      },
      {
        question: "一组人一天能做几台？",
        answer: "挂壁机的标准化学清洗，两人一组大约四到六台；如果是带天花检修口的卡式机，或者房间要先清空，就更少。按更多的量排出来的工期，注定会延误。",
      },
      {
        question: "餐厅的机器多久洗一次？",
        answer:
          "比办公室勤。油烟会糊在翅片和风轮上，天天做饭的场所按季度清洗是常态。频率该跟着脏的程度走，不是跟着开票周期走。",
      },
      {
        question: "一定要签合约才有像样的保养吗？",
        answer:
          "不一定，但合约能买到按次上门买不到的两样：写明的排期和书面的历史。楼里机器一多，历史记录就是让续约和预算不乱的东西。",
      },
    ],
  },
  };

export default post;
