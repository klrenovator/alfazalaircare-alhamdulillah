import type { BlogPost } from "@/lib/content/types";

/**
 * The phasing guide for installation at volume.
 *
 * This is the companion to `bulk-aircond-installation-malaysia`, which explains
 * how the money is worked out. This one is about the part that actually
 * decides whether a forty-unit job finishes on time: access, lift bookings,
 * working hours and phasing a building that is still in use.
 */
const post: BlogPost = {
  slug: "aircond-installation-occupied-building",
  categoryKey: "commercial",
  category: { en: "Commercial", ms: "Komersial", zh: "商业" },
  title: {
    en: "Installing air-cond in an occupied building: phasing, access and lift bookings",
    ms: "Memasang aircond di bangunan berpenghuni: pemfasaan, akses dan tempahan lif",
    zh: "在有人使用的楼里装空调：分期、进出与电梯预约",
  },
  excerpt: {
    en: "A forty-unit installation is a logistics job before it is a technical one. How to phase a building that cannot be emptied, what to agree before anyone drills, and what actually delays a job.",
    ms: "Pemasangan empat puluh unit ialah kerja logistik sebelum ia kerja teknikal. Cara memfasa bangunan yang tidak boleh dikosongkan, apa yang perlu dipersetujui sebelum menebuk, dan apa yang sebenarnya melambatkan kerja.",
    zh: "四十台的安装先是物流工程，然后才是技术工程。无法清空的楼要怎么分期、动工前要谈定什么，以及真正让工期拖延的原因。",
  },
  date: "2026-11-30",
  readingMinutes: 8,
  image: {
    src: "/blog/condo-aircond-installation-rules.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "Outdoor air-cond units on a condominium service ledge, with pipe runs to the floors below",
      ms: "Unit aircond luaran di birai servis kondominium, dengan laluan paip ke tingkat bawah",
      zh: "公寓服务平台上成排的空调室外机，以及通往楼下的管路",
    },
  },
  body: {
    en: [
      {
        heading: "The building sets the schedule, not the crew",
        paragraphs: [
          "On a new, empty building, forty units is a straight job: the ceilings are open, the outdoor ledge is reachable, nobody is working under the noise, and the crew can work a full day without asking permission for anything. On a building that is still occupied, the same forty units can take two or three times as long, and almost none of that extra time is about the air-conditioners.",
          "The variable is access. A lift has a booking window and a load limit. A corridor has working hours agreed with the management office. A unit cannot be installed while the room underneath it is taking a deposit, and an outdoor position cannot be drilled while the meeting in the room next door is happening. Every one of those constraints is knowable before the job starts, and the schedule is built from them rather than discovered on the day.",
        ],
      },
      {
        heading: "What to agree before anyone drills",
        paragraphs: [
          "Four things need to be settled and written down before the first hole is made, because each of them can stop a crew for a day:",
        ],
        bullets: [
          "Lift access — which lift, which hours, and who books it. A goods lift with a booked window is worth more to the schedule than a passenger lift in theory available.",
          "Working hours and noise limits — the hours the management office will allow, including whether after-hours or weekend work is permitted, and whether it is charged or restricted.",
          "Storage and staging — where units, pipes and packaging can sit between phases without blocking a fire exit or a tenant's frontage.",
          "Outdoor unit positions — approved in writing, with the pipe route from each to its indoor unit measured rather than assumed.",
        ],
      },
      {
        heading: "Phasing a building that cannot be emptied",
        paragraphs: [
          "The usual shape is a floor, a wing or an inter-floor phase at a time. Each phase is a complete little job: survey confirmed, positions marked, brackets set, units hung, pipes run, drain proved, vacuum and commissioning done, photographs and a record sheet handed over. The next phase then starts from a known state rather than from a half-finished floor.",
          "Phasing is slower than a straight run and it is still the right answer in an occupied building, because it keeps the disruption inside a boundary that the tenants can plan around. A notice that says 'level three, this week' can be lived with; a notice that says 'we will be in and out of all floors for a month' cannot.",
        ],
        table: {
          head: ["Phase", "Work in that phase", "What the building provides"],
          rows: [
            ["Survey", "Outdoor positions, pipe routes, power points, lift access", "A walk-through with a decision-maker"],
            ["Phase 1", "First floor or wing: brackets, units, pipes, drain, commissioning", "Lift window and working hours"],
            ["Handover 1", "Record sheet per unit, photographs, any defects listed", "Someone to sign acceptance"],
            ["Phase 2 — n", "Repeat, one boundary at a time", "The same window, booked in advance"],
            ["Close-out", "Final walk, outstanding items, invoice reconciled to phases", "The same signatory"],
          ],
        },
      },
      {
        heading: "Working around people who are still working",
        paragraphs: [
          "Dust and noise are the two complaints, and both are manageable. Dust is a plastic sheet and a vacuum attached to the drill; noise is a short conversation about when the loud part of the job happens. Lifting a cassette into a ceiling grid is loud for minutes, not hours, and it can usually be placed at a time the room's occupant chooses.",
          "What is not manageable is being surprised. A tenant who was told on Monday that the work is on Thursday is a reasonable person; a tenant who finds out when someone walks in with a ladder is a complaint that reaches the management office before the crew reaches the second unit.",
        ],
      },
      {
        heading: "What actually delays a phased installation",
        paragraphs: [
          "In order of how often it happens: an outdoor position that turns out not to be usable once the ledge is examined; a pipe route that has to be re-cut because a concealed beam was not on the drawing; a lift booking that moves because another contractor has it; a power point that has to be installed by an electrician who is not on site; and a unit that arrives with the wrong indoor bracket.",
          "Every one of them is cheap to discover during the survey and expensive to discover mid-phase. That is the whole argument for surveying a building before quoting it, and for marking positions before lifting anything.",
        ],
      },
      {
        heading: "Commissioning, and why it is per phase",
        paragraphs: [
          "Commissioning is not a formality at the end of the job; it is what proves each unit before the building has to live with it. Vacuum, pressure hold, gas charge checked against the pipe run, drain tested with water, airflow checked at the grille, and the unit run long enough to be sure the condensate is going where it should.",
          "Doing it per phase has a commercial benefit too: the handover, the record and the invoice line match each other, so a building never has to argue about which of forty units was commissioned and which was not. If something fails, it fails inside a small, known boundary rather than at the end of a month.",
        ],
      },
      {
        heading: "When not to phase",
        paragraphs: [
          "A new building with no occupants, open ceilings and a working goods lift should not be phased at all. Splitting it up adds mobilisations and stretches the job for no benefit. The phasing discipline exists to protect people who are already using the space; where there are none, the fastest honest schedule is a straight run.",
          "The same applies to a shop that is being renovated between tenants: if the unit is empty and the ceiling is open, the install belongs in the same week as the renovation, before the ceiling closes and before the shelving arrives.",
        ],
      },
      {
        heading: "What this means for the quotation",
        paragraphs: [
          "A quotation for an occupied building should say which phases it is priced for, what the building is expected to provide at each phase, and what happens if a phase window is lost. The installation charge and the quantity discount are unchanged by phasing — the discount applies to the installation charges, not to the disruption — but the number of mobilisations is not, and that is the line worth agreeing before the job starts.",
        ],
      },
    ],
    ms: [
      {
        heading: "Bangunan yang menentukan jadual, bukan krew",
        paragraphs: [
          "Di bangunan baharu yang kosong, empat puluh unit ialah kerja lurus: siling terbuka, birai luaran boleh dicapai, tiada siapa bekerja di bawah bunyi bising, dan krew boleh bekerja sehari penuh tanpa meminta izin. Di bangunan yang masih berpenghuni, empat puluh unit yang sama boleh mengambil dua atau tiga kali lebih lama, dan hampir tiada satu pun daripada masa tambahan itu berkaitan penghawa dingin.",
          "Pemboleh ubahnya ialah akses. Lif ada tetingkap tempahan dan had beban. Koridor ada waktu kerja yang dipersetujui dengan pejabat pengurusan. Unit tidak boleh dipasang sementara bilik di bawahnya menerima deposit, dan kedudukan luaran tidak boleh ditebuk semasa mesyuarat di bilik sebelah.",
        ],
      },
      {
        heading: "Apa yang perlu dipersetujui sebelum menebuk",
        paragraphs: [
          "Empat perkara perlu diselesaikan dan ditulis sebelum lubang pertama dibuat, kerana setiap satu boleh menghentikan krew selama sehari:",
        ],
        bullets: [
          "Akses lif — lif mana, waktu mana, dan siapa menempah. Lif barang dengan tetingkap tempahan lebih bernilai daripada lif penumpang yang ada secara teori.",
          "Waktu kerja dan had bunyi — termasuk sama ada kerja selepas waktu atau hujung minggu dibenarkan.",
          "Penyimpanan dan pentas — di mana unit, paip dan bungkusan boleh diletakkan antara fasa tanpa menyekat laluan api.",
          "Kedudukan unit luaran — diluluskan secara bertulis, dengan laluan paip diukur, bukan diagak.",
        ],
      },
      {
        heading: "Memfasa bangunan yang tidak boleh dikosongkan",
        paragraphs: [
          "Bentuk biasa ialah satu tingkat, satu sayap atau satu fasa antara tingkat pada satu masa. Setiap fasa ialah kerja kecil yang lengkap: tinjauan disahkan, kedudukan ditanda, braket dipasang, unit digantung, paip dilencongkan, saliran diuji, vakum dan pentauliahan selesai, gambar dan helaian rekod diserahkan.",
          "Pemfasaan lebih perlahan daripada larian lurus dan ia masih jawapan yang betul dalam bangunan berpenghuni, kerana ia mengekalkan gangguan dalam sempadan yang boleh dirancang oleh penyewa.",
        ],
        table: {
          head: ["Fasa", "Kerja dalam fasa itu", "Apa yang bangunan sediakan"],
          rows: [
            ["Tinjauan", "Kedudukan luaran, laluan paip, titik kuasa, akses lif", "Lawatan bersama pembuat keputusan"],
            ["Fasa 1", "Tingkat atau sayap pertama: braket, unit, paip, saliran, pentauliahan", "Tetingkap lif dan waktu kerja"],
            ["Penyerahan 1", "Helaian rekod setiap unit, gambar, senarai kecacatan", "Seseorang untuk menandatangani penerimaan"],
            ["Fasa 2 — n", "Ulang, satu sempadan pada satu masa", "Tetingkap yang sama, ditempah awal"],
            ["Penutupan", "Lawatan akhir, item tertunggak, invois diselaraskan dengan fasa", "Penandatangan yang sama"],
          ],
        },
      },
      {
        heading: "Bekerja di sekeliling orang yang masih bekerja",
        paragraphs: [
          "Habuk dan bunyi ialah dua aduan utama, dan kedua-duanya boleh diurus. Habuk ialah plastik penutup dan vakum pada gerudi; bunyi ialah perbualan singkat tentang bila bahagian paling bising berlaku.",
          "Yang tidak boleh diurus ialah kejutan. Penyewa yang diberitahu hari Isnin bahawa kerja pada hari Khamis ialah orang yang munasabah; penyewa yang tahu bila seseorang masuk dengan tangga ialah aduan yang sampai ke pejabat pengurusan lebih awal daripada krew ke unit kedua.",
        ],
      },
      {
        heading: "Apa yang sebenarnya melambatkan pemasangan berfasa",
        paragraphs: [
          "Mengikut kekerapan: kedudukan luaran yang rupanya tidak boleh digunakan selepas birai diperiksa; laluan paip yang perlu dipotong semula kerana rasuk tersembunyi tiada dalam pelan; tempahan lif yang berpindah kerana kontraktor lain; titik kuasa yang perlu dipasang oleh juruelektrik yang tiada di tapak; dan unit yang tiba dengan braket dalaman yang salah.",
          "Semuanya murah ditemui semasa tinjauan dan mahal ditemui di tengah fasa.",
        ],
      },
      {
        heading: "Pentauliahan, dan mengapa ia mengikut fasa",
        paragraphs: [
          "Pentauliahan bukan formaliti di hujung kerja; ia yang membuktikan setiap unit sebelum bangunan terpaksa hidup dengannya. Vakum, tahanan tekanan, cas gas diperiksa mengikut panjang paip, saliran diuji dengan air, aliran udara diperiksa, dan unit dijalankan cukup lama.",
          "Melakukannya mengikut fasa juga memberi faedah komersial: penyerahan, rekod dan baris invois sepadan, jadi bangunan tidak perlu berhujah unit mana yang telah ditauliahkan.",
        ],
      },
      {
        heading: "Bila tidak perlu difasa",
        paragraphs: [
          "Bangunan baharu tanpa penghuni, siling terbuka dan lif barang yang berfungsi tidak perlu difasa langsung. Memecahkannya menambah pengerahan dan memanjangkan kerja tanpa faedah.",
          "Sama juga untuk kedai yang diubah suai antara penyewa: jika unit kosong dan siling terbuka, pemasangan patut berlaku pada minggu yang sama dengan pengubahsuaian.",
        ],
      },
      {
        heading: "Apa maksudnya untuk sebut harga",
        paragraphs: [
          "Sebut harga untuk bangunan berpenghuni patut menyatakan fasa mana yang dinilai, apa yang bangunan perlu sediakan pada setiap fasa, dan apa yang berlaku jika tetingkap fasa hilang. Caj pemasangan dan diskaun kuantiti tidak berubah oleh pemfasaan, tetapi bilangan pengerahan berubah.",
        ],
      },
    ],
    zh: [
      {
        heading: "排期由大楼决定，不是由班组决定",
        paragraphs: [
          "在一栋空置的新楼里，四十台是直线工程：吊顶敞开、室外平台够得着、没人在噪音下办公，班组可以整天干活、不必申请任何许可。在一栋仍有人使用的楼里，同样的四十台可能要两到三倍时间，而多出来的时间几乎都与空调本身无关。",
          "变量是进出。电梯有预约时段与载重限制；走廊有管理处认可的施工时间；下面房间正在签约时不能装上面的机器；隔壁在开会时不能打室外机位的孔。",
        ],
      },
      {
        heading: "开工前必须谈定的四件事",
        paragraphs: [
          "在打第一个孔之前，有四件事要谈定并写下来，因为任何一件都能让班组停一天：",
        ],
        bullets: [
          "电梯：用哪台、什么时段、谁来预约。有预约窗口的货梯，比理论上可用的客梯更有价值。",
          "施工时间与噪音限制：包括是否允许夜间或周末施工，以及是否收费或受限。",
          "存放与作业面：机器、管材与包装在分期之间放哪里，不挡消防通道、不影响店面。",
          "室外机位：书面核准，并且每台到室内机的管路是量出来的，不是估的。",
        ],
      },
      {
        heading: "无法清空的楼怎么分期",
        paragraphs: [
          "通常是一层、一翼或一个跨层阶段一次。每一期都是一个完整的小工程：复勘、放线、装支架、挂机、布管、试水排水、抽真空与调试、交照片与记录表。下一期从已知状态开始，而不是从半层楼开始。",
          "分期比一口气做完慢，但在有人使用的楼里仍然是正确答案，因为它把干扰关在租户能安排的边界里。",
        ],
        table: {
          head: ["阶段", "该阶段的工作", "大楼需要提供"],
          rows: [
            ["勘察", "室外机位、管路走向、电源点、电梯进出", "与决策人一起走场"],
            ["第一期", "首层或首翼：支架、机器、管路、排水、调试", "电梯时段与施工时间"],
            ["交付一", "每台记录表、照片、缺陷清单", "签字验收的人"],
            ["第 2—n 期", "重复，一次一个边界", "同样的时段，提前预约"],
            ["收尾", "最终走场、未结事项、发票与分期对账", "同一签字人"],
          ],
        },
      },
      {
        heading: "在还在上班的人旁边施工",
        paragraphs: [
          "投诉集中在灰尘和噪音，两者都可管理：灰尘是防尘膜加吸尘器，噪音是关于「最吵的十分钟放在几点」的一次对话。",
          "管理不了的是意外。周一被告知周四施工的租户是讲道理的；看见有人扛着梯子进门才知道的租户，投诉会比班组先到管理处。",
        ],
      },
      {
        heading: "真正让分期工程拖延的原因",
        paragraphs: [
          "按发生频率排：室外机位到场才发现不能用；管路要重开因为图纸上没有那道暗梁；电梯时段被别的承包商占走；电源点要等不在场的电工；机器到场配错室内支架。",
          "这些在勘察时发现都很便宜，在期中发现都很贵。",
        ],
      },
      {
        heading: "调试，以及为什么按分期做",
        paragraphs: [
          "调试不是收尾的形式，而是在大楼必须与机器共处之前，逐台证明它。抽真空、保压、按管长核对冷媒量、通水试排水、在风口测风量，并让机器跑够时间确认冷凝水去向。",
          "按分期调试也有商务好处：交付、记录与发票行彼此对应，四十台里哪台调试过、哪台没过，不需要争。",
        ],
      },
      {
        heading: "什么时候不该分期",
        paragraphs: [
          "空置新楼、吊顶敞开、货梯可用，就不该分期。分期只会增加进场次数、拉长工期，没有好处。",
          "换租客之间装修的店铺也一样：如果空置、吊顶还开着，安装就该和装修同一周完成。",
        ],
      },
      {
        heading: "对报价意味着什么",
        paragraphs: [
          "有人使用的大楼，报价应写明按哪几期计价、每期大楼要提供什么、以及时段丢失时怎么处理。安装费与数量折扣不因分期改变，但进场次数会变，而那是开工前值得谈定的一行。",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "Can you install while the office is still working?",
        answer:
          "Yes, phased a floor or a wing at a time, in the hours the management office allows. The loud part of the job is minutes per unit, and it can usually be placed at a time the room's occupant chooses.",
      },
      {
        question: "Who books the lift?",
        answer:
          "The building does, against an agreed window. It is the single most common cause of a lost day, so it is written into the schedule before work starts.",
      },
      {
        question: "Does phasing change the installation price?",
        answer:
          "The installation charge and the quantity discount do not change. The number of mobilisations does, and that is quoted as its own line rather than hidden inside the per-unit rate.",
      },
      {
        question: "What happens if a phase is delayed?",
        answer:
          "The phase moves; the rest of the schedule is re-planned around the new window. That is why the access terms are agreed before the job starts rather than negotiated when a crew is standing in the lobby.",
      },
      {
        question: "Do you hand over each phase separately?",
        answer:
          "Yes — record sheet per unit, photographs, and any defects listed at the end of each phase, so acceptance and invoicing match phase by phase.",
      },
    ],
    ms: [
      {
        question: "Bolehkah anda memasang semasa pejabat masih bekerja?",
        answer:
          "Boleh, difasa satu tingkat atau satu sayap pada satu masa, dalam waktu yang dibenarkan pejabat pengurusan. Bahagian paling bising hanya beberapa minit setiap unit.",
      },
      {
        question: "Siapa menempah lif?",
        answer:
          "Bangunan, mengikut tetingkap yang dipersetujui. Ia punca paling biasa hari yang hilang, jadi ia ditulis dalam jadual sebelum kerja bermula.",
      },
      {
        question: "Adakah pemfasaan mengubah harga pemasangan?",
        answer:
          "Caj pemasangan dan diskaun kuantiti tidak berubah. Bilangan pengerahan berubah, dan itu disebut sebagai baris sendiri.",
      },
      {
        question: "Apa berlaku jika satu fasa tertunda?",
        answer:
          "Fasa itu berpindah; jadual lain dirancang semula mengikut tetingkap baharu. Sebab itu terma akses dipersetujui sebelum kerja bermula.",
      },
      {
        question: "Adakah anda menyerahkan setiap fasa secara berasingan?",
        answer:
          "Ya — helaian rekod setiap unit, gambar, dan senarai kecacatan pada akhir setiap fasa, supaya penerimaan dan invois sepadan.",
      },
    ],
    zh: [
      {
        question: "办公室还在上班时可以安装吗？",
        answer:
          "可以，按楼层或按翼分期，在管理处允许的时段内施工。最吵的部分每台只有几分钟，通常可以由房间使用者挑时间。",
      },
      {
        question: "电梯由谁预约？",
        answer:
          "由大楼按约定时段预约。这是最常见的「丢掉一天」原因，所以会写进开工前的排期。",
      },
      {
        question: "分期会改变安装价吗？",
        answer:
          "安装费与数量折扣不变。变的是进场次数，而它单独列一行，不藏在每台单价里。",
      },
      {
        question: "某一期延误怎么办？",
        answer: "该期顺延，其余排期按新的时段重排。这也是进出条件要在开工前谈定的原因。",
      },
      {
        question: "每一期都单独交付吗？",
        answer: "是 —— 每台记录表、照片，以及每期结束时的缺陷清单，让验收与发票按期对应。",
      },
    ],
  },
  related: {
    services: ["installation", "commercial"],
    problems: ["notCooling"],
    posts: ["bulk-aircond-installation-malaysia", "aircond-installation-timeline"],
  },
};

export default post;
